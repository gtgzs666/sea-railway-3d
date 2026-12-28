var Pr=Object.defineProperty;var _r=(a,t,e)=>t in a?Pr(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var y=(a,t,e)=>_r(a,typeof t!="symbol"?t+"":t,e);import{V as R,E as bs,C as Ie,M as Mt,a as Nt,b as $,O as ko,B as Qt,F as ae,c as Fe,d as Rs,I as it,e as Q,S as Ms,f as Ds,Q as Ct,T as Cr,L as Lr,g as ot,h as hi,i as ia,j as Rr,k as oa,l as nt,m as ze,n as Y,o as ui,p as we,D as It,q as Ir,r as na,U as aa,W as Ee,P as Hs,s as me,N as Ji,G as W,t as vs,u as vt,v as zo,w as re,A as Je,x as ra,y as Ut,z as Yo,H as Er,J as Dr,K as Ao,R as le,X as Nr,Y as la,Z as To,_ as Fr,$ as Po,a0 as _o,a1 as Co,a2 as ve,a3 as Lo,a4 as ca,a5 as Or,a6 as Br,a7 as Gs,a8 as Ur,a9 as ha,aa as ua,ab as Wr,ac as Qi,ad as da,ae as qr,af as Is,ag as fa,ah as xe,ai as ke,aj as Ns,ak as jr,al as Vr,am as Hr,an as Gr,ao as $r,ap as Xr,aq as pa,ar as Zr,as as Yr,at as Kr,au as ma,av as di,aw as Jr,ax as Qr,ay as tl,az as el,aA as va,aB as sl,aC as il,aD as ol,aE as nl,aF as al,aG as rl,aH as ll,aI as ga,aJ as cl,aK as Ko,aL as Jo,aM as Qo,aN as tn,aO as en,aP as hl,aQ as ul,aR as dl}from"./three-HnRZko8T.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const fl=""+new URL("along-BlI54UVL.srm",import.meta.url).href,pl=""+new URL("architecture-DwGKoOVQ.srm",import.meta.url).href,ml=""+new URL("coast-BRWXThab.srm",import.meta.url).href,vl=""+new URL("crossing-CvUdWLKJ.srm",import.meta.url).href,gl=""+new URL("harbor-CgNFOgOk.srm",import.meta.url).href,xl=""+new URL("landscape-RlkfYW_s.srm",import.meta.url).href,yl=""+new URL("passengers-BDHo7rMG.srm",import.meta.url).href,wl=""+new URL("polar-D_FO1KNl.srm",import.meta.url).href,bl=""+new URL("reef-DnJUUAVz.srm",import.meta.url).href,Ml=""+new URL("starry-DLJgIksC.srm",import.meta.url).href,Sl=""+new URL("stations-DS6DtnGE.srm",import.meta.url).href,kl=""+new URL("train-2VaGtgxP.srm",import.meta.url).href,zl=""+new URL("whale-NXKbkCZ1.srm",import.meta.url).href,X=10.5,Ro=240*X,G=7.8,Zt=12.613,fi=[{label:"高",min:15,max:30},{label:"中",min:30,max:60},{label:"低",min:60,max:120},{label:"极低",min:120,max:240}],pi=[{label:"高",min:30,max:45},{label:"中",min:30,max:60},{label:"低",min:45,max:75},{label:"极低",min:60,max:120}],gs=1e4,Fs=10,wt=5.6,He=[2.696,8.955,15.171],Yt=16.4,xa=.42,St=Yt+xa,Ge={yaw:80,pitch:.119,pivotAhead:1.5,pivotX:.652,pivotY:.581,range:7.2},Me=-24,Z=36,Kt=Z/2,mi=8,Al=[6,12,24],Io=18,Eo=3,xs=2.5,ya=[0,512,1024,1536,2048,4096],to=[0,320,640,960,1280,1600,1920],wa=[0,256,384,512,768,1024,1536],ba=[0,24,30,45,60,90,120],Ma=[10,30,60,300,900],Tl=5.58,Pl=.024,_l=.085,Sa="sea-railway.1",j=Math.PI*2,at=(a,t=0,e=1)=>Math.max(t,Math.min(a,e)),rt=(a,t)=>(a%t+t)%t,oe=(a,t,e,s)=>a+(t-a)*(1-Math.exp(-e*s)),k=(a,t,e)=>{const s=at((e-a)/(t-a));return s*s*(3-2*s)};function eo(a){const{yaw:t,pitch:e,pivotAhead:s,pivotX:i,pivotY:o}=Ge,n=t*Math.PI/180,r=1/Math.hypot(1,e),l=2*St+Yt/2,h=1.515,c=h*Math.cos(n)+l*Math.sin(n),u=(l*Math.cos(n)-h*Math.sin(n))*r,d=Math.min(78,2*Math.atan(Math.tan(21*Math.PI/180)*(16/9)/a)*180/Math.PI),f=Math.tan(d*Math.PI/360),m=a*f,p=s*Math.sin(n),v=s*Math.cos(n)*r,g=2*i*m,x=c/g-u,b=(x+Math.sqrt(x*x-4*p*u/g))/2,w=(b-v)*r,M=.5-i-p/(2*m*b),S=.5-o-v*e/(2*f*b);return{distance:w,fov:d,offsetX:M,offsetY:S}}function Cl(a,t=0,e=1){const s=Math.PI/180,i=(Ge.yaw+t)*s,o=(59-t*.41)*s,n=i-(i+o)*e,r=Math.sin(Math.PI*e)**2,l=Math.max(14.7+4.8*(1-e),6.1/a),h=l+11.2*r,c=.166-.054*e,u=l*c+.84*r;function d(b,w){const M=Math.sin(b),S=Math.cos(b),A=Math.hypot(1,w),z=Math.min(-1.47*S,-.635*M)/(l*A+(1.47*M-.066)/A),P=((1.52*S+Yt*.5*M)/(l*A+(Yt*.5*S-1.52*M)/A)-z)/.655;return{width:P,offset:.155+z/P}}const f=d(i,.166),m=d(o,.112),p=(f.width+(m.width-f.width)*e)*l/h,v=2*Math.atan(p/(2*a))/s,g=-n*(n>=0?f.offset/i:m.offset/o),x=-.046+.043*e+at((a-1.78)*.18,0,.153);return{x:h*Math.sin(n),y:2.05+u,z:-h*Math.cos(n),fov:v,offsetX:g,offsetY:x}}function K(a){let t=a>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const cs=24;function qe(a){const t=rt(a,Z)*cs/Z,e=Math.floor(t),s=i=>Tl-4*_l*i*(cs-i)/cs**2;return s(e)+(s(e+1)-s(e))*(t-e)}const hs=[{name:"丰沙尔",lat:32.65,lon:-16.91,tz:"Atlantic/Madeira"},{name:"镰仓",lat:35.319,lon:139.547,tz:"Asia/Tokyo"},{name:"青岛",lat:36.067,lon:120.383,tz:"Asia/Shanghai"},{name:"厦门",lat:24.479,lon:118.09,tz:"Asia/Shanghai"},{name:"大连",lat:38.914,lon:121.615,tz:"Asia/Shanghai"},{name:"香港",lat:22.3,lon:114.17,tz:"Asia/Hong_Kong"},{name:"花莲",lat:23.99,lon:121.612,tz:"Asia/Taipei"},{name:"新加坡",lat:1.29,lon:103.85,tz:"Asia/Singapore"},{name:"悉尼",lat:-33.86,lon:151.21,tz:"Australia/Sydney"},{name:"旧金山",lat:37.8,lon:-122.42,tz:"America/Los_Angeles"},{name:"雷克雅未克",lat:64.147,lon:-21.94,tz:"Atlantic/Reykjavik"}],vi={auto:"实时",clear:"晴",cloudy:"多云",overcast:"阴",lightRain:"小雨",moderateRain:"中雨",heavyRain:"大雨",lightSnow:"小雪",moderateSnow:"中雪",heavySnow:"大雪"},Ke={whale:{label:"蓝鲸跃水",seconds:5.2,hour:10,sky:"clear"},fireworks:{label:"夜空烟花",seconds:20,hour:22,sky:"clear"},rainbow:{label:"雨后彩虹",seconds:42,hour:10,sky:"clear"},fireflies:{label:"萤火虫",seconds:20,hour:21,sky:"clear"},sunrise:{label:"日出火烧云",seconds:18,hour:6,sky:"cloudy"},sunset:{label:"日落火烧云",seconds:18,hour:18,sky:"cloudy"},lightning:{label:"近海雷击",seconds:6,hour:16,sky:"heavyRain"}},Os={极低:{windowReflection:0,cloudShadows:!1,highlights:!1,dpr:.5,antialias:!1,multisample:!1,outline:!1,inkWeight:.5,shadows:0,reflection:0,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:2,flora:0,particles:0},低:{windowReflection:256,cloudShadows:!0,highlights:!1,dpr:.8,antialias:!0,multisample:!1,outline:!0,inkWeight:.8,shadows:512,reflection:320,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:3,flora:.5,particles:.5},中:{windowReflection:512,cloudShadows:!0,highlights:!0,dpr:1,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:1536,reflection:640,fullReflection:!0,detail:1,cloudSegments:12,cloudCount:5,flora:1,particles:1},高:{windowReflection:768,cloudShadows:!0,highlights:!0,dpr:1.5,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:2048,reflection:960,fullReflection:!0,detail:2,cloudSegments:12,cloudCount:6,flora:1.5,particles:1.5},极高:{windowReflection:1024,cloudShadows:!0,highlights:!0,dpr:2.5,antialias:!0,multisample:!0,outline:!0,inkWeight:1.2,shadows:4096,reflection:1280,fullReflection:!0,detail:2,cloudSegments:24,cloudCount:7,flora:2,particles:2},终极:{windowReflection:1536,cloudShadows:!0,highlights:!0,dpr:Eo,antialias:!0,multisample:!0,outline:!0,inkWeight:1.8,shadows:4096,reflection:1920,fullReflection:!0,detail:3,cloudSegments:24,cloudCount:mi,flora:xs,particles:xs}};function Ll(a){return Object.keys(Os).find(t=>Object.keys(a).every(e=>Os[t][e]===a[e]))??"自定义"}function Rl(){return{place:{...hs[0]},manualHour:null,weather:"auto",wind:null,rate:1,stopAtStations:!0,stationFrequency:1,trafficFrequency:1,crowd:1,closeView:!1,frameLimit:0,adaptive:!1,powerSave:!1,weatherPeriod:10,quality:{...Os.中,dpr:Math.round(at(globalThis.devicePixelRatio||1,1,1.5)*10)/10}}}function te(a,t,e,s){return typeof a=="number"&&Number.isFinite(a)?at(a,e,s):t}function Il(){const a=Rl();try{const t=JSON.parse(localStorage.getItem(Sa)||"{}"),e=t.place;if(e&&Number.isFinite(e.lat)&&Number.isFinite(e.lon)){const n=at(e.lat,-90,90),r=at(e.lon,-180,180);a.place=hs.find(l=>l.lat===n&&l.lon===r)??{lat:n,lon:r,name:"自定义",tz:""}}t.manualHour!=null&&(a.manualHour=te(t.manualHour,12,0,24));const s=String(t.weather??"");s==="rain"?a.weather="moderateRain":s==="snow"?a.weather="moderateSnow":t.weather&&Object.hasOwn(vi,t.weather)&&(a.weather=t.weather),t.wind&&Number.isFinite(t.wind.speed)&&Number.isFinite(t.wind.direction)&&(a.wind={speed:at(t.wind.speed,0,20),direction:rt(t.wind.direction,360)}),a.rate=te(t.rate,1,.5,gs),a.stopAtStations=t.stopAtStations!==!1,a.closeView=t.closeView===!0,a.stationFrequency=Math.round(te(t.stationFrequency,1,0,pi.length-1)),a.trafficFrequency=Math.round(te(t.trafficFrequency,1,0,fi.length-1)),t.crowd!==void 0&&[0,.5,1,1.5].includes(t.crowd)&&(a.crowd=t.crowd),t.frameLimit!=null&&ba.includes(t.frameLimit)&&(a.frameLimit=t.frameLimit),t.weatherPeriod!=null&&Ma.includes(t.weatherPeriod)&&(a.weatherPeriod=t.weatherPeriod),a.adaptive=t.adaptive===!0,a.powerSave=t.powerSave===!0;const i=t.quality,o=a.quality;if(i){o.dpr=te(i.dpr,o.dpr,.5,Eo),o.antialias=typeof i.antialias=="boolean"?i.antialias:o.antialias,o.multisample=typeof i.multisample=="boolean"?i.multisample:o.multisample,o.outline=typeof i.outline=="boolean"?i.outline:o.outline,o.inkWeight=te(i.inkWeight,1,.5,1.8),o.shadows=ya.includes(i.shadows)?i.shadows:o.shadows,o.reflection=to.includes(i.reflection)?i.reflection:o.reflection,o.fullReflection=i.fullReflection!==!1,o.windowReflection=wa.includes(i.windowReflection)?i.windowReflection:[0,256,512,768,1024,1024,1536][to.indexOf(o.reflection)],o.cloudShadows=typeof i.cloudShadows=="boolean"?i.cloudShadows:o.shadows>0,o.highlights=typeof i.highlights=="boolean"?i.highlights:o.reflection>=640,o.detail=Math.round(te(i.detail,o.detail,0,3));const n=te(i.cloudSegments,o.cloudSegments,6,28),r=Math.round(te(i.cloudCount,o.cloudCount,2,22));o.cloudSegments=n<10?6:n<20?12:24,o.cloudCount=n===8&&r===5?3:r<=mi?r:Math.min(mi,Math.round(2.5+r/4)),o.flora=te(i.flora,1,0,xs),o.particles=te(i.particles,1,0,xs)}}catch{}return a}function El(a){try{localStorage.setItem(Sa,JSON.stringify(a))}catch{}}function ka(a){return a.powerSave?Math.min(30,a.frameLimit||30):a.frameLimit}function sn(a,t){const e={...a.quality};return a.powerSave&&(e.dpr=Math.min(1,e.dpr),e.multisample=!1,e.fullReflection=!1,e.shadows=Math.min(512,e.shadows),e.reflection=Math.min(320,e.reflection),e.windowReflection=0,e.highlights=!1,e.detail=0,e.cloudCount=Math.min(3,e.cloudCount),e.cloudSegments=6,e.flora=Math.min(.6,e.flora),e.particles=Math.min(.6,e.particles)),!a.adaptive||!t||(t>=1&&(e.fullReflection=!1,e.reflection=Math.min(e.reflection,640),e.windowReflection=Math.min(e.windowReflection,384),e.shadows=Math.min(e.shadows,1536),e.detail=Math.min(e.detail,1)),t>=2&&(e.multisample=!1,e.reflection=Math.min(e.reflection,320),e.windowReflection=0,e.shadows=Math.min(e.shadows,512),e.particles*=.7,e.detail=0),t>=3&&(e.dpr=Math.min(e.dpr,Math.max(.7,Math.min(1.5,e.dpr*.75)))),t>=4&&(e.reflection=e.shadows=0,e.cloudShadows=e.highlights=!1,e.dpr=Math.min(e.dpr,.8),e.cloudSegments=6,e.cloudCount=Math.min(e.cloudCount,3))),e}const Bs={classic:{name:"经典红白",number:"01",subtitle:"白瓷车身 · 朱红腰线"},starry:{name:"星月夜",number:"02",subtitle:"群青厚涂 · 金箔星轨"}},so="sea-railway.liveries.1";class Dl{constructor(t=Math.random){y(this,"data",{seen:!1,misses:0,unlocked:!1,selected:"classic"});y(this,"revision",0);y(this,"persistent",!0);this.random=t,this.refresh()}refresh(){let t;try{t=localStorage.getItem(so)}catch{this.persistent=!1;return}if(!t)return;let e;try{e=JSON.parse(t)}catch{return}if(!e||typeof e!="object")return;const s=this.data,i=s.seen||e.seen===!0,o=s.unlocked||e.unlocked===!0,n=e.unlocked===!0&&(e.selected==="starry"||e.selected==="classic")?e.selected:s.selected,r=o?0:e.seen===!0&&typeof e.misses=="number"&&Number.isInteger(e.misses)?Math.min(19,Math.max(s.misses,e.misses)):s.misses;(s.seen!==i||s.unlocked!==o||s.selected!==n||s.misses!==r)&&(this.data={seen:i,unlocked:o,selected:n,misses:r},this.revision++)}save(){this.revision++;try{localStorage.setItem(so,JSON.stringify(this.data)),this.persistent=!0}catch{this.persistent=!1}}get selected(){return this.data.selected}get unlocked(){return this.data.unlocked}get seen(){return this.data.seen}get chance(){return this.data.seen&&!this.data.unlocked?(1+this.data.misses)*5:0}select(t){return!Object.hasOwn(Bs,t)||t==="starry"&&!this.unlocked?!1:(t!==this.selected&&(this.data.selected=t,this.save()),!0)}completeNight(){this.seen||(this.refresh(),!this.seen&&(this.data.seen=!0,this.save()))}draw(t,e,s){return this.unlocked||e!=="day"||s!=="clear"||!(t>=14&&t<18)||(this.refresh(),!this.chance)?!1:this.random()*100<this.chance?!0:(this.data.misses=Math.min(19,this.data.misses+1),this.save(),!1)}completeLetter(){this.unlocked||(this.refresh(),!this.unlocked&&(this.data.unlocked=!0,this.data.selected="starry",this.data.misses=0,this.save()))}}const We=Math.PI/180,Pt=a=>Math.sin(a*We),ye=a=>Math.cos(a*We);function gi(a,t,e){const s=(a/864e5-10957.5)/36525,i=rt(280.46646+s*(36000.76983+3032e-7*s),360),o=357.52911+s*(35999.05029-1537e-7*s),n=.016708634-s*(42037e-9+1267e-10*s),r=Pt(o)*(1.914602-s*(.004817+14e-6*s))+Pt(2*o)*(.019993-101e-6*s)+Pt(3*o)*289e-6,l=125.04-1934.136*s,h=i+r-.00569-.00478*Pt(l),c=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*ye(l),u=Math.asin(Pt(c)*Pt(h))/We,d=Math.tan(c*We/2)**2,f=4/We*(d*Pt(2*i)-2*n*Pt(o)+4*n*d*Pt(o)*ye(2*i)-.5*d*d*Pt(4*i)-1.25*n*n*Pt(2*o)),m=rt(a/6e4+f+4*e,1440)/4-180,p=at(Pt(t)*Pt(u)+ye(t)*ye(u)*ye(m),-1,1),v=-ye(u)*Pt(m),g=ye(t)*Pt(u)-Pt(t)*ye(u)*ye(m),x=Math.asin(p)/We,b=rt(Math.atan2(v,g)/We,360),w=x<-6?"night":x>8?"day":m<0?"sunrise":"sunset";return{elevation:x,azimuth:b,phase:w,day:k(-7,9,x),twilight:k(-9,-1,x)*(1-k(2,13,x)),x:v,y:p,z:-g}}const on=new Map;function Ys(a,t,e){if(!t)return e;try{let s=on.get(t);s||(s=new Intl.DateTimeFormat("en-GB",{timeZone:t,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),on.set(t,s));const i=Object.fromEntries(s.formatToParts(a).map(n=>[n.type,Number(n.value)])),o=Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second);return Math.round(o/1e3-Math.floor(a/1e3))}catch{return e}}function Nl(a,t){return rt(a/1e3+t,86400)/3600}function nn(a){const t=rt(Math.floor(a*60+1e-7),1440);return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,"0")).join(":")}class Fl{constructor(){y(this,"virtualUTC",null);y(this,"minute",-1);y(this,"lastZone","");y(this,"offset",0)}setHour(t,e,s,i=Date.now()){if(this.minute=-1,t===null){this.virtualUTC=null;return}const n=Math.floor((i+Ys(i,e,s)*1e3)/864e5)*864e5+t*36e5,r=n-Ys(n,e,s)*1e3;this.virtualUTC=n-Ys(r,e,s)*1e3}tick(t,e,s,i,o=Date.now()){this.virtualUTC===null&&e!==1&&(this.virtualUTC=o),this.virtualUTC!==null&&(this.virtualUTC+=t*e*1e3);const n=this.virtualUTC??o,r=Math.floor(n/6e4);return(r!==this.minute||this.lastZone!==s||!s)&&(this.minute=r,this.lastZone=s,this.offset=Ys(n,s,i)),{utc:n,hour:Nl(n,this.offset),dateId:Math.floor((n+this.offset*1e3)/864e5)}}}const za={lightRain:[.25,0],moderateRain:[.6,0],heavyRain:[1,0],lightSnow:[0,.25],moderateSnow:[0,.6],heavySnow:[0,1]};function Ol(a,t){const s=Math.max(a.precipitation,a.rain+a.showers,0)*3600/(a.interval&&a.interval>0?a.interval:3600),i=a.weather_code,o=s>0?+(s>=(t?.5:2.5))+ +(s>=(t?1.5:7.5)):[55,65,67,75,82,86,95,96,99].includes(i)?2:[53,57,63,73,81].includes(i)?1:0;return t?["lightSnow","moderateSnow","heavySnow"][o]:["lightRain","moderateRain","heavyRain"][o]}function Bl(a){const t=a.current;if(![t?.weather_code,t?.cloud_cover,t?.precipitation,t?.rain,t?.showers,t?.is_day,a.utc_offset_seconds].every(Number.isFinite)||!a.timezone)throw new Error("气象数据不完整");const s=t.weather_code,i=s>=71&&s<=77||s===85||s===86,n=s>=51||Math.max(t.rain,t.showers,t.precipitation)>0||i?Ol(t,i):null,[r,l]=n?za[n]:[0,0],h=at(t.cloud_cover/100);return{kind:n||(s>=3||h>=.83?"overcast":s===2||h>.32?"cloudy":"clear"),cloud:h,code:s,wet:r,snow:l,wind:typeof t.wind_speed_10m=="number"&&Number.isFinite(t.wind_speed_10m)&&typeof t.wind_direction_10m=="number"&&Number.isFinite(t.wind_direction_10m)?{speed:at(t.wind_speed_10m,0,32),direction:rt(t.wind_direction_10m,360)}:void 0,isDay:t.is_day===1,sunrise:a.daily?.sunrise?.[0]??"",sunset:a.daily?.sunset?.[0]??"",tz:a.timezone,offset:a.utc_offset_seconds,offline:!1}}function io(a){return{kind:"cloudy",cloud:.48,wet:0,snow:0,code:2,sunrise:"",sunset:"",isDay:null,tz:a.tz,offset:Math.round(a.lon/15)*3600,offline:!0}}function Re(a,t){if(t==="auto")return a;const[e,s]=t==="clear"||t==="cloudy"||t==="overcast"?[0,0]:za[t],i=t==="clear"?.21:t==="cloudy"?.56:t==="overcast"?.93:.8+.2*(e+s);return{...a,kind:t,cloud:i,wet:e,snow:s,wind:void 0}}const Ul={clear:{speed:2.9,direction:58},cloudy:{speed:4.8,direction:47},overcast:{speed:6.2,direction:35},lightRain:{speed:4.4,direction:67},moderateRain:{speed:7.6,direction:55},heavyRain:{speed:12.6,direction:42},lightSnow:{speed:2.4,direction:332},moderateSnow:{speed:4.8,direction:348},heavySnow:{speed:8.2,direction:18}};function oo(a,t=null){return t??a.wind??Ul[a.kind]}class Wl{constructor(t,e=10){y(this,"timer");y(this,"request");y(this,"active",!1);y(this,"report");this.place=t,this.period=e,this.report=io(t)}setPeriod(t){this.period!==t&&(this.period=t,this.active&&(clearInterval(this.timer),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}setPlace(t){this.place=t,this.report=io(t),this.setActive(this.active,!0)}setActive(t,e=!1){t===this.active&&!e||(this.active=t,clearInterval(this.timer),this.request?.abort(),this.request=void 0,t&&(this.poll(),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}async poll(){if(!this.active||this.request)return;const t=new AbortController;this.request=t;const e=new URLSearchParams({latitude:String(this.place.lat),longitude:String(this.place.lon),current:"weather_code,cloud_cover,precipitation,rain,showers,is_day,wind_speed_10m,wind_direction_10m",wind_speed_unit:"ms",daily:"sunrise,sunset",timezone:"auto",forecast_days:"1"}),s=window.setTimeout(()=>t.abort(),8e3);try{const i=await fetch("https://api.open-meteo.com/v1/forecast?"+e,{signal:t.signal,cache:"no-store",credentials:"omit"});if(!i.ok)throw new Error(String(i.status));const o=Bl(await i.json());this.request===t&&!t.signal.aborted&&(this.report=o)}catch{this.request===t&&(this.report={...this.report,offline:!0})}finally{clearTimeout(s),this.request===t&&(this.request=void 0)}}}const Le=6,Ri=X*Le*.5;class no{constructor(t=X,e=Le,s=Fs,i=!0){y(this,"rampDistance");y(this,"travel",0);y(this,"runningSeconds",0);y(this,"speed",1);y(this,"acceleration",0);y(this,"phase","cruising");y(this,"elapsed",0);y(this,"target",1/0);y(this,"start",0);y(this,"booked",!1);y(this,"hold",0);this.cruise=t,this.ramp=e,this.dwellTime=s,this.service=i,this.rampDistance=t*e*.5}get occupied(){return this.target<1/0}get phaseSeconds(){return this.elapsed}get stopping(){return this.booked&&this.occupied}get dwell(){return this.phase==="dwell"?this.elapsed:-1}get regularStop(){return this.service&&this.hold===this.dwellTime}get doors(){return this.regularStop?k(.48,1.61,this.dwell)*(1-k(8.26,9.42,this.dwell)):0}get bridge(){return this.regularStop?k(.12,.63,this.dwell)*(1-k(9.4,9.9,this.dwell)):0}reset(){this.target=1/0,this.phase="cruising",this.speed=1,this.elapsed=this.acceleration=0,this.booked=!1}book(t,e,s=this.dwellTime){this.hold=s,this.target=t+(e?wt:0),this.booked=e}revise(t,e){this.phase==="cruising"&&this.occupied&&(!e||t+wt-this.travel>=this.rampDistance)&&this.book(t,e)}advance(t){let e,s=t;for(;t>1e-9;){if(this.phase==="cruising"){const n=this.target-(this.booked?this.rampDistance:0),r=Math.max(0,(n-this.travel)/this.cruise);if(r>t){this.travel+=t*this.cruise;break}if(t-=r,this.travel=n,!this.booked){e={at:n,stopped:!1},this.target=1/0;continue}this.start=n,this.phase="braking",this.elapsed=0;continue}const i=this.phase==="dwell"?this.hold:this.ramp,o=Math.min(t,i-this.elapsed);if(this.phase==="dwell"&&(s-=o),this.elapsed+=o,t-=o,this.phase!=="dwell"){const n=this.elapsed/this.ramp,r=this.phase==="braking"?1:-1;this.speed=.5+.5*r*Math.cos(Math.PI*n),this.acceleration=-r*Math.sin(Math.PI*n),this.travel=this.start+this.rampDistance*(n+r*Math.sin(Math.PI*n)/Math.PI)}if(this.elapsed<i-1e-9)break;this.elapsed=this.acceleration=0,this.phase==="braking"?(this.start=this.travel=this.target,this.target=1/0,this.phase="dwell",this.speed=0,e={at:this.travel,stopped:!0}):this.phase==="dwell"?this.phase="departing":(this.speed=1,this.phase="cruising")}return this.runningSeconds+=s,e}}const bt=15,Se=30,Us=new R(1.495,3.398,1.806),fe=new R(-4.94,2.422,-2.81),Do=new bs(-.089,-2.219,0,"YXZ"),je=2.128,Ve=1.362,ao=new R(.092*je,.343*Ve,.028),Aa=ao.clone().applyEuler(Do).add(fe);Aa.z+=wt;const ql=new Ie([Aa,new R(-5.78,3.31,3.48),new R(-5.11,3.86,5.36),new R(-3.73,3.58,1.78),new R(-3.34,2.69,-2.62),new R(-.57,2.97,-4.22),new R(2.95,3.63,-2.58),new R(4.52,4.26,3.52),new R(4.75,5.33,10.83),new R(2.57,7.53,15.41),new R(-2.73,7.51,13.76),new R(-4.18,4.89,7.2),new R(-3.35,3.07,.15),new R(.36,2.48,-2.11),new R(2.61,3.66,-.38),Us],!1,"centripetal");function us(a,t){const e=at(a,0,bt),s=e<1?e*e*(2-e):e>14?15-(15-e)**2*(2-(15-e)):e;return ql.getPoint(s/bt,t)}class jl{constructor(t,e,s){y(this,"star",new R);y(this,"anchor");y(this,"shoreZ");y(this,"approach",0);y(this,"dwell",-1);y(this,"flight",-1);y(this,"age",-1);this.motion=t,this.replay=s,this.anchor=e,this.shoreZ=t.travel-e}get inPainting(){return this.age>=0}get nightStart(){return this.anchor+wt+(bt-Le*.5)*X}get timeToNight(){return(this.anchor+wt-this.motion.travel)/X+Le*.5+bt}update(t,e,s){const i=this.motion;this.shoreZ=i.travel-this.anchor,this.age=s?e:-1,this.dwell=i.dwell,this.approach=i.phase==="braking"?k(3.45,5.99,i.phaseSeconds):i.phase==="dwell"||t<=bt+1e-5?1:0,this.flight=s?bt+e:i.phase==="departing"||i.phase==="cruising"&&t<bt?Math.max(0,bt-t):-1,us(this.flight,this.star),this.flight<0&&(this.star.z+=this.shoreZ-wt)}}const Vl=new Ie([[-10.2,3.67,-1.87],[-10.78,3.83,-1.62],[-11.64,4.47,-.34],[-11.21,4.03,-3.91],[-8.77,3.81,-8.84],[-2.47,3.68,-12.64],[4.81,3.93,-11.14],[10.89,5.72,-5.2],[14.58,9.45,6.02],[10.86,14.28,20.34],[-3.49,15.72,23.62],[-13.34,11.4,11.84],[-10.21,6.17,-5.67],[-.83,3.77,-12.26],[7.93,4.55,-7.59],[10.34,4.07,-2.71]].map(([a,t,e])=>new R(a,t,e)),!1,"centripetal"),Wt=Mt.lerp;class Hl{constructor(){y(this,"eye",new R);y(this,"aim",new R);y(this,"sight",new R);y(this,"station",new R);y(this,"from",new R);y(this,"width",0);y(this,"dx",0);y(this,"dy",0)}arrive(t,e,s,i,o){if(t.flight>=0||t.dwell>=0||o<=0||t.approach>=1)return s;const n=k(.006,.306,o),r=Math.atan2(e.x,-e.z),l=Wt(17.64,13.23,k(.12,.55,o));this.from.set(l*Math.sin(r),4.22+.233*Math.cos(Math.PI*o),-l*Math.cos(r)),e.lerp(this.from,n);const h=Math.max(11.93,5.21*i);return Wt(s,Math.min(77,Math.atan(h/(2*l*i))*360/Math.PI),n)}stationView(t,e){const s=Math.max(0,t.dwell),i=k(.24,5.62,s)*(1-k(7.16,10,s))*(e?.44:1);this.eye.set(-10.2+2.18*i,3.67-.606*i,-1.87+2.11*i),this.aim.set(fe.x+.93-.831*i,fe.y-.131+.109*i,fe.z+t.shoreZ-.714+.69*i),this.width=8.75-4.79*i}flightView(t,e){const s=t.flight;Vl.getPoint(s/bt,this.eye);const i=k(0,1.42,s)*(1-k(13.23,15,s)),o=k(12.96,15,s);if(this.aim.set(t.star.x*.664,.638+t.star.y*.685,t.star.z*.88+.564),this.station.set(fe.x+.93,fe.y-.131,fe.z+wt-.714),this.aim.lerp(this.station,1-k(0,1.42,s)),this.aim.lerp(this.sight.set(1.34,3.14,1.862),o),this.width=8.75+4.34*i+6.82*k(6.2,9.55,s)*(1-k(10.1,12.8,s)),e){const n=Wt(-1.26,1.26,k(.25,14.38,s));this.eye.lerp(this.from.set(17.77*Math.sin(n),5.09,-17.77*Math.cos(n)+2),i),this.aim.lerp(this.sight.set(0,3.19,5.46),.57*i),this.width+=11*i}}nightView(t,e){const s=k(.27,18.75,t),i=k(.18,8.76,t),o=k(12.31,21.89,t),n=i*(1-o),r=56.9+3.2*k(18.75,27.4,t),l=Wt(10.34,r,s)+n*3.67;this.eye.set(l,Wt(4.07,8.29,s)+n*.62,Wt(-2.71,-11.46,s)+10.05*n),this.aim.set(1.34*(1-i),Wt(3.14,2.07,i),Wt(1.862,-1.5,o)+10.56*n),this.dx=-.207*o,this.dy=-Wt(.112,.166,o)*i*Math.min(1,.68*e+.27),this.width=Wt(8.75,1.48*r,s)+5.82*n}frame(t,e,s,i,o){const n=t.approach*(1-k(Se-6,Se,t.age));this.dx=this.dy=0,t.inPainting?this.nightView(t.age,i):t.flight>=0?this.flightView(t,o):this.stationView(t,o),t.flight<0&&(this.width=Math.max(2.031*i,this.width));const r=this.eye.distanceTo(this.aim),l=this.width/(2*i*Math.tan(38.5*Math.PI/180));if(r<l){const c=Wt(.48,1,k(6,18,t.age));this.eye.sub(this.aim).multiplyScalar(Wt(1,l/r,c)).add(this.aim)}const h=at(Math.atan(this.width/(2*i*this.eye.distanceTo(this.aim)))*360/Math.PI,16,77);return e.lerp(this.eye,n),s.lerp(this.aim,n),{k:n,fov:h,dx:this.dx,dy:this.dy}}}const Gl=`
#ifdef GLASS
uniform vec3 uWipe;
uniform float uSpeed;
float clearedPane(vec2 xy) {
  vec2 arm=vec2(.91-abs(xy.x),xy.y-2.016);
  float a=atan(arm.x,arm.y);
  float stroke=acos(clamp((a-.038)/.389,-1.,1.))*.159154943;
  float last=min(fract(1.+uWipe.x-stroke*uWipe.y),fract(1.+uWipe.x-(1.-stroke)*uWipe.y));
  float fan=smoothstep(.31,.356,length(arm))*(1.-smoothstep(.902,.927,length(arm)));
  fan*=1.-smoothstep(.383,.399,abs(a-.038));
  return fan*(1.-smoothstep(.034,.87-.41*uRain,last/max(.5,uWipe.z)));
}
vec3 glassBeads(vec2 p,float scale,float load) {
  vec2 uv=p*scale;
  vec2 index2=floor(uv);
  float seq=hash21(index2+.792);
  float r=hash21(index2+10.77);
  float phase=fract(seq+uTime*(.18+.34*r));
  vec2 center=.25+.5*vec2(r,hash21(index2+3.3));
  center.y-=.134*smoothstep(.35,.91,phase);
  vec2 q=(fract(uv)-center)*vec2(1.,.84);
  float radius=(.10+.17*seq)*smoothstep(0.,.21,phase)*(1.-smoothstep(.84,1.,phase));
  float aa=max(.023,.56*fwidth(uv.x)+.22*fwidth(uv.y));
  float bead=(1.-smoothstep(radius-aa,radius+aa,length(q)))*smoothstep(.0,.16,radius)
    *smoothstep(.0,.13,load-r*.86);
  float pin=1.-smoothstep(.0,.15+aa,length(q-vec2(-.05,.073)));
  return vec3(bead,bead*pin,bead*smoothstep(-.02,.15,-q.y));
}
void wetPane(inout vec3 rgb,inout float alpha,float side,float dist){
  if(uRain<.012 || dist>54.) return;
  vec2 p=vec2(mix(vLocal.x,vLocal.z,side),vLocal.y);
  float nearPane=1.-smoothstep(23.,54.,dist);
  float fresh=(1.-side)*clearedPane(p);
  float load=smoothstep(.017,.37,uRain)*nearPane*(1.-fresh);
  vec3 beads=glassBeads(p,10.4,load);
  if(uPaintDetail>.31)beads+=glassBeads(p+2.17,17.8,load*.86)*.68;
  // 行车产生的侧向气流将水珠拉成长线，速度降低后水痕逐渐竖直。
  float gutter=p.x+p.y*side*uSpeed*.88;
  float wobble=.019*sin(p.y*14.8+uTime*1.7+gutter*8.)+.008*sin(gutter*21.+p.y*43.);
  float lane=(gutter+wobble)*5.9;
  float bias=hash21(vec2(floor(lane),.418));
  float run=fract(.54*p.y+uTime*(.39+.53*bias)+bias);
  float aa=max(.014,.41*fwidth(lane));
  float trail=(1.-smoothstep(.042-aa,.079+aa,abs(fract(lane)-.5)))*smoothstep(.32,.59,bias)
   *smoothstep(.0,.054,run)*(1.-smoothstep(.064,.81,run))*load*smoothstep(.29,.89,uRain);
  float body=beads.x+.87*trail;
  rgb*=1.-.28*body-.093*load;
  rgb+=vec3(.69,.865,1.)*(.62*beads.y+.22*beads.z+.45*trail+.067*load)*(.68+.32*uDay);
  alpha=clamp(alpha+.25*body+.095*load-.105*fresh*nearPane, .054,.97);
}
#endif
`,$l=`
#ifdef PLAYER_COAT
varying vec3 vCoach;
uniform vec3 uPaintOrigin;
uniform float uPaintAge,uCoatWeight;

float goldLine(float x,float w){
  float aa=max(.0004,.62*fwidth(x));
  return 1.-smoothstep(w-aa,w+aa,abs(x));
}
float giltStar(vec2 p,float r){
  vec2 q=abs(p)/r;
  float d=max(q.x,q.y*.79)+2.41*min(q.x,q.y*.79);
  float aa=max(.031,.52*fwidth(d));
  return 1.-smoothstep(1.-aa,1.+aa,d);
}

// 两条相反的涡流夹着一线暖色。漆纹和金箔颗粒都在车身局部坐标里。
vec3 blueHour(vec2 p,vec3 n,float bands,float rim,float stripe,float roof){
  float bay=floor((p.x+.35)/4.205);
  float x=mod(p.x+.35,4.205);
  float offset=hash21(vec2(bay,1.319));
  vec2 curl=vec2(x-1.43-.46*offset,p.y-1.268-.064*cos(bay));
  vec2 bend=curl*vec2(.711,1.34);
  float turn=5.65*pow(1.-smoothstep(.025,1.127,length(bend)),1.77);
  float s=sin(turn),c=cos(turn);
  vec2 q=(mat2(c,s,-s,c)*bend-bend)/vec2(.711,1.34)+p;
  float eddy=.127*sin(q.x*1.81+q.y*.86)+.071*sin(q.x*3.42-q.y*1.46);
  vec2 uv=vec2(q.x,q.y+eddy);
  vec2 brush=loadedBrush(uv*vec2(3.64,16.9));
  float ridge=sin(uv.y*32.7+uv.x*1.34+2.1*brush.x);
  float light=.21+.19*ridge+.63*brush.x+.19*brush.y;
  light+=.36*noise2(uv*vec2(.822,4.783))+.12*sin(uv.y*15.2);
  vec3 dark=vec3(.016,.039,.153);
  vec3 blue=mix(dark,vec3(.056,.183,.479),smoothstep(.106,.574,light));
  blue=mix(blue,vec3(.171,.484,.735),.898*smoothstep(.52,.992,light));
  blue+=vec3(.043,.104,.164)*brush.y;
  float wave=p.y-(1.268+.113*sin(1.704*p.x-.35)+.078*sin(2.807*p.x+.5));
  float braid=goldLine(wave+.021*brush.x,.009)*smoothstep(.42,.98,cos(.68*p.x));
  vec3 leaf=mix(vec3(.776,.364,.053),vec3(1.,.837,.294),
      clamp(.638+brush.x*.767+.147*ridge+.088*sin(uv.x*16.),0.,1.));
  vec3 gilt=mix(leaf,vec3(1.,.968,.675),.34*brush.y+.12*rim);
  // 主金带内嵌暗蓝细缝，沿车门、转角、尾车连续延伸。
  float waist=abs(p.y-1.791);
  float hollow=goldLine(waist-.108,.017);
  float line=goldLine(p.y-1.535,.017)+goldLine(p.y-1.582,.008)
    +goldLine(p.y-3.282,.018)+goldLine(p.y-3.315,.006)+goldLine(p.y-.993,.012);
  float foil=max(stripe*(1.-.956*hollow),min(1.,line+braid)*(1.-roof));
  vec3 paint=mix(blue,gilt,foil);
  // 各车窗之间星芒的大小与偏心圆环分别变化，星位始终贴着钣金。
  float upper=step(2.59,p.y);
  float span=mix(1.362,1.933,upper);
  float id=floor((p.x+.031)/span);
  float seed=hash21(vec2(id,upper+5.13));
  vec2 d=vec2(mod(p.x+.031,span)-span*(.39+seed*.22),
    p.y-mix(1.284+.064*cos(id*3.94),3.467+.023*sin(id*2.8),upper));
  float r=(.061+.104*seed)*(1.-.358*upper);
  float distanceToStar=length(d);
  float phi=atan(d.y,d.x+.00001);
  float halo=1.-smoothstep(.25*r,2.03*r,distanceToStar);
  float flank=distanceToStar-(1.314+.081*sin(4.*phi+id))*r;
  float broken=goldLine(flank,.012)*(.64+.36*sin(phi+id));
  float disc=1.-smoothstep(.37*r,.84*r,distanceToStar);
  float crossStar=giltStar(d,r);
  float star=max(mix(crossStar,disc,step(.45,seed)),broken*.84);
  float sparkle=giltStar(d,.59*r);
  float pulse=.926+.074*sin(1.46*uTime+id*13.);
  float sweepGold=mod(uTime,29.7)*13.6-2.;
  float starPulse=1.-smoothstep(.15,2.14,abs(vCoach.z-sweepGold-.74*upper));
  paint+=vec3(1.,.776,.273)*starPulse*(.87*star+.49*halo+.58*sparkle);
  float night=1.-uDay;
  float a=clamp(star+.25*halo+.1*brush.x*halo,0.,1.)*(1.-stripe);
  paint=mix(paint,mix(gilt,vec3(1.,.967,.712),sparkle),a);
  vec2 dustUV=p*vec2(4.776,5.665);
  vec2 cell=floor(dustUV);
  float fleck=hash21(cell+23.);
  vec2 speck=fract(dustUV)-vec2(.2+.6*hash21(cell+.93),.2+.6*hash21(cell));
  float dust=giltStar(speck,.148)*step(.828,fleck)*(1.-stripe);
  paint=mix(paint,gilt,dust);
  float exposure=.738+.294*bands+.058*n.y;
  paint*=exposure*mix(vec3(.63,.682,.81),vec3(1.),uDay);
  paint+=vec3(.013,.041,.095)*rim;
  // 金箔有微弱的余辉。夜里仍能读出蓝色暗面，不盖过车灯。
  paint+=night*(vec3(.014,.026,.061)*(1.-foil)
    +vec3(1.,.694,.198)*(.148*foil+.24*a+.104*halo+.201*dust)*pulse);
  return paint;
}

vec3 revealLivery(vec3 base,vec3 n,float bands,float rim){
  if(uPaintAge<0. || uCoatWeight<=.0)return base;
  float stripe=1.-step(.25,abs(vKind-11.));
  float enamel=1.-step(.25,abs(vKind-13.));
  float top=1.-step(.25,abs(vKind-18.));
  if(stripe+enamel+top<.5)return base;
  vec3 d=vCoach-uPaintOrigin;
  float dist=length(d*vec3(1.28,1.18,1.));
  // 从星星接触的曲面向四周铺色，近处较慢，越过首节后加快。
  float radius=uPaintAge*(1.28+.151*uPaintAge);
  vec2 plane=vCoach.zy;
  if(abs(n.z)>.688)plane=vCoach.xy+vec2(.46,0.)*vCoach.z;
  if(abs(n.y)>.69)plane=vec2(vCoach.z,3.9+vCoach.x);
  float grain=noise2(plane*vec2(2.42,11.));
  float fringe=noise2(plane*vec2(9.,51.));
  float edge=radius-dist+smoothstep(.02,.92,dist)*(.62*grain+.204*fringe-.43);
  float amount=smoothstep(-.145,.167,edge)*smoothstep(.0,.124,uPaintAge);
  if(amount<.001 && edge<-.54)return base;
  vec3 wet=blueHour(plane,n,bands,rim,stripe,top);
  // 车头落点保留从画里飞来的四角星，特写和日常运行都在原位。
  if(dist<.398){
    vec2 mark=d.zy;
    float orbit=length(mark);
    float aura=1.-smoothstep(.028,.259,orbit);
    float crossLight=giltStar(mark,.152);
    float catchLight=giltStar(mark,.081);
    float rimGold=goldLine(orbit-.176-.012*sin(30.*mark.y-8.*mark.x),.008);
    float twinkle=.74+.26*sin(1.6*uTime);
    vec3 leaf=mix(vec3(1.,.745,.15),vec3(1.,.999,.816),catchLight);
    wet=mix(wet,vec3(.019,.082,.247),aura*.98);
    wet=mix(wet,leaf,max(crossLight,.88*rimGold));
    wet+=vec3(1.,.762,.26)*aura*twinkle*(.191+.17*(1.-uDay));
  }
  float trail=1.-smoothstep(.0,.61,abs(edge+.017));
  float lip=goldLine(edge+.016,.017+.044*fringe);
  vec3 result=mix(base,wet,amount);
  result+=vec3(1.,.658,.138)*(.31*trail+lip*.877)*smoothstep(0.,.22,uPaintAge);
  return mix(base,result,uCoatWeight);
}
#endif
`,$s=`
vec2 pigment(vec2 p){
  float brushWidth=max(fwidth(p.x),fwidth(p.y));
  vec2 q=p;
  q.y+=.37*sin(q.x*1.18+.37*q.y)+.09*sin(q.x*2.7);
  q.x+=floor(q.y)*.688;
  vec2 id=floor(q);
  float s=hash21(id);
  vec2 uv=fract(q)-.5;
  uv.y+=uv.x*(s-.5)*.65;
  float clump=.5+uv.y*.079+.05*cos(uv.x*7.+s*19.);
  float stripe=sin(uv.y*17.+uv.x*2.+s*31.);
  float h=1.-smoothstep(.19,clump,length(uv*vec2(.81,1.03)));
  float tip=h*(.58+.42*sin(2.7*uv.y+1.33));
  float ridges=h*(.54*stripe+.31*cos(uv.y*31.+s*2.8));
  float weight=1.-smoothstep(.46,1.9,brushWidth);
  float light=(s-.5)*.65+.24*tip+uv.y*h*.91+.088*ridges;
  return vec2((light-.1)*weight,tip*weight);
}
vec2 loadedBrush(vec2 p){
  vec2 brush=pigment(p);
  if(uPaintDetail>1.5)brush=brush*.81+.29*pigment(p*vec2(1.671,2.017)+3.846);
  return brush;
}
`,Xl=`
${$s}
vec3 oilSurface(vec3 base,vec3 normal,vec3 eye,float rim){
  vec2 uv=vLocal.zy+vec2(.36,-.31)*vLocal.x;
  if(abs(normal.z)>.68)uv=vLocal.xy+vec2(.2,.16)*vLocal.z;
  if(abs(normal.y)>.72)uv=vLocal.zx;
  float slant=.059*sin(uv.x*.536+uv.y*2.3);
  vec2 paint=loadedBrush(vec2(uv.x,uv.y+slant)*vec2(2.48,10.7));
  float flick=paint.x;
  float facing=.47+.53*dot(normal,uMoon);
  vec3 lapis=vec3(.029,.071,.216);
  vec3 cobalt=vec3(.102,.259,.529);
  vec3 gold=vec3(1.,.793,.267);
  vec3 value=base;
  #ifdef INK
    value=mix(lapis*.53,vec3(.106,.190,.31),.32+.27*flick);
  #elif defined(RIDER)
    vec3 silhouette=mix(vec3(.071,.088,.163),vec3(.239,.221,.226),
      smoothstep(.05,.86,dot(vColor,vec3(.21,.71,.08))));
    value=silhouette+vec3(.124,.108,.06)*flick+gold*rim*.17;
  #elif defined(CABIN)
    value=mix(base*vec3(.872,.735,.61),vec3(.92,.635,.19),.12+.19*paint.y);
  #elif defined(GLASS)
    float reflected=dot(reflect(-eye,normal),uMoon);
    float candle=smoothstep(.55,.78,base.r);
    vec3 pane=mix(lapis,vec3(.928,.581,.124),candle);
    pane=mix(pane,vec3(1.,.903,.491),candle*smoothstep(1.9,3.,vLocal.y));
    value=mix(base,pane,.73)+flick*vec3(.156,.123,.089);
    value+=gold*pow(max(0.,reflected),121.)*.44;
  #elif defined(CABLE)
    value=vec3(.075,.124,.236)+.124*facing*vColor;
  #elif defined(PLANTS)
    value=mix(vec3(.02,.054,.184),vec3(.067,.203,.348),.25+.45*facing+.27*paint.x);
  #else
    float tone=dot(vColor,vec3(.26,.63,.11));
    vec3 shade=mix(lapis,cobalt,.17+.76*tone);
    vec3 light=mix(vec3(.093,.214,.445),vec3(.711,.823,.872),tone*tone);
    float broad=.42+.24*facing+.16*normal.y+.14*smoothstep(.21,.42,base.b);
    value=mix(shade,light,broad)+vec3(.079,.133,.168)*flick;
    float white=smoothstep(.74,.939,tone);
    value+=white*vec3(.094,.118,.124);
    float red=smoothstep(.21,.58,vColor.r-max(vColor.g,vColor.b));
    if(abs(vKind-11.)<.3)red=1.;
    value=mix(value,mix(vec3(.472,.057,.094),vec3(.991,.179,.072),.28+.48*facing+.43*flick),red);
    if(abs(vKind-10.)<.25)value=gold*(.83+.23*facing+.13*flick)+vec3(.145,.083,.12)*rim;
    if(abs(vKind-2.)<.25 || abs(vKind-31.)<.25 || abs(vKind-9.)<.25)
      value=mix(gold,vec3(1.,.987,.679),.38+.28*flick+.29*rim);
    // Signal 是原色涂装，石墨灰贯通折棚也使用它。
    if(abs(vKind-6.)<.25)value=vColor*vec3(.753,.808,.921)+vec3(.025,.031,.071)*flick;
    if(abs(vKind-5.)<.25)value=mix(vec3(.406,.809,.99),gold,.49+.43*flick);
    value+=vec3(.087,.123,.142)*paint.y*(.37+.45*tone);
    value+=rim*vec3(.072,.104,.143);
    if(vP.y<-.14 && abs(vKind-10.)>.26)
      value=mix(value,lapis,.247+.55*smoothstep(.15,2.75,-vP.y));
  #endif
  return value;
}
`,ge=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(a=>new Nt(...a)),xi=Ge.yaw*Math.PI/180,ro=new R(-Math.sin(xi),0,Math.cos(xi)),Zl=new R(-Math.cos(xi),0,-Math.sin(xi));function lo(a,t,e,s=new R){return s.copy(ro).addScaledVector(Zl,(t-.622)*a.x),s.y=(.544-e)*a.y,s.normalize()}function Ta(a){const t=Math.min(68,Math.max(37,eo(a.x/a.y).distance*1.105));return new R(-ro.x*t,2.059+.111*t,-1.5-ro.z*t)}function Yl(a,t,e){const s=Math.min(Math.tan(77*Math.PI/360),.724/a);t.set(s*2*a,s*2),lo(t,ge[0].x,ge[0].y,e)}const Kl=.34,Jl=1.07,Pa=`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,${Kl},${Jl});
}
`,_a=`
uniform vec2 uChart;
${Pa}
const vec3 front=vec3(-.984807753,0.,.173648178);
const vec3 across=vec3(-.173648178,0.,-.984807753);
// 竖屏中缩短涡心纵轴，让螺旋保持圆润，也为天顶和海天线留出舒展的云带。
float spiralScale(){
  return clamp(uChart.x/(uChart.y*1.61),.408,1.18);
}
vec3 vaultRay(vec2 st){
  vec2 d=(st-vec2(.622,.544))*uChart;
  return normalize(front+across*d.x-vec3(0.,d.y,0.));
}
vec2 vaultUV(vec3 ray){
  return vec2(.622,.544)+vec2(dot(ray,across),-ray.y)/(max(.23,dot(front,ray))*uChart);
}
`,Ca=`
${_a}
uniform vec4 uOrbs[${ge.length}];
vec2 twist(vec2 p,vec2 c,float span,float winding){
  vec2 axis=vec2(1.61,1./spiralScale());
  vec2 delta=(p-c)*axis;
  float t=smoothstep(.0,1.,1.-length(delta)/span);
  float w=winding*t*t+.035*sin(uStarTime*.24)*t;
  return c+mat2(cos(w),-sin(w),sin(w),cos(w))*delta/axis;
}
vec3 nightPaint(vec3 dir){
  vec2 p=vaultUV(dir);
  float t=uStarTime;
  vec2 q=twist(p,vec2(.378,.243),.255,7.6);
  q=twist(q,vec2(.567,.277),.169,-6.2);
  float flow=sin(9.1*q.x+q.y*4.7+.061*t);
  q.y+=.043*flow+.018*sin(q.x*19.3-.041*t)+.007*sin(q.x*27.2+q.y*18.);
  vec2 grain=q*vec2(47.,181.);
  float bristles=noise2(grain+vec2(-.17*t,0.));
  float ridge=sin(116.*q.y+1.3*flow+2.8*bristles);
  float wet=noise2(q*vec2(6.92,19.91)+vec2(-t*.013,0.));
  float light=.21+.34*wet+.149*ridge+.44*(bristles-.5);
  vec3 blue=mix(vec3(.03,.076,.241),vec3(.053,.233,.531),smoothstep(.12,.62,light));
  blue=mix(blue,vec3(.173,.422,.622),smoothstep(.43,.77,light));
  float wind=1.-smoothstep(.018,.113,abs(q.y-.294-.012*ridge));
  blue=mix(blue,vec3(.461,.68,.748),wind*(.14+.52*wet+.16*ridge));
  float low=1.-smoothstep(.0,.164,max(0.,dir.y));
  blue=mix(blue,vec3(.238,.514,.662)+vec3(.091,.127,.067)*bristles,.79*low);
  blue+=vec3(.172,.147,.026)*pow(low,4.);
  vec2 cell=p*uChart*vec2(39.,43.);
  vec2 id=floor(cell);
  float seed=hash21(id);
  float spark=1.-smoothstep(.011,.076,length(fract(cell)-.19-.61*vec2(hash21(id+4.7),hash21(id+9.1))));
  blue+=vec3(.92,.928,.594)*step(.897,seed)*spark*(.62+.33*sin(seed*179.+t*(.62+seed)));
  for(int i=0;i<${ge.length};i++){
    vec4 star=uOrbs[i];
    float flicker=.928+.068*sin(star.w*7.+t*(.53+star.w*.061));
    vec2 r=(p-star.xy)*uChart;
    float radius=star.z*orbScale();
    float d=length(r)/radius;
    float edge=max(.011,fwidth(d)*.56);
    if(d>5.2)continue;
    float phi=atan(r.y,r.x);
    float drift=phi-.038*t;
    float ring=d+.035*sin(phi*6.+star.w)+.018*sin(phi*13.+.12*t);
    float stria=sin(ring*15.+.74*sin(phi*4.)+bristles*1.02);
    float daub=.49+.51*sin(22.*drift+3.1*stria+sin(phi*15.));
    vec3 halo=mix(vec3(.309,.588,.697),vec3(.867,.778,.297),
        1.-smoothstep(1.18,3.3,ring+(1.-flicker)*1.5));
    float alpha=1.-smoothstep(.84,i==0?2.03:4.94,d);
    blue=mix(blue,halo+vec3(.081,.073,.051)*stria,alpha*flicker*(.76+.153*daub));
    float core=1.-smoothstep(.88-edge,.92+edge,ring);
    if(i==0){
      // 亮面呈弯月，暗面透出一层蓝绿底色。
      vec2 offset=r/radius+vec2(.385,.228);
      float shadow=1.-smoothstep(.769-edge,.81+edge,length(offset)+.014*daub);
      float ember=.5+.5*sin(23.*length(offset)+bristles*2.+sin(drift*4.));
      vec3 shade=mix(vec3(.06,.21,.364),vec3(.26,.54,.567),.44*ember+.38*bristles+.17*stria);
      blue=mix(blue,shade,core*shadow*.94);
      core*=1.-shadow;
    }
    vec3 yellow=mix(vec3(.972,.658,.055),vec3(1.,.931,.414),.5+.26*stria+.21*bristles);
    if(i!=0)yellow=mix(yellow,vec3(1.,.998,.791),1.-smoothstep(.16,.82,d));
    blue=mix(blue,yellow,core*flicker);
  }
  return blue;
}`,No=`
uniform vec4 uPassage;
uniform float uSectionZ;
const float gapCenter=3.9;
float riftWidth(float z,float side){
  float q=z-uSectionZ;
  return uPassage.x*(53.5+3.7*sin(q*.063+side*1.13)+2.2*cos(q*.123-side*.58)
    +1.07*sin(.317*q+side*3.52)+.27*sin(.95*q));
}
float riftEdge(vec2 point){
  float x=point.x-gapCenter;
  return abs(x)-riftWidth(point.y,sign(x));
}
`,Ql=`
// 两列交叉焦散线。投影沿日照方向偏移，沙床、珊瑚和游鱼共享同一组折光。
float caustics(vec3 p){
  vec2 q=p.xz-vec2(0.,uSectionZ)-p.y*uLight.xz/max(.42,uLight.y);
  q*=2.55;
  float a=.87*uTime;
  vec2 drift=vec2(sin(q.y*.74+a)+.39*cos(q.x*1.24-a*.96),
                  cos(q.x*.38-a)+.52*sin(q.y+a*.39));
  vec2 f=q+drift*1.37;
  float v=sin(f.x)+.77*sin(f.y)+.73*cos(f.x-f.y+a*.72);
  float aa=min(.24,.45*fwidth(v));
  return (1.-smoothstep(.018,.154+aa,abs(v)))*(.98-aa*3.);
}
`,tc=new ko(-1,1,1,-1,0,1);class ec extends Qt{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const sc=new ec;class Ws{constructor(t){this._mesh=new $(sc,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tc)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const zs=new R;function qt(a,t,e,s,i,o){const n=2*Math.PI*i/4,r=Math.max(o-2*i,0),l=Math.PI/4;zs.copy(t),zs[s]=0,zs.normalize();const h=.5*n/(n+r),c=1-zs.angleTo(a)/l;return Math.sign(zs[e])===1?c*h:r/(n+r)+h+h*(1-c)}class Fo extends Fe{constructor(t=1,e=1,s=1,i=2,o=.1){const n=i*2+1;if(o=Math.min(t/2,e/2,s/2,o),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:o},n===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const l=new R,h=new R,c=new R(t,e,s).divideScalar(2).subScalar(o),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,p=new R,v=.5/n;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),h.copy(l),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),u[g+0]=c.x*Math.sign(l.x)+h.x*o,u[g+1]=c.y*Math.sign(l.y)+h.y*o,u[g+2]=c.z*Math.sign(l.z)+h.z*o,d[g+0]=h.x,d[g+1]=h.y,d[g+2]=h.z,Math.floor(g/m)){case 0:p.set(1,0,0),f[x+0]=qt(p,h,"z","y",o,s),f[x+1]=1-qt(p,h,"y","z",o,e);break;case 1:p.set(-1,0,0),f[x+0]=1-qt(p,h,"z","y",o,s),f[x+1]=1-qt(p,h,"y","z",o,e);break;case 2:p.set(0,1,0),f[x+0]=1-qt(p,h,"x","z",o,t),f[x+1]=qt(p,h,"z","x",o,s);break;case 3:p.set(0,-1,0),f[x+0]=1-qt(p,h,"x","z",o,t),f[x+1]=1-qt(p,h,"z","x",o,s);break;case 4:p.set(0,0,1),f[x+0]=1-qt(p,h,"x","y",o,t),f[x+1]=1-qt(p,h,"y","x",o,e);break;case 5:p.set(0,0,-1),f[x+0]=qt(p,h,"x","y",o,t),f[x+1]=1-qt(p,h,"y","x",o,e);break}}static fromJSON(t){return new Fo(t.width,t.height,t.depth,t.segments,t.radius)}}const Ft=[Math.PI/2,0,0],lt=[0,Math.PI/2,0],F=[0,0,0],Te=a=>new R(...a);var L=(a=>(a[a.Paint=0]="Paint",a[a.Metal=1]="Metal",a[a.Lamp=2]="Lamp",a[a.Window=3]="Window",a[a.Grass=4]="Grass",a[a.Foam=5]="Foam",a[a.Signal=6]="Signal",a[a.Pearl=7]="Pearl",a[a.Foliage=8]="Foliage",a[a.Neon=9]="Neon",a[a.Fish=10]="Fish",a[a.Livery=11]="Livery",a[a.SnowCap=12]="SnowCap",a[a.Enamel=13]="Enamel",a[a.DetailInk=14]="DetailInk",a[a.Cirrus=15]="Cirrus",a[a.Cloudlet=16]="Cloudlet",a[a.WindowBead=17]="WindowBead",a[a.Roof=18]="Roof",a[a.Platform=19]="Platform",a[a.Flag=20]="Flag",a[a.Linen=21]="Linen",a[a.Chrome=22]="Chrome",a[a.Timber=23]="Timber",a[a.Plaster=24]="Plaster",a[a.Tile=25]="Tile",a[a.Whale=26]="Whale",a[a.SeaStone=27]="SeaStone",a[a.SteelSkin=28]="SteelSkin",a[a.Eye=29]="Eye",a[a.BlackIron=30]="BlackIron",a[a.Amber=31]="Amber",a))(L||{});const qs=3,$t=a=>a.traverse(t=>{t instanceof $&&t.name!=="轮廓"&&t.layers.enable(qs)});function ic(){return{uPassing:{value:new ot(-1e3,0)},uBeacon:{value:new Nt(0,999,0,0)},uTraffic:{value:new Nt(-1e3,0,0,0)},uWipe:{value:new R(0,1,1)},uPlankton:{value:0},uShoal:{value:new Nt},uLunarRail:{value:new ot},uRailArc:{value:new Nt},uSpeed:{value:1},uRiders:{value:null},uTime:{value:0},uTravel:{value:0},uSun:{value:new R},uLight:{value:new R},uDay:{value:1},uDusk:{value:0},uDeck:{value:0},uCloudFade:{value:new Float32Array(Io)},uWind:{value:new ot},uFlow:{value:new ot},uWet:{value:new ot},uDrip:{value:0},uShade:{value:null},uCloudShade:{value:0},uGlints:{value:1},uWindow:{value:null},uWindowView:{value:new R},uLampZ:{value:new R(0,1,0)},uPlatform:{value:new ot(1e3,0)},uIce:{value:0},uPack:{value:0},uPassage:{value:new Nt(0,0,0,0)},uSectionZ:{value:0},uHarbor:{value:new ot},uMistRange:{value:35},uHarborDoor:{value:new Nt},uOil:{value:new Nt},uGallery:{value:0},uStarTime:{value:0},uPaintDetail:{value:1},uFall:{value:new Nt(0,0,-1,0)},uBreach:{value:new Nt(0,0,-1,0)},uMoon:{value:new R(-1,.3,-.25).normalize()},uChart:{value:new ot(1.448,.8145)},uOrbs:{value:ge},uDive:{value:new ot(0,900)},uCalving:{value:new R(0,0,-1)},uCloudFlash:{value:new Nt},uStrike:{value:new R(0,0,10)},uCover:{value:.48},uRain:{value:0},uSnow:{value:0},uLit:{value:0},uEmber:{value:0},uBow:{value:0},uMirror:{value:0},uShadow:{value:null},uShadowVP:{value:new Q},uInkWeight:{value:1},uShadowStep:{value:0},uDpr:{value:1},uViewport:{value:new ot}}}function oc(a,t,e,s,i,o,n=1){const r=t<0?1:1-Math.exp(-t*1.05),l=Math.min(20,1+n/580),h=t<0?1:1-Math.exp(-t*1.05*l);a.uSun.value.lerp(new R(e.x,e.y,e.z),h).normalize(),a.uDay.value+=(e.day-a.uDay.value)*h,a.uDusk.value+=(e.twilight-a.uDusk.value)*h,a.uCover.value+=(s.cloud-a.uCover.value)*r,a.uRain.value+=(s.wet-a.uRain.value)*r,a.uSnow.value+=(s.snow-a.uSnow.value)*r;const c=s.kind==="overcast"||s.wet>0||s.snow>0;a.uDeck.value=t<0?Number(c):oe(a.uDeck.value,Number(c),.58,t);const u=e.elevation<-.833||s.wet>0||s.snow>0;a.uLit.value=t<0?Number(u):oe(a.uLit.value,Number(u),2*l,t),a.uEmber.value+=(Number(i)*e.twilight-a.uEmber.value)*h,a.uBow.value=o;const d=new R(-e.x,Math.max(.32,-e.y),-e.z).normalize(),f=new R(e.x,Math.max(.14,e.y),e.z).normalize();f.lerp(d,1-k(-7,-1,e.elevation)).normalize(),a.uLight.value.lerp(f,h).normalize()}const ce=`
uniform float uTime, uTravel, uDay, uDusk, uCover, uRain, uSnow;
uniform float uLit, uEmber, uBow, uMirror, uInkWeight;
uniform vec3 uSun, uLight, uStrike;
uniform float uDeck, uIce, uPack, uPlankton;
uniform vec4 uRailArc;
uniform vec4 uTraffic;
uniform vec2 uHarbor;
uniform float uMistRange, uStarTime, uPaintDetail;
uniform vec4 uOil;
uniform vec3 uMoon;
${No}
const float returnX = ${G.toFixed(3)};
float ghostLamp(vec3 pos) {
  if (uTraffic.z<=0.) return 1.;
  float range = 1.-smoothstep(2.,20.,abs(pos.z-uTraffic.x+6.));
  float beat = sin(13.1*uTime+pos.x)*.58+sin(7.3*uTime+pos.z-uTravel)*.42;
  return 1.-.67*uTraffic.z*range*smoothstep(.12,.71,beat);
}
uniform vec4 uCloudFlash;
uniform vec2 uWind, uFlow, uWet;
uniform float uCloudShade, uGlints;
uniform sampler2D uShade;
float sat(float x) { return clamp(x, 0., 1.); }
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash21(i), hash21(i+vec2(1,0)), f.x),
             mix(hash21(i+vec2(0,1)), hash21(i+vec2(1,1)), f.x), f.y);
}
// 雾层中心靠近驾驶室，避免竖屏远摄时车头也被完全吞没。
vec3 harborAir(vec3 dir){
  float height=smoothstep(-.31,.41,dir.y);
  vec3 low=mix(vec3(.114,.178,.253),vec3(.462,.593,.667),uDay);
  vec3 high=mix(vec3(.037,.064,.138),vec3(.252,.337,.451),uDay);
  vec2 p=dir.xz*3.4+dir.y*vec2(4.1,12.6)-uFlow*.003;
  float veil=noise2(p)*.62+noise2(p*2.43+uTime*.057)*.38;
  vec3 haze=(mix(low,high,height)+vec3(.075,.094,.099)*(veil-.32))*(.81-.24*uDay);
  return haze+vec3(.44,.53,.73)*uCloudFlash.w*exp(-16.*dot(dir-uCloudFlash.xyz,dir-uCloudFlash.xyz));
}
vec3 harborMist(vec3 painted,vec3 pos){
  if(uHarbor.x<.001)return painted;
  vec3 ray=pos-cameraPosition;
  float range=distance(pos,mix(cameraPosition,vec3(3.1,2.24,0.),.79));
  vec2 p=(pos.xz-vec2(0.,uTravel)-uFlow*.18)*vec2(.087,.044);
  float eddy=noise2(p+pos.y*.065);
  float bank=(1.-smoothstep(.0,4.,abs(pos.y-.48)))*(.07+.16*eddy);
  float veil=pow(smoothstep(5.2,uMistRange,range),1.74);
  veil+=smoothstep(3.,22.,range)*(1.-veil)*(bank+.09*eddy);
  float wash=dot(painted,vec3(.25,.62,.13));
  vec3 cool=mix(painted,vec3(.81,.94,1.074)*wash,.33);
  cool*=mix(.91-.27*uDay,1.,smoothstep(.54,1.,max(painted.r,painted.g)));
  return mix(painted,mix(cool,harborAir(normalize(ray)),veil),uHarbor.x);
}
float precipitation() { return sat(uRain+uSnow); }
float gloom() {
  return sat(smoothstep(.52,1.,uCover)*.41 + uDeck*.14 + precipitation()*.45);
}
float weatherFog(float dist) {
  float path = max(0.,dist-length(cameraPosition.xz)-5.);
  float p = precipitation();
  return 1.-exp(-path*(.002*uDeck + .009*p + .032*p*p));
}
float exposure() { return 1.-.07*uDeck-.24*uRain-.155*uSnow; }
// 模型烘焙的厚度投影随风移动。用海面里程和高度重建光线在云底的落点，轨道与海面共用 2520 米循环。
float cloudAt(vec3 p) {
  float strength = uCloudShade*uDay*(1.-uDeck)*smoothstep(.005,.16,uCover)*smoothstep(-.025,.19,uSun.y);
  if (strength < .004) return 0.;
  vec2 plane = p.xz + uSun.xz*(42.-p.y)/max(.32,uSun.y) - vec2(0.,uTravel) - uFlow*.58;
  vec2 uv = plane/vec2(252.,315.);
  float cover = texture2D(uShade,uv).r;
  float shade = smoothstep(.05,.92,cover);
  return strength*shade*(.72+.28*smoothstep(.12,.57,uCover));
}
vec3 cloudTint(float amount) {
  return mix(vec3(1.),vec3(.631,.765,.924),amount);
}
vec3 hazeColor() {
  vec3 h = mix(vec3(.105,.195,.385), vec3(.67,.905,1.), uDay);
  h = mix(h, vec3(.995,.588,.404), uDusk*.84);
  return mix(h, mix(vec3(.11,.16,.27),vec3(.61,.735,.83),uDay), gloom()*.91);
}
`,La=`
attribute vec4 aRider;
attribute vec4 aRig;
uniform highp sampler2D uRiders;
mat4 readJoint(float id) {
  ivec2 uv = ivec2(int(id)*4,int(aRider.x));
  return mat4(texelFetch(uRiders,uv,0),texelFetch(uRiders,uv+ivec2(1,0),0),
    texelFetch(uRiders,uv+ivec2(2,0),0),texelFetch(uRiders,uv+ivec2(3,0),0));
}
mat4 skinRider() {
  mat4 m = readJoint(aRig.x);
  if (aRig.z>0.) m = m*(1.-aRig.z)+readJoint(aRig.y)*aRig.z;
  return m;
}
`,Ii=`
#ifdef RIDER
  ${La}
  varying float vIndoor;
#endif
#include <skinning_pars_vertex>
attribute vec4 tint;
#ifdef PLAYER_COAT
  varying vec3 vCoach;
#endif
uniform float uTime, uPack, uIce;
uniform vec2 uWind;
#ifdef CLOUD
  uniform float uCloudFade[${Io}];
#endif
varying vec3 vP, vN, vColor, vLocal;
varying float vKind;
#ifdef SIGNS
  varying vec2 vUv;
#endif
#if defined(INK) || defined(CABLE)
  uniform vec2 uViewport;
  uniform float uInkWeight;
#endif
#ifdef INK
  attribute vec3 inkNormal;
  uniform float uDpr;
#endif
#ifdef CABLE
  attribute vec4 aCenter;
  attribute vec3 aTangent;
  varying vec2 vWire;
#endif
void main() {
  vec3 pos = position;
  vec3 surfaceNormal = normal;
  #ifdef PLAYER_COAT
    // 对齐四辆编组的静止坐标。末节沿 Z 反装，推拉门开合时不让星纹滑动。
    float pitch=${St.toFixed(4)};
    float base=floor(modelMatrix[3].z/pitch+.5)*pitch;
    float z=modelMatrix[2].z<0.?base-(pitch-${Yt.toFixed(4)})-position.z:base+position.z;
    vCoach=vec3(position.xy,z);
  #endif
  #ifdef SHARK
    // 脊柱摆幅在背鳍前近似为零，尾柄摆动随波向后传递。
    float turn=uTime*4.8-2.16*pos.z+modelMatrix[3].x;
    float tail=smoothstep(-.7,2.83,pos.z);
    pos.x+=(.017+.482*tail*tail)*sin(turn);
    surfaceNormal.z+=normal.x*tail*.6*cos(turn);
  #endif
  #ifdef RIDER
    if (abs(tint.a*255.-29.)<.5) {
      float beat = abs(mod(uTime+81.*aRider.w,3.78+aRider.z*6.)-.132);
      pos.y = 1.562+(pos.y-1.562)*(.096+.904*smoothstep(.016,.123,beat));
    }
    mat4 rider = skinRider();
    pos = (rider*vec4(pos,1.)).xyz;
    surfaceNormal = mat3(rider)*normal;
    vIndoor = aRider.y;
  #endif
  #ifdef USE_SKINNING
    mat4 deform = getBoneMatrix(skinIndex.x)*skinWeight.x + getBoneMatrix(skinIndex.y)*skinWeight.y
                + getBoneMatrix(skinIndex.z)*skinWeight.z + getBoneMatrix(skinIndex.w)*skinWeight.w;
    deform = bindMatrixInverse*deform*bindMatrix;
    pos = (deform*vec4(position,1.)).xyz;
    surfaceNormal = mat3(deform)*normal;
  #endif
  #ifdef USE_INSTANCING
    pos = (instanceMatrix * vec4(pos, 1.)).xyz;
    mat3 basis = mat3(instanceMatrix);
    vec3 scaleSq = vec3(dot(basis[0],basis[0]), dot(basis[1],basis[1]), dot(basis[2],basis[2]));
    surfaceNormal = basis * (surfaceNormal / max(scaleSq, vec3(.0000001)));
  #endif
  vKind = floor(tint.a*255.+.5);
  float leafHeight = pos.y;
  if (vKind >= 32.) {
    leafHeight = (vKind-32.)*(5.2/223.);
    vKind = 8.;
  }
  vColor = tint.rgb;
  #ifdef RIDER
    vColor *= vec3(1.+aRider.z,1.+aRider.w,1.-aRider.z*.83);
  #endif
  #ifdef CLOUD
    vColor.g = uCloudFade[int(tint.g*255.+.5)];
  #endif
  vLocal = pos;
  #ifdef RIDER
    vLocal = position;
  #endif
  #ifdef USE_SKINNING
    vLocal = position;
  #endif
  #ifdef SIGNS
    vUv = uv;
  #endif
  if(abs(vKind-5.) < .2) {
    float pulse = sin(4.76*pos.z-8.54*uTime+pos.x);
    float roll = sin(1.83*pos.z-6.13*uTime+1.9*pos.x);
    pos.y *= 1.+.166*pulse+.145*roll;
    pos.z += .088*pulse+.039*roll;
    pos.x += .066*roll;
    pos.y -= uIce*(.183+.78*smoothstep(1.66,2.29,abs(pos.x)));
  }
  if(abs(vKind-12.) < .2) {
    // 雪层的底面贴住原屋顶，向上抬出不等厚的积雪，轮廓与实体同步。
    pos.y += uPack*(.113+.012*sin(pos.x*2.54+pos.z*1.78)+.007*cos(pos.z*3.2));
  }
  if(abs(vKind-10.) < .2) {
    float phase = uTime*8.36 - position.z*9.8 + dot(pos.xz,vec2(2.1,.53));
    float tail = smoothstep(-.12,.364,position.z);
    pos.x += (.011+.081*tail)*sin(phase);
    pos.y += .027*cos(.38*phase);
    #ifdef USE_INSTANCING
      if(mod(float(gl_InstanceID),4.)<.5 && vColor.b>.46) vColor = vec3(1.,.653,.189);
    #endif
  }
  vP = (modelMatrix*vec4(pos,1.)).xyz;
  vN = normalize((vec4(normalMatrix*surfaceNormal,0.)*viewMatrix).xyz);
  #if defined(PAINT) || defined(INK) || defined(PLANTS)
    if (abs(vKind-4.)<.2 || abs(vKind-8.)<.2 || abs(vKind-21.)<.2) {
      float phase = dot(pos.xz,vec2(.73,.41)) + uTime*2.63;
      float gust = .77+.26*sin(phase)+.19*sin(phase*.61+pos.y*1.43);
      vec2 air = uWind/(6.+length(uWind));
      if(abs(vKind-4.)<.2) {
        float tip = smoothstep(-.53,.78,pos.y);
        vP.xz += air*gust*.51*tip + vec2(-air.y,air.x)*.113*sin(phase*.8)*tip;
      } else if(abs(vKind-8.)<.2) {
        float tip = smoothstep(.85,5.2,leafHeight);
        vP.xz += air*(.25*gust+.115*sin(phase*.53))*tip;
      } else {
        // 衣物的局部原点在晾衣绳上。衣夹锁住上缘，褶皱沿布料向下传递。
        float h = max(0.,-pos.y);
        float fold = sin(phase*1.51-6.1*h+pos.z*6.65);
        vP.xz += air*(.49*gust+.104*fold)*h;
        vP.y += dot(air,air)*h*(.17+.06*fold);
        vN = normalize(vN+vec3(0.,-.15,.21)*fold*h*length(air));
      }
    }
    if (abs(vKind-20.)<.2) {
      // 旗杆在局部 Z=0。即便船体转向，旗尾也沿世界空间的风向展开。
      vec2 axis = uWind + vec2(.038,.075);
      axis /= max(.0001,length(axis));
      vec2 across = vec2(axis.y,-axis.x);
      float speed = length(uWind);
      float tension = smoothstep(.1,5.7,speed);
      float s = pos.z*length(modelMatrix[2].xyz);
      float phase = uTime*5.4 - s*6.3 + modelMatrix[3].x + pos.y*2.4;
      float pleat = (.11*sin(phase) + .045*sin(phase*1.77-s))*tension;
      vP.xz = modelMatrix[3].xz + axis*s*(.34+.64*tension) + across*(pos.x+s*pleat);
      vP.y -= s*(.79-.74*tension+.043*cos(phase)*tension);
      vN = normalize(vec3(across.x,.11,across.y)-vec3(axis.x,0.,axis.y)*(.52*cos(phase)*tension));
      if(normal.x<0.) vN *= -1.;
    }
  #endif
  #ifdef CEILING
    // 近岸预留最高建筑和塔尖的净空，在外海恢复完整的起伏。
    float shore = 1.-smoothstep(44.,100.,abs(vP.x));
    vP.y += shore*max(0.,46.+1.6*sin(vLocal.z*.051)-vP.y);
  #endif
  vec4 view = viewMatrix*vec4(vP,1.);
  gl_Position = projectionMatrix*view;
  #ifdef CABLE
    // 将实体线缆的外圈拓宽到覆盖边缘采样点，圆柱轴心和受电弓接触位置保持不动。
    vec4 axis = projectionMatrix*modelViewMatrix*vec4(aCenter.xyz,1.);
    vec4 endPoint = projectionMatrix*modelViewMatrix*vec4(aCenter.xyz+aTangent,1.);
    vec2 dir = normalize((endPoint.xy*axis.w-axis.xy*endPoint.w)*uViewport+vec2(1e-7));
    float radius = .5*uViewport.y*projectionMatrix[1][1]*aCenter.w/max(.02,axis.w);
    float paintedWidth = max(.475,radius)*(.98+.205*uInkWeight);
    float grow = (paintedWidth+.806)/max(.001,radius);
    gl_Position = axis+(gl_Position-axis)*grow;
    vec2 offset = .5*uViewport*(gl_Position.xy/gl_Position.w-axis.xy/axis.w);
    vWire = vec2(dot(offset,vec2(-dir.y,dir.x)),paintedWidth);
  #endif
  #ifdef INK
    #ifdef RIDER
      vec3 nv = normalMatrix*mat3(instanceMatrix)*mat3(rider)*inkNormal;
    #elif defined(USE_SKINNING)
      vec3 nv = normalMatrix*mat3(deform)*inkNormal;
    #else
      vec3 nv = normalMatrix*inkNormal;
    #endif
    vec2 edge = normalize(nv.xy+vec2(1e-6));
    // 细线跟随机械零件，笔压随落笔位置变化。整件物体的外边界在合成时另画。
    float at = dot(position,vec3(1.73,3.21,1.47));
    float pressure = .975+.109*sin(2.7*at)+.062*sin(9.5*at);
    float thickness = mix(.89,.31,smoothstep(14.,81.,-view.z));
    #ifdef RIDER
      thickness *= .48;
    #endif
    gl_Position.xy += edge*gl_Position.w*2.*thickness*uDpr*pressure*uInkWeight/uViewport;
    gl_Position.z += .000065*gl_Position.w;
  #endif
}
`,Ei=`
${ce}
${Ql}
varying vec3 vP, vN, vColor, vLocal;
varying float vKind;
uniform sampler2D uShadow;
uniform mat4 uShadowVP;
uniform float uShadowStep;
uniform vec2 uPlatform;
uniform vec4 uHarborDoor;
#ifdef RIDER
  varying float vIndoor;
#endif
#ifdef GLASS
  uniform sampler2D uWindow;
  uniform vec3 uWindowView;
  uniform vec3 uLampZ;
#endif
#ifdef CABLE
  varying vec2 vWire;
#endif
#ifdef SIGNS
  uniform sampler2D uLettering;
  varying vec2 vUv;
#endif
uniform vec2 uViewport;
${Xl}
${Gl}
// 有限宽笔迹。屏幕导数只控制抗锯齿，线的位置始终在模型表面。
float nib(float d, float halfWidth) {
  float px = max(fwidth(d),.00008);
  float w = halfWidth*uInkWeight*clamp(uViewport.y/720.,.72,2.8);
  return (1.-smoothstep(w-.55,w+.55,abs(d)/px))*min(1.,2.*uInkWeight);
}
float paintStep(float t, float x) {
  float delta = clamp(fwidth(x)*.49,.004,.052);
  return smoothstep(t-delta,t+delta,x);
}
${$l}
float shadowAt(vec3 p, vec3 n) {
  if (uShadowStep <= 0.) return 1.;
  vec3 st = (uShadowVP*vec4(p+n*.017,1.)).xyz*.5+.5;
  float edge = max(abs(st.x-.5),abs(st.y-.5));
  if (edge>.5 || st.z<0. || st.z>1.) return 1.;
  // 斜射时按阴影贴图像素和受光面斜率增加深度偏移，避免长车身出现竖条。
  float cosine = abs(dot(n,uLight));
  float slope = sqrt(max(0.,1.-cosine*cosine))/max(cosine,.12);
  float depth = st.z - .00022 - uShadowStep*.854*min(slope,4.);
  vec2 s = vec2(.63,-.63)*uShadowStep;
  float a = step(depth,texture2D(uShadow,st.xy+s.xx).x);
  a += step(depth,texture2D(uShadow,st.xy+s.xy).x);
  a += step(depth,texture2D(uShadow,st.xy+s.yx).x);
  a += step(depth,texture2D(uShadow,st.xy+s.yy).x);
  return mix(1.,a*.25,smoothstep(.065,.21,cosine)*(1.-smoothstep(.445,.5,edge)));
}
void main() {
  if(uMirror>.5 && vP.y<.005) discard;
  if(abs(vKind-12.)<.2 && uPack<.002) discard;
  if(abs(vKind-14.)<.2 && uInkWeight<.001) discard;
  vec3 n = normalize(vN);
  vec3 eye = normalize(cameraPosition-vP);
  float dist = length(cameraPosition-vP);
  float rain = gloom();
  float alpha = 1.;
  vec3 fog = hazeColor();
  float facing = dot(n,uLight);
  float rim = pow(1.-sat(dot(n,eye)),3.);
  vec2 paper = vLocal.xy + vLocal.z*vec2(.71,.31);
  // 长短两层干笔与物体一起运动，细节随像素覆盖率衰减，远景不闪烁。
  vec2 brushUV = vec2(paper.x+paper.y*.31,paper.y-paper.x*.17);
  float foot = length(fwidth(brushUV));
  float stroke = (noise2(brushUV*vec2(.93,4.2))-.5)*.74
    + (noise2(brushUV*vec2(3.4,19.))-.5)*.26*(1.-smoothstep(.026,.13,foot));
  vec3 result;
  #ifdef INK
    result = mix(vec3(.022,.028,.074),vec3(.064,.074,.134),uDay);
    result = mix(result,vec3(.136,.058,.123),uDusk*.73);
    result = mix(result,fog,.41*smoothstep(28.,80.,dist));
    #ifdef SPIRIT_INK
      // 与站台人物共用笔压，在雾中用低饱和的蓝墨收边。
      result=mix(result,vec3(.102,.227,.296),.48+.18*stroke);
      alpha=.57+.11*stroke;
    #endif
  #elif defined(CABLE)
    float feather = .58;
    alpha = 1.-smoothstep(vWire.y-feather,vWire.y+feather,abs(vWire.x));
    if (alpha<.002) discard;
    result = mix(vec3(.034,.042,.089),vColor*.41+vec3(.036,.046,.079),uDay);
  #elif defined(CLOUD)
    float fill = vColor.g;
    float cirrus = 1.-step(.2,abs(vKind-15.));
    float cloudlet = 1.-step(.2,abs(vKind-16.));
    float ragged = noise2(vLocal.xz*.047+vLocal.y*.023)*.47 + .21*sat(vLocal.y/75.);
    alpha = smoothstep(0.,.95,fill*1.07-ragged*(1.-fill));
    // 薄云不压深色实线。透明度同时传给轮廓合成，收梢和背光处都透出天色。
    float lightThrough = smoothstep(.03,.66,dot(n,eye));
    if (cirrus>.5) alpha *= 1.-smoothstep(.74,1.72,length(fwidth(n)));
    alpha *= 1.-cirrus*(.93-.286*lightThrough)-cloudlet*(.78-.435*lightThrough);
    if(alpha<.002) discard;
    float occl = vColor.r;
    float h = sat(vLocal.y/75.);
    // 烘焙的半球可见度区分相邻云冠和凹缝，日光方向依然实时变化。
    float brush = noise2(paper*.133)*.69 + noise2(paper*.48)*.31-.5;
    float l = facing*.342+n.y*.225+.34*h+(occl-.61)*.46+brush*.088;
    float s = .49*paintStep(-.126,l)+.51*paintStep(.187,l);
    vec3 shade = mix(vec3(.057,.092,.217),vec3(.315,.505,.836),uDay);
    vec3 cream = mix(vec3(.27,.416,.729),vec3(1.,1.,1.),uDay);
    shade = mix(shade,vec3(.33,.214,.519),uDusk*.91);
    cream = mix(cream,vec3(1.,.73,.51),uDusk*.86);
    vec3 skyPuff = mix(shade,cream,sat(s*.722+.246+h*.087));
    vec3 flame = mix(vec3(.27,.122,.48),vec3(.966,.167,.266),smoothstep(.14,.59,s));
    flame = mix(flame,vec3(1.0,.81,.31),smoothstep(.60,.99,s+h*.08));
    skyPuff = mix(skyPuff,flame,uEmber);
    result = skyPuff + brush*.018;
    // 只在部分朝向镜头的云冠上落一笔。沿曲面转折收细，避免把每个云瓣画成圆。
    float selectArc = smoothstep(.652,.798,vColor.b)*(1.-cirrus);
    float span = n.z*.76+n.x*.27+vColor.b-.89;
    float taper = 1.-smoothstep(.189,.575,abs(span));
    float curve = dot(n,eye)-.475-.064*sin(vColor.b*6.4)-.022*brush;
    float arc = nib(curve,.69*taper)*taper*selectArc*smoothstep(.34,.69,n.y);
    vec3 inkBlue = mix(vec3(.026,.04,.10),vec3(.104,.139,.243),uDay);
    result = mix(result,inkBlue,arc*.86);
    result = mix(result,cream,(.78*cirrus+.39*cloudlet)*(1.-uEmber));
    result = mix(result,fog,.04+rain*.27);
    result *= 1.-rain*.25;
  #elif defined(CEILING)
    // 云层自地平线沿风向移入。明暗由底面折角、侧光和每个云瓣的遮蔽共同决定。
    vec2 cloudUV = vLocal.xz + vLocal.y*vec2(.31,.67);
    float broad = noise2(cloudUV*.034);
    float curls = .69*noise2(cloudUV*.145)+.31*noise2(cloudUV*.46);
    float edge = .12*(1.-smoothstep(70.,405.,dist))+.13*broad+.051*curls;
    alpha = smoothstep(.012,.71,uDeck-edge*(1.-uDeck));
    if(alpha<.002) discard;
    float lift = sat((64.-vLocal.y)*.029);
    float key = dot(n,normalize(vec3(.62,-.32,-.74)));
    float value = .14 + .27*key + .27*lift + .17*vColor.r + .18*broad + .09*(curls-.5);
    float tone = .49*paintStep(.409,value) + .51*paintStep(.635,value);
    vec3 low = mix(vec3(.034,.054,.123),vec3(.242,.332,.487),uDay);
    vec3 high = mix(vec3(.157,.242,.397),vec3(.823,.886,.963),uDay);
    low += vec3(.094,.101,.116)*uSnow*(.32+.68*uDay);
    vec3 ceilingColor = mix(low,high,.18+.49*tone+.228*sat(value));
    float fold = nib(value-.409,.55)*smoothstep(.68,.86,broad);
    ceilingColor = mix(ceilingColor,low,.52*fold);
    ceilingColor *= 1.-.23*uRain;
    result = mix(ceilingColor,fog,.045+.105*rim+.061*broad);
    result += (.018*(curls-.5)+.009*stroke)*(.39+.61*uDay);
  #elif defined(DISTANT)
    // 远山完全没入海面后再收起，避免半透明海水和倒影里留下山脚。
    if(vP.y<-.14)discard;
    result = vColor * mix(vec3(.34,.36,.49),vec3(1.),uDay);
    result *= .866 + .155*paintStep(-.012,facing) + stroke*.036;
    float spur = noise2(vLocal.xz*.029+vLocal.y*.043);
    float summit = paintStep(10.7,vLocal.y+spur*7.5);
    result += summit*vec3(.036,.055,.078)*uDay;
    result = mix(result,fog,sat(.18+dist*.0017+rain*.32));
    if (abs(vKind-2.)<.2) result = mix(result,vec3(1.,.84,.51),uLit*.86);
  #elif defined(GLASS)
    // 玻璃有两层反光。窄幅环境相机捕获彼侧的天空和聚落，外表面再反射近侧掠过的灯柱。
    float pane = abs(n.x)>.5 ? vP.z : vLocal.x+4.17;
    float sweep = pane-.64*vLocal.y+.42*eye.z;
    float cut = vLocal.y-.028*pane-2.48+.092*sin(.85*pane);
    float skyBand = paintStep(0.,cut);
    vec3 tint = mix(vec3(.038,.083,.164),vec3(.072,.212,.358),skyBand);
    tint = mix(tint,vColor,.24);
    tint = mix(tint*vec3(.46,.55,.82),tint,uDay);
    // 灯带照亮整块侧窗，顶部接近头灯，下沿保留座椅与扶手的轮廓。
    float ceiling = smoothstep(2.21,3.075,vLocal.y);
    float sideWindow = smoothstep(.32,.81,abs(n.x));
    vec3 cabinLight = mix(vec3(1.,.876,.559),vec3(1.064,.99,.742),ceiling);
    float lamp = uLit*mix(.64,1.,sideWindow);
    result = mix(tint,cabinLight,lamp);
    float lane = mod(sweep+2.1,6.84)-3.42;
    float bright = (1.-paintStep(.16,abs(lane)))+.7*(1.-paintStep(.044,abs(lane-.331)));
    float streak = smoothstep(2.31,2.84,vLocal.y)*(1.-smoothstep(2.96,3.12,vLocal.y));
    float sweepLight = nib(cut-.024,.395)*smoothstep(.42,.82,sin(.86*pane+.5));
    result += vec3(.627,.858,1.)*(bright*(.062+.44*streak)+.32*sweepLight)*(.44+.56*uDay);
    float shade = cloudAt(vP);
    if (uWindowView.z>.5) {
      float y = sat((vLocal.y-2.026)/1.07);
      float depth = max(1.,abs(uWindowView.x-vP.x));
      float along = (vP.z-uWindowView.y)/depth;
      float bend = .016*(y-.6) + .008*sin(vLocal.z*.91+vLocal.y*.57);
      float sweepZ = mix(.24-.46*vLocal.x,along,sideWindow);
      float pitch = -.023+.405*y*(.21+.79*y)+.029*sin(pane*.197)+.38*n.y;
      vec2 uv = vec2((2.32-sweepZ+bend)/3.04,(pitch+.05)/.482);
      if(uWindowView.x<0.) uv.x = 1.-uv.x;
      vec3 image = texture2D(uWindow,clamp(uv,vec2(.004),vec2(.996))).rgb;
      float reflectivity = mix(.31,.55,ceiling)+.17*rim;
      float strength = reflectivity*mix(.61,1.,sideWindow)*(1.-.64*lamp);
      vec3 skyGlass = image*vec3(.62,.81,.98) + vec3(.016,.057,.083);
      result = mix(result,skyGlass,strength);
      float z = mod(vP.z-uLampZ.x+18.+.23*(y-.5),36.)-18.;
      float lampZ = vP.z-z;
      if(lampZ>=uLampZ.y && lampZ<=uLampZ.z)z=18.;
      float lampBar = 1.-smoothstep(.032,.12,abs(z));
      float glow = exp(-19.*z*z - 42.*(y-.698)*(y-.698));
      result *= 1.-.31*lampBar*sideWindow;
      result += vec3(1.,.81,.43)*uLit*sideWindow*(.8*glow+.11*lampBar);
      result += max(vec3(0.),image-.68)*vec3(.65,.57,.36)*uLit;
    }
    result *= cloudTint(shade*(1.-lamp)*.72);
    alpha = sat(mix(.706+.094*ceiling,.576+.172*ceiling,uLit)+.065*rim+.084*bright*streak);
    // 近看时降低玻璃的覆盖率，保留上缘高光，让乘客和车门后的动作透出来。
    alpha *= mix(.57,.92,smoothstep(12.,34.,dist));
    wetPane(result,alpha,sideWindow,dist);
  #else
    vec3 albedo = vColor;
    #ifdef SIGNS
      albedo = texture2D(uLettering,vUv).rgb;
    #endif
    float shadow = shadowAt(vP,n);
    float shade = cloudAt(vP);
    bool wood = abs(vKind-23.)<.2;
    bool plaster = abs(vKind-24.)<.2;
    bool tile = abs(vKind-25.)<.2;
    bool stone = abs(vKind-27.)<.2;
    bool steelSkin = abs(vKind-28.)<.2;
    // 投影到主平面，长笔触沿材质纹理延展。宽度低于一像素的细节降到色块里。
    float detailWash = 1.-smoothstep(.11,.49,foot);
    if (wood || plaster || stone || steelSkin) {
      vec2 plane = abs(n.y)>.74 ? vLocal.xz : vec2(abs(n.z)>abs(n.x) ? vLocal.x : vLocal.z,vLocal.y);
      float pigment = noise2(plane*vec2(1.62,1.147));
      if (wood) {
        float y = plane.y+.042*pigment+.026*sin(plane.x*1.87+.66*plane.y);
        float grain = noise2(vec2(plane.x*.88,y*22.6))-.5;
        float plank = abs(fract(y*3.42+.086*grain)-.5);
        float seam = (1.-smoothstep(.014,.062,plank))*detailWash;
        albedo *= .973+.127*grain*detailWash+.074*(pigment-.5)-.19*seam;
        albedo += vec3(.069,.062,.042)*smoothstep(.57,.89,pigment);
      } else if (steelSkin) {
        float wash = noise2(plane*vec2(8.3,.71));
        float fleck = smoothstep(.664,.843,wash)*smoothstep(.382,.769,pigment);
        albedo = mix(albedo,vec3(.594,.352,.244),.19*fleck*detailWash);
        albedo += .047*(pigment-.5);
      } else if (stone) {
        float barnacle = noise2(plane*vec2(6.1,12.3));
        float tide = 1.-smoothstep(.12,.59,vP.y-.37*pigment-.077*barnacle);
        albedo *= .941+.122*pigment+.074*(barnacle-.5)*detailWash;
        albedo = mix(albedo,vec3(.204,.413,.366),tide*(.437+.24*barnacle));
      } else {
        float wash = noise2(plane*vec2(4.72,.96));
        albedo *= 1.+.041*(wash-.5)+.058*(pigment-.5);
        albedo += vec3(.019,.027,.046)*(1.-smoothstep(1.,4.,vP.y));
      }
    }
    if (tile && n.y>.31) {
      vec2 tileUV = (abs(n.x)>abs(n.z) ? vLocal.zx : vLocal.xz)*vec2(3.53,2.89);
      tileUV.x += .5*mod(floor(tileUV.y),2.);
      vec2 edge = abs(fract(tileUV)-.5);
      float joints = smoothstep(.413,.492,max(edge.x,edge.y));
      float tip = smoothstep(.241,.447,edge.y)*(1.-joints);
      albedo *= 1.+detailWash*(.069*tip-.143*joints+.068*stroke);
    }
    #ifdef USE_SKINNING
      // 在绑定姿态上铺青蓝斑驳，转体和弯尾时颜料随蒙皮一同移动。
      if (abs(vKind-26.)<.2) {
        vec2 whaleUV = vec2(vLocal.z+vLocal.x*.391,vLocal.y+vLocal.x*.712);
        float cells = noise2(whaleUV*vec2(3.428,4.917));
        float spots = noise2(whaleUV*vec2(8.717,10.451));
        float dapples = smoothstep(.582,.774,cells*.59+spots*.41);
        float mask = smoothstep(-.69,.41,vLocal.y)*smoothstep(-6.,-3.7,vLocal.z);
        albedo = mix(albedo,vec3(.448,.747,.825),mask*(.075+.38*dapples));
      }
    #endif
    // 基色、背光面和重阴影分开设色，投影保留利落的折线。
    float raw = facing*.9+n.y*.13+stroke*.042;
    float bands = .38*paintStep(-.31,raw)+.62*paintStep(.16,raw);
    float shadowBand = smoothstep(.28,.69,shadow);
    bands = mix(bands,.41+.31*paintStep(.38,n.y),rain*.65);
    bands *= .24+.76*shadowBand;
    vec3 blue = vec3(.507,.613,.837);
    vec3 sunlit = mix(vec3(1.014,1.013,1.01),vec3(1.16,.802,.59),uDusk);
    vec3 diffuse = mix(blue,sunlit,sat(.095+bands));
    diffuse = mix(diffuse,vec3(.49,.60,.74),rain*.37);
    diffuse = mix(vec3(.186,.277,.513)*(.58+.67*bands), diffuse, uDay);
    result = albedo * diffuse + vec3(.012,.023,.047)*(1.-bands);
    float enamel = smoothstep(.72,.975,min(albedo.r,min(albedo.g,albedo.b)));
    vec3 porcelain = mix(vec3(.713,.821,.974),vec3(1.,.998,.965),bands);
    porcelain = mix(porcelain,vec3(.725,.795,.879),rain*.62);
    result = mix(result,porcelain,enamel*uDay*(1.-uDusk)*.627);
    if (abs(vKind-11.)<.2) {
      vec3 stripe = mix(vec3(.812,.038,.127),vec3(.997,.092,.159),bands);
      if (vP.x>returnX*.5) {
        stripe = mix(vec3(.019,.448,.276),vec3(.014,.794,.413),bands);
        result = stripe*mix(vec3(.22,.51,.61),vec3(1.),uDay);
      }
      result = mix(result,stripe,sat(uDay*.88+.1)*(1.-rain*.24));
      float line = nib(abs(vLocal.y-1.791)-.156,.32);
      result *= 1.-.48*line;
    }
    if (abs(vKind-13.)<.2) {
      // 车身用一整条冷色下沿贯通各扇车门，折线在车头微微上挑。
      float kick = 1.-smoothstep(.22,1.55,vLocal.z);
      float cut = vLocal.y-1.196-.186*kick+.019*stroke;
      float lower = 1.-paintStep(0.,cut);
      float flank = paintStep(-.28,raw)*(.46+.54*shadowBand);
      vec3 ivory = mix(vec3(.775,.849,.981),vec3(.999,.995,.976),flank);
      vec3 sill = mix(vec3(.505,.628,.798),vec3(.647,.766,.901),flank);
      vec3 coach = mix(ivory,sill,lower);
      coach = mix(coach,coach*vec3(1.067,.854,.773),uDusk*.83);
      coach = mix(coach,coach*vec3(.82,.866,.949),rain);
      coach = mix(coach*vec3(.279,.358,.583),coach,uDay);
      float seam = nib(cut,.39);
      coach *= 1.-seam*.56;
      float rail = nib(vLocal.y-3.48,.49)*smoothstep(-.02,.25,sin(.83*vLocal.z+.51));
      float edgeWash = .934+.066*smoothstep(.72,.982,albedo.r);
      float salt = noise2(vec2(vLocal.z*3.41+vLocal.x*1.38,vLocal.y*.778));
      float sillLine = smoothstep(.73,1.193,vLocal.y)*(1.-smoothstep(1.21,1.52,vLocal.y));
      result = coach*edgeWash+.055*rail*uDay;
      result += vec3(.024,.027,.034)*(salt-.5)*(.38+.62*sillLine)*uDay;
      result *= .84+.16*shadowBand;
    }
    #ifdef PLAYER_COAT
      result=revealLivery(result,n,bands,rim);
    #endif
    #ifdef RIDER
      float ambient = mix(.55,.89,vIndoor)*uLit;
      result = mix(result,albedo*vec3(1.08,.9,.7)+vec3(.055,.032,.023),ambient);
      result += albedo*(.054+.058*vIndoor)*uDay;
    #endif
    #ifdef CABIN
      float bounce = .65+.35*smoothstep(1.35,3.10,vLocal.y);
      vec3 warm = albedo*vec3(.872,.704,.509)+vec3(.525,.383,.191)*bounce;
      result = mix(result,warm,uLit*(.915+.085*abs(n.y)));
    #endif
    float sheen = sat(dot(n,normalize(eye+uLight)));
    bool bead = abs(vKind-17.)<.2;
    bool chrome = abs(vKind-22.)<.2;
    bool roof = abs(vKind-18.)<.2 || tile;
    bool platform = abs(vKind-19.)<.2;
    if (abs(vKind-1.)<.2 || abs(vKind-7.)<.2 || bead || chrome || steelSkin) {
      float metal = abs(vKind-7.)<.2 ? .32 : 1.;
      float spec = .42*paintStep(.951,sheen)+.19*paintStep(.992,sheen);
      result += metal*spec*shadowBand*(.27+.73*uDay)*(1.-.87*shade);
    }
    if (bead) {
      // 铝压条只有 14 毫米宽，远处的亚像素反光按覆盖率并入深色窗框。
      float glint = .113+.887*smoothstep(.21,1.17,.014/max(.0001,foot));
      result = mix(vec3(.118,.188,.278)*diffuse,result,glint);
    }
    float glancing = smoothstep(.61,.69,rim)*smoothstep(-.17,.03,facing);
    result += (glancing*(.054+.102*uDay)*(.29+.71*shadowBand)+stroke*.018)*vec3(.769,.914,1.);
    #ifdef PAINT
      #ifdef USE_SKINNING
        // 鲸背上的湿亮边分成带收笔的短弧，没入水面时转为深青色。
        float wetEdge = smoothstep(.111,.519,rim)*smoothstep(-.23,.55,n.y+.34*facing);
        float dash = smoothstep(.336,.621,noise2(vLocal.zy*vec2(1.316,5.32)+vLocal.x*.5));
        float streak = .54*paintStep(.936,sheen)+.43*paintStep(.987,sheen);
        result += vec3(.531,.877,1.)*(wetEdge*(.16+.52*dash)+streak*.671)*uDay;
        result = mix(result,vec3(.021,.254,.43),.91*(1.-smoothstep(-2.07,.158,vP.y)));
      #endif
      if (uGlints>.5 && (bead || chrome || roof)) {
        // 不规则的两段短笔沿金属折边掠过，暖白笔心和冷蓝拖尾分开着色。
        float curve = vP.z + .62*vLocal.x + .21*vLocal.y + .063*stroke;
        float line = abs(mod(curve-uTime*4.15+3.2,14.37)-7.185);
        float nick = pow(max(0.,cos(curve*.87+uTime*1.63)),4.);
        float dab = (1.-smoothstep(.026,.42,line))+.41*(1.-smoothstep(.025,.129,abs(line-.63)));
        float tip = (.5+.5*nick)*dab*sat(.54+.42*sheen+.3*stroke);
        float light = uDay*(1.-uDeck)*smoothstep(.03,.33,uSun.y)*shadowBand*(1.-shade);
        if (roof) light *= smoothstep(.15,.84,n.y)*smoothstep(.43,.58,noise2(vLocal.xz*vec2(4.48,.91)));
        result += vec3(.647,.773,.941)*tip*light;
      }
      if ((roof || platform) && n.y>.12) {
        float film = (platform ? uWet.y : uWet.x)*(1.-uPack);
        if(film>.001) {
          vec2 surface = vLocal.xz*vec2(1.284,.866);
          float stain = .57*noise2(surface*.93)+.31*noise2(surface*2.71)+.12*noise2(surface*8.3);
          float waterLine = film*.67-.135;
          float pool = (1.-smoothstep(waterLine-.044,waterLine+.019,stain))*smoothstep(.61,.96,n.y);
          float trace = 1.-smoothstep(.001,.024,abs(waterLine-stain));
          float ripple = .35+.65*noise2(surface*7.1-uFlow*.05+uTime*.49);
          float sky = sat(.39+.43*rim+.22*n.z+.35*stroke);
          vec3 reflected = mix(hazeColor()*.82,vec3(.56,.84,1.)*(.28+.72*uDay),sky);
          if (platform) {
            float canopy = abs(mod(vLocal.z+2.0775,4.155)-2.0775);
            reflected += vec3(1.,.774,.395)*uLit*exp(-3.6*canopy)*ripple;
          }
          result *= 1.-(.196+stain*.185)*film;
          result = mix(result,reflected,(.13*film+.61*pool)*(.52+.48*rim));
          result += vec3(.696,.925,1.)*(.23*trace*film+.27*pool*paintStep(.64,ripple)*rim)*(.4+.6*uDay);
        }
      }
    #endif
    if (abs(vKind-2.)<.2) result = mix(result,albedo*1.2+vec3(.12,.04,0.),uLit);
    if (abs(vKind-3.)<.2) result = mix(result,vec3(1.,.788,.435)*(.8+.19*albedo.r),uLit*.93);
    if (abs(vKind-5.)<.2) {
      float crest = paintStep(.16,n.y+.31*n.x+.12*stroke);
      vec3 spume = mix(vec3(.375,.739,.949),vec3(.986,1.,1.),crest);
      result = spume*mix(vec3(.391,.631,.872),vec3(1.),uDay);
      result += uPlankton*vec3(.01,.53,1.)*(1.-smoothstep(2.,4.,abs(vP.x)))*(.54+.46*crest);
    }
    if (abs(vKind-14.)<.2) {
      vec3 detailInk = mix(vec3(.028,.036,.075),vec3(.098,.096,.157),uDay);
      result = mix(result,detailInk,sat(uInkWeight));
    }
    if (abs(vKind-6.)<.2) result = albedo*(.87+.13*uDay);
    if (abs(vKind-9.)<.2) result = mix(result,albedo*1.15,uLit*.95);
    #ifdef SIGNS
      result = mix(result,albedo*vec3(1.,.96,.86),uLit*.84);
    #endif
    if (vP.y<0.) {
      float caustic = noise2(vP.xz*2.3+vec2(0.,uTime*.83));
      float depth=-vP.y;
      vec3 deep=mix(vec3(.017,.419,.612),vec3(.016,.165,.354),smoothstep(1.7,18.,depth));
      // 裂隙中暴露出来的梁柱恢复空气色；浅礁保留红橙色珊瑚和鱼背纹理。
      float airGap = uPassage.x>.0 ? 1.-smoothstep(-.57,.0,riftEdge(vP.xz)) : 0.;
      float extinction = mix(.147,.053,uPassage.y);
      vec3 under = mix(result,deep*(.33+.67*uDay),1.-exp(-depth*extinction));
      under += vec3(.024,.145,.154)*smoothstep(.47,.55,caustic)*uDay*exp(-depth*.35);
      if(uPassage.y>.001) {
        float lightPool = caustics(vP) * (1.-shade) * uDay * sat(n.y+.64);
        under+=uPassage.y*(vec3(.32,.36,.21)*lightPool+.19*albedo*(.31+.69*uDay))*exp(-.096*depth);
      }
      result=mix(under,result,airGap);
    }
    #if defined(PAINT) && !defined(RIDER)
      // 以模型局部坐标固定雪斑。屋面、栏杆、平台和树冠朝上的面先积雪，保留窗灯和招牌。
      if(uPack>.001 && vP.y>.52 && (abs(vP.x)>1.59 || vP.y>3.55)
        && (vKind<1.5 || abs(vKind-8.)<.2 || abs(vKind-12.)<.2 || roof || platform ||
            wood || plaster || stone || steelSkin)) {
        float cap = 1.-step(.2,abs(vKind-12.));
        float slope = max(cap,smoothstep(.25,.79,n.y));
        vec2 coord = vLocal.xz+vLocal.y*vec2(.318,.241);
        float patchy = .72*noise2(coord*.83)+.28*noise2(coord*3.65);
        float deposit = smoothstep(.03,.48,1.13*uPack-.64*patchy)*slope;
        deposit = max(deposit,cap*smoothstep(.025,.52,uPack));
        vec3 snowColor = mix(vec3(.653,.785,.943),vec3(1.074,1.117,1.16),
          sat(.41*bands+.35*max(0.,n.y)+.17*patchy+.16*shadow));
        snowColor *= mix(vec3(.372,.52,.781),vec3(1.),uDay);
        result = mix(result,snowColor + .021*stroke,deposit);
      }
    #endif
    // 站台檐灯和开门后的客室漏光。灯光边缘沿着渡板散开，经过站台时随里程平移。
    #ifdef PAINT
      bool across = vP.x > returnX+.92;
      vec2 platformPos = across ? vec2(returnX-vP.x,uPlatform.x-vP.z) : vec2(vP.x,vP.z-uPlatform.x);
      if (uLit>.01 && platformPos.y> -13.82 && platformPos.y<71.23 && platformPos.x<-.92 && platformPos.x>-7. && vP.y<3.73) {
        float dz = platformPos.y;
        float lamps = 1.-smoothstep(2.8,6.23,abs(dz));
        lamps += .91*(1.-smoothstep(.6,3.22,length(vec2(platformPos.x+3.32,dz+9.1))));
        float lampGap=min(min(abs(dz-14.2),abs(dz-26.)),min(abs(dz-38.2),min(abs(dz-50.3),abs(dz-64.4))));
        lamps+=.81*(1.-smoothstep(.4,3.81,length(vec2(platformPos.x+4.6,lampGap))));
        float along = across ? uTraffic.x-vP.z : vP.z;
        float carZ = along>=${(3*St).toFixed(3)} ? ${(3*St+Yt).toFixed(3)}-along : mod(max(along,0.),${St});
        vec3 openings = abs(vec3(carZ)-vec3(${He.join(",")}));
        float d = min(openings.x,min(openings.y,openings.z));
        float door = (across ? uTraffic.w : uPlatform.y)*(1.-smoothstep(-.96,4.43,-platformPos.x-1.61));
        door *= 1.-smoothstep(.39,.79+.207*abs(platformPos.x),d);
        float amount = uLit*sat(.44*lamps+.95*door);
        vec3 ochre = albedo*vec3(.59,.435,.24)+vec3(.172,.099,.039);
        result += ochre*amount*(.48+.52*sat(n.y+.31*(across ? -n.x : n.x)));
      }
    #endif
    if (abs(vKind-30.)<.2) {
      float sheen = paintStep(.93,sat(dot(n,normalize(eye+uLight))));
      result = albedo*(.46+.56*bands)+vec3(.015,.026,.044)*(.28+bands);
      result += vec3(.085,.113,.157)*(.64*sheen+.59*rim);
    }
    if (abs(vKind-31.)<.2) {
      result = vec3(1.24,.757,.123)+vec3(.062,.139,.081)*(.51+.42*sin(2.3*uTime+.47*vLocal.z));
    }
    if(abs(vKind-2.)<.2 && vP.y>2.64 && vP.y<3.85 &&
      min(abs(abs(vP.x)-2.5),abs(abs(vP.x-returnX)-2.5))<1.) result *= ghostLamp(vP);
    float selfLit = (abs(vKind-2.)<.2 || abs(vKind-3.)<.2 || abs(vKind-9.)<.2) ? uLit : 0.;
    result *= cloudTint(shade*(1.-selfLit));
    float air = 1.-exp(-max(0.,dist-length(cameraPosition.xz)-8.)*(.006+rain*.009));
    result = mix(result,fog,air);
    #ifdef DESTINATION
      float letters = 1.-smoothstep(.11,.981,albedo.r);
      result = mix(vec3(.016,.035,.059),vec3(1.,.884,.528),letters);
    #endif
  #endif
  #ifndef DESTINATION
    #ifdef CEILING
      float haze = smoothstep(103.-uRain*24.,505.-precipitation()*125.,dist);
    #else
      float haze = weatherFog(dist);
    #endif
    #if defined(GLASS) || defined(CABIN)
      // 暖灯跟随车厢，雨幕只轻微削弱车尾的灯光。车体和远景保留原有雾衰减。
      result = mix(result,fog,haze*(1.-.79*uLit));
      float carNo=floor(max(0.,vP.x>4.?uTraffic.x-vP.z:vP.z)/16.82);
      float tintShift=sin(2.24*carNo+.28);
      result *= (vec3(1.)+vec3(.038,.012,-.084)*tintShift*uLit)*mix(exposure(),1.+.031*uRain,uLit);
    #else
      result = mix(result,fog,haze)*exposure();
    #endif
    if(uRailArc.w>.001){
      vec3 ray=uRailArc.xyz-vP;
      result+=vec3(.24,.37,.88)*uRailArc.w*max(.16,dot(n,normalize(ray+.0001)))/(1.+dot(ray,ray));
    }
    #if defined(CEILING) || defined(CLOUD)
      float halo = distance(-eye,normalize(uCloudFlash.xyz+vec3(.00001)));
      float glow = exp(-halo*halo*29.)+.17*exp(-halo*halo*3.7);
      result += vec3(1.09,1.16,1.27)*glow*uCloudFlash.w*(.81+.33*vColor.r);
    #endif
    if (uStrike.z<.6) {
      float flash = (1.-smoothstep(.02,.6,uStrike.z))*exp(-length(vP.xz-uStrike.xy)*.06);
      result += vec3(.42,.59,.78)*flash;
    }
  #endif
  #if defined(CLOUD) || defined(CEILING)
    alpha*=(1.-uOil.x)*(1.-uHarbor.x);
    if(alpha<.003)discard;
  #elif defined(DISTANT)
    result=mix(result,vec3(.237,.476,.675),uOil.x);
  #elif !defined(DESTINATION)
    if(uOil.z>.001){
      float progress=smoothstep(.0,.86,uOil.z+.09*stroke-.081*smoothstep(.2,4.2,vLocal.y));
      result=mix(result,oilSurface(result,n,eye,rim),progress);
      #ifdef GLASS
        float grazing=smoothstep(.28,.93,abs(n.x));
        float upper=smoothstep(2.69,3.14,vLocal.y);
        alpha=mix(alpha,mix(.53,.321+.195*upper,grazing),progress);
      #endif
    }
  #endif
  #ifdef SPIRIT
    result=mix(result,vec3(.653,.876,.889),.222+.26*rim);
    result+=vec3(.063,.153,.187)*(.57+.49*rim);
    alpha=.56+.19*rim+.047*sin(1.62*uTime+vP.y*2.);
  #endif
  #if defined(PAINT) && !defined(INK)
    // 只有停在废站的三扇车门投出暖光。光斑跟随门扇开度，渡板、衣褶和背光的轮廓一起受光。
    if(uHarborDoor.w>.001 && vP.x>returnX+1.62 && vP.x<returnX+5.6 && vP.y<3.2){
      vec3 gaps=abs(uHarborDoor.xyz-vP.z);
      float z=min(gaps.x,min(gaps.y,gaps.z));
      float steps=vP.x-returnX-1.62;
      float doorBeam=1.-smoothstep(.40+.073*steps,.61+.331*steps,z);
      float spill=uHarborDoor.w*(1.-smoothstep(.31,3.77,steps))*(.68*doorBeam+.32*exp(-z*.93));
      float diffuse=sat(.51+.69*n.y-.38*n.x);
      #ifdef RIDER
        float bounce=.29+.47*rim+.24*diffuse;
        result+=vec3(.86,.524,.174)*bounce*spill;
      #else
        result+=vec3(.455,.241,.066)*diffuse*spill*(.87+.117*stroke);
      #endif
    }
  #endif
  gl_FragColor = vec4(harborMist(result,vP),alpha);
}
`,De=2,Ra=4;function Ia(a,t,e,s){const i=t.surface??"paint",o=new $(a,e);if(o.name=t.name??i,i==="cable"&&(o.renderOrder=4),(t.shadow??i==="paint")&&o.layers.enable(De),t.outline??i==="paint"){const n=new $(a,s);n.name="轮廓",n.renderOrder=1,o.add(n)}return o}function nc(){const a=new Rs,t=new Rs;return{materials:{paint:a},mesh:(e,s={})=>Ia(e,s,a,t)}}class ac{constructor(){y(this,"u",ic());y(this,"materials");const t=(e,s=we,i=!1)=>new Y({uniforms:this.u,defines:{[e]:1},vertexShader:Ii,fragmentShader:Ei,side:s,transparent:i,depthWrite:!i,name:"Sea/"+e});this.materials={paint:t("PAINT"),cabin:t("CABIN"),glass:t("GLASS",we,!0),cloud:t("CLOUD",we,!0),ceiling:t("CEILING",we,!0),distant:t("DISTANT",It),cable:t("CABLE",we,!0),leaves:t("PLANTS",It),ink:t("INK",ui)},this.materials.glass.depthWrite=!0,this.materials.cloud.depthWrite=this.materials.ceiling.depthWrite=!0}rider(t=!1){return new Y({uniforms:this.u,defines:t?{RIDER:1,INK:1}:{RIDER:1,PAINT:1},vertexShader:Ii,fragmentShader:Ei,side:t?ui:we,name:t?"Sea/RiderInk":"Sea/Rider"})}sign(t,e=!1){return new Y({uniforms:{...this.u,uLettering:{value:t}},defines:e?{SIGNS:1,DESTINATION:1}:{SIGNS:1},vertexShader:Ii,fragmentShader:Ei,name:"Sea/Station",polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}mesh(t,e={}){return Ia(t,e,this.materials[e.surface??"paint"],this.materials.ink)}dispose(){Object.values(this.materials).forEach(t=>t.dispose())}}function Xt(a){const t=new Set,e=new Set;a.traverse(s=>{s instanceof $&&(t.add(s.geometry),s instanceof it&&s.dispose(),s.material.name==="Sea/Station"&&!e.has(s.material)&&(e.add(s.material),s.material.uniforms.uLettering.value.dispose(),s.material.dispose()))}),t.forEach(s=>s.dispose()),a.removeFromParent()}const Di=new Fe,Ea="门窗与瓦片";function Da(a,t){const e=new Fe;e.setAttribute("tint",new ze(t.tint,4,!0));const s=new it(e,a.materials.paint,t.tint.length/4);return s.instanceMatrix.array.set(t.matrices),s.userData.coreCount=t.coreCount,s.name=Ea,s.computeBoundingSphere(),s}const Ni=new Map,Fi=new Map,rc=new R(0,1,0),ts=[1,1,1],an=a=>a instanceof Ct?a:new Ct().setFromEuler(new bs(...a));function lc(a,t,e){const s=a/2,i=t/2,o=Math.min(s,i,e),n=new hi;return n.moveTo(-s+o,-i),n.lineTo(s-o,-i),n.quadraticCurveTo(s,-i,s,-i+o),n.lineTo(s,i-o),n.quadraticCurveTo(s,i,s-o,i),n.lineTo(-s+o,i),n.quadraticCurveTo(-s,i,-s,i-o),n.lineTo(-s,-i+o),n.quadraticCurveTo(-s,-i,-s+o,-i),n.closePath(),n}class B{constructor(){y(this,"pieces",[])}add(t,e,s=F,i=ts,o=F,n=0){const r=new Q().compose(Te(s),an(o),Te(i));return this.pieces.push({geometry:t,transform:r,color:e,fx:n}),this}box(t,e,s,i=0,o=F,n=0){if(i>0){const r=new Fo(...e,1,Math.min(i,...e.map(l=>l/2)));return this.add(r,s,t,ts,o,n)}return this.add(Di,s,t,e,o,n)}snowRoof(t,e,s,i=0,o=F){this.box(t,e,s,i,o,18);const n=Math.min(e[1]-.012,.149),r=new R(0,(e[1]-n)*.5-.007,0).applyQuaternion(an(o)).add(Te(t));return this.box([r.x,r.y,r.z],[e[0]-.022,n,e[2]-.022],15332863,.049,o,12)}oval(t,e,s,i=12,o=F,n=0){return Ni.has(i)||Ni.set(i,new Ms(1,i,Math.ceil(i*.65))),this.add(Ni.get(i),s,t,e,o,n)}rod(t,e,s,i,o=10,n=0,r=s){const l=Te(e).sub(Te(t)),h=l.length();if(h<1e-5)return this;Fi.has(o)||Fi.set(o,new Ds(1,1,1,o));const c=r===s?Fi.get(o):new Ds(r/s,1,1,o),u=Te(t).lerp(Te(e),.5);return this.add(c,i,u.toArray(),[s,h,s],new Ct().setFromUnitVectors(rc,l.normalize()),n)}tube(t,e,s,i=20,o=7,n=0,r=!1){const l=new Ie(t.map(Te),r,"centripetal");return this.add(new Cr(l,i,e,o,r),s,F,ts,F,n)}lathe(t,e,s,i=F,o=0,n=20){const r=new Lr(e.map(l=>new ot(...l)),n);return this.add(r,s,t,ts,i,o)}extrude(t,e,s,i,o=0,n=F,r=0){const l=t instanceof hi?t:new hi(t.map(c=>new ot(...c))),h=new ia(l,{depth:e,curveSegments:5,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return h.translate(0,0,-e/2),this.add(h,i,s,ts,n,r)}plate(t,e,s,i,o=F,n=0){return this.extrude(lc(e[0],e[1],s),e[2],t,i,0,o,n)}ring(t,e,s,i,o=F,n=0,r=20){return this.add(new Rr(e,s,6,r),i,t,ts,o,n)}takeFacade(t){const e=[],s=[],i=new R;this.pieces=this.pieces.filter(l=>{if(l.geometry!==Di)return!0;const{x:h,y:c,z:u}=i.setFromMatrixScale(l.transform),d=h+c+u-Math.min(h,c,u)-Math.max(h,c,u);return d>=.14||l.fx===3?e.push(l):s.push({piece:l,width:d}),!1});const o=e.length;s.sort((l,h)=>h.width-l.width);for(const l of s)e.push(l.piece);const n=new Float32Array(e.length*16),r=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:h,fx:c},u)=>{l.toArray(n,16*u),r[4*u]=h>>16,r[4*u+1]=h>>8&255,r[4*u+2]=h&255,r[4*u+3]=c}),Da(t,{matrices:n,tint:r,coreCount:o})}bake(t=!1){let e=0,s=0;for(const{geometry:g}of this.pieces)e+=g.getAttribute("position").count,s+=g.index?.count??g.getAttribute("position").count;const i=new Float32Array(e*3),o=new Float32Array(e*3),n=new Int8Array(e*3),r=new Uint8Array(e*4),l=e>65535?new Uint32Array(s):new Uint16Array(s),h=t?new Float32Array(e*4):void 0,c=t?new Float32Array(e*3):void 0,u=new R,d=new R,f=new oa;let m=0,p=0;for(const{geometry:g,transform:x,color:b,fx:w}of this.pieces){const M=g.getAttribute("position");g.hasAttribute("normal")||g.computeVertexNormals();const S=g.getAttribute("normal");f.getNormalMatrix(x);const A=t?new R().setFromMatrixColumn(x,1).normalize():null,z=t?d.setFromMatrixColumn(x,0).length():0;for(let T=0;T<M.count;T++){const P=m+T;u.fromBufferAttribute(M,T),h&&c&&A&&(d.set(0,u.y,0).applyMatrix4(x).toArray(h,4*P),h[4*P+3]=z,A.toArray(c,3*P)),d.fromBufferAttribute(S,T).applyNormalMatrix(f),d.toArray(o,3*P),g===Di&&d.copy(u).applyNormalMatrix(f),n[3*P]=Math.round(d.x*127),n[3*P+1]=Math.round(d.y*127),n[3*P+2]=Math.round(d.z*127),u.applyMatrix4(x).toArray(i,3*P),r[4*P]=b>>16,r[4*P+1]=b>>8&255,r[4*P+2]=b&255,r[4*P+3]=w}if(g.index)for(let T=0;T<g.index.count;T++)l[p++]=m+g.index.getX(T);else for(let T=0;T<M.count;T++)l[p++]=m+T;m+=M.count}this.pieces.length=0;const v=new Qt;return v.setAttribute("position",new nt(i,3)),v.setAttribute("normal",new nt(o,3)),h&&c&&(v.setAttribute("aCenter",new nt(h,4)),v.setAttribute("aTangent",new nt(c,3))),v.setAttribute("inkNormal",new nt(n,3,!0)),v.setAttribute("tint",new nt(r,4,!0)),v.setIndex(new nt(l,1)),v.computeBoundingSphere(),v}build(t,e){return t.mesh(this.bake(e?.surface==="cable"),e)}}const cc=`
uniform mat4 uInverseProjection, uCameraWorld;
varying vec2 vSheet;
varying float vRayY;
void main() {
  vSheet = uv;
  vec4 view = uInverseProjection*vec4(position.xy,1.,1.);
  vRayY = (mat3(uCameraWorld)*(view.xyz/max(.00001,-view.z))).y;
  gl_Position = vec4(position.xy,0.,1.);
}
`,hc=`
${ce}
uniform sampler2D uSceneColor, uSceneDepth;
uniform vec2 uViewport, uClip;
uniform float uCameraY, uEyeDistance;
varying vec2 vSheet;
varying float vRayY;
float eyeDepth(vec2 at) {
  float d = texture2D(uSceneDepth,at).r;
  return uClip.x*uClip.y/(uClip.y-d*(uClip.y-uClip.x));
}
float max4(vec4 v) { return max(max(v.x,v.y),max(v.z,v.w)); }
float min4(vec4 v) { return min(min(v.x,v.y),min(v.z,v.w)); }

float inkAt(float z, float coverage) {
  // 采样间距跟随画幅而非每像素噪声。笔压只改变墨色，不让邻域跳到下一个像素。
  float width = max(.82,clamp(uViewport.y/720.,.75,2.9)*uInkWeight);
  vec2 dx = vec2(width/uViewport.x,0.);
  vec2 dy = vec2(0.,width/uViewport.y);
  vec2 a = .712*(dx+dy), b = .712*(dx-dy);
  vec2 q = vSheet;
  vec4 axial = vec4(eyeDepth(q+dx),eyeDepth(q-dx),eyeDepth(q+dy),eyeDepth(q-dy));
  vec4 diagonal = vec4(eyeDepth(q+a),eyeDepth(q-a),eyeDepth(q+b),eyeDepth(q-b));
  float front = min(z,min4(min(axial,diagonal)));
  float back = max(z,max4(max(axial,diagonal)));
  float y = uCameraY+front*vRayY;
  float gap = (back-front)/front;
  if (gap<.024 || y<.027 || front>525.) return 0.;
  // 整个邻域只求一次雾衰减，平坦区域无需读取其余颜色或计算纸纹。
  float wet = precipitation();
  float haze = exp(-max(0.,front-uEyeDistance-7.)*(.003+.016*wet+.027*wet*wet));
  float farMix = smoothstep(87.,133.,front);
  float strength = smoothstep(.029,.107,gap);
  float wire = (1.-smoothstep(56.,94.,front))*smoothstep(4.7,5.62,y);
  float body = strength*(1.-farMix)*haze*(1.-wire*.49);
  float landscape = 0.;
  if (front>87.) {
    float ridge = .43*(1.-smoothstep(10.,24.,y))*smoothstep(.165,.46,gap)*haze;
    float sky = 0.;
    if(back>uClip.y*.938 && uDeck<.87) {
      vec4 c = vec4(texture2D(uSceneColor,q+dx).a,texture2D(uSceneColor,q-dx).a,
                    texture2D(uSceneColor,q+dy).a,texture2D(uSceneColor,q-dy).a);
      // 天球为零，云为一。用连续覆盖率勾边，避免把抗锯齿后的边界再二值化。
      float cover = max(max4(c),coverage);
      // 高空薄云保留纸面的白笔触，实体云塔才用重墨收边。
      float pen = mix(.09,1.,smoothstep(.55,.96,cover));
      sky = (cover-min(min4(c),coverage))*pen*(1.-smoothstep(.09,.87,uDeck));
    }
    landscape = max(sky,ridge)*farMix;
  }
  // 海雾中隐藏已失去对比的远景边缘。油画笔锋自带阴影，不在每一笔外侧再包黑线。
  float line = max(body,landscape)*smoothstep(.027,.36,y);
  line*=1.-uHarbor.x*smoothstep(.54*uMistRange,uMistRange+8.,front-.31*uEyeDistance);
  line*=1.-uOil.x*mix(.47,1.,smoothstep(121.,261.,front));
  if(line<.002) return 0.;
  vec4 threshold = vec4(max(.021*front,.12));
  vec4 ax = smoothstep(threshold,threshold*3.4,abs(axial-z));
  vec4 dg = smoothstep(threshold,threshold*3.4,abs(diagonal-z));
  float support = dot(ax,vec4(.31))+dot(dg,vec4(.237));
  float outside = smoothstep(.025,.11,(z-front)/front);
  float pressure = .891+.172*noise2(q*uViewport*(43./max(1.,uViewport.y)));
  float edge = (.36+.69*min(1.,support))*mix(.76,1.,outside);
  return sat(line*edge*pressure)*smoothstep(.039,.861,uInkWeight);
}
void main() {
  vec4 painted = texture2D(uSceneColor,vSheet);
  float ink = inkAt(eyeDepth(vSheet),painted.a);
  vec3 pen = mix(vec3(.018,.023,.068),vec3(.061,.059,.117),uDay);
  pen = mix(pen,vec3(.133,.054,.112),uDusk*.83);
  float luminous = smoothstep(.69,.98,painted.r)*smoothstep(.6,.95,painted.g)*
                   (1.-smoothstep(.42,.81,painted.b));
  vec3 color = mix(painted.rgb,min(painted.rgb,pen),ink*(1.-luminous*.62*uLit));
  gl_FragColor = vec4(color,1.);
}
`,uc=`
uniform sampler2D uImage;
uniform vec2 uViewport;
varying vec2 vSheet;
float luma(vec3 c) { return dot(c,vec3(.259,.651,.09)); }
float valueAt(vec2 p) { return luma(texture2D(uImage,p).rgb); }
vec2 endpoint(vec2 p, vec2 stepUV, float halfTone, float threshold) {
  float run = 1.;
  float delta = valueAt(p+stepUV)-halfTone;
  if (abs(delta)<threshold) {
    run = 2.5;
    delta = valueAt(p+stepUV*run)-halfTone;
    if (abs(delta)<threshold) {
      run = 5.25;
      delta = valueAt(p+stepUV*run)-halfTone;
      if (abs(delta)<threshold) return vec2(8.75,0.);
    }
  }
  return vec2(run,delta);
}
void main() {
  vec2 px = 1./uViewport;
  vec2 x = vec2(px.x,0.), y = vec2(0.,px.y);
  vec2 p = vSheet;
  vec3 original = texture2D(uImage,p).rgb;
  float c = luma(original);
  vec3 north = texture2D(uImage,p+y).rgb, south = texture2D(uImage,p-y).rgb;
  vec3 west = texture2D(uImage,p-x).rgb, east = texture2D(uImage,p+x).rgb;
  float n = luma(north), s = luma(south), w = luma(west), e = luma(east);
  float hi = max(c,max(max(n,s),max(w,e)));
  float lo = min(c,min(min(n,s),min(w,e)));
  float contrast = hi-lo;
  if(contrast<max(.034,.094*hi)) {
    gl_FragColor = vec4(original,1.);
    return;
  }
  float nw=valueAt(p+y-x), ne=valueAt(p+y+x);
  float sw=valueAt(p-y-x), se=valueAt(p-y+x);
  float alongX = abs(nw+sw-2.*w)+2.*abs(n+s-2.*c)+abs(ne+se-2.*e);
  float alongY = abs(nw+ne-2.*n)+2.*abs(w+e-2.*c)+abs(sw+se-2.*s);
  bool horizontal = alongX>=alongY;
  float up = horizontal ? n : e, down = horizontal ? s : w;
  bool positive = abs(up-c)>abs(down-c);
  vec2 normalStep = (horizontal ? y : x)*(positive ? 1. : -1.);
  vec2 tangent = horizontal ? x : y;
  float neighbor = positive ? up : down;
  float halfTone = .5*(c+neighbor);
  float threshold = max(.011,.245*abs(c-neighbor));
  vec2 halfway = p+.5*normalStep;
  vec2 left = endpoint(halfway,-tangent,halfTone,threshold);
  vec2 right = endpoint(halfway,tangent,halfTone,threshold);
  vec2 closer = left.x<right.x ? left : right;
  float edge = closer.y*(c-halfTone)<0. ? .5-closer.x/(left.x+right.x) : 0.;
  float mean = (2.*(n+s+w+e)+nw+ne+sw+se)/12.;
  float subpixel = smoothstep(.068,.87,abs(mean-c)/contrast);
  // 单像素的深色电线与窗格仅做很轻的平滑，保留连续的墨色。
  float thin = step(.016*contrast*contrast,(up-c)*(down-c));
  float amount = max(edge,subpixel*subpixel*mix(.626,.267,thin));
  vec3 filtered = texture2D(uImage,p+normalStep*amount).rgb;
  // 窗沿和密集格栅容易留下单个亮点，在切线两侧同明或同暗时才修复断点。
  float isolated = (horizontal ? (w-c)*(e-c) : (n-c)*(s-c))/(contrast*contrast);
  vec3 along = .5*(horizontal ? west+east : north+south);
  float join = .284*smoothstep(.093,.704,isolated);
  gl_FragColor = vec4(mix(filtered,along,join),1.);
}
`;class dc{constructor(t){y(this,"target");y(this,"inked");y(this,"previous","");y(this,"outline",!1);y(this,"smooth",!1);y(this,"inputs",{uSceneColor:{value:null},uSceneDepth:{value:null},uInverseProjection:{value:new Q},uCameraWorld:{value:new Q},uClip:{value:new ot},uCameraY:{value:0},uEyeDistance:{value:0}});y(this,"image",{value:null});y(this,"material");y(this,"quad");y(this,"edgeMaterial");y(this,"edgeQuad");this.u=t,this.material=new Y({uniforms:{...t,...this.inputs},vertexShader:cc,fragmentShader:hc,blending:Ji,depthTest:!1,depthWrite:!1,name:"Sea/Ink"}),this.quad=new Ws(this.material),this.edgeMaterial=new Y({uniforms:{uImage:this.image,uViewport:t.uViewport},vertexShader:"varying vec2 vSheet; void main(){vSheet=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:uc,blending:Ji,depthTest:!1,depthWrite:!1,name:"Sea/EdgeAA"}),this.edgeQuad=new Ws(this.edgeMaterial)}configure(t,e,s,i,o=!1){this.u.uInkWeight.value=t?e:0;const n=this.u.uViewport.value,r=s&&i?!o&&n.x*n.y>36e5?2:4:0,l=[n.x,n.y,t,s,r].join("/");if(l===this.previous||(this.dropTarget(),this.previous=l,this.outline=t,this.smooth=s,!t&&!s))return;const h=t?new na(n.x,n.y,aa):null,c={stencilBuffer:!1,minFilter:me,magFilter:me,generateMipmaps:!1};this.target=new Ee(n.x,n.y,{...c,depthTexture:h,depthBuffer:!0,samples:r}),this.inputs.uSceneColor.value=this.target.texture,this.inputs.uSceneDepth.value=h,s&&t&&(this.inked=new Ee(n.x,n.y,{...c,depthBuffer:!1})),this.image.value=this.inked?.texture??this.target.texture}draw(t,e,s,i){const o=t.getRenderTarget();if(this.target&&t.setRenderTarget(this.target),i&&t.compile(i,s,e),t.render(e,s),!!this.target){if(this.outline){const n=this.inputs;n.uCameraWorld.value.copy(s.matrixWorld),n.uInverseProjection.value.copy(s.projectionMatrixInverse),n.uClip.value.set(s.near,s.far),n.uCameraY.value=s.position.y,n.uEyeDistance.value=Math.hypot(s.position.x,s.position.z),t.setRenderTarget(this.inked??o),this.quad.render(t)}this.smooth&&(t.setRenderTarget(o),this.edgeQuad.render(t))}}dropTarget(){this.target?.dispose(),this.inked?.dispose(),this.target=this.inked=void 0,this.image.value=this.inputs.uSceneDepth.value=this.inputs.uSceneColor.value=null}dispose(){this.dropTarget(),this.quad.dispose(),this.material.dispose(),this.edgeQuad.dispose(),this.edgeMaterial.dispose()}}class fc{constructor(t){y(this,"camera",new Hs);y(this,"buffer");y(this,"skip",!1);y(this,"full",!0);this.u=t,this.camera.layers.set(qs);const e=.18;this.camera.near=e,this.camera.far=680,this.camera.projectionMatrix.makePerspective(-2.32*e,.72*e,.432*e,-.05*e,e,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),this.camera.rotation.y=Math.PI/2}configure(t,e){this.full=e,this.skip=!1,(this.buffer?.width??0)!==t&&(this.dispose(),t&&(this.buffer=new Ee(t,Math.round(t*.482/3.04),{generateMipmaps:!1,minFilter:me,magFilter:me}),this.u.uWindow.value=this.buffer.texture))}draw(t,e,s){if(!this.buffer)return;const i=s.position,o=this.u.uWindowView.value,n=Math.abs(i.x-o.x)+Math.abs(i.z-o.y)>.008,r=this.full||n||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!r&&this.skip){this.skip=!1;return}this.skip=!r,this.camera.position.set(i.x,1.425,i.z);const l=i.x<0?-1:1;if(this.camera.rotation.y!==l*Math.PI/2){const c=this.camera.near;this.camera.rotation.y=l*Math.PI/2,this.camera.projectionMatrix.makePerspective((l>0?-2.32:-.72)*c,(l>0?.72:2.32)*c,.432*c,-.05*c,c,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()}this.camera.updateMatrixWorld(),o.set(i.x,i.z,1);const h=t.getRenderTarget();t.setRenderTarget(this.buffer),t.render(e,this.camera),t.setRenderTarget(h)}dispose(){this.buffer?.dispose(),this.buffer=void 0,this.u.uWindowView.value.z=0,this.u.uWindow.value=null}}class pc{constructor(t){y(this,"camera",new ko(-35,35,31,-31,.2,130));y(this,"depth",new Ir({side:It}));y(this,"target");y(this,"focus",new R(-1,1.5,14));y(this,"people");this.u=t,this.camera.layers.set(De),this.people=new Y({uniforms:{uRiders:t.uRiders},side:It,colorWrite:!1,vertexShader:La+`
        void main() {
          gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*skinRider()*vec4(position,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"})}resize(t){if(this.target?.width===t||(this.target?.dispose(),this.target=void 0,this.u.uShadowStep.value=0,this.u.uShadow.value=null,t===0))return;const e=new na(t,t,aa);this.target=new Ee(t,t,{depthTexture:e}),this.u.uShadow.value=e,this.u.uShadowStep.value=1/t}draw(t,e){if(!this.target)return;this.camera.position.copy(this.u.uLight.value).multiplyScalar(63).add(this.focus),this.camera.lookAt(this.focus),this.camera.updateMatrixWorld(),this.u.uShadowVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);const s=e.overrideMaterial,i=t.getRenderTarget();if(e.overrideMaterial=this.depth,t.setRenderTarget(this.target),t.render(e,this.camera),this.u.uRiders.value){const o=t.autoClear;t.autoClear=!1,this.camera.layers.set(Ra),e.overrideMaterial=this.people,t.render(e,this.camera),this.camera.layers.set(De),t.autoClear=o}t.setRenderTarget(i),e.overrideMaterial=s}dispose(){this.resize(0),this.depth.dispose(),this.people.dispose()}}function mc(a,t=18,e=a.length*3,s=1){const i=new Ie(a.map(([c,u,d])=>new R(u,d,c)),!1,"catmullrom",.4),o=new Ie(a.map(([c,,,u])=>new R(0,u,c)),!1,"catmullrom",.4),n=[],r=[],l=c=>Math.sign(c)*Math.abs(c)**s;for(let c=0;c<=e;c++){const u=i.getPoint(c/e),d=o.getPoint(c/e).y;for(let f=0;f<t;f++){const m=f*j/t;n.push(Math.max(.001,u.x)*l(Math.cos(m)),d+Math.max(.001,u.y)*l(Math.sin(m)),u.z);const p=c*t+f,v=c*t+(f+1)%t;c<e&&r.push(p,v,p+t,p+t,v,v+t)}}const h=new Qt;return h.setAttribute("position",new ae(n,3)),h.setIndex(r),h.computeVertexNormals(),h}function oi(a,t){a.updateMatrix();const e={name:a.name,transform:a.matrix.toArray()};if(a.userData.eaves&&(e.eaves=a.userData.eaves),a.userData.roofLights&&(e.roofLights=a.userData.roofLights),a instanceof it){const s=a.instanceMatrix.array,i=a.geometry.getAttribute("tint").array;t.push(s.buffer,i.buffer),e.facade={matrices:s,tint:i,coreCount:a.userData.coreCount}}else if(a instanceof $){const s=a.geometry,i=s.getAttribute("position").array,o=s.getAttribute("normal").array,n=s.getAttribute("inkNormal").array,r=s.getAttribute("tint").array,l=s.index.array;for(const h of[i,o,n,r,l])t.push(h.buffer);e.buffer={position:i,normal:o,ink:n,tint:r,index:l,cuts:s.userData.cuts,shadow:a.layers.isEnabled(De),outline:a.children.some(h=>h.name==="轮廓")}}else e.parts=a.children.map(s=>oi(s,t));return e}function rn(a,t){function e(s){let i;const o=s.buffer;if(s.facade)i=Da(t,s.facade);else if(o){const n=new Qt;n.setAttribute("position",new nt(o.position,3)),n.setAttribute("normal",new nt(o.normal,3)),n.setAttribute("inkNormal",new nt(o.ink,3,!0)),n.setAttribute("tint",new nt(o.tint,4,!0)),n.setIndex(new nt(o.index,1)),o.cuts&&(n.userData.cuts=o.cuts),i=t.mesh(n,{outline:o.outline,shadow:o.shadow})}else{i=new W;for(const n of s.parts??[])i.add(e(n))}return i.name=s.name,s.eaves&&(i.userData.eaves=s.eaves),s.roofLights&&(i.userData.roofLights=s.roofLights),i.name==="海风旗"&&(i.frustumCulled=!1),i.matrix.fromArray(s.transform).decompose(i.position,i.quaternion,i.scale),i}if(a.buffer||a.facade)throw new Error("景物根节点必须是组合模型");return e(a)}const ni={rift:"海之裂隙",reef:"翡翠珊瑚海",polar:"镜海冰原",harbor:"雾隐亡港",starry:"星月夜"},Oi=120,vc=30,ys=90,gc=5,as=5;function Na(a){const t=k(0,9.5,Math.min(a,ys-a)),e=.445;return(t-e)/(t<e?e:1-e)}const xc=["rift","reef","polar"],co=a=>a==="harbor"||a==="starry"?ys:vc;function yc(a,t){return a==="night"?t==="clear"?"clearNight":"mist":a==="day"&&t==="heavyRain"?"mist":"ordinary"}function wc(a,t){const e=a==="ordinary"?0:Math.min(100,(a==="clearNight"?15:10)+5*t),s=a==="clearNight"?e/3:0;return{starry:s,harbor:e-s,ordinary:100-e}}function Fa(a,t){return a==="starry"?Re(t,"clear"):a==="harbor"?t.wet>0||t.snow>0?t:Re(t,"overcast"):a&&t.kind!=="clear"&&t.kind!=="cloudy"?Re(t,"cloudy"):t}class bc{constructor(t,e){y(this,"docks",[]);y(this,"misses",0);y(this,"next",0);this.origin=t;const s=K(e^691747306),i=ys-7;for(let o=0;o+15<=i;){const n=o<ys-25?Math.min(25,i-o):25,r=o+15+(n-15)*s();if(r>i)break;this.docks.push({at:r,anchor:t+r*X,city:null,served:!1,boarding:-1}),o=r}}get due(){return this.docks[this.next]}account(t){for(;this.due&&t>=this.due.at+3.45;)this.misses=this.due.served?0:this.misses+1,this.next++}}class Mc{constructor(t=Math.random){y(this,"chance",1);y(this,"now",0);y(this,"start",Oi);y(this,"last");y(this,"natural");y(this,"naturalSeed",0);y(this,"streak",0);y(this,"next");y(this,"seed",0);y(this,"serial",0);y(this,"preview",!1);y(this,"letter",!1);this.random=t,this.next=this.pick()}pick(){this.chance=this.random();const t=xc.filter(e=>e!==this.last);return this.seed=this.naturalSeed=Math.floor(this.random()*2147483647),this.natural=t[Math.floor(this.random()*t.length)]}get active(){return this.now>=this.start?this.next:void 0}get remaining(){return Math.max(0,this.start-this.now)}get age(){return Math.max(0,this.now-this.start)}get duration(){return this.letter?Se:co(this.next)}get edge(){return Math.min(this.age,this.duration-this.age)}get inPort(){return this.active==="harbor"}get amount(){return k(0,gc,this.edge)}get ordinaryStreak(){return this.streak}predict(t){if(this.letter||this.active||t==="ordinary")return this.next;const e=wc(t,this.streak);return this.chance*100<e.starry?"starry":this.chance*100<100-e.ordinary?"harbor":this.next}update(t,e="ordinary"){for(!this.letter&&!this.active&&t>=this.start&&(this.next=this.predict(e),this.streak=co(this.next)===ys?0:Math.min(18,this.streak+1)),this.now=t;this.now>=this.start+this.duration;)this.start+=Oi+this.duration,this.letter||this.preview?this.restore():(this.last=this.next,this.next=this.pick()),this.serial++}scheduleLetter(t){this.letter=!0,this.preview=!1,this.next="starry",this.start=this.now+t,this.seed=Math.floor(this.random()*2147483647),this.serial++}restore(){this.letter=!1,this.preview=!1,this.next=this.natural,this.seed=this.naturalSeed}enter(t){this.letter=!1,this.start=this.now,this.next=t,this.seed=Math.floor(this.random()*2147483647),this.preview=!0,this.serial++}restart(){(this.letter||this.active)&&(this.letter||this.preview?this.restore():(this.last=this.active,this.next=this.pick()),this.serial++),this.start=this.now+Oi}}const Oa=new Map,Ba=[],Sc=()=>Ba;function Ua(a,t=!1){t&&Ba.push(a);const e=new DataView(a).getUint32(0,!0),s=new TextDecoder().decode(new Uint8Array(a,4,e)),i=JSON.parse(s);for(const[o,n]of Object.entries(i)){const r=4+e+n.offset,l=new Uint8Array(a,r,n.n*16),h=new Int8Array(a,r,n.n*16),c=new Uint16Array(a,r,n.n*8),u=new Float32Array(n.n*3);for(let p=0;p<n.n;p++)u[3*p]=n.lo[0]+c[8*p]*n.step[0],u[3*p+1]=n.lo[1]+c[8*p+1]*n.step[1],u[3*p+2]=n.lo[2]+c[8*p+2]*n.step[2];const d=n.n<65536?Uint16Array:Uint32Array,f=new d(a,r+l.length,n.cuts[3]),m={...n,bytes:l,vectors:h,pos:u,index:f};if(n.skin){const p=4+e+n.skin.offset;m.joints=new Uint8Array(a,p,n.n*4),m.weights=new Uint8Array(a,p+n.n*4,n.n*4)}Oa.set(o,m)}}function Ti(a){const t=Oa.get(a);if(!t)throw new Error("模型库缺少 "+a);return t}const Pi=a=>Ti(a).extra;function ho(a){const t=Ti(a);if(!t.skin||!t.joints||!t.weights)throw new Error("模型缺少骨架 "+a);const e=new mt().add(a).bake();return e.setAttribute("skinIndex",new nt(t.joints,4)),e.setAttribute("skinWeight",new nt(t.weights,4,!0)),{geometry:e,skin:t.skin}}const kc=[1,1,1],zc=[],Ac=[255,218,139,200,157,193,145,192];class mt{constructor(){y(this,"instances",[])}add(t,e=F,s=kc,i=0,o=zc,n=0){return this.instances.push({asset:Ti(t),center:e,size:s,yaw:i,colors:o,tier:n}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0];for(const{asset:u,tier:d}of this.instances){t+=u.n;for(let f=d;f<4;f++)e[f]+=u.cuts[f]}const s=new Float32Array(3*t),i=new Float32Array(3*t),o=new Int8Array(3*t),n=new Uint8Array(4*t),r=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),l=[0,e[0],e[1],e[2]];let h=0;for(const{asset:u,center:[d,f,m],size:[p,v,g],yaw:x,colors:b,tier:w}of this.instances){const M=Math.cos(x),S=Math.sin(x),A=u.pos,z=u.vectors,T=u.bytes;for(let _=0;_<u.n;_++){const E=_*3,C=(_+h)*3,I=(_+h)*4,O=_*16;s[C]=d+M*p*A[E]+S*g*A[E+2],s[C+1]=f+v*A[E+1],s[C+2]=m+M*g*A[E+2]-S*p*A[E];for(let ht=0;ht<2;ht++){const gt=O+6+3*ht,Et=z[gt]/p,At=z[gt+1]/v,xt=z[gt+2]/g,st=(ht?127:1)/(Math.sqrt(Et*Et+At*At+xt*xt)||1),kt=ht?o:i;kt[C]=(M*Et+S*xt)*st,kt[C+1]=At*st,kt[C+2]=(M*xt-S*Et)*st}const D=T[O+15]>>5,U=D?b[D-1]:void 0,N=T[O+12],q=T[O+13],H=T[O+14],V=U===void 0?0:D===3?.88:D===4?.42:.66,J=Math.min(1,(.25*N+.6*q+.15*H)/Ac[D]),ct=U??0;n[I]=Math.round(N*(1-V)+(ct>>16)*V*J),n[I+1]=Math.round(q*(1-V)+(ct>>8&255)*V*J),n[I+2]=Math.round(H*(1-V)+(ct&255)*V*J);const dt=T[O+15]&31;n[I+3]=dt===L.Foliage?32+Math.round(223*Math.min(1,Math.max(0,A[E+1]/5.2))):dt}let P=0;for(let _=w;_<4;_++){let E=l[_];for(;P<u.cuts[_];P++)r[E++]=h+u.index[P];l[_]=E}h+=u.n}this.instances.length=0;const c=new Qt;return c.setAttribute("position",new nt(s,3)),c.setAttribute("normal",new nt(i,3)),c.setAttribute("inkNormal",new nt(o,3,!0)),c.setAttribute("tint",new nt(n,4,!0)),c.setIndex(new nt(r,1)),c.userData.cuts=e,c.computeBoundingSphere(),c}build(t,e={}){return t.mesh(this.bake(),e)}}function et(a,t,e={}){return new mt().add(a).build(t,{name:Ti(a).name,...e})}function Jt(a){const t=new Set;a.traverse(s=>{s instanceof $&&s.geometry.userData.cuts&&t.add(s.geometry)});let e=-1;return s=>{if(e!==s){e=s;for(const i of t)i.setDrawRange(0,i.userData.cuts[s])}}}function Tc(a,t){const e=new Ms(1,a,Math.max(6,Math.floor(a*.75))),s=e.getAttribute("position");for(let o=0;o<s.count;o++){let n=s.getX(o),r=s.getY(o),l=s.getZ(o);const h=Math.sin(n*4.161+t)*Math.cos(r*4.346+l*2.217),c=Math.cos(n*8.43+r*5.137+t)*Math.sin(l*7.631+r*2.849),d=1+(.073*h+.021*c+.006*Math.cos(n*15.41+l*11.25+t))*1.48;n*=d,l*=d,r*=d,s.setXYZ(o,n,r,l)}e.computeVertexNormals();const i=e.getAttribute("normal");for(let o=0;o<s.count;o+=a+1){const n=o+a,r=new R().fromBufferAttribute(i,o).add(new R().fromBufferAttribute(i,n)).normalize();i.setXYZ(o,r.x,r.y,r.z),i.setXYZ(n,r.x,r.y,r.z)}return e}function Pc(a,t,e){const s=new it(t,a.materials.ceiling,e.length),i=new Uint8Array(e.length*4),o=new Q,n=new Ct,r=new bs,l=new R,h=new R;return e.forEach(({center:c,radii:u,rotation:d,tone:f},m)=>{n.setFromEuler(r.set(...d)),s.setMatrixAt(m,o.compose(l.set(...c),n,h.set(...u))),i.set([Math.min(255,f),0,0,L.Paint],m*4)}),t.setAttribute("tint",new ze(i,4,!0)),s.computeBoundingSphere(),s.name="层云 · 褶皱",s}function _c(a,t){const e=new B,s=K(1405719),i=new Fe(990,52,1260,34,1,42),o=i.getAttribute("position");for(let f=0;f<o.count;f++){const m=o.getX(f),p=o.getZ(f);o.setY(f,o.getY(f)+4*Math.sin(.036*m+.025*p)+2.5*Math.cos(.058*p-.015*m))}i.computeVertexNormals(),e.add(i,8781958,[-238,88,42]);const n=[],r=Math.min(20,t.cloudSegments),l=Tc(r,s()*240),h=[31,76,124,170,223,288,362,449,535];for(let f=0;f<h.length;f++){const m=h[f],p=35+m*.099,v=Math.ceil(2.72*m/p)+1;for(let g=0;g<v;g++){const x=-.13+2.72*(g+.48*s())/v,b=m+(s()-.5)*p*.53,w=36-Math.sin(x)*b,M=-5+Math.cos(x)*b,S=Math.sin(w*.031-M*.018)+.65*Math.cos(w*.011+M*.048),A=62+S*4.24+s()*5,z=18+s()*13,T=Math.floor(94+131*s()),P=.41+.64*s()+.23*S;n.push({center:[w,A,M],radii:[p*(.72+s()*.52),z,p*(.58+s()*.31)],rotation:[.054*S,P,.04*S],tone:T}),s()<.36+.021*t.cloudCount&&n.push({center:[w+p*.41,A-z*.5,M+p*(.5-s())],radii:[p*(.31+s()*.34),z*(.3+s()*.39),p*.36],rotation:[0,P+s(),0],tone:T+14})}}const c=new W,u=e.build(a,{surface:"ceiling",name:"层云 · 云盖"}),d=Pc(a,l,n);return u.renderOrder=-8,d.renderOrder=-7,c.name="层云 · 云底",c.add(u,d),i.dispose(),c}function Wa(a,t,e,s){const i=new B,o=new Fe(.023,e*.514,e,1,7,15),n=o.getAttribute("position");for(let l=0;l<n.count;l++){const h=n.getZ(l)/e+.5,c=n.getY(l),u=s?.22*(1-Math.abs(c)/(e*.257)):0,d=e*(h-u*h**3);n.setXYZ(l,n.getX(l)+.028*h*Math.sin(8*h),c*(s?1:1-h*.961)-e*.254,d)}o.computeVertexNormals(),i.add(o,t,F,[1,1,1],F,L.Flag);const r=i.build(a,{outline:!1,shadow:!1,name:"海风旗"});return r.frustumCulled=!1,r}function Cc(a,t,e){const s=K(t),i=new B;for(const n of[-1,1]){const r=n*e*.5;i.rod([-.75,.026,r],[0,.026,r],.036,4413558,7),i.rod([-.75,-.424,r],[-.14,.026,r],.024,5728129,6)}i.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const o=[16775655,4692692,16746840,16765014,5032646];for(let n=0;n<4;n++){const r=e*((n+.5)/4-.5),l=n%2===0,h=e*(.126+.022*s()),c=l?.692:.68+.37*s(),u=new Fe(.042,c,h,1,12,10),d=u.getAttribute("position");for(let f=0;f<d.count;f++){const m=.5-d.getY(f)/c,p=d.getZ(f)/h,v=l&&m>.03&&m<=.344?.71*k(.04,.27,Math.abs(p)):0,g=.043*Math.sin(15.1*p+2.6*m+n)*(.16+.84*m);d.setXYZ(f,d.getX(f)+g,-c*m-.076*v+.026*m*Math.cos(p*9.1),d.getZ(f)*(1+v))}u.computeVertexNormals(),i.add(u,o[(n+Math.floor(3*s()))%o.length],[0,0,r],[1,1,1],F,L.Linen);for(const f of[-1,1])i.box([.013,-.021,r+f*h*.37],[.069,.146,.047],11895888,.012)}return i.build(a,{outline:!1,shadow:!1,name:"晾衣绳"})}function Lc(a){const t=new W,e={surface:"distant",outline:!1,shadow:!1},s=et("liner",a,e);t.add(s);const i=.7+new vs().setFromObject(s).max.y*.574;let o=0;const n=new W;n.rotation.y=3.04,n.scale.set(1.09,.86,1.09),t.add(n);const r=Array.from({length:3},(u,d)=>{const f=et("ridge"+d,a,e),m=f.clone(),p=new vs().setFromObject(f).max.y+.36;return t.add(f),n.add(m),{ridge:f,twin:m,drop:p}}),l=et("gullWing",a,{outline:!1,shadow:!1}),h=et("gull",a,{outline:!1,shadow:!1}),c=Array.from({length:8},()=>{const u=new W,d=l.clone(),f=l.clone();return f.scale.x=-1,u.add(h.clone(),d,f),t.add(u),{bird:u,a:d,b:f}});return{group:t,opposite:n,setDetail:Jt(t),turn(u){n.visible=u>.001,o=u;for(const{ridge:d,twin:f,drop:m}of r)f.position.y=d.position.y-(1-u)*m},update(u,d,f=1,m=a.u.uStarTime.value){const p=1+Math.min(0,Na(m)),v=Math.max(p,1-f),g=f*(1-k(0,.938,a.u.uOil.value.x)),x=1-g;t.visible=v<1||g>.001;for(const[w,{ridge:M,twin:S,drop:A}]of r.entries()){const z=1-k(w*.33,w*.33+3.65,u);M.position.y=-A*Math.max(z,v),S.position.y=M.position.y-(1-o)*A,M.visible=S.visible=v<1}s.visible=g>.001,s.position.set(-105-15*x,.143*Math.sin(u*.725)-i*Math.max(x,1-k(.39,3.17,u)),32.8+22*Math.sin(u*.0122)+29*x),s.scale.setScalar(.574),s.rotation.y=.274,s.rotation.x=.008*Math.sin(u*.575);const b=k(.015,.55,d);c.forEach(({bird:w,a:M,b:S},A)=>{w.visible=g>.001;const z=u*.064+A*.238;w.position.set(-53-14*Math.sin(z+A*.426)-b*(87+A*3.5),8.541+A*.536+Math.sin(u*.679+A)*.507+b*(6+A*.38)+(42+A*1.11)*Math.max(x,1-k(.43+A*.139,3.74+A*.19,u)),19+28*Math.cos(z)+A*2.51-56*b-58*x),w.rotation.set(.046*Math.cos(z)+b*.08,z-.49,.162*Math.sin(z));const T=u*4.42+A*2.148,P=k(-.12,.82,Math.sin(u*.934+A*2.697)),_=(1-P)*(.367*Math.sin(T)+.051*Math.sin(T*2));M.rotation.z=.138+_,S.rotation.z=-.138-_,M.rotation.x=S.rotation.x=.088*(1-P)*Math.cos(T-.187)})}}}const Pe=4676468,es=1978440,ln=12769500,se=Z*.174,Lt=3.342,zt=-2.429;function qa(a){const t=new B;for(const e of[-1,1]){const s=(i,o,n)=>{const r=mc(i,10,32,.88),l=r.getAttribute("position"),h=i[0][0],c=i[i.length-1][0]-h;for(let u=0;u<l.count;u++){const d=at((l.getZ(u)-h)/c);l.setX(u,l.getX(u)+e*(o+n*Math.sqrt(d)))}r.computeVertexNormals(),t.add(r,15006463,F,[1,1,1],F,L.Foam)};s([[-.48,.003,.002,.025],[.01,.144,.152,.129],[.58,.229,.184,.168],[1.09,.218,.135,.125],[1.61,.147,.092,.108],[2.74,.124,.051,.094],[4.68,.044,.034,.061],[5.51,.002,.002,.016]],1.16,1.14),s([[.04,.002,.002,.077],[.51,.107,.111,.224],[.86,.085,.099,.324],[1.34,.048,.043,.428],[1.83,.002,.002,.461]],1.41,.55),s([[.76,.005,.005,.052],[1.28,.103,.071,.128],[1.84,.072,.075,.196],[2.48,.028,.032,.286],[2.94,.002,.002,.309]],1.66,.62),s([[1.82,.002,.002,.046],[2.22,.122,.142,.125],[2.81,.167,.141,.163],[3.47,.168,.098,.131],[4.38,.096,.048,.102],[6.34,.002,.002,.024]],1.19,.71)}return t.build(a,{outline:!1,shadow:!1,name:"车头 · 卷浪与飞白"})}function Rc(a,t){const e=new B,s=4547451,i=9940662,o=10662580;for(let n=0;n<Z;n+=Kt){const r=n+Kt*.5;for(const l of[-1,1]){const h=l*.806,c=Kt/t;for(let u=0;u<t;u++){const d=r+(u+.5-t/2)*c;e.box([h,-.522,d],[1.07,.135,c-.023/t],i),e.box([h,-.896,d],[.51,.63,c-.07/t],s),e.box([h,-1.257,d],[.82,.105,c-.035/t],6786464)}for(const u of[-.39,.39])e.box([h,-1.389,n+u],[.739,.16,.5],3231329);for(let u=0;u<6;u++)e.box([h,-.9,n+1.5+3*u],[.78,.625,.126],8165532)}for(let l=0;l<6;l++)e.box([0,-.791,n+3*l],[2.854,.405,.197],s);e.extrude([[-1.9,0],[1.9,0],[1.9,-.42],[.85,-1.19],[-.85,-1.19],[-1.9,-.42]],1.564,[0,-1.466,n],o,.033),e.box([0,-1.536,n],[3.94,.159,1.69],i),e.rod([0,Me+.61,n],[0,-2.323,n],1.14,7178129,12,L.Paint,.789);for(const l of[-2.58,-6,-11,-16,-21]){const h=.85+(-l-2)*.017;e.rod([0,l-.125,n],[0,l+.125,n],h,s,12),e.rod([0,l+.125,n],[0,l+.174,n],h+.027,i,12)}e.box([0,Me+.379,n],[3.94,1.23,3.37],5533565,.131),e.rod([0,Me+.929,n],[0,Me+1.512,n],1.58,o,12,L.Paint,1.23);for(const l of[-1,1]){const h=n+se;e.box([l*2.13,-.694,h],[2.77,.205,.457],s),e.rod([l*1.04,-1.218,h],[l*3.229,-.729,h],.111,i,8),e.rod([l*Lt,-.867,h],[l*Lt,-.412,h],.329,o,10),e.box([l*2.116,-1.737,n],[1.13,.331,.762],s)}}return e.build(a,{name:"海上高架 · 箱梁与深水墩",outline:!1,shadow:!1})}function ja(a,t=1){const e=new W,s=new B,i=new B;for(let h=0;h<48;h++){const c=(h+.5)*Z/48;s.box([0,-.354,c],[2.913,.207,.276],h%3===0?6310718:7888195);for(const u of[-1,1])s.box([u*.781,-.226,c],[.341,.053,.247],Pe),s.rod([u*.956,-.219,c],[u*.956,-.156,c],.036,ln,6)}for(const h of[-1,1]){const c=h*.781;for(let u=0;u<t;u++){const d=Z/t,f=(u+.5)*d;s.extrude([[-.12,-.214],[.12,-.214],[.12,-.174],[.045,-.151],[.043,-.119],[.086,-.098],[.086,-.031],[-.086,-.031],[-.086,-.098],[-.043,-.119],[-.045,-.151],[-.12,-.174]],d,[c,0,f],9944775,.006,F,L.Metal),s.box([c,-.027,f],[.102,.009,d],12839150,0,F,L.Metal)}for(let u=0;u<Z;u+=Kt){s.box([c,-.021,u],[.103,.006,.029],es);for(const d of[-1,1]){s.box([c+d*.065,-.127,u],[.048,.091,.651],Pe,.009);for(const f of[-.21,-.087,.087,.21])s.rod([c+d*.086,-.124,u+f],[c+d*.107,-.124,u+f],.024,ln,6)}}}const o=h=>6.745-4*.739*(h/Z)*(1-h/Z);for(let h=0;h<cs;h++){const c=h*Z/cs,u=(h+1)*Z/cs;i.rod([0,qe(c),c],[0,qe(u),u],Pl,es,8,L.Metal),i.rod([0,o(c),c],[0,o(u),u],.025,Pe,8),i.rod([zt-.29,o(c)-.094,c],[zt-.29,o(u)-.094,u],.024,Pe,8),h%3===0&&i.rod([0,o(c),c],[0,qe(c),c],.018,es,6)}const n=new B;n.rod([zt,-1.606,0],[zt,7.253,0],.126,6322567,12,L.Metal,.079),n.rod([zt,-1.051,0],[zt,.557,0],.218,3755102,10);for(let h=0;h<4;h++)n.rod([zt,.337+h*.236,0],[zt,.46+h*.236,0],.144,h%2===0?16759352:es,8);for(const h of[4.886,5.757,6.848])n.rod([zt,h-.057,0],[zt,h+.053,0],.147,es,8);n.rod([zt,6.803,0],[.356,6.803,0],.055,Pe,8),n.rod([zt,4.875,0],[-.253,6.806,0],.045,Pe,8),n.rod([zt,5.758,0],[-.892,5.709,0],.039,es,7),n.rod([-.892,5.709,0],[0,qe(0)+.027,0],.021,Pe,7),n.rod([zt-.497,6.649,0],[zt,6.649,0],.048,Pe,8);const r=et("bracket",a,{outline:!1,shadow:!1});r.position.x=zt;const l=new W;return l.name="悬臂总成",l.add(n.build(a,{name:"斜撑立柱"}),r),e.add(s.build(a,{outline:!1,shadow:!1,name:"水下路基"}),i.build(a,{surface:"cable",name:"接触网"}),l,Rc(a,t)),e}function Va(a){const t=new W;return t.add(et("lantern",a,{outline:!1})),t}function Ic(a){const t=new B;return t.box([0,Me-.6,0],[698,1.2,698],408161),t.build(a,{outline:!1,shadow:!1,name:"深水海床"})}function cn(a,t,e){const s=new W,i=[],o=Math.round(6*e),n=Math.round(9*e),r=new Q,l=new R,h=[];for(let p=0;p<Math.min(3,o);p++){const v=new it(new mt().add("reed"+p).bake(),a.materials.leaves,Math.ceil((o-p)/3));v.name=["海菖蒲","长叶草","宽叶藻"][p],v.instanceMatrix.setUsage(vt),h.push(v),s.add(v)}for(let p=0;p<o;p++)i.push([0,.429,0]);const c=n?new mt().add("fish").bake():void 0,u=[];if(c)for(let p=0;p<2;p++){const v=new it(c,a.materials.paint,n);v.name="浅海鱼群",u.push(v),s.add(v)}let d=0,f=0;function m(p){const v=K(p^73244475);t=v()*1e3,d=2.6+v()*3.5,f=14.8+v()*6.5;const g=v()*Z;for(let x=0;x<o;x++){const b=x%3===1?14.75+v()*8.93:(x%6===2?-1:1)*(2.67+v()*2.53),w=.96+rt(g+(x+v()*.8)*(Z-2)/o,Z-2);i[x][0]=b,i[x][2]=w,r.makeRotationY(v()*j).scale(l.set(.85+.38*v(),.81+.36*v(),.84+.28*v())),r.setPosition(b,0,w),h[x%3].setMatrixAt(Math.floor(x/3),r)}for(const x of h)x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere();for(const x of u){for(let b=0;b<n;b++)r.makeRotationY((v()-.5)*.493).scale(l.setScalar(.626+.44*v())),r.setPosition(v()*1.678,-.203-v()*.489,v()*3.916),x.setMatrixAt(b,r);x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}return m(t),{group:s,anchors:i,reseed:m,setDetail:Jt(s),setCovered(p,v){const g=h[p%3],x=Math.floor(p/3),b=v?-2.4:0;g.getMatrixAt(x,r),r.elements[13]!==b&&(r.elements[13]=b,g.setMatrixAt(x,r),g.instanceMatrix.needsUpdate=!0)},update(p){if(!u.length)return;const v=p*.347+t;u[0].position.set(d+1.039*Math.sin(v),.032*Math.cos(p*2.44),9+rt(t*3.708,12)+4.716*Math.cos(v)),u[0].rotation.y=Math.atan2(-1.039*Math.cos(v),4.716*Math.sin(v));const g=p*.362+t;u[1].position.set(f+1.733*Math.cos(g),.057*Math.sin(p*1.56),17+Math.sin(t)*8.263+4.571*Math.sin(g)),u[1].rotation.y=Math.atan2(1.733*Math.sin(g),-4.571*Math.cos(g))}}}const rs=109;function Ec(a,t){a.updateMatrixWorld(!0);const e=new R,s=new R,i=new Map,o=new W;return a.traverse(n=>{if(!(n instanceof $))return;let r=i.get(n.geometry);if(!r){let h=function(f){const m=rs-f.x,p=(f.z-t)/rs;return f.set(rs-m*Math.cos(p),f.y,m*Math.sin(p))};r=n.geometry.clone(),i.set(n.geometry,r);const c=r.getAttribute("position"),u=["normal","inkNormal","aTangent"].map(f=>r.getAttribute(f)).filter(Boolean),d=r.getAttribute("aCenter");for(let f=0;f<c.count;f++){e.fromBufferAttribute(c,f).applyMatrix4(n.matrixWorld);const m=(e.z-t)/rs,p=Math.cos(m),v=Math.sin(m);h(e),c.setXYZ(f,e.x,e.y,e.z);for(const g of u)s.fromBufferAttribute(g,f).transformDirection(n.matrixWorld),g.setXYZ(f,s.x*p+s.z*v,s.y,s.z*p-s.x*v);d&&(h(e.fromBufferAttribute(d,f).applyMatrix4(n.matrixWorld)),d.setXYZ(f,e.x,e.y,e.z))}r.computeBoundingSphere()}const l=new $(r,n.material);l.name=n.name,l.layers.mask=n.layers.mask,l.renderOrder=n.renderOrder,o.add(l)}),o}class Dc{constructor(t,e){y(this,"root",new W);y(this,"origin");y(this,"level");y(this,"serial",-1);y(this,"entry",0);y(this,"exit",0);y(this,"split",!1);y(this,"recovery");y(this,"rejoin",0);y(this,"coasting",!1);y(this,"guide",new ot);this.scene=t,this.palette=e,this.root.name="星月夜 · 临海弯道",this.root.visible=!1,t.add(this.root)}get reserved(){return this.split&&this.rejoin<52}prepare(t){if(!this.level){if(!this.origin){const e=this.origin=ja(this.palette,18);for(const s of[-1,1]){const i=Va(this.palette);i.position.set(s*Lt,0,se+Z/2),i.rotation.y=s<0?Math.PI:0,e.add(i)}if(!t)return}do this.root.add(Ec(this.origin,Z*(this.root.children.length+1)));while(t&&this.root.children.length<5);this.root.children.length===5&&(Xt(this.origin),this.origin=void 0,this.level=Jt(this.root))}}update(t,e,s,i,o){const n=e.active==="starry",r=n||s,l=t+Zt,h=this.split&&this.serial===e.serial;if(this.root.visible=!1,this.recovery&&(this.recovery.visible=!1),this.guide.set(0,0),this.guide.returnZ=void 0,this.coasting&&!r&&!e.active&&this.serial+1===e.serial&&l-this.exit*Z<5*Z){this.rejoin=l-this.exit*Z,this.root.position.set(G,0,this.rejoin),this.root.scale.z=-1,this.root.visible=!0,this.guide.set(this.rejoin,-1);return}if(this.coasting=e.letter&&n&&e.age>e.duration-1.15,r){const m=o===void 0?l+(n?-e.age:e.remaining)*X:o+Zt;if(!h){this.serial=e.serial;const p=Math.floor((m-(e.preview?-68:72))/Z);this.entry=e.preview?p:Math.max(p,Math.ceil((l+37)/Z))}this.exit=Math.ceil((m+e.duration*X-(e.letter?2:91))/Z)}else{const m=l-this.entry*Z;if(!h||!this.level||e.remaining>18||m<-48||m>6*Z+76){this.split=!1;return}this.exit=this.entry+6}this.split=!0,this.prepare(n||e.remaining<14),this.level?.(i);const c=l-this.entry*Z,u=l-this.exit*Z;this.rejoin=u;const d=!r||c<-u,f=d?c:u;this.root.position.set(G,0,f),this.root.scale.z=d?1:-1,this.root.visible=!!this.level&&Math.abs(f)<248,this.guide.set(f,this.root.visible?this.root.scale.z:0),r||(this.recovery||(this.recovery=this.root.clone(),this.recovery.name="临海弯道 · 回接",this.scene.add(this.recovery)),this.recovery.visible=Math.abs(u)<248,this.recovery.position.z=u,this.recovery.scale.z=-1,this.guide.returnZ=u)}straight(t){return!this.split||!this.level||t<=this.entry||t>this.exit}dispose(){this.origin&&Xt(this.origin),this.recovery?.removeFromParent(),Xt(this.root)}}function hn(a,t,e,s){if(!t||(a-s)*t<0)return 0;const i=Math.hypot(e-G-rs,s-a);return(1-k(6,31,Math.abs(i-rs)))*k(0,20,(a-s)*t)}function Nc(a,t,e){const s=hn(a.x,a.y,t,e);return a.returnZ===void 0?s:Math.max(s,hn(a.returnZ,-1,t,e))}class Fc{constructor(t,e){y(this,"pivot",new R);y(this,"letter",new Hl);y(this,"wide",eo(1));y(this,"width",1);y(this,"height",1);y(this,"orbit",0);y(this,"yaw",0);y(this,"zoom");y(this,"lift",0);y(this,"approach",0);y(this,"passing",0);y(this,"previous",[NaN,NaN,NaN,NaN]);this.camera=t,this.zoom=Number(e)}resize(t,e){this.width=t,this.height=e,this.wide=eo(t/e),this.previous[0]=NaN}update(t,e,s,i,o,n,r=!1,l=0,h=0,c=0,u=0,d=0,f=!1,m,p){const v=this.camera,g=this.wide,x=Mt.lerp;p&&p.age<19&&(e=!0,s=0),this.zoom=r?Number(e):at(this.zoom+t*(e?1:-1)/(1.34+1.04*this.orbit)),this.yaw=Math.abs(this.yaw-s)<1e-4?s:oe(this.yaw,s,3.57,t),this.orbit=at(i,this.orbit-t*.58,this.orbit+t*.58),this.lift=oe(this.lift,n,3.6,t),this.approach=oe(this.approach,o,4.2,t),this.passing=oe(this.passing,l,5.3,t);const b=f&&!p?k(0,10,d)*(1-k(80,90,d)):0,w=k(0,1,this.zoom)*(1-h),M=this.width/this.height,S=(Ge.yaw+this.yaw*(1-.668*b*(1-k(.39,1.04,M))))*Math.PI/180,A=w?Cl(this.width/this.height,this.yaw,this.orbit):void 0,z=A?x(S,Math.atan2(A.x,-A.z),w*(1-b)):S,T=this.passing*w*(1-k(.06,.43,this.orbit)),P=(A?x(g.distance,Math.hypot(A.x,A.z),w):g.distance)+3.75*T,_=x(23.1,19.8,w)+1.7*T,E=k(0,.59,u),C=b*k(39,50,d)*(1-k(54,65,d)),I=w*(1-C),O=Math.min(68,Math.max(37,g.distance*x(1.105,.85,I))),D=x(x(x(P,68,h),_,E),O,b);this.pivot.set(0,x(x(2.059,2.05,w)-c*.65,-12,h),-1.5*(1-w));const U=u*this.lift;this.pivot.x+=U*8.54,this.pivot.z+=U*2.26-C*w*Ge.pivotAhead;const N=D*Math.sin(z),q=k(-12,-3,N)*(1-k(11,18,N)),H=(3.3+9.8*this.lift)*this.approach,V=x(this.pivot.y+g.distance*Ge.pitch,A?.y??0,w)+H*(1-w)+w*this.approach*k(0,13,N)*2.1,J=x(6.74,4.61,w)+.72*this.lift,ct=x(.111,.073,I),dt=x(x(x(V-c*.46*(1-w),47,h),J,E),this.pivot.y+ct*D,b),ht=this.pivot.z-D*Math.cos(z),gt=m?Nc(m,N,ht):0,Et=Math.max(dt,x(2.05,8.65,q)),At=Math.max(0,9.92-Et)*gt;v.position.set(N,Et+At,ht);let xt=x(g.fov,A?.fov??g.fov,w)+T*3.35;p&&(xt=this.letter.arrive(p,v.position,xt,M,this.orbit));const st=p?this.letter.frame(p,v.position,this.pivot,M,r):void 0;v.lookAt(this.pivot);const kt=Math.min(77,Math.atan(x(.744,.683,I)/M)*360/Math.PI),Zs=x(Math.max(49,g.fov),Math.max(34,xt),w);let Qe=x(x(x(xt,Math.min(80,Math.max(56,g.fov)),h),Zs,E),kt,b),Oe=x(x(x(x(g.offsetX,A?.offsetX??g.offsetX,w),-.09,h),.022,U),-.122,b);const Ar=-.044-(ct+At/D)/(2*Math.tan(kt*Math.PI/360)),Tr=x(x(g.offsetY,A?.offsetY??g.offsetY,w)+.108*T+c*.069,.004,h);let ks=x(x(Tr,-.028,U),Ar,b);st&&(Qe=x(Qe,st.fov,st.k),Oe=x(Oe,st.dx,st.k),ks=x(ks,st.dy,st.k));const Zo=.11+1.3*q*(1-(st?.k??0)),Ae=this.previous;return(Ae[0]!==Qe||Ae[1]!==Oe||Ae[2]!==ks||Ae[3]!==Zo)&&(v.fov=Ae[0]=Qe,Ae[1]=Oe,Ae[2]=ks,v.near=Ae[3]=Zo,v.setViewOffset(this.width,this.height,this.width*Oe,this.height*ks,this.width,this.height)),v.updateMatrixWorld(),w>.01}}const Ha={metro:"滨海都会 · 海港高楼群",town:"海岸小镇 · 坡屋顶街区",village:"潮间渔村 · 木屋与栈桥"};function ft(a,t,e,s,i,o){return Object.freeze({name:a,kind:t,seed:e,wall:s,roof:i,accent:o})}const $e=Object.freeze([ft("苍海市","metro",1061,14479356,4811420,5490906),ft("碧湾新都","metro",1171,13366506,3506067,16755544),ft("潮鸣中央港","metro",1217,15133431,5400994,15688273),ft("星汐都会","metro",1423,15066100,7039143,8906218),ft("琉璃海港城","metro",1549,12839167,4026787,15978617),ft("汐见町","town",2017,16774101,14111810,3571622),ft("白鸥浦","town",2081,16776954,3433898,6140616),ft("风铃海岸","town",2137,16181962,4491395,16746342),ft("晴岚镇","town",2203,16773085,6651832,14969187),ft("琥珀岬","town",2371,16768675,11553846,4822194),ft("蓝鲸坡","town",2437,15202047,3429783,15246140),ft("珊瑚原","town",2503,16769228,14966350,4306358),ft("浅夏湾","town",2621,14940141,2590615,15964510),ft("云塔镇","town",2711,16446207,8415133,7641808),ft("听涛驿","town",2801,15330528,5072522,15121236),ft("蟹壳浜","village",3001,12948584,10172461,16759891),ft("鱼灯村","village",3109,11172696,3430777,15817020),ft("拾贝里","village",3217,14203017,5273990,6936774),ft("盐风澳","village",3313,14730655,7493730,5021872),ft("礁石津","village",3407,11436128,4412273,15241302),ft("萤火坞","village",3511,11768418,3633268,16504937),ft("归帆屿","village",3631,13544316,10897464,4562628),ft("浪花渡","village",3727,14924682,3232903,15962452),ft("芦苇滩","village",3821,13149048,6386257,16111763),ft("浮标岬","village",3911,13144690,6115949,15096379)]);function uo(a=Math.random,t){const e=$e[Math.floor(a()*$e.length)];if(e!==t)return e;const s=$e.filter(i=>i.kind===e.kind&&i!==e);return s[Math.floor(a()*s.length)]}const Oo=`
uniform vec2 uDive;
float iceHash(vec2 id) {
  vec3 q = fract(id.xyx * vec3(.1297, .1031, .0871));
  q += dot(q, q.zxy + 19.19);
  return fract((q.x + q.y) * q.z);
}
float iceNoise(vec2 p, float period) {
  vec2 id = floor(p), f = fract(p);
  f *= f * (3. - 2. * f);
  float row = mod(id.y, period);
  float nextRow = mod(row + 1., period);
  vec2 left = vec2(id.x, row), up = vec2(id.x, nextRow);
  return mix(mix(iceHash(left), iceHash(left + vec2(1.,0.)), f.x),
             mix(iceHash(up), iceHash(up + vec2(1.,0.)), f.x), f.y);
}
vec4 unbrokenIce(vec2 sea, float amount) {
  float pool = iceNoise(vec2(.106 * sea.x, sea.y/12. + .041 * sea.x), repeatLength/12.);
  float crest = iceNoise(vec2(.423 * sea.x + 3.7 * pool, sea.y/3. - .127 * sea.x), repeatLength/3.);
  float edge = iceNoise(vec2(.76 * sea.x + 31.7, sea.y + .84 * crest), repeatLength);
  float growth = smoothstep(.236, .778, .58 * pool + .29 * crest + .13 * edge);
  float cover = smoothstep(-.087, .087, 1.174 * amount - .087 - growth);
  return vec4(cover, pool, crest, edge);
}
// x 覆盖度，y 大片薄厚，z 局部冰脊，w 到破冰水道的有符号距离。
vec4 iceField(vec2 p, float mileage, float amount, float passing) {
  vec4 sheet = unbrokenIce(p - vec2(0.,mileage), amount);
  float edge = sheet.w;
  float rim = abs(p.x) - (2.24 + .53 * (sheet.z - .5) + .36 * (edge - .5));
  float bow = -p.y - .53 + .15 * abs(p.x) + .19 * (edge - .5);
  float channel = max(rim, bow);
  if(passing > -200.) {
    float cross = abs(p.x - ${G.toFixed(3)});
    float cut = cross - 2.24 - .53*(sheet.z-.5) - .36*(edge-.5);
    float bow2 = p.y-passing-.53+.15*cross+.19*(edge-.5);
    // 对向车尾离去后从两侧向内封冻，避免整条水道突然消失。
    float close = 2.75*smoothstep(76.,129.,passing-p.y);
    channel = min(channel,max(cut+close,bow2));
  }
  if(uDive.y<500.) {
    float lead=length((p-uDive)*vec2(1.24,.91))-1.94+.29*(edge-.5);
    channel=min(channel,lead);
  }
  sheet.x *= smoothstep(-.156, .125, channel);
  sheet.w = channel;
  return sheet;
}
float iceHeight(vec4 sheet, float packAmount) {
  float lip = 1. - smoothstep(.01, .36, abs(sheet.w - .13));
  return .062 + .037 * sheet.z + .022 * lip
    + packAmount * (.042 + .059 * smoothstep(.21, .82, sheet.y + .3 * sheet.z));
}
`,Oc=`
uniform vec2 uIceAxis;
uniform float uIceDetail;

// 大块冰片被弯折的压力裂隙分开。返回缝距、局部色阶和面向光源的切边方向。
vec3 fractureField(vec2 sea, vec2 warp) {
  vec2 st = vec2(sea.x / 5.6, sea.y / 7. + sea.x * .048) + warp;
  vec2 id = floor(st), f = fract(st);
  float d1 = 10., d2 = 10., tint = 0.;
  vec2 first = vec2(0.), second = vec2(0.);
  for (int j=-1; j<=1; j++) {
    for (int i=-1; i<=1; i++) {
      vec2 offset = vec2(float(i), float(j));
      vec2 tile = id + offset;
      tile.y = mod(tile.y, repeatLength / 7.);
      vec2 r = vec2(iceHash(tile), iceHash(tile + 11.38));
      vec2 v = offset + .119 + .762 * r - f;
      float d = dot(v,v);
      if (d < d1) {
        d2 = d1;
        second = first;
        d1 = d;
        first = v;
        tint = r.y;
      } else if (d < d2) {
        second = v;
        d2 = d;
      }
    }
  }
  vec2 cut = second - first;
  float inv = inversesqrt(max(.0001, dot(cut,cut)));
  return vec3((d2-d1)*inv*2.89, tint, dot(cut * inv, vec2(.71,-.704)));
}

// 冻结时锁住风向。长笔和短笔相互错开，形成积雪的背风坡和裸冰上的扫痕。
vec2 frostBrush(vec2 sea) {
  vec2 along = vec2(dot(sea,uIceAxis), dot(sea,vec2(-uIceAxis.y,uIceAxis.x)));
  float longMark = noise2(along*vec2(.266,1.56) + 7.9);
  float shortMark = noise2(along*vec2(1.54,6.82) + longMark*.43);
  return vec2(longMark,shortMark);
}

vec3 paintIce(vec3 water, vec3 reflection, vec2 sea, vec4 sheet, float small,
              float fresnel, float shadow, float loopMix, vec3 eye) {
  vec2 brush = frostBrush(sea);
  if (loopMix > 0.) brush = mix(brush, frostBrush(sea + vec2(0.,repeatLength)), loopMix);
  float broad = sheet.y, hill = sheet.z;
  float dry = .72*brush.x + .28*brush.y;
  float lip = 1.-smoothstep(.031,.375,abs(sheet.w-.085));
  float border = 4.*sheet.x*(1.-sheet.x);
  float pressure = 1.-smoothstep(.25,1.97,abs(sheet.w));
  vec2 warp = .27*(sheet.yz-.5) + .045*(brush.xy-.5);
  vec3 cell = fractureField(sea,warp);
  // 放大后裂纹有暗底和单侧亮沿。远方、迎风薄冰与未受力的表面保留整块留白。
  float enable = smoothstep(.264,.68,.31*broad+.39*hill+.30*dry+.32*pressure);
  float pixel = max(.003,fwidth(cell.x));
  float fine = small * (1.-smoothstep(.12,.48,pixel));
  float width = .012 + .038*hill + .043*pressure;
  float seam = inkLine(cell.x,width) * enable * fine;
  float bevel = inkLine(cell.x - width - .027,.025) * enable * fine * smoothstep(-.24,.27,cell.z);
  float stress = (1.-smoothstep(0., .211 + .22*hill,cell.x))*enable*small;
  float chip = 0.;
  if (uIceDetail>.5) {
    // 次级裂纹只在断口附近露出，向冰片内部逐渐收尖。
    vec2 q = vec2(sea.x*1.29 + .55*hill, sea.y*1.5 + .97*sea.x);
    float fork = iceNoise(q,repeatLength*1.5) - .481;
    float taper = 1.-smoothstep(.041,.63,cell.x);
    chip = inkLine(fork,.011+.026*taper)*max(taper*enable,pressure*.63)*fine;
  }
  vec3 lighting = mix(vec3(.215,.349,.628),vec3(1.),uDay);
  vec3 frost = vec3(.857,.975,1.06)*lighting;
  float wash = sat(.17 + .32*broad + .25*hill + .13*cell.y + .13*dry + .14*stress);
  float bands = .23*smoothstep(.393,.411,wash) + .37*smoothstep(.515,.554,wash)
    + .25*smoothstep(.65,.677,wash) + .15*smoothstep(.761,.794,wash);
  vec3 glass = mix(vec3(.074,.343,.638),vec3(.322,.751,.891),sat(.41*wash+.79*bands));
  glass = mix(glass,vec3(.646,.893,.966),.57*bands+.186*stress);
  glass *= lighting;
  // 薄冰下透出青蓝的水色，冰面保留车灯和站台的静态倒影。
  glass = mix(glass,water,.128*(1.-bands) + .092*border);
  glass = mix(glass,reflection*vec3(.84,.964,1.),.099+.31*fresnel);
  glass += max(reflection-vec3(.53,.44,.33),vec3(0.))*uLit*vec3(.89,.67,.38);
  glass = mix(glass,vec3(.067,.31,.559)*lighting,.57*seam);
  glass = mix(glass,frost,sat(.76*bevel + .54*chip + .26*stress));
  float scuff = smoothstep(.641,.702,dry)*smoothstep(.38,.51,hill);
  float scratch = smoothstep(.775,.849,brush.y)*smoothstep(.42,.64,brush.x);
  glass += frost*(.101*scuff+.139*scratch)*fine;
  float glint = dot(normalize(eye+uLight),normalize(vec3((hill-.5)*.18,1.,(broad-.5)*.16)));
  glass += frost*smoothstep(.986,.998,glint)*(.135+.323*scuff)*uDay*(1.-uDeck);

  // 积雪以岛状彼此相接，风蚀面、阴面和上表面分别用靛蓝、雾蓝和白色铺色。
  float drift = .45*broad + .29*hill + .26*dry;
  float bank = 1.32*uPack - .79*(1.-drift) - .235*stress - .29*lip;
  float coat = smoothstep(.062,.254,bank);
  float bankEdge = 1.-smoothstep(.012,.084,abs(bank-.13));
  float softBand = smoothstep(.334,.382,drift);
  float highBand = smoothstep(.533,.566,drift+.076*(brush.y-.5));
  vec3 snowColor = mix(vec3(.629,.781,.918),vec3(.839,.933,1.012),softBand);
  snowColor = mix(snowColor,vec3(1.054,1.084,1.12),highBand);
  snowColor += vec3(.072,.065,.049)*scuff - vec3(.118,.069,.038)*bankEdge;
  snowColor *= mix(vec3(.321,.478,.743),vec3(1.),uDay);
  snowColor += reflection*.044;
  vec3 frozen = mix(glass,snowColor,coat);
  frozen = mix(frozen,frost,sat(.53*border+.41*lip+.29*bevel*(1.-coat)));
  frozen *= mix(vec3(.573,.732,.898),vec3(1.),shadow);
  // 水线下露出一线蓝色的冰壁，顶缘用断续的白色干笔压亮。
  float waterline = (1.-smoothstep(.035,.31,abs(sheet.w+.09)))*small;
  water = mix(water,vec3(.039,.32,.607)*lighting,waterline*.57*uIce);
  vec3 result = mix(water,frozen,sheet.x);
  return result + frost*(.14*border+.19*lip*sheet.x)*(.52+.48*dry)*small;
}
`,Bc=`
uniform float uIce, uTravel;
const float repeatLength = ${Ro.toFixed(4)};
${Oo}
attribute vec4 aFloe;
varying vec3 vNormal, vPoint, vLocal;
varying vec3 vFinish;
void main() {
  // 以断裂前的取样位置决定冰量。融水孔处没有冰可撞，落水时也不受下一片冰影响。
  float mass = unbrokenIce(aFloe.xy - vec2(0.,uTravel),uIce).x;
  vec3 local = position;
  vec2 grain = aFloe.zw - .5;
  local.xz *= 1. + grain * sign(local.zx) * .41;
  local.x += local.z * grain.x * .31;
  local *= mix(.32,1.,mass);
  mat3 m = mat3(instanceMatrix);
  mat3 cof = mat3(cross(m[1],m[2]),cross(m[2],m[0]),cross(m[0],m[1]));
  vNormal = normalize(cof*normal);
  vLocal = local;
  vFinish = vec3(normal.y,aFloe.zw);
  vec4 p = instanceMatrix*vec4(local,1.);
  p.y -= (1.-mass)*1.39;
  vPoint = p.xyz;
  gl_Position = projectionMatrix*viewMatrix*p;
}
`,Uc=`
${ce}
varying vec3 vNormal, vPoint, vLocal, vFinish;
void main() {
  if (uMirror>.5 && vPoint.y<.01) discard;
  vec3 n = normalize(vNormal);
  float diffuse = dot(n,uLight);
  float band = smoothstep(-.26,-.18,diffuse)*.37 + smoothstep(.35,.43,diffuse)*.63;
  float top = smoothstep(.91,.985,vFinish.x);
  float bevel = smoothstep(.024,.18,vFinish.x)*(1.-top);
  float grain = noise2(vLocal.xz*vec2(2.81,6.4) + vFinish.yz*16.);
  float stratum = smoothstep(-.58,-.487,vLocal.y + .087*grain);
  vec3 wall = mix(vec3(.071,.295,.573),vec3(.174,.657,.823),.58*band+.42*stratum);
  vec3 cap = mix(vec3(.256,.617,.821),vec3(.703,.921,.993),.46*vFinish.y+.54*band);
  float dust = smoothstep(.094,.49,1.14*uPack-.56*grain-.07*vFinish.z);
  cap = mix(cap,vec3(.748,.872,.993)+vec3(.287,.195,.102)*band,dust);
  vec3 paint = mix(wall,cap,top);
  vec3 eye = normalize(cameraPosition - vPoint);
  float glint = smoothstep(.954,.984,dot(n,normalize(eye+uLight)));
  float ink = 1.-smoothstep(.0,.047,abs(vLocal.z+.31*vLocal.x+.18*grain));
  paint += top*(1.-dust)*ink*vec3(.116,.156,.123);
  paint = mix(paint,vec3(.889,1.017,1.076),bevel*(.61+.39*band));
  paint += vec3(.264,.247,.178)*glint*uDay*(1.-uDeck);
  paint *= mix(vec3(.246,.381,.659),vec3(1.),uDay)*cloudTint(cloudAt(vPoint));
  paint += vec3(.258,.164,.067)*uLit*smoothstep(.53,.81,abs(n.z));
  if(vPoint.y<.0) paint = mix(paint,vec3(.032,.287,.51),.6);
  gl_FragColor = vec4(paint*exposure(),1.);
}
`,Ga=16,$a=6,un=.814,dn=Ga*$a*2;class fn{constructor(t,e){y(this,"mesh");y(this,"source",new ze(new Float32Array(dn*4),4));y(this,"matrix",new Q);y(this,"angle",new bs(0,0,0,"YXZ"));y(this,"rotation",new Ct);y(this,"center",new R);y(this,"scale",new R);const s=new hi([new ot(-.453,-.218),new ot(-.124,-.453),new ot(.331,-.369),new ot(.471,-.043),new ot(.224,.371),new ot(-.249,.429),new ot(-.438,.156)]),i=new ia(s,{depth:.72,bevelEnabled:!0,bevelThickness:.134,bevelSize:.043,bevelSegments:1});i.translate(0,0,-.854),i.rotateX(-Math.PI/2),this.source.setUsage(vt),i.setAttribute("aFloe",this.source);const o=new Y({uniforms:t,vertexShader:Bc,fragmentShader:Uc});this.mesh=new it(i,o,dn),this.mesh.name="车头 · 裂冰与薄片",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(vt),this.mesh.visible=!1,e.add(this.mesh)}seed(t,e,s){const i=Math.sin(t*93.27+e*67.135+s*31.174)*4739.812;return i-Math.floor(i)}update(t,e,s,i,o){if(this.mesh.visible=e>.001,!this.mesh.visible)return;const n=Math.floor(t/un);let r=0;for(let l=n-Ga+4;l<=n+3;l++)for(let h=0;h<$a;h++){const c=(h-2.5)*.713+(this.seed(h,l,1)-.5)*.306,u=t-l*un+(this.seed(h,l,2)-.5)*.426,d=Math.sign(c),f=-.52+.15*Math.abs(c),m=u-f;if(m<-1.52||m>8.91)continue;const p=this.seed(h,l,3),v=this.seed(h,l,4),g=this.seed(h,l,5),x=this.seed(h,l,6),b=Math.max(0,m/X),w=k(-1.49,-.036,m);for(let M=0;M<2;M++){const S=M===1;if(S&&(p<.32||b<=0||i<.12))continue;const A=i*(.78+v*.89+.66*M)*(1-Math.exp(-10.9*b)),z=b===0?u:f-A+X*b*b/(b+.46),P=Math.max(0,1.79-Math.abs(c))*k(.012,.31,b)+b*(.64+1.59*x+.67*M),_=b*(i*(1.44+1.21*p+1.12*M)-4.905*b),E=.094+s*.074+.061*w*g-.298*(1-w),C=.037*Math.sin(9*b+g*5)-.48*k(.485,.82,b),I=E+(S?_:Math.max(_,C-.091));if(I<-.34)continue;const O=i*b*(1-k(.32,.8,b))*(1+2*M);this.angle.set(O*(5.37*x-2.61)+.089*w*(v-.5),6.28*v+O*(4.32*p-1.9),-d*(O*(2.46+3.41*v)+.098*w)),this.rotation.setFromEuler(this.angle),this.center.set(c+d*P,I,z);const D=S?.133+.146*x:(.58+.335*g)*(1-.31*k(.14,.63,b));if(this.scale.set(D,S?.067:.122+.089*v+.049*s,D*(.67+.48*p)),this.matrix.compose(this.center,this.rotation,this.scale),o!==void 0){const U=this.matrix.elements;for(let N=0;N<12;N+=4)U[N]*=-1,U[N+2]*=-1;U[12]=G-U[12],U[14]=o-U[14],this.source.setXYZW(r,G-c,o-u,p,v)}else this.source.setXYZW(r,c,u,p,v);this.mesh.setMatrixAt(r++,this.matrix)}}if(this.mesh.count=r,!!r)for(const l of[this.mesh.instanceMatrix,this.source])l.clearUpdateRanges(),l.addUpdateRange(0,r*l.itemSize),l.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Xa=`
uniform vec4 uFall,uBreach;
float impactRing(vec2 p,vec4 hit,float speed){
  if(hit.z<0.)return 0.;
  float d=length(p-hit.xy)-hit.z*speed;
  float osc=1.54+speed*.22;
  float a=sin(d*osc)*exp(-abs(d)*.716);
  float b=sin((d+1.82)*osc)*exp(-abs(d+1.82)*.95);
  return (a+.55*b)*hit.w*smoothstep(.0,.24,hit.z);
}
`,Wc=`
${$s}
${Xa}
float goldRipples(vec2 p,vec4 hit,float speed,float ink){
  if(hit.z<0.)return 0.;
  float r=length(p-hit.xy);
  float wave=r-hit.z*speed-.12*ink;
  float w=.092+.41*fwidth(r);
  float rings=(1.-smoothstep(.02,w,abs(wave)))*.97+.59*(1.-smoothstep(.018,w,abs(wave+1.76)))
       +.23*(1.-smoothstep(.018,w,abs(wave+3.041)));
  return hit.w*(rings*(.86+.26*ink)+exp(-abs(wave)*1.24)*.34);
}
vec3 paintedWater(vec3 water,vec3 reflected,vec3 p,vec3 eye,float dist,float crest,float fleck){
  vec2 uv=p.xz-vec2(0.,uSectionZ);
  uv.x+=.081*sin(uv.y*.634-uStarTime*.71)+.149*cos(uv.y*1.74+uv.x*.51);
  vec2 marks=loadedBrush(uv.yx*vec2(.886,5.65)+uStarTime*vec2(.18,.29));
  float nearWater=1.-smoothstep(16.,78.,dist);
  float hue=.48+.34*marks.x+.25*fleck+.29*crest;
  vec3 blue=mix(vec3(.023,.081,.237),vec3(.131,.38,.657),hue);
  float mirror=1.-nearWater*mix(.582,.292,uOil.w);
  vec3 glaze=mix(blue,reflected*mix(vec3(.811,.93,.996),vec3(.99,1.,1.),uOil.w),mirror);
  float ink=marks.x*.93+marks.y*.34;
  float proximity=nearWater*(1.-.63*uOil.w);
  glaze+=vec3(.129,.211,.263)*ink*proximity;
  float moonpath=dot(normalize(-eye.xz+vec2(.001)),normalize(uMoon.xz));
  float line=pow(max(0.,moonpath),85.)*proximity;
  float gold=smoothstep(.186,.51,ink+.18*fleck)*line;
  vec3 lemon=vec3(1.,.793,.193);
  glaze=mix(glaze,lemon,.79*gold);
  float energy=goldRipples(p.xz,uFall,2.7,ink)+goldRipples(p.xz,uBreach,2.2,ink);
  glaze+=energy*vec3(1.,.686,.132);
  glaze+=max(water-vec3(.452,.35,.36),vec3(0.))*vec3(.73,.62,.45)*nearWater;
  return glaze;
}
`,pn=20,mn=20,vn=20,Bi=30;class qc{constructor(){y(this,"cold",0);y(this,"phase",0);y(this,"clearSeconds",0);y(this,"heldPhase",0);y(this,"heldIce",0);y(this,"ice",0)}get pack(){return k(1,2,this.phase)}update(t,e){if(t<=0)return;if(e==="lightSnow"||e==="moderateSnow"||e==="heavySnow"){if(this.clearSeconds=0,e==="lightSnow")return;const o=Math.min(t,pn-this.cold);if(this.cold+=o,this.cold<pn)return;const n=t-o;o>0&&(this.ice=.055),this.ice=Math.min(1,this.ice+n/2.8),this.phase=Math.min(2,this.phase+n/(e==="heavySnow"?20:30));return}this.clearSeconds===0&&(this.heldPhase=this.phase,this.heldIce=this.ice,this.ice===0&&(this.cold=0)),this.clearSeconds=Math.min(mn+Bi,this.clearSeconds+t);const s=this.clearSeconds-mn;if(s<=0)return;const i=at(s/vn);this.phase=Math.min(1,this.heldPhase)*(1-k(vn,Bi,s))+Math.max(0,this.heldPhase-1)*(1-i),this.ice=this.heldIce*(1-s/Bi),this.ice<=0&&(this.cold=this.phase=this.ice=0)}}const Za=`
uniform float uSpeed;
const float carPitch = ${St.toFixed(4)};
const float trackSpeed = ${X.toFixed(4)};
const float repeatLength = ${Ro.toFixed(4)};
float rollover(float d) {
  return smoothstep(repeatLength - 4. * trackSpeed, repeatLength, d);
}
`,yi=48,wi=24,Bo=`
${Za}
uniform float uTravel, uTime;
uniform vec2 uWind, uFlow;
void swell(vec2 p, float clock, vec2 d, float amp, float freq, float speed, inout vec3 w) {
  float a = dot(p,d)*freq+clock*speed;
  w.x += sin(a)*amp;
  w.yz += cos(a)*amp*freq*d;
}
vec3 motion(vec2 p, float travel) {
  // 以累计风程平移各向波，不在转风时旋转整片海面。
  vec2 uv = p-vec2(0.,travel)-uFlow*.106;
  float clock = uTime*.54;
  vec3 w = vec3(0.);
  swell(uv,clock,vec2(.86,.49),.041,1.13,1.49,w);
  swell(uv,clock,vec2(-.41,.92),.032,.77,1.15,w);
  swell(uv,clock,vec2(.97,-.28),.015,2.3,1.9,w);
  swell(uv,clock,vec2(.63,.78),.007,4.11,2.71,w);
  return w*(.88+.034*min(length(uWind),16.));
}
vec3 surfaceWave(vec2 p) {
  vec3 w = motion(p,uTravel);
  float a = rollover(uTravel);
  if (a>0.) w = mix(w,motion(p,uTravel-repeatLength),a);
  return w;
}
`,jc=`
${Bo}
${No}
${Oo}
${Xa}
uniform vec4 uOil;
uniform float uGallery;
uniform float uIce, uPack;
uniform vec2 uPassing;
uniform mat4 uReflectVP, uShadowVP;
varying vec3 vP;
varying vec2 vSlope;
varying vec4 vRef;
varying vec3 vShadow;
void main() {
  vec3 p = position;
  vec3 w = surfaceWave(p.xz);
  vec4 sheet = vec4(0.);
  if (uIce > 0.) sheet = iceField(p.xz,uTravel,uIce,uPassing.x);
  float ice = sheet.x;
  float forward = clamp(p.z+.55,0.,51.);
  float gap = abs(p.x)-1.21-.235*sqrt(forward);
  float bow = uSpeed*exp(-gap*gap*2.6)*smoothstep(-.57,1.04,p.z)*(1.-smoothstep(12.,48.,p.z));
  float wave = w.x*mix(.45,1.,smoothstep(1.,3.2,abs(p.x)))+.079*bow;
  float crossX = p.x - ${G.toFixed(3)};
  float behind = uPassing.x-p.z;
  float railGap = abs(crossX)-1.21-.26*sqrt(max(0.,behind));
  float bow2 = uPassing.y*exp(-railGap*railGap*2.5)*smoothstep(-.56,1.2,behind)*(1.-smoothstep(12.,48.,behind));
  wave += .094*bow2;
  if(uOil.y>.0){
    wave*=1.-uOil.y*(.36+.61*uOil.w)*smoothstep(3.7,33.,abs(p.x));
    wave*=1.-uGallery*.93;
    wave+=.116*impactRing(p.xz,uFall,2.7)+.26*impactRing(p.xz,uBreach,2.2);
  }
  float level=mix(iceHeight(sheet,uPack),.081,uPassage.z);
  p.y = mix(wave,level,ice);
  vSlope = (w.yz + vec2(-.35*(gap*bow*sign(p.x)+railGap*bow2*sign(crossX)),0.))*(1.-ice);
  vP = p;
  vRef = uReflectVP*vec4(p,1.);
  vShadow = (uShadowVP*vec4(p,1.)).xyz*.5+.5;
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Vc=`
${ce}
${Wc}
uniform vec4 uShoal;
uniform vec2 uLunarRail;
${Za}
uniform sampler2D uRefMap, uShadow;
uniform float uHasRef, uShadowStep, uGallery;
uniform vec2 uPassing;
uniform vec4 uBeacon;
uniform vec3 uCalving;
uniform vec4 uRings[${yi}];
uniform vec4 uLights[${wi}];
uniform int uRingCount, uLightCount;
varying vec3 vP, vShadow;
varying vec2 vSlope;
varying vec4 vRef;

float inkLine(float d, float radius) {
  float px = max(.002,min(.13,fwidth(d)))*.67;
  return 1.-smoothstep(radius-px,radius+px,abs(d));
}

${Oo}
${Oc}

// 由海域坐标生成两头收尖的横笔。笔迹随水面移动，始终保留大块完整的蓝色。
float glimmer(vec2 sea, float flow) {
  vec2 uv = vec2(sea.x*1.85 + .27*flow,sea.y/4.2);
  vec2 id = floor(uv);
  id.y = mod(id.y,600.);
  float seed = hash21(id);
  float activeLight = smoothstep(.65,.792,seed)*smoothstep(-.29,.7,sin(uTime*1.72+seed*107.));
  vec2 local = fract(uv)-.5;
  local.x += .28*(hash21(id-9.7)-.5)+local.y*(seed-.842)*1.28;
  float taper = max(0.,1.-abs(local.y)/(.117+.32*hash21(id+3.7)));
  float mark = inkLine(local.x,.14*taper);
  float echo = inkLine(local.x-.209,.075*taper)*smoothstep(.5,.83,taper);
  return activeLight*(mark+.69*echo)*smoothstep(.02,.35,taper);
}
vec4 waveField(vec2 p, float travel) {
  vec2 sea = p - vec2(0.,travel) - uFlow*.059;
  vec2 move = vec2(.15,-.11)*uTime;
  vec2 broad = vec2(sea.x+.083*sea.y,sea.y-.083*sea.x);
  float shoal = noise2(sea*vec2(.149,.077)+move*.13);
  float low = noise2(broad*vec2(.525,.172)+move*.41);
  float mid = noise2(broad*vec2(1.617,.417)-move*.87);
  float grain = noise2(broad*vec2(3.6,1.45)+move);
  return vec4(shoal,low,mid,grain);
}
// 冰面用整片反射色连起天际线。仅保留极淡的冰蓝底色与断层崩落时的环形光纹。
vec3 polarGlass(vec3 reflected,float grain) {
  vec3 body=mix(vec3(.082,.148,.294),vec3(.517,.846,.982),uDay);
  vec3 glass=mix(body,reflected*vec3(.99,.998,1.),.978);
  glass+=.0075*vec3(.68,.88,1.)*(.5+grain)*uDay;
  if(uCalving.z>=0.){
    float r=distance(vP.xz,uCalving.xy);
    float wave=abs(r-6.4*uCalving.z);
    vec3 white=mix(vec3(.44,.708,1.),vec3(.977,1.,1.),uDay);
    glass+=white*(.3*exp(-.39*wave)*(.41+grain))*(1.-smoothstep(.54,4.6,uCalving.z));
  }
  return glass;
}
void main() {
  float shore = uPassage.x>.0001 ? riftEdge(vP.xz) : 1000.;
  if(shore<0.) discard;
  vec4 sheet = vec4(0.);
  if (uIce > 0.) sheet = iceField(vP.xz,uTravel,uIce,uPassing.x);
  float ice = sheet.x;
  float polished=uPassage.z*smoothstep(.08,.66,sheet.w)*ice*uHasRef;
  // 水道外的完整镜面跳过波纹、灯波、泡沫和裂纹。过渡区仍逐层绘制。
  if(polished>.9999 && uStrike.z>=1.45) {
    vec2 uv = vRef.xy/vRef.w*.5+.5 + (sheet.yz-.5)*vec2(.000036,.000108);
    vec3 reflection=texture2D(uRefMap,clamp(uv,vec2(.001),vec2(.999))).rgb;
    gl_FragColor=vec4(polarGlass(reflection,sheet.z),1.);
    return;
  }
  vec3 eye = normalize(cameraPosition-vP);
  float dist = length(cameraPosition-vP);
  float mist = gloom();
  vec2 sea = vP.xz - vec2(0.,uTravel);
  vec4 field = waveField(vP.xz,uTravel);
  float a = rollover(uTravel);
  if (a>0.) {
    field = mix(field,waveField(vP.xz,uTravel-repeatLength),a);
    field = clamp(.5+(field-.5)*inversesqrt(a*a+(1.-a)*(1.-a)),0.,1.);
  }
  float shoal=field.x, low=field.y, mid=field.z, grain=field.w;
  float film = low*.568+mid*.357+grain*.075;
  float small = 1.-smoothstep(20.,110.,dist);
  // 两条沿列车张开的波峰和转向架的尾波同时改变倒影的采样方向。
  float behind = max(0.,vP.z+.32);
  float wing = abs(vP.x)-1.33-.39*sqrt(behind);
  float run = uSpeed*smoothstep(-.38,.72,vP.z)*(1.-smoothstep(44.,69.,vP.z));
  float peak = wing + .18*(mid-.5);
  float waveband = sin(peak*7.3-uTime*3.1+.81*film)*exp(-abs(peak)*.59)*run;
  vec2 slope = vSlope + (vec2(mid,grain)-.5)*(.057+uRain*.112)*small;
  slope.x += .117*waveband*sign(vP.x);
  slope *= (1.-.92*ice)*(1.-.88*uPassage.z*ice);
  vec3 normal = normalize(vec3(-slope.x,1.,-slope.y));
  float incidence = sat(dot(normal,eye));
  float fresnel = pow(1.-incidence,3.);
  vec3 deep = mix(vec3(.014,.079,.225),vec3(.013,.283,.715),uDay);
  vec3 aqua = mix(vec3(.01,.255,.407),vec3(.012,.778,.883),uDay);
  deep=mix(deep,mix(vec3(.006,.145,.186),vec3(.006,.568,.452),uDay),uPassage.y);
  aqua=mix(aqua,mix(vec3(.025,.396,.394),vec3(.023,1.,.686),uDay),uPassage.y);
  float wash = sat(.096+shoal*.424+eye.y*.72+.29*(low-.5));
  float pools = .223+.173*smoothstep(.269,.298,wash)+.186*smoothstep(.463,.492,wash)
    +.206*smoothstep(.65,.689,wash)+.17*smoothstep(.812,.836,wash);
  vec3 water = mix(deep,aqua,mix(wash,pools,.71));
  water = mix(water,vec3(.06,.32,.56)*(.43+.57*uDay),mist*.64);
  float tone = smoothstep(.363,.386,film)*.043+smoothstep(.63,.659,film)*.092;
  water += vec3(.22,.8,1.)*(tone-.046)*(.4+.6*uDay)*small;
  float shadow = 1.;
  float shade = cloudAt(vP);
  if (uShadowStep>0. && max(abs(vShadow.x-.5),abs(vShadow.y-.5)) < .493) {
    float edge = max(abs(vShadow.x-.5),abs(vShadow.y-.5));
    shadow = mix(step(vShadow.z-.00051,texture2D(uShadow,vShadow.xy).r),1.,smoothstep(.434,.493,edge));
  }
  water *= mix(vec3(.56,.73,.87),vec3(1.),shadow);
  vec3 fog = hazeColor();
  vec3 mirrored = mix(deep,fog,.64);
  if (uHasRef>.5) {
    vec2 uv = vRef.xy/vRef.w*.5+.5;
    vec2 choppy = vec2(slope.x*.045+(.5-mid)*.006,
      slope.y*.143+(.5-film)*.025+(.5-grain)*.003);
    choppy = mix(choppy*(.5+.5*small), (sheet.yz-.5)*vec2(.003,.009), ice);
    choppy*=1.-.988*uPassage.z*ice;
    if(uOil.y>.0){
      float detail=mix(.024,.78,1.-smoothstep(9.,72.,dist));
      choppy*=mix(1.,detail*(1.-uOil.w*.746),uOil.y)*(1.-.88*uGallery);
      float waves=impactRing(vP.xz,uFall,2.7)+impactRing(vP.xz,uBreach,2.2);
      choppy+=vec2(.003,.026)*waves;
    }
    mirrored = texture2D(uRefMap,clamp(uv+choppy,vec2(.001),vec2(.999))).rgb;
  }
  float refStrength = .114+fresnel*.427+.061*uLit;
  refStrength *= (.81+.21*smoothstep(.348,.386,film))*(1.-.68*uPassage.y);
  water = mix(water,mirrored*vec3(.84,.96,1.03),refStrength);
  water += max(mirrored-vec3(.57,.48,.36),vec3(0.)) * uLit * vec3(.95,.78,.42);
  vec3 halfWay = normalize(uLight+eye);
  float glint = sat(dot(halfWay,normal));
  float flash = (smoothstep(.989,.996,glint)*.38+smoothstep(.997,.9996,glint)*.66)*(1.-shade);
  float crest = smoothstep(.739,.771,film)*smoothstep(.42,.7,grain);
  float pencil = glimmer(sea-uFlow*.043,mid);
  float trough = inkLine(film-.341,.013)*smoothstep(.49,.63,shoal)*smoothstep(.14,.91,mid);
  water *= 1.-trough*.19*small;
  vec3 white = mix(vec3(.44,.708,1.),vec3(.977,1.,1.),uDay);
  water += white*flash*(.33+.51*uDay)*shadow*(1.-mist*.8);
  water = mix(water,white,sat(crest*.61+pencil*.95)*small*(.27+.73*uDay)*(.42+.58*shadow)*(1.-.82*shade));
  if(uGlints>.5 && uDay>.05 && small>.01 && uDeck<.97) {
    // 碎光沿波面拉成长短不一的断笔。颜色和轮廓都跟着实际的浪峰变化。
    float brush = low*.27+mid*.49+grain*.24;
    float light = smoothstep(.676,.705,brush) * smoothstep(.045,.107,slope.x-.29*slope.y);
    float fleck = smoothstep(.86,.95,sin(uTime*3.1+8.6*shoal+5.31*mid));
    water = mix(water,vec3(1.,1.,.976),light*small*(.33+.67*fleck)*shadow
      *(1.-shade)*uDay*(1.-uDeck)*(1.-ice)*smoothstep(.025,.19,uSun.y));
  }
  float foam = 0.;
  for(int i=0;i<${yi};i++) {
    if (i>=uRingCount) break;
    vec4 ring = uRings[i];
    vec2 delta = vP.xz-ring.xy;
    float radius = length(delta);
    float d = radius-ring.z;
    float ripple = mod(uTime*.44+ring.x*.52,.99);
    float edge = inkLine(d-.19*mid,.041+.05*grain)*.87;
    float ringlet = inkLine(d-.145*mid-ripple*.91,.031)*(1.-ripple);
    foam = max(foam,max(edge,ringlet)*ring.w);
  }
  // 车头涌浪与沿两列车轮后掠的泡沫。
  float z = vP.z+.18;
  float trainEdge = abs(vP.x)-1.07;
  float track = abs(vP.x)-.79;
  float surge = inkLine(trainEdge-.17*sqrt(max(.0,z))-.28*(grain-.5),.14);
  float wake = uSpeed*smoothstep(.06,1.2,z)*(1.-smoothstep(9.,28.,z));
  foam = max(foam,(surge*.69 + inkLine(track,.41)*.52)*wake*smoothstep(.29,.65,mid));
  float surf = inkLine(peak,.063+.056*grain) + .63*inkLine(peak-.52,.048);
  foam = max(foam,run*(.33+.67*smoothstep(.28,.62,film))*surf);
  float wheelZ = mod(max(0.,vP.z),carPitch);
  float axle = wheelZ < 12.65 ? 1.87 : 12.65;
  float rear = wheelZ-axle;
  float crestD = abs(vP.x)-1.11-sqrt(max(0.,rear))*.45;
  float wheelBand = smoothstep(.0,.75,rear)*(1.-smoothstep(2.,6.,rear))*run;
  foam = max(foam,wheelBand*(inkLine(crestD,.098)+.61*inkLine(crestD-.27,.05))*smoothstep(.21,.67,film));
  if(uPassing.y>.001) {
    float path = uPassing.x - vP.z;
    float rail = abs(vP.x-returnX);
    float ridge = rail-1.234-.35*sqrt(max(0.,path))-.16*grain;
    float swell = inkLine(ridge,.156)+.49*inkLine(ridge-.46,.051);
    float wheel = mod(max(0.,uTraffic.x-vP.z),carPitch);
    float spray = inkLine(rail-1.02-.13*grain,.38)*smoothstep(.16,.46,mid)
      * (1.-smoothstep(1.3,4.,abs(wheel-2.88))*.67);
    float plume = swell*(1.-smoothstep(6.,25.,path))+spray*(1.-smoothstep(62.,69.,path));
    foam=max(foam,plume*uPassing.y*smoothstep(-.49,.31,path)*(.39+.61*film));
  }
  // 交替出现的涟漪使用场景坐标，列车开过后波环随水面远离。
  if (small>.01 && ice<.99) {
    vec2 tiles = sea/4.2;
    vec2 tile = floor(tiles);
    tile.y = mod(tile.y,600.);
    float jitter = hash21(tile);
    float age = fract(.47*uTime+3.71*jitter);
    vec2 center = .32 + .36*vec2(hash21(tile+12.),hash21(tile-42.));
    float circle = length(fract(tiles)-center)*4.2;
    float ring = inkLine(circle-age*1.25,.039)+.55*inkLine(circle-age*1.25+.24,.031);
    float split = smoothstep(.17,.69,low+grain*.19);
    foam = max(foam,ring*(1.-age)*smoothstep(.01,.14,age)*smoothstep(.51,.79,jitter)*small*.72*split);
  }
  if (uRain>.02) {
    vec2 grid = sea*1.75;
    float seed = hash21(vec2(floor(grid.x),mod(floor(grid.y),repeatLength*1.75)));
    float pulse = fract(uTime*1.95+seed);
    float rainD = length(fract(grid)-.5)-pulse*.44;
    foam = max(foam,inkLine(rainD,.026)*(1.-pulse)*step(seed,uRain)*small*.67);
  }
  for(int i=0;i<${wi};i++) {
    if(i>=uLightCount) break;
    vec4 light = uLights[i];
    vec2 ray = normalize(cameraPosition.xz-light.xy);
    vec2 d = vP.xz-light.xy;
    float depth = dot(d,ray);
    float side = dot(d,vec2(-ray.y,ray.x))+(film-.5)*1.3;
    float lightBar = exp(-abs(side)*2.9-abs(depth-light.z)*.57);
    water += vec3(1.,.641,.205)*lightBar*(.29+smoothstep(.38,.56,film))*.81*light.w*uLit*ghostLamp(vec3(light.x,0.,light.y));
  }
  if(shore<5.){
    float lip=1.-smoothstep(.3,1.62,shore-.92*grain);
    float flow=.5+.5*sin(12.*shore+uTime*5.8+mid*17.);
    foam=max(foam,lip*(.55+.45*flow)*(1.-uPassage.w));
  }
  water = mix(water,white,sat(foam)*(.58+.42*uDay));
  if (uPlankton>.001 && abs(vP.x)<8.) {
    float bloom = run*exp(-abs(peak)*2.1)+wheelBand*exp(-abs(crestD)*3.4);
    float sparks = smoothstep(.512,.73,grain+.13*sin(22.*low+uTime*3.));
    float glow = .72*foam*run + bloom*(.21+.76*sparks);
    water += vec3(.018,.822,1.35)*glow*uPlankton*(1.-ice);
  }
  if (uIce>0.) water = paintIce(water,mirrored,sea,sheet,small,fresnel,shadow,a,eye);
  water *= mix(vec3(1.),vec3(.47,.668,.902),shade);
  water = mix(water,fog,1.-exp(-max(dist-length(cameraPosition.xz)-7.,0.)*(.008+mist*.009)));
  // 掠射视角下枕木与海平面交点间有视差。按视线回推到轨道中层。
  float underX = vP.x-.153*eye.x/max(.095,eye.y);
  float clearTrack = (1.-smoothstep(1.44,2.86,min(abs(underX),abs(underX-returnX))))*(1.-smoothstep(46.,68.,abs(vP.z)));
  float alpha = mix(.68,.986,smoothstep(.15,.94,1.-eye.y))-.51*clearTrack;
  // 视线穿过水面的点比桥墩更靠近相机，按入射角让浅层梁柱在水下可辨。
  vec2 pier=vP.xz-1.91*eye.xz/max(.11,eye.y);
  float foundation=1.-smoothstep(1.3,3.6,min(abs(pier.x),abs(pier.x-returnX)));
  alpha=max(.24,alpha-.23*foundation*(1.-clearTrack)*smoothstep(.055,.29,eye.y));
  alpha -= .24*small*smoothstep(8.,14.,vP.x)*(1.-smoothstep(23.,34.,vP.x));
  float lagoon=(1.-smoothstep(48.,103.,dist))*uPassage.y;
  alpha = mix(alpha,.267+.187*film-.143*clearTrack,lagoon);
  alpha = mix(alpha,1.,sat(foam+flash+.38*uLit));
  if(uShoal.z>.001){
    vec2 below=vP.xz-eye.xz*.69/max(.137,eye.y)-uShoal.xy;
    float current=(1.-smoothstep(.38,1.35,length(below)/max(.01,uShoal.w)))*uShoal.z;
    alpha=mix(alpha,min(alpha,.318+.169*film),current);
  }
  alpha = mix(alpha,.987+.013*uPack,ice);
  if (uTraffic.z>.0) {
    float aft = uTraffic.x-vP.z;
    float local = exp(-abs(vP.x-returnX)*.43)*smoothstep(-5.,8.,aft)*(1.-smoothstep(64.,84.,aft));
    float curl = smoothstep(.29,.73,low+.14*mid);
    water = mix(water,vec3(.21,.31,.431),local*curl*uTraffic.z*.49);
    float glow = exp(-abs(vP.x-returnX-2.17)*.82)*(.19+film)*smoothstep(.38,.65,mid);
    water += vec3(.62,.32,.048)*glow*uTraffic.z*smoothstep(10.,12.,aft)*(1.-smoothstep(64.,69.,aft));
  }
  if(uLunarRail.y>.0 && vP.x<0.){
    float gleam=vP.z-uLunarRail.x*(40.-vP.x)/172.+(film-.5)*9.;
    float shine=exp(-.009*gleam*gleam)*smoothstep(.42,.65,film+.16*grain)*smoothstep(0.,85.,-vP.x);
    water+=uLunarRail.y*vec3(.56,.75,.952)*shine;
  }
  if(uLit>.005 && uBeacon.y<500.) {
    vec2 p=vP.xz-uBeacon.xy;
    float along=dot(p,uBeacon.zw);
    float crossRay=abs(p.x*uBeacon.w-p.y*uBeacon.z+(film-.5)*1.73);
    float sweep=smoothstep(23.,45.,along)*(1.-smoothstep(49.,57.,along));
    float fleck=smoothstep(.38,.65,film+.14*grain);
    water+=vec3(1.,.786,.39)*sweep*exp(-.39*crossRay)*uLit*(.14+.74*fleck);
  }
  water = mix(water,fog,weatherFog(dist))*exposure();
  if(polished>0.) {
    water=mix(water,polarGlass(mirrored,sheet.z),polished);
    alpha=mix(alpha,1.,polished);
  }
  if(uStrike.z<1.45) {
    float radius=distance(vP.xz,uStrike.xy);
    float shock=inkLine(radius-uStrike.z*6.4,.14+.13*grain)*(1.-smoothstep(.1,1.45,uStrike.z));
    float glow=exp(-radius*.46)*(1.-smoothstep(.03,.72,uStrike.z));
    water+=vec3(.58,.84,1.)*(shock+2.2*glow);
    alpha=mix(alpha,1.,sat(shock+glow));
  }
  if(uOil.y>.001){
    float wet=smoothstep(.049*grain,.886+.11*grain,uOil.y);
    water=mix(water,paintedWater(water,mirrored,vP,eye,dist,crest,film-.5),wet);
    alpha=mix(alpha,mix(.703+.18*uOil.w,1.,smoothstep(22.,56.,dist)),wet);
    if(uGallery>.0){
      water=mix(water,mirrored*vec3(.949,.974,1.),.816*uGallery);
      alpha=mix(alpha,1.,uGallery);
    }
  }
  if(uHarbor.x>.0){
    // 近岸薄雾下仍能辨出背鳍下面的躯体。
    float channel=smoothstep(1.4,2.75,vP.x)*(1.-smoothstep(5.4,6.7,vP.x));
    float shoal=smoothstep(9.,11.4,vP.x)*(1.-smoothstep(20.,25.,vP.x));
    float shallow=max(channel,shoal)*(1.-smoothstep(.06,.59,uIce));
    alpha=mix(alpha,min(alpha,.485+.173*film),shallow*uHarbor.x);
    water=harborMist(water*mix(vec3(1.),vec3(.78,.93,.94),uHarbor.x),vP);
    alpha=mix(alpha,1.,uHarbor.x*smoothstep(.63*uMistRange,uMistRange,dist));
  }
  gl_FragColor = vec4(water,clamp(alpha,mix(.32,.17,uPassage.y),1.));
}
`;function gn(a){const t=[128,256,320,384][a],e=new zo(2,2,t-4,t);e.rotateX(-Math.PI/2);const s=e.getAttribute("position");for(let i=0;i<s.count;i++){const o=s.getX(i),n=s.getZ(i);s.setXYZ(i,o*(34+458*o**6),0,n*(51+445*n**6))}return e.computeBoundingSphere(),e}class Hc{constructor(t,e){y(this,"winter",new qc);y(this,"breaker");y(this,"reverseBreaker");y(this,"mirror",new Hs);y(this,"detail",1);y(this,"skipNext",!1);y(this,"lastRotation",new Ct);y(this,"lastPosition",new R);y(this,"direction",new R);y(this,"buffer");y(this,"water");y(this,"data",{uIceAxis:{value:new ot(.37,.929)},uIceDetail:{value:1},uReflectVP:{value:new Q},uRefMap:{value:null},uHasRef:{value:0},uRings:{value:Array.from({length:yi},()=>new Nt)},uLights:{value:Array.from({length:wi},()=>new Nt)},uRingCount:{value:0},uLightCount:{value:0}});y(this,"fullReflection",!0);this.u=t,this.breaker=new fn(t,e),this.reverseBreaker=new fn(t,e);const s=gn(this.detail),i=new Y({uniforms:{...t,...this.data},vertexShader:jc,fragmentShader:Vc,transparent:!0,depthWrite:!0});this.water=new $(s,i),this.water.name="潮面",this.water.renderOrder=3,e.add(this.water)}configure(t,e){this.skipNext=!1,this.fullReflection=e,this.data.uIceDetail.value=t>0?1:0,t!==this.detail&&(this.detail=t,this.water.geometry.dispose(),this.water.geometry=gn(t))}get snowPack(){return this.winter.pack}updateWinter(t,e,s){const i=this.winter.pack;this.winter.update(t,e);const o=this.u.uPassage.value,n=Math.max(o.z,this.winter.ice*(1-o.y)*(1-this.u.uOil.value.y));if(o.w=o.x>0&&this.winter.ice>0?Math.min(1,this.winter.ice/.055):0,n>0&&this.u.uIce.value===0){const f=this.u.uWind.value;f.lengthSq()>.01&&this.data.uIceAxis.value.copy(f).normalize()}this.u.uIce.value=n;const r=Mt.smoothstep(o.x,0,.055);this.u.uPack.value=this.snowPack*(1-o.y)*(1-o.z)*(1-r)*(1-this.u.uOil.value.y);const l=i-this.winter.pack;if(l>0){const f=this.u.uWet.value;f.x=Math.min(1,f.x+.74*l),f.y=Math.min(1,f.y+.91*l),this.u.uDrip.value=Math.min(1,this.u.uDrip.value+.86*l)}const h=n*(1-r);this.breaker.update(s,h,this.u.uPack.value,this.u.uSpeed.value);const{x:c,y:u}=this.u.uPassing.value,d=c>-72&&c<96?h:0;this.reverseBreaker.update(c-s,d,this.u.uPack.value,u,c)}resetContacts(){this.data.uRingCount.value=this.data.uLightCount.value=0}ring(t,e,s,i=1){const o=this.data.uRingCount.value;o>=yi||(this.data.uRings.value[o].set(t,e,s,i),this.data.uRingCount.value++)}light(t,e,s,i=1){const o=this.data.uLightCount.value;o>=wi||(this.data.uLights.value[o].set(t,e,s,i),this.data.uLightCount.value++)}resize(t,e){this.skipNext=!1,this.buffer?.dispose(),this.buffer=void 0,this.data.uHasRef.value=t>0?1:0,this.data.uRefMap.value=null,t&&(this.buffer=new Ee(t,Math.max(96,Math.round(t/e)),{minFilter:me,magFilter:me}),this.data.uRefMap.value=this.buffer.texture)}reflect(t,e,s){if(!this.buffer)return;const i=this.lastPosition.distanceToSquared(s.position)>25e-6||1-Math.abs(this.lastRotation.dot(s.quaternion))>1e-8,o=this.fullReflection||i||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!o&&this.skipNext){this.skipNext=!1;return}this.skipNext=!o,this.lastRotation.copy(s.quaternion),this.lastPosition.copy(s.position);const n=s.getWorldDirection(this.direction);this.mirror.position.copy(s.position),this.mirror.position.y=.162*this.u.uPassage.value.z-s.position.y,n.y*=-1,this.mirror.up.set(0,-1,0),this.mirror.lookAt(n.add(this.mirror.position)),this.mirror.projectionMatrix.copy(s.projectionMatrix),this.mirror.projectionMatrix.elements[8]*=-1,this.mirror.projectionMatrixInverse.copy(this.mirror.projectionMatrix).invert(),this.mirror.updateMatrixWorld(),this.data.uReflectVP.value.multiplyMatrices(this.mirror.projectionMatrix,this.mirror.matrixWorldInverse);const r=t.getRenderTarget();this.water.visible=!1,this.u.uMirror.value=1,t.setRenderTarget(this.buffer),t.render(e,this.mirror),t.setRenderTarget(r),this.u.uMirror.value=0,this.water.visible=!0}dispose(){this.buffer?.dispose(),this.breaker.dispose(),this.reverseBreaker.dispose(),this.water.geometry.dispose(),this.water.material.dispose(),this.water.removeFromParent()}}const Gc=`
uniform sampler2D uCloud;
uniform float uQuality;
varying vec2 vUv;
float mass(vec2 p){return texture2D(uCloud,.5+.5*p).r;}
void main(){
  vec2 p=2.*vUv-1.;
  float r=length(p);
  vec2 dir=p/max(.0001,r);
  vec2 crossAxis=vec2(-dir.y,dir.x);
  float halo=0., direct=0., flank=0., sum=0.;
  float n=10.+4.*uQuality;
  for(int i=0;i<22;i++){
    if(float(i)>=n)break;
    float f=(float(i)+.5)/n;
    float d=f*(.36+.14*min(1.,r));
    vec2 q=dir*d;
    float spread=.015+.234*d;
    float a=mass(q);
    float b=.5*(mass(q+spread*crossAxis)+mass(q-spread*crossAxis));
    float w=exp(-5.8*d);
    direct+=w*a;
    flank+=w*b;
    sum+=w;
    halo+=w*mass(p*(1.-f));
  }
  direct/=sum; flank/=sum; halo/=sum;
  float slit=max(0.,flank-direct*.93);
  float reveal=(1.-direct)*smoothstep(.004,.36,flank+halo*.17);
  float edge=1.-smoothstep(.24,.97,r);
  float rays=(slit*1.72+reveal*.43)*exp(-r*1.94);
  float glow=exp(-r*9.75)*smoothstep(.01,.44,flank+direct+halo)*(1.-direct*.67);
  float cover=mass(p);
  gl_FragColor=vec4(edge*rays*(1.-.77*cover),edge*glow,(1.-cover)*halo*exp(-r*4.)*edge,1.);
}`,$c=`
varying vec3 vSky;
uniform sampler2D uBeams;
uniform mat3 uBasis;
uniform float uPower,uDusk,uMirror;
void main(){
  vec3 dir=normalize(vSky);
  vec3 sun=uBasis*dir;
  if(sun.z>-.52 || dir.y<-.019)discard;
  vec2 p=sun.xy/(-sun.z);
  if(dot(p,p)>.95)discard;
  vec3 light=texture2D(uBeams,.5+.5*p).rgb;
  vec3 ivory=mix(vec3(1.,.959,.814),vec3(1.,.536,.218),uDusk);
  float strength=(light.r*.51+light.g*.53+light.b*.062)*uPower;
  strength*=smoothstep(-.019,.074,dir.y)*(1.-.37*uMirror);
  gl_FragColor=vec4(ivory*strength,1.);
}`;class Xc{constructor(t){y(this,"camera",new Hs(90,1,1,620));y(this,"silhouette",new ra);y(this,"proxies",[]);y(this,"mask",new Ee(144,144,{depthBuffer:!1}));y(this,"rays",new Ee(144,144,{depthBuffer:!1}));y(this,"power",{value:0});y(this,"basis",{value:new oa});y(this,"direction",new R);y(this,"focus",new R);y(this,"shade");y(this,"quad");y(this,"shell");this.palette=t;const e=t.u;this.silhouette.background=new re(0),this.shade=new Y({name:"Sea/CloudTransmission",depthTest:!1,depthWrite:!1,uniforms:{uCloud:{value:this.mask.texture},uQuality:e.uPaintDetail},vertexShader:"varying vec2 vUv;void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Gc}),this.quad=new Ws(this.shade),this.shell=new $(new Ms(107,36,22),new Y({name:"Sea/Crepuscular",transparent:!0,depthWrite:!1,side:ui,blending:Je,uniforms:{uPower:this.power,uBeams:{value:this.rays.texture},uBasis:this.basis,uDusk:e.uDusk,uMirror:e.uMirror},vertexShader:"varying vec3 vSky;void main(){vSky=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}",fragmentShader:$c})),this.shell.name="云隙光 · 向阳散射",this.shell.visible=this.shell.frustumCulled=!1,this.shell.renderOrder=-8}draw(t,e,s,i){const o=this.palette.u,n=o.uSun.value;this.shell.visible=!1;const r=e.getWorldDirection(this.direction).dot(n),l=k(.19,.88,r)*k(-.043,.093,n.y)*(1-k(.58,.86,n.y))*(1-o.uDeck.value)*(1-o.uOil.value.x)*(1-o.uHarbor.value.x)*(.41+.59*o.uDay.value);if(l<.004||!s.visible)return;const h=this.camera;h.position.copy(e.position),h.lookAt(this.focus.copy(h.position).add(n)),h.updateMatrixWorld(),this.basis.value.setFromMatrix4(h.matrixWorldInverse);let c=0;s.updateMatrixWorld(),s.traverseVisible(f=>{if(!(f instanceof $)||f.material!==this.palette.materials.cloud)return;const m=f.userData.skySlot,p=o.uCloudFade.value[m];if(!(p>.008))return;let v=this.proxies[c++];if(!v){const g=new Ut({depthTest:!1,depthWrite:!1,transparent:!0,blending:Dr,blendEquation:Er,blendSrc:Yo,blendDst:Yo});v=new $(f.geometry,g),v.matrixAutoUpdate=!1,this.silhouette.add(v),this.proxies.push(v)}v.geometry=f.geometry,v.material.color.setScalar(p*(m>=14?.49:1)),v.matrix.copy(f.matrixWorld),v.matrixWorldNeedsUpdate=!0,v.visible=!0});for(let f=c;f<this.proxies.length;f++)this.proxies[f].visible=!1;if(!c)return;const u=[112,184,264,392][i];this.mask.width!==u&&(this.mask.setSize(u,u),this.rays.setSize(u,u));const d=t.getRenderTarget();try{t.setRenderTarget(this.mask),t.render(this.silhouette,h),t.setRenderTarget(this.rays),this.quad.render(t)}finally{t.setRenderTarget(d)}this.power.value=l,this.shell.visible=!0}dispose(){this.mask.dispose(),this.rays.dispose(),this.quad.dispose(),this.shade.dispose(),this.shell.material.dispose(),this.shell.geometry.dispose(),this.shell.removeFromParent();for(const t of this.proxies)t.material.dispose();this.proxies.length=0}}const Zc=`
varying vec3 vDirection;
void main() {
  vDirection = position;
  vec4 clip = projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position = clip.xyww;
}
`,Yc=`
${ce}
${Ca}
varying vec3 vDirection;
float starLayer(vec2 coord, float grid) {
  vec2 p = coord*grid;
  vec2 cell = floor(p);
  float seed = hash21(cell);
  vec2 center = vec2(hash21(cell+2.3), hash21(cell-4.1))*.76+.12;
  float d = length(fract(p)-center);
  float radius = .018 + .064*pow(seed,9.);
  float spark = (1.-smoothstep(radius*.28,radius+min(.082,fwidth(d)*.44),d));
  return step(.868,seed) * spark * (.72+.28*sin(uTime*(.55+seed)+seed*162.));
}
vec3 spectrum(float t) {
  vec3 c = mix(vec3(.5,.28,.93),vec3(.19,.56,1.),smoothstep(.08,.28,t));
  c = mix(c,vec3(.17,.94,.71),smoothstep(.26,.48,t));
  c = mix(c,vec3(1.,.937,.34),smoothstep(.42,.69,t));
  return mix(c,vec3(1.,.32,.28),smoothstep(.65,.92,t));
}
void main() {
  vec3 dir = normalize(vDirection);
  float y = max(dir.y,0.);
  float sunDot = dot(dir,uSun);
  float sunDist = length(dir-uSun);
  float haze = exp(-y*10.);
  float cover = gloom();
  vec3 horizon = hazeColor();
  vec3 daySky = mix(vec3(.078,.64,.975),vec3(.038,.132,.702),pow(sat(y*2.22),.776));
  daySky = mix(daySky, vec3(.032,.094,.421),smoothstep(.42,1.,y));
  vec3 nightSky = mix(vec3(.044,.131,.338),vec3(.013,.023,.132),sat(sqrt(y*1.75)));
  vec3 sky = mix(nightSky,daySky,uDay);
  sky = mix(sky, mix(vec3(.072,.06,.293),vec3(.744,.253,.48),exp(-y*6.)),uDusk*.80);
  sky = mix(sky,horizon,haze*.93);
  vec2 high = dir.xz / max(.034,y+.018) - uFlow*.00174;
  float cirrus = noise2(high*vec2(.75,2.82))*.55
               + noise2(high*vec2(1.74,5.96)-uFlow*.00033)*.3
               + noise2(high*vec2(2.135,10.51)-uFlow*.00068)*.15;
  float fringe = .43*smoothstep(.666,.685,cirrus)+.57*smoothstep(.771,.787,cirrus);
  float veil = fringe*smoothstep(.042,.16,y);
  vec3 tuft = mix(vec3(.88,.966,1.),vec3(1.,.492,.318),uDusk);
  sky = mix(sky,tuft,veil*min(1.,uCover*3.)*(.021+.217*uDay+.43*uEmber));
  vec2 stars = vec2(atan(dir.x,dir.z),asin(clamp(dir.y,-1.,1.)));
  float st = starLayer(stars,76.)+.58*starLayer(stars+6.5,143.);
  sky += vec3(.86,.94,1.)*st*(1.-uDay)*smoothstep(.025,.22,y);
  if(uPassage.z>.001 && uDay<.92 && y>.015){
    // 从天球采样，镜面中自然得到相同的极光褶带。
    float az=atan(dir.z,-dir.x);
    float green=0.,violet=0.;
    for(int i=0;i<3;i++){
      float k=float(i);
      float a=az*4.1+.16*uTime+1.74*k;
      float veilY=.136+.076*k+.051*sin(a)+.028*sin(2.67*a+.41*k);
      float h=y-veilY;
      float fold=noise2(vec2(az*73.+.24*uTime+1.11*sin(a),k*9.18+3.1*h));
      float light=smoothstep(-.008,.023,h)*exp(-max(h,0.)*9.2)*(.33+.67*fold);
      green+=light*(.67+.33*sin(a*1.14));
      violet+=light*smoothstep(.019,.15,h)*1.8;
    }
    sky+=(green*vec3(.064,.658,.394)+violet*vec3(.423,.056,.61))
      *uPassage.z*(1.-smoothstep(.0,.66,uDay))*(1.-.47*cover);
  }
  float sun = pow(max(0.,sunDot),42.)*.27 + .75*pow(max(0.,sunDot),480.);
  sky += vec3(1.,.81,.56)*sun;
  sky = mix(sky,vec3(1.,.988,.842),1.-smoothstep(.021,.023,sunDist));
  vec3 moonDir = -uSun;
  float moonDist = length(dir-moonDir);
  sky += vec3(.27,.52,.95)*exp(-moonDist*17.)*.67*(1.-uDay);
  vec3 moon = vec3(.954,.985,1.) - .083*noise2(dir.xy*130.);
  sky = mix(sky,moon,(1.-smoothstep(.025,.0267,moonDist))*(1.-uDay));
  vec3 storm = mix(vec3(.05,.073,.148),vec3(.34,.476,.65),uDay);
  storm = mix(storm,horizon,haze*.93+.05);
  sky = mix(sky,storm,cover*.92);
  // 在单位天球上取等角距圆弧，镜头转动和倒影使用同一条弧。
  vec3 axis = normalize(vec3(-1.,-.058,.18));
  float arc = length(dir-axis);
  float t = (arc-.287)/.033;
  float bow = smoothstep(0.,.15,t)*(1.-smoothstep(.84,1.,t))*smoothstep(.01,.095,y);
  sky = mix(sky,spectrum(t),bow*uBow*.45);
  float echo = 1.-smoothstep(.002,.015,abs(arc-.351));
  sky = mix(sky,spectrum(1.-(arc-.336)/.03),echo*uBow*.1);
  // 云底之外的极远处与云层一起隐入海雾。
  sky=mix(sky,horizon,smoothstep(.01,.98,uDeck)*.94);
  float halo=distance(dir,normalize(uCloudFlash.xyz+vec3(.00001)));
  sky+=vec3(.91,1.,1.09)*uCloudFlash.w*exp(-halo*halo*16.);
  sky*=exposure();
  vec2 wash = vec2(atan(dir.x,dir.z)*12.,dir.y*47.);
  sky += (.009*(noise2(wash)-.5)+.004*(hash21(gl_FragCoord.xy)-.5))*(.42+.58*uDay);
  // 不透明天球只写 RGB，零覆盖率标记专供云层外轮廓识别。
  if(uHarbor.x>.001)sky=mix(sky,harborAir(dir),uHarbor.x);
  if(uOil.x>.001){
    vec3 painted=nightPaint(dir);
    float ripple=noise2(vaultUV(dir)*vec2(7.,39.))*.16;
    sky=mix(sky,painted,smoothstep(ripple,.79+ripple,uOil.x));
  }
  gl_FragColor = vec4(sky,step(uInkWeight,.001));
}
`;function Kc(a){const t=new Ms(1,48,24),e=new Y({uniforms:a,vertexShader:Zc,fragmentShader:Yc,side:ui,depthWrite:!1,depthTest:!1}),s=new $(t,e);return s.frustumCulled=!1,s.renderOrder=-1e3,s.name="天球",s}class Jc{constructor(t,e){y(this,"oil",{value:new Nt});y(this,"timer",{value:-1});y(this,"weight",{value:1});y(this,"variants",new Map);y(this,"ink");y(this,"classic",!0);this.palette=e;const s=e.materials;for(const i of[s.paint,s.cabin,s.glass,s.ink]){const o=i===s.paint,n=new Y({name:o?"Sea/Coach":i.name+"/Coach",vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,uniforms:{...e.u,uOil:this.oil,uPaintOrigin:{value:Us},uPaintAge:this.timer,uCoatWeight:this.weight},defines:o?{...i.defines,PLAYER_COAT:1}:{...i.defines},side:i.side,transparent:i.transparent,depthWrite:i.depthWrite});this.variants.set(i,n)}this.ink=this.variants.get(s.ink),t.traverse(i=>{i instanceof $&&(i.material=this.variants.get(i.material)??i.material)})}update(t,e){this.ink.visible=this.palette.materials.ink.visible;const s=!!e?.inPainting;this.classic=!s&&(t.selected==="classic"||!!e),this.classic?this.oil.value.copy(this.palette.u.uOil.value):this.oil.value.set(0,0,0,0),this.timer.value=s?e.age:this.classic?-1:Se,this.weight.value=s&&t.unlocked&&t.selected==="classic"?1-k(Se-3,Se,e.age):1}dispose(){for(const t of this.variants.values())t.dispose();this.variants.clear()}}function Xs(a=5,t=4){const e=new Ao,s=[],i=[];for(let o=0;o<=a;o++)for(let n=0;n<=t;n++){const r=o/a*2-1,l=n/t*2-1,h=Math.max(0,(1-r*r)*(1-l*l));if(s.push(r,l,Math.sqrt(h)),o===a||n===t)continue;const c=o*(t+1)+n,u=c+t+1;i.push(c,u,u+1,u+1,c+1,c)}return e.setAttribute("position",new ae(s,3)),e.setIndex(i),e}function Rt(a,t,e,s=4){a.setAttribute(t,new ze(new Float32Array(e),s))}const _i=`
varying vec4 vBristle;
varying vec3 vPigment;
void main(){
  float u=vBristle.x,v=vBristle.y,h=vBristle.z,seed=vBristle.w;
  float t=v*13.+sin(u*4.+seed*16.)*.41+.7*u;
  float detail=1.-smoothstep(1.15,4.8,fwidth(t));
  float bristle=(sin(t)+.52*cos(t*2.3+seed*6.))*detail;
  float cracks=smoothstep(.69,.98,abs(u))*(.3+bristle*.35);
  if(cracks>.622)discard;
  #ifdef VAULT_DAB
    if(occludedByStar(vDome,seed,bristle))discard;
    float light=.907+h*.134-.116*v+.074*bristle-.037*u;
  #else
    float light=.82+h*.245-.236*v+.079*bristle-.046*u;
  #endif
  float lustre=smoothstep(.49,.91,h-.29*v+.11*bristle);
  vec3 pigment=vPigment*light+vec3(.061,.068,.064)*lustre;
  gl_FragColor=vec4(pigment,1.);
}`,xn=`
varying vec2 vCanvas;
varying vec3 vRidge;
void main(){
  vec3 p=position;
  #ifdef DAB
    vec2 t=aAxis.xy;
    p=vec3(aAxis.zw+t*position.x+vec2(-t.y,t.x)*position.y*aTip.x, .019+aTip.y*position.z);
    vRidge=vec3(position.xy,aTip.z);
  #else
    vRidge=vec3(0.);
  #endif
  vCanvas=vec2(.5+p.x/${je},.5-p.y/${Ve});
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,yn=`
${ce}
${$s}
${Ca}
uniform float uLift;
varying vec2 vCanvas;
varying vec3 vRidge;
float insideBox(vec2 p,vec2 d){
  vec2 q=abs(p)-d;
  return 1.-smoothstep(-.001,.0013,max(q.x,q.y));
}
vec3 littleTown(vec2 p,vec3 sky,vec2 paint){
  vec3 ochre=vec3(1.,.801,.26);
  float hill=.46-.041*cos(19.*p.x)+.015*sin(67.*p.x)+.013*paint.x;
  vec3 c=mix(sky,vec3(.128,.26,.478)+.144*paint.x,smoothstep(hill-.004,hill+.003,p.y));
  c=mix(c,vec3(.037,.114,.285)+.123*paint.x,smoothstep(.475,.486,p.y+.041*sin(17.*p.x)));
  float lane=p.x*19.;
  float seed=hash21(vec2(floor(lane),9.6));
  vec2 house=vec2(fract(lane)-.5,p.y-(.522+.018*seed));
  float roof=.062*abs(house.x)-.072+.018*seed;
  if(house.y>roof && abs(house.x)<.47){
    c=house.y<-.043+.018*seed?vec3(.096,.147,.239):vec3(.168,.279,.442)+.124*seed;
    c=mix(c,ochre,insideBox(vec2(abs(house.x)-.22,house.y+.009),vec2(.092,.014)));
  }
  vec2 church=p-vec2(.717,.482);
  if(abs(church.x)<.018 && church.y>-.068)c=vec3(.17,.215,.302);
  if(abs(church.x)<max(0.,.187*(church.y+.198)) && church.y<-.061)c=vec3(.024,.062,.169);
  if(length(church*vec2(1.56,1.))<.0126)c=ochre;
  for(int i=0;i<3;i++){
    float h=float(i);
    float t=(p.y-.591)/(.25+.045*h)+1.;
    float w=.015*(1.1+h*.348)*sin(clamp(t,0.,1.)*2.3);
    float d=abs(p.x-.188-h*.037-.006*sin(15.*t+h));
    if(t>.0 && d<w)c=vec3(.019,.066,.121)+vec3(.07,.16,.13)*paint.y;
  }
  return c;
}
vec3 littleTrain(vec2 p,vec3 c){
  vec2 q=vec2(p.x,p.y-.629+.035*p.x);
  if(q.x>.616 || abs(q.y)>.054)return c;
  float coach=mod(q.x+.069,.229);
  vec3 porcelain=vec3(.847,.915,.949);
  vec3 navy=vec3(.024,.079,.187);
  vec3 ink=navy;
  if(coach<.22 && abs(q.y)<.046)ink=porcelain;
  if(q.y<-.035 || q.y>.034)ink=mix(ink,navy,.55);
  if(coach<.219 && abs(q.y-.012)<.008)ink=vec3(.934,.107,.084);
  float pane=insideBox(vec2(fract(coach*36.)-.5,q.y+.016),vec2(.38,.013));
  if(coach>.009 && coach<.214)ink=mix(ink,vec3(1.,.731,.214),pane);
  if(q.x>.598)ink=mix(ink,navy,.71);
  if(q.x>.604 && abs(q.y-.016)<.008)ink=vec3(1.);
  return ink;
}
void main(){
  vec2 p=vCanvas;
  vec2 bristles=loadedBrush(p*vec2(39.,147.));
  p+=vec2(.0021,.0034)*bristles.x;
  bool mirrored=p.y>.549;
  vec2 q=mirrored?vec2(p.x+.006*sin(p.y*204.)+.006*bristles.x,1.098-p.y):p;
  vec3 c=littleTown(q,nightPaint(vaultRay(q)),bristles);
  if(mirrored)c=mix(c*vec3(.68,.78,.878),vec3(.073,.21,.417),.18+.084*sin(98.*p.y));
  vec2 train=p.y<.675?p:vec2(p.x+.014*bristles.x,1.346-p.y);
  vec3 red=littleTrain(train,c);
  c=mix(c,red,p.y<.675?1.:.53);
  c+=vec3(.081,.153,.207)*bristles.x;
  vec2 dab=(p-vec2(.592,.157))*vec2(1.562,1.);
  float glow=1.-smoothstep(.0,.075,length(dab));
  c=mix(c,vec3(1.,.852,.248),glow*(.942-uLift*.92));
  c+=vec3(.427,.297,.013)*glow*glow*(1.-uLift);
  // 右下角保留画布的纺线和铅笔底稿。几条没有收完的笔痕越过底色边缘。
  float paper=noise2(vCanvas*vec2(643.,397.))-.5;
  float edge=.972-.40*smoothstep(.463,1.21,p.x)+.089*bristles.x+.024*sin(p.y*170.);
  float oil=1.-smoothstep(edge-.023,edge+.009,p.y);
  float sketch=1.-smoothstep(.0,.0026,abs(p.y-.827+.047*sin(p.x*21.)));
  vec3 flax=vec3(.879,.803,.633)+.088*paper-.227*sketch;
  c=mix(flax,c,oil);
  #ifdef DAB
    if(oil<.31)discard;
    c+=vec3(.151,.177,.19)*(.26+vRidge.y*.5+.25*sin(vRidge.y*17.+vRidge.z*14.));
  #endif
  gl_FragColor=vec4(c+.026*paper,1.);
}`;function Qc(a){const t=new W;t.name="尚未画完的星月夜";const e={value:0},s={...a.u,uLift:e,uStarTime:{value:17.6},uChart:{value:new ot(1.49,1.49*Ve/je)}},i=new Y({uniforms:s,vertexShader:xn,fragmentShader:yn,name:"Sea/Underpainting"}),o=new Fe(je,Ve,.037);t.add(new $(o,i));const n=Xs(4,3),r=[],l=[],h=K(1512217);function c(f,m,p,v,g){const x=(f-.5)*je,b=(.5-m)*Ve;Math.abs(x)+Math.hypot(p,v)>je/2||Math.abs(b)+Math.hypot(p,v)>Ve/2||Math.hypot(x-ao.x,b-ao.y)<.048||(r.push(p,v,x,b),l.push(g,.002+.0031*h(),h(),0))}for(let f=0;f<2450;f++){const m=h(),p=h(),v=.012+.039*h();let g=.14*Math.sin(m*22+p*7)+.077*Math.sin(p*58);p<.391&&Math.hypot((m-.378)*1.56,p-.243)<.242&&(g=Math.atan2(.243-p,(m-.378)*1.56)+1.33),c(m,p,Math.cos(g)*v,Math.sin(g)*v,.118+.182*h())}ge.forEach(({x:f,y:m,z:p},v)=>{for(let g=0;g<(v?35:201);g++){const x=j*h(),b=p*(.49+h()*1.34),w=b*(.12+.27*h());c(f+Math.cos(x)*b/1.49,m-Math.sin(x)*b/.953,-w*Math.sin(x),w*Math.cos(x),.31)}}),Rt(n,"aAxis",r),Rt(n,"aTip",l),n.instanceCount=r.length/4;const u=new Y({uniforms:s,vertexShader:`attribute vec4 aAxis,aTip;
`+xn,fragmentShader:yn,name:"Sea/EaselRelief",defines:{DAB:1},side:It}),d=new $(n,u);return d.frustumCulled=!1,t.add(d),{group:t,release:e,dispose(){u.dispose(),i.dispose()}}}const ne=10705968,ie=13534531,Uo=15052391,ws=6766897,Es=15711318,Ya=3163221,Xe=16313540,fo=2255494,ds=[1256293,2444451,2654131,6930122,14925110,16769902,13054758,16774349],is=-10,po=63.6,Ka=.89;function th(a){const t=new B,e=new B,s=K(8391),i=po-is,o=(is+po)/2,n=[];for(let u=0;u<=12;u++){const d=is+.48+(i-.96)*u/12;n.push(d);for(const f of[-2.216,-5.014,-7.16])t.rod([f,-9,d],[f,.39,d],.172,ws,9),t.rod([f,.063,d],[f,.223,d],.19,Ya,9,L.Metal),t.rod([f,-.27,d],[f,.41,d+.68],.106,ne,7);t.box([-4.734,.415,d],[5.91,.217,.34],ne)}for(const u of[-1.875,-3.78,-5.82,-7.446])t.box([u,.598,o],[.24,.194,i],ws);const r=208,l=i/r,h=[11830877,12554338,13739382,12224859,13014887,13146479];for(let u=0;u<r;u++){const d=is+l*(u+.5);if(e.box([-4.641,.788,d],[5.912,.204,l-.007],h[Math.floor(s()*h.length)],0,F,L.Platform),!(d>10)){for(const f of[-2.48,-5.784,-7.361])e.rod([f,.886,d],[f,.894,d],.018,7036237,7);for(let f=0;f<4;f++){const m=-2.93-s()*3.959;e.box([m,.891,d+s()*.25-.129],[.12+s()*.721,.002,.006+s()*.007],9856067)}}}e.box([-1.814,.899,o],[.246,.029,i],Xe),e.box([-2.219,.897,o],[.094,.022,i],16759101);for(let u=0;u<=23;u++){const d=is+u*i/23;if(!(d>-7.5&&d<1)&&(t.box([-7.46,1.41,d],[.127,1.221,.127],10446916,.012),t.box([-7.46,2.003,d],[.154,.091,.154],Xe,.013),!(u!==0&&d>1&&d<4)&&!(u===23||d<-7.5&&d+i/23>-7.5)))for(const f of[1.32,1.85])t.tube([[-7.46,f,d],[-7.42,f-.17,d+i/46],[-7.46,f,d+i/23]],.022,15060116,10,6)}const c=new W;return c.add(t.build(a,{name:"无名站 · 随潮木栈桥",outline:!1}),e.build(a,{name:"无名站 · 蜂蜜色旧木板",outline:!1})),{group:c,supports:n}}function eh(a){const t=new B,e=K(9489),s=je/2,i=Ve/2;for(const l of[-1,1])t.box([l*.389,1.124,-.101],[.089,2.27,.105],ie,.013,[0,0,l*.226],L.Timber),t.box([l*.635,.054,-.102],[.117,.095,.147],ws,.013),t.rod([l*.49,.697,-.074],[l*.49,.697,.046],.036,Es,13,L.Metal);t.box([0,1.265,-.118],[.116,2.518,.119],ne,.014,F,L.Timber),t.rod([0,.035,-.986],[0,2.078,-.157],.061,ne,6),t.box([0,.604,-.125],[1.094,.088,.101],Uo,.009),t.plate([0,2.274,-.056],[.38,.121,.186],.023,ie),t.rod([0,2.283,.03],[0,2.283,.109],.043,Es,12,L.Chrome),t.box([0,.795,.018],[2.29,.083,.368],ie,.018,F,L.Timber),t.box([0,.844,.187],[2.309,.107,.047],ne,.009);for(let l=0;l<28;l++){const h=(e()-.5)*2.138,c=ds[Math.floor(e()*ds.length)];t.oval([h,.841,.082+.06*e()],[.009+.045*e(),.009,.011+.009*e()],c,7),l%4===0&&t.oval([h,.861,.211],[.013,.041,.003],c,7)}for(const l of[0,1]){const h=l?.4:-.87,c=.881+.009*l,u=.121+.023*l;t.rod([h,c,u],[h+.41,c,u],.011,l?fo:ne,9,L.Paint,.006),t.rod([h-.065,c,u],[h,c,u],.014,Es,9,L.Metal),t.rod([h-.147,c,u],[h-.065,c,u],.004,ds[4+l],9,L.Paint,.014)}const o=new B;o.box([0,0,-.048],[2*s+.028,2*i+.028,.058],ws,.015);for(const l of[-1,1])o.box([l*(s+.009),0,-.009],[.021,2*i+.02,.058],Xe,.006),o.box([0,l*(i+.009),-.009],[2*s,.017,.058],Xe),o.box([l*(s-.044),0,-.088],[.059,2*i,.044],ie);const n=new W;n.name="画家的来信 · 旅行画架",n.add(t.build(a,{name:"山毛榉画架",outline:!1}));const r=Qc(a);return r.group.add(o.build(a,{name:"绷框与亚麻包边",outline:!1})),r.group.rotation.x=Do.x,r.group.position.y=fe.y-Ka,n.add(r.group),{group:n,picture:r}}function sh(a){const t=new B;for(const o of[-1,1])t.box([o*.241,.379,0],[.058,.087,.568],ws,.009,[0,0,o*.028],L.Timber),t.box([o*.241,.428,0],[.094,.119,.663],ie,.01),t.rod([o*.241,.026,-.247],[o*.241,1.068,-.349],.044,ne,7),t.rod([o*.252,.026,.263],[o*.238,.489,.228],.039,ne,7),t.rod([o*.241,.21,-.26],[o*.241,.21,.26],.026,ie,8);for(let o=0;o<6;o++)t.box([0,.49,-.224+.092*o],[.637,.049,.084],Uo,.01),o<4&&t.rod([-.15+.1*o,.527,-.294],[-.15+.1*o,.929,-.332],.018,ie,8);t.box([0,.961,-.339],[.651,.158,.059],ie,.023,[-.12,0,0]),t.rod([-.22,.198,.26],[.22,.198,.26],.027,ie,8);const e=t.build(a,{name:"海风中的空木椅",outline:!1}),s=new B;s.lathe(F,[[0,.022],[.254,.014],[.336,.001],[.36,.013],[.357,.033],[.221,.052],[.191,.063],[.18,.176],[.163,.211],[.152,.225],[.131,.232],[.066,.215],[0,.209]],16040555,F,L.Paint,42);for(let o=0;o<12;o++)s.ring([0,.028+o*.0038,0],.353-o*.014,.0037,14326079,[Math.PI/2,0,0],L.Paint,38);s.rod([0,.065,0],[0,.123,0],.197,10563878,38,L.Paint,.192);for(const o of[-1,1])s.oval([.096*o,.094,.174],[.083,.036,.022],11614249,9,[0,o*.346,o*.34]);s.box([0,.097,.202],[.038,.06,.04],13977138,.01);const i=s.build(a,{name:"草帽与朱红绸带",outline:!1});return i.position.set(.028,.532,.061),i.rotation.y=.397,e.add(i),e}function ih(a){const t=new B;for(const e of[-1,1]){for(const s of[-1,1])t.rod([e*.448,.024,s*.265],[e*.421,.781,-s*.218],.03,ne,8);t.box([0,.772,e*.256],[1.008,.143,.037],ne,.009),t.box([e*.496,.772,0],[.032,.143,.525],ne,.008),t.box([e*.327,.782,.274],[.039,.079,.019],Es,.003,F,L.Metal)}t.box([0,.74,0],[1.013,.065,.53],ie,.008),t.box([0,.991,-.333],[1.01,.492,.048],ws,.014,[-.316,0,0]),t.box([0,1,-.309],[.922,.398,.021],Uo,.005,[-.316,0,0]);for(let e=0;e<5;e++){const s=-.421+.081*e;t.rod([s,.818,-.147],[s,.818,.086],.038,Xe,12,L.Paint,.024),t.rod([s,.818,-.082],[s,.818,.011],.0385,ds[e],12,L.Paint,.034),t.rod([s,.818,.086],[s,.818,.126],.021,Ya,12)}t.lathe([.312,.781,-.115],[[0,0],[.079,.009],[.085,.218],[.086,.237],[.077,.242],[.071,.236],[.069,.021],[0,.018]],Xe),t.ring([.312,1.004,-.115],.084,.01,fo,[Math.PI*.5,0,0]);for(let e=0;e<7;e++){const s=j*e/7,i=[.31+.142*Math.cos(s),1.167+.142*Math.abs(Math.sin(e*1.94)),-.127+.082*Math.sin(s)];t.rod([.312,.884,-.115],i,.009,e%2?fo:ie,7,L.Paint,.013),t.rod(i,[i[0],i[1]+.061,i[2]],.016,Es,7,L.Metal),t.rod([i[0],i[1]+.061,i[2]],[i[0],i[1]+.127,i[2]],.014,ds[e],8,L.Paint,.004)}t.oval([.129,.837,.127],[.325,.024,.192],15387032,22);for(let e=0;e<8;e++){const s=j*(e+.5)/8;t.oval([.129+.237*Math.cos(s),.861,.127+.121*Math.sin(s)],[.043,.019,.032],ds[e],10)}return t.plate([-.073,1.051,-.296],[.429,.233,.017],.012,Xe,[-.316,0,.065]),t.extrude([[-.275,.115],[.129,.139],[-.072,.015]],.006,[0,1,-.279],14928269,0,[-.316,0,0]),t.rod([-.072,1.031,-.274],[-.072,1.031,-.259],.037,12203559,14),t.build(a,{name:"打开的颜料箱与一封信",outline:!1})}function oh(a){const{group:t,supports:e}=th(a);let s;t.name="无名站 · 画家的来信";const{group:i,picture:o}=eh(a),n=sh(a);n.position.set(-1.497,0,.068),n.rotation.y=.438;const r=ih(a);return r.position.set(1.647,0,.07),r.rotation.y=-.465,i.add(n,r),i.position.set(fe.x,Ka,fe.z),i.rotation.y=Do.y,t.add(i),{group:t,update(l,h){s??(s=l.shoreZ);const c=k(0,Math.min(21,Math.max(6,-s-4)),l.shoreZ-s),u=k(72,105,l.shoreZ);if(t.position.set(0,-5.7*(1-c+u),l.shoreZ),t.visible=u<1,o.release.value=k(0,.7,l.flight),!!t.visible)for(const d of e){const f=d+l.shoreZ;if(Math.abs(f)<39)for(const m of[-2.216,-7.16])h.ring(m,f,.219,.65)}},dispose(){o.dispose()}}}function nh(){const i=new nt(new Float32Array(3807),3);i.setUsage(vt);const o=[],n=[];for(let x=0;x<3;x++)for(let b=0;b<=46;b++)for(let w=0;w<=8;w++){if(n.push(b/46,w/8,x),b===46||w===8)continue;const M=(47*x+b)*9+w;o.push(M,M+1,M+9,M+9,M+1,M+9+1)}const r=new Qt;r.setIndex(o),r.setAttribute("position",i),r.setAttribute("strand",new ae(n,3));const l={value:0},h=new Y({name:"Sea/GoldFilament",transparent:!0,depthWrite:!1,uniforms:{uPower:l},vertexShader:`
      attribute vec3 strand;
      varying vec3 vStroke;
      void main(){
        vStroke=strand;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 vStroke;
      uniform float uPower;
      void main(){
        float t=vStroke.x, a=vStroke.y*6.2831853;
        float thread=step(.5,vStroke.z);
        float wave=sin(19.*t+2.*a+sin(13.*t));
        float bristle=.54+.26*wave+.19*sin(8.*a+7.*t);
        vec3 hue=mix(vec3(1.,.61,.055),vec3(1.,.999,.815),bristle*(1.-.64*thread));
        float fade=1.-smoothstep(.31,1.,t);
        float alpha=uPower*fade*(1.-.2*thread)*(.911+.088*wave);
        gl_FragColor=vec4(hue,alpha);
      }`}),c=new $(r,h);c.name="画笔 · 三缕流金",c.renderOrder=6,c.visible=c.frustumCulled=!1;const u=new R,d=new R,f=new R,m=new R,p=new R,v=new R(0,1,0),g=Array.from({length:9},(x,b)=>[Math.cos(j*b/8),Math.sin(j*b/8)]);return{mesh:c,update(x,b){const w=1-k(bt-.28,bt+.83,x);if(l.value=k(0,.92,x)*w,c.visible=l.value>1e-4,!c.visible)return;const M=Math.min(bt,x),S=Math.min(M,1.16)*w;for(let A=0;A<=46;A++){const z=A/46,T=M-S*z;us(T,u),us(T-.009,d),f.subVectors(u,d),f.lengthSq()<1e-12&&(us(T+.009,d),f.subVectors(d,u)),f.normalize(),A||m.crossVectors(v,f).normalize(),p.crossVectors(f,m).normalize(),m.crossVectors(p,f).normalize(),u.addScaledVector(b,k(bt-1.11,bt,T));const P=l.value*(1-z**1.47);for(let _=0;_<3;_++){const E=3.1*_+5.36*T,I=(_?.017:.062)*P*(1+.135*Math.sin(16*T+_)),O=_?P*(.084+.187*z):0,D=O*Math.cos(E),U=O*Math.sin(E);let N=(_*47+A)*9;for(const[q,H]of g){const V=D+q*I,J=U+H*I;i.setXYZ(N++,u.x+V*m.x+J*p.x,u.y+V*m.y+J*p.y,u.z+V*m.z+J*p.z)}}}i.needsUpdate=!0},dispose(){h.dispose()}}}const ah=`
varying vec3 vNormal,vDir;
varying float vPhase;
void main(){
  vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  vNormal=normal;
  vDir=cameraPosition-p;
  vPhase=instanceMatrix[3].x*9.;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,rh=`
uniform float uTime;
varying vec3 vNormal,vDir;
varying float vPhase;
void main(){
  vec3 n=normalize(vNormal);
  float k=max(0.,dot(n,normalize(vDir)));
  float r=sqrt(max(0.,1.-k*k));
  float a=atan(n.y,n.z)+.137*uTime;
  float arc=sin(43.*r+sin(6.*a+.3*vPhase)+.32*sin(14.*a));
  float alpha=.12+.076*arc+.043*sin(18.*a+4.*r);
  alpha=alpha*(1.-smoothstep(.53,1.,r))+.62*(1.-smoothstep(.033,.291,r));
  gl_FragColor=vec4(mix(vec3(1.,.67,.084),vec3(1.,.965,.524),k*k*k),alpha);
}`;function Ss(a){const t=new Y({name:"Sea/LampRings",uniforms:{uTime:{value:0}},vertexShader:ah,fragmentShader:rh,transparent:!0,depthWrite:!1,blending:Je}),e=new it(new Ms(1,22,15),t,a);e.name="金色灯晕",e.instanceMatrix.setUsage(vt),e.frustumCulled=!1,e.renderOrder=9;const s=new Q;return{mesh:e,begin(i){e.count=0,t.uniforms.uTime.value=i},add(i,o,n,r){r<.004||e.setMatrixAt(e.count++,s.makeScale(r,r,r).setPosition(i,o,n))},end(){e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0},dispose(){t.dispose()}}}const wn=new R(-3.9,12.26,2.37),lh=`
uniform vec3 uStart,uEnd,uArch;
uniform float uPhase;
attribute vec4 aStroke,aColor;
varying vec4 vBristle;
varying vec3 vPigment;
vec3 arc(float t){
  return mix(uStart,uEnd,t)+uArch*4.*t*(1.-t);
}
void main(){
  float u=position.x,v=position.y;
  float span=uPhase-aStroke.x;
  float seed=aColor.w;
  float ink=smoothstep(-.009,.014,span)*(1.-smoothstep(.024,.248+.156*seed,span));
  float trail=clamp(span/.388,0.,1.);
  float t=clamp(aStroke.x+u*aStroke.y*(.51+.49*ink),0.,min(1.,uPhase));
  float w=ink*pow(max(.001,1.-u*u),.33);
  vec3 p=arc(t);
  vec3 side=normalize(cross(uEnd-uStart+uArch*4.*(1.-2.*t),vec3(1.,0.,0.)));
  float wander=.077*sin(t*48.+seed*5.)+.141*sin(19.*t+seed*17.);
  p+=side*(aStroke.z*(.13+1.43*trail)+w*v*aStroke.w+wander*(.19+trail*1.69));
  p.x+=position.z*.153+seed*.16;
  vBristle=vec4(u,v,position.z,seed);
  vPigment=aColor.rgb*vec3(.79+.31*ink,.83+.29*ink,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  if(ink<.01)gl_Position=vec4(2.,2.,2.,1.);
}`;function ch(a,t){const e=new W,s=K(t^62575001),i=[15.6,29.5,41.6,73.3,79.92].map((v,g)=>({at:v+s()*.75,x:[.213,.816,.656,.287,.483][g],endX:[.779,.622,.87,.716,.858][g],dist:19+s()*16,duration:1.72+s()*.92})).reverse(),o=Ss(18),n=new R,r=new R,l=new R,h=new R,c=Xs(8,3),u=[],d=[];for(let v=-5;v<=5;v++)for(let g=0;g<58;g++){const x=Math.abs(v)>2;if(x&&s()<.39)continue;const b=(g+s()*.76)/58;u.push(b,.0045+s()*(x?.019:.032),v*.188,(.041+.091*s())*(x?.65:1.15)),x&&s()<.48?d.push(.32+.28*s(),.67+.26*s(),.92,s()):d.push(1,.682+.312*s(),.087+.38*s()+(v===0?.32:0),s())}Rt(c,"aStroke",u),Rt(c,"aColor",d),c.instanceCount=u.length/4;const f=new Y({name:"Sea/Meteor",vertexShader:lh,fragmentShader:_i,side:It,uniforms:{uStart:{value:n},uEnd:{value:r},uPhase:{value:0},uArch:{value:wn}}}),m=new $(c,f);m.name="流星 · 鎏金轨迹",m.frustumCulled=!1;const p=new $(new le(1),new Ut({color:16773549}));return p.name="流星 · 星核",e.add(m,p,o.mesh),{root:e,update({age:v,travel:g,ocean:x}){o.begin(v),p.visible=m.visible=!1;const b=rt(g+Zt+se,Z);for(let M=-3;M<4;M++){const S=b+M*Z;for(const A of[-1,1]){const z=a.uOil.value.z*(1.48+.088*Math.sin(v+4.71*M));o.add(A*(Lt-1.017),3.642,S,z)}}const w=i.find(M=>v>=M.at&&v<=M.at+M.duration+4.786);if(w){const{x:M,endX:S,dist:A,at:z,duration:T}=w,P=(v-z)/T,_=v-(z+T);if(h.copy(Ta(a.uChart.value)),lo(a.uChart.value,M,.094,n),n.multiplyScalar(109).add(h),lo(a.uChart.value,S,.5,r),r.multiplyScalar((h.x+A)/-r.x).add(h),r.y=.033,f.uniforms.uPhase.value=P,m.visible=P<1.47,P<=1){l.lerpVectors(n,r,P);const E=P*(1-P)*4;l.addScaledVector(wn,E),p.position.copy(l),p.visible=!0,p.scale.setScalar(.519*k(0,.106,P)),o.add(l.x,l.y,l.z,p.scale.x*5.74)}else{const E=r.z+_*X,C=1-k(1.4,4.78,_);a.uFall.value.set(r.x,E,_,C),x.ring(r.x,E,.33+_*2.7,C),x.light(r.x,E,2.47,C),o.add(r.x,.23,E,2.1*(1-k(.02,1.121,_)))}}o.end()},dispose(){o.dispose(),f.dispose(),p.material.dispose()}}}function Wo(){const a=[],t=[],e=[];for(const i of[.62,-.62])a.push(i,0,0),t.push(1,1,.775);for(let i=0;i<8;i++){const o=j*i/8,n=i%2?.46:1;a.push(0,Math.cos(o)*n,Math.sin(o)*n),t.push(1,.66+.24*(i%2),.045+.126*(i%2));const r=i+2,l=2+(i+1)%8;e.push(0,r,l,1,l,r)}const s=new Qt;return s.setAttribute("position",new ae(a,3)),s.setAttribute("color",new ae(t,3)),s.setIndex(e),new $(s,new Ut({vertexColors:!0}))}class hh{constructor(t){y(this,"halo",Ss(1));y(this,"time",-1);y(this,"group",new W);y(this,"bead",Wo());y(this,"sparks",new it(new le(1),new Ut({color:16772486}),9));y(this,"transform",new Q);this.group.name="随车星",this.group.visible=!1,this.sparks.frustumCulled=!1,this.group.add(this.halo.mesh,this.bead,this.sparks),t.add(this.group)}update(t,e,s){if(e>82?this.time=e-82:s?this.time=8:this.time>=8&&e<0?this.time+=t:this.time=-1,this.group.visible=this.time>=0&&this.time<13.56,!this.group.visible)return;const i=this.time,o=at(i/4),n=k(9.47,13.56,i),r=k(0,.49,i)*(1-n);this.group.position.set(2.67+.31*Math.sin(i*1.6),3.46+.296*Math.cos(i*1.845)+n*4.2+(1-o)*5.5,-1.613-7.4*(1-o)+Math.sin(i*.963)-n*2.3);const l=r*(.338+.04*Math.cos(3.38*i));this.bead.scale.set(.82*l,1.37*l,.86*l),this.bead.rotation.set(.19*Math.sin(1.66*i),.21*Math.cos(i*1.41),-.08);for(let h=0;h<this.sparks.count;h++){const c=rt(i*.87+h*.309,1),u=r*(.023+.03*(h%2))*Math.sin(Math.PI*c),d=h*5.31+2.16*c;this.transform.makeScale(u,u*1.36,u).setPosition(.46*c*Math.sin(d),.46*c*Math.cos(d)-c*(.28+1.21*n),.19+1.21*c),this.sparks.setMatrixAt(h,this.transform)}this.sparks.instanceMatrix.needsUpdate=!0,this.halo.begin(i),this.halo.add(0,0,0,3.04*l),this.halo.end()}dispose(){this.halo.dispose(),this.halo.mesh.dispose(),this.halo.mesh.geometry.dispose(),this.sparks.dispose(),this.sparks.geometry.dispose(),this.sparks.material.dispose(),this.bead.geometry.dispose(),this.bead.material.dispose(),this.group.removeFromParent()}}function uh(){const a=new W,t=Wo();a.name="星星 · 归来的信使";const e=Ss(3),s=nh(),i=new $(new le(1,1),new Ut({color:16776152})),o=K(71356),n=Array.from({length:226},()=>({phase:j*o(),drift:.4+o(),size:.35+.65*o()})),r=new it(new le(1),new Ut({transparent:!0,depthWrite:!1}),n.length),l=new re;r.frustumCulled=!1,r.renderOrder=7,r.instanceMatrix.setUsage(vt);for(let M=0;M<n.length;M++){const S=n[M];r.setColorAt(M,l.setRGB(1,.53+.45*S.size,.056+.72*S.size*S.size))}a.add(t,i,e.mesh,r,s.mesh);const h=new R,c=new R,u=new R,d=new R,f=new R,m=new R,p=new R(0,1,0),v=new Ct,g=new Q,x=new re,b=new Ct().setFromAxisAngle(p,-Math.PI*.5),w=Array.from({length:19},(M,S)=>({r:(S+1)/19*j,t:o(),h:o()}));return{root:a,update(M,S,A,z){const T=M.flight,P=M.dwell,_=T>=0?1:k(5.23,8.82,P);if(a.visible=_>0&&T<bt+1.68,!a.visible)return;const E=T<0?P-10:T,C=k(bt-1.11,bt,T);m.copy(Us).applyMatrix4(S.matrix).sub(Us),s.update(T,m),h.copy(M.star).addScaledVector(m,C);const I=k(bt-.56,bt+.058,T),D=(.92+.08*Math.sin(E*4.14))*_*(1-I)*(.042+.278*k(0,1.49,T));if(t.position.copy(h),t.scale.set(D*.87,D*1.34,D),i.position.copy(h),i.scale.setScalar(D*.39),e.begin(E),e.add(h.x,h.y,h.z,D*3.45),e.add(h.x,h.y,h.z,D*1.21),C>0){const H=k(14.45,15,T)*(1-k(15,15.92,T));e.add(h.x,h.y,h.z,H*.956)}e.end(),A.light(h.x,h.z,Math.max(1,h.y),D*3);const U=[66,112,161,207][z];let N=0;for(let H=0;H<U;H++){const V=n[H],J=(H+.5)/U,ct=J*(H%3?1.02:1.53),dt=T-ct;if(dt<0||dt>bt)continue;us(dt,d),us(dt-.052,c),u.subVectors(d,c);const ht=V.phase+dt*2.63,gt=J*(H%3?.071:.426)*V.drift;d.x+=Math.cos(ht)*gt,d.y+=Math.sin(ht)*gt-.245*ct*ct,d.z+=Math.cos(ht*.7)*gt+.104*ct;const Et=(1-k(.44,1,J))*(1-k(14.92,16.54,T)),At=(.014+.027*V.size)*Et*k(0,.81,dt);if(At<.001)continue;const xt=Math.min(.22,.337*u.length())*Et;v.setFromUnitVectors(p,u.normalize()),f.set(At*.72,At+(H%3?xt:At),At*.72),r.setMatrixAt(N++,g.compose(d,v,f))}if(T>14.72)for(const H of w){const V=at((T-14.75-.104*H.t)/1.28),J=.086*H.h*Math.sin(V*Math.PI);J<.001||(d.copy(h),d.x+=Math.sin(V*Math.PI)*H.t*.621,d.y+=V*Math.sin(H.r)*1.29,d.z+=V*Math.cos(H.r)*1.68,r.setMatrixAt(N++,g.makeScale(.56*J,J,.56*J).setPosition(d)))}r.count=N,r.instanceMatrix.needsUpdate=!0;const q=k(0,1.12,T);t.material.color.copy(x.setRGB(1,.858+.142*q,.535+.465*q))},orient(M,S){if(!a.visible)return;const A=S.flight<0?S.dwell-10:S.flight;t.quaternion.copy(M.quaternion).multiply(b),t.rotateX(.22*Math.sin(2.16*A)),t.rotateY(.27*Math.cos(1.93*A))},dispose(){t.material.dispose(),i.material.dispose(),e.dispose(),r.material.dispose(),s.dispose()}}}function dh(a,t,e){const s=new W,i=oh(t),o=uh();return s.name="画家的来信",s.add(i.group,o.root),$t(s),a.add(s),{trip:e,update(n,r,l){i.update(e,r),o.update(e,n,r,l)},orient(n){o.orient(n,e)},dispose(){i.dispose(),o.dispose(),Xt(s)}}}class qo{constructor(t,e){y(this,"root",new W);y(this,"motion",new W);y(this,"cycles",[]);y(this,"releases",[]);this.palette=t,this.root.name=e,this.root.add(this.motion)}add(t,e=!1,s=this.motion){const i=t.build(this.palette,{outline:e,name:this.root.name});return s.add(i),i}animate(t){this.cycles.push(t)}step(t){for(const e of this.cycles)e(t)}release(t){this.releases.push(t)}dispose(){for(const t of this.releases)t()}}function jo(a){const t=et("gullWing",a,{outline:!1,shadow:!1}),e=t.clone();e.scale.x=-1;const s=new W;return s.add(et("gull",a,{outline:!1}),t,e),{root:s,flap(i,o){const n=8.7*i,r=.15+(.74*Math.sin(n)+.094*Math.sin(2*n))*o;t.rotation.z=r,e.rotation.z=-r,t.rotation.x=e.rotation.x=.118*o*Math.cos(n),t.rotation.y=1.36*(1-o),e.rotation.y=-t.rotation.y,t.scale.x=.74+.26*o,e.scale.x=-t.scale.x,t.rotation.z-=.36*(1-o),e.rotation.z=-t.rotation.z}}}function Ja(a,t,e,s,i,o=!1){a.rod([t-.08,e-i*3,s+.04],[t,e,s],i*.059,5343043,6),a.oval([t-.05,e-1.31*i,s+.35*i],[.17*i,.22*i,.68*i],7183936,7,[-.5,0,0]);for(let n=0;n<11;n++){const r=n*j/11;a.oval([t,e+Math.cos(r)*.67*i,s+Math.sin(r)*.67*i],[.087*i,.46*i,.173*i],o?16775921:n%2?16758563:16768045,6,[r,0,0],L.Pearl)}a.oval([t+.034*i,e,s],[.24*i,.49*i,.49*i],o?16763198:7880227,9)}function Vo(a,t,e=2.8){for(let s=0;s<13;s++){const i=s*2.4,o=e*Math.sqrt(s/13),n=1-.57*o/e;a.oval([Math.sin(i)*o*.65,-.21,Math.cos(i)*o],[e*(.36+t()*.21),n*(.72+t()*.72),e*.39],[5859193,6845319,4674406,9343640][s%4],6,[.27*t(),i,.24*t()],L.SeaStone)}}function Qa(a,t=15876400){a.lathe(F,[[0,-.77],[.39,-.57],[.514,-.08],[.52,.137],[.38,.24],[.26,.33],[.25,.49],[0,.49]],t,F,L.Enamel),a.ring([0,.088,0],.498,.055,3162189,Ft),a.lathe(F,[[.32,.31],[.26,.43],[.132,1.07],[.132,1.14],[0,1.14]],16773590);for(const e of[.51,.91,1.178])a.ring([0,e,0],.302-.145*e,.042,t,Ft);a.rod([0,1.13,0],[0,1.35,0],.122,6173736,10);for(const e of[-1,1])a.tube([[e*.38,.21,0],[e*.274,.9,0],[e*.16,1.38,0],[0,1.41,0]],.022,t,8,6)}function fh(a,t){const[e,s,i]=t;a.box([e,s,i],[.21,.52,.39],2510164,.033),a.box([e+.112,s+.129,i],[.025,.116,.249],10143406);for(let o=0;o<4;o++)for(let n=-1;n<2;n++)a.box([e+.116,s+.016-o*.062,i+n*.063],[.017,.045,.046],10793131);a.tube([[e,s-.236,i-.24],[e+.12,s-.5,i-.19],[e+.16,s-.47,i-.03],[e+.16,s-.24,i-.04]],.014,1581867,14,5),a.rod([e+.079,s-.17,i-.238],[e+.07,s+.23,i-.233],.051,1713464,7);for(const o of[-1,1])a.oval([e+.083,s+o*.204,i-.231],[.092,.073,.069],1384500,8)}function ph(a,t){const e=Math.min(2.18,.18*t);return k(0,e,a)*(1-k(t-e,t,a))}function mh(a,t,e,s,i,o){a.extrude([[-2,.33],[-1.33,-.32],[1.21,-.32],[2.1,.38],[.1,.16]],1,[t,e,s],o,.036,lt),a.rod([t,e+.17,s],[t,e+4.65*i,s],.051,7817787),a.extrude([[.09,.73],[1.82*i,.76],[.09,i*4.61]],.059,[t,e,s],16776691,.011,lt),a.extrude([[-.094,.74],[-1.59*i,.89],[-.1,i*3.99]],.057,[t,e,s],16772554,.012,lt)}const Ze=1852263,js=7441826,vh=10312004,mo=15068905,gh=12218434,xh=16762449,Tt=.89,Cs=2.126,vo=5.35,bn={active:{start:-6.5*Cs,end:33.5*Cs},old:{start:vo-5.5*Cs,end:vo+26.5*Cs}};function ai(a){return a?bn.active:bn.old}function yh(a){const t=new B;for(const e of[.68,1.017])t.rod([-6.596,Tt+e,8.504],[-6.596,Tt+e,11.154],.043,Ze,7);return t.build(a,{outline:!1})}function tr(a,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const s=e.getContext("2d"),i=new Nr(e);i.anisotropy=8;function o(n){s.fillStyle="#fffef4",s.fillRect(0,0,e.width,e.height),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#142f4d";const r=t?185:161;s.font="bold "+r+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=n.name.length<4?221:t?199:181;Array.from(n.name).forEach((h,c)=>s.fillText(h,512+l*(c-(n.name.length-1)*.5),107)),i.name=n.name,i.needsUpdate=!0}return o(a),{map:i,print:o}}function wh(a,t){const{map:e}=tr(a),s=new $(new zo(3.69,.838),t.sign(e));return s.name=a.name,s.rotation.y=Math.PI/2,s}const er=-7.838,sr=-3.64,ir=3.122;function or(a,t,e){const s=wh(t,e);s.position.set(sr+.118,ir+.118,er),a.getObjectByName("站名牌框").add(s);const o=new B,n=new W;n.name="近景站名牌";const r=3.171;for(const h of[-1,1])o.rod([0,Tt,h*.924],[0,r+.336,h*.924],.047,Ze,9),o.rod([0,Tt,h*.924],[0,Tt+.207,h*.924],.087,js),o.tube([[0,r+.256,h*.924],[0,r+.492,h*.924],[.199,r+.515,h*.924]],.018,js,8),o.box([.191,r+.486,h*.924],[.212,.054,.318],16770465,.014,F,L.Lamp);o.plate([0,r,0],[2.163,.741,.136],.055,Ze,lt),o.plate([.074,r,0],[2.079,.655,.032],.031,mo,lt),o.box([.099,r-.24,0],[.022,.108,2.047],Ze),o.box([.112,r-.24,-.618],[.012,.112,.817],t.accent);const l=s.clone();l.position.set(.106,r+.06,0),l.scale.setScalar(.542),n.add(o.build(e,{outline:!1}),l),n.rotation.y=Math.PI,n.position.set(-3.266,0,-9.483),n.visible=!1,a.add(n)}function Mn(a){const t=a.getObjectByName("站名牌框"),e=a.getObjectByName("近景站名牌");return s=>{t&&e&&(t.visible=!s,e.visible=s)}}function bh(a,t,e){const s=sr,i=ir,o=t?Ze:vh;for(const n of[-1,1]){const r=e+n*1.684;a.rod([s,Tt,r],[s,3.715,r],.073,o,10),a.rod([s,Tt,r],[s,Tt+.24,r],.127,js),a.tube([[s,3.562,r],[s,3.955,r],[s+.156,3.978,r],[s+.316,3.904,r]],.029,o,12),t&&a.box([s+.308,3.863,r],[.197,.08,.41],16770465,.026,F,L.Lamp)}if(a.plate([s,i,e],[3.975,1.293,.142],.077,o,lt),a.plate([s+.081,i,e],[3.842,1.171,.058],.063,t?mo:12890770,lt),t)a.box([s+.119,i-.386,e],[.031,.188,3.81],Ze),a.box([s+.138,i-.386,e-1.28],[.025,.19,1.236],t.accent),a.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[s+.162,i-.39,e-1.467],mo,0,lt);else{for(let n=0;n<9;n++){const r=.087+n*13%7*.058;a.box([s+.112,i+.576-r/2,e-1.78+n*.404],[.021,r,.051],9659986)}a.rod([s+.125,i-.437,e-.71],[s+.125,i-.123,e+.487],.014,8414034,5)}}function bi(a){return $e.filter(t=>t.seed<a.seed).length%6}function Ho(a,t,e,s=!0){const i=K(e),o=new W,n=new B,r=new B,l=[],h=t?bi(t):Math.floor(i()*5),c=(t?"station":"old")+h,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];o.name=t?t.name+"站":"旧站";const d=t?0:vo,f=new mt().add(c,[-4.32,Tt,d],[1,1,1],0,u);for(let m=-4;m<=(t?33:26);m+=4)l.push([-2.182,0,m*Cs+d]);if(t&&f.add("stationExtension",[-4.32,Tt,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,Tt,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,Tt,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),o.add(f.build(a,{name:c,outline:!1})),bh(n,t,er+d),o.add(n.build(a,{name:"站名牌框"})),t&&s&&"sign"in a&&or(o,t,a),t){r.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,js,8),r.oval([-6.371,5.685,7.832],[.102,.102,.102],xh,8);const m=Wa(a,t.accent,1.894,!0);m.position.set(-6.371,5.564,7.832),o.add(m);const p=[],v=Pi(c);for(let g=0;g<15;g++){const x=(g/14-.5)*(v.length-.125);p.push([-2.589,Tt+v.eave-.179,x,Tt]),g%3===0&&p.push([-6.89,Tt+v.eave-.179-(h===4?.403:0),x,0])}for(const[g,x]of[[32.1,8.1],[57.37,5.34]])for(let b=0;b<=6;b++)p.push([-6.56,Tt+2.8,g+x*(b/6-.5),Tt]);o.userData.eaves=p;for(let g=0;g<32;g++)r.box([-6.809-g*.37,.793,9.946],[.354,.138,1.96],gh);for(const g of[-1,1]){r.rod([-6.88,1.627,9.946+g*.96],[-18.42,1.627,9.946+g*.96],.049,Ze);for(let x=0;x<8;x++)r.rod([-6.902-x*1.599,-.62,9.946+g*.96],[-6.902-x*1.599,1.681,9.946+g*.96],.062,js)}o.add(r.build(a,{outline:!1,name:"进城栈桥"}))}return{group:o,city:t,supports:l}}const yt=16774107,Vt=15288122,Dt=4809601,Ht=10578750,os=15117629,Ot=[-1,1];function Mh(a,t,e,s,i,o){a.rod([t,.871,s],[t,e+.567,s],.037,Ht);const n=Array.from({length:12},(r,l)=>{const h=l*j/12;return[t+o*Math.cos(h),e,s+o*Math.sin(h)]});for(let r=0;r<12;r++){const l=n[r],h=n[(r+1)%12],c=new la(1,.59,12,1,!1,r*j/12,j/12);a.add(c,r%2?i:yt,[t,e+.295,s],[o,1,o],F),a.rod(l,h,.034,r%2?i:yt),a.rod([t,e+.56,s],l,.019,14269057,5)}}function Sh(a,t,e){for(const o of Ot)a.rod([-8.21,-1,o*2.72],[-8.21,3.89,o*2.72],.08,Dt),a.oval([-8.21,3.91,o*2.72],[.108,.09,.108],os,7);a.rod([-8.21,3.7,-2.72],[-8.21,3.7,2.72],.029,Dt);const s=new B;for(const o of Ot)for(let n=0;n<12;n++){const r=o*1.31+(n-5.5)*.191;s.box([.047*Math.sin(n*1.247),-.849,r],[.043,1.698,.207],n%3?16776954:15529471,0,F,L.Linen),(n===0||n===11)&&s.box([.032,-.026,r],[.051,.187,.062],Vt)}const i=s.build(e,{outline:!1});i.position.set(-8.21,3.7,0),t.add(i);for(const o of Ot)Mh(a,-9.07,3.134,-9.5+o*1.72,o>0?3315136:Vt,1.66);a.box([-9.1,.659,-9.5],[3.243,.46,7.45],Ht,.033),a.box([-8.2,1.371,-9.5],[1.314,.97,4.98],10180147),a.box([-8.2,1.847,-9.5],[1.49,.112,5.149],yt,.025);for(let o=0;o<9;o++){const n=-9.5+.532*(o-4);if(o%3){a.oval([-8.18,2.153,n],[.276,.25,.251],3970649,10);for(let r=-1;r<=1;r++)a.ring([-8.18,2.153,n+.099*r],r?.232:.257,.021,2118969,F,L.Paint,10)}else{a.extrude([[-.278,.16],[0,-.183],[.278,.16]],.247,[-8.08,2.109,n],15025221,.032,lt);for(let r=-1;r<=1;r++)a.oval([-7.919,2.13,n+r*.082],[.012,.026,.012],5124141,5)}}}function kh(a,t,e,s,i=!1){const[o,n,r]=t;for(let l=0;l<(i?4:3);l++){const h=l*j/(i?4:3),c=i?[16756044,15881319,5152718,5224094][l]:yt;a.oval([o,n+.522*e*Math.cos(h),r+.522*e*Math.sin(h)],[.039*e,.533*e,(i?.184:.074)*e],c,7,[h,.28,0],L.Pearl)}a.oval(t,[.15*e,.13*e,.13*e],s,9)}function zh(a,t,e){const s=new W,i=new B,o=[],n=K(a.seed^439329),{accent:r,roof:l}=a;s.name=a.name+" · 站边风物";const h=(c,u=0,d=0,f=0)=>{const m=c.build(t,{outline:!1});return m.position.set(u,d,f),s.add(m),m};i.rod([-6.5,.84,8.51],[-6.5,2.76,8.51],.047,Dt),i.rod([-6.57,2.67,8.51],[-6.44,2.67,8.51],.361,r,15,L.Enamel),i.ring([-6.44,2.67,8.51],.304,.029,yt,lt);for(let c=0;c<3;c++)i.box([-6.423,2.753-.082*c,8.51],[.02,.051,.438-.056*c],yt);switch(a.name){case"苍海市":{i.lathe([-11.4,0,-6],[[1.86,-1],[1.84,.86],[1.56,1.06],[.84,1.24],[0,1.24]],Dt);for(let c=0;c<3;c++){const u=-6+(c-1)*.793,d=3.7+c*1.448;i.extrude([[-.493,0],[.04,d],[.558,1.14],[.46,0]],.181,[-11.35,1.244,u],c===1?r:yt,.047,[0,1.7+c*.27,.019])}break}case"碧湾新都":case"晴岚镇":{const c=a.name==="晴岚镇",u=c?13:3;for(let d=0;d<u;d++){const f=c?-6.376:-41.66-d*4.2,m=c?2.34+n()*.32:12.1+n()*7,p=c?-12.98+d*.651:-42+d*8.9,v=c?.293:5.97;i.rod([f,c?.9:-2,p],[f,m,p],c?.021:.487,c?Ht:yt,9,L.Paint,c?.021:.229);const g=new B;kh(g,F,v,r,c);const x=h(g,f+(c?.053:.54),m,p),b=n()*j;o.push(w=>{x.rotation.x=b+w*(c?2.63+.11*d:.527)+t.u.uFlow.value.x*(c?.13:.02)})}break}case"潮鸣中央港":{for(const c of Ot){for(const u of Ot)i.rod([-24+u*1.34,-2,-28.5+c*3.21],[-24+u*1.21,10,-28.5+c*2.09],.266,Vt,7);i.box([-24,10.19+c*.61,-27],[3.269,.316,21.661],c>0?Vt:yt),i.rod([-24,10,-34],[-24,15.36,-29],.13,Vt),i.rod([-24,15.36,-29],[-24,10.62,-17.13],.048,Dt),i.rod([-24+c*.49,10.6,-23.61],[-24+c*.49,4.7,-23.61],.04,Dt)}for(let c=0;c<10;c++)i.rod([-22.45,9.68,-37+c*2],[-22.45,10.8,-35+c*2],.086,Vt,6);i.box([-24,4.63,-23.61],[2.17,1.97,3.7],l,.083),i.box([-22.82,9.02,-28.74],[1.93,1.82,2.23],os);break}case"星汐都会":{(e?.userData.roofLights??[]).sort((u,d)=>u[2]-d[2]).forEach(([u,d,f],m)=>{const p=new B;p.oval(F,[.219,.241,.219],16728373,9,F,L.Signal);const v=h(p,u,d+.42,f);i.rod([u,d-1.23,f],[u,d+.39,f],.084,Dt,7),o.push(g=>{const x=rt(g-m*.191,3.13);v.scale.setScalar(.17+(1-k(.071,.396,x))*1.71)})});break}case"琉璃海港城":case"拾贝里":case"风铃海岸":{const c=a.name==="拾贝里",u=a.name==="风铃海岸",d=.89+[2.969,2.974,3.441,2.969,3.342,2.979][bi(a)]-.096,f=-2.45;for(let m=0;m<15;m++){const p=-4.16+m*.593,v=.169+.197*n(),g=new B,x=[r,l,4567765,15293780,16304998][m%5];if(g.rod(F,[0,-v,0],.01,Ht,5),c)for(let w=0;w<3;w++)for(let M=-2;M<=2;M++)g.oval([0,-v-w*.24,.04*M],[.043,.111,.049],w%2?yt:15643793,7,[-M*.26,0,0],L.Pearl);else u?(g.lathe([0,-v,0],[[.126,-.149],[.15,-.081],[.138,.021],[.092,.079],[0,.106]],x,F,L.Pearl,11),g.ring([0,-v-.147,0],.129,.014,yt,Ft,L.Pearl,12),g.oval([.109,-v+.016,.04],[.031,.057,.029],15073279,6,F,L.Signal),g.rod([0,-v,0],[0,-v-.298,0],.012,os,6),g.box([0,-v-.446,0],[.019,.323,.108],m%2?yt:x),g.box([.011,-v-.428,0],[.01,.174,.02],m%2?x:yt)):(g.lathe([0,-v,0],[[0,-.48],[.168,-.16],[0,.079]],x,F,L.Neon,5),g.rod([.094,-v-.27,0],[0,-v+.06,0],.022,yt));const b=h(g,f,d,p);o.push(w=>{const M=.163*Math.sin(w*2.227+p*.83)+.09*Math.sin(w*3.36+m);b.rotation.set(.139*Math.cos(w*1.41+m*.31),.314*Math.cos(w*1.624+m),M+.024*t.u.uWind.value.x)})}break}case"汐见町":{for(let c=0;c<3;c++){const u=-9.47-c*.781,d=-6.18+c*2;i.rod([u,-1,d],[u,3.21,d],.105,Ht,8),i.box([u+.091,1.317,d],[.091,3.629,.354],yt);for(let f=0;f<19;f++)i.box([u+.149,.021+f*.153,d],[.043,.051,f%3?.174:.342],f%6?l:Vt);i.oval([u,3.21,d],[.164,.124,.17],os,8)}break}case"白鸥浦":{for(let c=0;c<11;c++){const u=jo(t),d=c<6?-12.5+c*1.28:12.5+c*1.303;s.add(u.root),u.root.scale.setScalar(.563+n()*.104),o.push((f,m)=>{const p=k(-6,3,m+d),v=c%3===1?p*Math.max(0,m+d+4):0;u.root.position.set(-6.596-.317*v,2.036+.24*v,d-.186*v),u.root.rotation.y=1.67+.594*Math.cos(f*.817+c),u.flap(f+c,v>0?p:0)})}break}case"琥珀岬":for(const c of Ot)for(let u=0;u<3;u++){const f=c*(5.91+2.17*u);i.box([-6.251,1.127,f],[.496,.491,1.918],10572083,.061);for(let m=0;m<5;m++)Ja(i,-6.251,1.934+n()*.36,f+(m-2)*.374,.171+.081*n())}break;case"浅夏湾":Sh(i,s,t);break;case"蓝鲸坡":{i.lathe([-5.34,.89,-11.71],[[.744,0],[.77,.14],[.476,.227],[.383,.597],[.627,.694],[0,.745]],l),i.oval([-5.34,2.133,-11.71],[.634,.586,1.397],4356524,17,[-.27,0,0],L.Enamel),i.oval([-5.34,1.81,-11.71-.151],[.518,.34,1.087],yt,12,[-.23,0,0]),i.tube([[-5.34,2.264,-11.71+.81],[-5.34,2.61,-11.71+1.36],[-5.34,3.054,-11.71+1.611]],.188,4619960,13,8);for(const d of Ot)i.oval([-5.34+.426*d,3.03,-11.71+1.628],[.634,.119,.369],4356524,10,[0,d*.37,d*.183]),i.oval([-5.34+.615*d,2.02,-11.71+.09],[.381,.106,.207],3367566,10,[0,-d*.81,d*.06]),i.oval([-5.34+.492*d,2.109,-11.71-.69],[.069,.071,.062],2372168,8),i.tube([[-5.34,2.62,-11.71-.169],[-5.34,3.234,-11.71-.19],[-5.34,3.36,-11.71-.17+.314*d]],.048,8640759,11,6,L.Pearl);break}case"珊瑚原":{for(let c=0;c<3;c++){const u=-11.51+c*3.875;i.rod([-8.73,-1,u],[-8.73,.43,u],.727,6847373,7,L.SeaStone);for(let d=-3;d<=3;d++){const f=1.59+n()*1.84,m=[-8.73+n()*.314,f,u+.35*d],p=[Vt,r,15830376][c];i.tube([[-8.73,.34,u],[-8.7,.86,u+d*.221],m],.093,p,11,6);for(const v of Ot)i.tube([[-8.66,.83,u+d*.195],[-8.443,f*.617,u+.329*d+v*.279],[-8.416,f*.783,u+.321*d+v*.292]],.051,p,7,5)}}break}case"云塔镇":{for(let c=0;c<3;c++){const u=-6.64+c*3.81,d=7.24+n()*4.63,f=new B;f.rod(F,[0,d,u*.023],.016,Ht,5),f.box([0,d-.19,u*.023],[.441,.361,.458],Ht,.04);for(const p of Ot)f.rod([0,d,.219*p],[0,d+.76,.613*p],.017,Ht,5);for(let p=0;p<10;p++){const v=p*j/10;f.oval([.721*Math.sin(v),d+1.769,.721*Math.cos(v)],[.403,1.443,.537],p%2?yt:[l,r,Vt][c],8,[0,v,0])}const m=h(f,-13.51,.94,u);i.rod([-13.51,-2,u],[-13.51,.94,u],.133,Ht),o.push(p=>m.rotation.set(.14*Math.sin(p*.527+c),0,.116*Math.cos(p*.62+c)+t.u.uWind.value.x*.007))}break}case"听涛驿":{for(const c of[-11.916,11.693]){i.rod([-6.241,.89,c],[-6.241,4.208,c],.06,Dt,9);for(const u of Ot)i.lathe([-6.241,3.806,c+u*.351],[[0,-.31],[.139,-.21],[.09,.07],[.147,.222],[.348,.486],[.397,.53],[.386,.559],[.292,.47],[.04,.09]],os,[u*1.75,0,0],L.Metal,13),i.ring([-6.241,3.701,c+u*.882],.385,.029,yt)}break}case"蟹壳浜":{for(let c=0;c<5;c++){const d=c>2?1.814:1.184,f=-11.367+(c>2?c-3.5:c-1)*1.158;for(const m of[-1,0,1])i.ring([-5.813,d+m*.286,f],.529,.036,Ht,Ft);for(let m=0;m<12;m++){const p=m*j/12,v=-5.813+.515*Math.cos(p),g=f+.515*Math.sin(p);i.rod([v,d-.284,g],[v,d+.285,g],.017,l,5)}i.oval([-5.813,d-.168,f],[.146,.106,.267],13586736,8);for(const m of Ot){i.oval([-5.813+.229,d-.119,f+m*.204],[.101,.105,.069],Vt,7);for(let p=0;p<3;p++)i.rod([-5.813-.054*p,d-.16,f],[-5.813+.121-.124*p,d-.256,f+m*.367],.017,Vt,5)}}break}case"鱼灯村":{for(const c of[-7.11,-10.683,-14.54]){for(const u of[-15,0,15])i.rod([c,-1,u],[c,4.34,u],.067,Ht,8);i.tube([[-15,4.3],[-7.5,3.412],[0,4.3],[7.5,3.412],[15,4.3]].map(([u,d])=>[c,d,u]),.023,Dt,43,6);for(let u=0;u<16;u++){const d=(u-7.5)*1.875,f=4.29-.912*Math.sin(Math.abs(d)*Math.PI/15);i.rod([c,f+.073,d],[c,f-.781,d],.087,Ht,6),i.oval([c,f-.388,d],[.233,.341,.237],u%3?16757324:16741947,9,F,L.Lamp)}}o.push((c,u,d,f)=>{for(let m=-2;m<=2;m++)f.light(-7.11,u+m*3.75,2.831,.62)});break}case"盐风澳":{for(let c=0;c<4;c++){const u=-13.62+c*3.64;i.box([-11.661,.421,u],[5.42,.686,3.369],11371106),i.box([-11.661,.801,u],[5.181,.094,3.112],10146769,0,F,L.Pearl);for(let d=0;d<3;d++)i.rod([-12.98+d*1.51,.756,u],[-12.98+d*1.51,1.613+n(),u],.891,16775399,8,L.Pearl,.117)}break}case"礁石津":{i.box([-5.45,1.17,-11.163],[1.38,.57,2.91],7504012,.12),i.ring([-5.45,3.551,-11.156],.26,.092,Dt,lt),i.rod([-5.45,1.591,-11.156],[-5.45,3.358,-11.156],.126,Dt),i.rod([-5.45,2.887,-11.981],[-5.45,2.887,-10.335],.096,Dt),i.tube([[-5.45,2.478,-12.338],[-5.45,1.863,-11.921],[-5.45,1.631,-11.156],[-5.45,1.863,-10.384],[-5.45,2.478,-9.974]],.101,Dt);for(const u of Ot)i.extrude([[0,.357],[-.261,-.176],[.244,-.19]],.134,[-5.45,2.348,-11.16+u*1.164],Dt,.025,lt);break}case"萤火坞":{for(let c=0;c<22;c++){const u=(c-11)*1.466,d=-7.36-n()*3;i.oval([d,.053,u],[.773,.048,.71],4490073,8),i.oval([d,.15,u],[.261,.105,.264],c%2?yt:15904443,8)}o.push((c,u,d)=>{for(let f=0;f<14;f++)d.push([f%2?-7.39:-3.98,.216+1.14*(f%3),u+(f-7)*2.116])});break}case"归帆屿":{const c=new B;for(let d=0;d<17;d++)mh(c,-47-n()*27,0,(d-8)*5.36,1.05+n()*.823,d%2?l:r);const u=h(c);o.push(d=>u.position.set(0,.159*Math.cos(d*.835),4.231*Math.sin(d*.142)));break}case"浪花渡":{for(let c=0;c<6;c++){const u=-11.38+(c-2.5)*.494,d=[-.269,.317,-.266];i.oval([-5.839,1.996,u],[.093,1.139,.294],[3974333,15960140,yt][c%3],12,d,L.Enamel),i.oval([-5.752,1.996,u],[.021,1.074,.052],c%3===2?Vt:yt,9,d)}break}case"芦苇滩":{for(const c of Ot)for(let u=0;u<89;u++){const d=(c===1?G+7.79:-8.74)+n()*1.698,f=(n()-.5)*45,m=.64+n()*1.37,p=[d+.14,m,f+.146];i.rod([d,-.25,f],p,.022,10065238,5,L.Grass),i.rod(p,[d+.185,m+.367,f+.21],.045,14925689,5,L.Grass,.019),i.oval([d,m*.48,f],[.082,m*.51,.034],7837272,6,[.281,0,.197],L.Grass)}break}case"浮标岬":{for(let c=0;c<12;c++){const u=new B;Qa(u,[14371627,os,4230046][c%3]);const d=h(u,-11.256+1.51*Math.sin(c),0,(c-6)*2.641);o.push(f=>{d.position.y=.137*Math.sin(f*2.16+c),d.rotation.z=.179*Math.cos(f*1.93+c*.69)})}break}}return s.add(i.build(t,{outline:!1,name:a.name+"的风物"})),{root:s,update(c,u,d,f){for(const m of o)m(c,u,d,f)}}}function Ah(a,t=!1){const e=K(a^4530604);if(!(e()>.38&&!t))return{fur:Math.floor(e()*6),hat:t||e()<.027,nap:e()<.39,phase:j*e(),shelter:-1,run:0,chaseAt:-1}}function Th(a,t){const e=new W,s=new W;e.name=t.hat?"小站长":"候车的猫",e.add(s);const i=[14259522,5002854,15656923,3486784,12102305,15656921][t.fur],o=[10442541,3160395,13202488,2566453,6906976,3618628][t.fur],n=16773852,r=2301738,l=new B;l.oval([-.053,0,0],[.283,.163,.153],i,14),l.oval([.123,.041,0],[.16,.159,.136],n,10),l.oval([-.237,.008,0],[.129,.145,.148],o,9);for(let b=-1;b<=1;b++)l.oval([-.084+b*.073,.113,0],[.028,.052,.134],o,7,[0,0,.11*b]);l.ring([.181,.113,0],.131,.021,13055526,lt),l.oval([.262,.011,0],[.038,.036,.036],16759358,8,F,L.Metal);const h=l.build(a,{outline:!1});s.add(h);const c=new B;c.oval(F,[.154,.157,.181],i,14),c.oval([.086,-.033,0],[.087,.091,.114],n,11);for(const b of[-1,1]){c.extrude([[-.079,-.013],[-.049,.152],[.073,.011]],.07,[0,.098,b*.108],i,.017,[b*.38,0,0]),c.extrude([[-.052,-.015],[0,.089],[.043,0]],.014,[.042,.133,b*.125],13863806,.004,[b*.28,1.57,0]),c.oval([.116,.04,.081*b],[.044,.073,.069],b<0&&t.fur===2?5654077:o,9);for(let w=-1;w<=1;w++)c.rod([.151,-.052,b*.058],[.173,-.061+.028*w,b*.212],.004,n,4)}c.oval([.174,-.031,0],[.017,.014,.024],10444121,7),t.hat&&(c.lathe([0,.153,0],[[0,0],[.174,0],[.176,.042],[.197,.082],[.17,.119],[0,.127]],1387342),c.oval([.13,.155,0],[.151,.016,.166],1450036,10),c.oval([.197,.227,0],[.011,.032,.028],16760119,9,F,L.Metal));const u=c.build(a,{outline:!1}),d=new B;for(const b of[-1,1])d.oval([.151,0,b*.086],[.018,.032,.021],r,9),d.oval([.166,.009,b*.083],[.007,.008,.006],16776922,6,F,L.Signal);const f=d.build(a,{outline:!1});f.position.y=.033,u.add(f),e.add(u);const m=Array.from({length:4},(b,w)=>{const M=new B;M.oval([0,-.083,0],[.056,.134,.056],i,8),M.oval([.021,-.202,0],[.071,.049,.053],n,8);const S=M.build(a,{outline:!1});return e.add(S),S}),p=new B;p.tube([[0,0,0],[-.17,.019,.057],[-.301,.176,.091],[-.396,.331,.024],[-.367,.39,-.018]],.045,i,14,7),p.oval([-.366,.394,-.018],[.054,.066,.052],o,8);const v=p.build(a,{outline:!1});e.add(v);let g=-1;function x(b,w,M){const S=g<0?0:Math.min(.08,b-g);g=b;const A=+(a.u.uRain.value>.081);t.shelter<0&&(t.shelter=A),t.chaseAt<0&&(M||w>6.3)&&(t.chaseAt=b),t.chaseAt<0&&(t.shelter+=(A-t.shelter)*(1-Math.exp(-S*1.18)));const z=t.shelter,T=t.chaseAt<0?0:b-t.chaseAt,P=k(.12,.72,T)*(1-k(2.014,2.56,T));t.run=k(0,1.19,T);const _=b+t.phase,E=k(-17,-4,w)*(1-k(8,19,w)),C=k(.073,.697,T),I=Number(t.nap)*(1-z),O=I*(1-k(-13,-2,w)),D=Ks(t.nap?-5.358:-3.221,-4.699,z),U=Ks(t.nap?1.409:-7.583,3.383,z),N=P*.058*Math.abs(Math.sin(T*12)),q=Ks(D,-2.855,k(0,1.076,T));e.position.set(q,.895+I*(.493*(1-C)+.197*Math.sin(C*Math.PI))+N,U-4.668*k(.284,2.61,T)),e.rotation.y=Ks(.035*Math.sin(_*.78),1.58,k(.147,.811,T))-O*1.09;const H=(1-E)*(1-O)*(1-t.run)*k(.28,.74,Math.sin(.879*_)),V=.009*Math.sin(_*3.19);s.position.y=.245+V-.086*O,s.rotation.z=.123*(1-P)-.086*O,u.position.set(.189-.084*O,.478-.253*O-.139*H+V+.024*P,.113*O),u.rotation.set(.079*Math.sin(_*1.613),.13*Math.sin(_*.861)+E*.469-.96*O,.286*E-.652*H-.21*O),f.scale.y=.046+.954*(1-O)*k(.015,.128,Math.abs(_%3.96-.21)),m.forEach((J,ct)=>{const dt=ct<2,ht=ct%2?1:-1,gt=Math.sin(T*12+(ct===1||ct===2?Math.PI:0));J.position.set((dt?.16:-.171)*(1-.56*O),.247-.079*O+Math.max(0,gt)*.078*P,ht*.079),J.scale.y=1-.669*O,J.rotation.z=gt*.794*P+(ct===0?H*(1.624+.31*Math.cos(_*7.78)):0)}),v.position.set(-.271,.27-.131*O,0),v.rotation.set(.226*Math.cos(2*_),.613*Math.sin(_*1.7)-1.97*O,.67*O+.439*P-.233)}return{group:e,update:x}}const Ks=Mt.lerp;function Ph(a){const t=new B,e=3291461,s=9459257;t.lathe(F,[[0,.128],[.294,.141],[.182,.958],[.233,1.31],[.098,1.427],[0,1.441]],e),t.oval([0,1.51,0],[.146,.214,.147],13872522,10),t.oval([-.062,1.581,0],[.163,.186,.167],2893353,11);for(const o of[-1,1])t.oval([.049,.074,o*.109],[.161,.081,.082],3747378,8),t.rod([0,1.299,o*.189],[.197,.92,o*.213],.096,e,8),t.rod([.197,.92,o*.213],[.29,1.15,o*.079],.082,e,8),t.oval([.285,1.149,o*.079],[.064,.071,.055],13211513,7);t.rod([.319,.901,.036],[.319,2.263,.036],.024,4602935,7);for(let o=0;o<12;o++){const n=j*o/12;t.add(new la(.767,.397,3,1,!0,n,j/12),o%2?13179687:14624563,[.319,1.977,.036]),t.rod([.319,2.17,.036],[.319+.767*Math.sin(n),1.78,.036+.767*Math.cos(n)],.011,6368296,5)}t.box([.059,.279,-.631],[.34,.529,.766],s,.047,F,L.Timber),t.tube([[.038,.46,-.747],[.038,.627,-.707],[.038,.627,-.548],[.038,.46,-.524]],.027,4600621,9,5);for(const o of[-.884,-.392])t.box([.056,.28,o],[.357,.536,.066],5323062,.012);const i=t.build(a,{name:"永远等车的人"});return i.position.set(-3.093,.897,2.492),i.rotation.y=.31,i}const Sn=new WeakMap;function pt(a,t,e){let s=Sn.get(t);s||Sn.set(t,s=new Map);let i=s.get(a);return i||(i=et(a,t,e),a==="straps"&&i.geometry.translate(0,-3.031,0),s.set(a,i)),i.clone()}const _h=4.35,Ch=4.085;function Lh(a){const t=new W;t.name="单臂受电弓";const e=1.267,s=pt("panLower",a,{outline:!1}),i=pt("panUpper",a,{outline:!1}),o=pt("panShoe",a,{outline:!1});t.add(s,i,o);const n=new R;function r(l,h){n.set(0,Ch,_h),h&&n.applyMatrix4(h);const c=n.z-l,u=qe(c),d=(u-.155-n.y)/2,f=Math.sqrt(Math.max(0,e*e-d*d)),m=Math.atan2(f,d);s.position.copy(n),s.rotation.x=m,i.position.set(n.x,n.y+d,n.z+f),i.rotation.x=-m,o.position.set(n.x,u,n.z),o.rotation.x=-Math.atan2(qe(c+.111)-qe(c-.111),.222)}return r(0),{root:t,update:r,shoe:o}}function Rh(a,t){const{map:e,print:s}=tr(t,!0),i=new $(new zo(2.175,.659),a.sign(e,!0));i.position.set(0,3.546,-.178),i.rotation.y=Math.PI;let o=t;return i.name="下一站 · "+t.name,{root:i,show(n){n!==o&&(o=n,s(n),i.name="下一站 · "+n.name)}}}function ls(a,t,e,s){const i=rt(a-t-e*X,Kt)/X;return Math.exp(-3.94*i)*Math.sin(i*s)*(1-k(1.02,1.65,i))}const kn=new R(0,.836,Yt/2);function Ih(a,t,e,s,i){const o=.045+.012*e,n=10.31-e*.319,r=ls(t,1.869,o,n)+.79*ls(t,3.769,o,n),l=ls(t,12.644,o,n)+.79*ls(t,14.544,o,n),h=.0147*(r+l)+.0033*Math.sin(t*.435+e*.34),c=.00254*(r-l),u=.00352*(r-.76*l)+.00142*Math.sin(t*.31+.41*e);a.rotation.set(c*s-i*.0038,0,u*s),a.position.copy(kn).applyQuaternion(a.quaternion).negate().add(kn),a.position.y+=h*s,a.updateMatrix()}function nr(a,t,e="main"){const s=e==="express",i=e==="main",o=new W,n=new W,r=new W;o.name=s?"蓝梭号 · 四辆编组":i?"海上电车 · 702":"返程电车 · 702",r.name="车身悬挂";const l={outline:!1,shadow:!1},h={...l,surface:"cabin"},c={...l,surface:"glass"},u=pt("straps",a,h);u.name="客室吊环",u.position.y=3.031,r.add(pt("cabin",a,h),u),s?r.add(pt("fastShell",a),pt("fastPanes",a,c)):r.add(pt("shell",a),pt("trim",a,l),pt("panes",a,c),pt("hvac",a),pt("wiring",a,l));const d=["Fore","Aft"];for(const D of d){const U=new W;U.name="滑门 · "+D,U.add(pt((s?"fastDoor":"door")+D,a,{outline:!1}),pt((s?"fastPane":"pane")+D,a,c)),r.add(U)}n.add(r,pt("gear",a,{outline:!1}));const f=pt("axle",a,{outline:!1}),m=[1.869,3.769,12.644,14.544];for(let D=0;D<m.length;D++){const U=f.clone();U.name="轮对"+D,U.position.set(0,.329,m[D]),n.add(U)}const p=pt("bridge",a,{outline:!1});p.name="伸缩渡板",r.add(p);const v=n.clone(),g=[n,n.clone(),n.clone(),v],x=g.map(D=>D.getObjectByName("车身悬挂")),b=x.map(D=>({leaves:d.map(U=>D.getObjectByName("滑门 · "+U)),bridge:D.getObjectByName("伸缩渡板")})),w=g.map(D=>D.getObjectByName("客室吊环")),M=g.flatMap(D=>D.children.filter(U=>U.name.startsWith("轮对"))),S=pt("gangway",a,{outline:!1}),A=g.map((D,U)=>{const N=Lh(a);if(D.position.z=U*St,D===v&&(D.position.z+=Yt,D.scale.z=-1),D.updateMatrix(),D.add(N.root),U){const q=S.clone();q.position.z=U*St,o.add(q)}return o.add(D),N}),z=s?void 0:Rh(a,t);if(s)for(const D of[x[0],x[3]])D.add(pt("fastNose",a));else if(z){const D=new W;D.add(pt("controls",a,h),pt("cab",a),pt("windshield",a,c),pt("noseTrim",a,{outline:!1}),z.root),r.add(D);const U=D.clone();U.scale.x=-1,x[3].add(U)}const T=pt("wiper",a,l),P=(s?[]:[-1,1]).map(D=>{const U=T.clone();return U.position.set(D*.91,2.016,-.204),U.rotation.order="YXZ",U.rotation.x=.085,U.rotation.y=-.069*D,r.add(U),U}),_=i?pt("farCoach",a,{outline:!1,shadow:!1}):void 0,E=_?g.slice(1).map((D,U)=>{const N=(U+1)*St,q=_.clone();q.visible=!1,q.position.z=N,o.add(q);const H=new vs(new R(-1.81,-5.91,N-xa-.22),new R(1.81,5.91,N+Yt+.4));return{car:D,proxy:q,bounds:H}}):[];let C=0;const I=new To,O=new Q;return{root:o,shells:x,cars:g,shoes:A.map(D=>D.shoe),setDetail:Jt(o),setView(D,U){I.setFromProjectionMatrix(O.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));for(const{car:N,proxy:q,bounds:H}of E){const V=!I.intersectsBox(H);q.visible=U&&V,N.visible=!V||!U&&N!==v}},update(D,U,N=0,q=1,H=0,V=0,J=0){z?.show(U);const ct=-.134*k(0,.19,V),dt=.746*k(.14,1,V);for(const{leaves:st,bridge:kt}of b)st[0].position.set(ct,0,-dt),st[1].position.set(ct,0,dt),kt.visible=J>.002,kt.position.set(.53*(1-J),-.12*(1-J),0);const ht=a.u.uRain.value;(ht>.065||C>0)&&(C+=N*(.56+.84*ht),C>=1&&(C=ht>.065?C%1:0));const gt=.5+.5*k(.15,.6,ht);i&&a.u.uWipe.value.set(C,gt,.56+.84*ht);const Et=Math.min(1,C/gt),At=.427-.389*(1-Math.cos(2*Math.PI*Et));s||(P[0].rotation.z=-At,P[1].rotation.z=At);const xt=-(D/.368)%(Math.PI*2);for(const st of M)st.rotation.x=st.parent===v?-xt:xt;for(let st=0;st<g.length;st++){const kt=D-st*St,Zs=st===3?-H:H;Ih(x[st],kt,st,q,Zs);const Qe=ls(kt,1.869,.12,6.51)+ls(kt,12.644,.12,6.51);w[st].rotation.z=q*(.049*Qe+.017*Math.sin(.486*kt+.47*st)),w[st].rotation.x=-.123*Zs;const Oe=st===3?Yt-kt:kt;A[st].update(Oe,x[st].matrix)}}}}const go=16774359,ri=5653560,Eh=9593924,zn=Math.PI/2,Dh=[1,1,1],Nh={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function Ui(a,t){for(let e=a.length-1;e>0;e--){const s=Math.floor(t()*(e+1)),i=a[e];a[e]=a[s],a[s]=i}return a}function Fh(a){const t=K(a.seed^10518322),e=$e.filter(o=>o.kind===a.kind).findIndex(o=>o.seed===a.seed),s=a.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:a.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],i=new Map;return s.map(o=>Ui(o,t).map(n=>{const r=Nh[n];if(!i.has(n)){const l=Ui(Array.from({length:r},(d,f)=>f),K(7357+r*197)),h=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[n]%r,c=l.slice(h).concat(l.slice(0,h)),u=n==="house"||n==="hut"||n==="tower"?5:1;i.set(n,[...c.slice(0,u),...Ui(c.slice(u),t)])}return{kind:n,index:i.get(n).shift()}}))}function Oh(a,t,e,s,i,o,n,r,l,h,c,u,d){var _;const f=i.seed*337+c*23+u,m=K(f),p=o+n,v=Pi(p),g=o==="hut",x=.935+.075*m(),b=.929+.119*m(),w=.912+.074*m(),M=[m()<.8?i.wall:g?14588257:go,m()<.84?i.roof:i.accent,i.accent,g?i.wall:10777167,i.wall,i.kind==="metro"?i.roof:3307156,i.roof];e.add(p,[r,l,h],[x,b,w],zn,M);const S=r+v.depth*w/2,A=l+v.eave*b,z=v.width*x,T=(E,C,I=1,O=zn)=>s.add("prop"+E,C,Dh,O,M,I);if(o==="tower"&&i.name==="星汐都会"&&((_=a.userData).roofLights??(_.roofLights=[])).push([r,l+v.ridge*b,h]),o==="landmark"||o==="tower")return;if(c<2)for(const E of[-1,1]){const C=h+E*(z*.5+.212);d.push([S+.216,A-.101,C,l],[S-.82,A-.101,C,l])}if(o==="wharf"){T(8,[S+.595,l,h+1.713]),T(11,[S+.109,l+1.78,h-2.263]),c||T(9,[r+3.64,l,h-1.51]);return}if(o==="flat"){n!==1&&T(2,[r+.731,A+.101,h-1.184],0),n===0||n===2||n===4?T(6,[r-.18,l,h+z*.5+.486],1,0):T(10,[S+.525,l,h+1.713]);for(let E=0;E<2;E++)T(0,[r-.317,l+1.134+2.633*E*b,h-z*.5],2,Math.PI);return}if(o==="shop"){T(5,[S+.648,l,h-2.097]),m()<.58&&T(7,[r+.285,l,h+z*.5+.361],1,0),T(0,[r-.329,l+.491,h-z*.5],2,Math.PI);return}if(m()>.276){const E=l+v.ridge*b;T(3,[r+v.ridgeZ*w,E+.08,h-v.ridgeX*x])}const P=v.entrance;if(g?T(8,[S+.637,l+([0,2,3,9].includes(n)?.238:0),h+P*1.434]):m()<.77&&(T(0,[r+.243,l+.442,h-z*.5],1,Math.PI),T(5,[S+.421,l,h+P*1.983])),!g&&(n===1||n===6||n===13)&&T(4,[r,l+2.272,h+z*.5],1,0),v.eave>4&&c<2&&(u+c+i.seed)%3===0){const E=A-.493,C=Cc(t,f,Math.min(2.32,z*.54)),I=S+(v.balcony?.769:.831);C.position.set(I,E,h),a.add(C),T(1,[I-.715,E-.048,h],2)}else!g&&c===0&&m()<.78&&T(7,[S+.88,l,h+P*.753])}function Bh(a,t,e,s,i){const o=Math.floor(s/.489);for(let n=0;n<o;n++)a.box([-17.935+n*.49,.847,e],[.47,.182,1.684],i()>.5?12420953:10775369);for(let n=0;n<o;n+=5)for(const r of[-1,1]){const l=-17.946+n*.49,h=e+r*.845;t.rod([l,-1.58,h],[l,1.268,h],.102,ri,7),t.rod([l,1.131,h],[l,1.236,h],.116,go,7),n+5<o&&t.tube([[l,1.131,h],[l+1.229,.989,h],[l+2.45,1.131,h]],.025,go,7,5)}}function ar(a,t){const e=new W,s=new B,i=new B,o=K(t.seed),n=[],r=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const h=new mt,c=new mt,u=new mt,d=Fh(t),f=d.length;for(let m=0;m<f;m++){const p=-20.766-m*8.418,v=l?1.04:r?1.188:1.16+m*1.908;if(l){for(const g of[-1,1]){s.box([p+g*3.292,v-.218,0],[.371,.319,41.998],Eh);for(let x=-6;x<=6;x++)s.rod([p+g*3.292,-1.491,x*3.311],[p+g*3.292,v+.131,x*3.311],.134,ri,7)}if(s.box([p,v-.118,0],[7.422,.202,42.111],11305310),!m)for(const g of[-17.92,-8.96,0,17.92])Bh(s,i,g,4.935+o()*4.409,o)}else{s.box([p,v/2-.955,0],[8.526,v+1.909,43.113],r?7770271:8296046),s.box([p,v-.131,0],[8.521,.321,43.26],r?11847112:12172687);for(let g=-7;g<=7;g++){const x=g*2.89;i.box([p+4.283,v/2-.1,x],[.14,v+.461,2.813],r?8558244:7440519),m===0&&i.oval([p+4.405,-.316,x],[.685+o()*.8,.648+o()*.4,1.918],6454148,8,[0,o(),0])}}for(let g=0;g<6;g++){const x=(g-2.5)*6.881+(o()-.5)*.271,b=d[m][g],w=v+(l?-.017:.029);if(Oh(e,a,h,c,t,b.kind,b.index,p-.214+(o()-.5)*.215,w,x,m,g,n),!l&&(!r||m<2)&&(m!==0||g!==3)){const M=.71+o()*.53;u.add("tree"+Math.floor(o()*6),[p+3.54,w,x+3.063],[M,M,M],o()*j)}}}if(l)for(let m=0;m<6;m++){const p=-17+m*6.328;if(i.rod([-16.933,.625,p],[-16.933,4.594,p],.062,ri,6),m<5){i.tube([[-16.933,4.511,p],[-16.933,3.913,p+3.164],[-16.933,4.511,p+6.328]],.023,ri,9,5);for(let v=0;v<5;v++)i.oval([-16.933,4.314-.583*Math.sin((v+.5)*j/10),p+(v+.5)*1.2656],[.147,.207,.147],v%2?16739652:16768395,9,F,L.Lamp)}}return e.userData.eaves=n,e.add(h.build(a,{name:t.name+" · 建筑群",outline:!1})),c.empty||e.add(c.build(a,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(a,{name:"海岸林",outline:!1})),e.add(s.build(a,{name:"街廓",outline:!1}),i.takeFacade(a),i.build(a,{name:"岸线与附属物",outline:!1,shadow:!1})),e}const Uh={high:["high","medium","low"],medium:["medium","low"],low:["low"]},Js=[[1.409,.762,1.007,1.771,1.106,1.641,.561,1.492],[1.022,1.542,1.371,.638,1.289,.851,1.829,1.695],[1.253,1.776,.823,.746,1.527,1.592,1.952,1.087],[1.531,.963,1.147,1.226,.642,1.816,.829,1.734]],Wh=[253,229,374,303,206,424,343,278],qh=[1,.95,1.21,.96,.77,1.04,.9,.88];function As(a,t){const e=a.filter(s=>!t.includes(s));for(let s=e.length-1;s>0;s--){const i=Math.floor(Math.random()*(s+1)),o=e[s];e[s]=e[i],e[i]=o}return e}function jh(a,t){const e=As([1,2,3,4,5,6],a),s=As([7,8,9,10,11,12],a),i=As([13,14],a)[0],o=As([15,16],a)[0],n=As([17,18],a)[0],r=Math.random()<(t?.73:.43)?n:o;return[...t&&Math.random()<.58?[e[0],i,r,s[0]]:[s[0],e[0],r,i],e[1],r===n?o:n,s[1],e[2]]}function Wi(a){a?.geometry.dispose(),a?.shadow?.dispose()}class Vh{constructor(t,e){y(this,"group",new W);y(this,"opposite",new W);y(this,"slots",Array.from({length:Io},(t,e)=>({id:e+1,opacity:0,retryAt:0,lastSeen:0})));y(this,"order",[]);y(this,"arrangement",-1);y(this,"quality");y(this,"detail","medium");y(this,"ceiling");y(this,"farCeiling");y(this,"deckOrigin",new ot);y(this,"entering",!0);y(this,"pending",0);y(this,"time",0);y(this,"casting");this.palette=t,this.acquire=e,this.group.name="海上云层",this.opposite.rotation.y=2.86,this.opposite.visible=!1,this.group.add(this.opposite)}releaseCeiling(){this.ceiling&&(this.farCeiling&&this.ceiling.add(this.farCeiling),Xt(this.ceiling),this.ceiling=this.farCeiling=void 0)}configure(t){this.ceiling&&(this.quality.cloudSegments!==t.cloudSegments||this.quality.cloudCount!==t.cloudCount)&&this.releaseCeiling(),this.quality=t,this.detail=t.cloudSegments===6?"low":t.cloudSegments===12?"medium":"high"}refresh(){this.entering=!0}choose(t){this.order=jh(this.order,t),this.arrangement=(this.arrangement+1+Math.floor(Math.random()*(this.arrangement<0?Js.length:Js.length-1)))%Js.length;const e=Js[this.arrangement],s=this.palette.u.uFlow.value.clone(),i=t?16:13;for(let o=0;o<this.order.length;o++){const n=this.order[o],r=this.slots[n-1],l=Wh[o],h=n>=17?l*.203:n>=15?l*.154:i,c=qh[o]*(o===0&&n<=6?1.22:1);r.pose={rank:o,angle:e[o],radius:l,base:h,scale:c,origin:s}}this.entering=!1}async request(t){const e={detail:this.detail,controller:new AbortController},{signal:s}=e.controller;t.job=e,this.pending++;try{for(const i of Uh[e.detail]){if(s.aborted)return;if(i===t.detail)break;let o;try{o=await this.acquire(t.id,i,s)}catch{continue}if(s.aborted){Wi(o);return}if(t.mesh)t.mesh.geometry=o.geometry,t.twin&&(t.twin.geometry=o.geometry),Wi(t.model);else{const n=new $(o.geometry,this.palette.materials.cloud);n.name=o.name,n.userData.skySlot=t.id-1,n.visible=!1,n.renderOrder=-9,$t(n),this.group.add(n),t.mesh=n,t.twin=n.clone(),this.opposite.add(t.twin)}t.model=o,t.detail=i,t.retryAt=i===e.detail?0:this.time+45;return}s.aborted||(t.retryAt=this.time+25)}finally{this.pending--,t.job===e&&(t.job=void 0)}}remove(t){t.job?.controller.abort(),t.mesh?.removeFromParent(),t.twin?.removeFromParent(),Wi(t.model),t.mesh=t.twin=t.model=t.detail=void 0,t.opacity=t.retryAt=0}place(t,e,s){const i=t.mesh,o=this.palette.u.uFlow.value,n=o.x-e.origin.x,r=o.y-e.origin.y,l=(.34*n+.94*r)*(t.id>=15?34e-5:26e-5),h=.14+rt(e.angle-l-.14,2.15),c=k(.14,.38,h)*(1-k(2.05,2.29,h)),u=t.opacity*s*c;if(this.palette.u.uCloudFade.value[t.id-1]=u,i.visible=t.twin.visible=u>.003,!i.visible)return;const d=e.radius+17*Math.tanh((-.94*n+.34*r)/470),f=1-k(0,.94,t.opacity*c);i.position.set(38-Math.sin(h)*d-6*f,e.base+f*4.37,-7+Math.cos(h)*d+f*11),i.rotation.y=-h,i.scale.setScalar(e.scale);const m=t.twin;m.position.copy(i.position),m.rotation.y=-h+.46,m.scale.setScalar(e.scale*.89)}turn(t){this.opposite.visible=t>.001,this.opposite.position.y=99*(1-t)}storm(t){const e=this.palette.u,s=e.uDeck.value;if(s<=.012){this.ceiling&&(this.ceiling.visible=!1),this.farCeiling&&(this.farCeiling.visible=!1);return}this.ceiling||(this.ceiling=_c(this.palette,this.quality),$t(this.ceiling),this.group.add(this.ceiling),this.farCeiling=this.ceiling.clone(),this.opposite.add(this.farCeiling),this.deckOrigin.copy(e.uFlow.value));const i=e.uFlow.value.x-this.deckOrigin.x,o=e.uFlow.value.y-this.deckOrigin.y,n=1-k(.015,.98,s),r=.15/Math.hypot(1,i/338,o/338);this.ceiling.visible=!0,this.ceiling.position.set(i*r-32*n,1.4*Math.sin(.043*t)+47*n,o*r-23*n),this.farCeiling.visible=!0,this.farCeiling.position.copy(this.ceiling.position),this.farCeiling.position.y+=4.6}update(t,e,s){this.time=t;const i=this.palette.u,o=s.kind==="clear"||s.kind==="cloudy";o?this.entering&&this.choose(s.kind==="clear"):this.entering=!0;const n=this.quality.cloudCount,r=!o||s.cloud<=0?0:Math.min(n,Math.max(s.cloud>=.14?2:1,1+Math.round((n-1)*s.cloud/.8)));for(let m=0;m<r&&this.pending<3;m++){const p=this.slots[this.order[m]-1];!p.job&&p.detail!==this.detail&&t>=p.retryAt&&this.request(p)}const l=1-k(.03,.87,i.uDeck.value),h=k(0,.055,s.cloud);let c;for(const m of this.slots){const p=m.pose;if(!p)continue;const v=p.rank<r&&this.order[p.rank]===m.id;if(v&&(m.lastSeen=t),m.job&&(!v||m.job.detail!==this.detail)&&m.job.controller.abort(),!!m.mesh){if(m.opacity=oe(m.opacity,v?h:0,v?2.4:2,Math.max(0,e)),!v&&(l<.002||m.opacity<.003)){m.opacity=0,m.mesh.visible=m.twin.visible=!1,i.uCloudFade.value[m.id-1]=0,(t-m.lastSeen>24||this.order[p.rank]!==m.id)&&this.remove(m);continue}this.place(m,p,l),m.model?.shadow&&(!c||p.rank<c.pose.rank)&&(c=m)}}const u=i.uCloudShade,d=this.quality.cloudShadows?c:void 0;(!this.casting?.model?.shadow||e<0||u.value<.004)&&(this.casting=d,u.value=0);const f=d&&d===this.casting?d.opacity:0;u.value=e<0?f:oe(u.value,f,f>0?5:12,e),i.uShade.value=this.casting?.model?.shadow??null,this.storm(t)}launchPoint(t){const e=.24+Math.random()*.24,s=[];for(const{mesh:n,id:r}of this.slots){if(!n?.visible||r>14||this.palette.u.uCloudFade.value[r-1]<.68)continue;n.updateWorldMatrix(!0,!1),n.geometry.boundingBox||n.geometry.computeBoundingBox();const l=n.geometry.boundingBox;for(const h of[0,-.14,.14]){const c=new R(.5+h,h===0?.46:.34,.5);c.multiply(l.getSize(new R)).add(l.min).applyMatrix4(n.matrixWorld);const u=39-c.x,d=(c.z+8)/u,f=(c.y-6)/u;u<134||d<.016||d>.85||f<.032||f>.232||s.push({mesh:n,point:c,score:Math.abs(d-e)+Math.abs(h)+1.7*Math.abs(f-.13)+u*.0012})}}if(!s.length)return!1;const i=new R(39,6,-8),o=new Ut({side:It});try{for(const{mesh:n,point:r}of s.sort((l,h)=>l.score-h.score)){const l=r.sub(i).normalize(),h=new Fr(i,l),c=l.clone().transformDirection(new Q().copy(n.matrixWorld).invert()),u=new $(n.geometry,o);u.matrixWorld.copy(n.matrixWorld);const d=h.intersectObject(u,!1);let f=-1;for(const m of d)if(m.face){if(m.face.normal.dot(c)<0)f<0&&(f=m.distance);else if(f>=0){const p=m.distance-f;if(p>8)return h.ray.at(f+Math.min(24,p*.53),t),!0;f=-1}}}return!1}finally{o.dispose()}}dispose(){this.casting=void 0;for(const t of this.slots)this.remove(t);this.releaseCeiling(),this.palette.u.uShade.value=null,this.palette.u.uCloudShade.value=0}}const Hh=[[[0,-.06,-8.155],.684,.853,.16],[[0,-1.093,-4.23],.492,.844,.37],[[0,-1.244,-1.7],.566,1.257,.49],[[0,-.115,5.814],.548,.434,.22],[[-3.783,-1.284,-1.316],.297,.553,.82],[[3.783,-1.284,-1.316],.297,.553,.82],[[-3.174,.222,7.637],.492,.676,1],[[3.174,.222,7.637],.492,.676,1],[[0,1.269,-2.567],.358,.573,.53]];function rr(a){const t=new W;t.name="蓝鲸 · 跃水";const{geometry:e,skin:s}=ho("whale"),i=s.bones.map(S=>new R(...S.at)),o=s.bones.map((S,A)=>{const z=new Po;return z.name=S.name,z.position.copy(i[A]),S.parent>=0&&z.position.sub(i[S.parent]),z});s.bones.forEach(({parent:S},A)=>(S<0?t:o[S]).add(o[A])),t.updateMatrixWorld(!0);const n=new _o(o),r=(S,A)=>{const z=new Co(e,S);return z.name=A,z.bind(n,new Q),z.frustumCulled=!1,t.add(z),z},l=r(a.materials.paint,"蓝鲸 · 体表");l.layers.enable(De);const h=r(a.materials.ink,"轮廓");h.renderOrder=1;const c=e.getAttribute("position"),u=new R,d=Hh.map(([S,A,z,T])=>{const P=new R(...S);let _=0,E=1/0;for(let C=0;C<c.count;C++){const I=u.fromBufferAttribute(c,C).distanceToSquared(P);I<E&&(_=C,E=I)}return{vertex:_,exit:A,entry:z,wet:T,previous:new R,lifted:-1,submerged:!1,emit:0}}),f=1+4*(o.length+1),m=new Ct,p=new Ct,v=new R(0,1,0),g=new R,{keys:x}=s;let b=-1;t.visible=!1;function w(S,A,z,T){const P=at(S)*(s.frames-1),_=Math.min(s.frames-2,Math.floor(P)),E=P-_,C=_*f;t.position.set(A,Mt.lerp(x[C],x[C+f],E),z);for(let I=0;I<=o.length;I++){const O=C+1+4*I;(I?o[I-1].quaternion:p).fromArray(x,O).slerp(m.fromArray(x,O+f),E).normalize()}t.quaternion.setFromAxisAngle(v,T).multiply(p),t.updateMatrixWorld(!0)}function M(S,A,z,T,P){if(b===S)return;const _=b<0||S<b,E=_?0:S-b;b=S;for(const C of d){l.getVertexPosition(C.vertex,g).applyMatrix4(l.matrixWorld);const I=C.previous;_&&(C.lifted=-1,C.submerged=!1,C.emit=0,I.copy(g),I.y=Math.min(I.y,-.22));const O=E>0?(g.y-I.y)/E:0,D=g.y>=0&&I.y<0&&C.lifted<0,U=g.y<0&&I.y>=0&&!C.submerged&&C.lifted>=0;if(D||U){const q=at(I.y/(I.y-g.y)),H=Mt.lerp(I.x,g.x,q),V=Mt.lerp(I.z,g.z,q)+X*z*E*(1-q),J=at(Math.abs(O)/10,.42,1.185),ct=(D?C.exit:C.entry)*(.61+.39*J);T.splash(H,V,A,ct,z,D?1:-1,E*q),D?C.lifted=S-(1-q)*E:C.submerged=!0}Math.abs(g.y)<.83&&P.ring(g.x,g.z,.743+C.entry,.85*(1-k(.17,.83,Math.abs(g.y))));const N=S-C.lifted;if(C.lifted>=0&&!C.submerged&&g.y>.085&&N<1.21){C.emit+=E*31*C.wet*(1-k(.19,1.21,N));const q=Math.min(9,Math.floor(C.emit));C.emit-=Math.floor(C.emit);for(let H=0;H<q;H++){const V=(H+.5)/q;T.shed(Mt.lerp(I.x,g.x,V),Mt.lerp(I.y,g.y,V),Mt.lerp(I.z,g.z,V)+X*z*E*(1-V),A,z,O)}}I.copy(g)}}return{root:t,pose:w,surface:M,setDetail:Jt(t),hide(){t.visible=!1,b=-1},dispose(){n.dispose()}}}const An=228,Gh=new R(0,1,0),$h=3*St+Yt;class Xh{constructor(){y(this,"material",new Y({vertexShader:`
      varying vec3 pigment;
      void main(){
        pigment=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 pigment;
      void main(){gl_FragColor=vec4(pigment,1.);}
    `}));y(this,"mesh",new it(new le(1),this.material,An));y(this,"temp",new ve);y(this,"col",new re);y(this,"direction",new R);y(this,"contact",new R);y(this,"arcTime",8+Math.random()*16);y(this,"arcCar",0);y(this,"goldTime",21+Math.random()*35);y(this,"powder",0);y(this,"brakes",0);y(this,"index",0);y(this,"motes",Array.from({length:An-24},()=>({kind:"brake",life:0,time:0,r:.02,x:0,y:0,z:0,dx:0,dy:0,dz:0})));this.mesh.name="轮缘火屑 · 弓网弧光 · 雪雾与金箔",this.mesh.setColorAt(0,this.col),this.mesh.instanceMatrix.setUsage(vt),this.mesh.instanceColor.setUsage(vt),this.mesh.frustumCulled=!1,this.mesh.visible=!1}emit(t,e,s,i,o,n,r,l,h){const c=this.motes[this.index++%this.motes.length];c.kind=t,c.time=0,c.life=e,c.r=s,c.x=i,c.y=o,c.z=n,c.dx=r,c.dy=l,c.dz=h}stroke(t,e,s,i,o,n,r){const l=this.temp,h=this.direction.set(i,o,n);l.position.set(t+i*.5,e+o*.5,s+n*.5),l.scale.set(r,h.length()*.57+r,r),l.quaternion.setFromUnitVectors(Gh,h.normalize()),l.updateMatrix(),this.mesh.setColorAt(this.mesh.count,this.col),this.mesh.setMatrixAt(this.mesh.count++,l.matrix)}update(t,e,s,i,o,n,r){const l=i.speed,h=Math.min(1.5,r);if(this.mesh.count=0,e.uRailArc.value.w=0,this.arcTime-=t*l,this.arcTime<=0&&this.arcTime>-.153&&l>.4&&h>0){const c=this.arcCar,u=this.contact.copy(s.shoes[c].position).applyMatrix4(s.cars[c].matrix),d=(.55+.45*Math.random())*(1-.68*e.uDay.value)*(1+this.arcTime/.153);e.uRailArc.value.set(u.x,u.y,u.z,2.7*d);let f=u.x,m=u.y,p=u.z-.075;for(let v=1;v<=7;v++){const g=Math.sin(v*Math.PI/7),x=u.x+(Math.random()-.5)*.19*g,b=u.y-.017-.21*(.61+Math.random()*.7)*g,w=u.z-.075+v*.069;this.col.setRGB(.43,.34,1.08).multiplyScalar(.73+d),this.stroke(f,m,p,x-f,b-m,w-p,.04),this.col.setRGB(.88,1,1.65),this.stroke(f,m+.013,p,x-f,b-m,w-p,.022),f=x,m=b,p=w}Math.random()<t*48*h&&this.emit("arc",.26,.022,u.x,u.y,u.z,Math.random()*3-1.5,Math.random()*2-.7,2.7+Math.random()*4)}else this.arcTime<=0&&(this.arcTime=16+Math.random()*26,this.arcCar=Math.floor(Math.random()**1.9*4));for(this.brakes+=t*h*Math.max(0,-i.acceleration)*k(.09,.61,l)*22;this.brakes>=1;){this.brakes--;const c=Math.random()>.5?1:-1,u=[1.869,3.769,12.644,14.544][Math.floor(Math.random()*4)],d=St*Math.floor(Math.random()**1.5*4)+u;this.emit("brake",.18+Math.random()*.2,.014+Math.random()*.016,c*.923,.081,d,c*(.58+Math.random()*1.5),.3+Math.random()*1.26,1+l*3)}for(this.powder+=t*h*e.uPack.value*k(.69,1,l)*97;this.powder>=1;){this.powder--;const c=Math.random()<.5?-1:1;this.emit("powder",.64+Math.random()*.78,.021+Math.random()*.038,c*1.25,3.805,1.13+Math.random()*62,c*(.5+Math.random()*1.17)+e.uWind.value.x*.11,.46+Math.random()*.83,2+Math.random()*3)}if(n&&l>.66&&h>0&&e.uIce.value<.15&&(this.goldTime-=t)<=0){this.goldTime=44+Math.random()*60;for(let c=0;c<Math.ceil(9*h);c++){const u=Math.random()<.7?1:-1;this.emit("gold",2.51,.037+Math.random()*.033,u*1.39,1.32+Math.random()*2,$h-.19-Math.random()*4,u*(.42+Math.random()*1.28),Math.random()*.67,-.86+Math.random()*1.74)}}for(const c of this.motes){if(c.time>=c.life)continue;c.time+=t;const u=c.time/c.life,d=c.kind==="powder",f=c.kind==="gold";if(c.x+=t*(c.dx+(d||f?.53*Math.sin(7*c.time+c.z):0)),c.y+=(c.dy-=t*(f?2.86:d?3.2:8.9))*t,c.z+=t*(c.dz+X*l*(d?.49:f?.18:.12)),c.y<.027){f&&o.ring(c.x,c.z,.197,.71),c.time=c.life;continue}d?this.col.setRGB(.89,.96,1).multiplyScalar(.51+.49*e.uDay.value):f?this.col.setRGB(1.4,1,.31).multiplyScalar(.89+.22*Math.cos(15*c.time)):c.kind==="arc"?this.col.setRGB(.49,.63,1.4):this.col.setRGB(.94,.263,.076).multiplyScalar(.81-.43*u);const m=f?.016:d?.006:.031;this.stroke(c.x,c.y,c.z,c.dx*m,c.dy*m,c.dz*m,c.r*(1-k(.48,1,u)))}this.mesh.visible=!!this.mesh.count,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.material.dispose()}}const Go={flyingFish:"飞鱼滑翔",jellies:"月光水母",mantaRay:"桥下蝠鲼",otter:"抱贝壳的海獭",seaLions:"礁石上的海豹",oceanTurtle:"巡游海龟",whaleShark:"斑点鲸鲨",sardines:"沙丁鱼风暴",whaleSpout:"座头鲸喷水",plankton:"夜光藻"};function Zh(a){const t=K(77221),e=new B;e.oval(F,[.052,.061,.231],6798036,8,F,L.Pearl),e.oval([0,-.026,-.016],[.047,.046,.204],15006719,7),e.extrude([[-.177,0],[-.332,.112],[-.291,.002],[-.37,-.135]],.02,F,3702711,0,lt);for(const o of[-1,1])e.oval([o*.034,.012,-.14],[.015,.02,.022],1254717,6),e.oval([o*.122,.008,.047],[.184,.009,.091],10673396,7,[0,-o*.69,o*.23],L.Pearl);const s=a.add(e),i=Array.from({length:13},(o,n)=>{const r=n?s.clone():s;return a.motion.add(r),r.scale.setScalar(1.21+t()*.58),{body:r,lag:t()*1.78,x:t()*2.2-1.1,h:t()*1.04+1.31,last:-1}});a.animate(({age:o,length:n,q:r,x:l,z:h,travel:c,ocean:u,effects:d})=>{const f=o-n*.39;i.forEach((m,p)=>{m.body.visible=p<6+r.detail*3;const v=(f-m.lag)/2.16;if(v<-.34||v>1.38){m.body.visible=!1,m.last=-1;return}const g=m.h*4*v*(1-v),x=m.body.position.set(m.x+3.91*v,g,2.51*Math.sin(3.17*p)-13.84*v);m.body.rotation.set(Math.atan2(4*m.h*(1-2*v),13.84),-.28,.22*Math.sin(v*16.7+p),"YXZ"),g*m.last<0&&m.body.visible&&(r.particles>0&&p%2===0&&d.splash(l+x.x,h+x.z,c,.091,1,v>.5?-1:1),u.ring(l+x.x,h+x.z,.46,.91)),m.last=g})})}function Yh(a){const t=new B;t.lathe(F,[[.345,.011],[.36,.078],[.33,.196],[.261,.284],[.173,.338],[.052,.371],[0,.37]],9956863,F,L.Signal,16);const e=a.add(t),s=new Y({transparent:!0,depthWrite:!1,side:It,uniforms:{clock:a.palette.u.uTime},vertexShader:`varying vec3 N,V;void main(){
      vec4 w=modelViewMatrix*vec4(position,1.);
      N=normalMatrix*normal;V=-w.xyz;gl_Position=projectionMatrix*w;}`,fragmentShader:`uniform float clock;varying vec3 N,V;void main(){
      vec3 n=normalize(N);float edge=pow(1.-abs(dot(n,normalize(V))),1.62);
      float rib=pow(abs(cos(6.*atan(n.z,n.x))),14.);
      gl_FragColor=vec4(vec3(.08,.83,1.)+edge*vec3(.52,.25,.23),.38+.44*edge+.11*rib+.033*sin(3.*clock));}`});e.material=s,e.renderOrder=0,a.release(()=>s.dispose());const i=new B;i.ring([0,.047,0],.337,.019,8519679,Ft,L.Signal);for(let r=0;r<8;r++){const l=r*j/8,h=Math.cos(l),c=Math.sin(l);r%2===0&&i.ring([.105*h,.153,.105*c],.081,.022,7667706,Ft,L.Signal,9);const u=Array.from({length:6},(d,f)=>[.21*h+.053*Math.cos(f*2+r),.069-f*(.115+.027*Math.sin(r*8.2)),.21*c+.053*Math.sin(f*1.7+r)]);i.tube(u,r%2?.014:.023,r%2?5686779:9173247,9,5,L.Signal)}const o=a.add(i),n=Array.from({length:11},(r,l)=>{const h=l?e.clone():e,c=l?o.clone():o,u=new W;return u.add(h,c),a.motion.add(u),u.scale.setScalar(.66+.52*Math.cos(l*2.47)**2),{rig:u,bell:h,arms:c}});a.animate(({t:r,q:l,ocean:h,x:c,z:u,weight:d})=>n.forEach(({rig:f,bell:m,arms:p},v)=>{f.visible=v<5+l.detail*3;const g=r*(1.97+.2*Math.sin(v))+2.657*v,x=.5+.5*Math.cos(g);f.position.set(1.65*Math.cos(v*3.67+r*.31),-.69-.29*Math.sin(g)+.061*Math.cos(v*4),.913*(v-5)+.37*Math.sin(r+v)),f.rotation.set(.17*Math.sin(g),.39*r+v,.12*Math.cos(g*.83)),m.scale.set(1.04-.24*x,.89+.34*x,1.04-.24*x),p.scale.set(m.scale.x,.91+.17*Math.sin(g-.53),m.scale.z),p.rotation.z=.19*Math.sin(g-.74),v%4===0&&h.ring(c+f.position.x,u+f.position.z,.29,.29*d*x)}))}function Tn(a,t){const e=et(t?"manta":"turtle",a.palette,{outline:!1,shadow:!1}),s=et(t?"mantaWing":"flipper",a.palette,{outline:!1,shadow:!1}),i=s.clone();t||(s.position.set(.368,-.029,-.365),i.position.set(-.368,-.029,-.365)),i.scale.x=-1,e.add(s,i),a.motion.add(e),e.scale.setScalar(t?1.28:1.47),a.animate(({age:o,length:n,t:r,weight:l})=>{const h=r*(t?1.91:2.73),c=o/n;e.rotation.set(.115*Math.cos(h),t?-1.18:-.387,.13*Math.sin(h*.66),"YXZ"),e.position.set(t?24*(c-.58):.94*Math.sin(h*.22),(t?-1.31:-.8)+.23*Math.sin(h)-2*(1-l),-1.23*o);for(const[u,d]of[s,i].entries()){const f=u===0?1:-1;t?d.rotation.z=f*(.347*Math.cos(h)+.099*Math.sin(h*2)-.037):d.rotation.set(.12*Math.sin(h),f*(.293+.39*Math.sin(h)),f*.51*Math.cos(h))}})}function Kh(a){const e=new B;e.oval(F,[.347,.306,.779],7096631,13),e.oval([0,.196,0],[.276,.153,.586],9925721,11),e.tube([[0,-.09,.55],[.04,-.15,.92],[.132,-.23,1.317]],.108,5716268,12,7);for(const r of[-1,1])e.oval([r*.192,.017,.669],[.136,.096,.257],4666673,10,[.23,r*.25,0]),e.oval([r*.206,.274,-.123],[.129,.142,.25],7096631,10,[.07,r*.24,-r*.46]);a.add(e,!0);const s=new B;s.oval([0,0,0],[.297,.285,.264],11834997,12);for(const r of[-1,1]){s.oval([.225*r,.083,-.128],[.087,.097,.074],7096631,8),s.oval([r*.095,.095,-.216],[.035,.047,.038],2368569,9),s.oval([r*.072,.018,-.241],[.103,.087,.072],14929837,8);for(let l=0;l<3;l++)s.rod([r*.084,-.027,-.289],[r*.298,-.081+.062*l,-.36],.006,lr,4)}s.oval([0,.065,-.3],[.069,.05,.046],2235680,8);const i=a.add(s,!0);i.position.set(0,.126,-.627);const o=new B;for(let r=-3;r<=3;r++)o.oval([r*.032,.34,-.199],[.047,.129,.051],r%2?15251345:16767151,8,[0,0,-r*.224],L.Pearl);const n=a.add(o);a.animate(({t:r,variant:l})=>{a.motion.position.y=.056*Math.sin(r*2),a.motion.rotation.set(.082*Math.cos(r*2),-1.35+.18*Math.cos(.78*r),.17*Math.sin(1.65*r)),i.rotation.set(.49+.106*Math.cos(1.7*r),.326*Math.sin(r),.17*Math.cos(2*r)),n.rotation.x=.156*Math.sin(r*3.6+l)})}const lr=16772556;function Jh(a){const t=new B;Vo(t,K(779),3.26),a.add(t,!0);const e=Array.from({length:4},(s,i)=>{const o=[7832726,6715275,11712444,8819100][i],n=new B;n.oval([0,0,.12],[.384,.374,.934],o,11),n.oval([0,-.178,.024],[.316,.238,.751],12172218,10);for(const c of[-1,1])n.oval([c*.346,-.16,-.12],[.151,.063,.443],o,8,[.24,c*.57,.21]),n.oval([c*.133,.063,1.053],[.147,.076,.38],o,8,[-.25,c*.31,0]);const r=a.add(n,!0);r.position.set(i%2?-.64:.65,.968-i%2*.23,i<2?-1:1.056),r.rotation.set(.16,i%2?1.11:-1.33,.06),r.scale.setScalar(i===2?.698:.93);const l=new B;l.oval([0,.157,-.123],[.269,.269,.334],o,12),l.oval([0,.139,-.377],[.189,.139,.153],13815230,9),l.oval([0,.177,-.515],[.064,.037,.047],2630960,8);for(const c of[-1,1]){l.oval([c*.143,.233,-.378],[.027,.034,.026],1186084,7);for(let u=-1;u<=1;u++)l.rod([c*.096,.104,-.474],[c*.288,.088+u*.044,-.521],.006,lr,4)}const h=a.add(l,!1,r);return h.position.z=-.569,h});a.animate(({t:s,z:i})=>e.forEach((o,n)=>{o.rotation.y=.376*Math.cos(s*.821+n)+.346*Math.tanh((i-n)/3),o.rotation.x=.17+.28*Math.sin(s*1.52+n)}))}function Qh(a){const t=new B,e=3562871,s=[[0,-3.81],[.724,-3.71],[1.088,-3.29],[1.16,-2.49],[1.138,-1.17],[.982,.17],[.763,1.226],[.508,2.366],[.22,3.68],[0,3.85]];t.lathe(F,s,e,Ft,L.Whale,22),t.oval([0,-.425,-1.067],[.925,.728,2.661],11982809,16),t.oval([0,-.153,-3.728],[.681,.137,.046],2504260,11),t.extrude([[-.94,.839],[-.47,1.547],[.09,2.03],[-.14,1.097],[.27,.92]],.168,F,e,.034,lt);for(const r of[-1,1]){t.oval([r*.881,.03,-3.478],[.069,.084,.079],1515565,8),t.oval([r*1.312,-.127,-.68],[1.272,.121,.453],e,12,[0,-r*.707,-r*.128]);for(let l=0;l<5;l++)t.oval([r*1.147,-.04,-2.34+l*.217],[.029,.32,.048],2506074,6,[.21,0,0])}for(let r=1;r<8;r++){const[l,h]=s[r],[c,u]=s[r+1],d=Math.round(4.6*(u-h));for(let f=0;f<d;f++)for(let m=-6;m<=6;m++){const p=(f+.35)/d,v=l+(c-l)*p,g=h+(u-h)*p,x=m*.23+.055*Math.sin(13*m+17*g),b=.036+.027*Math.sin(4*m+12*g)**2;t.oval([v*Math.sin(x),v*Math.cos(x),g],[b,b,b],14216935,5,F,L.Pearl)}}const i=a.add(t);i.scale.y=.688;const o=new B;o.extrude([[.24,0],[-.193,.344],[-.61,1.207],[-1.509,1.911],[-.886,.434],[-.96,-.546],[-1.234,-1.348],[-.382,-.744]],.156,F,e,.048,lt);const n=a.add(o,!1,i);n.position.z=3.514,a.animate(({t:r,age:l})=>{i.position.set(.618*Math.sin(r*.87),-1.046+.155*Math.sin(r*.794),-1.81*l),i.rotation.set(.041*Math.sin(r),.103*Math.sin(r*1.78),.093*Math.cos(r*.93)),n.rotation.y=.491*Math.sin(1.78*r-.63)})}function t0(a){const t=new B;t.oval(F,[.049,.069,.221],11656938,6,F,L.Pearl),t.oval([0,.03,-.031],[.048,.041,.186],3434630,6),t.extrude([[-.127,0],[-.293,.081],[-.249,0],[-.293,-.068]],.014,F,7580609,0,lt);const e=396,s=new it(t.bake(),a.palette.materials.paint,e);s.instanceMatrix.setUsage(vt),s.frustumCulled=!1,a.motion.add(s);const i=new ve,o=K(96722),n=Array.from({length:e},()=>[o(),o(),o(),o()]);a.animate(({t:r,age:l,q:h,z:c})=>{s.count=Math.min(e,Math.round(164+h.detail*69+h.flora*22));const u=1-k(1.7,9,Math.abs(c));for(let d=0;d<s.count;d++){const[f,m,p,v]=n[d],g=j*f+r*(.994+.261*p)+p*4,x=.684+2.69*Math.sqrt(m)+u*.71*p+.31*Math.sin(3*g+l),b=-.469-p*1.142-.27*Math.sin(2.23*g+d*.042);i.position.set(Math.cos(g)*x,b,Math.sin(g)*x*1.35-.63*l),i.rotation.set(.132*Math.cos(2*g),Math.PI-g+.073*Math.sin(r*14+p*23),.58*Math.cos(r*3.1+d),"YXZ"),i.scale.setScalar(.71+.51*v),i.updateMatrix(),s.setMatrixAt(d,i.matrix)}s.instanceMatrix.needsUpdate=!0})}function e0(a){const t=new B;t.oval(F,[1.583,1.487,5.84],3887201,18,F,L.Whale),t.extrude([[-1.56,.987],[-2.01,1.722],[-2.624,1.91],[-2.479,1.3],[-3.16,.97]],.211,F,3162964,.062,lt);for(const r of[-1,1])t.ring([r*.145,1.512,-2.07],.117,.047,2636364,Ft);const e=a.add(t),s=K(1865),i=new it(new le(1),new Ut({color:14939903,transparent:!0,opacity:.73,depthWrite:!1}),156);i.frustumCulled=!1,a.motion.add(i),a.release(()=>i.material.dispose());const o=new ve,n=Array.from({length:156},()=>[s(),s(),s(),s()]);a.animate(({age:r,length:l,ocean:h,x:c,z:u,q:d,u:f,weight:m,dt:p,effects:v,travel:g})=>{const x=r/l,b=k(.159,.35,x)*(1-k(.58,.839,x)),w=r-l*.356;e.position.set(0,-2.02+b*1.601,-r*1.13),e.rotation.x=.111*Math.cos(x*j),w>=0&&w<p&&d.particles>0&&v.splash(c,u+e.position.z-2.07,g,.764),i.count=Math.min(156,Math.round(62+d.particles*73));for(let M=0;M<i.count;M++){const[S,A,z,T]=n[M],P=at((w-S*1.73)/2.27),_=P*P*4.68,E=4*P*(1-P)*(5.7+4.3*z),C=(.046+.194*T)*Math.sin(Math.PI*P)**.45;o.position.set((A-.5)*_+f.uWind.value.x*P*.53,1.09+E,e.position.z-2.07+(T-.471)*_),o.scale.set(C,C*(1.94+3.27*(1-P)),C),o.rotation.z=(.5-A)*P,o.updateMatrix(),i.setMatrixAt(M,o.matrix)}i.instanceMatrix.needsUpdate=!0,i.material.color.setRGB(.77,.923,1).multiplyScalar(.41+.59*f.uDay.value),b>.08&&h.ring(c,u+e.position.z,2.167+1.537*b,m*b)})}function s0(a,t){const e=new qo(a,Go[t]);return{flyingFish:Zh,jellies:Yh,mantaRay:i=>Tn(i,!0),otter:Kh,seaLions:Jh,oceanTurtle:i=>Tn(i,!1),whaleShark:Qh,sardines:t0,whaleSpout:e0,plankton:i=>i.animate(({u:o,weight:n})=>{o.uPlankton.value=n})}[t](e),["whaleShark","oceanTurtle","mantaRay","sardines","jellies"].includes(t)&&e.animate(({x:i,z:o,age:n,u:r,weight:l})=>{const h=e.motion.children[0]?.position,c=t==="sardines"?-.63*n:t==="jellies"?0:h.z;r.uShoal.value.set(i+(t==="jellies"?0:h.x),o+c,l,t==="whaleShark"?7.41:5.65)}),e}const Mi={beaconBuoy:"红白航标",gullBuoy:"浮标上的海鸥",lifebuoy:"旧救生圈",origami:"纸船队",bouquet:"漂流花束"},Ci={pineIsland:"一松一社",swing:"海上秋千",phoneBox:"海上电话亭",rustCar:"沉入水中的汽车",semaphore:"废弃信号灯",postbox:"海上邮筒",castaway:"搁浅帆船",wirePole:"孤独的电线杆",soda:"水上贩卖机",tideGate:"潮汐小鸟居"},Vs=8409141,Ne=3684675,Si=15116358,qi=15090220,Ye=16774106;function Pn(a,t){const e=new B;Qa(e),t&&e.rod([0,1.362,0],[0,1.446,0],.23,Ne),a.add(e,!0);const s=a.add(new B().oval([0,1.276,0],[.156,.136,.156],16733998,12,F,L.Signal)),i=t?jo(a.palette):null;i&&(i.root.scale.setScalar(.73),a.root.add(i.root)),a.animate(({z:o,t:n,ocean:r,x:l,weight:h,u:c,age:u})=>{const d=(1-k(.19,.48,n%2.26))*c.uLit.value;s.scale.x=s.scale.z=.034+1.44*d,d>.08&&r.light(l,o,1.41,d*h);const f=k(-1.4,2.6,o)*(1-k(4,19,o));if(a.motion.rotation.x+=.246*f,a.motion.rotation.z-=.262*f,i){const m=k(-10,-4,o),p=Math.max(0,o+8);i.flap(u,m),i.root.position.set(-.39*p,1.605+.163*p+.167*m*Math.sin(4*n),-.44*p),i.root.rotation.set(.32*m,1.59-m*.8,.24*m)}})}function i0(a){const t=new B;t.ring(F,.489,.137,14448466,Ft);for(let e=0;e<4;e++){const s=e*j/4;t.box([.483*Math.sin(s),0,.483*Math.cos(s)],[.19,.252,.294],15981249,.058,[0,s,0])}t.tube(Array.from({length:16},(e,s)=>{const i=s*j/16,o=.681+.067*Math.sin(4*i);return[Math.sin(i)*o,.076*Math.cos(4*i),Math.cos(i)*o]}),.021,11373925,48,6,L.Timber,!0);for(let e=0;e<22;e++){const s=e*1.92,i=.462+.079*Math.sin(e*5),o=i*Math.sin(s),n=i*Math.cos(s);t.rod([o,.074,n],[o,.152,n],.038,12564122,6,L.SeaStone,.021),t.ring([o,.15,n],.018,.008,Ye,Ft,L.Paint,7)}a.add(t,!0),a.animate(({age:e})=>{a.motion.rotation.y=e*.39})}function o0(a){const t=K(6328);for(let e=0;e<5;e++){const s=[16776952,16536658,4099044,16773858,14043185][e],i=new B;for(const r of[-1,1])i.extrude([[-.56,.235],[-.28,-.057],[.28,-.057],[.56,.235],[0,.117]],.019,[r*.093,0,0],s,.004,[0,Math.PI/2,-r*.39]),i.extrude([[-.24,.094],[.24,.094],[.017,.448]],.012,[r*.068,0,0],e%2?16772578:s,.002,[0,Math.PI/2,r*.18]);const o=a.add(i,!0),n=t()*1.35+e*.78;o.scale.setScalar(.78+t()*.45),a.animate(({t:r,variant:l,x:h,z:c,ocean:u,weight:d})=>{o.visible=e<3+Math.floor(l*3),o.position.set(Math.sin(e*4.257)*.87,.065*Math.sin(2.7*r+n),(e-2)*1.113),o.rotation.set(.154*Math.sin(2.4*r+e),n*.48+.32*Math.cos(r+n),.12*Math.sin(3*r+n)),(e===1||e===2)&&u.ring(h+o.position.x,c+o.position.z,.38,d*.41)})}}function n0(a){const t=new B;for(let s=0;s<7;s++){const i=.27*Math.sin(s*2.4),o=.33*Math.cos(s*2.4);t.rod([0,-.737,0],[o,.23,i],.016,3965509,6),Ja(t,o,.24+.15*Math.cos(s*4.3),i,s%2?.145:.193,s%2===1)}t.ring([0,-.394,0],.108,.044,13448244,Ft);for(const s of[-1,1])t.tube([[0,-.396,0],[s*.14,-.473,.1],[s*.28,-.648,.16]],.039,16077904,6,4);const e=a.add(t);e.rotation.set(1.37,.2,1.1),e.position.y=.098,a.animate(({t:s})=>{a.motion.rotation.y=.35*Math.sin(s*.61)+s*.18})}function a0(a){const t=new B,e=K(1817);Vo(t,e,3.83),t.tube([[0,.33,.51],[-.2,1.53,.7],[.04,2.05,.53],[.2,2.56,1.46],[.04,3.18,1.93]],.153,Vs,17,9,L.Timber);for(let s=0;s<5;s++){const i=[-.37,1.76,.54,2.79,1.96][s],o=2.16+s*.38;t.tube([[0,1.44+.28*s,.69+.19*s],[-.07,o-.34,i*.71],[0,o,i]],.088,6044720,9,7,L.Timber);for(let n=0;n<5;n++)t.oval([.34*Math.sin(n*3.7),o+.23*Math.cos(n*4),i+.56*Math.sin(n*4)],[.79,.297,.72],[2189146,3243612,5408339,7117650,4094289][n],8,[0,e()*3,.09],L.Foliage)}t.box([.56,.872,-1.13],[1.18,.29,1.46],8488855,.06),t.box([.56,1.536,-1.13],[.945,1.15,1.23],12596520,.027),t.box([1.045,1.438,-1.13],[.05,.8,.91],5717560);for(let s=-2;s<=2;s++)t.box([1.079,1.47,-1.13+s*.155],[.045,.75,.05],Si);t.extrude([[-.96,0],[-.87,.16],[0,.65],[.9,.16],[.96,0],[0,.34]],1.49,[.52,2.02,-1.13],3426902,.035,lt),t.rod([1.26,2.11,-1.13],[1.26,1.42,-1.13],.042,Ye),t.oval([1.26,1.96,-1.13],[.104,.097,.1],Si),a.add(t,!0)}function r0(a){const t=new B;for(const i of[-1,1]){t.rod([0,-2,i*1.84],[0,3.73,i*1.84],.123,Vs,9,L.Timber),t.rod([0,2.66,i*1.84],[0,3.57,i*1.09],.083,7815990,8,L.Timber);for(let o=0;o<4;o++)t.ring([0,.23+o*.061,i*1.84],.143,.028,11836275,Ft)}t.rod([0,3.58,-2.06],[0,3.58,2.06],.135,9459512,10,L.Timber),a.add(t,!0);const e=new B;for(const i of[-1,1]){for(const o of[-1,1])e.rod([0,0,i*.65],[o*.238,-2.916,i*.65],.021,13413234,6,L.Timber);e.ring([0,0,i*.65],.157,.038,Ne,lt)}e.box([0,-2.884,0],[.55,.116,1.529],12350019,.023,F,L.Timber);const s=a.add(e,!0);s.position.y=3.58,a.animate(({t:i,u:o})=>{s.rotation.z=.22*Math.sin(i*1.72)+.032*o.uWind.value.x+.061*Math.cos(i*.57)})}function l0(a){for(const t of[13185581,3377514]){const e=new B;e.box([0,2.662,0],[1.53,.17,1.48],t,.069),e.box([0,2.462,0],[1.334,.26,1.294],15984831,.021,F,L.Lamp),e.box([0,.08,0],[1.31,.55,1.31],t,.028),e.box([-.53,1.43,0],[.113,2.05,1.27],3169377);for(const i of[-1,1]){for(const o of[-1,1])e.box([.62*i,1.36,.62*o],[.117,2.54,.117],t,.017);for(let o=0;o<5;o++)e.box([0,.35+o*.497,.62*i],[1.24,.065,.075],t),e.box([.62*i,.35+o*.497,0],[.066,.061,1.23],t);e.box([0,1.4,.62*i],[.055,2.1,.059],t),e.box([.622,1.4,.31*i],[.063,2.1,.06],t)}fh(e,[-.28,1.27,0]),e.tube([[.681,.9,-.49],[.77,.93,-.49],[.77,1.32,-.49],[.681,1.35,-.49]],.023,Si,9,6,L.Metal),e.tube([[.677,2.45,-.192],[.691,2.53,-.105],[.691,2.53,.103],[.677,2.45,.19]],.041,t,10,7);const s=a.add(e,!0);a.animate(({variant:i})=>{s.visible=i<.5==(t===13185581)})}a.animate(({t})=>{a.motion.rotation.y=.34+.016*Math.sin(t)})}function c0(a){const t=new B;t.box([0,-.52,0],[1.82,1.01,4.21],11163706,.183,F,L.Enamel),t.extrude([[-1.64,-.22],[-.824,.68],[.78,.67],[1.53,-.21]],1.578,[0,0,0],3490903,.083,lt),t.box([0,.68,0],[1.725,.171,2.11],12218697,.081);for(const s of[-1,1]){for(const i of[-1,1])t.rod([s*.83,-.1,i*1.593],[s*.804,.687,i*.84],.063,9913130,7),t.ring([s*.88,-.887,1.249*i],.26,.124,2107194,lt);t.box([s*.844,.274,0],[.091,.758,.124],8732464),t.oval([s*.987,.034,-1.266],[.194,.12,.079],8014137,8),t.rod([s*.737,.81,-.966],[s*.737,.81,.966],.04,6701366)}for(let s=0;s<25;s++)t.oval([Math.sin(7*s)*.682,.763,.763*Math.cos(11*s)],[.047+.054*Math.cos(s)**2,.008,.098],s%2?8602671:10309163,6);a.add(t,!0).rotation.set(.146,-.58,-.063)}function h0(a){const t=new B;t.rod([0,-2,0],[0,3.8,0],.127,10050362);for(let s=0;s<6;s++)t.rod([0,s*.34,0],[0,s*.34+.174,0],.136,s%2?14265405:Ne);t.plate([0,3.5,0],[.93,2.25,.32],.44,3883591,lt);const e=[];for(let s=0;s<3;s++){const i=2.844+s*.65;if(t.ring([.21,i,0],.21,.05,1252907,lt),t.oval([.214,i,0],[.081,.195,.195],2896188,10),t.box([.265,i+.26,0],[.398,.058,.568],4539460,.028),s!==1){const o=a.add(new B().oval(F,[.115,.195,.195],s===0?16329766:4325271,12,F,L.Signal));o.position.set(.257,i,0),e.push(o)}}a.add(t,!0),a.motion.rotation.z=-.119,a.animate(({z:s,weight:i,ocean:o,x:n})=>{const r=k(-3,-1.55,s);e[0].scale.setScalar(1.001-r),e[1].scale.setScalar(.001+r),o.light(n,s,3.68,.27*i)})}function u0(a){const t=new B;t.lathe(F,[[0,-1],[.28,-.73],[.29,.43],[.401,.46],[.44,.55],[.422,1.63],[.46,1.69],[.525,1.71],[.52,1.83],[.25,1.95],[0,1.985]],15149082,F,L.Enamel,22),t.plate([.417,1.42,0],[.56,.119,.043],.028,3284512,lt),t.box([.477,1.51,0],[.19,.067,.554],13770266,.023),t.box([.431,.714,0],[.042,.317,.325],Ye);for(const e of[1.14,1.232])t.box([.436,e,0],[.031,.051,.315],Ye);t.box([.437,1.06,0],[.034,.164,.052],Ye);for(const e of[.47,1.65])t.ring([0,e,0],.417,.027,11609882,Ft);a.add(t,!0)}function d0(a){const t=new B;Vo(t,K(619),2.74),a.add(t);const e=new B;e.extrude([[-2.72,.17],[-1.4,-.56],[1.47,-.49],[2.21,.046],[2.46,.34],[.28,.16]],1.61,F,3434893,.085,lt),e.box([0,.23,0],[1.68,.14,4.43],12943698,.057),e.rod([0,.09,0],[0,5.23,0],.078,Vs,8,L.Timber,.043),e.rod([0,.91,0],[0,.93,1.96],.045,Vs,9,L.Timber),e.tube([[0,5,0],[.08,3.53,1.03],[0,.33,2.19]],.017,Ne,12,5);const s=a.add(e,!0);s.position.y=.765,s.rotation.set(.161,.361,-.41);const i=new B;i.extrude([[0,4.97],[0,.891],[.51,1.12],[.25,1.83],[.66,1.23],[.86,1.33],[.531,2.056],[1.17,1.418],[1.73,1.34]],.037,F,16772553,.008,[0,-Math.PI/2,0]),i.extrude([[-.15,4.244],[-1.16,1.089],[-.64,1.51],[-.345,1.2],[-.118,1.63]],.031,F,15708789,.009,[0,-Math.PI/2,0]);const o=a.add(i,!1,s);a.animate(({t:n,u:r})=>{o.rotation.y=.14*Math.sin(2*n)+.051*Math.sin(4.3*n)+.065*r.uWind.value.x,o.rotation.z=.037*Math.cos(2.45*n)})}function f0(a){const t=new B;t.rod([0,-2.54,0],[0,6.39,0],.187,8867891,9,L.Timber,.11);for(let e=0;e<13;e++)t.rod([0,e*.327+.78,0],[0,e*.327+.83,(e%2?1:-1)*.361],.023,6702647,6,L.Metal);for(const e of[5.33,6.01]){t.box([0,e,0],[.152,.147,2.515],Vs,.014);for(const s of[-1,1]){for(const i of[.66,1.06])t.lathe([0,e,s*i],[[.043,0],[.047,.11],[.116,.152],[.067,.215],[.075,.27],[0,.27]],13228751,F,L.Pearl,8);t.rod([0,e-.56,0],[0,e,s*.84],.043,4601908,6)}}t.tube([[0,6.241,-1.076],[.34,5.84,-2.316],[.48,5.388,-3.921],[.71,5.238,-5.017],[.77,5.44,-6.22],[.512,3.21,-6.43]],.03,Ne,20,6),t.tube([[0,5.53,1.07],[.03,5.22,2.34],[.13,4.665,3.38],[.124,3.195,3.93]],.03,Ne,14,6),a.add(t,!0),a.motion.rotation.x=.191;for(let e=0;e<4;e++){const s=jo(a.palette);s.root.scale.setScalar(.387),s.root.position.set(.412+.087*e,5.779-.227*e+.04*e*e,-2.79-e*.831),s.root.rotation.y=1.55+e*.349,s.flap(0,0),a.motion.add(s.root),a.animate(({t:i})=>{s.root.rotation.x=.15*Math.sin(i*2+e)})}}function p0(a){const t=new B;t.box([-.14,-.07,0],[1.83,.32,2.37],6383734,.043),t.box([0,1.194,0],[1.049,2.207,1.476],12986919,.075,F,L.Enamel),t.box([.52,1.67,0],[.051,1.014,1.34],16772044,.019,F,L.Lamp);for(let e=0;e<3;e++){const s=1.292+e*.332;for(let i=0;i<7;i++){const o=(i-3)*.172;t.rod([.599,s,o],[.599,s+.187,o],.067,[15354148,4680083,16756273,9222730][(i+e)%4],8,L.Enamel),t.rod([.599,s+.082,o],[.599,s+.124,o],.069,Ye,8),t.oval([.639,s-.029,o],[.031,.022,.041],6212603,7,F,L.Signal)}t.box([.578,s-.06,0],[.148,.051,1.264],10724776)}t.box([.556,.484,0],[.074,.315,1.085],2173748,.024),t.box([.563,.895,-.38],[.087,.33,.43],Ne,.021),t.box([.609,.958,-.38],[.027,.083,.271],6158251,0,F,L.Signal),a.add(t,!0),a.animate(({x:e,z:s,u:i,ocean:o,weight:n})=>{o.light(e,s,1.92,i.uLit.value*n)})}function m0(a){const t=new B;for(const e of[-1,1])t.rod([0,-1.54,1.4*e],[0,3.291,e*1.24],.16,qi,12,L.Enamel,.118),t.rod([0,-.4,1.377*e],[0,.494,e*1.344],.187,Ne),t.rod([.8,-.8,e*1.953],[.8,1.05,e*1.953],.113,7965076,7,L.SeaStone),t.lathe([.8,1,e*1.953],[[.31,0],[.21,.16],[.15,.184],[.15,.45],[.32,.46],[.12,.61],[.06,.72],[0,.75]],6582910,F,L.SeaStone,6),t.oval([.924,1.314,e*1.953],[.08,.119,.11],16764266,8,F,L.Lamp);t.box([0,2.495,0],[.19,.152,3.718],qi),t.box([0,3.148,0],[.356,.223,3.742],qi),t.box([0,2.826,0],[.213,.783,.395],Si,.021),t.extrude([[-2.23,.13],[-1.214,0],[1.214,0],[2.23,.13],[2.33,.38],[1.08,.244],[-1.08,.244],[-2.33,.38]],.53,[0,3.19,0],2567744,.026,lt),t.tube([[.15,2.293,-1.31],[.15,2.037,-.64],[.15,1.948,0],[.15,2.037,.64],[.15,2.293,1.31]],.061,14069603,22,7);for(let e=-2;e<=2;e++)t.extrude([[0,0],[.135,0],[.064,-.156],[.163,-.157],[.054,-.341],[-.049,-.324],[.017,-.208],[-.077,-.202]],.026,[.14,1.969+.047*e*e,e*.463],Ye,0,lt);a.add(t,!0)}function v0(a,t){const e=new qo(a,{...Mi,...Ci}[t]),s=t in Mi;return e.animate(({t:o,variant:n,ocean:r,x:l,z:h,weight:c})=>{const u=o*1.83+n*6;e.motion.position.y=s?.087*Math.sin(u):0,s?e.motion.rotation.set(.104*Math.cos(u),n*2.62,.093*Math.sin(u*.74)):e.motion.rotation.y=n*.68-.34,r.ring(l,h,s?.63:t==="pineIsland"||t==="castaway"?2.71:.87,c*.68)}),{beaconBuoy:o=>Pn(o,!1),gullBuoy:o=>Pn(o,!0),lifebuoy:i0,origami:o0,bouquet:n0,pineIsland:a0,swing:r0,phoneBox:l0,rustCar:c0,semaphore:h0,postbox:u0,castaway:d0,wirePole:f0,soda:p0,tideGate:m0}[t](e),e}const $o={artistBottle:"画家的漂流瓶",whaleCloud:"天空之鲸",lunarRail:"月亮列车",openFrame:"海上的绘画",stowaway:"偷偷跟来的星星"},g0=1652357,cr=16763475;function x0(a){const t=new B;t.lathe(F,[[0,-.48],[.208,-.443],[.228,-.398],[.23,.163],[.217,.227],[.105,.311],[.104,.491],[.124,.512],[.117,.568],[.084,.576]],16772234,Ft,L.Pearl,22);const e=a.add(t),s=new Y({transparent:!0,depthWrite:!1,vertexShader:`varying vec3 vN,vEye;void main(){
      vec4 pos=modelViewMatrix*vec4(position,1.);
      vN=normalMatrix*normal;vEye=-pos.xyz;gl_Position=projectionMatrix*pos;}`,fragmentShader:`varying vec3 vN,vEye;void main(){
      vec3 n=normalize(vN);
      float edge=1.-clamp(dot(n,normalize(vEye)),0.,1.);
      float band=smoothstep(.84,.97,dot(n,normalize(vec3(.24,.86,.43))));
      gl_FragColor=vec4(vec3(1.,.824,.362)+.42*band,.135+.56*edge+.34*band);}`});e.material=s,e.renderOrder=4,a.release(()=>s.dispose());const i=new B;i.rod([0,0,.462],[0,0,.68],.095,11497274,11,L.Timber,.116),i.rod([0,0,-.364],[0,0,.191],.149,g0,19,L.Signal);for(const n of[-.352,.173,.416,.461])i.ring([0,0,n],n>.21?.112:.147,.013,cr,F,L.Signal);i.tube(Array.from({length:32},(n,r)=>{const l=r*.43;return[.151*Math.cos(l),.151*Math.sin(l),-.257+.011*r+.052*Math.sin(r*.741)]}),.011,8829950,40,5,L.Signal);for(let n=0;n<11;n++){const r=2.39*n;i.oval([.151*Math.cos(r),.151*Math.sin(r),-.288+.04*n],[.02,.02,.022],16767831,7,F,L.Signal)}a.add(i),a.motion.scale.setScalar(1.68);const o=Ss(1);a.motion.add(o.mesh),a.release(()=>o.dispose()),a.animate(({t:n,ocean:r,x:l,z:h,weight:c})=>{a.motion.position.y=.179+.081*Math.sin(2*n),a.motion.rotation.set(-.32+.173*Math.sin(2.79*n),.46+.21*Math.cos(n),.26*n),o.begin(n),o.add(0,0,-.041,.58+.064*Math.sin(n*3)),o.end(),r.ring(l,h,.496,.73*c),r.light(l,h,.47,.65*c)})}function y0(a){const t=new B,e=K(10292),s=(n,r,l,h)=>{t.oval([n,r,l],[h*.934,h*.846,h*1.17],16777215,9,[e()*.46,e()*.46,e()*.46])};for(let n=0;n<21;n++){const r=-26+n*2.58,l=2.51+6.3*Math.exp(-((r+10)**2)/219);s(0,Math.sin(r*.13)*2.5,r,l);for(let h=0;h<5;h++){const c=h*1.257+e()*.58;s(Math.cos(c)*l*.63,Math.sin(r*.13)*2.5+Math.sin(c)*l*.63,r,l*(.26+.28*e()))}}for(const n of[-1,1])for(let r=0;r<11;r++)s(.69*r*n,1.55+r*.95,22.1+r*.71,3.66-.223*r),s(.83*r*n,-4.43-r*.95,-6.7+r*.69,3.07-.193*r);for(let n=0;n<7;n++)s(0,5.93+1.43*n,-15+.39*n,1.21+.062*n);for(let n=0;n<12;n++)s(e()*3,15+e()*2.56,-12+e()*8,1.34+e());const i=a.add(t),o=new Y({transparent:!0,uniforms:{amount:{value:0},day:a.palette.u.uDay,sun:a.palette.u.uLight},vertexShader:`varying vec3 N,P;
    void main(){P=position;N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N,P;uniform vec3 sun;uniform float day,amount;
    void main(){
      vec3 n=normalize(N);
      float light=dot(n,sun)+.37*n.y+.045*P.y;
      float brush=sin(1.7*P.z+sin(P.y*3.))*.46+cos(1.1*P.y-P.x*.47)*.36;
      float l=.24*smoothstep(-.43,-.35,light+brush*.19)+.53*smoothstep(-.1,.03,light)+.23*smoothstep(.53,.59,light);
      vec3 tint=mix(vec3(.419,.438,.717),vec3(1.,.852,.715),l);
      tint=mix(tint,vec3(1.,.973,.963),day*.47*l);
      float cut=amount*1.44-.01*(P.z+30.)-.21*brush;
      float alpha=smoothstep(.0,.53,cut)*smoothstep(.0,.41,amount);
      if(alpha<.013)discard;
      gl_FragColor=vec4(tint,alpha);
    }`});i.material=o,i.layers.set(0),a.release(()=>o.dispose()),a.animate(({t:n,age:r,length:l,weight:h,u:c})=>{const u=r/l;o.uniforms.amount.value=h,i.position.set(-169+c.uWind.value.x*r*.47,27+4.2*Math.sin(Math.PI*u),-44+99*u),i.rotation.set(-.112+.078*Math.sin(1.34*u),.087,.055*Math.sin(.51*n))})}function w0(a){const t=new B;for(let s=0;s<4;s++){const i=(s-1.5)*8.12;t.box([0,1.711,i],[1.742,2.4,7.91],11128315,.269,F,L.Signal),t.box([0,2.997,i],[1.663,.192,7.66],13891071,.057,F,L.Signal);for(const o of[-1,1]){t.box([o*.88,1.374,i],[.04,.14,7.683],5276106,0,F,L.Signal);for(let n=-3;n<=3;n++)t.plate([o*.892,2.146,i+n*1.038],[.813,.798,.085],.079,16772500,lt,L.Signal);t.rod([-.573,.409,i+o*2.759],[.543,.409,i+o*2.759],.346,7637684,10,L.Signal),t.box([0,1.632,i+o*3.98],[1.509,1.86,.17],6847394)}}t.oval([0,1.923,-16.158],[.638,.39,.29],16772756,9,F,L.Signal),a.add(t);const e=Ss(5);a.motion.add(e.mesh),a.release(()=>e.dispose()),a.animate(({t:s,age:i,length:o,weight:n,u:r,ocean:l})=>{const h=at(-r.uSun.value.z*54,-29,29),c=h+(i/o-.5)*188;a.motion.position.set(-132,1.22+.29*Math.cos(s*1.16)-9*(1-n),c),a.motion.rotation.y=Math.PI,e.begin(s);for(let u=-2;u<=2;u++)e.add(0,2,u*6.112,5.14*n);e.end(),r.uLunarRail.value.set(h,n),l.light(-132,c,6,.73*n)})}function b0(a){const t=new B;for(const[e,s,i]of[[0,.59,6832680],[.16,.415,12684085],[.37,.173,15910495],[-.33,.16,9261863]])for(const o of[-1,1])t.box([e,6.17+o*(5.32-e),0],[.63,s,17.84-2*e],i,.059,F,L.Metal),t.box([e,6.17,o*(8.76-e)],[.64,10.65-2*e,s],i,.064,F,L.Metal);for(const e of[-1,1]){t.box([-.073,-.27,e*7.61],[.61,3.59,.641],5257524,.041);for(const s of[-1,1]){const i=6.17+s*5.27,o=e*8.62;t.ring([.731,i,o],.369,.11,cr,lt,L.Pearl);for(let n=0;n<6;n++)t.oval([.56,i-s*.092*n,o-e*(.52+n*.212)],[.11,.278,.11],14989400,8,[e*s*.76,0,0])}}a.add(t,!0),a.animate(({t:e})=>{a.motion.rotation.set(.03,-.172,.017*Math.cos(e*.71))})}function M0(a){const t=Wo(),e=Ss(9);a.motion.add(t,e.mesh),a.release(()=>{t.material.dispose(),e.dispose()});const s=new R,i=(o,n)=>{const r=k(0,2.91,o)*(1-k(n-3.13,n,o));return s.set(3.53+.47*Math.sin(2.13*o),3.83+.61*Math.sin(o*1.86),-1.43+1.863*Math.cos(o*.87)).lerp(Us,1-r)};a.animate(({age:o,length:n,t:r,weight:l,ocean:h})=>{t.position.copy(i(o,n));const c=(.27+.052*Math.sin(4.017*r))*l;t.scale.set(.84*c,1.46*c,.92*c),t.rotation.set(.173*Math.sin(o),.33*Math.cos(r*1.14),.16*Math.sin(o*2)),e.begin(r),e.add(t.position.x,t.position.y,t.position.z,c*3.8);for(let u=1;u<=8;u++)i(o-u*.061,n),e.add(s.x,s.y-.037*u,s.z+.11*u,c*(1-u/10));e.end(),h.light(t.position.x,t.position.z,2.26,.566*l)})}function S0(a,t){const e=new qo(a,$o[t]);return{artistBottle:x0,whaleCloud:y0,lunarRail:w0,openFrame:b0,stowaway:M0}[t](e),e}function k0(a){const t=29.530588853,s=((a-Date.UTC(2e3,0,6,18,14))/864e5%t+t)%t;return Math.abs(s-t*.5)<1.08}const z0={...Mi,...Ci,...Go,...$o},li={float:[8,18],swim:[20,45],shore:[35,75],rare:[180,480],secret:[900,2400]},_n=a=>Object.keys(a),A0=a=>a[Math.floor(Math.random()*a.length)],ss=a=>li[a][0]+Math.random()*(li[a][1]-li[a][0]),Cn=a=>a==="whaleCloud"||a==="stowaway"||a==="lunarRail"?"sky":a in Ci||a==="openFrame"||a==="whaleSpout"||a==="seaLions"?"shore":"near",T0={wirePole:8,castaway:6,pineIsland:6,openFrame:14,whaleSpout:16,jellies:3,whaleShark:6,mantaRay:4,seaLions:4};class P0{constructor(t){y(this,"root",new W);y(this,"pool",new Map);y(this,"runs",[]);y(this,"due",{float:ss("float"),swim:ss("swim"),shore:ss("shore"),rare:ss("rare"),secret:ss("secret")});y(this,"previous",{});y(this,"gap",0);this.palette=t,this.root.name="海岸小景"}get near(){return this.runs.some(t=>t.lane==="near")}get shore(){return this.runs.some(t=>t.lane==="shore")}get sky(){return this.runs.some(t=>t.lane==="sky")}get playing(){return this.runs.some(t=>t.debug)}acquire(t){let e=this.pool.get(t);if(!e){const s=t in $o?S0(this.palette,t):t in Go?s0(this.palette,t):v0(this.palette,t);$t(s.root),e={sketch:s,kind:t,lane:Cn(t),setDetail:Jt(s.root)},this.root.add(s.root),this.pool.set(t,e)}return e}start(t,e,s=!0){const i=this.acquire(t),o=Math.random(),n=i.lane==="shore",r=t==="whaleSpout"?-62:t==="mantaRay"?11.8:t==="flyingFish"?11.74:i.lane==="sky"?0:n?-14.6-o*9.4:13.18+o*2.14,l=i.lane==="sky"?15.6:t==="whaleSpout"?15.3:t==="plankton"?12:n?11.68:8.43;this.runs.push({...i,origin:e+(n?49:31.5),age:0,length:l,x:r,variant:o,debug:s,exit:0}),this.root.visible=i.sketch.root.visible=!0,this.gap=3.66}options(t,e,s){const i=e.phase==="night",o=[];return t==="secret"?(o.push("openFrame"),e.unlocked&&o.push("artistBottle"),s==="clear"&&(e.phase==="sunset"&&o.push("whaleCloud"),i&&k0(e.utc)&&o.push("lunarRail"),i&&e.starry&&e.unlocked&&o.push("stowaway"))):t==="rare"?(o.push("whaleSpout","sardines"),s==="clear"&&!i&&Math.random()<.28&&o.push("whaleShark")):t==="swim"?(o.push("mantaRay","oceanTurtle","flyingFish","otter"),i?o.push("jellies","plankton"):(s==="clear"||s==="cloudy")&&o.push("seaLions")):o.push(..._n(t==="float"?Mi:Ci)),o.filter(n=>n!==this.previous[t]||o.length===1)}tick(t,e,s,i,o,n,r,l,h,c){const u=this.palette.u;u.uPlankton.value=u.uShoal.value.z=u.uLunarRail.value.y=0,this.gap-=t;for(const d of _n(li))this.due[d]-=t;if(o&&u.uIce.value<.11&&this.gap<=0&&!this.playing)for(const d of["secret","rare","swim","shore","float"]){if(this.due[d]>0)continue;const f=this.options(d,i,s).filter(p=>{const v=Cn(p);return v==="near"?!n&&!this.near:v==="sky"?!r&&!this.sky:i.middle&&!this.shore});if(!f.length)continue;const m=A0(f);this.start(m,e,!1),this.previous[d]=m,this.due[d]=ss(d);break}for(let d=this.runs.length-1;d>=0;d--){const f=this.runs[d],{sketch:m,lane:p,kind:v,length:g,x,variant:b}=f,w=f.age+=t;(!f.debug&&(i.remaining<1.9||u.uIce.value>.29||p==="shore"&&!i.middle)||f.exit>0)&&(f.exit+=t);const M=f.debug?w*X:e-f.origin+(p==="shore"?49:31.5),S=p==="sky"?0:M-(p==="shore"?49:31.5);if(w>=g||f.exit>=1.77){m.root.visible=!1,this.runs.splice(d,1);continue}const A=ph(w,g)*(1-k(0,1.77,f.exit));f.setDetail(c.detail);const z=p==="sky"?0:T0[v]??(p==="shore"?5.58:2.94);m.root.position.set(x,-(1-A)*z,S),m.step({age:w,length:g,t:u.uTime.value,dt:t,distance:M,travel:e,x,z:S,variant:b,weight:A,u,ocean:l,effects:h,q:c})}}reset(){for(const e of this.runs)e.sketch.root.visible=!1;this.runs.length=0,this.gap=2.82;const t=this.palette.u;t.uPlankton.value=t.uShoal.value.z=t.uLunarRail.value.y=0}dispose(){for(const t of this.pool.values())t.sketch.dispose()}}const _0={bottle:"漂流瓶",timber:"漂木与树桩",dolphins:"海豚追车",jet:"穿云客机",...z0},_t=(a,t)=>a+Math.random()*(t-a);function C0(a){const t=new Y({uniforms:{uDay:a.u.uDay},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 n,eye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n,eye;
      uniform float uDay;
      void main(){
        vec3 N=normalize(n);
        float rim=pow(1.-clamp(dot(N,normalize(eye)),0.,1.),2.);
        float gleam=smoothstep(.89,.955,dot(N,normalize(vec3(.18,.72,.69))));
        vec3 color=mix(vec3(.047,.72,.62),vec3(.81,1.,1.),rim+gleam);
        gl_FragColor=vec4(color*(.39+.61*uDay),min(.95,.33+.67*rim+gleam));
      }`}),e=et("bottle",a,{outline:!1,shadow:!1});e.material=t,e.renderOrder=4;const s=et("letter",a,{outline:!1});e.add(s),e.scale.setScalar(1.32);const i=et("driftwood",a),o=et("stump",a),n=new W;n.add(e,i,o),n.visible=!1;let r=0,l=0,h=0,c=0;return{group:n,glass:t,start(u,d,f){r=d+(f?7:27),l=0,h=_t(-.8,.8),c=_t(16.3,19.4),e.visible=u,i.visible=o.visible=!u,n.visible=!0},tick(u,d,f){l+=u;const m=d-r;if(m>46||l>24){n.visible=!1;return}const p=k(0,.61,l)*(1-Math.max(k(33,46,m),k(21.3,24,l)));n.position.set(c+.31*Math.sin(l+h),.071*Math.sin(2.44*l+h)-2.84*(1-p),m),e.visible?(e.position.y=.085,e.rotation.set(-.22+.16*Math.sin(3.1*l),h+.18*Math.cos(.94*l),.22*Math.cos(2*l)),f.ring(n.position.x,m,.32,.64)):(i.position.set(-.82,-.018,2.6),i.rotation.set(.094*Math.cos(2*l),h-.35,.08*Math.sin(2.37*l)),o.position.set(1.21,-.124-.083*Math.cos(2*l),-2.4),o.rotation.set(.093*Math.sin(l),-h,.132+.09*Math.cos(1.4*l)),f.ring(n.position.x-.82,m+2.6,.54,.61),f.ring(n.position.x+1.21,m-2.4,.81,.78))}}}function L0(a){const t=et("porpoise",a,{outline:!1}).geometry,e=t.getAttribute("position"),s=new Uint16Array(e.count*4),i=new Float32Array(e.count*4),o=[-1.1,-.4,.29,.96,1.49];for(let h=0;h<e.count;h++){const c=e.getZ(h);let u=0;for(;u<o.length-2&&c>o[u+1];)u++;const d=k(o[u],o[u+1],c);s[h*4]=u,s[h*4+1]=u+1,i[h*4]=1-d,i[h*4+1]=d}t.setAttribute("skinIndex",new nt(s,4)),t.setAttribute("skinWeight",new nt(i,4));const n=new W;n.visible=!1;const r=Array.from({length:5},(h,c)=>{const u=new W,d=o.map((m,p)=>{const v=new Po;return v.position.z=m-(p?o[p-1]:0),v});d.forEach((m,p)=>(p?d[p-1]:u).add(m)),u.updateMatrixWorld(!0);const f=new _o(d);for(const m of[!1,!0]){const p=new Co(t,m?a.materials.ink:a.materials.paint);p.name=m?"轮廓":"海豚",p.frustumCulled=!1,p.bind(f,new Q),m?p.renderOrder=1:p.layers.enable(De),u.add(p)}return n.add(u),u.scale.setScalar([1,.89,.73,.95,.84][c]),{root:u,skeleton:f,bones:d,phase:0,period:0,lastY:-1,crest:0}});let l=0;return{group:n,start(h){n.visible=!0,l=h?2.75:0;for(const[c,u]of r.entries())u.phase=c*.97+_t(-.31,.31),u.period=_t(2.35,3.04),u.crest=_t(1.52,2.27)*u.root.scale.x,u.lastY=NaN},tick(h,c,u,d,f){if(l+=h,l>13){n.visible=!1;return}const m=k(0,1.81,l)*(1-k(10.14,12.8,l));for(let p=0;p<r.length;p++){const v=r[p],g=v.root;if(g.visible=p<3+Math.min(f.detail,2),!g.visible)continue;const x=j*l/v.period-v.phase,b=15.86+1.35*p+.49*Math.sin(.93*l+v.phase),w=26-5.21*l+p%3*4.85+Math.sin(x*.5)*.24,M=-1.85+m*((v.crest+.64)*Math.cos(x)+1.21),S=-m*(v.crest+.64)*Math.sin(x)*j/v.period;g.position.set(b,M,w),g.rotation.set(Math.atan2(S,X+5.21),-.036*Math.cos(.93*l+v.phase),.135*Math.sin(x+.7),"YXZ"),v.bones.forEach((A,z)=>{const T=(1-k(-.48,.7,M))*.78+.22;A.rotation.x=.041*z*Math.sin(x-.46*z)+T*.093*z*Math.sin(x*3-.92*z)}),v.lastY*M<0&&f.particles>0&&d.splash(b,w+(S>0?.82:-.86),c,S>0?.22:.36,1,S>0?1:-1),v.lastY=M,Math.abs(M)<.77&&u.ring(b,w,.63+.23*Math.sin(x),.89)}},dispose(){for(const h of r)h.skeleton.dispose()}}}function R0(a){const t=new W,e=et("egretJet",a,{outline:!1,shadow:!1});t.visible=!1,e.scale.setScalar(.5),t.add(e);const s=new R,i=new R,o=new Y({transparent:!0,depthWrite:!1,uniforms:{day:a.u.uDay,age:{value:0}},vertexShader:`
      varying float along;
      void main(){
        along=uv.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float along;
      uniform float day,age;
      void main(){
        float strength=smoothstep(0.,.08,along)*(1.-smoothstep(.11,1.,along));
        strength*=smoothstep(.0,.45,age-1.6*along);
        gl_FragColor=vec4(vec3(.94,.976,1.)*(.42+.58*day),strength*.54);
      }`}),n=new Ds(.94,.15,69,9,1,!0);for(const h of[-1,1]){const c=new $(n,o);c.position.set(h*5.931,-2.246,33.33),c.rotation.x=Math.PI/2,e.add(c)}let r=0,l=0;return{group:t,start(h,c){return c!=="clear"&&c!=="cloudy"||!h.launchPoint(s)?!1:(t.visible=!0,r=l=0,e.position.copy(s),o.uniforms.age.value=0,i.set(at((-s.x-57)*.092,11,23),1.23,-_t(34,40)),!0)},tick(h,c){r+=h,(c||l>0)&&(l+=h);const u=k(0,2.28,l);if(e.position.copy(s).addScaledVector(i,r),e.position.y+=117*u,e.position.z-=154*u,e.position.z<-313||e.position.x>-32||l>2.33){t.visible=!1;return}e.rotation.set(Math.atan2(i.y,Math.hypot(i.x,i.z)),-Math.atan2(i.x,-i.z),.17*Math.sin(.62*r-.57),"YXZ"),e.rotation.x+=.39*u,o.uniforms.age.value=(r+.12)*(1-k(.3,1.69,l))},dispose(){o.dispose()}}}class I0{constructor(t){y(this,"root",new W);y(this,"life");y(this,"floats");y(this,"pod");y(this,"jet");y(this,"selectDetail");y(this,"floatIn",_t(6,11));y(this,"podIn",_t(20,40));y(this,"jetIn",_t(34,62));y(this,"nextBottle",Math.random()<.5);this.palette=t,this.life=new P0(t),this.floats=C0(t),this.pod=L0(t),this.jet=R0(t),this.root.name="沿途偶遇",this.root.add(this.floats.group,this.pod.group,this.jet.group,this.life.root),$t(this.root),this.selectDetail=Jt(this.root)}get middle(){return this.life.shore}reset(){for(const t of this.root.children)t.visible=!1;this.life.reset(),this.life.root.visible=!0,this.floatIn=_t(13,28),this.podIn=_t(20,40),this.jetIn=_t(34,62)}show(t,e,s,i){if(t==="jet"){if(!this.jet.start(s,i))return!1;this.life.reset(),this.floats.group.visible=this.pod.group.visible=!1,this.jetIn=_t(80,149)}else this.reset(),t==="dolphins"?this.pod.start(!0):t==="bottle"||t==="timber"?this.floats.start(t==="bottle",e,!0):this.life.start(t,e);return!0}update(t,e,s,i,o,n,r,l,h){this.selectDetail(l.detail);const c=this.palette.u,u=c.uIce.value<.15,d=e==="clear"||e==="cloudy";this.life.tick(t,s,e,h,i,this.floats.group.visible||this.pod.group.visible,this.jet.group.visible,n,r,l),this.floatIn-=t,this.podIn-=t,this.jetIn-=t,i&&!this.life.playing&&!this.life.near&&!this.life.sky&&!this.floats.group.visible&&!this.pod.group.visible&&!this.jet.group.visible&&(this.podIn<=0&&u&&c.uRain.value+c.uSnow.value<.32?(this.pod.start(!1),this.podIn=_t(59,104)):this.jetIn<=0&&d&&c.uDeck.value<.18?this.jetIn=this.jet.start(o,e)?_t(80,149):8:this.floatIn<=0&&u&&(this.floats.start(this.nextBottle,s,!1),this.nextBottle=!this.nextBottle,this.floatIn=_t(27,51))),this.floats.group.visible&&this.floats.tick(t,s,n),this.pod.group.visible&&this.pod.tick(t,s,n,r,l),this.jet.group.visible&&this.jet.tick(t,!d||h.remaining<2.55)}dispose(){this.life.dispose(),this.floats.glass.dispose(),this.jet.dispose(),this.pod.dispose()}}const hr={gate:"海上鸟居",boats:"渔船群",ruins:"半沉遗迹",lighthouse:"白岬灯塔",mart:"海上便利店",cruise:"白浪号邮轮",wreck:"废弃旧电车"},ur={gate:12,boats:12,ruins:12,lighthouse:11,mart:12,cruise:42,wreck:16};function E0(a){const t=new W,e=[];t.add(et("gate",a,{outline:!1})),t.position.set(-31.2,0,0),t.rotation.y=2.055;for(const s of[-1,1])for(const i of[-2.029,0,2.029]){const o=new R(4.479*s,0,i).applyQuaternion(t.quaternion).add(t.position);e.push([o.x,o.z,i?.29:.68])}return{group:t,contacts:e}}function D0(a,t){const e=new W,s=[],i=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],o=Math.floor(t()*3);return i.forEach(([n,r,l],h)=>{const c="boat"+(h+o)%3,u=new W,d=Wa(a,[16729372,16762706,15614790][h],.923,!1);d.position.set(0,4.529,Pi(c).flagZ),u.add(et(c,a,{outline:!1}),d),u.position.set(n,r,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const m of[-1.89,0,1.89])s.push([n+Math.sin(u.rotation.y)*m*f,l+Math.cos(u.rotation.y)*m*f,(m?.947:1.154)*f]);e.add(u)}),{group:e,contacts:s,update:dr(e)}}function dr(a){return t=>a.children.forEach((e,s)=>{const i=1.215*t+e.position.x*.374-e.position.z*.283,o=.772*t+s*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(i)+.049*Math.sin(o),e.rotation.z=.047*Math.cos(i-.21)+.015*Math.cos(o+.42),e.rotation.x=.032*Math.sin(i+.834)+.014*Math.sin(o)})}function N0(a,t){const e=new W,s=new B,i=new mt,o=[];for(let n=0;n<2;n++){const r=-21.211-n*6.201;s.box([r,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],L.SeaStone);const l=n?2:4;for(let h=0;h<5;h++){const c=(h-2)*4.116,u=h<l,d=u?0:t()<.53?1:2;i.add("column"+d,[r,0,c],[1,u?1:.78+.425*t(),1],Math.PI/2),o.push([r,c,.857]),u&&i.add(h+1<l?"arch1":"arch0",[r,4.321,c+2.058],[1,1,1],Math.PI/2)}}for(let n=0;n<18;n++)s.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],L.SeaStone);return e.add(i.build(a,{name:"楔石回廊",outline:!1}),s.build(a,{outline:!1})),{group:e,contacts:o}}function F0(a,t,e){const s=new W,i=[],o=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(s.position.x=o,t==="mart"){s.add(et("tideMart",a,{outline:!1}));for(const r of[-1,1]){const l=et("martDoor",a,{outline:!1});l.position.z=r*.572,l.name="入口"+r,s.add(l);for(let h=-2;h<=2;h++)i.push([o+(r>0?5.46:-4.5),h*4.25,.266])}const n=new mt().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);s.add(n.build(a,{outline:!1}))}else if(t==="lighthouse"){s.add(et("beacon",a,{outline:!1}));for(let n=0;n<14;n++){const r=n*2*Math.PI/14;i.push([o+6.07*Math.cos(r),6.07*Math.sin(r),1.147])}}else if(t==="wreck"){const n=et("oldBlue",a),r=e()<.5?-1:1;n.position.set(0,-1.91,0),n.rotation.set(r*.132,-.39-e()*.37,r*.283,"YXZ"),s.add(n);const l=new B;for(const h of[-1,1]){const c=-h*9.6;l.rod([h*3.9,-3.77,c],[h*4.92,1.37,c+1.47],.146,8409146,8,L.SteelSkin),l.rod([h*4.92,1.37,c+1.47],[h*4.47,1.23,c-.92],.069,10245691),i.push([o+h*4.57,c+.94,.26])}for(let h=-3;h<=3;h++){const c=new R(1.66,1.57,h*2.32).applyQuaternion(n.quaternion);i.push([o+c.x,c.z,.636])}s.add(l.build(a,{outline:!1}))}else{const n=et("grandLiner",a,{outline:!1});n.rotation.y=Math.PI,s.add(n)}return{group:s,contacts:i}}function fr(a,t,e){const s=K(e),i=t==="gate"?E0(a):t==="boats"?D0(a,s):t==="ruins"?N0(a,s):F0(a,t,s);return i.group.name=t,i}function Ln(a,t,e){const s=t.position.x;if(a==="boats")return dr(t);if(a==="mart"){const u=t.getObjectByName("入口1"),d=t.getObjectByName("入口-1");return(f,m,p)=>{const v=(f+7.8)%9,g=Mt.smoothstep(v,1,1.74)*(1-Mt.smoothstep(v,3.38,4.17));u.position.z=.572+g*1.069,d.position.z=-u.position.z;for(const x of[-1,0,1])p.light(s+5.47,m+x*4.98,4.94,1.064)}}if(a==="cruise"){let u=-1;return(d,f,m)=>{u<0&&(u=d),t.position.z=8.3*Math.tanh((d-u-5.18)*.249),t.position.y=.162*Math.sin(d*.862),t.rotation.z=.018*Math.sin(d*.724),t.rotation.x=.007*Math.cos(d*.961);const p=f+t.position.z;for(const v of[-1,1])for(let g=0;g<9;g++){const x=30-6.72*g;m.ring(s+v*(g===0?1.393:g===1?3.716:4.72),p+x,1.58,g<2?1.55:.72)}for(let v=-3;v<=3;v++)m.light(s+5.31,p+v*6.44,7.82,1.16)}}if(a!=="lighthouse")return;const i=48,o=16.67,n=new Y({uniforms:{uLit:e.u.uLit},transparent:!0,depthWrite:!1,side:we,blending:Je,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uLit;varying vec2 v;
      void main(){float light=pow(v.y,1.28)*(.056+.211*uLit);
        gl_FragColor=vec4(1.,.89,.61,light*smoothstep(.0,.24,uLit));}`}),r=new Ds(.43,4.96,Math.hypot(i,o),32,1,!0);r.addEventListener("dispose",()=>n.dispose());const l=new $(r,n);l.renderOrder=5,t.add(l);const h=new R(0,1,0),c=new R;return(u,d,f)=>{const m=u*.83+.147,p=Math.cos(m),v=Math.sin(m);l.position.set(p*i*.5,o*.5,v*i*.5),l.quaternion.setFromUnitVectors(h,c.set(-p*i,o,-v*i).normalize()),l.visible=e.u.uLit.value>.005,l.visible&&e.u.uBeacon.value.set(s,d,p,v),f.light(s,d,9.25,.84)}}const O0=`
uniform sampler2D uFrame;
uniform vec4 uTraffic;
uniform vec2 uHarbor;
uniform float uDay,uTime;
uniform vec2 uTrail;
uniform vec2 uCenter;
uniform float uFalloff;
varying vec2 vUV;
void main(){
  vec2 uv=vUV;
  vec3 base=texture2D(uFrame,uv).rgb;
  float weight=uTraffic.z*(1.-.54*uHarbor.x);
  float lane=1.-smoothstep(.08,.54,abs(dot(uv-uCenter,vec2(-uTrail.y,uTrail.x)) / max(.00001,length(uTrail)))*uFalloff);
  vec3 smear=vec3(0.);
  for(int i=1;i<=5;i++){
    smear+=texture2D(uFrame,clamp(uv-uTrail*(float(i)*.2),vec2(.001),vec2(.999))).rgb*.2;
  }
  vec3 image=mix(base,smear,.49*weight*lane*uTraffic.y);
  vec2 radial=(uv-.5)*2.;
  float edge=smoothstep(.32,1.92,dot(radial,radial));
  image*=1.-.39*edge*weight;
  image+=vec3(.004,.009,.019)*edge*weight;
  if(uHarbor.y>.0){
    float fold=.5+.27*sin(7.1*uv.y-2.5*uv.x+uTime*.94)+.21*sin(4.7*uv.x+uTime*1.2+uv.y*13.);
    vec3 mist=mix(vec3(.091,.151,.235),vec3(.436,.554,.649),uDay)+.065*fold;
    image=mix(image,mist,smoothstep(.0,.96,uHarbor.y-(1.-uHarbor.y)*.32*fold));
  }
  gl_FragColor=vec4(image,1.);
}
`;class B0{constructor(t){y(this,"target");y(this,"frame",{value:null});y(this,"motion",new ot);y(this,"center",new ot);y(this,"fade",{value:1});y(this,"a",new R);y(this,"b",new R);y(this,"material");y(this,"quad");this.u=t,this.material=new Y({name:"Sea/NightExpress",depthTest:!1,depthWrite:!1,blending:Ji,uniforms:{uFrame:this.frame,uHarbor:t.uHarbor,uDay:t.uDay,uTime:t.uTime,uTraffic:t.uTraffic,uTrail:{value:this.motion},uCenter:{value:this.center},uFalloff:this.fade},vertexShader:"varying vec2 vUV;void main(){vUV=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:O0}),this.quad=new Ws(this.material)}draw(t,e,s){const i=this.u.uTraffic.value;if(i.z<.002&&this.u.uHarbor.value.y<.001){this.target&&(this.target.dispose(),this.target=void 0,this.frame.value=null),s();return}const o=this.u.uViewport.value;this.target||(this.target=new Ee(o.x,o.y,{stencilBuffer:!1}),this.frame.value=this.target.texture),this.target.setSize(o.x,o.y);const n=Mt.clamp(0,i.x-64,i.x);this.a.set(G,2.15,n).project(e),this.b.set(G,2.15,n+.324).project(e),this.motion.set(this.b.x-this.a.x,this.b.y-this.a.y).multiplyScalar(.5).clampLength(0,.018),this.center.set(this.a.x*.5+.5,this.a.y*.5+.5),this.fade.value=Mt.clamp(106*this.motion.length(),.51,1.98);const r=t.getRenderTarget();t.setRenderTarget(this.target),s(),t.setRenderTarget(r),this.quad.render(t)}dispose(){this.target?.dispose(),this.material.dispose(),this.quad.dispose()}}function U0(a){const t=new W;t.name="钟楼号 · 夜行列车";const e=et("nightEngine",a),s=et("nightCoach",a);t.add(e);for(let c=1;c<4;c++){const u=s.clone();u.position.z=c*St,t.add(u)}const i=et("nightWheel",a,{outline:!1}),o=Array.from({length:4},(c,u)=>{const d=i.clone();return d.position.set(0,.955,4.351+u*2.09),t.add(d),d}),n=new B,r=new B;for(const c of[-1,1]){n.box([c*1.237,0,3.135],[.097,.139,6.337],5595507,.018,F,L.BlackIron),n.box([c*1.288,0,3.135],[.012,.045,6.119],1909548,0,F,L.BlackIron);for(let u=0;u<4;u++){const d=u*2.09;n.rod([c*1.186,0,d],[c*1.319,0,d],.136,3883855,12,L.BlackIron),n.rod([c*1.32,0,d],[c*1.349,0,d],.064,7570581,6,L.BlackIron)}r.box([c*1.367,0,-1.481],[.062,.124,2.962],6977154,.014,F,L.BlackIron),r.rod([c*1.308,0,0],[c*1.436,0,0],.169,5464955,12,L.BlackIron),r.rod([c*1.356,0,-2.96],[c*1.414,0,-2.96],.114,3423045,10,L.BlackIron)}const l=n.build(a,{outline:!1,name:"偏心销联动杆"}),h=r.build(a,{outline:!1,name:"十字头主连杆"});return t.add(l,h),{root:t,setDetail:Jt(t),update(c){const u=-(c/.955)%j;for(const m of o)m.rotation.x=u;const d=.955+.372*Math.cos(u),f=4.351+.372*Math.sin(u);l.position.set(0,d,f),h.position.set(0,d,f+2.09),h.rotation.x=Math.asin((.785-d)/2.962)}}}const W0=`
varying vec3 vN,vLocal;
varying float vRange;
attribute float aOpacity;
varying float vOpacity;
void main(){
  vN=normalize(mat3(instanceMatrix)*normal);
  vLocal=position;
  vOpacity=aOpacity;
  vec4 world=instanceMatrix*vec4(position,1.);
  vRange=distance(cameraPosition,world.xyz);
  gl_Position=projectionMatrix*viewMatrix*world;
}
`,q0=`
varying vec3 vN,vLocal;
varying float vOpacity;
uniform vec3 uLight;
uniform float uDay;
uniform vec2 uHarbor;
varying float vRange;
void main() {
  float d=dot(normalize(vN),uLight)*.39+vN.y*.51+.06*sin(vLocal.z*9.+vLocal.x*4.);
  float band=.44*smoothstep(-.16,-.09,d)+.56*smoothstep(.43,.51,d);
  vec3 coal=mix(vec3(.027,.033,.057),vec3(.212,.236,.282),band);
  if (vOpacity<0.) {
    float edge=abs(dot(normalize(vN),normalize(vec3(1.,.33,.07))));
    gl_FragColor=vec4(mix(vec3(.217,.326,.469),vec3(.556,.691,.822),band),-vOpacity*(.28+.72*edge));
  } else gl_FragColor=vec4(coal*(.73+.27*uDay),vOpacity);
  gl_FragColor.a*=1.-uHarbor.x*smoothstep(12.,50.,vRange);
}
`;class j0{constructor(t){y(this,"material");y(this,"opacity",new ze(new Float32Array(272),1));y(this,"mesh");y(this,"pose",new ve);y(this,"time",0);y(this,"id",0);y(this,"pulses",Array.from({length:80},()=>({age:100,z:0,flowX:0,flowZ:0,seed:0,speed:0})));this.u=t;const e=new Lo(1,2),s=e.getAttribute("position");for(let i=0;i<s.count;i++){const o=s.getX(i),n=s.getY(i),r=s.getZ(i),l=1+.115*Math.sin(o*4.7+r*3.6)*Math.sin(n*5.43+o*2.61)+.066*Math.cos(n*6-r*5);s.setXYZ(i,o*l,n*l,r*l)}e.setAttribute("aOpacity",this.opacity.setUsage(vt)),this.material=new Y({vertexShader:W0,fragmentShader:q0,uniforms:t,transparent:!0,depthWrite:!1}),this.mesh=new it(e,this.material,272),this.mesh.name="钟楼号 · 烟囱排烟",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(vt),this.mesh.visible=!1,this.mesh.renderOrder=5}reset(){for(const t of this.pulses)t.age=100;this.time=0,this.mesh.visible=!1}update(t,e,s,i,o,n,r=!1){const l=r?0:G,h=r?-1:1,c=this.u.uFlow.value,u=(.133-.076*i)/Math.min(1.14,.86+.14*n);this.time+=t;for(const m of this.pulses)m.age+=t;for(;this.time>=u;){this.time-=u;const m=this.pulses[this.id++%this.pulses.length];m.age=this.time,m.seed=this.id*2.39996,m.z=s-e-h*(2.176+m.age*o*i),m.flowX=c.x,m.flowZ=c.y,m.speed=i}const d=this.pose;let f=0;for(const m of this.pulses){const p=m.age;if(p>=3.96)continue;const v=1-Math.exp(-p*1.76),g=4.69+1.83*p+.89*v,x=l+(c.x-m.flowX)*.27+.42*v*Math.sin(m.seed+p),b=e+m.z+(c.y-m.flowZ)*.27+h*m.speed*1.62*v,w=(.316+1.07*v+.364*p)*(.95+.117*Math.sin(m.seed));for(let M=0;M<(n<.5?1:n<1?2:3);M++){const S=m.seed+M*2.113+p*.64,A=w*(M?.661:1);d.position.set(x+.74*A*M*Math.cos(S),g+.24*A*M*Math.sin(S),b+.65*A*M*Math.sin(S)),d.rotation.set(.56*p,S,.26*S),d.scale.set(A,.91*A,1.24*A),d.updateMatrix(),this.opacity.setX(f,.86*(1-k(.92,3.96,p))),this.mesh.setMatrixAt(f++,d.matrix)}}if(i>.02&&n>0)for(let m=0;m<32;m++){const p=(this.u.uTime.value*.717+m*.618034)%1,v=m%2?1:-1,g=.24+.57*p;d.position.set(l+v*(1.35+p*.92),.26+.49*p,s-h*(2.14+17*p)),d.scale.set(g,.365*g,g*1.97),d.rotation.set(.06*Math.cos(m),.12*Math.sin(m),.034*Math.cos(m*.16)),d.updateMatrix(),this.opacity.setX(f,-.231*i*Math.sin(Math.PI*p)),this.mesh.setMatrixAt(f++,d.matrix)}this.mesh.count=f,this.mesh.visible=f>0,this.mesh.instanceMatrix.needsUpdate=this.opacity.needsUpdate=!0}dispose(){this.material.dispose()}}const Be=144,V0={wait:5.74,sit:6.41,read:6.82,phone:5.07,driver:6.07,wave:3.81,chat:4.62,rain:4.32,doze:7.31,look:5.64,strap:4.7,watch:6.85,shade:8.4,point:6.2,stretch:9.8,bow:5.8,relax:10.4,adjust:7.32},he=new R(1,0,0),Rn=new R(0,0,1),xo=new R(0,1,0);class H0{constructor(t){y(this,"clips");y(this,"chain");y(this,"q",new Ct);y(this,"next",new Ct);y(this,"target",new Ct);y(this,"poseAngle",new bs);y(this,"pivot",new R);y(this,"inverse",new Q);y(this,"stride");this.skin=t,this.clips=Object.fromEntries(t.clips.map((e,s)=>[e,s*t.frames])),this.stride=1+4*t.bones.length,this.chain=t.bones.map(({at:e,parent:s})=>{const i=new R(...e),o=i.clone();return s>=0&&o.sub(new R(...t.bones[s].at)),{parent:s,local:o,rest:i,absolute:new Q}})}sample(t,e,s,i){const o=this.skin.keys;return i.fromArray(o,t).slerp(this.next.fromArray(o,e),s).normalize()}pose(t,e,s,i,o,n,r,l,h,c,u){const{frames:d,keys:f}=this.skin,m=.86+e.seed*.28,p=rt(i*m/V0[s]+e.seed,1)*d,v=(this.clips[s]+Math.floor(p))*this.stride,g=(this.clips[s]+(Math.floor(p)+1)%d)*this.stride,x=p%1,b=(this.clips.wait+Math.floor(p))*this.stride,w=(this.clips.wait+(Math.floor(p)+1)%d)*this.stride,M=rt(o/(1.04*e.scale),1)*d,S=(this.clips.walk+Math.floor(M))*this.stride,A=(this.clips.walk+(Math.floor(M)+1)%d)*this.stride,z=M%1,T=(f[v]*(1-x)+f[g]*x)*(1-n)+(f[S]*(1-z)+f[A]*z)*n;for(let P=0;P<this.chain.length;P++){const _=this.chain[P],E=1+P*4,C=this.sample(v+E,g+E,x,this.q);if(h<1&&C.slerp(this.sample(b+E,w+E,x,this.target),1-h),n>0&&C.slerp(this.sample(S+E,A+E,z,this.target),n),(P===1||P===2)&&l){const D=l*(.84+.29*e.seed)*(P===1?.107:-.026);C.multiply(this.target.setFromAxisAngle(he,D*Math.cos(u))),C.multiply(this.target.setFromAxisAngle(Rn,D*Math.sin(u)))}if(P===1&&c>0&&C.multiply(this.target.setFromAxisAngle(xo,-.423*c)),P===2&&c>0&&(C.multiply(this.target.setFromAxisAngle(xo,-1.057*c)),C.multiply(this.target.setFromAxisAngle(he,-.316*c))),e.role==="photograph"&&s==="phone"){const D=.5+.5*Math.sin(i*1.467+e.seed*j),U=k(.06,.76,D);P===2&&C.multiply(this.target.setFromAxisAngle(he,-.48*U)),(P===3||P===6)&&(this.target.setFromEuler(this.poseAngle.set(-1.162,0,(P===3?-1:1)*.156)),C.slerp(this.target,U)),(P===4||P===7)&&(this.target.setFromEuler(this.poseAngle.set(-1.108,0,(P===4?1:-1)*.753)),C.slerp(this.target,U))}if(e.role==="pet"&&s!=="rain"){const D=(e.attention??1)*(.79+.145*Math.sin(i*2.325));(P===1||P===2)&&C.multiply(this.target.setFromAxisAngle(he,D*(P===1?.803:.359))),P===3&&C.multiply(this.target.setFromAxisAngle(he,(-.424+.217*Math.sin(i*4))*D)),P===4&&C.multiply(this.target.setFromAxisAngle(he,-.341*D)),(P===9||P===12)&&C.multiply(this.target.setFromAxisAngle(he,-.399*D)),(P===10||P===13)&&C.multiply(this.target.setFromAxisAngle(he,.819*D)),(P===11||P===14)&&C.multiply(this.target.setFromAxisAngle(he,-.421*D))}if(e.role==="child"&&P===2&&C.multiply(this.target.setFromAxisAngle(he,-.226)),P>=15){const D=Math.sin(i*3.23+P*.94+e.seed*j);C.multiply(this.target.setFromAxisAngle(Rn,r*(.39+.15*D)))}this.pivot.copy(_.local),P===0&&(this.pivot.y+=T-(e.role==="pet"&&s!=="rain"?.051*(e.attention??1):0));const I=_.absolute.makeRotationFromQuaternion(C).setPosition(this.pivot);_.parent>=0&&I.premultiply(this.chain[_.parent].absolute);const O=_.rest;this.inverse.makeTranslation(-O.x,-O.y,-O.z).premultiply(I).toArray(t,P*16)}}}class G0{constructor(t){y(this,"group",new W);y(this,"frame");y(this,"library");y(this,"boneFloats");y(this,"matrices");y(this,"map");y(this,"actors",new WeakMap);y(this,"used",0);y(this,"batches",new Map);y(this,"props",new Map);y(this,"shapes",new Map);y(this,"body");y(this,"outline");y(this,"spirit");y(this,"spiritInk");y(this,"frustum",new To);y(this,"probe",new Gs);y(this,"vp",new Q);y(this,"camera",new R);y(this,"propAngle",new bs);y(this,"hand",new Q);y(this,"arm",new Q);y(this,"rotation",new Ct);y(this,"scale",new R);y(this,"palm",new R);y(this,"other",new R);y(this,"point",new R);y(this,"transform",new Q);y(this,"time",0);y(this,"quality",0);y(this,"inkEnabled",!0);this.palette=t,this.group.name="同乘者";const{geometry:e,skin:s}=ho("guest0");this.shapes.set("guest0",e),this.library=new H0(s),this.boneFloats=s.bones.length*16,this.matrices=new Float32Array(Be*this.boneFloats),this.map=new ca(this.matrices,this.boneFloats/4,Be,Or,Br),this.map.internalFormat="RGBA32F",this.body=t.rider(),this.spirit=t.rider(),this.spirit.defines.SPIRIT=1,this.spirit.transparent=!0,this.spirit.name="Sea/HarborRider",this.outline=t.rider(!0),this.spiritInk=t.rider(!0),this.spiritInk.defines.SPIRIT_INK=1,this.spiritInk.transparent=!0,this.spiritInk.depthWrite=!1,this.spiritInk.name="Sea/HarborRiderInk"}batch(t,e){const s=t>=12,i=s&&t<16,o=s?"spirit"+(t-12):(e<1?"far":"guest")+t,n=o+":"+e,r=this.batches.get(n);if(r)return r;const l=this.shapes.get(o)??ho(o).geometry;this.shapes.set(o,l);const h=new Qt;for(const f of["position","normal","inkNormal","tint"])h.setAttribute(f,l.getAttribute(f));if(!l.hasAttribute("aRig")){const f=l.getAttribute("skinIndex"),m=l.getAttribute("skinWeight"),p=new nt(new Float32Array(4*f.count),4);for(let v=0;v<f.count;v++)p.setXYZW(v,f.getX(v),f.getY(v),m.getY(v),0);l.setAttribute("aRig",p)}h.setAttribute("aRig",l.getAttribute("aRig")),h.setIndex(l.index),h.setDrawRange(0,l.userData.cuts[e===2?3:0]);const c=new ze(new Float32Array(4*Be),4).setUsage(vt);h.setAttribute("aRider",c);const u=new it(h,i?this.spirit:this.body,Be);i&&(u.renderOrder=5),u.name=n,u.instanceMatrix.setUsage(vt),u.count=0,u.frustumCulled=!1,u.layers.enable(qs),e>0&&!i&&u.layers.enable(Ra),this.group.add(u);const d={mesh:u,data:c};if(e===2){const f=new it(h,i?this.spiritInk:this.outline,Be);f.instanceMatrix=u.instanceMatrix,f.frustumCulled=!1,f.renderOrder=i?6:1,f.name="人物线稿",d.ink=f,this.group.add(f)}return this.batches.set(n,d),d}begin(t,e,s,i){this.used=0,this.time=e,this.quality=s,this.inkEnabled=i,this.camera.copy(t.position),this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const o of this.batches.values())o.mesh.count=0;for(const o of this.props.values())o.count=0}accessory(t,e,s,i){const o=t==="rain",n=o?"umbrella"+Math.floor(e.seed*3):t==="read"?"book":"phone";let r=this.props.get(n);if(!r){const l=et(n,this.palette,{outline:!1});r=new it(l.geometry,l.material,Be),r.layers.mask=l.layers.mask,r.layers.enable(qs),r.frustumCulled=!1,r.name=n,r.count=0,r.instanceMatrix.setUsage(vt),this.props.set(n,r),this.group.add(r)}if(this.palm.set(-.222,.729,.006).applyMatrix4(this.arm.fromArray(s,80)),this.other.set(.222,.729,.006).applyMatrix4(this.arm.fromArray(s,128)),o?this.palm.copy(this.other):t==="read"&&this.palm.lerp(this.other,.5),this.hand.makeRotationX(o?-.128:-.413),e.role==="photograph"&&t==="phone"){const l=k(.06,.76,.5+.5*Math.sin(this.time*1.467+e.seed*j));this.palm.lerp(this.other,.5*l),this.hand.makeRotationFromEuler(this.propAngle.set(-.412+.334*l,0,l*1.57))}if(o){const l=k(.42,.94,i),h=this.palette.u.uWind.value;this.hand.multiply(this.arm.makeRotationZ(.037*Math.sin(this.time*1.58+e.seed*j)+h.x*.009)),this.hand.scale(this.scale.set(.035+.965*l,.32+.68*i,.035+.965*l))}this.hand.setPosition(this.palm).premultiply(this.transform),r.setMatrixAt(r.count++,this.hand)}draw(t,e,s,i,o,n,r=t.activity,l=0,h=0,c,u=0,d=0){if(this.used>=Be||(this.probe.center.set(e,s+.86,i),c&&this.probe.center.applyMatrix4(c),this.frame&&this.probe.center.applyMatrix4(this.frame),this.probe.radius=r==="rain"?1.68:1.23,!this.frustum.intersectsSphere(this.probe)))return;const f=this.camera.distanceTo(this.probe.center);if(f>(t.style>=12?52:105))return;const m=f>(this.quality===0?25:48+this.quality*6)?0:f<(this.quality===0?10:19+this.quality*5)?2:1,p=rt(this.time+t.seed*6,8.26),v=r==="wave"?t.role==="child"?t.attention??1:k(.17,.92,p)*(1-k(3.62,4.44,p)):r==="rain"?k(.018,.143,this.palette.u.uRain.value):1,g=this.batch(t.style,m);let x=this.actors.get(t);if(x||(x={bones:new Float32Array(this.boneFloats),last:-1/0,action:r,inertia:0},this.actors.set(t,x)),m===2||h>0||x.action!==r||this.time-x.last>=(m===1?1/30:1/12)-1e-4){const M=this.palette.u.uWind.value,S=(M.x*Math.cos(o)-M.y*Math.sin(o))*.055*(1-n);x.inertia+=(u-x.inertia)*(1-Math.exp(-(this.time-x.last)*(4+5*t.seed))),this.library.pose(x.bones,t,r,this.time,l,h,S,x.inertia,v,d,o),x.last=this.time,x.action=r}const b=this.used++;this.matrices.set(x.bones,b*this.boneFloats);const w=g.mesh.count++;g.data.setXYZW(w,b,n,(t.seed-.5)*.211,Math.sin(t.seed*j)*.065),this.transform.compose(this.point.set(e,s,i),this.rotation.setFromAxisAngle(xo,o),this.scale.setScalar(t.scale)),c&&this.transform.premultiply(c),this.frame&&this.transform.premultiply(this.frame),g.mesh.setMatrixAt(w,this.transform),(r==="rain"||m&&(r==="phone"||r==="read"))&&this.accessory(r,t,x.bones,v)}end(){this.palette.u.uRiders.value=this.used?this.map:null,this.used&&(this.map.needsUpdate=!0);for(const{mesh:t,ink:e,data:s}of this.batches.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0,s.needsUpdate=!0),e&&(e.visible=t.visible&&this.inkEnabled,e.count=t.count);for(const t of this.props.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0)}dispose(){this.map.dispose(),this.palette.u.uRiders.value=null,this.outline.dispose(),this.spirit.dispose(),this.spiritInk.dispose(),this.body.dispose(),this.shapes.forEach(t=>t.dispose())}}const be=Math.PI,pe=be/2,Qs=.893,In=1.074,$0=[1,5,6,9,11],pr=[0,1,3,4,5,6,7,8,9,10,11],fs=(a,t="wait",e)=>{const s=["sit","read","doze","relax"].includes(t)?$0:pr;return{activity:t,seed:a(),style:e??s[Math.floor(a()*s.length)],scale:.922+.092*a()}},ji=(a,t)=>a-.506*t.scale,En=(a,t,e)=>a+Math.atan2(Math.sin(t-a),Math.cos(t-a))*e,jt=(a,t)=>new R(a,0,t),mr=[new Ie([jt(.07,0),jt(-1.28,0),jt(-1.925,0),jt(-2.46,-.17),jt(-2.73,-.72),jt(-2.74,-1.36)]),new Ie([jt(-2.782,1.207),jt(-2.682,.631),jt(-2.404,.178),jt(-1.937,0),jt(-1.28,0),jt(.07,0)])],X0=mr.map(a=>a.getLength()),Z0=["wait","look","phone","wave","watch","adjust","shade","stretch","point","bow"],Dn=["read","sit","relax","doze"],ti=(a,t)=>{for(let e=a.length-1;e>0;e--){const s=Math.floor(t()*(e+1));[a[e],a[s]]=[a[s],a[e]]}return a};function Nn(a,t,e,s,i=!1){const o=[],n=[],r=[],l=w=>e?Math.abs(w-32.1)<3.86||Math.abs(w-57.37)<2.44:Math.abs(w)<4.95,h=(w,M)=>{if(o.some(S=>Math.hypot(w-S.x,M-S.z)<(S.seated?1.04:1.22)))return!1;if(e){if(w<-4.59&&[14.2,18.44,21.4,26,28.61,32.64,38.2,42.1,43.6,50.3,53.5,57.26,62.626,64.4,67.34].some(z=>Math.abs(M-z)<1.49))return!1;const S=(M+wt)%St,A=M+wt>=3*St?Yt-S:S;if(w>-3.35&&He.some(z=>Math.abs(A-z)<1.26))return!1}else if(s&&(w<-4.43&&Math.abs(M-1.406)<.94||w>-4.26&&M<-6.28||w<-4.18&&Math.abs(M-3.38)<.85)||w>-3.44&&He.some(S=>Math.abs(M-S+wt)<1.69)||Math.abs(M)<5&&Math.abs(w+3.99)<.77||w>-4.55&&M<-5.25&&M>-10.88||w<-4.45&&Math.abs(M)<4.86||M>4.08&&M<8.63&&w<-4.17||Math.abs(w+3.324)<.59&&[-3.25,0,4.155].some(S=>Math.abs(M-S)<.64)||w<-5.63&&Math.abs(M+6.42)<1.2)return!1;return!0};function c(w,M,S,A,z=!1){n.length||n.push(...ti([...pr],a));const T=fs(a,A,z?void 0:n.pop());return o.push({x:w,z:M,yaw:S,actor:T,seated:z,roof:l(M)}),T}const d=ti((e?[18.44,32.64,43.6,57.26,67.34]:t===3?[1.406]:[1.406,-1.53]).flatMap(w=>[-.65,0,.65].map(M=>w+M)),a);if(s?.nap)for(let w=d.length-1;w>=0;w--)Math.abs(d[w]-1.406)<.73&&d.splice(w,1);const f=e?12:18,m=1+Math.floor(a()*(e?5:Math.min(d.length,4)));for(const w of d.slice(0,m))c(-5.435,w,pe,Dn[Math.floor(a()*Dn.length)],!0);if(!e){if(s&&a()<.74){const w=s.nap?c(-4.631,1.417,-pe,"wait"):c(-4.051,-7.18,2.03,"wait");w.role="pet",w.scale=.792}if(i||a()<.27){const w=c(-5.109,-10.182,-1.38,"phone");w.role="photograph"}if(a()<.58){const w=c(-3.342,.973,pe,"wave");w.role="child",w.scale=.639+.089*a()}}if(a()<.58){const w=e?-4.16:-3.87,M=e?23.5+a():9.22+a()*1.04;h(w,M)&&h(w,M+1.32)&&(c(w,M,.149,"chat").role="conversation",c(w,M+1.32,be-.167,a()<.5?"bow":"chat").role="conversation")}for(let w=0;w<240&&o.length<f;w++){const M=e?12.5+a()*56.6:-12.86+a()*23.96,S=-2.74-a()*(e?2.58:3.18);if(!h(S,M))continue;r.length||r.push(...ti([...Z0],a));const A=r.pop(),z=(A==="shade"||A==="point"?-pe:a()<.68?pe:a()<.5?0:be)+(a()-.5)*1.55;c(S,M,z,A)}const p=ti(o,a),v=p.filter(w=>w.actor.role==="conversation"),g=p.filter(w=>w.actor.role&&w.actor.role!=="conversation"),x=p.filter(w=>!w.actor.role);return(a()<.5?[...v,...g]:[...g,...v]).concat(x)}class Fn{constructor(t,e,s=!1,i=!1){y(this,"cat");y(this,"waiting");y(this,"boarders");y(this,"size");y(this,"phase");y(this,"wing");y(this,"foot");y(this,"stride");y(this,"pace");y(this,"age",-1);y(this,"leaving");const o=K(t.seed^e);this.phase=o()*j,this.stride=2.58+o()*1.32,this.pace=(.89+o()*.52)/this.stride,this.size={village:5,town:8,metro:11}[t.kind]+Math.floor(o()*3),this.boarders=He.map(()=>fs(o)),s&&(this.cat=Ah(e,i)),this.waiting=Nn(o,bi(t),!1,this.cat,s&&t.name==="白鸥浦"),this.wing=Nn(o,bi(t),!0),this.foot=fs(o,"look")}}const Y0=[[-1,4.645],[1,5.463],[-1,10.917],[1,13.264],[-1,6.171],[1,7.702],[-1,12.445],[1,10.209],[1,3.937],[-1,7.702],[-1,13.972],[1,11.737]];class vr{constructor(t,e){y(this,"rig");y(this,"cabin",[]);y(this,"driver");y(this,"moving");y(this,"curvePos",new R);y(this,"tangent",new R);y(this,"rock",new Q);y(this,"platforms",[]);y(this,"exchange");y(this,"time",0);y(this,"density",1);y(this,"opposite",new Q().makeRotationY(Math.PI));this.palette=t,this.rig=e??new G0(t);const s=K(Math.floor(Math.random()*2147483646));this.driver=fs(s,"driver",2),this.moving=He.map(()=>fs(s));for(let i=0;i<4;i++)this.cabin.push(Y0.map(([o,n],r)=>{const l=["read","sit","doze","sit","read","doze"][(r+i)%6];return{actor:fs(s,l),x:o*.995,z:n,facing:-o*pe}}))}reset(){this.exchange=void 0,this.platforms.length=0}startFrame(t,e,s){this.time=t,this.density=s,this.platforms.length=0;const i=this.exchange;i&&(i.age=e.dwell,e.dwell<0&&(i.age=Fs,this.moving=i.boarders,this.exchange=void 0))}platform(t,e,s){s>=0&&!t.leaving&&(this.exchange=t,t.leaving=this.moving,t.age=s),e>-147&&e<95&&this.platforms.push({people:t,z:e})}carriage(t,e){const s=this.driver;this.rig.draw(s,-.825,ji(1.616,s),1.234,be,1,"driver",0,0,t[0].matrix,.28*e.acceleration);const i=1-this.palette.u.uDay.value,o=Math.max(this.palette.u.uHarbor.value.x,this.palette.u.uOil.value.z);for(let n=0;n<t.length;n++){const r=t[n].parent;this.rock.multiplyMatrices(r.matrix,t[n].matrix);const l=r.matrix.elements[10]*e.acceleration,h=Math.min(this.cabin[n].length,Math.max(1,Math.round((6+n%3-3*i)*this.density)));for(let c=0;c<h;c++){const{actor:u,x:d,z:f,facing:m}=this.cabin[n][c],p=o*k(.095,.791,Math.cos(this.time*(.36+.133*u.seed)+u.seed*j))*(c%3===0?1:0);this.rig.draw(u,d,ji(1.615,u),f,m-.46*p,1,u.activity,0,0,this.rock,l*.43,p)}}this.exchange||this.moving.forEach((n,r)=>{const l=e.phase==="braking"?1-e.speed:0;this.rig.draw(n,.07,In,He[r],pe-be*l,1,o>.04&&r===1?"look":"wait",0,0,t[0].matrix,e.acceleration)})}passage(t,e,s,i,o){const n=Number(i),r=mr[n],l=(i?4.973:1.62)+.082*e,h=i?2.982:3.085,c=at((s-l)/h),u=.129,d=(c<u?c*c/(2*u):c>1-u?1-u-(1-c)**2/(2*u):c-.5*u)/(1-u),f=k(0,u,c)*(1-k(1-u,1,c)),m=r.getPointAt(d,this.curvePos),p=r.getTangentAt(d,this.tangent);let v=Math.atan2(p.x,p.z);v=En(i?pe:-pe,v,k(l-.53,l+.31,s)),v=En(v,i?pe:-be*1.46,k(.87,1,c));const g=k(-1.87,-1.41,m.x);this.rig.draw(t,m.x,Qs+(In-Qs)*g,o+He[e]-wt+m.z,v,g,"wait",d*X0[n],f)}platformScene(t,e){t.age<Fs&&t.boarders.forEach((r,l)=>this.passage(r,l,t.age,!0,e)),t.leaving?.forEach((r,l)=>this.passage(r,l,t.age,!1,e));const s=this.palette.u.uRain.value>.02,i=1-this.palette.u.uDay.value,o=Math.min(18,Math.max(2,Math.round(t.size*this.density*(1-.43*i)))),n=this.time+t.phase;for(const r of[t.waiting,t.wing]){const l=Math.min(r.length,r===t.wing?Math.ceil(o*.7):o);for(let h=0;h<l;h++){const{x:c,z:u,yaw:d,actor:f,seated:m,roof:p}=r[h];if(f.role==="conversation"&&r.slice(0,l).filter(g=>g.actor.role==="conversation").length<2)continue;let v=f.activity;f.role==="child"&&(f.attention=k(-21,-2,e)*(1-k(13,35,e))),f.role==="pet"&&(f.attention=(1-(t.cat?.run??1))*Math.max(0,1-(t.cat?.shelter??0))),!m&&!p&&s?v="rain":v==="shade"&&(i>.37||p)&&(v="look"),this.rig.draw(f,c,m?ji(1.383,f):Qs,e+u,d+(m?0:.085*Math.sin(n*.53+f.seed*j)),0,v)}}if(o>3){const r=n*t.pace,l=Math.sin(r);this.rig.draw(t.foot,-3.98,Qs,e-t.stride*Math.cos(r),be*(1-k(-.173,.173,l)),0,"look",t.stride*(2*Math.floor(r/be)+1-Math.cos(r%be)),k(.025,.24,Math.abs(l)))}}oppositeScene(t,e,s){if(!(this.density<=0)){this.rig.frame=this.opposite.setPosition(G,0,0);for(const{people:i,z:o}of this.platforms)this.platformScene(i,o);t&&(this.opposite.setPosition(G,0,s),this.carriage(t,e)),this.rig.frame=void 0}}draw(t,e,s,i,o,n){if(this.rig.begin(t,this.time,i,this.palette.materials.ink.visible),this.density>0){this.carriage(e,s);for(const{people:r,z:l}of this.platforms)this.platformScene(r,l)}o&&o.people.oppositeScene(o.shells,o.motion,o.head),n?.(this.rig),this.rig.end()}}const K0={local:"绿色电车",express:"高速列车",phantom:"幽灵列车"},J0={local:1,express:3,phantom:2.5},Q0=(a,t)=>a?t<.45?"local":t<.9?"express":"phantom":t<.6?"local":"express";class tu{constructor(t=Math.random){y(this,"kind");y(this,"motion",new no);y(this,"target");y(this,"head",-1e3);y(this,"port");y(this,"caller");y(this,"elapsed",0);y(this,"fraction");y(this,"requested");y(this,"frequency",1);y(this,"serial",0);this.random=t,this.fraction=t()}get selected(){return this.requested??this.kind}request(t){this.requested=t}clear(){this.port=void 0,this.caller=void 0,this.kind=this.target=this.requested=void 0,this.motion.reset(),this.head=-1e3}get interval(){const t=fi[this.frequency];return t.min+this.fraction*(t.max-t.min)}get proximity(){return this.kind?k(-34,-6,this.head)*(1-k(67,104,this.head)):0}get nearStation(){return this.target&&this.kind!=="phantom"?1-this.motion.speed:0}get ghost(){return this.kind==="phantom"?k(-32,-4,this.head)*(1-k(67,104,this.head)):0}dispatch(t,e,s){this.serial++,this.kind=t,this.elapsed=0,this.fraction=this.random();const i=t==="phantom",o=this.motion=new no(X*J0[t],i?3.4:4,i?5:Fs,!i);this.target=void 0;for(const r of s){const l=e-r.anchor;l<-61||l>29||i!==!r.city||(!this.target||r.anchor>this.target.anchor)&&(this.target=r)}const n=t==="express"?41:34;if(o.travel=-e-n,this.target){const r=-this.target.anchor;o.travel=Math.min(o.travel,r+wt-o.rampDistance-1),o.book(r,!0)}this.head=o.travel+e}summon(t,e,s){const i=t.due;this.dispatch("phantom",s,[]),this.port=t;const o=i?i.at-e:1/0;if(!i||i.served||o>7.27||o<2)return;const n=this.motion,r=Math.max(n.ramp+.08,o-1.07);n.travel=-i.anchor+wt-(r-n.ramp/2)*n.cruise,n.book(-i.anchor,!0,as),this.caller=this.target=i,this.head=s+n.travel}get portFocus(){return this.caller?k(-29,1,this.head)*(1-k(43,77,this.head)):0}advance(t,e,s,i,o,n=0,r=!0){if(this.port!==o&&(this.port=o,this.caller=void 0,o&&this.kind&&this.kind!=="phantom")){const l=this.elapsed,h=this.fraction,c=this.head;this.dispatch("phantom",s,[]),this.head=c,this.motion.travel=c-s,this.elapsed=l,this.fraction=h}if((r||this.kind||o)&&(this.elapsed+=t),this.kind){this.motion.advance(t),this.head=s+this.motion.travel;const l=this.caller;l&&this.motion.phase==="dwell"?(l.served=!0,l.boarding=this.motion.dwell):l?.served&&(l.boarding=as),this.head>(o?112:151)&&this.motion.phase==="cruising"&&(this.clear(),this.port=o)}if(o){o.account(n);const l=o.misses>=2&&o.due&&o.due.at-n<=5.5;r&&!this.kind&&(l||this.elapsed>=this.interval)&&this.summon(o,n,s),this.requested=void 0;return}r&&(this.requested||!this.kind&&this.elapsed>=this.interval)&&(this.dispatch(this.requested??Q0(e,this.random()),s,i),this.requested=void 0)}}class eu{constructor(t,e){y(this,"traffic",new tu);y(this,"people");y(this,"group",new W);y(this,"electric",{});y(this,"steam");y(this,"smoke");y(this,"current");y(this,"serial",0);y(this,"destination");y(this,"wave");y(this,"consist",new W);this.palette=t,this.people=new vr(t,e.rig),this.smoke=new j0(t.u),this.wave=qa(t),this.consist.rotation.y=Math.PI,this.consist.add(this.wave),this.group.add(this.consist,this.smoke.mesh)}reset(){this.traffic.clear(),this.people.reset(),this.smoke.reset(),this.consist.visible=!1}update(t,e,s,i,o,n){var m;const r=this.traffic,{kind:l,head:h,motion:c}=r,u=this.palette.u,d=h+(l==="express"?7.48:0);if(u.uTraffic.value.set(h,l?c.speed:0,r.ghost,c.doors),u.uPassing.value.set(d,l?c.speed:0),this.consist.visible=!!l,!l){this.smoke.reset();return}if(this.serial!==r.serial){this.serial=r.serial,this.destination=r.target?.city??i,this.smoke.reset(),this.current&&(this.current.visible=!1);const p=l==="phantom"?this.steam??(this.steam=U0(this.palette)):(m=this.electric)[l]??(m[l]=nr(this.palette,this.destination,l));this.current=p.root,this.current.parent||(this.current.traverse(v=>{v instanceof $&&v.material===this.palette.materials.paint&&v.layers.enable(qs)}),this.consist.add(this.current)),this.current.visible=!0}this.consist.position.set(G,0,h),this.wave.position.set(0,-.146*(1-c.speed),h-d),this.wave.visible=c.speed>.015&&u.uPassage.value.x<.037,this.wave.scale.y=Math.max(.001,c.speed)*(l==="local"?1:1.29);const f=c.travel-s;if(l==="phantom"){this.steam.setDetail(n.detail),this.steam.update(f),this.smoke.update(t,e,h,c.speed,c.cruise,n.particles);for(let p=0;p<4;p++)o.light(G+1.37,h-14-16.8*p,1.47,.74)}else{const p=this.electric[l];p.setDetail(n.detail),p.update(f,this.destination,t,c.speed,c.acceleration,c.doors,c.bridge);for(const v of[-1,1])o.light(G+v*.99,d-.3,1.52)}}get riders(){const{kind:t,motion:e,head:s}=this.traffic,i=t&&t!=="phantom"?this.electric[t]?.shells:void 0;return{people:this.people,shells:i,motion:e,head:s}}dispose(){this.smoke.dispose()}}const ps=-150,gr=`
${No}
uniform float uCascade;
uniform float uSide;
const float bottom = ${ps.toFixed(1)};
float mouth(float z,float t) {
  float span=riftWidth(z,uSide);
  float a=z-uSectionZ+uSide*103.;
  float fold=.62*sin(a*1.45+t*3.2)+.42*cos(.76*a+t*2.3)+.33*sin(a*2.95-t*5.);
  float ridge=(1.65+fold)*smoothstep(.0,.23,t);
  float lip=1.31*exp(-44.*t);
  float overhang=1.72*t+ridge+1.25*sin(t*2.3)+.24*sin(uCascade*4.-11.*t+2.45*a);
  return gapCenter+uSide*(span+lip-min(span*.22,overhang));
}
`,On=`
${gr}
varying vec3 vP;
varying vec2 vFall;
void main(){
  float k=uv.x*2.-1.;
  float z=k*(190.+315.*pow(abs(k),6.));
  float t=1.-uv.y;
  float ripple=sin(2.27*(z-uSectionZ)-t*26.+uCascade*3.64);
  vP=vec3(mouth(z,t),.12+(bottom-2.)*t*t+.085*ripple*(1.-t),z);
  vFall=vec2(z-uSectionZ+39.*uSide,t);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,Xo=`
${ce}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
`,su=`
${Xo}
varying vec3 vP;
varying vec2 vFall;
uniform float uSide, uPrism, uCascade;
vec3 prism(float s) {
  vec3 p=vec3(.05,.34,.67);
  return .5+.5*cos(6.28318*(s*.72-p));
}
void main() {
  if(uMirror>.5)discard;
  float a=vFall.x, t=vFall.y;
  float frost=uPassage.w;
  float scroll=t*5.53-uCascade;
  float q=a+.42*sin(a*.61+t*3.57)+.26*sin(a*.147-2.92*t);
  float wide=noise2(vec2(q*.245,t*2.43));
  float fold=noise2(vec2(q*.9+.28*wide,t*4.8));
  float lock=noise2(vec2(q*2.84+fold*.82,t*6.1));
  float stream=noise2(vec2(q*.94,scroll*2.1));
  float silk=noise2(vec2(q*3.3+.51*fold,scroll*5.47));
  float grain=noise2(vec2(q*6.8,scroll*12.11));
  float flow=.28*wide+.32*fold+.23*stream+.17*silk;
  float dark=1.-smoothstep(.31,.39,flow);
  float thread=smoothstep(.58,.638,flow);
  float shine=smoothstep(.74,.802,.35*fold+.2*stream+.45*silk);
  float spray=smoothstep(.796,.891,.62*grain+.38*silk);
  vec3 turquoise=mix(vec3(.026,.597,.84),vec3(.021,.244,.514),smoothstep(.14,.93,t));
  vec3 water=mix(turquoise,vec3(.028,.304,.633),dark*.66);
  water+=vec3(.205,.341,.286)*(thread+.61*flow);
  water=mix(water,vec3(.767,.997,1.),.69*shine+.31*spray);
  float lace=1.-smoothstep(.015,.084+flow*.09,t);
  float smash=smoothstep(.78+.172*stream,1.01,t);
  float crest=smoothstep(.54,.62,flow+.24*silk)*lace;
  vec3 white=vec3(.945,1.,1.);
  water=mix(water,white,sat(lace*.51+crest+.76*smash+.27*thread*smash));
  // 冰柱纵向节理与水流共用折面，结冰后纹理、顶点和水沫一起停止运动。
  float facet=.59*wide+.33*fold+.08*lock;
  vec3 blueice=mix(vec3(.097,.384,.702),vec3(.523,.887,.982),smoothstep(.28,.67,facet));
  blueice+=vec3(.177,.115,.046)*smoothstep(.483,.508,facet);
  float vein=1.-smoothstep(.0,.023,abs(.9*fold+.1*lock-.46));
  float ledge=smoothstep(.61,.66,lock)*smoothstep(.48,.63,wide);
  blueice=mix(blueice,white,sat(.71*ledge+.37*vein+.77*lace+.36*smash));
  vec3 result=mix(water,blueice,frost);
  if(uPrism>.5 && uSide<0. && uDay>.25 && frost<.99){
    vec2 arc=vec2(vP.z-12.,vP.y+154.);
    float h=(length(arc)-48.)/5.4;
    float fade=smoothstep(.0,.2,h)*(1.-smoothstep(.8,1.,h))*smoothstep(.76,.93,t);
    result=mix(result,prism(h),fade*.34*(1.-frost)*uDay);
  }
  result=mix(result,vec3(.902,1.,1.),.27*smoothstep(.895,1.,t));
  float opacity=mix(.78+.22*sat(shine+lace+smash+thread),1.,frost);
  gl_FragColor=vec4(riftLight(result,vP),opacity);
}
`,iu=`
uniform float uTime,uSectionZ;
varying vec3 vP;
void main(){
  vP=position;
  float z=vP.z-uSectionZ;
  vP.y+=.291*sin(vP.x*.872+z*.26+uTime*1.8)+.217*sin(z*.62-uTime*.88);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,ou=`
${Xo}
varying vec3 vP;
void main() {
  if(uMirror>.5)discard;
  vec2 p=vec2(vP.x,vP.z-uSectionZ);
  float reach=-riftEdge(vP.xz);
  float rolling=noise2(vec2(p.x*.64,p.y*.21)+uTime*.57);
  float rip=noise2(vec2(p.x*2.2,p.y*.73)+rolling*1.19-uTime*1.38);
  float tone=.277*noise2(p*.075)+.541*rolling+.182*rip;
  vec3 c=mix(vec3(.009,.11,.392),vec3(.01,.659,.802),tone);
  c+=vec3(.032,.115,.17)*smoothstep(.49,.533,tone);
  float run=reach-2.6*rolling-5.3*rip;
  float surge=(1.-smoothstep(6.,18.,run))*(1.-uPassage.w);
  float lines=.5+.5*sin(3.6*reach+6.7*rip-4.3*uTime);
  float wash=smoothstep(.39,.58,rip)*smoothstep(.68,.729,lines);
  float crest=smoothstep(.63,.65,tone)*smoothstep(.64,.71,rip);
  float pier=abs(mod(vP.z-uTravel-${Zt}+${(Kt/2).toFixed(1)},${Kt.toFixed(1)})-${(Kt/2).toFixed(1)});
  float eddy=length(vec2(min(abs(p.x),abs(p.x-returnX)),pier));
  float collar=(1.-smoothstep(.1,.76,abs(eddy-3.14-1.22*rolling)));
  c=mix(c,vec3(.823,1.,1.),sat(surge*(.59+.36*wash+.27*rip)+.62*crest+.55*collar));
  gl_FragColor=vec4(riftLight(c,vP),1.);
}
`,Bn=`
${gr}
varying vec3 vP,vN;
varying float vPhase;
void main(){
  vec4 seed=instanceMatrix[3];
  float t=fract(seed.y+uCascade/5.53);
  float z=mod(seed.x*492.+uSectionZ+246.,492.)-246.;
  vec3 size;
  #ifdef MIST
    t=.98+.016*sin(uCascade+22.4*seed.z);
    size=vec3(6.31,4.76,7.5)*(.64+.74*seed.z);
    float x=mouth(z,t)-uSide*(2.65+3.21*seed.w);
    float h=bottom+3.24+5.*seed.y+1.69*cos(2.42*uCascade+seed.x*158.);
    vP=vec3(x,h,z)+position*size;
    vPhase=seed.z;
  #else
    size=vec3(.119+seed.z*.191,.28+3.42*t,.193+seed.w*.2);
    float x=mouth(z,t)-uSide*(.38+1.271*seed.w+1.76*t);
    vP=vec3(x,bottom*t*t+.61*seed.z,z)+position*size;
    vPhase=t;
  #endif
  vN=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,nu=`
${Xo}
varying vec3 vP,vN;
varying float vPhase;
void main(){
  if(uMirror>.5)discard;
  float diffuse=smoothstep(-.24,.14,dot(normalize(vN),uLight));
  vec3 c=mix(vec3(.374,.707,.906),vec3(.954,1.,1.),diffuse);
  #ifdef MIST
    float rim=sat(dot(normalize(cameraPosition-vP),normalize(vN)));
    float alpha=(.31+.38*vPhase)*smoothstep(.01,.71,rim);
  #else
    float alpha=.89*(1.-smoothstep(.69,1.,vPhase));
  #endif
  gl_FragColor=vec4(riftLight(c,vP),alpha*(1.-uPassage.w));
}
`;function*yo(a,t,e,s,i,o,n){const r=a+1,l=r*(t+1),h=new Float32Array(l*3),c=new Float32Array(l*2),u=n?new Uint8Array(l*4):void 0,d=n?new Float32Array(l*3):void 0,f=l<=65535?new Uint16Array(6*a*t):new Uint32Array(6*a*t);let m=0;for(let v=0;v<=t;v++){v%16===15&&(yield);const g=v/t,x=(g-.5)*s+o;for(let b=0;b<=a;b++){const w=v*r+b,M=b/a,S=(M-.5)*e;if(h[3*w]=S,h[3*w+1]=i,h[3*w+2]=x,c[2*w]=M,c[2*w+1]=1-g,n&&d&&u){const A=n(S,x),z=(A+5.4)*.31+.058*Math.sin(3.71*x+1.47*S+Math.cos(S));h[3*w+1]=A,d[3*w]=(A-n(S+.42,x))/.42,d[3*w+1]=1,d[3*w+2]=(A-n(S,x+.42))/.42,u[w*4]=121+128*z,u[w*4+1]=179+71*z,u[w*4+2]=149+84*z}v===t||b===a||(f[m++]=w,f[m++]=w+r,f[m++]=w+1,f[m++]=w+r,f[m++]=w+r+1,f[m++]=w+1)}}const p=new Qt;return p.setIndex(new nt(f,1)),p.setAttribute("position",new nt(h,3)),p.setAttribute("uv",new nt(c,2)),d&&u&&(p.setAttribute("normal",new nt(d,3)),p.setAttribute("tint",new nt(u,4,!0))),p.boundingSphere=new Gs(new R(0,i,o),Math.hypot(e*.5,s*.5,7)),p}function au(a){const t=new B,e=new B,s=new Ds(.5,.5,1,9).rotateX(Math.PI/2),i=8690859,o=4811136,n=12043980;for(const h of[0,G]){t.rod([h,ps-4,0],[h,Me+.46,0],2.33,i,12,L.Paint,1.39);for(let c=0;c<10;c++){const u=Me-c*12-6,d=1.53+.09*c;t.rod([h,u-.2,0],[h,u+.2,0],d,o,12),t.rod([h,u+.2,0],[h,u+.33,0],d+.064,n,12),c%2!==0&&(t.rod([h,u-1.09,0],[h,u+.83,0],d+.33,i,12),t.rod([h,u+.83,0],[h,u+1.081,0],d+.48,n,12))}t.rod([h,ps-3,0],[h,ps+2.13,0],3.36,o,12,L.Paint,2.67);for(let c=0;c<12;c++){const u=c*1.5+.75;for(const d of[-1,0,1]){const f=d===0?1.116:.453;e.add(s,d===0?14479101:15923967,[h+1.212*d,.017*Math.sin(c*2.63+d),u],[f,.18,1.539])}}}for(let h=0;h<6;h++){const c=Me-24*h;t.box([G*.5,c,0],[G+.3,1.39,1.94],o),t.box([G*.5,c+.767,0],[G+.56,.171,2.04],n);for(const u of[-1,1])t.rod([G*.5+u*3.65,c-4.45,0],[G*.5,c,0],.46,o,7),t.rod([G*.5+u*3.65,c-4.45,0],[G*.5,c-1,0],.334,i,7)}const r=new it(t.bake(),a.materials.paint,49),l=new it(e.bake(),a.materials.paint,23);for(const h of[r,l]){for(let c=0;c<h.count;c++)h.setMatrixAt(c,new Q().makeTranslation(0,0,(c-(h.count>>1))*Kt));h.instanceMatrix.setUsage(vt)}return r.name="双线高架 · 深海墩柱",l.name="高架 · 轨间积雪",{piers:r,snow:l}}function*ru(a,t){const e=new W,s=K(t),i=a.u;e.name="海之裂隙";const o=[],n={value:0},r={value:0};let l=0;const h=s()<.54,c=(M,S,A=0,z=!1)=>{const T=new Y({vertexShader:M,fragmentShader:S,uniforms:{...i,uSide:{value:A},uPrism:n,uCascade:r},defines:z?{MIST:1}:{},side:M===On?It:we,transparent:!!A,depthWrite:M!==Bn});return T.forceSinglePass=!0,o.push(T),T},u=yield*yo(86,248,166,1030,ps,0),d=new $(u,c(iu,ou));d.name="下层海洋 · 150 米",yield;const{piers:f,snow:m}=au(a);yield,e.add(d,f,m);const p=yield*yo(576,46,1,1,0,0);yield;const v=[],g=[],x=new mt().add("fish").bake();for(const M of[-1,1]){const S=new $(p,c(On,su,M));S.name=M<0?"外海水幕":"近海水幕",S.frustumCulled=!1,S.renderOrder=2,e.add(S);const A=new it(x,a.materials.paint,97),z=new Q,T=new R;for(let P=0;P<A.count;P++){const _=Math.floor(P/12)*38-174;z.makeRotationY((P%2?.24:-.24)+Math.floor(P/12)%2*Math.PI),z.scale(T.setScalar(2+s()*3.5)),z.setPosition(M*s()*2,-5-12*Math.sin(_)**2-s()*6,_+s()*21),A.setMatrixAt(P,z)}A.computeBoundingSphere(),A.position.x=3.9+M*62,e.add(A),g.push(A);for(const P of[!1,!0]){const _=P?new Lo(1,1):new le(1),E=new it(_,c(Bn,nu,M,P),P?173:1142);E.name=P?"瀑脚 · 潮雾":"瀑布 · 水束",E.frustumCulled=!1,E.renderOrder=4;const C=new Q;for(let I=0;I<E.count;I++)C.setPosition(I*.61803398875%1,s(),s()),C.elements[15]=s(),E.setMatrixAt(I,C);E.userData.mist=P,v.push(E),e.add(E)}}const b=new vs,w=new Q;return{root:e,update({age:M,amount:S,travel:A,weather:z,quality:T,ocean:P}){const _=i.uPassage.value.w;r.value+=(M-l)*(1-_),l=M;const E=rt(A+Zt,Kt);f.position.z=m.position.z=E;const C=P.snowPack*k(0,.055,S);m.visible=C>.005,m.position.y=-.342+.19*C,n.value=Number(z==="clear"&&h);for(const I of v){const O=I.userData.mist?.51+.25*T.particles:.4*T.particles;I.count=Math.floor(I.instanceMatrix.count*Math.min(1,O)),I.visible=I.count>0&&_<.999&&S>(I.userData.mist?.14:.075)}for(let I=0;I<g.length;I++){const O=g[I];O.visible=_<.99&&S>.62,O.position.z=(M-15)*(6.2+1.3*I),O.position.y=-21*(1-k(.62,.95,S))}},setView(M){for(const S of[f,m]){if(!S.visible)continue;const A=S.instanceMatrix.count;S.count=0,S.frustumCulled=!1;for(let z=0;z<A;z++){const T=(z-(A>>1))*Kt;b.min.set(-3.7,S===m?-.55:ps-5,S.position.z+T-4),b.max.set(G+3.7,S===m?.1:Me+2,S.position.z+T+Kt),M.intersectsBox(b)&&S.setMatrixAt(S.count++,w.makeTranslation(0,0,T))}S.instanceMatrix.needsUpdate=!0}},dispose(){o.forEach(M=>M.dispose())}}}function xr(a,t){return-4.24+.37*Math.cos(a*.57+t*.31)+.42*Math.sin(t*.19-.41*a)+.28*Math.sin(a*.31+.061*t)}function*lu(a){const t=yield*yo(87,293,150,584,-4,-151,xr);return a.mesh(t,{name:"白沙 · 潮汐脊",outline:!1,shadow:!1})}function cu(){const a=new Ur(1,1),t=a.getAttribute("position");for(let e=0;e<t.count;e++){const s=t.getX(e),i=t.getY(e),o=t.getZ(e),n=1+.079*Math.cos(4*s+7*i+3*o)+.034*Math.sin(13*s-7*o);t.setXYZ(e,s*n,i>.7?.7+(i-.7)*.36:i,o*n)}return a.computeVertexNormals(),new B().add(a,10860950).bake()}function hu(a){const t=et("turtle",a,{outline:!1,shadow:!1}),e=et("manta",a,{outline:!1,shadow:!1}),s=[t,e].map((i,o)=>{const n=et(o?"mantaWing":"flipper",a,{outline:!1,shadow:!1}),r=n.clone();return r.scale.x=-1,o||(n.position.set(.368,-.029,-.365),r.position.set(-.368,-.029,-.365)),i.add(n,r),[n,r]});return t.scale.setScalar(1.24),{turtle:t,manta:e,move(i){const o=2.74*i,n=1.93*i;for(const[r,l]of[t,e].entries()){const c=i-(r?19.7:9.6),u=(r?16.8:13.86)+1.34*Math.sin(.78*c),d=(r?-1.32:-.84)+.24*Math.sin(1.86*c);l.visible=Math.abs(c)<6.8,l.position.set(u,d,6.92*c),l.rotation.set(.113*Math.cos(1.86*c),-.286*Math.cos(.78*c),.095*Math.sin(c),"YXZ")}for(let r=0;r<2;r++){const l=r===0?1:-1;s[0][r].rotation.set(.1*Math.sin(o),l*(.293+.39*Math.sin(o)),l*.51*Math.cos(o)),s[1][r].rotation.z=l*(.31*Math.cos(n)+.096*Math.sin(n*2)-.043)}}}}function uu(a,t){const e=Array.from({length:84},(r,l)=>{const h=l%6;return{species:l%3,x:[4,12.9,18.3,-4.2,14.6,20.8][h]+t()*1.68-1,z:-382+l*6+t()*3.1,phase:j*t(),pace:.43+.34*t(),fish:Array.from({length:45},(c,u)=>{const d=u*2.4;return{x:Math.sin(d)*(.22+t()*.84),y:-.21-t()*.71,z:u*.077+Math.cos(d)*.85,scale:.58+t()*.66,angle:t()-.5}})}}),s=Array.from({length:3},(r,l)=>{const h=new it(new mt().add("reefFish"+l).bake(),a.materials.paint,405);return h.name=["双带小丑鱼群","蓝吊鱼群","月斑蝶鱼群"][l],h.instanceMatrix.setUsage(vt),h.frustumCulled=!1,h}),i=new Q,o=new R,n=new Gs;return n.radius=4.91,{group:s,move(r,l,h,c,u){const d=Math.min(45,2*Math.round(9*h));for(const f of s)f.count=0;for(const f of e){const m=f.z+l;if(m<-52||m>73)continue;const p=f.phase+r*f.pace,v=f.x+1.24*Math.sin(p);if(n.center.set(v,c-.6,m+3.15*Math.cos(p)),!u.intersectsSphere(n))continue;const g=Math.atan2(-1.24*Math.cos(p),3.15*Math.sin(p)),x=Math.cos(g),b=Math.sin(g),w=s[f.species];for(let M=0;M<d;M++){const S=f.fish[M],A=.26*Math.sin(p*2.14+M);i.makeRotationY(g+.43*S.angle+A*.38).scale(o.setScalar(S.scale)),i.setPosition(v+x*(S.x+A)+b*S.z,S.y+.071*Math.cos(2.6*r+M*2.3),m+3.15*Math.cos(p)-b*(S.x+A)+x*S.z),w.setMatrixAt(w.count++,i)}}for(const f of s)f.visible=f.count>0,f.visible&&(f.instanceMatrix.clearUpdateRanges(),f.instanceMatrix.addUpdateRange(0,f.count*16),f.instanceMatrix.needsUpdate=!0)}}}function*du(a,t){const e=new W;e.name="翡翠珊瑚海";const s=K(t),i=yield*lu(a);yield;const o=new W,n=[],r=new Uint16Array(14);for(let g=0;g<r.length;g++){const x=new mt().add("coral"+g).bake();x.computeBoundingBox(),n.push(x),yield}const l=[],h=[-4.21,3.92,11.46,15.84,20.16,-9.34,24.96];for(let g=0;g<113;g++){g%20===0&&(yield);const x=-392+g*4.26+s()*.63;for(let b=0;b<h.length;b++){const w=h[b]+(s()-.5)*(b<2?1.24:3.13),M=x+s()*2.36,S=(g*3+b*5+Math.floor(s()*4))%14,A=xr(w,M),z=.67+.81*s();r[S]++;const T=n[S].boundingBox.max.y,P=S===2||S===3?(s()-.5)*1.56:j*s(),_=s()*1.37-1.11,E=Math.min(-.63,_-T*z),C=(E-A+.91)/1.79,I=new Q().makeRotationY(P+.54).scale(new R(1.22*z,C,1.52*z)).setPosition(w,E-C*.78,M),O=new Q().makeRotationY(P).scale(new R(z,z,z)).setPosition(w,E-.043,M);l.push({type:S,z:M,rock:I,coral:O,rank:s()*.71+(b>4?.29:0)})}}const c=n.map((g,x)=>{const b=new it(g,a.materials.paint,r[x]);return b.name="礁坪 · "+(x+1),b}),u=new it(cu(),a.materials.paint,l.length);u.name="石灰岩礁";const d=[...c,u];for(const g of d)g.frustumCulled=!1,g.instanceMatrix.setUsage(vt),o.add(g);const f=uu(a,s),m=hu(a);e.add(i,o,...f.group,m.turtle,m.manta);const p=new Gs;let v;return{root:e,update(g){var S,A;v=g;const{age:x,amount:b,distance:w,quality:M}=v;e.position.y=-7.58*(1-b)-11*(1-k(0,.77,b)),i.position.z=o.position.z=w,m.move(x),(S=m.turtle).visible&&(S.visible=M.flora>0),(A=m.manta).visible&&(A.visible=M.flora>0),o.visible=b>.058},setView(g){const{age:x,amount:b,distance:w,quality:M}=v,S=M.flora;for(const z of d)z.count=0;const A=.238+.294*S;p.radius=3.85;for(const z of l){if(z.rank>A||(p.center.setFromMatrixPosition(z.rock),p.center.y+=e.position.y,p.center.z+=w,!g.intersectsSphere(p)))continue;const T=c[z.type];T.setMatrixAt(T.count++,z.coral),u.setMatrixAt(u.count++,z.rock)}for(const z of d)z.visible=z.count>0,z.visible&&(z.instanceMatrix.clearUpdateRanges(),z.instanceMatrix.addUpdateRange(0,z.count*16),z.instanceMatrix.needsUpdate=!0);f.move(x,w,S,e.position.y,g);for(const z of f.group)z.visible&&(z.visible=b>.2)}}}const fu=`
${_a}
uniform float uStarTime,uPaintDetail;
uniform vec4 uOil;
uniform vec4 uOrbs[${ge.length}];
attribute vec4 aFoot,aStroke,aTint;
varying vec4 vBristle;
varying vec3 vPigment;
varying vec3 vDome;
void main(){
  float u=position.x,v=position.y,h=position.z;
  float kind=aStroke.w,seed=aTint.w,t=uStarTime;
  float phase=seed*231.+t*(.22+seed*.15);
  float paint=smoothstep(.21+.45*seed,.53+.45*seed,uOil.x);
  float tip=pow(max(.003,1.-u*u),.32)+.035*sin(phase+u*11.);
  float width=aStroke.x*(1.21-.071*uPaintDetail)*paint;
  vec2 xy;
  if(kind>29.5){
    // 月相由两组有独立曲率的短笔绘成。暗面围绕月影转，钩状的亮面围绕月心转。
    vec4 orb=uOrbs[0];
    float a=aFoot.z+.008*t+u*aStroke.y*paint;
    float radius=aFoot.w+tip*width*v+.021*sin(phase+3.*a);
    vec2 center=kind>30.5?vec2(-.385,-.228):vec2(0.);
    float size=orb.z*orbScale();
    xy=orb.xy+(center+vec2(cos(a),sin(a))*radius)*size/uChart;
    vPigment=aTint.rgb*(.951+.089*sin(phase));
  }else if(kind>=10.){
    int i=int(kind-10.+.1);
    vec4 orb=uOrbs[i];
    float a=aFoot.z+(.007+.009*seed)*t+u*aStroke.y*paint;
    float r=aFoot.w+tip*width*v+.013*sin(phase+a*2.);
    r+=aFoot.w*(.038*sin(a*3.+orb.w)+.016*sin(5.*a+t*.096+orb.w));
    float size=orb.z*orbScale();
    xy=orb.xy+vec2(cos(a),sin(a))*r*size/uChart;
    vPigment=aTint.rgb*(.958+.092*sin(t*(.53+orb.w*.061)+orb.w*7.));
    if(i==0){
      float dusk=1.-smoothstep(-.89,.18,cos(a-.541)+.17*sin(phase));
      vPigment=mix(vPigment,vPigment.bgr*vec3(.49,.726,1.04)+vec3(.049,.106,.197),dusk*.79);
    }
  }else{
    vec2 axis=aFoot.zw;
    vec2 tangent=normalize(axis*vec2(1.65,1.));
    vec2 normal=vec2(-tangent.y/1.65,tangent.x);
    xy=aFoot.xy+axis*(u*paint+.59*sin(phase));
    xy+=normal*(tip*v*width+(u*u-.35)*aStroke.y);
    if(kind>0.){
      bool major=kind<1.5;
      vec2 c=major?vec2(.378,.243):vec2(.567,.277);
      vec2 q=(xy-c)*vec2(1.61,1.);
      float weight=1.-smoothstep(.004,major?.258:.174,length(q));
      float turn=weight*(major?.061:-.073)*t;
      xy=c+mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q/vec2(1.61,1./spiralScale());
    }else{
      xy+=vec2(.0037*sin(t*.097+xy.x*16.2),.0054*sin(t*.13+xy.x*11.));
    }
    vPigment=aTint.rgb;
  }
  vDome=vec3(xy,kind);
  vBristle=vec4(u,v,h,seed);
  // 位于不同半径的弧面层。隆起处朝观察者靠近，交叠时由深度决定哪一笔在上。
  float radius=488.-aStroke.z*36.-seed*3.3-h*(.36+2.3*seed);
  vec3 p=vaultRay(xy)*radius;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
  if(paint<.008)gl_Position=vec4(2.,2.,2.,1.);
}
`,pu=`
#define VAULT_DAB
uniform vec2 uChart;
${Pa}
uniform vec4 uOrbs[${ge.length}];
varying vec3 vDome;
bool occludedByStar(vec3 p,float seed,float hair){
  float size=orbScale();
  float grain=.872+.201*seed+.034*hair;
  if(p.z>29.5){
    vec2 r=(p.xy-uOrbs[0].xy)*uChart/(uOrbs[0].z*size);
    float edge=length(r+vec2(.385,.228))+.019*hair+.016*sin(13.*r.y);
    return length(r)>.902+.024*hair || (p.z>30.5?edge>.804:edge<.781);
  }
  if(p.z>9.5){
    int i=int(p.z-9.9);
    vec4 orb=uOrbs[i];
    vec2 r=(p.xy-orb.xy)*uChart;
    float radius=orb.z*size*(i==0?.947+.006*hair:.68);
    return dot(r,r)<radius*radius;
  }
  for(int i=0;i<${ge.length};i++){
    vec4 orb=uOrbs[i];
    vec2 r=(p.xy-orb.xy)*uChart;
    float radius=orb.z*size*grain*(i==0?1.61:2.48);
    if(dot(r,r)<radius*radius)return true;
  }
  return false;
}
${_i}
`,mu=[1456503,2637445,3301795,2316689,2451881,2376580,1126001,3697573],Vi=[1130113,2843042,5344698,7251399,10209230,13228472,9681615,5675706,2708892,1193075],Un=[3171217,4489133,9283733,11256721,14730060,15842070,16768582,16773010],vu=[3565973,5278897,7514035,11652781,14608519,16311665,16772729,16774573],gu=[2310023,4681369,9019805,12367737,15642188,15835414,16760902,16767858],xu=[15110422,15904267,16762383,16768544,16769099,16774049],yu=[1260649,2116474,3173763,2185859,3372952,5933716],Hi=[5668525,7844034,10865094,13554325,11190452,7910591,8628930,3375273];function*yr(a,t){const e=K(t^125951731),s=[],i=(p,v)=>p+(v-p)*e(),o=p=>p[Math.floor(e()*p.length)];function n(p,v,g,x,b,w,M,S,A){const z=i(.869,1.082)/255;s.push([p,v,g,x,b,w,M,S,(A>>16)*z,(A>>8&255)*z,(A&255)*z,e()])}for(let p=0;p<4930;p++){const v=i(-.253,1.252),g=i(-.136,.558),x=.34*Math.cos(10*v+5*g)+.39*Math.sin(7*g+4*v)+i(-.212,.211),b=i(.006,.0195);n(v,g,b,x*b,i(.00135,.004),i(-9e-4,.0013),.04,0,g>.422&&e()<.43?o(Hi):o(mu))}yield;function r(p,v,g,x,b,w=0){const M=new Ie(p.map(([P,_])=>new R(P*1.61,_,0)));M.arcLengthDivisions=320;const S=M.getLength(),A=new R,z=new R,T=new R;for(let P=0;P<g;P++){const _=(P+.5)/g,E=i(-.015,.015);for(let C=e()*.023;C<S;){const I=C/S,O=i(.0097,.035),D=v/g*i(.73,1.67);C+=O*i(1.46,2.56),M.getPointAt(I,A),M.getTangentAt(I,z),M.getTangentAt(Math.min(.999,I+O/S),T);const U=(z.x*T.y-z.y*T.x)*O*.49,N=.16+.84*Math.pow(Math.sin(Math.PI*I),.47),q=((_-.5)*2*v+.002*Math.sin(36*I+P*.4)+E*.14)*N,H=x[Math.min(x.length-1,Math.max(0,Math.floor((_+i(-.085,.085))*x.length)))];n((A.x-z.y*q)/1.61,A.y+z.x*q,z.x*O/1.61,z.y*O,D*(.4+.6*N),U,b+.09*e(),w,H)}}}r([[-.32,.373],[-.021,.331],[.104,.271],[.217,.218],[.325,.116],[.426,.151],[.481,.267],[.515,.308],[.635,.245],[.826,.345],[1.29,.21]],.059,31,Vi,.22),r([[-.3,.209],[.01,.204],[.078,.273],[.199,.319],[.293,.292],[.386,.338],[.52,.321],[.58,.22],[.698,.177],[.859,.309],[1.31,.319]],.036,18,Vi,.16),r([[-.29,.453],[.148,.437],[.241,.393],[.369,.419],[.485,.401],[.61,.443],[.809,.368],[.94,.41],[1.22,.379]],.045,19,Hi,.33),r([[-.21,.498],[.129,.481],[.38,.455],[.59,.495],[.75,.446],[.989,.423],[1.19,.47]],.025,14,Hi,.34),yield;for(const p of[!0,!1]){const v=[];for(let g=0;g<60;g++){const x=g/59,b=(p?3.02:-.33)+(p?1:-1)*x*9.87,w=(p?.182:.136)*Math.pow(1-x,1.23)+.004;v.push([(p?.378:.567)+Math.cos(b)*w/1.61,(p?.243:.277)+Math.sin(b)*w*.83])}r(v,p?.041:.029,p?24:17,Vi,.54,p?1:2)}yield,ge.forEach((p,v)=>{const g=v===0?17:10,x=v===0?1.916:i(2.5,3.68),b=v===0?Un:v%4===0||v%4===1?vu:v%4===2?gu:Un;for(let w=0;w<g;w++){const M=w/g,S=x*(1-M)+(v===0?.936:.43)*M,A=b[Math.floor(M*b.length)],z=Math.round((v===0?38:9)*S+3);for(let T=0;T<z;T++){if(e()<.198+.248*(1-M))continue;const P=(T+e()*.56)*j/z;n(p.x,p.y,P,S+i(-.024,.024),i(.34,.84)*(x-.62)/g,i(3.98,8.2)/z,.766+.198*M,v+10,A)}}});for(const p of[!0,!1]){const v=p?yu:xu,g=p?31:30;for(let x=0;x<13;x++){const b=.052+.072*x,w=Math.max(13,Math.round(b*64));for(let M=0;M<w;M++){const S=(M+.61*e())*j/w;if(!p&&b<.294)continue;const A=Math.floor(i(0,.79)*v.length+x*.085);n(0,0,S,b+i(-.023,.023),i(.026,.053),i(3.57,7.4)/w,.951+e()*.07,g,v[A])}}}for(let p=s.length-1;p>0;p--){const v=Math.floor(e()*(p+1)),g=s[p];s[p]=s[v],s[v]=g}const l=Xs(5,3),h=[],c=[],u=[];for(const p of s)h.push(p[0],p[1],p[2],p[3]),c.push(p[4],p[5],p[6],p[7]),u.push(p[8],p[9],p[10],p[11]);Rt(l,"aFoot",h),Rt(l,"aStroke",c),Rt(l,"aTint",u);const d=new Y({name:"Sea/ImpastoSky",vertexShader:fu,fragmentShader:pu,uniforms:a,side:It}),f=new $(l,d);f.frustumCulled=!1,f.renderOrder=-700,f.name="夜空 · 流动的厚涂笔触";const m=s.length;return{sky:f,update(p){l.instanceCount=Math.round(m*[.187,.373,.68,1][p])},dispose(){d.dispose()}}}const wu=`
${Bo}
uniform float uStarTime,uSectionZ,uMirror;
uniform vec4 uOil;
uniform vec3 uMoon;
attribute vec4 aField,aShape;
varying vec4 vBristle;
varying vec3 vPigment;
void main(){
  float u=position.x,v=position.y,h=position.z,seed=aShape.x;
  float z=mod(aField.y+uSectionZ,137.)-63.;
  float wave=.43*sin(.91*uStarTime+seed*143.);
  float shape=smoothstep(seed*.21,.39+seed*.59,uOil.y);
  float fall=1.-smoothstep(39.,61.,abs(z));
  float amount=shape*fall*(1.-.68*uOil.w);
  float len=u*aField.z*amount;
  vec2 point=vec2(aField.x+.13*wave,z)+vec2(v*aField.w*amount*sqrt(max(.003,1.-u*u))+
    len*aShape.y+.055*u*u*amount,len);
  vec3 w=surfaceWave(point);
  vec3 p=vec3(point.x,w.x*(1.-uOil.y*(.36+.61*uOil.w)*smoothstep(3.7,33.,abs(point.x))),point.y);
  p.y+=(-.016+h*aShape.z)*amount;
  float direction=dot(normalize(vec2(aField.x,z)-cameraPosition.xz),normalize(uMoon.xz));
  float gold=smoothstep(.961,.997,direction)*(.54+.42*sin(165.*seed+uStarTime*1.26));
  vec3 cold=mix(vec3(.051,.174,.419),vec3(.306,.665,.819),seed);
  vPigment=mix(cold,vec3(1.,.79,.143),max(gold,step(.943,aShape.w)*.74));
  vBristle=vec4(u,v,h,seed);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  if(amount<.01 || uMirror>.5)gl_Position=vec4(2.,2.,2.,1.);
}`;function bu(a,t){const e=K(t^75680),s=[],i=[],o=Xs(4,3);for(let l=0;l<3460;l++){const h=(e()>.38?1:-1)*(1.982+31*e());s.push(h,137*e(),.281+e()*.96,.029+e()*.144),i.push(e(),.28*(e()-.5),.046+.096*e(),e())}Rt(o,"aField",s),Rt(o,"aShape",i);const n=new Y({name:"Sea/ThickWater",uniforms:a,vertexShader:wu,fragmentShader:_i,side:It}),r=new $(o,n);return r.name="海面 · 蓝金色刀痕",r.frustumCulled=!1,{mesh:r,update(l){r.visible=a.uOil.value.y>.04,o.instanceCount=[396,946,2018,3460][l]},dispose(){n.dispose()}}}const Mu=`
uniform vec4 uOil;
attribute vec4 aCenter,aTangent,aNormal;
varying vec4 vBristle;
varying vec3 vPigment;
void main(){
  vec3 axis=aTangent.xyz;
  vec3 normal=aNormal.xyz;
  vec3 side=cross(normal,axis);
  float u=position.x,v=position.y,h=position.z;
  float seed=aNormal.w;
  float pressure=smoothstep(.06+.28*seed,.43+.49*seed,uOil.z);
  vec3 p=aCenter.xyz+axis*(u*pressure*aTangent.w);
  p+=side*(v*pressure*aCenter.w*sqrt(max(.003,1.-u*u)));
  p+=normal*(pressure*(.003+.013*h+.008*seed)-.001);
  vec3 blue=mix(vec3(.331,.54,.794),vec3(.759,.853,.897),seed);
  vec3 vermilion=mix(vec3(.524,.061,.05),vec3(1.,.25,.116),seed);
  vPigment=aCenter.y>1.625 && aCenter.y<1.955 ? vermilion:blue;
  vBristle=vec4(u,v,h,seed);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  if(pressure<.02)gl_Position=vec4(2.,2.,2.,1.);
}`;function Wn(a,t){const e=new mt().add(t?"cab":"shell").bake(),s=e.getAttribute("position"),i=e.getAttribute("tint"),o=e.index,n=K(a),r=new R,l=new R,h=new R,c=new R,u=new R,d=new R,f=new R,m=new R,p=new R,v=[],g=[],x=[];for(let w=0;w<o.count;w+=3){const M=o.getX(w),S=Math.round(i.getW(M)*255);if(S!==L.Enamel&&S!==L.Livery&&S!==L.Roof)continue;r.fromBufferAttribute(s,M),l.fromBufferAttribute(s,o.getX(w+1)),h.fromBufferAttribute(s,o.getX(w+2)),u.subVectors(l,r),d.subVectors(h,r),f.crossVectors(u,d);const A=.5*f.length();if(A<.0017||(f.normalize(),f.y<-.47||f.x<-.2))continue;const z=u.lengthSq(),T=d.lengthSq(),P=u.dot(d),_=4*A*A,E=Math.floor(A*48+n());for(let C=0;C<E;C++){let I=function(V){const J=V.dot(u),ct=V.dot(d),dt=(T*J-P*ct)/_,ht=(z*ct-P*J)/_;return .762*Math.min(U/(Math.abs(dt)+1e-7),D/(Math.abs(ht)+1e-7),(1-U-D)/(Math.abs(dt+ht)+1e-7))};const O=Math.sqrt(n()),D=O*n(),U=O-D;if(c.copy(r).addScaledVector(u,U).addScaledVector(d,D),c.y<.791||c.z<-.254||c.y<3.54&&c.x<1.41&&!t)continue;const N=f.y>.64?.34:.087;if(m.set(t?1:0,(n()-.5)*N,t?0:1).projectOnPlane(f),m.lengthSq()<.01)continue;m.normalize(),p.crossVectors(f,m);const q=Math.min(I(m),.084+n()*.236),H=Math.min(I(p),.018+n()*.044);H<.009||q<.034||(v.push(c.x,c.y,c.z,H),g.push(m.x,m.y,m.z,q),x.push(f.x,f.y,f.z,n()))}}e.dispose();const b=Xs(4,3);return Rt(b,"aCenter",v),Rt(b,"aTangent",g),Rt(b,"aNormal",x),b.instanceCount=v.length/4,b}function Su(a,t){const e=new Y({name:"Sea/Vermilion",uniforms:a,vertexShader:Mu,fragmentShader:_i,side:It}),s=new W;s.name="白瓷与朱红 · 车漆肌理";const i=Wn(t,!1),o=Wn(t+1,!0),n=Array.from({length:5},(r,l)=>{const h=new $(l===4?o:i,e);return h.name=l===4?"车头笔迹":"侧壁笔迹",h.frustumCulled=!1,h.matrixAutoUpdate=!1,s.add(h),h});return{group:s,sync(r){if(s.visible=!!r&&a.uOil.value.z>.04,!!r)for(let l=0;l<n.length;l++){const h=n[l],c=r[l===4?0:l];h.visible=l===4||l<=a.uPaintDetail.value,h.matrix.multiplyMatrices(c.parent.matrix,c.matrix),h.matrixWorldNeedsUpdate=!0}},dispose(){e.dispose()}}}const qn=`
attribute vec4 tint;
#ifdef RIDGE
attribute float aCoastRadius;
uniform float uCoastAnchor;
varying float vElevation;
#endif
varying vec3 vPaint,vPoint,vNormal;
varying float vLight;
void main(){
  vPaint=tint.rgb;
  vLight=step(.1201,tint.a);
  vPoint=position;
  vNormal=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
  #ifdef RIDGE
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    vElevation=p.y;
    // 沿观景射线找到原山带的海岸。升起时回到油画的纵深，轮廓不会向两侧滑移。
    if(uCoastAnchor>0.){
      vec2 origin=cameraPosition.xz;
      vec2 ray=normalize(p.xz-origin);
      float foot=dot(origin,ray);
      float radius=aCoastRadius;
      float distanceToShore=sqrt(max(0.,foot*foot+radius*radius-dot(origin,origin)))-foot;
      p.xz=mix(p.xz,origin+ray*distanceToShore,uCoastAnchor);
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  #else
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  #endif
}`,jn=`
${ce}
${$s}
varying vec3 vPaint,vPoint,vNormal;
varying float vLight;
#ifdef RIDGE
varying float vElevation;
#endif
void main(){
  #ifdef RIDGE
    if(vElevation < (uMirror > .5 ? .005 : -.14))discard;
  #endif
  vec3 n=normalize(vNormal);
  vec2 uv=vPoint.zy+vec2(.357,.193)*vPoint.x;
  if(abs(n.y)>.72)uv=vPoint.zx;
  float slope=.6*cos(uv.x*.107+uv.y*.29)+.48*sin(uv.x*.332-uv.y*.28);
  vec2 ink=loadedBrush(vec2(uv.x*.49,(uv.y+slope)*2.38));
  float tone=.47+.39*dot(n,uMoon)+.21*n.y;
  float dark=smoothstep(.02,.43,dot(vPaint,vec3(.28,.62,.1)));
  vec3 color=vPaint*(.61+.48*tone+.33*ink.x);
  color+=vec3(.042,.073,.162)*(.24+dark*.63+ink.x*.38+ink.y*.19);
  float trees=1.-smoothstep(.09,.29,vPaint.b);
  color+=trees*vec3(.011,.034,.018)*ink.y;
  color=mix(color,vec3(1.,.747,.15)+vec3(.052,.121,.224)*ink.x,vLight*.97);
  float fill=1.-smoothstep(32.,44.,uStarTime)+smoothstep(64.,76.,uStarTime);
  #ifdef RIDGE
    // 入场与退场只靠真实山体升降；星鲸出场时仍沿用海天合拢的笔触消融。
    float fade=fill;
  #else
    float fade=fill*smoothstep(3.3,11.,uStarTime)*(1.-smoothstep(78.,87.,uStarTime));
  #endif
  float d=noise2(uv*vec2(.096,.411));
  float a=smoothstep(.19*d,.79+.19*d,fade);
  if(a<.002)discard;
  gl_FragColor=vec4(color,a);
}`;function ku(a,t){const i=[],o=[],n=[],r=[],l=[1389665,2513038,1917822,2641295,3437470];for(let u=0;u<=18;u++){const d=u/18;for(let f=0;f<=156;f++){const m=(f/156-.5)*623,p=Math.sin(m*.076+.48*a+d*4.3),g=-3+(16.2+7.84*Math.cos(m*.044-a*2)+6.08*p+2.34*Math.sin(m*.23)+4.2*a)*Math.pow(Math.sin(Math.PI*d),.67);i.push(-118-a*61-92*d+4.28*p,g,m),r.push(118.39+39.827*a+42.134*d);const x=l[(Math.floor(8.23*d+.81*p)+a+5)%5];o.push(x>>16,x>>8&255,x&255,0);const b=u*157+f;f<156&&u<18&&n.push(b,b+156+1,b+1,b+1,b+156+1,b+156+2)}}const h=new Qt;h.setAttribute("position",new ae(i,3)),h.setAttribute("tint",new ha(o,4,!0)),h.setAttribute("aCoastRadius",new ae(r,1)),h.setIndex(n),h.computeVertexNormals();const c=new $(h,t);return c.name="群青远山 "+(a+1),c.renderOrder=-17-a,h.computeBoundingBox(),{mesh:c,drop:h.boundingBox.max.y+.36}}function*zu(a,t){const e=K(t^9534094),s=new Y({uniforms:a.u,vertexShader:qn,fragmentShader:jn,name:"Sea/Provence",transparent:!0,side:It});s.forceSinglePass=!0;const i=new W;i.name="圣雷米 · 入夜";const o={value:1},n=new Y({name:"Sea/ProvenceRidge",vertexShader:qn,fragmentShader:jn,defines:{RIDGE:1},uniforms:{...a.u,uCoastAnchor:o},transparent:!0,side:It});n.forceSinglePass=!0;const r=[0,1,2].map(g=>ku(g,n)),l=new W;l.name="暖窗与钟楼",i.add(l,...r.map(g=>g.mesh));for(let g=0;g<3;g++){const x=new mt,b=-84-g*10.1;for(let M=-11;M<=12;M++){if(g>=1&&Math.abs(M)<=1)continue;const S=M*8.14+1.74*e(),A=.831+.195*e();x.add("eveningHome"+Math.floor(8*e()),[b+1.4*e(),1.51*g+.47*e(),S],[A,.793+.38*e(),A],Math.PI/2+(e()-.5)*1.38)}const w=new $(x.bake(),s);w.name="暮色石屋 · "+(g+1),w.renderOrder=-9-g,l.add(w),yield}const h=et("eveningAbbey",a,{outline:!1,shadow:!1});h.material=s,h.position.set(-98,1.6,0),h.rotation.y=1.284,h.renderOrder=-10,l.add(h);const c=new Fe(34,4.7,202,7,2,56),u=c.getAttribute("position"),d=[];for(let g=0;g<u.count;g++){const x=u.getX(g),b=u.getY(g),w=u.getZ(g);u.setXYZ(g,x+.814*Math.sin(w*.21),b-.121*x+.281*Math.cos(w*.18),w),d.push(29,58,83,0)}c.setAttribute("tint",new ha(d,4,!0)),c.computeVertexNormals();const f=new $(c,s);f.position.set(-94,-1.85,2),f.renderOrder=-12,l.add(f);const m=new mt;for(let g=0;g<17;g++){const x=.19+e()*.53;m.add("eveningCypress"+g%5,[-79+e()*2,-1,-91+g*11.15+e()*3],[x,x,x],e()*6)}const p=new $(m.bake(),s);p.renderOrder=-8,l.add(p),yield;const v=Array.from({length:5},(g,x)=>{const b=et("eveningCypress"+x,a,{outline:!1,shadow:!1}),w=[.66,1.26,.87,.47,.86][x];return b.scale.set(w*1.16,w,w),b.rotation.y=e()*6,b.material=s,b.renderOrder=-3,i.add(b),b});return{shore:i,update(g){const x=k(46,61,g);i.visible=g>3&&g<87&&!(g>44&&g<64),l.position.z=(g-21)*3.42-9-x*181;const b=Math.max(0,Na(g));o.value=1-k(0,1,b),r.forEach(({mesh:M,drop:S},A)=>{M.position.set(0,-S*(1-b),(g-24)*(.51+.41*(2-A))),M.visible=b>0});const w=(g-17-x*57)*5.39;v.forEach((M,S)=>{M.position.set(-38-S%2*6,-.98,[33,41.5,49.6,-55,-61.8][S]+w),M.rotation.z=.023*Math.sin(.44*g+S)-.047})},dispose(){s.dispose(),n.dispose()}}}const Au=`
uniform vec4 uBreach,uFall;
attribute vec4 aSpray,aFlow;
varying vec3 vColor;
void main(){
  float whale=aFlow.w;
  vec4 hit=mix(uFall,uBreach,whale);
  float t=hit.z-aFlow.x;
  float speed=aSpray.z;
  float k=t*4.91/speed;
  if(k<0. || k>1.){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec2 outward=aSpray.xy;
  vec2 origin=hit.xy+outward*mix(vec2(.4),vec2(1.3,3.96),whale);
  vec2 horizontal=outward*aSpray.w;
  vec3 axis=normalize(vec3(horizontal.x,speed-9.82*t,horizontal.y));
  vec3 side=vec3(-outward.y,0.,outward.x);
  vec3 p=vec3(origin.x+horizontal.x*t,.025+t*(speed-4.91*t),origin.y+horizontal.y*t);
  float thick=aFlow.y*(1.-smoothstep(.74,1.,k));
  float tall=thick*(1.37+3.6*abs(1.-2.*k));
  p+=side*position.x*thick+axis*position.y*tall+cross(side,axis)*position.z*thick;
  float honey=smoothstep(.17,.59,aFlow.z+.2*k);
  vec3 blue=mix(vec3(.141,.378,.81),vec3(.602,.847,.996),normal.x*.4+.45);
  vec3 gold=mix(vec3(1.,.679,.078),vec3(1.,.99,.688),.5+.27*normal.y+.19*aFlow.z);
  vColor=mix(blue,gold,honey);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Tu=`
varying vec3 vColor;
void main(){gl_FragColor=vec4(vColor,1.);}
`;function Pu(a,t){const e=K(t^1066146236),s=new Ao,i=new le(1);for(const h of["position","normal"])s.setAttribute(h,i.getAttribute(h));const o=[],n=[];for(let h=0;h<664;h++){const c=h%4!==0,u=e()*j,d=.36+.54*e()+.12*Math.sin(7*u),f=(c?11.7:7.92)*d;o.push(Math.cos(u),Math.sin(u),f,(c?3.89:2.7)*(.46+.74*e())),n.push(.26*e()+(c?.19:0)*Math.abs(Math.sin(u)),(.049+.068*e())*(c?1.34:1),e(),+c)}Rt(s,"aSpray",o),Rt(s,"aFlow",n);const r=new Y({name:"Sea/StarSpray",uniforms:a,vertexShader:Au,fragmentShader:Tu}),l=new $(s,r);return l.name="星屑 · 溅起的金色水冠",l.frustumCulled=!1,{mist:l,update(h){const c=a.uBreach.value.z,u=a.uFall.value.z;l.visible=c>=0&&c<2.91||u>=0&&u<1.98,s.instanceCount=[171,272,458,664][h]},dispose(){r.dispose(),i.dispose()}}}const _u=`
#include <skinning_pars_vertex>
varying vec3 vRest,vNormal,vGlobal;
void main(){
  mat4 pose=getBoneMatrix(skinIndex.x)*skinWeight.x+getBoneMatrix(skinIndex.y)*skinWeight.y
    +getBoneMatrix(skinIndex.z)*skinWeight.z+getBoneMatrix(skinIndex.w)*skinWeight.w;
  pose=bindMatrixInverse*pose*bindMatrix;
  vGlobal=(modelMatrix*pose*vec4(position,1.)).xyz;
  vRest=position;
  vNormal=normalize(mat3(modelMatrix)*mat3(pose)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(vGlobal,1.);
}`,Cu=`
${ce}
${$s}
varying vec3 vRest,vNormal,vGlobal;
void main(){
  if(vGlobal.y<-.1 && uMirror>.5)discard;
  float d=uStarTime-(57.25+vRest.z*.235);
  vec3 n=normalize(vNormal);
  vec2 uv=vec2(vRest.z,vRest.y+vRest.x*.442);
  float wake=.147*sin(uv.x*2.37+uv.y*3.)+.081*cos(uv.y*7.-uv.x*1.3);
  vec2 paint=loadedBrush(vec2(uv.x*1.62,(uv.y+wake)*12.));
  d+=paint.x*.33+.091*sin(vRest.y*8.);
  if(d>.14)discard;
  float facing=.5+.5*dot(n,uMoon);
  float rim=pow(1.-abs(dot(n,normalize(cameraPosition-vGlobal))),2.5);
  float band=smoothstep(.24,.83,facing+.17*paint.x);
  vec3 blue=mix(vec3(.022,.068,.22),vec3(.115,.389,.777),band);
  blue=mix(blue,vec3(.55,.787,.917),smoothstep(.154,1.12,-n.y+paint.x*.18)*.78);
  vec3 amber=vec3(1.,.871,.295);
  float milkyWay=.3+.7*(1.-smoothstep(.0,1.25,abs(uv.y-.38-.611*sin(uv.x*.806))));
  vec2 stars=vec2(uv.x*2.32,uv.y*3.5);
  vec2 id=floor(stars);
  vec2 r=fract(stars)-vec2(.22+.53*hash21(id+2.),.21+.55*hash21(id));
  float rare=step(.889,hash21(id+.012));
  float glint=1.-smoothstep(.025,.146,min(abs(r.x),abs(r.y))*1.97+length(r)*.33);
  float star=step(.82-.443*milkyWay,hash21(id+.012))*(1.-smoothstep(.023,.216,length(r)))+rare*glint;
  float speck=smoothstep(.354,.604,paint.x)*smoothstep(.27,.73,paint.y);
  blue+=vec3(.069,.201,.264)*paint.x+milkyWay*vec3(.029,.091,.176);
  blue+=vec3(.214,.319,.329)*rim*rim;
  blue+=amber*(star*(.78+.22*sin(hash21(id)*47.+uStarTime*1.6))+speck*.66+.24*rim);
  blue=mix(blue,amber,smoothstep(-.26,.135,d));
  gl_FragColor=vec4(blue,1.);
}`,Lu=`
attribute vec4 aBirth,aDrift;
uniform float uStarTime;
varying vec3 vLight;
void main(){
  float age=uStarTime-aBirth.w;
  float life=clamp(age/aDrift.w,0.,1.);
  float seed=aDrift.z;
  float r=sin(3.14159265*life);
  vec3 p=aBirth.xyz;
  p+=vec3(aDrift.x*(life+.16*sin(7.*life)),aDrift.y*life*(.52+.48*life),
          sin(seed*33.+life*5.3)*r*7.+(seed-.5)*24.*life);
  p.x-=17.*life*life;
  p.y+=1.67*life*sin(life*5.+seed*77.);
  float pulse=.74+.26*sin(3.5*age+seed*62.);
  float scale=(.085+.176*seed)*pulse*smoothstep(-.19,.28,age)*(1.-smoothstep(.61,1.,life));
  vec3 vertex=p+position*vec3(.89,1.+2.04*life,.91)*scale;
  gl_Position=projectionMatrix*viewMatrix*vec4(vertex,1.);
  vLight=mix(vec3(1.,.715,.137),vec3(1.,1.,.877),seed*.85+normal.y*.17)*(.79+.32*pulse);
}`,Ru=`
varying vec3 vLight;
void main(){gl_FragColor=vec4(vLight,1.);}
`;function Iu(a,t){const e=a.u,s=rr(a);s.root.name="星鲸 · 月前一跃";const i=s.root.getObjectByName("蓝鲸 · 体表"),o=s.root.getObjectByName("轮廓");o.visible=!1,i.layers.disable(De);const n=new Y({name:"Sea/Cetus",vertexShader:_u,fragmentShader:Cu,uniforms:e});i.material=n;const r=new W;r.name="星鲸与归天的金砂";const l=new Ao,h=new le(1);for(const T of["position","normal"])l.setAttribute(T,h.getAttribute(T));const c=new Y({name:"Sea/WhaleStardust",uniforms:e,vertexShader:Lu,fragmentShader:Ru}),u=new $(l,c);u.frustumCulled=!1,u.name="星鲸 · 金砂",r.add(s.root,u);const d=K(t^14600633),f=i.geometry.getAttribute("position"),m=2380,p=Array.from({length:m},()=>Math.floor(d()*f.count)),v=[];for(let T=0;T<m;T++)v.push(18*Math.cos(d()*j),27+32*d(),d(),6.9+5.93*d());Rt(l,"aDrift",v);const g=new ze(new Float32Array(m*4),4);l.setAttribute("aBirth",g);const x=new R,b=new ot,w=new R;let M=4.47;const S=T=>x.z-M*T*(1-.236*Math.tanh(T*.38)),A=T=>{const P=T-52,_=x.x-1.82*Math.sin(P*.36),E=S(P),C=x.y*(1-(P/6.48)**2);s.pose(at(.477+P*.047),_,E,.089),s.root.position.y=C,s.root.updateMatrixWorld(!0)};function z(){b.copy(e.uChart.value);const T=Ta(b),P=e.uMoon.value,_=(T.x+35.9)/-P.x;x.copy(T).addScaledVector(P,_);const E=Math.max(.53,b.x)*_/Math.hypot(1,.362*b.y),C=at(E*.0203,1.28,2.31);x.z+=E*.153,x.y-=1.26*C,M=E*.0388,s.root.scale.setScalar(C);const I=Array.from({length:55},()=>[]);p.forEach((O,D)=>{const U=at(Math.round(27+f.getZ(O)*3.09),0,54);I[U].push(D)}),I.forEach((O,D)=>{if(!O.length)return;const U=57.25+(D-27)*.235/3.09;A(U);for(const N of O)i.getVertexPosition(p[N],w).applyMatrix4(i.matrixWorld),g.setXYZW(N,w.x,Math.max(.018,w.y),w.z,U)}),g.needsUpdate=!0}return z(),{group:r,update({age:T,quality:P,ocean:_}){if(r.visible=T>=42.8&&T<72,!r.visible)return;b.equals(e.uChart.value)||z(),s.root.visible=T<=59.91,s.root.visible&&A(T),u.visible=T>=55,l.instanceCount=[413,907,1630,m][P.detail];const E=T>52,C=E?57.81:45.94,I=T-C;if(I>=0&&I<6.3){const O=S(C-52),D=x.x+(E?-1.29:1.29);e.uBreach.value.set(D,O,I,1-k(2,6.3,I)),_.ring(D,O,.92+I*2.2,.79*(1-I/6.3))}},dispose(){s.dispose(),c.dispose(),n.dispose(),h.dispose()}}}function*Eu(a,t){const e=yield*yr(a.u,t),s=new W;return s.name="画家的来信 · 星月镜海",s.add(e.sky),{root:s,update({quality:i}){e.update(i.detail)},dispose(){e.dispose()}}}function*Du(a,t){const e=new W,s=a.u;e.name="星月夜";const i=yield*yr(s,t);yield;const o=yield*zu(a,t);yield;const n=Su(s,t);yield;const r=bu(s,t),l=ch(s,t);yield;const h=Iu(a,t),c=Pu(s,t);return e.add(i.sky,o.shore,n.group,r.mesh,l.root,h.group,c.mist),{root:e,update(u){const{age:d,quality:f}=u;i.update(f.detail),o.update(d),r.update(f.detail),l.update(u),h.update(u),c.update(f.detail)},setView(u,d,f){n.sync(f)},dispose(){for(const u of[i,o,n,r,l,h,c])u.dispose()}}}const Ls=[1,2,3].map(a=>St*a+1.394),wo=6379084,ki=2831680,ei=12292450,Nu=.966;function Fu(a,t){const e=new B;for(const s of[-3.91,-2.12]){e.box([s,.745,29.2],[.144,.244,46.5],ki);for(let i=0;i<12;i++)e.rod([s,-1.83,7+4*i],[s,.826,7+4*i],.104,wo,7,L.Timber)}for(let s=0;s<114;s++){const i=6.21+s*.405;if(e.box([-2.959,.925,i],[2.12+.13*t(),.082,.393],s%3?wo:7956306,0,F,L.Timber),s%3===0)for(const o of[-2.12,-3.91])e.rod([o,.965,i],[o,.973,i],.022,ki,5)}return e.build(a,{name:"潮汐便道",outline:!1})}function Ou(a){const t=new W,e=new B,s=new B,i=new B;for(const r of Ls){e.box([-1.528,2.038,r],[.087,2.219,1.304],ki),e.box([-1.58,2.04,r],[.025,2.047,1.09],11961416,0,F,L.Amber),e.box([-1.604,1.248,r],[.027,.438,1.09],9529158);for(const l of[-1,1])e.rod([-1.619,1.186,r+.606*l],[-1.619,2.347,r+.606*l],.021,ei,7,L.Metal);s.box([-1.616,2.048,r],[.049,2.12,1.14],1909551,.016,F,L.BlackIron),s.box([-1.644,2.39,r],[.023,.819,.647],ei),s.box([-1.658,2.39,r],[.014,.749,.591],16768904,0,F,L.Amber),s.box([-1.672,2.39,r],[.014,.76,.044],ki),s.box([-1.666,1.856,r-.397],[.04,.05,.149],ei),i.box([-.281,0,r],[.571,.096,1.17],wo,0,F,L.Timber),i.box([-.529,.051,r],[.059,.014,1.17],ei)}const o=s.build(a,{name:"钟楼号 · 活动门扇",outline:!1}),n=i.build(a,{name:"钟楼号 · 踏板",outline:!1});return n.position.set(-1.467,.934,0),t.add(e.build(a,{name:"钟楼号 · 门框",outline:!1}),o,n),{group:t,panels:o,ramp:n}}function Vn(a,t,e){const s=Ho(a,null,Math.floor(t()*2147483647)).group,i=e?Ou(a):void 0;s.add(Fu(a,t)),s.name=(e?"对向":"本线")+" · 雾港废站";const o=e?-1:1,n=e?G:0,r=e?Math.PI:0;for(const v of i?[s,i.group]:[s])v.position.x=n,v.rotation.y=r;const l=v=>({style:v,seed:t(),scale:.884+.119*t(),activity:t()<.36?"look":t()<.46?"bow":"wait"}),h=(v,g)=>{const x=[];return()=>{if(!x.length)for(let b=0;b<g;b++)x.push(v+b);return x.splice(Math.floor(t()*x.length),1)[0]}},c=h(12,4),u=h(16,2),d=Ls.flatMap((v,g)=>[0,1].map(x=>({guest:l((g+x)%2?u():c()),z:v-wt,x:-2.72-.78*x,offset:(x?1:-1)*(.39+.23*t()),delay:.79+x*.91+t()*.27}))),f=Array.from({length:9},(v,g)=>({guest:l(g%3===1?u():c()),center:[-3.75,.62,4.4,8.72,19.14,24.2,35.33,40.61,49.92][g],x:-2.48-(g<3?.41:.88)*t(),radius:1.04+t()*.63,speed:.37+.34*t(),phase:j*t()}));let m=0,p=-1;return{station:s,car:i?.group,update(v,g,x,b,w){if(m=v,s.position.z=g,!i)return;p=b,i.group.visible=w&&x>-90&&x<128,i.group.position.z=x;const M=k(.21,.84,b)*(1-k(as-.94,as-.28,b));w&&M>0&&a.u.uHarborDoor.value.set(x-Ls[0],x-Ls[1],x-Ls[2],M),i.panels.position.z=1.139*M,i.ramp.scale.x=.004+.996*k(.03,.4,b)*(1-k(as-.38,as-.04,b))},visitors(v){const g=s.position.z;function x(b,w,M,S,A,z,T=0){const P=b.style<16?.061+.043*Math.sin(m*1.63+j*b.seed):0,_=.899+(Nu-.899)*k(5.79,6.16,M);v.draw(b,n+o*w,_+P+T,g+o*M,S+r,0,b.activity,z,A)}for(const b of f){const w=b.phase+b.speed*m,M=Math.cos(w),S=b.center+b.radius*Math.sin(w),A=Math.PI*(1-k(-.236,.236,M))+.13*Math.sin(w*.73),z=b.radius*(2*Math.floor((w+Math.PI/2)/Math.PI)+1+Math.sin(w)*Math.sign(M));x(b.guest,b.x+.095*Math.sin(w),S,A,k(0,.51,Math.abs(M)),z)}for(const b of d){const w=p-b.delay;if(w>=2.19)continue;const M=k(0,2.19,w),S=-.86-b.x,A=Math.PI/2+Math.atan2(b.offset,S)+.27*Math.sin(m*.86+b.guest.seed*j)*(1-M);x(b.guest,b.x+S*M,b.z+b.offset*(1-M),A,k(0,.31,w)*(1-k(1.9,2.19,w)),M*Math.hypot(S,b.offset),.056*k(.38,.82,M))}}}}const Hn=[{name:"沉桩渔港",lots:["hut","hut","wharf","hut","wharf","hut"],wall:9733497,roof:4282724},{name:"旧盐街",lots:["house","shop","flat","house","shop","house"],wall:11905433,roof:5392727},{name:"荒潮船坞",lots:["wharf","hut","wharf","shop","wharf","house"],wall:9405828,roof:3560807},{name:"退潮里",lots:["flat","shop","house","house","flat","shop"],wall:10399408,roof:6771034}],Bu={house:16,hut:12,shop:8,flat:8,wharf:6};function Uu(a){const t=a.getAttribute("tint").array,e=a.getAttribute("position");for(let s=0;s<e.count;s++){const i=s*4,o=t[i+3];if(o===L.Window||o===L.Lamp||o===L.Neon||o===L.Signal){t.set([39,53,65,L.Paint],i);continue}const r=.25*t[i]+.61*t[i+1]+.14*t[i+2],l=.52+.27*Math.min(1,Math.max(0,e.getY(s)*.63));for(let h=0;h<3;h++)t[i+h]=(.54*t[i+h]+.46*r)*l}}function Wu(a,t){const e=[...Hn];return()=>{e.length||e.push(...Hn);const[s]=e.splice(Math.floor(t()*e.length),1);return qu(a,t,s)}}function*qu(a,t,e){const s=new W;s.name=e.name;const i=[e.wall,e.roof,9136481,7625812,7829122,3230034,5399139],o=new B;for(let n=0;n<e.lots.length;n++){const r=e.lots[n],l=r+Math.floor(t()*Bu[r]),h=Pi(l),c=Math.min(8.84,h.width),u=Math.min(7.92,h.depth),d=-.27+n*10.53+t()*.97,f=-18.1-t()*1.86,m=n===2||n===5||t()<.22,p=new mt().add(l,[0,0,0],[c/h.width,.83+t()*.23,u/h.depth],Math.PI/2,i).build(a,{name:e.name+" · "+l,shadow:!1,outline:!1});Uu(p.geometry),p.rotation.set((t()-.5)*(m?.65:.106),t()*.217-.11,(m?.48+t()*.4:t()*.156)*(n%2?1:-1)),p.position.set(f,m?-2.24-t()*1.53:.56-t()*.53,d),s.add(p);for(const g of[-1,1])for(const x of[-1,1]){const b=f+g*u*.42,w=d+x*c*.42;o.rod([b,-2.3,w],[b+.12*g,m?.74+t()*1.5:.54,w],.17,5785144,8,L.Timber)}if(m)for(let g=0;g<9;g++)o.box([f+u*.45+t()*2.9,.31+t()*.73,d+(t()-.5)*6],[.144,.167,1.6+t()*3],6967622,0,[t()-.65,t()*2.86,.33],L.Timber);else{o.box([f,.188,d],[u+.47,.41,c+.32],5392196,0,[0,0,0],L.Timber);for(let g=0;g<3;g++){const x=t()*.86-.43;o.box([f+u*.5+.02,1.27+.274*g,d-.34],[.097,.177,2.378],7033158,0,[x,0,0],L.Timber)}}for(let g=0;g<9;g++)t()<.17||o.box([-11.96,.34+t()*.14,d+g*.388],[2.144,.116,.364],7692628,0,[.041,.072,t()*.13],L.Timber);const v=.96+t();o.rod([-10.87,-1.72,d],[-10.71,v,d+.26],.141,5719351,7,L.Timber),n<5&&o.tube([[-10.71,v-.14,d+.26],[-10.9,.21,d+3],[-11.4,-.16,d+6]],.034,5326142,12,5),yield}return s.add(o.build(a,{name:"倾覆桩基和旧系缆",outline:!1,shadow:!1})),s}function ju(a,t){const e=new W;e.name="没水林";const s=Array.from({length:6},(i,o)=>new mt().add("saltTree"+o).bake());for(let i=0;i<49;i++){const o=-121+i*4.96+t()*1.88,n=i%3===1,r=a.mesh(s[i%6],{name:"盐蚀枯木",outline:!1,shadow:!1});r.position.set(n?-28-t()*9:-8.88-t()*1.04,-.12-t()*.44,o),r.userData.mile=o+121,r.rotation.set((t()-.5)*.29,t()*6.28,(t()-.5)*.42);const l=.48+.58*t();r.scale.set(l,l*(.88+.46*t()),l),e.add(r)}return e}const Vu=`
uniform float uTime;
uniform vec2 uWind;
varying vec3 vDir,vN;
varying float vH,vBeat;
void main(){
  float phase=instanceMatrix[3].x*2.73+instanceMatrix[3].y*.97;
  float t=phase+uTime*5.1;
  vec3 pos=position;
  vH=pos.y*.5+.5;
  vBeat=.5+.5*sin(t);
  #ifndef HALO
    pos.xz*=1.13-.85*vH;
    pos.y*=1.16+.21*vBeat;
    pos.xz+=vH*vH*(vec2(.31*sin(t+vH*8.),.24*cos(t+vH*3.))+.033*uWind);
  #else
    pos*=vec3(2.89,2.04,2.89);
  #endif
  vN=normal;
  vec3 p=(instanceMatrix*vec4(pos,1.)).xyz;
  vDir=cameraPosition-p;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Hu=`
varying vec3 vDir,vN;
varying float vH,vBeat;
void main(){
  float f=max(0.,dot(normalize(vN),normalize(vDir)));
  float fade=1.-smoothstep(19.,48.,length(vDir));
  #ifdef HALO
    gl_FragColor=vec4(.12,.936,.81,fade*pow(f,4.)*.228);
  #else
    vec3 teal=mix(vec3(.025,.423,.641),vec3(.212,1.,.809),smoothstep(.03,.27,f));
    teal=mix(teal,vec3(.923,1.,.944),smoothstep(.66,.73,f-.28*vH+.17*vBeat));
    gl_FragColor=vec4(teal,fade*(.88+.11*vBeat));
  #endif
}`;function Gu(a,t){const e=new W;e.name="引路鬼火";const s=Array.from({length:Math.ceil((ys*X+120)/3.83)},(r,l)=>({z:53-l*3.83+t()*1.49,x:[-4.1,3.9,11.44,14.77,-6.08][Math.floor(t()*5)],phase:j*t(),speed:1.47+1.8*t(),size:.079+.108*t(),lift:.64+1.27*t()})),i=new Ms(1,11,9),o=[!1,!0].map(r=>{const l=new Y({uniforms:a.u,vertexShader:Vu,fragmentShader:Hu,defines:r?{HALO:1}:{},transparent:!0,depthWrite:!1,blending:r?Je:ua}),h=new it(i,l,s.length);return h.frustumCulled=!1,h.renderOrder=r?8:7,h.instanceMatrix.setUsage(vt),e.add(h),h}),n=new Q;return{group:e,update({age:r,distance:l,quality:h,amount:c}){let u=0;for(const d of s){const f=d.z+l+.46*Math.cos(r+d.phase);if(f<-48)break;if(f>49)continue;const m=d.phase+r*d.speed,p=d.x+.56*Math.sin(.72*r+d.phase),v=.5+.5*Math.cos(m),g=d.lift+.68*v*v+.27*Math.sin(.56*m),x=d.size*c*(.73+.27*Math.sin(1.73*m))*(.19+.81*k(-.88,.08,Math.sin(m*.41)));n.makeScale(x,x*1.58,x).setPosition(p,g,f);for(const b of o)b.setMatrixAt(u,n);u++}for(const[d,f]of o.entries())f.visible=u>0&&(!d||h.particles>0),f.count=u,f.instanceMatrix.needsUpdate=!0},dispose(){for(const r of o)r.material.dispose()}}}function $u(a,t){const e=et("corsair",a,{outline:!1,shadow:!1}),s=et("corsairFlag",a,{outline:!1,shadow:!1});s.position.set(0,15.19,-.216),e.add(s);const i=new B,o=new B;for(const u of[-1,1])i.rod([0,.149,0],[.086*u,.119,0],.031,4207409),i.rod([.104*u,.115,0],[.097*u,-.125,0],.017,4667704);for(const u of[-.145,.147])i.rod([0,u-.022,0],[0,u+.022,0],.172,4273718,8);o.rod([0,-.122,0],[0,.131,0],.131,16700533,9,L.Amber);const n=i.build(a,{outline:!1}),r=o.build(a,{outline:!1}),l=new B().box(F,[.093,.544,.319],16760683,0,F,L.Amber).build(a,{outline:!1}),h=[0,1,2,3,4].map(u=>{const d=u<2,f=(d?r:l).clone();if(d){f.position.set(u?2.37:-2.37,5.213,8.8);const m=n.clone();m.position.copy(f.position),e.add(m)}else f.position.set(2.006,3.531,5.84+1.22*(u-2));return e.add(f),{m:f,phase:t()*j}}),c=1.15*t();return{ship:e,update({age:u,travel:d,port:f,ocean:m,amount:p}){const v=-2+12.38*Math.sin(u*.169-1.14)+3.92*Math.cos(u*.084);let g=0;for(const M of f.docks){const S=v-(d-M.anchor);g=Math.max(g,k(-45,-17,S)*(1-k(73,102,S)))}const x=.5+.5*Math.cos(u*.271+.34),b=1-k(.02,.997,p);e.position.set(-13.4-18.9*g-7.45*x-58*b,.124*Math.sin(u*1.23)-7*b,v-24*b),e.rotation.set(.018*Math.cos(.81*u),-.22+.046*Math.sin(u*.29),.044*Math.sin(u*1.16),"YXZ");const w=k(.084,.71,Math.sin((u-4.71)*.88+c));for(const{m:M,phase:S}of h){const A=w*(.51+.49*Math.sin((u-21)*1.96+S));M.visible=A>.036,M.scale.setScalar(.17+.83*k(.03,.5,A))}Math.abs(e.position.z)<38&&p>.79&&(m.ring(e.position.x,e.position.z-8.35,1.6,.64),w>.04&&m.light(e.position.x+2.7,e.position.z+7.41,3.71,w))}}}function Xu(a,t){const e=et("greyShark",a,{outline:!1,shadow:!1}),{vertexShader:s,fragmentShader:i}=a.materials.paint,o=new Y({uniforms:a.u,vertexShader:s,fragmentShader:i,defines:{PAINT:1,SHARK:1}});o.name="Sea/Mako",e.material=o;const n=new W;n.name="薄雾下的鲭鲨";const r=c=>k(-16,-6,c)*(1-k(62,72,c)),l=(c,u)=>{const d=rt(u-Zt+Z/2,Z)-Z/2,f=Math.abs(d-se),m=Math.abs(d+Z/2-se);return c=Mt.lerp(c,3.27,1-k(1.28,3.81,Math.abs(d))),c=Mt.lerp(c,4.91,1-k(1.51,5.1,f)),Mt.lerp(c,2.74,1-k(1.42,5.78,m))},h=Array.from({length:16},(c,u)=>{const d=3.6+5.39*u+t()*2.91,f=e.clone(),m=.87+.33*t(),p=u%2===0?1:-1;f.scale.setScalar(m),n.add(f);const v=1.38+t()*.86,g=d*X,x=u%3!==2;return{m:f,size:m,at:d,sign:p,position:g,cruise:v,phase:j*t(),inside:x,lane:x?3.47+t()*.46:10.22+t()*1.56}});return{group:n,update({age:c,distance:u,travel:d,port:f,ocean:m}){for(const p of h){const v=c-p.at,g=u-p.position-v*p.cruise*p.sign,x=.67*v+p.phase;if(p.m.visible=Math.abs(g)<48&&a.u.uIce.value<.64,!p.m.visible)continue;const b=p.cruise*p.sign;let w,M;if(p.inside){const z=T=>l(p.lane+.397*Math.sin(x+.67*T),g-d-b*T);w=z(0),M=(z(.039)-z(-.039))/.078}else{let z=-1/0;for(const P of f.docks){const _=d-P.anchor-g;if(_>=-16&&_<=72){z=_;break}}const T=16.91-p.lane;w=p.lane+T*r(z)+.72*Math.sin(x),M=.4824*Math.cos(x)+T*(r(z+.05)-r(z-.05))*10*b}p.m.position.set(w,-.688*p.size+.026*Math.sin(v*2.85),g),p.m.rotation.y=Math.atan2(-M,b);const S=Math.sin(p.m.rotation.y),A=Math.cos(p.m.rotation.y);m.ring(w-.21*S,g-.21*A,.184*p.size,.77);for(let z=0;z<3;z++){const T=(c*1.62+z/3)%1;m.ring(w+S*T*1.71,g+A*T*1.71,.156+T*.53,.53*(1-T))}}},dispose(){o.dispose()}}}function*Zu(a,t){const e=new W;e.name="雾隐亡港";const s=K(t),i=Wu(a,s),o=[];for(let c=0;c<2;c++){const u=new W,d=Vn(a,s,!1);yield;const f=Vn(a,s,!0);e.add(d.station,f.station,f.car,u),yield,u.name="潮退旧岸";const m=yield*i(),p=yield*i();p.rotation.y=Math.PI,p.position.x=G+7.7,u.add(m,p),o.push({coast:u,main:d,other:f})}const n=ju(a,s);e.add(n);for(const c of n.children)c.userData.waterline=c.position.y;const r=$u(a,s),l=Xu(a,s),h=Gu(a,s);return e.add(r.ship,l.group,h.group),{root:e,update(c){const{age:u,travel:d,otherHead:f,port:m,ocean:p,distance:v}=c;if(!m)return;const g=k(0,.976,c.amount);for(const x of o)x.coast.visible=x.main.station.visible=x.other.station.visible=x.other.car.visible=!1;for(const[x,b]of m.docks.entries()){const w=d-b.anchor;if(Math.abs(w)>122)continue;const{coast:M,main:S,other:A}=o[x%2];M.visible=S.station.visible=A.station.visible=!0;const z=x===2||x===3;M.rotation.y=z?Math.PI:0;const T=g*(1-k(73,121,Math.abs(w)));M.position.set(z?G+7.7:0,-37*(1-T),w),S.station.position.y=A.station.position.y=-8*(1-T);for(const P of M.children)P.scale.z=x===4?-1:1,P.position.z=x===4?P.position.x?-53:53:0;S.update(u,w,0,-1,!1),A.update(u,w,f,b.boarding,c.calling===b);for(const P of[0,G])for(let _=-1;_<=6;_++){const E=w+(P?-1:1)*(5.35+_*8.504);Math.abs(E)<24&&p.ring(P+(P?2.182:-2.182),E,.24,.39)}}for(const x of n.children){const b=(v+x.userData.mile+242)%242-121;x.position.z=b;const M=(x.position.x<-23?1:m.docks.reduce((S,A)=>Math.min(S,k(17,26,Math.abs(d-A.anchor-b+13))),1))*g*(1-k(34,56,Math.abs(b)));x.position.y=x.userData.waterline-13*(1-M),x.visible=M>.003}r.update(c),l.update(c),h.update(c)},visitors(c){for(const{main:u,other:d}of o)u.station.visible&&u.station.position.y>-.02&&(u.visitors(c),d.visitors(c))},dispose(){h.dispose(),l.dispose()}}}const Yu=`
attribute vec4 tint;
varying vec3 vP,vN,vTint,vRock;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    mat3 m=mat3(instanceMatrix);
    vec3 d=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
    n=m*(n/max(vec3(.00001),d));
  #endif
  vP=(modelMatrix*p).xyz;
  vN=normalize((vec4(normalMatrix*n,0.)*viewMatrix).xyz);
  vTint=tint.rgb;
  vRock=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,Ku=`
${ce}
varying vec3 vP,vN,vTint,vRock;
void main(){
  if(vP.y<.046)discard;
  vec3 n=normalize(vN);
  vec3 eye=normalize(cameraPosition-vP);
  float day=uDay;
  float d=length(cameraPosition-vP);
  float light=dot(n,uLight);
  float band=.18+.31*smoothstep(-.22,-.15,light)+.28*smoothstep(.074,.13,light)+.23*smoothstep(.72,.76,light);
  vec2 uv=vec2(vRock.z-.42*vRock.x,vRock.y);
  float plane=noise2(uv*vec2(.26,.08));
  float vein=noise2(vec2(uv.x*1.76+plane*2.6,uv.y*.28));
  float brush=noise2(uv*vec2(2.47,.125)+vein*.53);
  float line=1.-smoothstep(.022,.058,abs(.53-vein));
  float groove=smoothstep(.62,.678,.29*plane+.54*vein+.17*brush);
  float heightBand=uv.y+.813*plane+.207*uv.x+sin(uv.x*.34)*.73;
  float strata=1.-smoothstep(.0,.12,abs(mod(heightBand+1.94,4.37)-2.18));
  float body=sat(.19+.55*vTint.r+.28*band+.076*plane-.06*groove);
  float scatter=1.-smoothstep(.1,3.6,vP.y);
  vec3 blue=mix(vec3(.047,.312,.667),vec3(.192,.846,.963),body);
  vec3 chalk=mix(vec3(.477,.737,.946),vec3(.957,1.,1.),band);
  vec3 ice=mix(blue,chalk,smoothstep(.274,.908,vTint.r)*(.76+.24*plane));
  float rim=1.-sat(dot(n,eye));
  float snow=smoothstep(.281,.77,n.y)+.28*smoothstep(.9,.941,vTint.r);
  ice=mix(ice,vec3(.947,1.,1.),sat(snow*(.58+.45*band)+.126*rim));
  ice+=vec3(.096,.073,.039)*(strata-.82*line+.4*brush)*smoothstep(.01,.19,1.-max(snow,0.));
  ice-=vec3(.139,.061,.031)*groove;
  ice=mix(ice,vec3(.047,.616,.814),.49*scatter);
  ice+=vec3(.312,.251,.15)*smoothstep(.966,.982,dot(n,normalize(uLight+eye)))*day;
  ice*=mix(vec3(.149,.291,.57),vec3(1.),day)*mix(vec3(1.),vec3(1.09,.774,.804),uDusk*band);
  ice*=cloudTint(.46*cloudAt(vP));
  float mist=smoothstep(41.,336.,d)*.63;
  mist=mix(.93,mist,smoothstep(.12,.81,uPassage.z));
  gl_FragColor=vec4(mix(ice,hazeColor(),mist)*exposure(),1.);
}
`;function Ju(a){return new Y({uniforms:a,vertexShader:Yu,fragmentShader:Ku,name:"冰山 · 融蚀与透光"})}function Qu(a,t){const e=new W;e.name="帝企鹅 · 冰缘群落";const s=[],i=(v,g=!1)=>{const x=new mt().add(v).bake();if(g){x.scale(-1,1,1);const w=x.index.array;for(let M=0;M<w.length;M+=3){const S=w[M];w[M]=w[M+1],w[M+1]=S}}const b=new it(x,a.materials.paint,v==="penguinFoot"?156:78);return b.frustumCulled=!1,b.instanceMatrix.setUsage(vt),b.name=v,b.layers.enable(De),s.push(b),e.add(b),b},o=[i("penguin"),i("penguinYoung")],n=[i("penguinHead"),i("penguinHeadYoung")],r=[i("penguinWing",!0),i("penguinWing")],l=i("penguinFoot"),h=new ve,c=new ve,u=new Q;function d(v,g,x,b,w,M,S){c.position.set(g,x,b),c.rotation.set(w,M,S,"YXZ"),c.updateMatrix(),v.setMatrixAt(v.count++,u.multiplyMatrices(h.matrix,c.matrix))}const f=8.6+t()*1.26,m=[{at:f,x:-8.7,z:-9.81,splashed:!1},{at:f+9.58,x:16.74,z:-5.57,splashed:!1}],p=Array.from({length:11},(v,g)=>{const x=g===3?m[0]:g===6?m[1]:void 0,b=x?x.z-x.at*X:-6-(f+(g-3)*3.18)*X,w=g%2===0,M=w?13.34+2.1*t():-9.14-4.4*t(),S=6+Math.floor(5*t()),A=w?-.44:1.22;return Array.from({length:S},(z,T)=>{const P=!!x&&T===0,_=!P&&T>1&&t()<.29,E=!x&&!_&&T===1,C=!P&&!E&&(t()<.53||!!x),I=x?w?11.26:-14.6:M;return{child:_,dive:P,water:x,slide:E,walk:C,z:b+(P?3.48:T%4*1.77-3.18+.37*t()),x:P&&x?x.x:I+Math.floor(T/4)*1.16+.31*t(),yaw:P?0:E?.19:A+t()*1.42-.71,phase:j*t(),speed:1.7+t()*.77,scale:(.96+.19*t())*(_?.594:1)}})});return{group:e,update({age:v,amount:g,distance:x,travel:b,quality:w,effects:M,ocean:S}){const A=w.flora;if(e.visible=g>.49&&A>0,!e.visible)return;const z=v<f+5.9?m[0]:m[1],T=z.z+(v-z.at)*X;a.u.uDive.value.set(z.x,T);const P=v-z.at;!z.splashed&&P>=.78&&(w.particles>0&&P<1.61&&M.splash(z.x,T+.36,b,.41,1,-1),z.splashed=!0),Math.abs(T)<31&&S.ring(z.x,T,1.59,.72);for(const _ of s)_.count=0;for(const _ of p){const E=Math.min(_.length,Math.ceil(_.length*(.46+.46*A)));for(let C=0;C<E;C++){const I=_[C],O=I.z+x;if(O<-46||O>68||I.dive&&(I.water!==z||P>1.5))continue;const D=v*I.speed*Math.PI+I.phase,U=Math.sin(D),N=I.walk?1:I.slide?.14:.04,q=Math.max(0,P),H=I.dive?at(q):0,V=I.dive?k(-.26,.06,P):0,J=I.dive?4.08*q:I.slide?2.71*Math.tanh(O*.095):I.walk?1.24*Math.tanh(O*.057):0,ct=I.dive?3.97*q-4.905*q*q-.13*(V-k(.02,.17,P)):0,dt=I.yaw+.067*U*N,ht=I.slide?-1.41+.035*U:-.064*Math.sin(.49*D)-2.66*k(0,1,H)-.3*V;h.rotation.set(ht,dt,N*.144*U+.033*Math.sin(.42*D),"YXZ"),h.scale.setScalar(I.scale),h.position.set(I.x-Math.sin(dt)*J,.091+ct+I.scale*(I.slide?.307:.029*Math.abs(U)*N),O-Math.cos(dt)*J),h.updateMatrix();const gt=Number(I.child);o[gt].setMatrixAt(o[gt].count++,h.matrix);const Et=.73*Math.sin(.272*D)+.26*Math.sin(.85*D),At=.163*Math.cos(.41*D)+.27*Math.max(0,Math.cos(.72*D))**8;d(n[gt],0,.814,-.02,I.slide?1.12:At,Et*(1-V),-.044*U);for(const xt of[-1,1]){const st=xt*U*N,kt=.136+.104*Math.cos(D*.61)+.49*V+.58*Number(I.slide);d(r[xt>0?1:0],xt*(I.child?.196:.161),.708,0,.19*st,.07*U,xt*kt),d(l,.084*xt,.081+.083*Math.max(0,st),-.014-.128*xt*Math.cos(D)*N,.23*st,-xt*.23,0)}}}for(const _ of s)_.visible=_.count>0,_.visible&&(_.instanceMatrix.clearUpdateRanges(),_.instanceMatrix.addUpdateRange(0,16*_.count),_.instanceMatrix.needsUpdate=!0)}}}const zi=-142,t1=1.82;function e1(a,t,e,s){const i=new W;i.name="冰架 · 活动断层";const o=s||e()<.46,n=8.6+e()*10.18,r=-35-n*X;i.position.set(zi,0,r);const l=Array.from({length:3},(f,m)=>{const p=new $(new mt().add("serac"+m).bake(),t);return p.name="冰柱 "+(m+1),i.add(p),p}),h=new it(new mt().add("calf0").bake(),t,54),c=new it(new mt().add("calf1").bake(),t,136);for(const f of[h,c])f.frustumCulled=!1,f.instanceMatrix.setUsage(vt);i.add(h,c);const u=Array.from({length:h.count+c.count},()=>({x:e(),y:e(),z:e(),dir:e()*j,delay:e()*.63})),d=new ve;return{group:i,origin:r,update(f,m,p){const v=o?f-n:-1,g=v-t1;for(let x=0;x<3;x++){const b=Math.max(0,v-.158*x),w=k(0,.85,b),M=Math.max(0,b-.31),S=l[x];S.visible=b<3.47,S.position.set(9.38+.38*x+1.47*w+3.42*M,9.7-4.905*M*M,(x-1)*(4.038+.68*b)),S.rotation.set((x-1)*.1*b,.062*b,-.089*w-(.35+.069*x)*M*M)}g>=0&&g<5&&a.u.uCalving.value.set(zi+24,r+m,g),h.count=c.count=0,v>0&&v<6.8&&u.forEach((x,b)=>{const w=b>=54,M=(w?g:v)-x.delay;if(M<0||M>4.32||w&&x.y>.49*p)return;const S=w?5.24+13*x.y:4.61*x.y,A=w?0:11.17+x.y*17.41,z=w?5.32:4.98,T=w?24:11,_=(w?.67+x.x*1.51:.63+1.44*x.x)*k(0,.17,M)*(1-k(1.68,3.74,M));if(d.position.set(T+z*M*(1.39+Math.cos(x.dir)),A+S*M-4.905*M*M,(x.z-.5)*15.86+Math.sin(x.dir)*M*7.26),d.position.y<-2.7)return;d.rotation.set(M*(1.94+x.x),x.dir+1.12*M,w?.1:x.z*5.52*M),d.scale.set(_,_*(w?1.82:.93),_),d.updateMatrix();const E=w?c:h;E.setMatrixAt(E.count++,d.matrix)});for(const x of[h,c])x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}}}function*s1(a,t,e){const s=K(t),i=new W,o=new W;i.name="镜海冰原",o.name="冰蚀海岸";const n=Ju(a.u),r=e1(a,n,s,e);o.add(r.group),yield;const l=[],h=[];for(let m=0;m<4;m++)l.push(new mt().add("shelf"+m).bake()),yield;for(let m=0;m<12;m++)h.push(new mt().add("berg"+m).bake()),yield;for(let m=-9;m<=10;m++){const p=new $(l[Math.floor(s()*4)],n);if(p.position.set(zi-(m===0?0:7.41*s()),0,r.origin+73*m),p.scale.set(1,m===0?1.13:.59+s()*.71,1.09),o.add(p),m%2===0){const v=new $(l[(m+12)%4],n);v.position.set(zi-77,0,r.origin+79*m+27),v.scale.set(1.68,.94+s()*1.14,2.25),o.add(v)}}const c=Array.from({length:12},(m,p)=>p);for(let m=11;m>0;m--){const p=Math.floor(s()*(m+1));[c[m],c[p]]=[c[p],c[m]]}for(let m=0;m<27;m++){const p=-497+m*24+s()*9.5,v=m%3===1,g=c[m%12],x=new $(h[g],n),b=v?-19-14*s():-49-49*s(),w=v?.27+.45*s():.69+.93*s();x.position.set(b,0,p),x.rotation.y=g===4||g===5?-.44+.44*s():s()*j;const M=Math.abs(p-r.origin)<39;x.scale.set(w,w*(M?.28:.62+.68*s()),w),o.add(x)}const u=new it(new mt().add("calf1").bake(),n,141),d=new ve;for(let m=0;m<u.count;m++){const p=.24+1.37*s();d.rotation.set(s()*.35,s()*j,s()*.35),d.position.set(-17.8-78*s(),-.156*p,-431+s()*537),d.scale.set(p*1.32,p*.58,p*1.52),d.updateMatrix(),u.setMatrixAt(m,d.matrix)}o.add(u),yield;const f=Qu(a,s);return i.add(o,f.group),$t(i),{root:i,update(m){const{distance:p,amount:v,age:g,quality:x}=m;o.position.set(0,-94*(1-k(.058,.949,v)),p),o.visible=v>.058,r.update(g,p,x.particles),f.group.position.y=-1.65*(1-k(.53,.951,v)),f.update(m)},dispose(){n.dispose()}}}const i1={rift:ru,reef:du,polar:s1,harbor:Zu,starry:Du};class o1{constructor(t,e){y(this,"asset");y(this,"assembling");y(this,"frustum",new To);y(this,"vp",new Q);y(this,"warmup",[]);y(this,"mirrored",!1);y(this,"serial",-1);y(this,"kind");y(this,"detail");this.scene=t,this.palette=e}prepare(t,e="ordinary"){const s=t.predict(e),i=this.palette.u,o=t.amount,n=t.active==="harbor"?t.edge:0;i.uHarbor.value.set(k(0,3.7,n),.28*k(.05,1.58,n)*(1-k(1.58,3.92,n)));const r=t.active==="starry"?t.age:0;if(i.uHarborDoor.value.w=0,i.uStarTime.value=r,i.uFall.value.z=i.uBreach.value.z=-1,i.uGallery.value=t.letter&&t.active?k(.3,4.5,t.edge):0,t.letter){const l=t.active?t.edge:0;i.uOil.value.set(k(0,4.5,l),k(.65,5,l),k(2.1,5.7,l),k(1.1,4.8,l))}else i.uOil.value.set(k(0,4.5,r)*(1-k(86,90,r)),k(2.2,7.1,r)*(1-k(83,88,r)),k(5.25,10,r)*(1-k(80,85,r)),k(32,45,r)*(1-k(64,76,r)));if(i.uPassage.value.set(t.active==="rift"?o:0,t.active==="reef"?o:0,t.active==="polar"?o:0,0),i.uSectionZ.value=t.age*X,i.uCalving.value.z=-1,i.uDive.value.y=900,(this.asset||this.assembling)&&(this.serial!==t.serial||t.remaining>8||s!==this.kind)&&this.dispose(),!this.asset&&t.remaining<=8){this.kind=s,this.assembling??(this.assembling=t.letter?Eu(this.palette,t.seed):i1[s](this.palette,t.seed,t.preview)),this.serial=t.serial;const l=performance.now()+1.35;let h=this.assembling.next();for(;!h.done&&(t.remaining<.25||performance.now()<l);)h=this.assembling.next();if(!h.done)return;if(this.asset=h.value,this.assembling=void 0,this.detail=Jt(this.asset.root),this.asset.root.visible=!1,!t.active){const c=new Set(Object.values(this.palette.materials));this.asset.root.traverse(u=>{!(u instanceof $)||Array.isArray(u.material)||c.has(u.material)||(c.add(u.material),this.warmup.push(u))})}this.scene.add(this.asset.root)}}update(t,e,s,i,o,n,r,l,h){this.asset&&(this.mirrored=t.active==="polar"||t.inPort||t.active==="starry",this.asset.root.visible=t.active==="harbor"?t.inPort:t.amount>0,this.asset.root.visible&&(this.detail?.(i.detail),this.asset.update({age:t.age,amount:t.amount,dt:r,speed:this.palette.u.uSpeed.value,otherHead:this.palette.u.uPassing.value.x,distance:this.palette.u.uSectionZ.value,travel:e,port:l,calling:h,weather:s,quality:i,ocean:o,effects:n})))}nextMaterial(){return this.warmup.shift()}visitors(t){this.asset?.root.visible&&this.asset.visitors?.(t)}setView(t,e){!this.asset?.root.visible||!this.asset.setView||(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.asset.setView(this.frustum.setFromProjectionMatrix(this.vp),t,e))}reflect(t){if(this.mirrored||!this.asset?.root.visible)return t();const e=this.asset.root;e.visible=!1;try{t()}finally{e.visible=!0}}dispose(){this.warmup.length=0,this.assembling=void 0,this.asset&&(this.asset.dispose?.(),Xt(this.asset.root),this.asset=void 0,this.detail=void 0)}}class n1{constructor(t){y(this,"air",new ot);y(this,"target",new ot);this.u=t}update(t,e,s){const i=this.u,o=i.uTime.value,n=oo(e,s),r=n.direction*j/360,l=Math.min(22,n.speed);this.target.set(-Math.sin(r)*l,Math.cos(r)*l);const h=1+.119*Math.sin(o*.71)+.061*Math.sin(1.793*o+1.83);this.air.lerp(this.target,t<0?1:1-Math.exp(-1.17*t)),i.uWind.value.copy(this.air).multiplyScalar(h),i.uFlow.value.addScaledVector(i.uWind.value,Math.max(0,t));const c=i.uWet.value;if(e.wet>0){const u=.52+.48*e.wet,d=.39+.61*e.wet;c.x=t<0?u:oe(c.x,u,.97,t),c.y=t<0?d:oe(c.y,d,.44,t),i.uDrip.value=t<0?e.wet:oe(i.uDrip.value,.24+.76*e.wet,1.3,t)}else{const u=i.uDay.value*(1-.79*i.uDeck.value),d=Math.max(0,t)*(.47+.59*u+.038*this.air.length()+1.6*e.snow);c.x=Math.max(0,c.x-d/59),c.y=Math.max(0,c.y-d/103),i.uDrip.value=Math.max(0,i.uDrip.value-d/31)}}}const a1=`
attribute vec4 aTint;
uniform vec2 uViewport;
varying vec4 tint;
varying vec3 point;
varying float light;
varying vec3 localNormal, toEye;
#ifndef GLOW
  varying float streak;
#endif
void main() {
  vec4 p = modelMatrix * instanceMatrix * vec4(position,1.);
  point = p.xyz;
  localNormal = position;
  toEye = normalize(cameraPosition-(modelMatrix*instanceMatrix[3]).xyz);
  tint = aTint;
  light = .81+.19*normal.y;
  vec4 view = viewMatrix*p;
  #ifndef GLOW
    // 细雨的横截面保证至少覆盖中心两侧的采样点。扩大部分按原投影宽度衰减。
    streak = 0.;
    if (instanceMatrix[1].y > 8.*instanceMatrix[0].x) {
      float radius = .5*uViewport.y*projectionMatrix[1][1]*instanceMatrix[0].x/max(.01,-view.z);
      streak = 1.-smoothstep(.68,1.25,radius);
      vec3 rim = vec3(position.x,0.,position.z)*instanceMatrix[0].x;
      view.xyz += mat3(modelViewMatrix)*rim*max(0.,1.17/max(.001,radius)-1.);
      tint.a *= min(1.,radius/.92);
    }
  #endif
  gl_Position = projectionMatrix*view;
}
`,r1=`
uniform float uMirror;
varying vec4 tint;
varying vec3 point;
varying float light;
varying vec3 localNormal, toEye;
#ifndef GLOW
  varying float streak;
#endif
void main() {
  if (uMirror>.5 && point.y<.02) discard;
  float alpha=tint.a;
  #ifdef GLOW
    vec3 radial=cross(localNormal,toEye);
    float radius2=dot(radial,radial);
    alpha*=1.-.884*smoothstep(.031,.649,radius2);
  #else
    float side = abs(dot(localNormal.xz,vec2(-toEye.z,toEye.x)));
    alpha *= 1.-streak*smoothstep(.17,.96,side+.57*abs(localNormal.y));
  #endif
  gl_FragColor=vec4(tint.rgb*light,alpha);
}
`;class Gn{constructor(t,e,s){y(this,"mesh");y(this,"matrix",new Q);y(this,"tint");y(this,"index",0);this.max=e;const i=s?new Lo(1,0):new le(1,0);this.tint=new ze(new Float32Array(e*4),4),this.tint.setUsage(vt),i.setAttribute("aTint",this.tint);const o=new Y({uniforms:{uMirror:t.uMirror,uViewport:t.uViewport},vertexShader:a1,fragmentShader:r1,transparent:!0,depthWrite:!1,defines:s?{GLOW:1}:{},blending:s?Je:ua});this.mesh=new it(i,o,e),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(vt),this.mesh.renderOrder=s?7:6,this.mesh.count=0}put(t,e,s,i,o,n,r,l,h=0,c=0){this.index>=this.max||l<.004||(this.matrix.set(i,h,0,t,0,o,0,e,0,c,n,s,0,0,0,1),this.mesh.setMatrixAt(this.index,this.matrix),this.tint.setXYZW(this.index,(r>>16)/255,(r>>8&255)/255,(r&255)/255,l),this.index++)}finish(){this.mesh.count=this.index,this.mesh.visible=this.index>0,this.index&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,16*this.index),this.mesh.instanceMatrix.needsUpdate=!0,this.tint.clearUpdateRanges(),this.tint.addUpdateRange(0,4*this.index),this.tint.needsUpdate=!0),this.index=0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Ts=[16735616,16762962,7072767,9018111,16417788,8454081,16749141],Ps=K(742832),ut=Array.from({length:5120},()=>[Ps(),Ps(),Ps(),Ps(),Ps()]);class l1{constructor(t,e){y(this,"mesh");y(this,"matrix",new Q);y(this,"center",new R);y(this,"anchors",[1.231,4.291,5.817,7.348,10.563,12.091,13.618]);y(this,"fans",[1.323,7.675,11.479,14.613]);y(this,"scale",new R);this.u=e;const s=new Qt,i=[],o=[],n=new le(1,0),r=n.getAttribute("position"),l=new R;for(const[c,u,d]of[[.104,1.46,.17],[1.675,1.08,.156],[-.64,.475,.123],[.935,.38,.109]])for(let f=0;f<r.count;f++)l.fromBufferAttribute(r,f),o.push(Math.abs(l.z)),l.set(l.x*.17,l.y*d,l.z*u).applyAxisAngle(c1,c),i.push(l.x,l.y,l.z);n.dispose(),s.setAttribute("position",new ae(i,3)),s.setAttribute("aTip",new ae(o,1));const h=new Y({name:"Sea/SunGlints",uniforms:e,depthWrite:!1,transparent:!0,blending:Je,vertexShader:`
        ${Bo}
        attribute float aTip;
        varying float tip;
        varying vec3 where;
        void main() {
          vec3 center = instanceMatrix[3].xyz;
          vec3 p = (instanceMatrix*vec4(position,1.)).xyz;
          if (center.y < .5) p.y += surfaceWave(center.xz).x;
          where = p;
          tip = aTip;
          gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
        }
      `,fragmentShader:`
        ${ce}
        varying float tip;
        varying vec3 where;
        uniform sampler2D uShadow;
        uniform mat4 uShadowVP;
        uniform float uShadowStep;
        void main() {
          if (uMirror>.5 && where.y<.005) discard;
          float power = (1.-.74*tip)*(1.-cloudAt(where))*smoothstep(.03,.35,uSun.y);
          if (uShadowStep > 0.) {
            vec3 st = (uShadowVP * vec4(where,1.)).xyz*.5+.5;
            if(max(abs(st.x-.5),abs(st.y-.5))<.49)
              power *= smoothstep(st.z-.003,st.z-.0006,texture2D(uShadow,st.xy).r);
          }
          float sun = 1.-smoothstep(.03,.85,uDeck);
          gl_FragColor = vec4(mix(vec3(1.,.994,.789),vec3(.647,.874,1.),tip), power*sun);
        }
      `});this.mesh=new it(s,h,48),this.mesh.name="日光星芒",this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(vt),this.mesh.count=0,t.add(this.mesh)}flash(t,e,s){const i=t*Math.sin(Math.PI*e)**2;i<=.007||(this.matrix.makeRotationX(s+.13*e),this.matrix.scale(this.scale.setScalar(i)),this.matrix.setPosition(this.center),this.mesh.setMatrixAt(this.mesh.count++,this.matrix))}update(t,e){const s=this.u;if(this.mesh.count=0,this.mesh.visible=s.uGlints.value>.5&&s.uSun.value.y>.03&&s.uDeck.value<.85,!!this.mesh.visible){for(let i=0;i<e.length;i++)for(let o=0;o<3;o++){const n=t+3.719*i+1.375*o,r=2.55+.346*i+.71*o,l=Math.floor(n/r),h=(n-l*r)/(.52+o*.163);if(h>=1)continue;const[c,u,d]=ut[(l*73+119*i+59*o)%ut.length];if(o===0){const f=this.anchors[Math.floor(c*this.anchors.length)];this.center.set(u<.43?1.55:1.528,u<.43?2.007:3.084,f+(d-.5)*.793)}else if(o===1)this.center.set(1.534,3.615,.45+15.2*c+h*.41);else{const f=this.fans[Math.floor(c*this.fans.length)];this.center.set(.417+.081*(Math.floor(d*7)-3),4.21,f+(h-.5)*.36)}this.center.applyMatrix4(e[i].matrix).applyMatrix4(e[i].parent.matrix),this.flash((.26+.204*u)*(1-.74*s.uPack.value),h,.41*d-.18)}if(s.uIce.value<.95&&s.uPassage.value.x<.03)for(let i=0;i<29;i++){const[o,n,r]=ut[214+i],l=t+o*4.9,h=2.1+1.51*r,c=Math.floor(l/h),u=l-c*h,d=u/(.54+n*.46);if(d>=1)continue;const[f,m,p]=ut[(c*97+i*29)%ut.length],v=i%3===0?-4.1-33*f:3.43+19*f;this.center.set(v,.056,-19.5+m*44+u*X*s.uSpeed.value),this.flash((.137+p*.285)*(1-s.uIce.value),d,.29*o-.21)}this.mesh.visible=this.mesh.count>0,this.mesh.instanceMatrix.needsUpdate=!0}}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const c1=new R(1,0,0);class h1{constructor(t,e,s){y(this,"solids");y(this,"lights");y(this,"glints");y(this,"gutters",[]);y(this,"sprays",[]);y(this,"runoffDrops",[]);y(this,"bursts",[]);y(this,"launchIn",0);y(this,"time",0);y(this,"dropPoint",new R);this.u=e,this.ocean=s,this.solids=new Gn(e,9600,!1),this.lights=new Gn(e,14400,!0),this.glints=new l1(t,e),t.add(this.solids.mesh,this.lights.mesh)}clearBursts(){this.launchIn=0,this.bursts.length=0,this.clearSplashes(),this.gutters.length=0}clearSplashes(){this.sprays.length=0,this.runoffDrops.length=0}registerEaves(t,e){this.u.uDrip.value>.003&&t.userData.eaves?.length&&e>-56&&e<68&&this.gutters.push({eaves:t.userData.eaves,z:e})}runoff(t,e){const s=this.u.uDrip.value*(1-this.u.uPack.value);if(s*t<.004)return;const i=this.u.uWind.value,o=(l,h,c,u,d,f)=>{const[m,p,v,g]=ut[d%ut.length],x=1.38+.97*p,b=this.time+m*x,w=ut[(d+Math.floor(b/x)*11)%ut.length][1],M=k(w-.16,w+.13,s*(1.36+t*.48));if(M<.015)return;const S=rt(b,x),A=Math.sqrt(Math.max(0,h-u)/4.905);if(S>A+.21)return;const z=Math.min(S,A),T=i.x*.055,P=i.y*.055+(f?2.15*this.u.uSpeed.value:0),_=l+T*z*z,E=c+P*z*z,C=.023+.017*v;if(S<A)this.solids.put(_,h-4.905*z*z,E,C,C*(1.4+3.5*z),C,14153727,.83*M,-.009*T,-.009*P);else{const I=S-A;for(const O of[-1,1])this.solids.put(_+O*I*.635,u+.023+I*(1.04-4.91*I),E+I*(g-.5),C*.83,C,C*.86,15399679,M*(1-I/.21))}},n=Math.ceil(t);for(const{eaves:l,z:h}of this.gutters)for(let c=0;c<l.length;c++){const[u,d,f,m]=l[c];for(let p=0;p<n;p++)ut[c*7+p][2]>=t-p||o(u,d,h+f+p*.071,m,c*13+p*97,!1)}const r=this.dropPoint;for(let l=0;l<e.length;l++){const h=Math.round(8*t);for(let c=0;c<h;c++){const u=118+53*l+7*c;r.set(1.536,3.574,.51+ut[u][4]*15.5).applyMatrix4(e[l].matrix).applyMatrix4(e[l].parent.matrix),o(r.x,r.y,r.z,.025,u,!0)}}}splash(t,e,s,i,o=1,n=0,r=0){this.sprays.push({x:t,y:0,z:e,origin:s,drift:o,age:-r,direction:n,color:13040383,seed:Math.floor(Math.random()*550),size:i})}shed(t,e,s,i,o,n){this.runoffDrops.push({x:t,y:e,z:s,travel:i,drift:o,age:0,vy:at(n*.29,-4,4),vx:Math.random()*1.21-.605,vz:Math.random()*1.43-.951,radius:.029+.057*Math.random()})}spray(t,e,s){if(this.runoffDrops.length){let i=0;for(const o of this.runoffDrops){const n=o.age+=t,r=o.y+o.vy*n-4.905*n*n,l=o.x+o.vx*n,h=o.z+n*o.vz+(e-o.travel)*o.drift;if(r<=.012){o.radius>.075&&s>.6&&this.ocean.ring(l,h,.18,.59);continue}if(this.runoffDrops[i++]=o,s<=0)continue;const c=o.radius;this.solids.put(l,r,h,c,c*(1+Math.abs(o.vy-9.81*n)*.29),c,15334655,.84)}this.runoffDrops.length=i}for(const i of this.sprays){i.age+=t;const o=i.age;if(o<0)continue;const n=i.z+(e-i.origin)*i.drift,r=i.direction<0,l=i.direction>0,h=i.size,c=(.45+3.91*o)*h,u=(1-k(.41,2.87,o))*Math.min(1,.41+h);if(this.ocean.ring(i.x,n,c,u),r&&h>.81&&o>.118&&this.ocean.ring(i.x,n,c*.693,u*.69),!s)continue;if(i.direction&&o<.89){const f=Math.ceil(25*Math.min(1.5,s));for(let m=0;m<f;m++){const p=j*m/f,v=Math.cos(p),g=Math.sin(p),x=h*(r?1.95:2.51)*Math.max(0,4.71*o-5.68*o*o)*(.71+.174*Math.sin(5*p+i.seed)+.14*Math.cos(9*p)),b=(.531+(r?3.1:1.3)*o)*h,w=(.165+b*.129)*Math.min(1,h+.236);this.solids.put(i.x+v*b,x*.434,n+g*b,w,x*.72,w,15793151,.923*(1-k(.26,.831,o)),v*b*.361,g*b*.361)}}const d=(i.direction?143:312)*s*Math.min(1.5,h);for(let f=0;f<d;f++){const[m,p,v,g,x]=ut[f+i.seed],b=m*j,w=o-x*(r?.19:.283);if(w<0)continue;const M=.203+w*(.471+p*(r?5.341:l?3.315:4.369))*h,S=(2.741+v*8.62)*h,A=S*w-4.905*w*w;if(A<0)continue;const z=(.035+g*.124)*Math.min(1,h+.264),T=Math.cos(b),P=Math.sin(b),_=(S-9.81*w)*.051;this.solids.put(i.x+T*M,A,n+P*M,z,z*(1.101+Math.abs(S-9.81*w)*.241),z,g>.58?16055807:i.color,.93-w*.263,T*z*_,P*z*_)}}this.sprays=this.sprays.filter(i=>i.age<3.12)}wheelWake(t){const e=this.u.uIce.value,s=this.u.uDay.value;for(let i=0;i<492*t;i++){const[o,n,r,l,h]=ut[i+621],c=i%2?1:-1,u=i%6<2,d=Math.floor(i/6)%16,m=Math.floor(d/4)*St+(d%4<2?1.869:12.644)+1.9*(d%2),p=(u?.48+.35*e:.33)+h*.21,v=rt(this.time/p+o,1),g=v*p,x=u?-.42+g*(3.29+n*3.17)-e*(1.3+n)*Math.sin(Math.PI*v):m+g*(4.68+n*4.2),b=c*((u?1.14:.848)+.236*r+g*(1.15+1.74*h)),w=.028+4.94*this.u.uSpeed.value*g*(p-g)*(.51+.73*l),M=u?e*(.46+.54*this.u.uPack.value):0,S=(.015+.047*r)*(u?1.23:1)*(1-.46*M),A=(1-k(.33,1,v))*(.51+.42*s),z=o<this.u.uOil.value.y,T=z?l<.49?16766284:9362175:l<M?16580095:l>.38?15138047:9234687;if(z&&v>.65&&i%3===0){const P=Math.sin(Math.PI*(v-.65)/.35);this.lights.put(b,w+.009,x,S*2.6,S*2.6,S*2.6,T,.64*P)}this.solids.put(b+c*M*g*.48,w+M*.12,x,S,S*(1.21+l-.62*M),S*1.51,T,A,c*S*.76,S*(1-2*v))}}passingSpray(t){const{x:e,y:s}=this.u.uPassing.value;if(s<=.012||t<=0)return;const i=this.u.uTraffic.value.x,o=this.u.uIce.value,n=e-i>3;for(let r=0;r<t*s*304;r++){const[l,h,c,u,d]=ut[1281+r],f=r%5<2,m=r%2?1:-1,p=Math.floor(r/5)%8,v=f?e:i-Math.floor(p/2)*St-(p%2?12.64:1.87);if(v<-44||v>68)continue;const g=(f?.51+o*.21:.29)+.18*h,x=rt(this.time/g+l,1),b=x*g,w=G+m*((f?1.24:.86)+b*(1.35+1.66*u)+.16*h),M=v-b*(4.41+3.16*d)+(f?1.76*o*Math.sin(Math.PI*x):0),S=.031+s*(4.51+1.97*c)*(n?1.38:1)*b*(g-b),A=.018+.039*u;this.solids.put(w,S,M,A,A*(1.11+c),A*1.38,c>.35?16121855:9758975,(.57+.36*this.u.uDay.value)*(1-k(.27,1,x)),m*A*.67,A*(2*x-1))}}surfaceSpray(t){const e=this.u.uIce.value;if(t<=0||e>.997)return;const s=.348,i=Math.floor(this.time/s),o=this.u.uRain.value;for(let n=0;n<5;n++){const r=i-n;if(r<0)break;const l=this.time-r*s,[h,c,u,d]=ut[r*239%ut.length],f=3.25+h*17.16,m=-10.15+20.19*c+l*X*this.u.uSpeed.value,p=.62+u*.66,v=(1-e)*(.67+.22*o)*Math.min(1,t),g=(.12+l*1.41)*p;if(this.ocean.ring(f,m,g,v*(1-k(.19,1.69,l))),l>.29&&this.ocean.ring(f,m,g-.36*p,.44*v*(1-k(.27,1.37,l))),!(l>.58))for(let x=0;x<16*t;x++){const[b,w,M,S,A]=ut[(r*61+x)%ut.length],z=l-S*.104,T=z*((1.15+1.44*w)*p-5.09*z);if(z<0||T<0)continue;const P=(.06+z*(1.1+A*.61))*p,_=.016+.038*M;this.solids.put(f+Math.cos(b*j)*P,T+.034,m+Math.sin(b*j)*P,_,_*(1.6+d),_,14023167,v*.97)}}}precipitation(t,e,s){const i=this.u.uSnow.value,o=this.u.uRain.value,n=Math.min(ut.length,Math.round((o*1944+i*968)*e)),r=this.time,l=this.u.uWind.value,h=this.u.uFlow.value,c=this.u.uPassage.value.x,u=s?133:52,d=s?207:53,f=s?111:15;for(let m=0;m<n;m++){const p=c>0&&c<1?k(0,.12,c-.88*ut[(m+241)%ut.length][0]):c,v=s?p:1-p;if(v<=0)continue;const[g,x,b,w,M]=ut[m],S=x*i>o*(1-x),A=S?.37:.73,z=rt(g*u+h.x*A,u)-(s?57:17),T=rt(b*d+t+h.y*A,d)-(s?87:15),P=rt(M*f-r*(S?1.01+w:12.915+w*5.731),f)-(s?49:0);if(S){const _=(.019+.034*w)*(s?2.64:1);this.solids.put(z+.427*Math.sin(r*1.486+x*78),P,T,_,_*.864,_,15792639,.941*v)}else{const _=k(4,25,z)*k(.819,.949,x),E=(.112+.158*w)*(1+1.28*_)*(s?2.26:1),C=(.009+.009*_)*(s?2.13:1),I=12.915+w*5.731;this.solids.put(z,P,T,C,E,C,_>.38?15990015:12051711,(.257+.274*x+.32*_)*v,-l.x*A*E/I,-(X*this.u.uSpeed.value+l.y*A)*E/I)}}}fireflies(t,e,s){const i=(1-this.u.uDay.value)*(1-Math.max(this.u.uRain.value,this.u.uSnow.value));if(!(i<.022))for(const[o,n,r]of t){if(r<-25||r>56)continue;const l=rt(Math.round((r-s)*23)+Math.round(o*163),ut.length),h=k(-25,-13,r)*(1-k(44,56,r));for(let c=0;c<24*e;c++){const u=l+c*53,d=ut[u%ut.length],f=this.time/(1.46+d[2]*1.48)+d[0],m=f-Math.floor(f),[p,v,g,x,b]=ut[(u+193*Math.floor(f))%ut.length],w=this.time*(.87+b*.88)+24.417*g,M=.68+.32*Math.cos(4.21*w+b),S=i*h*M*k(0,.16,m)*(1-k(.79,1,m)),A=o+(p-.5)*2.68+Math.sin(w)*.594,z=n+v*1.19+.247*Math.cos(w*1.417)+.26*m,T=r+(x-.5)*2.63+.516*Math.sin(w*1.343),P=.023+.018*b,_=3.94*P;this.lights.put(A,z,T,P,P,P,b>.33?16776852:13369225,S),this.lights.put(A,z,T,_,_,_,13172578,.24*S)}}}fireworks(t,e,s){if(!e){this.launchIn=0,this.bursts.length=0;return}if(this.launchIn-=t,this.launchIn<=0){const i=1.035+Math.random()*.828,o=110+Math.random()*51;this.bursts.push({x:-Math.sin(i)*o,y:16.067+Math.random()*16.13,z:Math.cos(i)*o,age:-1.093,color:Ts[Math.floor(Math.random()*Ts.length)],seed:Math.floor(Math.random()*1100),size:6.83+Math.random()*6.616}),this.launchIn=.664+Math.random()*.942}for(const i of this.bursts){if(i.age+=t,i.age<0){const n=i.y*(1-i.age*i.age/1.2);for(let r=0;r<21;r++){const l=n-r*.276;l>0&&this.lights.put(i.x,l,i.z,.09,.17,.09,16761958,1-r/21)}continue}const o=Ts[(Ts.indexOf(i.color)+3)%Ts.length];for(let n=0;n<169*s;n++){const[r,l,h,c,u]=ut[i.seed+n],d=2*l-1,f=Math.sqrt(1-d*d),m=Math.cos(r*j)*f,p=Math.sin(r*j)*f,v=c<.237;for(let g=0;g<5;g++){const x=i.age-.055*g;if(x<0)continue;const b=i.size*(1-Math.exp(-2.14*x))*(.847+.317*h)*(v?.501:1),w=(1-k(1.023,2.041+u*.84,x))*(1-g*.191),M=(.132+.12*h)*(1.147-.105*g),S=i.x+m*b,A=i.y+d*b-1.777*x*x,z=i.z+p*b,T=v?o:i.color;this.lights.put(S,A,z,M,M,M,g===0&&u>.793?16773825:T,w),g===0&&this.lights.put(S,A,z,M*2.83,M*2.83,M*2.83,T,.396*w)}}}this.bursts=this.bursts.filter(i=>i.age<3.15)}update(t,e,s,i,o,n=[]){this.time+=t,this.glints.update(this.time,n),this.runoff(s,n),this.gutters.length=0,this.u.uPassage.value.x<1&&this.precipitation(e,s,!1),this.u.uPassage.value.x>0&&this.precipitation(e,s,!0);const r=s*(1-k(0,.04,this.u.uPassage.value.x));this.wheelWake(r*this.u.uSpeed.value),this.passingSpray(r),this.spray(t,e,s),this.surfaceSpray(r),this.u.uHarbor.value.x<.01&&this.u.uOil.value.x<.02&&this.fireflies(i,s,e),this.fireworks(t,o&&s>0,s);const l=this.u.uLit.value;if(n.length)for(const c of[-1,1])for(let u=1;u<=4;u++){const d=.084+u*.093;this.lights.put(c*1.026,1.395,-.321,d,d,d,16759892,l*.273/u)}const h=this.u.uTraffic.value;if(h.z>0)for(const c of[-1,1])for(let u=0;u<4;u++){const d=u===0?3:11;for(let f=0;f<d;f++){const m=h.x-(u===0?[12.126,13.328,14.905][f]:St*u+1.394+f*1.363);this.lights.put(G+c*(u===0?1.5:1.582),u===0?2.836:2.61,m,.3,.81,.644,16758068,.128*h.z)}}this.solids.finish(),this.lights.finish()}dispose(){this.glints.dispose(),this.solids.dispose(),this.lights.dispose()}}const u1=`
varying vec2 vScreen;
uniform vec2 uHit;
uniform float uAge, uSeed, uAspect;
float rand(float n) { return fract(sin(n*123.7+uSeed)*4375.513); }
float lineNoise(float t) {
  return mix(rand(floor(t)),rand(floor(t)+1.),fract(t))-.5;
}
float spine(float h) {
  return h*.14 + smoothstep(0.,.08,h) *
    (.115*lineNoise(h*9.)+.048*lineNoise(h*29.)+.018*lineNoise(h*83.)+.008*lineNoise(h*209.));
}
float glow(float d, float w) {
  return 1.-smoothstep(w,w+.0015,d)+.58*exp(-d*156.)+.14*exp(-d*35.);
}
void main(){
  vec2 p=(vScreen-uHit)*vec2(uAspect,1.);
  float h=p.y;
  if(h<-.045) discard;
  float d=abs(p.x-spine(h));
  float light=glow(d,.0019)*smoothstep(-.004,.002,h);
  for(int i=0;i<5;i++){
    float j=float(i), start=.154+j*.087+.036*rand(j);
    float t=start-h;
    if(t>0. && t<.16){
      float side=mod(j,2.)<.5?1.:-1.;
      float x=spine(start)+side*t*(.47+rand(j+8.)*.55+.53*lineNoise(h*88.+j));
      light+=glow(abs(p.x-x),.00065)*(.62-.62*smoothstep(0.,.16,t));
    }
  }
  light+=1.8*exp(-length(p*vec2(.63,1.))*38.);
  float pulse=1.-smoothstep(.12,.45,uAge);
  gl_FragColor=vec4(vec3(.60,.8,1.)*light,pulse);
}
`;class d1{constructor(t){y(this,"weather");y(this,"nextGlow",0);y(this,"glowAge",1/0);y(this,"strikeClock",0);y(this,"strikeAge",1/0);y(this,"forced",!1);y(this,"anchor",0);y(this,"point",new R);y(this,"screen",new R);y(this,"material",new Y({transparent:!0,blending:Je,depthTest:!1,depthWrite:!1,uniforms:{uHit:{value:new ot},uAge:{value:0},uAspect:{value:1},uSeed:{value:0}},vertexShader:"varying vec2 vScreen; void main(){vScreen=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:u1}));y(this,"pass",new Ws(this.material));this.u=t}get white(){return 1-k(.05,.158,this.strikeAge)}requestStrike(){this.forced=!0}reset(){this.forced=!1,this.weather=void 0,this.strikeClock=0,this.glowAge=this.strikeAge=1/0,this.u.uCloudFlash.value.w=0,this.u.uStrike.value.z=10}update(t,e,s,i){const o=e==="heavyRain",n=()=>o?2.2+Math.random()*4.2:8+Math.random()*13;e!==this.weather&&(this.weather=e,this.strikeClock=0,this.nextGlow=n(),this.glowAge=1/0),this.strikeAge+=t,this.glowAge+=t;const r=this.u.uCloudFlash.value;if((o||e==="moderateRain")&&(this.nextGlow-=t,this.nextGlow<=0)){this.nextGlow=n();const h=1.02+Math.random()*.73;r.set(-Math.sin(h),.13+Math.random()*.175,Math.cos(h),0),this.glowAge=0}o&&(this.strikeClock+=t,this.strikeClock>=10&&(this.strikeClock%=10,Math.random()<.2&&(this.forced=!0))),this.forced&&o&&(this.forced=!1,this.strikeAge=this.glowAge=0,this.anchor=s,this.point.set(6.5+Math.random()*5,.04,-10.5+Math.random()*6),this.material.uniforms.uSeed.value=Math.random()*533,r.set(-.98,.23,-.14,1),i.splash(this.point.x,this.point.z,s,.86)),r.w=(o?1:.7)*(1-k(.024,.31,this.glowAge)),this.u.uStrike.value.set(this.point.x,this.point.z+s-this.anchor,Math.min(this.strikeAge,10))}shake(t){const e=this.strikeAge;if(e>=.51)return;const s=(1-e/.51)**2;t.rotateX(.049*s*Math.cos(e*133)),t.rotateY(.034*s*Math.sin(e*179)),t.rotateZ(.054*s*Math.sin(e*103+.62)),t.updateMatrixWorld()}draw(t,e){if(this.strikeAge>=.45)return;const s=this.u.uStrike.value,i=this.screen.set(s.x,.04,s.y).project(e),o=this.material.uniforms;o.uHit.value.set(i.x*.5+.5,i.y*.5+.5),o.uAspect.value=e.aspect,o.uAge.value=this.strikeAge;const n=t.autoClear;t.autoClear=!1,this.pass.render(t),t.autoClear=n}dispose(){this.pass.dispose(),this.material.dispose()}}const Gi=96,$i=110,$n=8,Li=Ke.whale.seconds,bo=-28,wr=-17,br=3.7,ci=1.14,Xi=29,si=a=>a.kind==="station"?Math.ceil(ai(a.city).end):ur[a.kind];class f1{constructor(t=Math.random){y(this,"motion",new no);y(this,"passage");y(this,"harbor");y(this,"letter");y(this,"quietSpan");y(this,"lastStationAt",0);y(this,"lastPass",-1/0);y(this,"closeView",!1);y(this,"previousStop",!1);y(this,"destination");y(this,"scheduled");y(this,"stop",!0);y(this,"frequency",1);y(this,"fraction");y(this,"normal");y(this,"opening");y(this,"last");y(this,"nextWonder");y(this,"remaining",[]);y(this,"previousWonder","gate");y(this,"arrival");y(this,"stopping");this.random=t,this.passage=new Mc(K(Math.floor(this.random()*2147483647))),this.destination=uo(this.random),this.fraction=t(),this.normal=t()>=.5,this.opening=this.reserve({kind:"gate"},13.25),this.last=this.opening,this.nextWonder=this.last.anchor+119}get travel(){return this.motion.travel}get nextCity(){return this.destination}configure(t){this.closeView=t.closeView,this.frequency=t.stationFrequency,this.stop=t.stopAtStations,this.scheduled?.kind==="station"&&this.scheduled.city&&(this.motion.revise(this.scheduled.anchor,this.stop),this.stopping=this.motion.stopping?this.scheduled:void 0)}get platformOrbit(){const{phase:t,phaseSeconds:e}=this.motion,s=this.travel-this.lastPass,i=k(-Xi,2.8,s)*(1-k(9.2,39,s));if(t==="braking")return Math.max(i,k(.88,Le-.62,e));if(t==="dwell")return 1;if(t==="departing")return 1-k(.53,Le-.87,e);const o=this.scheduled&&!this.stopping?k(-Xi,2.8,this.travel-this.scheduled.anchor):0;return Math.max(o,i)}reserve(t,e){return{...t,anchor:e,radius:si(t),seed:Math.floor(this.random()*2147483647)}}book(t){this.scheduled=t;const e=this.stop&&t.kind==="station"&&!!t.city;this.motion.book(t.anchor,e),this.stopping=e?t:void 0}clearForWhale(){return this.passage.remaining>Li+2&&this.motion.phase==="cruising"&&!this.scheduled&&this.nextAnchor()-this.travel>$i+X*(br+.2)}nextAnchor(){const{min:t,max:e}=pi[this.frequency],s=t+(e-t)*this.fraction,i=this.previousStop?Fs+Le/2:0,o=this.stop&&this.normal?Ri+wt:0;return this.lastStationAt+(s-i)*X-o}beginLetter(t=this.travel+Ri-wt+8.5,e=!0){t+=rt(21.5-Zt-wt-t,Z),this.motion.book(t,!0),this.letter=new jl(this.motion,t,e),this.passage.scheduleLetter(this.letter.timeToNight),this.quietSpan={start:t+wt-6,end:this.letter.nightStart+(Se-4.3)*X},this.letter.update(this.passage.remaining,0,!1)}hasLamp(t){if(!this.quietSpan)return!0;const e=this.travel-t;return e<this.quietSpan.start||e>this.quietSpan.end}glassLamps(t){const e=this.quietSpan;t.set(rt(this.travel+Zt+se,Z),e?this.travel-e.end:1,e?this.travel-e.start:0)}refresh(t){if(this.quietSpan=void 0,this.letter=void 0,this.passage.restart(),this.harbor=void 0,this.motion.reset(),this.lastPass=-1/0,this.stopping=this.scheduled=this.last=void 0,this.arrival=void 0,this.lastStationAt=this.travel,this.previousStop=!1,this.fraction=this.random(),this.normal=this.random()>=.5,this.nextWonder=this.travel+Gi+76,!t)return;const e=this.closeView?Xi+2:.9*X,s=t.kind!=="station"?t.kind==="cruise"?30:13.25:t.city&&this.stop?Ri-wt+3:e;return this.last=this.reserve(t,this.travel+s),t.kind==="station"?(t.city&&(this.destination=t.city),this.book(this.last)):(this.previousWonder=t.kind,this.remaining=this.remaining.filter(i=>i!==t.kind)),this.last}advance(t,e,s="ordinary",i){const o=this.motion.advance(t);this.quietSpan&&this.travel>this.quietSpan.end+6*Z&&(this.quietSpan=void 0);const n=this.passage.active;if(this.passage.update(this.motion.runningSeconds,s),this.arrival=void 0,this.letter){if(this.passage.letter){this.letter.update(this.passage.remaining,this.passage.age,!!this.passage.active);return}const g=!this.letter.replay;return this.letter=void 0,this.last=this.scheduled=this.stopping=void 0,this.lastPass=-1/0,this.previousStop=!1,this.lastStationAt=this.travel,this.nextWonder=this.travel+Gi+76,g?(this.last=this.reserve({kind:"station",city:this.destination},this.travel+$i),this.book(this.last),this.nextWonder=this.last.anchor+139,this.last):void 0}if(this.passage.inPort&&!this.harbor&&(this.harbor=new bc(this.travel-this.passage.age*X,this.passage.seed)),this.passage.active)return;if(n){const g=co(n)*X;this.lastStationAt+=g,this.nextWonder+=g,this.harbor=void 0}if(o&&this.scheduled&&(this.arrival={slot:this.scheduled,stopped:o.stopped},this.scheduled.kind==="station"&&this.scheduled.city&&(this.destination=uo(this.random,this.destination)),this.scheduled=void 0,this.lastStationAt=o.at,this.lastPass=o.stopped?-1/0:o.at,this.previousStop=o.stopped,this.fraction=this.random(),this.normal=this.random()>=.5),(this.motion.phase==="departing"||this.motion.phase==="cruising"&&!this.scheduled)&&(this.stopping=void 0),this.scheduled||e||this.motion.phase!=="cruising")return;const r=this.travel+Gi,l=this.last?this.last.anchor+this.last.radius+$n:-1/0,h=this.nextAnchor(),c={kind:"station",city:this.normal?this.destination:null},u=this.travel+this.passage.remaining*X,d=u-si(c)-82-wt-Le*X,f=this.travel+$i;if(h<=f&&f<=d){const g=Math.max(h,l+si(c),f-t*X);if(g>f)return;if(this.normal&&i?.()){this.beginLetter(g,!1);return}return this.last=this.reserve(c,g),this.book(this.last),this.nextWonder=g+72+this.random()*34,this.last}if(r<this.nextWonder)return;this.remaining.length||(this.remaining=Object.keys(hr));const m=h<=d?h-$n-si(c):1/0,p=Math.min(r-l,Math.min(u-85,m)-r),v=this.remaining.filter(g=>g!==this.previousWonder&&ur[g]<=p);if(v.length)return this.previousWonder=v[Math.floor(this.random()*v.length)],this.remaining.splice(this.remaining.indexOf(this.previousWonder),1),this.last=this.reserve({kind:this.previousWonder},r),this.nextWonder=r+117+this.random()*34,this.last}}function p1(a,t){return!t.some(e=>{if(e.kind==="station"&&!e.city)return!1;const s=a-e.anchor,i=bo-8,o=wr+(ci-1)*X*Li+8;return s>i-e.radius&&s<o+e.radius})}class m1{constructor(t=Math.random){y(this,"demo");y(this,"previous");y(this,"whaleIn");y(this,"fireworkIn",90);y(this,"fireworkLeft",0);y(this,"rainbowLeft",0);y(this,"decisions",new Map);y(this,"ember",!1);y(this,"bow",0);y(this,"whaleAge",-1);this.random=t,this.whaleIn=30+t()*60}get preview(){return this.demo}get fireworks(){return this.fireworkLeft>0}force(t){if(this.fireworks&&(this.fireworkIn=90),this.whaleAge=-1,this.previous=void 0,this.fireworkLeft=this.rainbowLeft=this.bow=0,this.ember=!1,this.demo=void 0,!t)return;const e=Ke[t],s=gi(Date.UTC(2025,2,20,e.hour,7),0,0);this.demo={name:t,age:0,sun:s},t==="whale"&&(this.whaleIn=30+this.random()*60),t==="fireworks"&&(this.fireworkIn=90),this.stepDemo(0)}stepDemo(t){const e=this.demo;e.age+=t;const{name:s,age:i}=e,o=Ke[s].seconds-i;if(o<=0){this.force();return}s==="whale"&&(this.whaleAge=i),s==="fireworks"&&(this.fireworkLeft=o),s==="rainbow"&&(this.bow=k(0,36,o)*k(0,1.25,i)),this.ember=s==="sunrise"||s==="sunset"}tick(t,e,s,i,o){if(this.demo){this.stepDemo(t);return}const n=s==="clear",r=e.phase==="night";if(this.whaleAge>=0&&(this.whaleAge+=t,this.whaleAge>Li&&(this.whaleAge=-1)),this.whaleIn-=t,this.whaleIn<=0&&(this.whaleIn=30+this.random()*60,n&&o&&this.whaleAge<0&&(this.whaleAge=0)),this.fireworks?(this.fireworkLeft=n&&r?Math.max(0,this.fireworkLeft-t):0,this.fireworks||(this.fireworkIn=90)):n&&r&&(this.fireworkIn-=t,this.fireworkIn<=0&&(this.random()<.5&&(this.fireworkLeft=20),this.fireworkIn=90)),n&&e.phase==="day"&&(this.previous==="cloudy"||this.previous==="overcast"||this.previous?.endsWith("Rain"))&&(this.rainbowLeft=42),(!n||e.phase!=="day")&&(this.rainbowLeft=0),this.rainbowLeft=Math.max(0,this.rainbowLeft-t),this.bow=k(0,36,this.rainbowLeft)*k(0,2.4,42-this.rainbowLeft),this.previous=s,this.ember=!1,(e.phase==="sunset"||e.phase==="sunrise")&&s==="cloudy"){const l=i+"-"+e.phase;this.decisions.has(l)||this.decisions.set(l,this.random()<.5),this.decisions.size>16&&this.decisions.delete(this.decisions.keys().next().value),this.ember=this.decisions.get(l)}}}if(typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const a=nc(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const r of e.models)Ua(r);return}const{id:s,slot:i}=e,o=[];let n;if(i.kind==="station"){const r=Ho(a,i.city,i.seed,!1),l=i.city?oi(ar(a,i.city),o):void 0;n={id:s,model:oi(r.group,o),shore:l,contacts:r.supports}}else{const r=fr(a,i.kind,i.seed);n={id:s,model:oi(r.group,o),contacts:r.contacts}}t.postMessage(n,o)}}class v1{constructor(t,e,s){y(this,"scene",new ra);y(this,"palette",new ac);y(this,"route",new f1(K(Math.floor(Math.random()*2147483647))));y(this,"weatherKind","cloudy");y(this,"events",new m1);y(this,"terrain",new o1(this.scene,this.palette));y(this,"bed",Ic(this.palette));y(this,"sky",Kc(this.palette.u));y(this,"sunRays",new Xc(this.palette));y(this,"shadow",new pc(this.palette.u));y(this,"windows",new fc(this.palette.u));y(this,"field",new n1(this.palette.u));y(this,"ink",new dc(this.palette.u));y(this,"ocean",new Hc(this.palette.u,this.scene));y(this,"train",nr(this.palette,this.route.nextCity));y(this,"collection",new Dl);y(this,"livery",new Jc(this.train.root,this.palette));y(this,"studio");y(this,"afternoon",gi(Date.UTC(2026,2,20,16,21),0,0));y(this,"passengers",new vr(this.palette));y(this,"crossing",new eu(this.palette,this.passengers));y(this,"traffic",this.crossing.traffic);y(this,"ghostPass",new B0(this.palette.u));y(this,"halts",[]);y(this,"platformProximity",0);y(this,"crowd",1);y(this,"wake",qa(this.palette));y(this,"trainEffects",new Xh);y(this,"encounters",new I0(this.palette));y(this,"lastUmbrella",!1);y(this,"receding",[]);y(this,"whale",rr(this.palette));y(this,"effects",new h1(this.scene,this.palette.u,this.ocean));y(this,"clouds");y(this,"far",Lc(this.palette));y(this,"companion",new hh(this.scene));y(this,"branch",new Dc(this.scene,this.palette));y(this,"track",ja(this.palette));y(this,"lamp",Va(this.palette));y(this,"trackDetail",Jt(this.track));y(this,"lampDetail",Jt(this.lamp));y(this,"chunks",new Map);y(this,"sites",[]);y(this,"paintedNight",gi(Date.UTC(2026,2,20,0,23),0,0));y(this,"density",-1);y(this,"detail",1);y(this,"seconds",0);y(this,"firstFrame",!0);y(this,"breach");y(this,"storm",new d1(this.palette.u));y(this,"lastReflect",-1);y(this,"lastAspect",0);y(this,"worker");if(this.onPass=t,this.clouds=new Vh(this.palette,e),s&&typeof Worker<"u")try{this.worker=s(),this.worker.postMessage({models:Sc()}),this.worker.onmessage=i=>this.receive(i.data),this.worker.onerror=i=>{i.preventDefault(),this.stopWorker()},this.worker.onmessageerror=()=>this.stopWorker()}catch{this.stopWorker()}this.scene.add(this.sky,this.sunRays.shell,this.clouds.group,this.far.group,this.train.root,this.whale.root,this.encounters.root,this.bed,this.wake,this.trainEffects.mesh,this.passengers.rig.group,this.crossing.group),$t(this.sky),$t(this.far.group),$t(this.lamp),this.addSite(this.route.opening)}get doubleStop(){return this.route.passage.inPort?this.traffic.portFocus:this.traffic.target!==this.route.stopping&&this.route.motion.phase!=="departing"?0:this.traffic.nearStation*(1-this.route.motion.speed)}get nextCity(){return this.route.nextCity}get passage(){return this.route.passage.active}get letter(){return this.route.letter}chooseLivery(t){return this.letter?!1:this.collection.select(t)}get previewPassage(){return this.route.passage.preview?this.passage:void 0}get preview(){return this.events.preview?.name}configureJourney(t){this.route.configure(t),this.traffic.frequency=t.trafficFrequency,this.crowd=t.crowd}refreshClouds(){this.clouds.refresh()}cancelPreview(){this.preview&&(this.events.force(),this.storm.reset(),this.breach=void 0,this.whale.hide(),this.effects.clearBursts())}trigger(t){if(this.letter){if(t.kind==="train"||t.kind==="encounter")return"画家的来信正在上演";this.studio?.dispose(),this.studio=void 0,this.route.refresh(),this.livery.update(this.collection)}if(t.kind==="train"){if(this.passage==="harbor")return"雾港的幽灵列车按班次运行";if(this.passage==="starry")return"星月夜中对向铁路已驶离视野";if(this.branch.reserved)return"对向铁路正在分流，接回后可发车";this.traffic.request(t.train);return}if(t.kind==="encounter")return this.passage?"沿途偶遇仅在普通航段出现":this.encounters.show(t.scene,this.route.travel,this.clouds,this.weatherKind)?void 0:"客机需要晴天或多云，并有可见的实体积云";if(t.kind==="auto"){this.route.passage.preview&&this.route.refresh(),this.encounters.reset(),this.crossing.reset(),this.cancelPreview();return}if((t.kind==="passage"||t.kind==="letter")&&this.cancelPreview(),t.kind==="preview"){if(this.route.passage.active&&this.route.refresh(),this.events.force(t.event),this.storm.reset(),this.breach=void 0,t.event==="lightning"&&this.storm.requestStrike(),this.effects.clearBursts(),this.whale.hide(),t.event!=="whale")return}else this.events.whaleAge>=0&&(this.events.force(),this.breach=void 0,this.effects.clearBursts(),this.whale.hide());for(const o of this.sites)!o.waiting&&o.root.visible&&o.drop?this.receding.push({site:o,at:this.seconds,from:o.root.position.y,shoreFrom:o.shore?.position.y??0}):Xt(o.root);this.sites.length=0,this.passengers.reset(),this.halts.length=0;const e=this.passage?void 0:this.traffic.selected;this.crossing.reset(),e&&t.kind==="station"&&this.traffic.request(e);let s;if(t.kind==="station"){const o=t.choice;s={kind:"station",city:o==="next"||o==="cat"?this.nextCity:o==="abandoned"||o==="umbrella"?null:o==="random"?uo():o}}else t.kind==="wonder"&&(s={kind:t.site});const i=this.route.refresh(s);t.kind==="letter"&&(this.encounters.reset(),this.route.beginLetter()),t.kind==="passage"&&(this.encounters.reset(),this.route.passage.enter(t.scene)),i&&this.addSite(i,t.kind==="station"?t.choice:void 0),this.train.update(this.route.travel+Zt,this.nextCity)}configure(t,e,s){const i=e/s;if(Yl(i,this.palette.u.uChart.value,this.palette.u.uMoon.value),this.palette.materials.ink.visible=t.outline,this.palette.u.uViewport.value.set(Math.max(1,Math.floor(e*t.dpr)),Math.max(1,Math.floor(s*t.dpr))),this.palette.u.uDpr.value=t.dpr,this.palette.u.uPaintDetail.value=t.detail,this.detail=t.detail,this.train.setDetail(t.detail),this.whale.setDetail(t.detail),this.far.setDetail(t.detail),this.trackDetail(t.detail),this.lampDetail(t.detail),this.palette.u.uGlints.value=Number(t.highlights),this.windows.configure(t.windowReflection,t.fullReflection),this.ink.configure(t.outline,t.inkWeight,t.antialias,t.multisample,t.detail===3),this.clouds.configure(t),this.ocean.configure(t.detail,t.fullReflection),this.shadow.resize(t.shadows),this.configureReflection(t.reflection,i),this.density!==t.flora){this.density=t.flora;for(const[o,n]of this.chunks)Xt(n.life.group),n.life=cn(this.palette,o*7717+91,this.density),n.root.add(n.life.group)}}configureReflection(t,e){const s=(this.passage==="polar"||this.passage==="starry")&&t===0?320:t;this.lastReflect===s&&this.lastAspect===e||(this.ocean.resize(s,e),this.lastReflect=s,this.lastAspect=e)}stopWorker(){this.worker?.terminate(),this.worker=void 0}addShore(t,e){t.shore=e,t.root.add(e);const s=e.getObjectByName(Ea);s instanceof it&&(t.facade=s)}receive(t){const e=this.sites.find(n=>n.root.id===t.id);if(!e?.waiting)return;const{slot:s,root:i}=e,o=rn(t.model,this.palette);s.kind==="station"?(t.shore&&s.city&&(this.addShore(e,rn(t.shore,this.palette)),or(o,s.city,this.palette)),e.station={group:o,city:s.city,supports:t.contacts}):e.wonder={group:o,contacts:t.contacts,update:Ln(s.kind,o,this.palette)},i.add(o),$t(i),e.waiting=!1}buildHere(t){const{root:e,slot:s}=t;if(s.kind==="station"){const i=Ho(this.palette,s.city,s.seed);i.city&&this.addShore(t,ar(this.palette,i.city)),e.add(i.group),t.station=i}else t.wonder=fr(this.palette,s.kind,s.seed),t.wonder.update=Ln(s.kind,t.wonder.group,this.palette),e.add(t.wonder.group);$t(e),t.waiting=!1}addSite(t,e){const s=new W,i={slot:t,root:s,phase:"approach"};if(t.kind==="station"&&(this.halts.push(t),t.city?(i.party=new Fn(t.city,t.seed,!0,e==="cat"),i.otherParty=new Fn(t.city,t.seed^6242918)):(i.umbrella=e==="umbrella"||!this.lastUmbrella&&K(t.seed^43783)()<.006,this.lastUmbrella=i.umbrella)),s.position.z=this.route.travel-t.anchor,this.scene.add(s),this.sites.push(i),this.worker&&s.position.z<-45)try{i.waiting=!0,this.worker.postMessage({id:s.id,slot:t});return}catch{this.stopWorker()}this.buildHere(i)}updateSites(t){for(let i=this.receding.length-1;i>=0;i--){const{site:o,at:n,from:r,shoreFrom:l}=this.receding[i],h=k(0,1.49,this.seconds-n);o.root.position.z=this.route.travel-o.slot.anchor,o.root.position.y=r-h*(o.drop??13),o.shore&&(o.shore.position.y=l-h*(o.skyline??0)),h>=1&&(Xt(o.root),this.receding.splice(i,1))}const e=this.route.travel,s=this.palette.u.uPlatform.value;this.palette.u.uBeacon.value.y=999,s.set(1e3,this.route.motion.doors),this.platformProximity=0;for(let i=this.sites.length-1;i>=0;i--){const o=this.sites[i],n=e-o.slot.anchor;if(this.passage||n>166+o.slot.radius){o.slot.kind==="station"&&(this.halts=this.halts.filter(f=>f!==o.slot)),Xt(o.root),this.sites.splice(i,1);continue}if(o.waiting&&(!this.worker||n>=(o.slot.kind==="station"?-o.slot.radius-26:-45))&&this.buildHere(o),o.root.position.z=n,o.waiting)continue;if(o.firstLight===void 0){o.firstLight=this.seconds,o.entryTime=Math.max(.61,Math.min(o.shore?3.79:2.74,(-n-1.4)/X*.78)),o.station&&(o.station.city?(o.card=zh(o.station.city,this.palette,o.shore),(o.shore??o.root).add(o.card.root),o.party?.cat&&(o.cat=Th(this.palette,o.party.cat),o.root.add(o.cat.group))):o.umbrella&&o.root.add(Ph(this.palette)),$t(o.root));const f=new vs;o.drop=Math.max(6.77,f.setFromObject(o.station?.group??o.root).max.y+1.06),o.shore&&(o.skyline=Math.max(0,f.setFromObject(o.shore).max.y+1.59-o.drop))}const r=this.seconds-o.firstLight,l=k(0,o.entryTime,r),h=Math.max(k(103,163,n),1-k(.12,3.61,this.route.passage.remaining)),c=l*(1-h),u=k(0,o.entryTime*.749,r)*(1-h);if(o.root.position.y=-(1-(o.station?u:c))*o.drop,o.shore&&(o.shore.position.y=-(1-c)*o.skyline),o.root.visible=r>.001&&h<1,!o.root.visible)continue;o.card?.update(this.seconds,n,t,this.ocean),o.cat?.update(this.seconds,n,this.route.motion.phase==="departing"&&n>=wt-.01),o.phase==="approach"&&n>=0&&(o.phase="passing");const d=this.route.arrival;if(o.station?.city&&d?.slot===o.slot&&this.onPass(o.station.city,d.stopped),o.party&&u>.997&&this.passengers.platform(o.party,n,this.route.stopping===o.slot?this.route.motion.dwell:-1),o.otherParty&&u>.997&&this.crossing.people.platform(o.otherParty,-n,this.traffic.target===o.slot?this.traffic.motion.dwell:-1),o.phase==="passing"&&n>o.slot.radius&&(o.phase="departing"),!(n>68+o.slot.radius)){if(o.wonder){o.wonder.update?.(this.seconds,n,this.ocean);for(const[f,m,p]of o.wonder.contacts)this.ocean.ring(f,n+m,p,c)}if(o.station){const f=ai(o.station.city),m=Math.max(-n,n-f.end+12,0);if(this.platformProximity=Math.max(this.platformProximity,1-k(7,28,m)),!o.otherStation){const p=o.station.group.clone();p.name="对向 · "+o.station.group.name,p.rotation.y=Math.PI,p.position.x=G,p.getObjectByName("进城栈桥")?.removeFromParent(),o.station.city&&p.add(yh(this.palette)),p.userData.eaves&&(p.userData.eaves=p.userData.eaves.map(([v,g,x,b])=>[G-v,g,-x,b])),o.root.add(p),o.otherStation=p,o.station.city&&(o.otherView=Mn(p))}if(u<.982)continue;this.effects.registerEaves(o.otherStation,n),this.effects.registerEaves(o.station.group,n),o.shore&&this.effects.registerEaves(o.shore,n);for(const[p,,v]of o.station.supports)Math.abs(n+v)<49&&this.ocean.ring(p,n+v,.161,.719),Math.abs(n-v)<49&&this.ocean.ring(G-p,n-v,.161,.719);if(o.station.city){Math.abs(n)<Math.abs(s.x)&&(s.x=n),this.ocean.light(-3.286,n-7.838,2.47),this.ocean.light(-3.41,n+2.081,2.931),this.ocean.light(G+3.286,n+7.838,2.47),this.ocean.light(G+3.41,n-2.081,2.931);for(const p of[14.2,26,38.2,50.3,64.4])Math.abs(n+p)<37&&this.ocean.light(-4.6,n+p,2.234,.63),Math.abs(n-p)<37&&this.ocean.light(G+4.6,n-p,2.234,.63)}}}}}onPlatform(t,e=!1){if(this.letter&&!e){const s=t-this.letter.shoreZ;if(s>is-1.9&&s<po+1.9)return!0}if(this.route.harbor){const s=ai(null);return this.route.harbor.docks.some(i=>{const o=(t-this.route.travel+i.anchor)*(e?-1:1);return o>=s.start-1.58&&o<=s.end+1.58})}for(const s of this.sites){if(!s.station)continue;const i=ai(s.station.city),o=(t-s.root.position.z)*(e?-1:1);if(o>=i.start-1.58&&o<=i.end+1.58)return!0}return!1}rail(t){const e=this.route.travel+Zt,s=Math.floor(e/Z),i=this.palette.u.uPassage.value,o=i.x>.01?6:3,n=Math.max(i.y,i.z,this.palette.u.uHarbor.value.x,this.palette.u.uGallery.value),r=[];for(const[l,h]of this.chunks)(l<s-o||l>=s+o)&&(r.push(h),this.chunks.delete(l));for(let l=s-o;l<s+o;l++){let h=this.chunks.get(l);if(!h&&r.length&&(h=r.pop(),h.life.reseed(l*7717+91),this.chunks.set(l,h)),!h){const f=this.track.clone(),m=this.lamp.clone(),p=this.lamp.clone();m.rotation.y=Math.PI,m.position.set(-Lt,0,se),p.position.set(Lt,0,se);const v=cn(this.palette,l*7717+91,this.density),g=this.track.clone();g.position.x=G;const x=this.lamp.clone(),b=this.lamp.clone();x.rotation.y=Math.PI,x.position.set(-Lt,0,se+Z/2),b.position.set(Lt,0,se+Z/2),g.add(x,b),f.add(m,p,v.group,g),this.scene.add(f),h={root:f,returnLine:g,left:m,right:p,inside:x,outside:b,life:v,mast:f.getObjectByName("悬臂总成")},this.chunks.set(l,h)}const c=e-l*Z,u=c+se;h.root.position.z=c,h.returnLine.visible=this.branch.straight(l),h.mast.scale.x=this.onPlatform(c)?-1:1,h.right.visible=this.route.hasLamp(u),h.left.visible=h.right.visible&&!this.onPlatform(u);const d=u+Z/2;if(h.inside.visible=this.route.hasLamp(d),h.outside.visible=h.inside.visible&&!this.onPlatform(d,!0),h.life.group.visible=i.x<.037&&n<.57,h.life.group.position.y=-2.74*k(0,.53,n)-1.31*k(0,.036,i.x),h.life.group.visible&&(h.life.setDetail(this.detail),h.life.update(this.seconds)),!(c>53||c<-54)){this.ocean.ring(zt*h.mast.scale.x,c,.23,.57),h.returnLine.visible&&this.ocean.ring(G+zt,c,.23,.57);for(const f of[-1,1])!h.returnLine.visible||!(f>0?h.outside:h.inside).visible||(this.ocean.ring(G+f*Lt,d,.236,.781),this.ocean.light(G+f*(Lt-1),d,2.915,.824),t.push([G+f*(Lt-.61),2.816,d]));for(const f of[-1,1])(f===-1?h.left:h.right).visible&&(this.ocean.ring(f*Lt,u,.236,.781),this.ocean.light(f*(Lt-1),u,2.915,.824),t.push([f*(Lt-.61),2.816,u]),h.life.group.visible&&t.push([f*(Lt+1.4),.677,u+3.27]));h.life.group.visible&&h.life.anchors.forEach(([f,m,p],v)=>{if(f<0||f>G+6&&f<G+7.9){const g=this.onPlatform(c+p,f>0);if(h.life.setCovered(v,g),g)return}t.push([f,m,c+p])})}}for(const l of r)Xt(l.life.group),l.root.removeFromParent()}updateWhale(){const t=this.events.whaleAge;if(t<0){this.whale.hide(),this.breach=void 0;return}this.whale.root.visible=!0;const e=this.breach??(this.breach={x:-23-Math.random()*15,z:bo+Math.random()*(wr-bo),travel:this.route.travel-t*X,turn:(Math.random()-.5)*.315}),s=this.route.travel-e.travel,i=e.x-s*(ci-1)*Math.tan(e.turn),o=e.z+s*ci;this.whale.pose(t/Li,i,o,Math.PI-e.turn),this.whale.surface(t,this.route.travel,ci,this.effects,this.ocean)}update(t,e,s,i,o,n=null,r=NaN,l=Date.now(),h=1){this.seconds+=t;const c=this.passage==="starry",u=this.route.passage.preview,d=this.letter,f=yc(e.phase,s.kind),m=this.route.advance(t,this.events.whaleAge>=0&&this.events.whaleAge<br,f,()=>!this.preview&&this.collection.draw(r,e.phase,s.kind));m&&this.addSite(m);const p=this.route.passage,v=!this.encounters.middle&&this.route.clearForWhale()&&p1(this.route.travel,this.sites.map(C=>C.slot)),g=p.active==="starry",x=this.letter;c&&!g&&(d?this.collection.completeLetter():u||this.collection.completeNight()),this.studio&&(this.studio.trip!==x||this.studio.trip.age>1.76)&&(this.studio.dispose(),this.studio=void 0),x&&!this.studio&&x.age<=1.76&&(this.studio=dh(this.scene,this.palette,x),this.events.force(),this.effects.clearBursts(),this.storm.reset(),this.whale.hide(),this.breach=void 0),this.companion.update(t,x?0:g?p.age:p.active?0:-1,c&&!g&&!d);const b=p.predict(f)==="starry"&&p.remaining<=18;if(s=Fa(p.active,s),x&&!g&&(s=Re(s,"clear"),(x.replay||e.phase!=="day")&&(e=this.afternoon)),g){const C=x?k(Se-4.2,Se-1.77,x.age):0;if(C===0)e=this.paintedNight;else if(C<1){const I=this.paintedNight,O=Mt.lerp;e={...e,x:O(I.x,e.x,C),y:O(I.y,e.y,C),z:O(I.z,e.z,C),elevation:O(I.elevation,e.elevation,C),day:O(I.day,e.day,C),twilight:e.twilight*C}}}p.active&&this.preview&&this.cancelPreview(),g?((this.events.fireworks||this.events.whaleAge>=0||this.events.bow>0)&&this.events.force(),this.effects.clearBursts()):x||this.events.tick(t,e,s.kind,i,v);const w=this.events.preview;w&&(e=w.sun,s=Re(s,Ke[w.name].sky)),this.weatherKind=s.kind;const M=this.palette.u;this.terrain.prepare(p,f),this.livery.update(this.collection,x),this.configureReflection(o.reflection,this.lastAspect);const S=M.uPassage.value;this.bed.position.y=-148*k(0,.22,S.x);const A=1-Math.max(k(0,.86,S.z),k(0,.96,M.uHarbor.value.x)),z=p.inPort;this.branch.update(this.route.travel,p,b,o.detail,x?.nightStart);const T=35-10*Math.max(s.wet,s.snow);M.uMistRange.value+=(T-M.uMistRange.value)*(this.firstFrame?1:1-Math.exp(-2*t)),this.clouds.group.visible=M.uOil.value.x<.998&&M.uHarbor.value.x<.998,this.encounters.root.visible&&(p.active||x)&&this.encounters.reset(),this.encounters.root.visible=!p.active&&!x;const P=this.route.motion;M.uSpeed.value=P.speed,this.wake.visible=P.speed>.015&&S.x<.037,this.wake.scale.y=Math.max(.001,P.speed),this.wake.position.y=-.146*(1-P.speed),M.uTime.value=rt(this.seconds,86400),M.uTravel.value=rt(this.route.travel,Ro),this.route.glassLamps(M.uLampZ.value),oc(M,this.firstFrame?-1:t,e,s,this.events.ember,this.events.bow,h),this.field.update(this.firstFrame?-1:t,s,n),this.clouds.update(this.seconds,this.firstFrame?-1:t,s),this.firstFrame=!1,g?this.traffic.selected&&this.crossing.reset():this.traffic.advance(t,e.phase==="night",this.route.travel,this.halts,this.route.harbor,p.age,!this.branch.reserved&&!x),this.ocean.resetContacts(),this.crossing.update(t,this.route.travel,Zt,this.route.nextCity,this.ocean,o),this.ocean.updateWinter(t,s.kind,this.route.travel),this.terrain.update(p,this.route.travel,s.kind,o,this.ocean,this.effects,t,this.route.harbor,this.traffic.target);for(const C of[-1,1])this.ocean.light(C*1.035,-.394,1.351);this.passengers.startFrame(this.seconds,P,this.crowd),this.crossing.people.startFrame(this.seconds,this.traffic.motion,this.crowd);const _=[];this.updateSites(_),z&&(this.platformProximity=Math.max(0,...this.route.harbor.docks.map(C=>1-k(8,37,Math.abs(this.route.travel-C.anchor)))));const E=P.phase==="cruising"&&!this.sites.some(C=>C.slot.kind==="station"&&Math.abs(this.route.travel-C.slot.anchor)<C.slot.radius+28);if(!p.active&&!x){const C=this.events.whaleAge<0&&!this.sites.some(I=>Math.abs(this.route.travel-I.slot.anchor)<I.slot.radius+41);this.encounters.update(t,s.kind,this.route.travel,E&&!w&&p.remaining>16,this.clouds,this.ocean,this.effects,o,{phase:e.phase,utc:l,middle:C,remaining:p.remaining,unlocked:this.collection.unlocked,starry:this.collection.selected==="starry"})}this.rail(_),this.train.update(this.route.travel+Zt,this.route.nextCity,t,P.speed,P.acceleration,P.doors,P.bridge),this.trainEffects.update(t,M,this.train,P,this.ocean,this.collection.selected==="starry",o.particles),this.studio?.update(this.train.shells[0],this.ocean,o.detail),this.updateWhale(),p.active&&!z?this.storm.reset():this.storm.update(t,s.kind,this.route.travel,this.effects),p.active==="rift"&&this.effects.clearSplashes(),this.far.update(this.seconds,Math.max(M.uRain.value,M.uSnow.value),A,x?.inPainting?p.edge:M.uStarTime.value),this.effects.update(t,this.route.travel,w?Math.max(1,o.particles):o.particles,_,this.events.fireworks,this.train.shells)}draw(t,e,s=!1){this.studio?.orient(e),this.train.setView(e,s),this.terrain.setView(e,this.livery.classic?this.train.shells:void 0);const i=1-k(6.5,18,e.position.x);this.far.turn(i),this.clouds.turn(i),this.passengers.draw(e,this.train.shells,this.route.motion,this.detail,this.crossing.riders,this.route.passage.inPort?o=>this.terrain.visitors(o):void 0);for(const o of this.sites){if(o.waiting)continue;o.station?.city&&(o.setView??(o.setView=Mn(o.station.group)),o.setView(e.position.x<-3.4),o.otherView?.(e.position.x>G+3.4));const n=Math.hypot(e.position.x+27,e.position.z-o.root.position.z);o.selectDetail??(o.selectDetail=Jt(o.root)),o.selectDetail(Math.max(0,this.detail-+(n>89)-+(n>133)));const r=o.facade;if(!r)continue;const l=r.instanceMatrix.count,h=r.userData.coreCount,c=this.detail===0?50:this.detail===1?76:103;r.count=this.detail===3?l:l-Math.round((l-h)*k(c,c+32,n))}this.sunRays.draw(t,e,this.clouds.group,this.detail),this.shadow.draw(t,this.scene),this.windows.draw(t,this.scene,e),this.terrain.reflect(()=>this.ocean.reflect(t,this.scene,e)),this.ghostPass.draw(t,e,()=>this.ink.draw(t,this.scene,e,this.terrain.nextMaterial())),this.storm.draw(t,e)}dispose(){this.stopWorker(),this.sunRays.dispose(),this.shadow.dispose(),this.windows.dispose(),this.clouds.dispose(),this.companion.dispose(),this.studio?.dispose(),this.livery.dispose(),this.branch.dispose(),this.terrain.dispose(),this.encounters.dispose(),this.trainEffects.dispose(),this.whale.dispose(),this.passengers.rig.dispose(),this.crossing.dispose(),this.ghostPass.dispose(),this.ink.dispose(),this.ocean.dispose(),this.storm.dispose(),this.effects.dispose(),this.sky.material.dispose(),Xt(this.scene),this.palette.dispose()}}const g1=""+new URL("01-high-sQiNuqDG.glb",import.meta.url).href,x1=""+new URL("01-low-xwQhyipY.glb",import.meta.url).href,y1=""+new URL("01-medium-C164MDDx.glb",import.meta.url).href,w1=""+new URL("02-high-CZNlpzVE.glb",import.meta.url).href,b1=""+new URL("02-low-CeQEl3h5.glb",import.meta.url).href,M1=""+new URL("02-medium-CvAVmizk.glb",import.meta.url).href,S1=""+new URL("03-high-DakRADoM.glb",import.meta.url).href,k1=""+new URL("03-low-DX1QZHAD.glb",import.meta.url).href,z1=""+new URL("03-medium-DGobusTy.glb",import.meta.url).href,A1=""+new URL("04-high-K6baT1u8.glb",import.meta.url).href,T1=""+new URL("04-low-B67c-yq5.glb",import.meta.url).href,P1=""+new URL("04-medium-OH21lZ64.glb",import.meta.url).href,_1=""+new URL("05-high-DtGxs_aL.glb",import.meta.url).href,C1=""+new URL("05-low-_GxGODS4.glb",import.meta.url).href,L1=""+new URL("05-medium-B1r-MDVQ.glb",import.meta.url).href,R1=""+new URL("06-high-gEWcxY6C.glb",import.meta.url).href,I1=""+new URL("06-low-BnRLqnqa.glb",import.meta.url).href,E1=""+new URL("06-medium-C4FQ6lya.glb",import.meta.url).href,D1=""+new URL("07-high-BgXYCCkX.glb",import.meta.url).href,N1=""+new URL("07-low-DFO3KA5d.glb",import.meta.url).href,F1=""+new URL("07-medium-DZastAPR.glb",import.meta.url).href,O1=""+new URL("08-high-DJJasAnt.glb",import.meta.url).href,B1=""+new URL("08-low-CR8oDCm7.glb",import.meta.url).href,U1=""+new URL("08-medium-DbwUYc5G.glb",import.meta.url).href,W1=""+new URL("09-high-BGofCKJg.glb",import.meta.url).href,q1=""+new URL("09-low-DKqwIvuz.glb",import.meta.url).href,j1=""+new URL("09-medium-m5C4uKMy.glb",import.meta.url).href,V1=""+new URL("10-high-mPhUyBcA.glb",import.meta.url).href,H1=""+new URL("10-low-DZaJM_uj.glb",import.meta.url).href,G1=""+new URL("10-medium-CnQjQWaE.glb",import.meta.url).href,$1=""+new URL("11-high-DM6hUqqT.glb",import.meta.url).href,X1=""+new URL("11-low-BkTe8ji2.glb",import.meta.url).href,Z1=""+new URL("11-medium-DMPl8hgC.glb",import.meta.url).href,Y1=""+new URL("12-high-Cn1P2-WF.glb",import.meta.url).href,K1=""+new URL("12-low-C2HF77jj.glb",import.meta.url).href,J1=""+new URL("12-medium-Zc6YXgyY.glb",import.meta.url).href,Q1=""+new URL("13-high-D_4Tf-Iu.glb",import.meta.url).href,td=""+new URL("13-low-kdAVqf_u.glb",import.meta.url).href,ed=""+new URL("13-medium-Zr43qG6Q.glb",import.meta.url).href,sd=""+new URL("14-high-Dc7gB1R5.glb",import.meta.url).href,id=""+new URL("14-low-xFC2am3F.glb",import.meta.url).href,od=""+new URL("14-medium-DBfMH-CE.glb",import.meta.url).href,nd=""+new URL("15-high-EFmHDNwD.glb",import.meta.url).href,ad=""+new URL("15-low-C-DK_c4B.glb",import.meta.url).href,rd=""+new URL("15-medium-DCNBg2yD.glb",import.meta.url).href,ld=""+new URL("16-high-BeUszg5q.glb",import.meta.url).href,cd=""+new URL("16-low-BV0vOIqL.glb",import.meta.url).href,hd=""+new URL("16-medium-CT9VwxUf.glb",import.meta.url).href,ud=""+new URL("17-high-D34nKJsM.glb",import.meta.url).href,dd=""+new URL("17-low-BwYe1GPu.glb",import.meta.url).href,fd=""+new URL("17-medium-Djv315Oh.glb",import.meta.url).href,pd=""+new URL("18-high-B8G18Hne.glb",import.meta.url).href,md=""+new URL("18-low-BoKWDf4k.glb",import.meta.url).href,vd=""+new URL("18-medium-Dd1qLgVW.glb",import.meta.url).href;function Xn(a,t){if(t===Wr)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(t===Qi||t===da){let e=a.getIndex();if(e===null){const n=[],r=a.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)n.push(l);a.setIndex(n),e=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}const s=e.count-2,i=[];if(t===Qi)for(let n=1;n<=s;n++)i.push(e.getX(0)),i.push(e.getX(n)),i.push(e.getX(n+1));else for(let n=0;n<s;n++)n%2===0?(i.push(e.getX(n)),i.push(e.getX(n+1)),i.push(e.getX(n+2))):(i.push(e.getX(n+2)),i.push(e.getX(n+1)),i.push(e.getX(n)));i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=a.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),a}class gd extends qr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Md(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new Rd(e)}),this.register(function(e){return new Id(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new zd(e)}),this.register(function(e){return new Ad(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new Pd(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new kd(e)}),this.register(function(e){return new Ld(e)}),this.register(function(e){return new Cd(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new Dd(e)}),this.register(function(e){return new Nd(e)})}load(t,e,s,i){const o=this;let n;if(this.resourcePath!=="")n=this.resourcePath;else if(this.path!==""){const h=Is.extractUrlBase(t);n=Is.resolveURL(h,this.path)}else n=Is.extractUrlBase(t);this.manager.itemStart(t);const r=function(h){i?i(h):console.error(h),o.manager.itemError(t),o.manager.itemEnd(t)},l=new fa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(h){try{o.parse(h,n,function(c){e(c),o.manager.itemEnd(t)},r)}catch(c){r(c)}},s,r)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,s,i){let o;const n={},r={},l=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Mr){try{n[tt.KHR_BINARY_GLTF]=new Fd(t)}catch(u){i&&i(u);return}o=JSON.parse(n[tt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Yd(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const u=this.pluginCallbacks[c](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[u.name]=u,n[u.name]=!0}if(o.extensionsUsed)for(let c=0;c<o.extensionsUsed.length;++c){const u=o.extensionsUsed[c],d=o.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:n[u]=new wd;break;case tt.KHR_DRACO_MESH_COMPRESSION:n[u]=new Od(o,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:n[u]=new Bd;break;case tt.KHR_MESH_QUANTIZATION:n[u]=new Ud;break;default:d.indexOf(u)>=0&&r[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(n),h.setPlugins(r),h.parse(s,i)}parseAsync(t,e){const s=this;return new Promise(function(i,o){s.parse(t,e,i,o)})}}function xd(){let a={};return{get:function(t){return a[t]},add:function(t,e){a[t]=e},remove:function(t){delete a[t]},removeAll:function(){a={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yd{constructor(t){this.parser=t,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let s=0,i=e.length;s<i;s++){const o=e[s];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const e=this.parser,s="light:"+t;let i=e.cache.get(s);if(i)return i;const o=e.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let h;const c=new re(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],ke);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new Hr(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Vr(c),h.distance=u;break;case"spot":h=new jr(c),h.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),de(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(h),e.cache.add(s,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,s=this.parser,o=s.json.nodes[t],r=(o.extensions&&o.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return s._getNodeRef(e.cache,r,l)})}}class wd{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(t,e,s){const i=[];t.color=new re(1,1,1),t.opacity=1;const o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const n=o.baseColorFactor;t.color.setRGB(n[0],n[1],n[2],ke),t.opacity=n[3]}o.baseColorTexture!==void 0&&i.push(s.assignTexture(t,"map",o.baseColorTexture,Ns))}return Promise.all(i)}}class bd{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}}class Md{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&o.push(s.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&o.push(s.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(o.push(s.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ot(r,r)}return Promise.all(o)}}class Sd{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class kd{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&o.push(s.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&o.push(s.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(o)}}class zd{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[];e.sheenColor=new re(0,0,0),e.sheenRoughness=0,e.sheen=1;const n=i.extensions[this.name];if(n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],ke)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&o.push(s.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ns)),n.sheenRoughnessTexture!==void 0&&o.push(s.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(o)}}class Ad{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&o.push(s.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(o)}}class Td{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&o.push(s.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new re().setRGB(r[0],r[1],r[2],ke),Promise.all(o)}}class Pd{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class _d{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&o.push(s.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new re().setRGB(r[0],r[1],r[2],ke),n.specularColorTexture!==void 0&&o.push(s.assignTexture(e,"specularColorMap",n.specularColorTexture,Ns)),Promise.all(o)}}class Cd{constructor(t){this.parser=t,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&o.push(s.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(o)}}class Ld{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:xe}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&o.push(s.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(o)}}class Rd{constructor(t){this.parser=t,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,s=e.json,i=s.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],n=e.options.ktx2Loader;if(!n){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,n)}}class Id{constructor(t){this.parser=t,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,s=this.parser,i=s.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const n=o.extensions[e],r=i.images[n.source];let l=s.textureLoader;if(r.uri){const h=s.options.manager.getHandler(r.uri);h!==null&&(l=h)}return s.loadTextureImage(t,n.source,l)}}class Ed{constructor(t){this.parser=t,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,s=this.parser,i=s.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const n=o.extensions[e],r=i.images[n.source];let l=s.textureLoader;if(r.uri){const h=s.options.manager.getHandler(r.uri);h!==null&&(l=h)}return s.loadTextureImage(t,n.source,l)}}class Dd{constructor(t){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,s=e.bufferViews[t];if(s.extensions&&s.extensions[this.name]){const i=s.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),n=this.parser.options.meshoptDecoder;if(!n||!n.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(r){const l=i.byteOffset||0,h=i.byteLength||0,c=i.count,u=i.byteStride,d=new Uint8Array(r,l,h);return n.decodeGltfBufferAsync?n.decodeGltfBufferAsync(c,u,d,i.mode,i.filter).then(function(f){return f.buffer}):n.ready.then(function(){const f=new ArrayBuffer(c*u);return n.decodeGltfBuffer(new Uint8Array(f),c,u,d,i.mode,i.filter),f})})}else return null}}class Nd{constructor(t){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,s=e.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const i=e.meshes[s.mesh];for(const h of i.primitives)if(h.mode!==Gt.TRIANGLES&&h.mode!==Gt.TRIANGLE_STRIP&&h.mode!==Gt.TRIANGLE_FAN&&h.mode!==void 0)return null;const n=s.extensions[this.name].attributes,r=[],l={};for(const h in n)r.push(this.parser.getDependency("accessor",n[h]).then(c=>(l[h]=c,l[h])));return r.length<1?null:(r.push(this.parser.createNodeMesh(t)),Promise.all(r).then(h=>{const c=h.pop(),u=c.isGroup?c.children:[c],d=h[0].count,f=[];for(const m of u){const p=new Q,v=new R,g=new Ct,x=new R(1,1,1),b=new it(m.geometry,m.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),b.setMatrixAt(w,p.compose(v,g,x));for(const w in l)if(w==="_COLOR_0"){const M=l[w];b.instanceColor=new ze(M.array,M.itemSize,M.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&m.geometry.setAttribute(w,l[w]);ve.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}}const Mr="glTF",_s=12,Zn={JSON:1313821514,BIN:5130562};class Fd{constructor(t){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,_s),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Mr)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-_s,o=new DataView(t,_s);let n=0;for(;n<i;){const r=o.getUint32(n,!0);n+=4;const l=o.getUint32(n,!0);if(n+=4,l===Zn.JSON){const h=new Uint8Array(t,_s+n,r);this.content=s.decode(h)}else if(l===Zn.BIN){const h=_s+n;this.body=t.slice(h,h+r)}n+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Od{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const s=this.json,i=this.dracoLoader,o=t.extensions[this.name].bufferView,n=t.extensions[this.name].attributes,r={},l={},h={};for(const c in n){const u=Mo[c]||c.toLowerCase();r[u]=n[c]}for(const c in t.attributes){const u=Mo[c]||c.toLowerCase();if(n[c]!==void 0){const d=s.accessors[t.attributes[c]],f=ms[d.componentType];h[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",o).then(function(c){return new Promise(function(u,d){i.decodeDracoFile(c,function(f){for(const m in f.attributes){const p=f.attributes[m],v=l[m];v!==void 0&&(p.normalized=v)}u(f)},r,h,ke,d)})})}}class Bd{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Ud{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class Sr extends hl{constructor(t,e,s,i){super(t,e,s,i)}copySampleValue_(t){const e=this.resultBuffer,s=this.sampleValues,i=this.valueSize,o=t*i*3+i;for(let n=0;n!==i;n++)e[n]=s[o+n];return e}interpolate_(t,e,s,i){const o=this.resultBuffer,n=this.sampleValues,r=this.valueSize,l=r*2,h=r*3,c=i-e,u=(s-e)/c,d=u*u,f=d*u,m=t*h,p=m-h,v=-2*f+3*d,g=f-d,x=1-v,b=g-d+u;for(let w=0;w!==r;w++){const M=n[p+w+r],S=n[p+w+l]*c,A=n[m+w+r],z=n[m+w]*c;o[w]=x*M+b*S+v*A+g*z}return o}}const Wd=new Ct;class qd extends Sr{interpolate_(t,e,s,i){const o=super.interpolate_(t,e,s,i);return Wd.fromArray(o).normalize().toArray(o),o}}const Gt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yn={9728:ma,9729:me,9984:Kr,9985:Yr,9986:Zr,9987:pa},Kn={33071:Qr,33648:Jr,10497:di},Zi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_e={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jd={CUBICSPLINE:void 0,LINEAR:ga,STEP:ll},Yi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vd(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new va({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:we})),a.DefaultMaterial}function Ue(a,t,e){for(const s in e.extensions)a[s]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[s]=e.extensions[s])}function de(a,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(a.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Hd(a,t,e){let s=!1,i=!1,o=!1;for(let h=0,c=t.length;h<c;h++){const u=t[h];if(u.POSITION!==void 0&&(s=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),s&&i&&o)break}if(!s&&!i&&!o)return Promise.resolve(a);const n=[],r=[],l=[];for(let h=0,c=t.length;h<c;h++){const u=t[h];if(s){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):a.attributes.position;n.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):a.attributes.normal;r.push(d)}if(o){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):a.attributes.color;l.push(d)}}return Promise.all([Promise.all(n),Promise.all(r),Promise.all(l)]).then(function(h){const c=h[0],u=h[1],d=h[2];return s&&(a.morphAttributes.position=c),i&&(a.morphAttributes.normal=u),o&&(a.morphAttributes.color=d),a.morphTargetsRelative=!0,a})}function Gd(a,t){if(a.updateMorphTargets(),t.weights!==void 0)for(let e=0,s=t.weights.length;e<s;e++)a.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(a.morphTargetInfluences.length===e.length){a.morphTargetDictionary={};for(let s=0,i=e.length;s<i;s++)a.morphTargetDictionary[e[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $d(a){let t;const e=a.extensions&&a.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ki(e.attributes):t=a.indices+":"+Ki(a.attributes)+":"+a.mode,a.targets!==void 0)for(let s=0,i=a.targets.length;s<i;s++)t+=":"+Ki(a.targets[s]);return t}function Ki(a){let t="";const e=Object.keys(a).sort();for(let s=0,i=e.length;s<i;s++)t+=e[s]+":"+a[e[s]]+";";return t}function So(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xd(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Zd=new Q;class Yd{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new xd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,i=-1,o=!1,n=-1;if(typeof navigator<"u"){const r=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(r)===!0;const l=r.match(/Version\/(\d+)/);i=s&&l?parseInt(l[1],10):-1,o=r.indexOf("Firefox")>-1,n=o?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||o&&n<98?this.textureLoader=new Gr(this.options.manager):this.textureLoader=new $r(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const s=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(n){return n._markDefs&&n._markDefs()}),Promise.all(this._invokeAll(function(n){return n.beforeRoot&&n.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(n){const r={scene:n[0][i.scene||0],scenes:n[0],animations:n[1],cameras:n[2],asset:i.asset,parser:s,userData:{}};return Ue(o,r,i),de(r,i),Promise.all(s._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(const l of r.scenes)l.updateMatrixWorld();t(r)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],s=this.json.meshes||[];for(let i=0,o=e.length;i<o;i++){const n=e[i].joints;for(let r=0,l=n.length;r<l;r++)t[n[r]].isBone=!0}for(let i=0,o=t.length;i<o;i++){const n=t[i];n.mesh!==void 0&&(this._addNodeRef(this.meshCache,n.mesh),n.skin!==void 0&&(s[n.mesh].isSkinnedMesh=!0)),n.camera!==void 0&&this._addNodeRef(this.cameraCache,n.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,s){if(t.refs[e]<=1)return s;const i=s.clone(),o=(n,r)=>{const l=this.associations.get(n);l!=null&&this.associations.set(r,l);for(const[h,c]of n.children.entries())o(c,r.children[h])};return o(s,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let s=0;s<e.length;s++){const i=t(e[s]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const s=[];for(let i=0;i<e.length;i++){const o=t(e[i]);o&&s.push(o)}return s}getDependency(t,e){const s=t+":"+e;let i=this.cache.get(s);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(s,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const s=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(o,n){return s.getDependency(t,n)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],s=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,n){s.load(Is.resolveURL(e.uri,i.path),o,void 0,function(){n(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(s){const i=e.byteLength||0,o=e.byteOffset||0;return s.slice(o,o+i)})}loadAccessor(t){const e=this,s=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const n=Zi[i.type],r=ms[i.componentType],l=i.normalized===!0,h=new r(i.count*n);return Promise.resolve(new nt(h,n,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(n){const r=n[0],l=Zi[i.type],h=ms[i.componentType],c=h.BYTES_PER_ELEMENT,u=c*l,d=i.byteOffset||0,f=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let p,v;if(f&&f!==u){const g=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let b=e.cache.get(x);b||(p=new h(r,g*f,i.count*f/c),b=new Xr(p,f/c),e.cache.add(x,b)),v=new cl(b,l,d%f/c,m)}else r===null?p=new h(i.count*l):p=new h(r,d,i.count*l),v=new nt(p,l,m);if(i.sparse!==void 0){const g=Zi.SCALAR,x=ms[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,M=new x(n[1],b,i.sparse.count*g),S=new h(n[2],w,i.sparse.count*l);r!==null&&(v=new nt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let A=0,z=M.length;A<z;A++){const T=M[A];if(v.setX(T,S[A*l]),l>=2&&v.setY(T,S[A*l+1]),l>=3&&v.setZ(T,S[A*l+2]),l>=4&&v.setW(T,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=m}return v})}loadTexture(t){const e=this.json,s=this.options,o=e.textures[t].source,n=e.images[o];let r=this.textureLoader;if(n.uri){const l=s.manager.getHandler(n.uri);l!==null&&(r=l)}return this.loadTextureImage(t,o,r)}loadTextureImage(t,e,s){const i=this,o=this.json,n=o.textures[t],r=o.images[e],l=(r.uri||r.bufferView)+":"+n.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(e,s).then(function(c){c.flipY=!1,c.name=n.name||r.name||"",c.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(c.name=r.uri);const d=(o.samplers||{})[n.sampler]||{};return c.magFilter=Yn[d.magFilter]||me,c.minFilter=Yn[d.minFilter]||pa,c.wrapS=Kn[d.wrapS]||di,c.wrapT=Kn[d.wrapT]||di,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==ma&&c.minFilter!==me,i.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(t,e){const s=this,i=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const n=i.images[t],r=self.URL||self.webkitURL;let l=n.uri||"",h=!1;if(n.bufferView!==void 0)l=s.getDependency("bufferView",n.bufferView).then(function(u){h=!0;const d=new Blob([u],{type:n.mimeType});return l=r.createObjectURL(d),l});else if(n.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const c=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(p){const v=new Ko(p);v.needsUpdate=!0,d(v)}),e.load(Is.resolveURL(u,o.path),m,void 0,f)})}).then(function(u){return h===!0&&r.revokeObjectURL(l),de(u,n),u.userData.mimeType=n.mimeType||Xd(n.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=c,c}assignTexture(t,e,s,i){const o=this;return this.getDependency("texture",s.index).then(function(n){if(!n)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(n=n.clone(),n.channel=s.texCoord),o.extensions[tt.KHR_TEXTURE_TRANSFORM]){const r=s.extensions!==void 0?s.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const l=o.associations.get(n);n=o.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(n,r),o.associations.set(n,l)}}return i!==void 0&&(n.colorSpace=i),t[e]=n,n})}assignFinalMaterial(t){const e=t.geometry;let s=t.material;const i=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,n=e.attributes.normal===void 0;if(t.isPoints){const r="PointsMaterial:"+s.uuid;let l=this.cache.get(r);l||(l=new tl,Rs.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,l.sizeAttenuation=!1,this.cache.add(r,l)),s=l}else if(t.isLine){const r="LineBasicMaterial:"+s.uuid;let l=this.cache.get(r);l||(l=new el,Rs.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,this.cache.add(r,l)),s=l}if(i||o||n){let r="ClonedMaterial:"+s.uuid+":";i&&(r+="derivative-tangents:"),o&&(r+="vertex-colors:"),n&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=s.clone(),o&&(l.vertexColors=!0),n&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(s))),s=l}t.material=s}getMaterialType(){return va}loadMaterial(t){const e=this,s=this.json,i=this.extensions,o=s.materials[t];let n;const r={},l=o.extensions||{},h=[];if(l[tt.KHR_MATERIALS_UNLIT]){const u=i[tt.KHR_MATERIALS_UNLIT];n=u.getMaterialType(),h.push(u.extendParams(r,o,e))}else{const u=o.pbrMetallicRoughness||{};if(r.color=new re(1,1,1),r.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;r.color.setRGB(d[0],d[1],d[2],ke),r.opacity=d[3]}u.baseColorTexture!==void 0&&h.push(e.assignTexture(r,"map",u.baseColorTexture,Ns)),r.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,r.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(r,"metalnessMap",u.metallicRoughnessTexture)),h.push(e.assignTexture(r,"roughnessMap",u.metallicRoughnessTexture))),n=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,r)})))}o.doubleSided===!0&&(r.side=It);const c=o.alphaMode||Yi.OPAQUE;if(c===Yi.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,c===Yi.MASK&&(r.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&n!==Ut&&(h.push(e.assignTexture(r,"normalMap",o.normalTexture)),r.normalScale=new ot(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;r.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&n!==Ut&&(h.push(e.assignTexture(r,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&n!==Ut){const u=o.emissiveFactor;r.emissive=new re().setRGB(u[0],u[1],u[2],ke)}return o.emissiveTexture!==void 0&&n!==Ut&&h.push(e.assignTexture(r,"emissiveMap",o.emissiveTexture,Ns)),Promise.all(h).then(function(){const u=new n(r);return o.name&&(u.name=o.name),de(u,o),e.associations.set(u,{materials:t}),o.extensions&&Ue(i,u,o),u})}createUniqueName(t){const e=sl.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,s=this.extensions,i=this.primitiveCache;function o(r){return s[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,e).then(function(l){return Jn(l,r,e)})}const n=[];for(let r=0,l=t.length;r<l;r++){const h=t[r],c=$d(h),u=i[c];if(u)n.push(u.promise);else{let d;h.extensions&&h.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=o(h):d=Jn(new Qt,h,e),i[c]={primitive:h,promise:d},n.push(d)}}return Promise.all(n)}loadMesh(t){const e=this,s=this.json,i=this.extensions,o=s.meshes[t],n=o.primitives,r=[];for(let l=0,h=n.length;l<h;l++){const c=n[l].material===void 0?Vd(this.cache):this.getDependency("material",n[l].material);r.push(c)}return r.push(e.loadGeometries(n)),Promise.all(r).then(function(l){const h=l.slice(0,l.length-1),c=l[l.length-1],u=[];for(let f=0,m=c.length;f<m;f++){const p=c[f],v=n[f];let g;const x=h[f];if(v.mode===Gt.TRIANGLES||v.mode===Gt.TRIANGLE_STRIP||v.mode===Gt.TRIANGLE_FAN||v.mode===void 0)g=o.isSkinnedMesh===!0?new Co(p,x):new $(p,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),v.mode===Gt.TRIANGLE_STRIP?g.geometry=Xn(g.geometry,da):v.mode===Gt.TRIANGLE_FAN&&(g.geometry=Xn(g.geometry,Qi));else if(v.mode===Gt.LINES)g=new il(p,x);else if(v.mode===Gt.LINE_STRIP)g=new ol(p,x);else if(v.mode===Gt.LINE_LOOP)g=new nl(p,x);else if(v.mode===Gt.POINTS)g=new al(p,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&Gd(g,o),g.name=e.createUniqueName(o.name||"mesh_"+t),de(g,o),v.extensions&&Ue(i,g,v),e.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return o.extensions&&Ue(i,u[0],o),u[0];const d=new W;o.extensions&&Ue(i,d,o),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e;const s=this.json.cameras[t],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?e=new Hs(Mt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(e=new ko(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(e.name=this.createUniqueName(s.name)),de(e,s),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],s=[];for(let i=0,o=e.joints.length;i<o;i++)s.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",e.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){const o=i.pop(),n=i,r=[],l=[];for(let h=0,c=n.length;h<c;h++){const u=n[h];if(u){r.push(u);const d=new Q;o!==null&&d.fromArray(o.array,h*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new _o(r,l)})}loadAnimation(t){const e=this.json,s=this,i=e.animations[t],o=i.name?i.name:"animation_"+t,n=[],r=[],l=[],h=[],c=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],p=f.target,v=p.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;p.node!==void 0&&(n.push(this.getDependency("node",v)),r.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),h.push(m),c.push(p))}return Promise.all([Promise.all(n),Promise.all(r),Promise.all(l),Promise.all(h),Promise.all(c)]).then(function(u){const d=u[0],f=u[1],m=u[2],p=u[3],v=u[4],g=[];for(let b=0,w=d.length;b<w;b++){const M=d[b],S=f[b],A=m[b],z=p[b],T=v[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const P=s._createAnimationTracks(M,S,A,z,T);if(P)for(let _=0;_<P.length;_++)g.push(P[_])}const x=new rl(o,void 0,g);return de(x,i),x})}createNodeMesh(t){const e=this.json,s=this,i=e.nodes[t];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(o){const n=s._getNodeRef(s.meshCache,i.mesh,o);return i.weights!==void 0&&n.traverse(function(r){if(r.isMesh)for(let l=0,h=i.weights.length;l<h;l++)r.morphTargetInfluences[l]=i.weights[l]}),n})}loadNode(t){const e=this.json,s=this,i=e.nodes[t],o=s._loadNodeShallow(t),n=[],r=i.children||[];for(let h=0,c=r.length;h<c;h++)n.push(s.getDependency("node",r[h]));const l=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([o,Promise.all(n),l]).then(function(h){const c=h[0],u=h[1],d=h[2];d!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Zd)});for(let f=0,m=u.length;f<m;f++)c.add(u[f]);return c})}_loadNodeShallow(t){const e=this.json,s=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=e.nodes[t],n=o.name?i.createUniqueName(o.name):"",r=[],l=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return l&&r.push(l),o.camera!==void 0&&r.push(i.getDependency("camera",o.camera).then(function(h){return i._getNodeRef(i.cameraCache,o.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){r.push(h)}),this.nodeCache[t]=Promise.all(r).then(function(h){let c;if(o.isBone===!0?c=new Po:h.length>1?c=new W:h.length===1?c=h[0]:c=new ve,c!==h[0])for(let u=0,d=h.length;u<d;u++)c.add(h[u]);if(o.name&&(c.userData.name=o.name,c.name=n),de(c,o),o.extensions&&Ue(s,c,o),o.matrix!==void 0){const u=new Q;u.fromArray(o.matrix),c.applyMatrix4(u)}else o.translation!==void 0&&c.position.fromArray(o.translation),o.rotation!==void 0&&c.quaternion.fromArray(o.rotation),o.scale!==void 0&&c.scale.fromArray(o.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(o.mesh!==void 0&&i.meshCache.refs[o.mesh]>1){const u=i.associations.get(c);i.associations.set(c,{...u})}return i.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){const e=this.extensions,s=this.json.scenes[t],i=this,o=new W;s.name&&(o.name=i.createUniqueName(s.name)),de(o,s),s.extensions&&Ue(e,o,s);const n=s.nodes||[],r=[];for(let l=0,h=n.length;l<h;l++)r.push(i.getDependency("node",n[l]));return Promise.all(r).then(function(l){for(let c=0,u=l.length;c<u;c++)o.add(l[c]);const h=c=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Rs||d instanceof Ko)&&u.set(d,f);return c.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=h(o),o})}_createAnimationTracks(t,e,s,i,o){const n=[],r=t.name?t.name:t.uuid,l=[];_e[o.path]===_e.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(r);let h;switch(_e[o.path]){case _e.weights:h=Qo;break;case _e.rotation:h=tn;break;case _e.translation:case _e.scale:h=Jo;break;default:switch(s.itemSize){case 1:h=Qo;break;case 2:case 3:default:h=Jo;break}break}const c=i.interpolation!==void 0?jd[i.interpolation]:ga,u=this._getArrayFromAccessor(s);for(let d=0,f=l.length;d<f;d++){const m=new h(l[d]+"."+_e[o.path],e.array,u,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),n.push(m)}return n}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const s=So(e.constructor),i=new Float32Array(e.length);for(let o=0,n=e.length;o<n;o++)i[o]=e[o]*s;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){const i=this instanceof tn?qd:Sr;return new i(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Kd(a,t,e){const s=t.attributes,i=new vs;if(s.POSITION!==void 0){const r=e.json.accessors[s.POSITION],l=r.min,h=r.max;if(l!==void 0&&h!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(h[0],h[1],h[2])),r.normalized){const c=So(ms[r.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const r=new R,l=new R;for(let h=0,c=o.length;h<c;h++){const u=o[h];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const p=So(ms[d.componentType]);l.multiplyScalar(p)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}a.boundingBox=i;const n=new Gs;i.getCenter(n.center),n.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=n}function Jn(a,t,e){const s=t.attributes,i=[];function o(n,r){return e.getDependency("accessor",n).then(function(l){a.setAttribute(r,l)})}for(const n in s){const r=Mo[n]||n.toLowerCase();r in a.attributes||i.push(o(s[n],r))}if(t.indices!==void 0&&!a.index){const n=e.getDependency("accessor",t.indices).then(function(r){a.setIndex(r)});i.push(n)}return en.workingColorSpace!==ke&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${en.workingColorSpace}" not supported.`),de(a,t),Kd(a,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Hd(a,t.targets,e):a})}const Jd=Object.assign({"../assets/clouds/01-high.glb":g1,"../assets/clouds/01-low.glb":x1,"../assets/clouds/01-medium.glb":y1,"../assets/clouds/02-high.glb":w1,"../assets/clouds/02-low.glb":b1,"../assets/clouds/02-medium.glb":M1,"../assets/clouds/03-high.glb":S1,"../assets/clouds/03-low.glb":k1,"../assets/clouds/03-medium.glb":z1,"../assets/clouds/04-high.glb":A1,"../assets/clouds/04-low.glb":T1,"../assets/clouds/04-medium.glb":P1,"../assets/clouds/05-high.glb":_1,"../assets/clouds/05-low.glb":C1,"../assets/clouds/05-medium.glb":L1,"../assets/clouds/06-high.glb":R1,"../assets/clouds/06-low.glb":I1,"../assets/clouds/06-medium.glb":E1,"../assets/clouds/07-high.glb":D1,"../assets/clouds/07-low.glb":N1,"../assets/clouds/07-medium.glb":F1,"../assets/clouds/08-high.glb":O1,"../assets/clouds/08-low.glb":B1,"../assets/clouds/08-medium.glb":U1,"../assets/clouds/09-high.glb":W1,"../assets/clouds/09-low.glb":q1,"../assets/clouds/09-medium.glb":j1,"../assets/clouds/10-high.glb":V1,"../assets/clouds/10-low.glb":H1,"../assets/clouds/10-medium.glb":G1,"../assets/clouds/11-high.glb":$1,"../assets/clouds/11-low.glb":X1,"../assets/clouds/11-medium.glb":Z1,"../assets/clouds/12-high.glb":Y1,"../assets/clouds/12-low.glb":K1,"../assets/clouds/12-medium.glb":J1,"../assets/clouds/13-high.glb":Q1,"../assets/clouds/13-low.glb":td,"../assets/clouds/13-medium.glb":ed,"../assets/clouds/14-high.glb":sd,"../assets/clouds/14-low.glb":id,"../assets/clouds/14-medium.glb":od,"../assets/clouds/15-high.glb":nd,"../assets/clouds/15-low.glb":ad,"../assets/clouds/15-medium.glb":rd,"../assets/clouds/16-high.glb":ld,"../assets/clouds/16-low.glb":cd,"../assets/clouds/16-medium.glb":hd,"../assets/clouds/17-high.glb":ud,"../assets/clouds/17-low.glb":dd,"../assets/clouds/17-medium.glb":fd,"../assets/clouds/18-high.glb":pd,"../assets/clouds/18-low.glb":md,"../assets/clouds/18-medium.glb":vd}),Qd=new gd;function tf(a){const t=atob(a),e=new Uint8Array(t.length);for(let o=0;o<e.length;o++)e[o]=t.charCodeAt(o);const s=Math.sqrt(e.length),i=new ca(e,s,s,ul);return i.minFilter=i.magFilter=me,i.wrapS=i.wrapT=di,i.needsUpdate=!0,i}async function ef(a,t,e){const s=String(a).padStart(2,"0")+"-"+t+".glb",i=Jd["../assets/clouds/"+s];if(!i)throw new Error("缺少云模型 "+s);const o=await fetch(i,{signal:e});if(!o.ok)throw new Error(s+" HTTP "+o.status);const r=(await Qd.parseAsync(await o.arrayBuffer(),"")).scene.children[0];if(!(r instanceof $))throw new Error("云模型中缺少曲面 "+s);for(const d of[r.material].flat())d.dispose();const l=r.geometry,h=l.getAttribute("_paint");if(!(h instanceof nt)||!(h.array instanceof Uint8Array)||h.itemSize!==4)throw l.dispose(),new Error("云模型中缺少笔触通道 "+s);const c=a>=17?L.Cirrus:a>=15?L.Cloudlet:L.Paint;for(let d=0;d<h.array.length;d+=4)h.array[d+1]=a-1,h.array[d+3]=c;l.deleteAttribute("_paint"),l.setAttribute("tint",h);const u=r.userData.shadow;return{geometry:l,name:r.name,shadow:u?tf(u):void 0}}const kr=`var No=Object.defineProperty;var Ro=(le,Vt,Fe)=>Vt in le?No(le,Vt,{enumerable:!0,configurable:!0,writable:!0,value:Fe}):le[Vt]=Fe;var zi=(le,Vt,Fe)=>Ro(le,typeof Vt!="symbol"?Vt+"":Vt,Fe);(function(){"use strict";const bt="srgb",Si="srgb-linear",Ai="linear",Ps="srgb";class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){const s=this._listeners;if(s===void 0)return;const i=s[t];if(i!==void 0){const n=i.indexOf(e);n!==-1&&i.splice(n,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const s=e[t.type];if(s!==void 0){t.target=this;const i=s.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,t);t.target=null}}}const it=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];function ce(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(it[a&255]+it[a>>8&255]+it[a>>16&255]+it[a>>24&255]+"-"+it[t&255]+it[t>>8&255]+"-"+it[t>>16&15|64]+it[t>>24&255]+"-"+it[e&63|128]+it[e>>8&255]+"-"+it[e>>16&255]+it[e>>24&255]+it[s&255]+it[s>>8&255]+it[s>>16&255]+it[s>>24&255]).toLowerCase()}function D(a,t,e){return Math.max(t,Math.min(e,a))}function Fn(a,t){return(a%t+t)%t}function Fs(a,t,e){return(1-e)*a+e*t}function Le(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function lt(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class F{constructor(t=0,e=0){F.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,s=this.y,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6],this.y=i[1]*e+i[4]*s+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=D(this.x,t.x,e.x),this.y=D(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=D(this.x,t,e),this.y=D(this.y,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(D(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(D(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const s=Math.cos(e),i=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*s-r*i+t.x,this.y=n*i+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t=0,e=0,s=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=i}static slerpFlat(t,e,s,i,n,r,o){let l=s[i+0],h=s[i+1],c=s[i+2],u=s[i+3];const d=n[r+0],f=n[r+1],p=n[r+2],m=n[r+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==d||h!==f||c!==p){let y=1-o;const x=l*d+h*f+c*p+u*m,v=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){const z=Math.sqrt(w),M=Math.atan2(z,x*v);y=Math.sin(y*M)/z,o=Math.sin(o*M)/z}const b=o*v;if(l=l*y+d*b,h=h*y+f*b,c=c*y+p*b,u=u*y+m*b,y===1-o){const z=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=z,h*=z,c*=z,u*=z}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,i,n,r){const o=s[i],l=s[i+1],h=s[i+2],c=s[i+3],u=n[r],d=n[r+1],f=n[r+2],p=n[r+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,i){return this._x=t,this._y=e,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,i=t._y,n=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(s/2),c=o(i/2),u=o(n/2),d=l(s/2),f=l(i/2),p=l(n/2);switch(r){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,i=Math.sin(s);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],i=e[4],n=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=s+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(n-h)*f,this._z=(r-i)*f}else if(s>o&&s>u){const f=2*Math.sqrt(1+s-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(n+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-s-u);this._w=(n-h)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-s-o);this._w=(r-i)/f,this._x=(n+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(D(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const i=Math.min(1,e/s);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,i=t._y,n=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=s*c+r*o+i*h-n*l,this._y=i*c+r*l+n*o-s*h,this._z=n*c+r*h+s*l-i*o,this._w=r*c-s*o-i*l-n*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const s=this._x,i=this._y,n=this._z,r=this._w;let o=r*t._w+s*t._x+i*t._y+n*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=s,this._y=i,this._z=n,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*s+e*this._x,this._y=f*i+e*this._y,this._z=f*n+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=r*u+this._w*d,this._x=s*u+this._x*d,this._y=i*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),n=Math.sqrt(s);return this.set(i*Math.sin(t),i*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class g{constructor(t=0,e=0,s=0){g.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ci.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ci.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6]*i,this.y=n[1]*e+n[4]*s+n[7]*i,this.z=n[2]*e+n[5]*s+n[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=t.elements,r=1/(n[3]*e+n[7]*s+n[11]*i+n[15]);return this.x=(n[0]*e+n[4]*s+n[8]*i+n[12])*r,this.y=(n[1]*e+n[5]*s+n[9]*i+n[13])*r,this.z=(n[2]*e+n[6]*s+n[10]*i+n[14])*r,this}applyQuaternion(t){const e=this.x,s=this.y,i=this.z,n=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*i-o*s),c=2*(o*e-n*i),u=2*(n*s-r*e);return this.x=e+l*h+r*u-o*c,this.y=s+l*c+o*h-n*u,this.z=i+l*u+n*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[4]*s+n[8]*i,this.y=n[1]*e+n[5]*s+n[9]*i,this.z=n[2]*e+n[6]*s+n[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=D(this.x,t.x,e.x),this.y=D(this.y,t.y,e.y),this.z=D(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=D(this.x,t,e),this.y=D(this.y,t,e),this.z=D(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(D(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,i=t.y,n=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-n*o,this.y=n*r-s*l,this.z=s*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Ls.copy(this).projectOnVector(t),this.sub(Ls)}reflect(t){return this.sub(Ls.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(D(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,i=this.z-t.z;return e*e+s*s+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const i=Math.sin(e)*t;return this.x=i*Math.sin(s),this.y=Math.cos(e)*t,this.z=i*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ls=new g,Ci=new Ut;class Pt{constructor(t,e,s,i,n,r,o,l,h){Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,o,l,h)}set(t,e,s,i,n,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=n,c[5]=l,c[6]=s,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],o=s[3],l=s[6],h=s[1],c=s[4],u=s[7],d=s[2],f=s[5],p=s[8],m=i[0],y=i[3],x=i[6],v=i[1],w=i[4],b=i[7],z=i[2],M=i[5],A=i[8];return n[0]=r*m+o*v+l*z,n[3]=r*y+o*w+l*M,n[6]=r*x+o*b+l*A,n[1]=h*m+c*v+u*z,n[4]=h*y+c*w+u*M,n[7]=h*x+c*b+u*A,n[2]=d*m+f*v+p*z,n[5]=d*y+f*w+p*M,n[8]=d*x+f*b+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-s*n*c+s*o*l+i*n*h-i*r*l}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*r-o*h,d=o*l-c*n,f=h*n-r*l,p=e*u+s*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=u*m,t[1]=(i*h-c*s)*m,t[2]=(o*s-i*r)*m,t[3]=d*m,t[4]=(c*e-i*l)*m,t[5]=(i*n-o*e)*m,t[6]=f*m,t[7]=(s*l-h*e)*m,t[8]=(r*e-s*n)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,i,n,r,o){const l=Math.cos(n),h=Math.sin(n);return this.set(s*l,s*h,-s*(l*r+h*o)+r+t,-i*h,i*l,-i*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Is.makeScale(t,e)),this}rotate(t){return this.premultiply(Is.makeRotation(-t)),this}translate(t,e){return this.premultiply(Is.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<9;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Is=new Pt;function Ln(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function _i(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}const ki={};function Ti(a){a in ki||(ki[a]=!0,console.warn(a))}const Pi=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fi=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function In(){const a={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(i,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===Ps&&(i.r=Ft(i.r),i.g=Ft(i.g),i.b=Ft(i.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ps&&(i.r=ue(i.r),i.g=ue(i.g),i.b=ue(i.b))),i},workingToColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},colorSpaceToWorking:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ai:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,r){return i.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,n){return Ti("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,n)},toWorkingColorSpace:function(i,n){return Ti("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,n)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[Si]:{primaries:t,whitePoint:s,transfer:Ai,toXYZ:Pi,fromXYZ:Fi,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:s,transfer:Ps,toXYZ:Pi,fromXYZ:Fi,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),a}const wt=In();function Ft(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ue(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let fe;class En{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{fe===void 0&&(fe=_i("canvas")),fe.width=t.width,fe.height=t.height;const i=fe.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),s=fe}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_i("canvas");e.width=t.width,e.height=t.height;const s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const i=s.getImageData(0,0,t.width,t.height),n=i.data;for(let r=0;r<n.length;r++)n[r]=Ft(n[r]/255)*255;return s.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Ft(e[s]/255)*255):e[s]=Ft(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bn=0;class Nn{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bn++}),this.uuid=ce(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?n.push(Es(i[r].image)):n.push(Es(i[r]))}else n=Es(i);s.url=n}return e||(t.images[this.uuid]=s),s}}function Es(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?En.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rn=0;const Bs=new g;class Lt extends ts{constructor(t=Lt.DEFAULT_IMAGE,e=Lt.DEFAULT_MAPPING,s=1001,i=1001,n=1006,r=1008,o=1023,l=1009,h=Lt.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rn++}),this.uuid=ce(),this.name="",this.source=new Nn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=n,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bs).x}get height(){return this.source.getSize(Bs).y}get depth(){return this.source.getSize(Bs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const s=t[e];if(s===void 0){console.warn(\`THREE.Texture.setValues(): parameter '\${e}' has value of undefined.\`);continue}const i=this[e];if(i===void 0){console.warn(\`THREE.Texture.setValues(): property '\${e}' does not exist.\`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=300,Lt.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,s=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,i){return this.x=t,this.y=e,this.z=s,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*i+r[12]*n,this.y=r[1]*e+r[5]*s+r[9]*i+r[13]*n,this.z=r[2]*e+r[6]*s+r[10]*i+r[14]*n,this.w=r[3]*e+r[7]*s+r[11]*i+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,i,n;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],y=l[6],x=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+y)<.1&&Math.abs(h+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(h+1)/2,b=(f+1)/2,z=(x+1)/2,M=(c+d)/4,A=(u+m)/4,S=(p+y)/4;return w>b&&w>z?w<.01?(s=0,i=.707106781,n=.707106781):(s=Math.sqrt(w),i=M/s,n=A/s):b>z?b<.01?(s=.707106781,i=0,n=.707106781):(i=Math.sqrt(b),s=M/i,n=S/i):z<.01?(s=.707106781,i=.707106781,n=0):(n=Math.sqrt(z),s=A/n,i=S/n),this.set(s,i,n,e),this}let v=Math.sqrt((y-p)*(y-p)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(y-p)/v,this.y=(u-m)/v,this.z=(d-c)/v,this.w=Math.acos((h+f+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=D(this.x,t.x,e.x),this.y=D(this.y,t.y,e.y),this.z=D(this.z,t.z,e.z),this.w=D(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=D(this.x,t,e),this.y=D(this.y,t,e),this.z=D(this.z,t,e),this.w=D(this.w,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(D(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qt{constructor(t=new g(1/0,1/0,1/0),e=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Mt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Mt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const s=Mt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const n=s.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=n.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mt):Mt.fromBufferAttribute(n,r),Mt.applyMatrix4(t.matrixWorld),this.expandByPoint(Mt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),es.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),es.copy(s.boundingBox)),es.applyMatrix4(t.matrixWorld),this.union(es)}const i=t.children;for(let n=0,r=i.length;n<r;n++)this.expandByObject(i[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mt),Mt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ie),ss.subVectors(this.max,Ie),pe.subVectors(t.a,Ie),me.subVectors(t.b,Ie),xe.subVectors(t.c,Ie),Jt.subVectors(me,pe),Zt.subVectors(xe,me),te.subVectors(pe,xe);let e=[0,-Jt.z,Jt.y,0,-Zt.z,Zt.y,0,-te.z,te.y,Jt.z,0,-Jt.x,Zt.z,0,-Zt.x,te.z,0,-te.x,-Jt.y,Jt.x,0,-Zt.y,Zt.x,0,-te.y,te.x,0];return!Ns(e,pe,me,xe,ss)||(e=[1,0,0,0,1,0,0,0,1],!Ns(e,pe,me,xe,ss))?!1:(is.crossVectors(Jt,Zt),e=[is.x,is.y,is.z],Ns(e,pe,me,xe,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(It[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),It[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),It[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),It[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),It[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),It[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),It[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),It[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(It),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const It=[new g,new g,new g,new g,new g,new g,new g,new g],Mt=new g,es=new Qt,pe=new g,me=new g,xe=new g,Jt=new g,Zt=new g,te=new g,Ie=new g,ss=new g,is=new g,ee=new g;function Ns(a,t,e,s,i){for(let n=0,r=a.length-3;n<=r;n+=3){ee.fromArray(a,n);const o=i.x*Math.abs(ee.x)+i.y*Math.abs(ee.y)+i.z*Math.abs(ee.z),l=t.dot(ee),h=e.dot(ee),c=s.dot(ee);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Dn=new Qt,Ee=new g,Rs=new g;class ns{constructor(t=new g,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const s=this.center;e!==void 0?s.copy(e):Dn.setFromPoints(t).getCenter(s);let i=0;for(let n=0,r=t.length;n<r;n++)i=Math.max(i,s.distanceToSquared(t[n]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ee.subVectors(t,this.center);const e=Ee.lengthSq();if(e>this.radius*this.radius){const s=Math.sqrt(e),i=(s-this.radius)*.5;this.center.addScaledVector(Ee,i/s),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ee.copy(t.center).add(Rs)),this.expandByPoint(Ee.copy(t.center).sub(Rs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Et=new g,Ds=new g,rs=new g,Ht=new g,Os=new g,os=new g,Ws=new g;class On{constructor(t=new g,e=new g(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Et)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Et.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Et.copy(this.origin).addScaledVector(this.direction,e),Et.distanceToSquared(t))}distanceSqToSegment(t,e,s,i){Ds.copy(t).add(e).multiplyScalar(.5),rs.copy(e).sub(t).normalize(),Ht.copy(this.origin).sub(Ds);const n=t.distanceTo(e)*.5,r=-this.direction.dot(rs),o=Ht.dot(this.direction),l=-Ht.dot(rs),h=Ht.lengthSq(),c=Math.abs(1-r*r);let u,d,f,p;if(c>0)if(u=r*l-o,d=r*o-l,p=n*c,u>=0)if(d>=-p)if(d<=p){const m=1/c;u*=m,d*=m,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+h}else d=n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d=-n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-r*n+o)),d=u>0?-n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-n,-l),n),f=d*(d+2*l)+h):(u=Math.max(0,-(r*n+o)),d=u>0?n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h);else d=r>0?-n:n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ds).addScaledVector(rs,d),f}intersectSphere(t,e){Et.subVectors(t.center,this.origin);const s=Et.dot(this.direction),i=Et.dot(Et)-s*s,n=t.radius*t.radius;if(i>n)return null;const r=Math.sqrt(n-i),o=s-r,l=s+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){const s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,i,n,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(s=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(s=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(n=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(n=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),s>r||n>i||((n>s||isNaN(s))&&(s=n),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),s>l||o>i)||((o>s||s!==s)&&(s=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,e)}intersectsBox(t){return this.intersectBox(t,Et)!==null}intersectTriangle(t,e,s,i,n){Os.subVectors(e,t),os.subVectors(s,t),Ws.crossVectors(Os,os);let r=this.direction.dot(Ws),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ht.subVectors(this.origin,t);const l=o*this.direction.dot(os.crossVectors(Ht,os));if(l<0)return null;const h=o*this.direction.dot(Os.cross(Ht));if(h<0||l+h>r)return null;const c=-o*Ht.dot(Ws);return c<0?null:this.at(c/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y)}set(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y){const x=this.elements;return x[0]=t,x[4]=e,x[8]=s,x[12]=i,x[1]=n,x[5]=r,x[9]=o,x[13]=l,x[2]=h,x[6]=c,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){const e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,s=t.elements,i=1/ye.setFromMatrixColumn(t,0).length(),n=1/ye.setFromMatrixColumn(t,1).length(),r=1/ye.setFromMatrixColumn(t,2).length();return e[0]=s[0]*i,e[1]=s[1]*i,e[2]=s[2]*i,e[3]=0,e[4]=s[4]*n,e[5]=s[5]*n,e[6]=s[6]*n,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,s=t.x,i=t.y,n=t.z,r=Math.cos(s),o=Math.sin(s),l=Math.cos(i),h=Math.sin(i),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-m*h,e[9]=-o*l,e[2]=m-d*h,e[6]=p+f*h,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d+m*o,e[4]=p*o-f,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=f*o-p,e[6]=m+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d-m*o,e[4]=-r*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+m,e[1]=l*u,e[5]=m*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+m,e[5]=r*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wn,t,qn)}lookAt(t,e,s){const i=this.elements;return ft.subVectors(t,e),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),Gt.crossVectors(s,ft),Gt.lengthSq()===0&&(Math.abs(s.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),Gt.crossVectors(s,ft)),Gt.normalize(),as.crossVectors(ft,Gt),i[0]=Gt.x,i[4]=as.x,i[8]=ft.x,i[1]=Gt.y,i[5]=as.y,i[9]=ft.y,i[2]=Gt.z,i[6]=as.z,i[10]=ft.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],o=s[4],l=s[8],h=s[12],c=s[1],u=s[5],d=s[9],f=s[13],p=s[2],m=s[6],y=s[10],x=s[14],v=s[3],w=s[7],b=s[11],z=s[15],M=i[0],A=i[4],S=i[8],C=i[12],T=i[1],L=i[5],E=i[9],N=i[13],W=i[2],O=i[6],J=i[10],j=i[14],ct=i[3],Z=i[7],X=i[11],V=i[15];return n[0]=r*M+o*T+l*W+h*ct,n[4]=r*A+o*L+l*O+h*Z,n[8]=r*S+o*E+l*J+h*X,n[12]=r*C+o*N+l*j+h*V,n[1]=c*M+u*T+d*W+f*ct,n[5]=c*A+u*L+d*O+f*Z,n[9]=c*S+u*E+d*J+f*X,n[13]=c*C+u*N+d*j+f*V,n[2]=p*M+m*T+y*W+x*ct,n[6]=p*A+m*L+y*O+x*Z,n[10]=p*S+m*E+y*J+x*X,n[14]=p*C+m*N+y*j+x*V,n[3]=v*M+w*T+b*W+z*ct,n[7]=v*A+w*L+b*O+z*Z,n[11]=v*S+w*E+b*J+z*X,n[15]=v*C+w*N+b*j+z*V,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[4],i=t[8],n=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],y=t[11],x=t[15];return p*(+n*l*u-i*h*u-n*o*d+s*h*d+i*o*f-s*l*f)+m*(+e*l*f-e*h*d+n*r*d-i*r*f+i*h*c-n*l*c)+y*(+e*h*u-e*o*f-n*r*u+s*r*f+n*o*c-s*h*c)+x*(-i*o*c-e*l*u+e*o*d+i*r*u-s*r*d+s*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=s),this}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],y=t[14],x=t[15],v=u*y*h-m*d*h+m*l*f-o*y*f-u*l*x+o*d*x,w=p*d*h-c*y*h-p*l*f+r*y*f+c*l*x-r*d*x,b=c*m*h-p*u*h+p*o*f-r*m*f-c*o*x+r*u*x,z=p*u*l-c*m*l-p*o*d+r*m*d+c*o*y-r*u*y,M=e*v+s*w+i*b+n*z;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return t[0]=v*A,t[1]=(m*d*n-u*y*n-m*i*f+s*y*f+u*i*x-s*d*x)*A,t[2]=(o*y*n-m*l*n+m*i*h-s*y*h-o*i*x+s*l*x)*A,t[3]=(u*l*n-o*d*n-u*i*h+s*d*h+o*i*f-s*l*f)*A,t[4]=w*A,t[5]=(c*y*n-p*d*n+p*i*f-e*y*f-c*i*x+e*d*x)*A,t[6]=(p*l*n-r*y*n-p*i*h+e*y*h+r*i*x-e*l*x)*A,t[7]=(r*d*n-c*l*n+c*i*h-e*d*h-r*i*f+e*l*f)*A,t[8]=b*A,t[9]=(p*u*n-c*m*n-p*s*f+e*m*f+c*s*x-e*u*x)*A,t[10]=(r*m*n-p*o*n+p*s*h-e*m*h-r*s*x+e*o*x)*A,t[11]=(c*o*n-r*u*n-c*s*h+e*u*h+r*s*f-e*o*f)*A,t[12]=z*A,t[13]=(c*m*i-p*u*i+p*s*d-e*m*d-c*s*y+e*u*y)*A,t[14]=(p*o*i-r*m*i-p*s*l+e*m*l+r*s*y-e*o*y)*A,t[15]=(r*u*i-c*o*i+c*s*l-e*u*l-r*s*d+e*o*d)*A,this}scale(t){const e=this.elements,s=t.x,i=t.y,n=t.z;return e[0]*=s,e[4]*=i,e[8]*=n,e[1]*=s,e[5]*=i,e[9]*=n,e[2]*=s,e[6]*=i,e[10]*=n,e[3]*=s,e[7]*=i,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,i))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const s=Math.cos(e),i=Math.sin(e),n=1-s,r=t.x,o=t.y,l=t.z,h=n*r,c=n*o;return this.set(h*r+s,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+s,c*l-i*r,0,h*l-i*o,c*l+i*r,n*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,i,n,r){return this.set(1,s,n,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,s){const i=this.elements,n=e._x,r=e._y,o=e._z,l=e._w,h=n+n,c=r+r,u=o+o,d=n*h,f=n*c,p=n*u,m=r*c,y=r*u,x=o*u,v=l*h,w=l*c,b=l*u,z=s.x,M=s.y,A=s.z;return i[0]=(1-(m+x))*z,i[1]=(f+b)*z,i[2]=(p-w)*z,i[3]=0,i[4]=(f-b)*M,i[5]=(1-(d+x))*M,i[6]=(y+v)*M,i[7]=0,i[8]=(p+w)*A,i[9]=(y-v)*A,i[10]=(1-(d+m))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,s){const i=this.elements;let n=ye.set(i[0],i[1],i[2]).length();const r=ye.set(i[4],i[5],i[6]).length(),o=ye.set(i[8],i[9],i[10]).length();this.determinant()<0&&(n=-n),t.x=i[12],t.y=i[13],t.z=i[14],zt.copy(this);const h=1/n,c=1/r,u=1/o;return zt.elements[0]*=h,zt.elements[1]*=h,zt.elements[2]*=h,zt.elements[4]*=c,zt.elements[5]*=c,zt.elements[6]*=c,zt.elements[8]*=u,zt.elements[9]*=u,zt.elements[10]*=u,e.setFromRotationMatrix(zt),s.x=n,s.y=r,s.z=o,this}makePerspective(t,e,s,i,n,r,o=2e3,l=!1){const h=this.elements,c=2*n/(e-t),u=2*n/(s-i),d=(e+t)/(e-t),f=(s+i)/(s-i);let p,m;if(l)p=n/(r-n),m=r*n/(r-n);else if(o===2e3)p=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(o===2001)p=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,s,i,n,r,o=2e3,l=!1){const h=this.elements,c=2/(e-t),u=2/(s-i),d=-(e+t)/(e-t),f=-(s+i)/(s-i);let p,m;if(l)p=1/(r-n),m=r/(r-n);else if(o===2e3)p=-2/(r-n),m=-(r+n)/(r-n);else if(o===2001)p=-1/(r-n),m=-n/(r-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<16;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}}const ye=new g,zt=new nt,Wn=new g(0,0,0),qn=new g(1,1,1),Gt=new g,as=new g,ft=new g,Li=new nt,Ii=new Ut;class se{constructor(t=0,e=0,s=0,i=se.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,i=this._order){return this._x=t,this._y=e,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){const i=t.elements,n=i[0],r=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(D(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-D(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(D(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-D(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(D(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-D(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Li.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Li,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ii.setFromEuler(this),this.setFromQuaternion(Ii,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}se.DEFAULT_ORDER="XYZ";class Vn{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Un=0;const Ei=new g,ge=new Ut,Bt=new nt,hs=new g,Be=new g,Jn=new g,Zn=new Ut,Bi=new g(1,0,0),Ni=new g(0,1,0),Ri=new g(0,0,1),Di={type:"added"},Hn={type:"removed"},ve={type:"childadded",child:null},qs={type:"childremoved",child:null};class _t extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=ce(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const t=new g,e=new se,s=new Ut,i=new g(1,1,1);function n(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(n),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new Pt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ge.setFromAxisAngle(t,e),this.quaternion.multiply(ge),this}rotateOnWorldAxis(t,e){return ge.setFromAxisAngle(t,e),this.quaternion.premultiply(ge),this}rotateX(t){return this.rotateOnAxis(Bi,t)}rotateY(t){return this.rotateOnAxis(Ni,t)}rotateZ(t){return this.rotateOnAxis(Ri,t)}translateOnAxis(t,e){return Ei.copy(t).applyQuaternion(this.quaternion),this.position.add(Ei.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bi,t)}translateY(t){return this.translateOnAxis(Ni,t)}translateZ(t){return this.translateOnAxis(Ri,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bt.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?hs.copy(t):hs.set(t,e,s);const i=this.parent;this.updateWorldMatrix(!0,!1),Be.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bt.lookAt(Be,hs,this.up):Bt.lookAt(hs,Be,this.up),this.quaternion.setFromRotationMatrix(Bt),i&&(Bt.extractRotation(i.matrixWorld),ge.setFromRotationMatrix(Bt),this.quaternion.premultiply(ge.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Di),ve.child=t,this.dispatchEvent(ve),ve.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hn),qs.child=t,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Di),ve.child=t,this.dispatchEvent(ve),ve.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,i=this.children.length;s<i;s++){const r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Be,t,Jn),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Be,Zn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));i.material=o}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(n(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(s.geometries=o),l.length>0&&(s.materials=l),h.length>0&&(s.textures=h),c.length>0&&(s.images=c),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),f.length>0&&(s.animations=f),p.length>0&&(s.nodes=p)}return s.object=i,s;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){const i=t.children[s];this.add(i.clone())}return this}}_t.DEFAULT_UP=new g(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const St=new g,Nt=new g,Vs=new g,Rt=new g,be=new g,we=new g,Oi=new g,Us=new g,Js=new g,Zs=new g,Hs=new de,Gs=new de,$s=new de;class At{constructor(t=new g,e=new g,s=new g){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,i){i.subVectors(s,e),St.subVectors(t,e),i.cross(St);const n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,e,s,i,n){St.subVectors(i,e),Nt.subVectors(s,e),Vs.subVectors(t,e);const r=St.dot(St),o=St.dot(Nt),l=St.dot(Vs),h=Nt.dot(Nt),c=Nt.dot(Vs),u=r*h-o*o;if(u===0)return n.set(0,0,0),null;const d=1/u,f=(h*l-o*c)*d,p=(r*c-o*l)*d;return n.set(1-f-p,p,f)}static containsPoint(t,e,s,i){return this.getBarycoord(t,e,s,i,Rt)===null?!1:Rt.x>=0&&Rt.y>=0&&Rt.x+Rt.y<=1}static getInterpolation(t,e,s,i,n,r,o,l){return this.getBarycoord(t,e,s,i,Rt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Rt.x),l.addScaledVector(r,Rt.y),l.addScaledVector(o,Rt.z),l)}static getInterpolatedAttribute(t,e,s,i,n,r){return Hs.setScalar(0),Gs.setScalar(0),$s.setScalar(0),Hs.fromBufferAttribute(t,e),Gs.fromBufferAttribute(t,s),$s.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Hs,n.x),r.addScaledVector(Gs,n.y),r.addScaledVector($s,n.z),r}static isFrontFacing(t,e,s,i){return St.subVectors(s,e),Nt.subVectors(t,e),St.cross(Nt).dot(i)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,i){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,s,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return St.subVectors(this.c,this.b),Nt.subVectors(this.a,this.b),St.cross(Nt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return At.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return At.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,i,n){return At.getInterpolation(t,this.a,this.b,this.c,e,s,i,n)}containsPoint(t){return At.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return At.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const s=this.a,i=this.b,n=this.c;let r,o;be.subVectors(i,s),we.subVectors(n,s),Us.subVectors(t,s);const l=be.dot(Us),h=we.dot(Us);if(l<=0&&h<=0)return e.copy(s);Js.subVectors(t,i);const c=be.dot(Js),u=we.dot(Js);if(c>=0&&u<=c)return e.copy(i);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(s).addScaledVector(be,r);Zs.subVectors(t,n);const f=be.dot(Zs),p=we.dot(Zs);if(p>=0&&f<=p)return e.copy(n);const m=f*h-l*p;if(m<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(s).addScaledVector(we,o);const y=c*p-f*u;if(y<=0&&u-c>=0&&f-p>=0)return Oi.subVectors(n,i),o=(u-c)/(u-c+(f-p)),e.copy(i).addScaledVector(Oi,o);const x=1/(y+m+d);return r=m*x,o=d*x,e.copy(s).addScaledVector(be,r).addScaledVector(we,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$t={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Xs(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class cs{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,wt.colorSpaceToWorking(this,e),this}setRGB(t,e,s,i=wt.workingColorSpace){return this.r=t,this.g=e,this.b=s,wt.colorSpaceToWorking(this,i),this}setHSL(t,e,s,i=wt.workingColorSpace){if(t=Fn(t,1),e=D(e,0,1),s=D(s,0,1),e===0)this.r=this.g=this.b=s;else{const n=s<=.5?s*(1+e):s+e-s*e,r=2*s-n;this.r=Xs(r,n,t+1/3),this.g=Xs(r,n,t),this.b=Xs(r,n,t-1/3)}return wt.colorSpaceToWorking(this,i),this}setStyle(t,e=bt){function s(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let n;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(n=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\\#([A-Fa-f\\d]+)$/.exec(t)){const n=i[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bt){const s=Wi[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ft(t.r),this.g=Ft(t.g),this.b=Ft(t.b),this}copyLinearToSRGB(t){return this.r=ue(t.r),this.g=ue(t.g),this.b=ue(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bt){return wt.workingToColorSpace(rt.copy(this),t),Math.round(D(rt.r*255,0,255))*65536+Math.round(D(rt.g*255,0,255))*256+Math.round(D(rt.b*255,0,255))}getHexString(t=bt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=wt.workingColorSpace){wt.workingToColorSpace(rt.copy(this),e);const s=rt.r,i=rt.g,n=rt.b,r=Math.max(s,i,n),o=Math.min(s,i,n);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const u=r-o;switch(h=c<=.5?u/(r+o):u/(2-r-o),r){case s:l=(i-n)/u+(i<n?6:0);break;case i:l=(n-s)/u+2;break;case n:l=(s-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=wt.workingColorSpace){return wt.workingToColorSpace(rt.copy(this),e),t.r=rt.r,t.g=rt.g,t.b=rt.b,t}getStyle(t=bt){wt.workingToColorSpace(rt.copy(this),t);const e=rt.r,s=rt.g,i=rt.b;return t!==bt?\`color(\${t} \${e.toFixed(3)} \${s.toFixed(3)} \${i.toFixed(3)})\`:\`rgb(\${Math.round(e*255)},\${Math.round(s*255)},\${Math.round(i*255)})\`}offsetHSL(t,e,s){return this.getHSL($t),this.setHSL($t.h+t,$t.s+e,$t.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL($t),t.getHSL(ls);const s=Fs($t.h,ls.h,e),i=Fs($t.s,ls.s,e),n=Fs($t.l,ls.l,e);return this.setHSL(s,i,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,s=this.g,i=this.b,n=t.elements;return this.r=n[0]*e+n[3]*s+n[6]*i,this.g=n[1]*e+n[4]*s+n[7]*i,this.b=n[2]*e+n[5]*s+n[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rt=new cs;cs.NAMES=Wi;let Gn=0;class Ys extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gn++}),this.uuid=ce(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new cs(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const s=t[e];if(s===void 0){console.warn(\`THREE.Material: parameter '\${e}' has value of undefined.\`);continue}const i=this[e];if(i===void 0){console.warn(\`THREE.Material: '\${e}' is not a property of THREE.\${this.type}.\`);continue}i&&i.isColor?i.set(s):i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(s.blending=this.blending),this.side!==0&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==204&&(s.blendSrc=this.blendSrc),this.blendDst!==205&&(s.blendDst=this.blendDst),this.blendEquation!==100&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(s.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(n){const r=[];for(const o in n){const l=n[o];delete l.metadata,r.push(l)}return r}if(e){const n=i(t.textures),r=i(t.images);n.length>0&&(s.textures=n),r.length>0&&(s.images=r)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let s=null;if(e!==null){const i=e.length;s=new Array(i);for(let n=0;n!==i;++n)s[n]=e[n].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $n extends Ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new cs(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new se,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const K=new g,us=new F;let Xn=0;class Q{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xn++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[t+i]=e.array[s+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)us.fromBufferAttribute(this,e),us.applyMatrix3(t),this.setXY(e,us.x,us.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.applyMatrix3(t),this.setXYZ(e,K.x,K.y,K.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.applyMatrix4(t),this.setXYZ(e,K.x,K.y,K.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.applyNormalMatrix(t),this.setXYZ(e,K.x,K.y,K.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.transformDirection(t),this.setXYZ(e,K.x,K.y,K.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=Le(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=lt(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Le(e,this.array)),e}setX(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Le(e,this.array)),e}setY(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Le(e,this.array)),e}setZ(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Le(e,this.array)),e}setW(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,i){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array),i=lt(i,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this}setXYZW(t,e,s,i,n){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array),i=lt(i,this.array),n=lt(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Yn extends Q{constructor(t,e,s){super(new Uint16Array(t),e,s)}}class Kn extends Q{constructor(t,e,s){super(new Uint32Array(t),e,s)}}class H extends Q{constructor(t,e,s){super(new Float32Array(t),e,s)}}let jn=0;const yt=new nt,Ks=new _t,Me=new g,dt=new Qt,Ne=new Qt,et=new g;class pt extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jn++}),this.uuid=ce(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ln(t)?Kn:Yn)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const n=new Pt().getNormalMatrix(t);s.applyNormalMatrix(n),s.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yt.makeRotationFromQuaternion(t),this.applyMatrix4(yt),this}rotateX(t){return yt.makeRotationX(t),this.applyMatrix4(yt),this}rotateY(t){return yt.makeRotationY(t),this.applyMatrix4(yt),this}rotateZ(t){return yt.makeRotationZ(t),this.applyMatrix4(yt),this}translate(t,e,s){return yt.makeTranslation(t,e,s),this.applyMatrix4(yt),this}scale(t,e,s){return yt.makeScale(t,e,s),this.applyMatrix4(yt),this}lookAt(t){return Ks.lookAt(t),Ks.updateMatrix(),this.applyMatrix4(Ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Me).negate(),this.translate(Me.x,Me.y,Me.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const s=[];for(let i=0,n=t.length;i<n;i++){const r=t[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new H(s,3))}else{const s=Math.min(t.length,e.count);for(let i=0;i<s;i++){const n=t[i];e.setXYZ(i,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){const n=e[s];dt.setFromBufferAttribute(n),this.morphTargetsRelative?(et.addVectors(this.boundingBox.min,dt.min),this.boundingBox.expandByPoint(et),et.addVectors(this.boundingBox.max,dt.max),this.boundingBox.expandByPoint(et)):(this.boundingBox.expandByPoint(dt.min),this.boundingBox.expandByPoint(dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(t){const s=this.boundingSphere.center;if(dt.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const o=e[n];Ne.setFromBufferAttribute(o),this.morphTargetsRelative?(et.addVectors(dt.min,Ne.min),dt.expandByPoint(et),et.addVectors(dt.max,Ne.max),dt.expandByPoint(et)):(dt.expandByPoint(Ne.min),dt.expandByPoint(Ne.max))}dt.getCenter(s);let i=0;for(let n=0,r=t.count;n<r;n++)et.fromBufferAttribute(t,n),i=Math.max(i,s.distanceToSquared(et));if(e)for(let n=0,r=e.length;n<r;n++){const o=e[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)et.fromBufferAttribute(o,h),l&&(Me.fromBufferAttribute(t,h),et.add(Me)),i=Math.max(i,s.distanceToSquared(et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.position,i=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Q(new Float32Array(4*s.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<s.count;S++)o[S]=new g,l[S]=new g;const h=new g,c=new g,u=new g,d=new F,f=new F,p=new F,m=new g,y=new g;function x(S,C,T){h.fromBufferAttribute(s,S),c.fromBufferAttribute(s,C),u.fromBufferAttribute(s,T),d.fromBufferAttribute(n,S),f.fromBufferAttribute(n,C),p.fromBufferAttribute(n,T),c.sub(h),u.sub(h),f.sub(d),p.sub(d);const L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(L),y.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(L),o[S].add(m),o[C].add(m),o[T].add(m),l[S].add(y),l[C].add(y),l[T].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,C=v.length;S<C;++S){const T=v[S],L=T.start,E=T.count;for(let N=L,W=L+E;N<W;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const w=new g,b=new g,z=new g,M=new g;function A(S){z.fromBufferAttribute(i,S),M.copy(z);const C=o[S];w.copy(C),w.sub(z.multiplyScalar(z.dot(C))).normalize(),b.crossVectors(M,C);const L=b.dot(l[S])<0?-1:1;r.setXYZW(S,w.x,w.y,w.z,L)}for(let S=0,C=v.length;S<C;++S){const T=v[S],L=T.start,E=T.count;for(let N=L,W=L+E;N<W;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Q(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,f=s.count;d<f;d++)s.setXYZ(d,0,0,0);const i=new g,n=new g,r=new g,o=new g,l=new g,h=new g,c=new g,u=new g;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),m=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,p),n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),c.subVectors(r,n),u.subVectors(i,n),c.cross(u),o.fromBufferAttribute(s,p),l.fromBufferAttribute(s,m),h.fromBufferAttribute(s,y),o.add(c),l.add(c),h.add(c),s.setXYZ(p,o.x,o.y,o.z),s.setXYZ(m,l.x,l.y,l.z),s.setXYZ(y,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,n),u.subVectors(i,n),c.cross(u),s.setXYZ(d+0,c.x,c.y,c.z),s.setXYZ(d+1,c.x,c.y,c.z),s.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)et.fromBufferAttribute(t,e),et.normalize(),t.setXYZ(e,et.x,et.y,et.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let f=0,p=0;for(let m=0,y=l.length;m<y;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*c;for(let x=0;x<c;x++)d[p++]=h[f++]}return new Q(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pt,s=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,s);e.setAttribute(o,h)}const n=this.morphAttributes;for(const o in n){const l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,s);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const s=this.attributes;for(const l in s){const h=s[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let n=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const n=t.morphAttributes;for(const h in n){const c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qi=new nt,ie=new On,fs=new ns,Vi=new g,ds=new g,ps=new g,ms=new g,js=new g,xs=new g,Ui=new g,ys=new g;class ze extends _t{constructor(t=new pt,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){const s=this.geometry,i=s.attributes.position,n=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(n&&o){xs.set(0,0,0);for(let l=0,h=n.length;l<h;l++){const c=o[l],u=n[l];c!==0&&(js.fromBufferAttribute(u,t),r?xs.addScaledVector(js,c):xs.addScaledVector(js.sub(e),c))}e.add(xs)}return e}raycast(t,e){const s=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),fs.copy(s.boundingSphere),fs.applyMatrix4(n),ie.copy(t.ray).recast(t.near),!(fs.containsPoint(ie.origin)===!1&&(ie.intersectSphere(fs,Vi)===null||ie.origin.distanceToSquared(Vi)>(t.far-t.near)**2))&&(qi.copy(n).invert(),ie.copy(t.ray).applyMatrix4(qi),!(s.boundingBox!==null&&ie.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,ie)))}_computeIntersections(t,e,s){let i;const n=this.geometry,r=this.material,o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv1,u=n.attributes.normal,d=n.groups,f=n.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],x=r[y.materialIndex],v=Math.max(y.start,f.start),w=Math.min(o.count,Math.min(y.start+y.count,f.start+f.count));for(let b=v,z=w;b<z;b+=3){const M=o.getX(b),A=o.getX(b+1),S=o.getX(b+2);i=gs(this,x,t,s,h,c,u,M,A,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let y=p,x=m;y<x;y+=3){const v=o.getX(y),w=o.getX(y+1),b=o.getX(y+2);i=gs(this,r,t,s,h,c,u,v,w,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],x=r[y.materialIndex],v=Math.max(y.start,f.start),w=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let b=v,z=w;b<z;b+=3){const M=b,A=b+1,S=b+2;i=gs(this,x,t,s,h,c,u,M,A,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let y=p,x=m;y<x;y+=3){const v=y,w=y+1,b=y+2;i=gs(this,r,t,s,h,c,u,v,w,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}}function Qn(a,t,e,s,i,n,r,o){let l;if(t.side===1?l=s.intersectTriangle(r,n,i,!0,o):l=s.intersectTriangle(i,n,r,t.side===0,o),l===null)return null;ys.copy(o),ys.applyMatrix4(a.matrixWorld);const h=e.ray.origin.distanceTo(ys);return h<e.near||h>e.far?null:{distance:h,point:ys.clone(),object:a}}function gs(a,t,e,s,i,n,r,o,l,h){a.getVertexPosition(o,ds),a.getVertexPosition(l,ps),a.getVertexPosition(h,ms);const c=Qn(a,t,e,s,ds,ps,ms,Ui);if(c){const u=new g;At.getBarycoord(Ui,ds,ps,ms,u),i&&(c.uv=At.getInterpolatedAttribute(i,o,l,h,u,new F)),n&&(c.uv1=At.getInterpolatedAttribute(n,o,l,h,u,new F)),r&&(c.normal=At.getInterpolatedAttribute(r,o,l,h,u,new g),c.normal.dot(s.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new g,materialIndex:0};At.getNormal(ds,ps,ms,d.normal),c.face=d,c.barycoord=u}return c}class ne extends pt{constructor(t=1,e=1,s=1,i=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:i,heightSegments:n,depthSegments:r};const o=this;i=Math.floor(i),n=Math.floor(n),r=Math.floor(r);const l=[],h=[],c=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,s,e,t,r,n,0),p("z","y","x",1,-1,s,e,-t,r,n,1),p("x","z","y",1,1,t,s,e,i,r,2),p("x","z","y",1,-1,t,s,-e,i,r,3),p("x","y","z",1,-1,t,e,s,i,n,4),p("x","y","z",-1,-1,t,e,-s,i,n,5),this.setIndex(l),this.setAttribute("position",new H(h,3)),this.setAttribute("normal",new H(c,3)),this.setAttribute("uv",new H(u,2));function p(m,y,x,v,w,b,z,M,A,S,C){const T=b/A,L=z/S,E=b/2,N=z/2,W=M/2,O=A+1,J=S+1;let j=0,ct=0;const Z=new g;for(let X=0;X<J;X++){const V=X*L-N;for(let ht=0;ht<O;ht++){const ot=ht*T-E;Z[m]=ot*v,Z[y]=V*w,Z[x]=W,h.push(Z.x,Z.y,Z.z),Z[m]=0,Z[y]=0,Z[x]=M>0?1:-1,c.push(Z.x,Z.y,Z.z),u.push(ht/A),u.push(1-X/S),j+=1}}for(let X=0;X<S;X++)for(let V=0;V<A;V++){const ht=d+V+O*X,ot=d+V+O*(X+1),Ot=d+(V+1)+O*(X+1),Ct=d+(V+1)+O*X;l.push(ht,ot,Ct),l.push(ot,Ot,Ct),ct+=6}o.addGroup(f,ct,C),f+=ct,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Xt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}class tr extends Lt{constructor(t=null,e=1,s=1,i,n,r,o,l,h=1003,c=1003,u,d){super(null,r,o,l,h,c,i,n,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qs extends Q{constructor(t,e,s,i=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Se=new nt,Ji=new nt,vs=[],Zi=new Qt,er=new nt,Re=new ze,De=new ns;class Hi extends ze{constructor(t,e,s){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<s;i++)this.setMatrixAt(i,er)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,Se),Zi.copy(t.boundingBox).applyMatrix4(Se),this.boundingBox.union(Zi)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,Se),De.copy(t.boundingSphere).applyMatrix4(Se),this.boundingSphere.union(De)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const s=e.morphTargetInfluences,i=this.morphTexture.source.data.data,n=s.length+1,r=t*n+1;for(let o=0;o<s.length;o++)s[o]=i[r+o]}raycast(t,e){const s=this.matrixWorld,i=this.count;if(Re.geometry=this.geometry,Re.material=this.material,Re.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),De.copy(this.boundingSphere),De.applyMatrix4(s),t.ray.intersectsSphere(De)!==!1))for(let n=0;n<i;n++){this.getMatrixAt(n,Se),Ji.multiplyMatrices(s,Se),Re.matrixWorld=Ji,Re.raycast(t,vs);for(let r=0,o=vs.length;r<o;r++){const l=vs[r];l.instanceId=n,l.object=this,e.push(l)}vs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const s=e.morphTargetInfluences,i=s.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(i*this.count),i,this.count,1028,1015));const n=this.morphTexture.source.data.data;let r=0;for(let h=0;h<s.length;h++)r+=s[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;n[l]=o,n.set(s,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}class sr extends Lt{constructor(t,e,s,i,n,r,o,l,h){super(t,e,s,i,n,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bs extends pt{constructor(t=1,e=1,s=1,i=32,n=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),n=Math.floor(n);const c=[],u=[],d=[],f=[];let p=0;const m=[],y=s/2;let x=0;v(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new H(u,3)),this.setAttribute("normal",new H(d,3)),this.setAttribute("uv",new H(f,2));function v(){const b=new g,z=new g;let M=0;const A=(e-t)/s;for(let S=0;S<=n;S++){const C=[],T=S/n,L=T*(e-t)+t;for(let E=0;E<=i;E++){const N=E/i,W=N*l+o,O=Math.sin(W),J=Math.cos(W);z.x=L*O,z.y=-T*s+y,z.z=L*J,u.push(z.x,z.y,z.z),b.set(O,A,J).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-T),C.push(p++)}m.push(C)}for(let S=0;S<i;S++)for(let C=0;C<n;C++){const T=m[C][S],L=m[C+1][S],E=m[C+1][S+1],N=m[C][S+1];(t>0||C!==0)&&(c.push(T,L,N),M+=3),(e>0||C!==n-1)&&(c.push(L,E,N),M+=3)}h.addGroup(x,M,0),x+=M}function w(b){const z=p,M=new F,A=new g;let S=0;const C=b===!0?t:e,T=b===!0?1:-1;for(let E=1;E<=i;E++)u.push(0,y*T,0),d.push(0,T,0),f.push(.5,.5),p++;const L=p;for(let E=0;E<=i;E++){const W=E/i*l+o,O=Math.cos(W),J=Math.sin(W);A.x=C*J,A.y=y*T,A.z=C*O,u.push(A.x,A.y,A.z),d.push(0,T,0),M.x=O*.5+.5,M.y=J*.5*T+.5,f.push(M.x,M.y),p++}for(let E=0;E<i;E++){const N=z+E,W=L+E;b===!0?c.push(W,W+1,N):c.push(W+1,W,N),S+=3}h.addGroup(x,S,b===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kt{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let s,i=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),n+=s.distanceTo(i),e.push(n),i=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const s=this.getLengths();let i=0;const n=s.length;let r;e?r=e:r=t*s[n-1];let o=0,l=n-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=s[i]-r,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,s[i]===r)return i/(n-1);const c=s[i],d=s[i+1]-c,f=(r-c)/d;return(i+f)/(n-1)}getTangent(t,e){let i=t-1e-4,n=t+1e-4;i<0&&(i=0),n>1&&(n=1);const r=this.getPoint(i),o=this.getPoint(n),l=e||(r.isVector2?new F:new g);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){const s=new g,i=[],n=[],r=[],o=new g,l=new nt;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new g)}n[0]=new g,r[0]=new g;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,s.set(1,0,0)),u<=h&&(h=u,s.set(0,1,0)),d<=h&&s.set(0,0,1),o.crossVectors(i[0],s).normalize(),n[0].crossVectors(i[0],o),r[0].crossVectors(i[0],n[0]);for(let f=1;f<=t;f++){if(n[f]=n[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(D(i[f-1].dot(i[f]),-1,1));n[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(i[f],n[f])}if(e===!0){let f=Math.acos(D(n[0].dot(n[t]),-1,1));f/=t,i[0].dot(o.crossVectors(n[0],n[t]))>0&&(f=-f);for(let p=1;p<=t;p++)n[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],n[p])}return{tangents:i,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ti extends kt{constructor(t=0,e=0,s=1,i=1,n=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=i,this.aStartAngle=n,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new F){const s=e,i=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const r=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=i;for(;n>i;)n-=i;n<Number.EPSILON&&(r?n=0:n=i),this.aClockwise===!0&&!r&&(n===i?n=-i:n=n-i);const o=this.aStartAngle+t*n;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return s.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ir extends ti{constructor(t,e,s,i,n,r){super(t,e,s,s,i,n,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ei(){let a=0,t=0,e=0,s=0;function i(n,r,o,l){a=n,t=o,e=-3*n+3*r-2*o-l,s=2*n-2*r+o+l}return{initCatmullRom:function(n,r,o,l,h){i(r,o,h*(o-n),h*(l-r))},initNonuniformCatmullRom:function(n,r,o,l,h,c,u){let d=(r-n)/h-(o-n)/(h+c)+(o-r)/c,f=(o-r)/c-(l-r)/(c+u)+(l-o)/u;d*=c,f*=c,i(r,o,d,f)},calc:function(n){const r=n*n,o=r*n;return a+t*n+e*r+s*o}}}const ws=new g,si=new ei,ii=new ei,ni=new ei;class Oe extends kt{constructor(t=[],e=!1,s="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=i}getPoint(t,e=new g){const s=e,i=this.points,n=i.length,r=(n-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%n]:(ws.subVectors(i[0],i[1]).add(i[0]),h=ws);const u=i[o%n],d=i[(o+1)%n];if(this.closed||o+2<n?c=i[(o+2)%n]:(ws.subVectors(i[n-1],i[n-2]).add(i[n-1]),c=ws),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(c),f);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),si.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,m,y),ii.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,m,y),ni.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,m,y)}else this.curveType==="catmullrom"&&(si.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),ii.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),ni.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return s.set(si.calc(l),ii.calc(l),ni.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new g().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gi(a,t,e,s,i){const n=(s-t)*.5,r=(i-e)*.5,o=a*a,l=a*o;return(2*e-2*s+n+r)*l+(-3*e+3*s-2*n-r)*o+n*a+e}function nr(a,t){const e=1-a;return e*e*t}function rr(a,t){return 2*(1-a)*a*t}function or(a,t){return a*a*t}function We(a,t,e,s){return nr(a,t)+rr(a,e)+or(a,s)}function ar(a,t){const e=1-a;return e*e*e*t}function hr(a,t){const e=1-a;return 3*e*e*a*t}function lr(a,t){return 3*(1-a)*a*a*t}function cr(a,t){return a*a*a*t}function qe(a,t,e,s,i){return ar(a,t)+hr(a,e)+lr(a,s)+cr(a,i)}class $i extends kt{constructor(t=new F,e=new F,s=new F,i=new F){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new F){const s=e,i=this.v0,n=this.v1,r=this.v2,o=this.v3;return s.set(qe(t,i.x,n.x,r.x,o.x),qe(t,i.y,n.y,r.y,o.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ur extends kt{constructor(t=new g,e=new g,s=new g,i=new g){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new g){const s=e,i=this.v0,n=this.v1,r=this.v2,o=this.v3;return s.set(qe(t,i.x,n.x,r.x,o.x),qe(t,i.y,n.y,r.y,o.y),qe(t,i.z,n.z,r.z,o.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xi extends kt{constructor(t=new F,e=new F){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new F){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fr extends kt{constructor(t=new g,e=new g){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new g){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new g){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yi extends kt{constructor(t=new F,e=new F,s=new F){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new F){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(We(t,i.x,n.x,r.x),We(t,i.y,n.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ki extends kt{constructor(t=new g,e=new g,s=new g){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new g){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(We(t,i.x,n.x,r.x),We(t,i.y,n.y,r.y),We(t,i.z,n.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ji extends kt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new F){const s=e,i=this.points,n=(i.length-1)*t,r=Math.floor(n),o=n-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return s.set(Gi(o,l.x,h.x,c.x,u.x),Gi(o,l.y,h.y,c.y,u.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new F().fromArray(i))}return this}}var Ms=Object.freeze({__proto__:null,ArcCurve:ir,CatmullRomCurve3:Oe,CubicBezierCurve:$i,CubicBezierCurve3:ur,EllipseCurve:ti,LineCurve:Xi,LineCurve3:fr,QuadraticBezierCurve:Yi,QuadraticBezierCurve3:Ki,SplineCurve:ji});class dr extends kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ms[s](e,t))}return this}getPoint(t,e){const s=t*this.getLength(),i=this.getCurveLengths();let n=0;for(;n<i.length;){if(i[n]>=s){const r=i[n]-s,o=this.curves[n],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,e)}n++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let s=0,i=this.curves.length;s<i;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let s;for(let i=0,n=this.curves;i<n.length;i++){const r=n[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];s&&s.equals(c)||(e.push(c),s=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(new Ms[i.type]().fromJSON(i))}return this}}class Qi extends dr{constructor(t){super(),this.type="Path",this.currentPoint=new F,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const s=new Xi(this.currentPoint.clone(),new F(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,i){const n=new Yi(this.currentPoint.clone(),new F(t,e),new F(s,i));return this.curves.push(n),this.currentPoint.set(s,i),this}bezierCurveTo(t,e,s,i,n,r){const o=new $i(this.currentPoint.clone(),new F(t,e),new F(s,i),new F(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),s=new ji(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,i,n,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,s,i,n,r),this}absarc(t,e,s,i,n,r){return this.absellipse(t,e,s,s,i,n,r),this}ellipse(t,e,s,i,n,r,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,s,i,n,r,o,l),this}absellipse(t,e,s,i,n,r,o,l){const h=new ti(t,e,s,i,n,r,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zs extends Qi{constructor(t){super(t),this.uuid=ce(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let s=0,i=this.holes.length;s<i;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(new Qi().fromJSON(i))}return this}}function pr(a,t,e=2){const s=t&&t.length,i=s?t[0]*e:a.length;let n=tn(a,0,i,e,!0);const r=[];if(!n||n.next===n.prev)return r;let o,l,h;if(s&&(n=vr(a,t,n,e)),a.length>80*e){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=a[d],p=a[d+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return Ve(n,r,e,o,l,h,0),r}function tn(a,t,e,s,i){let n;if(i===Pr(a,t,e,s)>0)for(let r=t;r<e;r+=s)n=rn(r/s|0,a[r],a[r+1],n);else for(let r=e-s;r>=t;r-=s)n=rn(r/s|0,a[r],a[r+1],n);return n&&Ae(n,n.next)&&(Ze(n),n=n.next),n}function re(a,t){if(!a)return a;t||(t=a);let e=a,s;do if(s=!1,!e.steiner&&(Ae(e,e.next)||$(e.prev,e,e.next)===0)){if(Ze(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function Ve(a,t,e,s,i,n,r){if(!a)return;!r&&n&&Sr(a,s,i,n);let o=a;for(;a.prev!==a.next;){const l=a.prev,h=a.next;if(n?xr(a,s,i,n):mr(a)){t.push(l.i,a.i,h.i),Ze(a),a=h.next,o=h.next;continue}if(a=h,a===o){r?r===1?(a=yr(re(a),t),Ve(a,t,e,s,i,n,2)):r===2&&gr(a,t,e,s,i,n):Ve(re(a),t,e,s,i,n,1);break}}}function mr(a){const t=a.prev,e=a,s=a.next;if($(t,e,s)>=0)return!1;const i=t.x,n=e.x,r=s.x,o=t.y,l=e.y,h=s.y,c=Math.min(i,n,r),u=Math.min(o,l,h),d=Math.max(i,n,r),f=Math.max(o,l,h);let p=s.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&Ue(i,o,n,l,r,h,p.x,p.y)&&$(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xr(a,t,e,s){const i=a.prev,n=a,r=a.next;if($(i,n,r)>=0)return!1;const o=i.x,l=n.x,h=r.x,c=i.y,u=n.y,d=r.y,f=Math.min(o,l,h),p=Math.min(c,u,d),m=Math.max(o,l,h),y=Math.max(c,u,d),x=ri(f,p,t,e,s),v=ri(m,y,t,e,s);let w=a.prevZ,b=a.nextZ;for(;w&&w.z>=x&&b&&b.z<=v;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==i&&w!==r&&Ue(o,c,l,u,h,d,w.x,w.y)&&$(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=m&&b.y>=p&&b.y<=y&&b!==i&&b!==r&&Ue(o,c,l,u,h,d,b.x,b.y)&&$(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==i&&w!==r&&Ue(o,c,l,u,h,d,w.x,w.y)&&$(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=y&&b!==i&&b!==r&&Ue(o,c,l,u,h,d,b.x,b.y)&&$(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yr(a,t){let e=a;do{const s=e.prev,i=e.next.next;!Ae(s,i)&&sn(s,e,e.next,i)&&Je(s,i)&&Je(i,s)&&(t.push(s.i,e.i,i.i),Ze(e),Ze(e.next),e=a=i),e=e.next}while(e!==a);return re(e)}function gr(a,t,e,s,i,n){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&_r(r,o)){let l=nn(r,o);r=re(r,r.next),l=re(l,l.next),Ve(r,t,e,s,i,n,0),Ve(l,t,e,s,i,n,0);return}o=o.next}r=r.next}while(r!==a)}function vr(a,t,e,s){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n]*s,l=n<r-1?t[n+1]*s:a.length,h=tn(a,o,l,s,!1);h===h.next&&(h.steiner=!0),i.push(Cr(h))}i.sort(br);for(let n=0;n<i.length;n++)e=wr(i[n],e);return e}function br(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){const s=(a.next.y-a.y)/(a.next.x-a.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=s-i}return e}function wr(a,t){const e=Mr(a,t);if(!e)return t;const s=nn(e,a);return re(s,s.next),re(e,e.next)}function Mr(a,t){let e=t;const s=a.x,i=a.y;let n=-1/0,r;if(Ae(a,e))return e;do{if(Ae(a,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,r=e.x<e.next.x?e:e.next,u===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,h=r.y;let c=1/0;e=r;do{if(s>=e.x&&e.x>=l&&s!==e.x&&en(i<h?s:n,i,l,h,i<h?n:s,i,e.x,e.y)){const u=Math.abs(i-e.y)/(s-e.x);Je(e,a)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&zr(r,e)))&&(r=e,c=u)}e=e.next}while(e!==o);return r}function zr(a,t){return $(a.prev,a,t.prev)<0&&$(t.next,a,a.next)<0}function Sr(a,t,e,s){let i=a;do i.z===0&&(i.z=ri(i.x,i.y,t,e,s)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,Ar(i)}function Ar(a){let t,e=1;do{let s=a,i;a=null;let n=null;for(t=0;s;){t++;let r=s,o=0;for(let h=0;h<e&&(o++,r=r.nextZ,!!r);h++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||s.z<=r.z)?(i=s,s=s.nextZ,o--):(i=r,r=r.nextZ,l--),n?n.nextZ=i:a=i,i.prevZ=n,n=i;s=r}n.nextZ=null,e*=2}while(t>1);return a}function ri(a,t,e,s,i){return a=(a-e)*i|0,t=(t-s)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Cr(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function en(a,t,e,s,i,n,r,o){return(i-r)*(t-o)>=(a-r)*(n-o)&&(a-r)*(s-o)>=(e-r)*(t-o)&&(e-r)*(n-o)>=(i-r)*(s-o)}function Ue(a,t,e,s,i,n,r,o){return!(a===r&&t===o)&&en(a,t,e,s,i,n,r,o)}function _r(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!kr(a,t)&&(Je(a,t)&&Je(t,a)&&Tr(a,t)&&($(a.prev,a,t.prev)||$(a,t.prev,t))||Ae(a,t)&&$(a.prev,a,a.next)>0&&$(t.prev,t,t.next)>0)}function $(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function Ae(a,t){return a.x===t.x&&a.y===t.y}function sn(a,t,e,s){const i=As($(a,t,e)),n=As($(a,t,s)),r=As($(e,s,a)),o=As($(e,s,t));return!!(i!==n&&r!==o||i===0&&Ss(a,e,t)||n===0&&Ss(a,s,t)||r===0&&Ss(e,a,s)||o===0&&Ss(e,t,s))}function Ss(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function As(a){return a>0?1:a<0?-1:0}function kr(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&sn(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function Je(a,t){return $(a.prev,a,a.next)<0?$(a,t,a.next)>=0&&$(a,a.prev,t)>=0:$(a,t,a.prev)<0||$(a,a.next,t)<0}function Tr(a,t){let e=a,s=!1;const i=(a.x+t.x)/2,n=(a.y+t.y)/2;do e.y>n!=e.next.y>n&&e.next.y!==e.y&&i<(e.next.x-e.x)*(n-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==a);return s}function nn(a,t){const e=oi(a.i,a.x,a.y),s=oi(t.i,t.x,t.y),i=a.next,n=t.prev;return a.next=t,t.prev=a,e.next=i,i.prev=e,s.next=e,e.prev=s,n.next=s,s.prev=n,s}function rn(a,t,e,s){const i=oi(a,t,e);return s?(i.next=s.next,i.prev=s,s.next.prev=i,s.next=i):(i.prev=i,i.next=i),i}function Ze(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function oi(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pr(a,t,e,s){let i=0;for(let n=t,r=e-s;n<e;n+=s)i+=(a[r]-a[n])*(a[n+1]+a[r+1]),r=n;return i}class Fr{static triangulate(t,e,s=2){return pr(t,e,s)}}class Ce{static area(t){const e=t.length;let s=0;for(let i=e-1,n=0;n<e;i=n++)s+=t[i].x*t[n].y-t[n].x*t[i].y;return s*.5}static isClockWise(t){return Ce.area(t)<0}static triangulateShape(t,e){const s=[],i=[],n=[];on(t),an(s,t);let r=t.length;e.forEach(on);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,an(s,e[l]);const o=Fr.triangulate(s,i);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}}function on(a){const t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function an(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}class ai extends pt{constructor(t=new zs([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const s=this,i=[],n=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];r(h)}this.setAttribute("position",new H(i,3)),this.setAttribute("uv",new H(n,2)),this.computeVertexNormals();function r(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lr;let w,b=!1,z,M,A,S;x&&(w=x.getSpacedPoints(c),b=!0,d=!1,z=x.computeFrenetFrames(c,!1),M=new g,A=new g,S=new g),d||(y=0,f=0,p=0,m=0);const C=o.extractPoints(h);let T=C.shape;const L=C.holes;if(!Ce.isClockWise(T)){T=T.reverse();for(let _=0,k=L.length;_<k;_++){const P=L[_];Ce.isClockWise(P)&&(L[_]=P.reverse())}}function N(_){const P=10000000000000001e-36;let B=_[0];for(let I=1;I<=_.length;I++){const q=I%_.length,R=_[q],G=R.x-B.x,Y=R.y-B.y,tt=G*G+Y*Y,mt=Math.max(Math.abs(R.x),Math.abs(R.y),Math.abs(B.x),Math.abs(B.y)),he=P*mt*mt;if(tt<=he){_.splice(q,1),I--;continue}B=R}}N(T),L.forEach(N);const W=L.length,O=T;for(let _=0;_<W;_++){const k=L[_];T=T.concat(k)}function J(_,k,P){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),_.clone().addScaledVector(k,P)}const j=T.length;function ct(_,k,P){let B,I,q;const R=_.x-k.x,G=_.y-k.y,Y=P.x-_.x,tt=P.y-_.y,mt=R*R+G*G,he=R*tt-G*Y;if(Math.abs(he)>Number.EPSILON){const xt=Math.sqrt(mt),Cn=Math.sqrt(Y*Y+tt*tt),_n=k.x-G/xt,kn=k.y+R/xt,Eo=P.x-tt/Cn,Bo=P.y+Y/Cn,Tn=((Eo-_n)*tt-(Bo-kn)*Y)/(R*tt-G*Y);B=_n+R*Tn-_.x,I=kn+G*Tn-_.y;const Pn=B*B+I*I;if(Pn<=2)return new F(B,I);q=Math.sqrt(Pn/2)}else{let xt=!1;R>Number.EPSILON?Y>Number.EPSILON&&(xt=!0):R<-Number.EPSILON?Y<-Number.EPSILON&&(xt=!0):Math.sign(G)===Math.sign(tt)&&(xt=!0),xt?(B=-G,I=R,q=Math.sqrt(mt)):(B=R,I=G,q=Math.sqrt(mt/2))}return new F(B/q,I/q)}const Z=[];for(let _=0,k=O.length,P=k-1,B=_+1;_<k;_++,P++,B++)P===k&&(P=0),B===k&&(B=0),Z[_]=ct(O[_],O[P],O[B]);const X=[];let V,ht=Z.concat();for(let _=0,k=W;_<k;_++){const P=L[_];V=[];for(let B=0,I=P.length,q=I-1,R=B+1;B<I;B++,q++,R++)q===I&&(q=0),R===I&&(R=0),V[B]=ct(P[B],P[q],P[R]);X.push(V),ht=ht.concat(V)}let ot;if(y===0)ot=Ce.triangulateShape(O,L);else{const _=[],k=[];for(let P=0;P<y;P++){const B=P/y,I=f*Math.cos(B*Math.PI/2),q=p*Math.sin(B*Math.PI/2)+m;for(let R=0,G=O.length;R<G;R++){const Y=J(O[R],Z[R],q);ut(Y.x,Y.y,-I),B===0&&_.push(Y)}for(let R=0,G=W;R<G;R++){const Y=L[R];V=X[R];const tt=[];for(let mt=0,he=Y.length;mt<he;mt++){const xt=J(Y[mt],V[mt],q);ut(xt.x,xt.y,-I),B===0&&tt.push(xt)}B===0&&k.push(tt)}}ot=Ce.triangulateShape(_,k)}const Ot=ot.length,Ct=p+m;for(let _=0;_<j;_++){const k=d?J(T[_],ht[_],Ct):T[_];b?(A.copy(z.normals[0]).multiplyScalar(k.x),M.copy(z.binormals[0]).multiplyScalar(k.y),S.copy(w[0]).add(A).add(M),ut(S.x,S.y,S.z)):ut(k.x,k.y,0)}for(let _=1;_<=c;_++)for(let k=0;k<j;k++){const P=d?J(T[k],ht[k],Ct):T[k];b?(A.copy(z.normals[_]).multiplyScalar(P.x),M.copy(z.binormals[_]).multiplyScalar(P.y),S.copy(w[_]).add(A).add(M),ut(S.x,S.y,S.z)):ut(P.x,P.y,u/c*_)}for(let _=y-1;_>=0;_--){const k=_/y,P=f*Math.cos(k*Math.PI/2),B=p*Math.sin(k*Math.PI/2)+m;for(let I=0,q=O.length;I<q;I++){const R=J(O[I],Z[I],B);ut(R.x,R.y,u+P)}for(let I=0,q=L.length;I<q;I++){const R=L[I];V=X[I];for(let G=0,Y=R.length;G<Y;G++){const tt=J(R[G],V[G],B);b?ut(tt.x,tt.y+w[c-1].y,w[c-1].x+P):ut(tt.x,tt.y,u+P)}}}je(),Te();function je(){const _=i.length/3;if(d){let k=0,P=j*k;for(let B=0;B<Ot;B++){const I=ot[B];jt(I[2]+P,I[1]+P,I[0]+P)}k=c+y*2,P=j*k;for(let B=0;B<Ot;B++){const I=ot[B];jt(I[0]+P,I[1]+P,I[2]+P)}}else{for(let k=0;k<Ot;k++){const P=ot[k];jt(P[2],P[1],P[0])}for(let k=0;k<Ot;k++){const P=ot[k];jt(P[0]+j*c,P[1]+j*c,P[2]+j*c)}}s.addGroup(_,i.length/3-_,0)}function Te(){const _=i.length/3;let k=0;Pe(O,k),k+=O.length;for(let P=0,B=L.length;P<B;P++){const I=L[P];Pe(I,k),k+=I.length}s.addGroup(_,i.length/3-_,1)}function Pe(_,k){let P=_.length;for(;--P>=0;){const B=P;let I=P-1;I<0&&(I=_.length-1);for(let q=0,R=c+y*2;q<R;q++){const G=j*q,Y=j*(q+1),tt=k+B+G,mt=k+I+G,he=k+I+Y,xt=k+B+Y;Qe(tt,mt,he,xt)}}}function ut(_,k,P){l.push(_),l.push(k),l.push(P)}function jt(_,k,P){Wt(_),Wt(k),Wt(P);const B=i.length/3,I=v.generateTopUV(s,i,B-3,B-2,B-1);qt(I[0]),qt(I[1]),qt(I[2])}function Qe(_,k,P,B){Wt(_),Wt(k),Wt(B),Wt(k),Wt(P),Wt(B);const I=i.length/3,q=v.generateSideWallUV(s,i,I-6,I-3,I-2,I-1);qt(q[0]),qt(q[1]),qt(q[3]),qt(q[1]),qt(q[2]),qt(q[3])}function Wt(_){i.push(l[_*3+0]),i.push(l[_*3+1]),i.push(l[_*3+2])}function qt(_){n.push(_.x),n.push(_.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return Ir(e,s,t)}static fromJSON(t,e){const s=[];for(let n=0,r=t.shapes.length;n<r;n++){const o=e[t.shapes[n]];s.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ms[i.type]().fromJSON(i)),new ai(s,t.options)}}const Lr={generateTopUV:function(a,t,e,s,i){const n=t[e*3],r=t[e*3+1],o=t[s*3],l=t[s*3+1],h=t[i*3],c=t[i*3+1];return[new F(n,r),new F(o,l),new F(h,c)]},generateSideWallUV:function(a,t,e,s,i,n){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[s*3],c=t[s*3+1],u=t[s*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[n*3],y=t[n*3+1],x=t[n*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new F(r,1-l),new F(h,1-u),new F(d,1-p),new F(m,1-x)]:[new F(o,1-l),new F(c,1-u),new F(f,1-p),new F(y,1-x)]}};function Ir(a,t,e){if(e.shapes=[],Array.isArray(a))for(let s=0,i=a.length;s<i;s++){const n=a[s];e.shapes.push(n.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class hi extends pt{constructor(t=[new F(0,-.5),new F(.5,0),new F(0,.5)],e=12,s=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:i},e=Math.floor(e),i=D(i,0,Math.PI*2);const n=[],r=[],o=[],l=[],h=[],c=1/e,u=new g,d=new F,f=new g,p=new g,m=new g;let y=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:y=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-y,f.z=x*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:y=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-y,f.z=x*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let v=0;v<=e;v++){const w=s+v*c*i,b=Math.sin(w),z=Math.cos(w);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*b,u.y=t[M].y,u.z=t[M].x*z,r.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),o.push(d.x,d.y);const A=l[3*M+0]*b,S=l[3*M+1],C=l[3*M+0]*z;h.push(A,S,C)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){const b=w+v*t.length,z=b,M=b+t.length,A=b+t.length+1,S=b+1;n.push(z,M,S),n.push(A,S,M)}this.setIndex(n),this.setAttribute("position",new H(r,3)),this.setAttribute("uv",new H(o,2)),this.setAttribute("normal",new H(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.points,t.segments,t.phiStart,t.phiLength)}}class li extends pt{constructor(t=1,e=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:i};const n=t/2,r=e/2,o=Math.floor(s),l=Math.floor(i),h=o+1,c=l+1,u=t/o,d=e/l,f=[],p=[],m=[],y=[];for(let x=0;x<c;x++){const v=x*d-r;for(let w=0;w<h;w++){const b=w*u-n;p.push(b,-v,0),m.push(0,0,1),y.push(w/o),y.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){const w=v+h*x,b=v+h*(x+1),z=v+1+h*(x+1),M=v+1+h*x;f.push(w,b,M),f.push(b,z,M)}this.setIndex(f),this.setAttribute("position",new H(p,3)),this.setAttribute("normal",new H(m,3)),this.setAttribute("uv",new H(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.widthSegments,t.heightSegments)}}class ci extends pt{constructor(t=1,e=32,s=16,i=0,n=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:i,phiLength:n,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));const l=Math.min(r+o,Math.PI);let h=0;const c=[],u=new g,d=new g,f=[],p=[],m=[],y=[];for(let x=0;x<=s;x++){const v=[],w=x/s;let b=0;x===0&&r===0?b=.5/e:x===s&&l===Math.PI&&(b=-.5/e);for(let z=0;z<=e;z++){const M=z/e;u.x=-t*Math.cos(i+M*n)*Math.sin(r+w*o),u.y=t*Math.cos(r+w*o),u.z=t*Math.sin(i+M*n)*Math.sin(r+w*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),y.push(M+b,1-w),v.push(h++)}c.push(v)}for(let x=0;x<s;x++)for(let v=0;v<e;v++){const w=c[x][v+1],b=c[x][v],z=c[x+1][v],M=c[x+1][v+1];(x!==0||r>0)&&f.push(w,b,M),(x!==s-1||l<Math.PI)&&f.push(b,z,M)}this.setIndex(f),this.setAttribute("position",new H(p,3)),this.setAttribute("normal",new H(m,3)),this.setAttribute("uv",new H(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ui extends pt{constructor(t=1,e=.4,s=12,i=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:i,arc:n},s=Math.floor(s),i=Math.floor(i);const r=[],o=[],l=[],h=[],c=new g,u=new g,d=new g;for(let f=0;f<=s;f++)for(let p=0;p<=i;p++){const m=p/i*n,y=f/s*Math.PI*2;u.x=(t+e*Math.cos(y))*Math.cos(m),u.y=(t+e*Math.cos(y))*Math.sin(m),u.z=e*Math.sin(y),o.push(u.x,u.y,u.z),c.x=t*Math.cos(m),c.y=t*Math.sin(m),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(p/i),h.push(f/s)}for(let f=1;f<=s;f++)for(let p=1;p<=i;p++){const m=(i+1)*f+p-1,y=(i+1)*(f-1)+p-1,x=(i+1)*(f-1)+p,v=(i+1)*f+p;r.push(m,y,v),r.push(y,x,v)}this.setIndex(r),this.setAttribute("position",new H(o,3)),this.setAttribute("normal",new H(l,3)),this.setAttribute("uv",new H(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fi extends pt{constructor(t=new Ki(new g(-1,-1,0),new g(-1,1,0),new g(1,1,0)),e=64,s=1,i=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:i,closed:n};const r=t.computeFrenetFrames(e,n);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new g,l=new g,h=new F;let c=new g;const u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new H(u,3)),this.setAttribute("normal",new H(d,3)),this.setAttribute("uv",new H(f,2));function m(){for(let w=0;w<e;w++)y(w);y(n===!1?e:0),v(),x()}function y(w){c=t.getPointAt(w/e,c);const b=r.normals[w],z=r.binormals[w];for(let M=0;M<=i;M++){const A=M/i*Math.PI*2,S=Math.sin(A),C=-Math.cos(A);l.x=C*b.x+S*z.x,l.y=C*b.y+S*z.y,l.z=C*b.z+S*z.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+s*l.x,o.y=c.y+s*l.y,o.z=c.z+s*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let w=1;w<=e;w++)for(let b=1;b<=i;b++){const z=(i+1)*(w-1)+(b-1),M=(i+1)*w+(b-1),A=(i+1)*w+b,S=(i+1)*(w-1)+b;p.push(z,M,S),p.push(M,A,S)}}function v(){for(let w=0;w<=e;w++)for(let b=0;b<=i;b++)h.x=w/e,h.y=b/i,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fi(new Ms[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");const hn=10.5,ln=240*hn,cn=7.8,Er=12.613,Br=5.6,Nr=[2.696,8.955,15.171],Cs=16.4,He=Cs+.42,Rr={yaw:80},di=36/2,Dr=18,un=Math.PI*2,Or=(a,t=0,e=1)=>Math.max(t,Math.min(a,e)),Wr=(a,t,e)=>{const s=Or((e-a)/(t-a));return s*s*(3-2*s)};function Yt(a){let t=a>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const qr=new g(1.495,3.398,1.806),Vr=new g(-4.94,2.422,-2.81),Ur=new se(-.089,-2.219,0,"YXZ"),Jr=2.128,Zr=1.362,fn=new g(.092*Jr,.343*Zr,.028).clone().applyEuler(Ur).add(Vr);fn.z+=Br,new Oe([fn,new g(-5.78,3.31,3.48),new g(-5.11,3.86,5.36),new g(-3.73,3.58,1.78),new g(-3.34,2.69,-2.62),new g(-.57,2.97,-4.22),new g(2.95,3.63,-2.58),new g(4.52,4.26,3.52),new g(4.75,5.33,10.83),new g(2.57,7.53,15.41),new g(-2.73,7.51,13.76),new g(-4.18,4.89,7.2),new g(-3.35,3.07,.15),new g(.36,2.48,-2.11),new g(2.61,3.66,-.38),qr],!1,"centripetal");function U(a,t,e,s,i,n){return Object.freeze({name:a,kind:t,seed:e,wall:s,roof:i,accent:n})}const dn=Object.freeze([U("苍海市","metro",1061,14479356,4811420,5490906),U("碧湾新都","metro",1171,13366506,3506067,16755544),U("潮鸣中央港","metro",1217,15133431,5400994,15688273),U("星汐都会","metro",1423,15066100,7039143,8906218),U("琉璃海港城","metro",1549,12839167,4026787,15978617),U("汐见町","town",2017,16774101,14111810,3571622),U("白鸥浦","town",2081,16776954,3433898,6140616),U("风铃海岸","town",2137,16181962,4491395,16746342),U("晴岚镇","town",2203,16773085,6651832,14969187),U("琥珀岬","town",2371,16768675,11553846,4822194),U("蓝鲸坡","town",2437,15202047,3429783,15246140),U("珊瑚原","town",2503,16769228,14966350,4306358),U("浅夏湾","town",2621,14940141,2590615,15964510),U("云塔镇","town",2711,16446207,8415133,7641808),U("听涛驿","town",2801,15330528,5072522,15121236),U("蟹壳浜","village",3001,12948584,10172461,16759891),U("鱼灯村","village",3109,11172696,3430777,15817020),U("拾贝里","village",3217,14203017,5273990,6936774),U("盐风澳","village",3313,14730655,7493730,5021872),U("礁石津","village",3407,11436128,4412273,15241302),U("萤火坞","village",3511,11768418,3633268,16504937),U("归帆屿","village",3631,13544316,10897464,4562628),U("浪花渡","village",3727,14924682,3232903,15962452),U("芦苇滩","village",3821,13149048,6386257,16111763),U("浮标岬","village",3911,13144690,6115949,15096379)]),Hr=\`
#ifdef GLASS
uniform vec3 uWipe;
uniform float uSpeed;
float clearedPane(vec2 xy) {
  vec2 arm=vec2(.91-abs(xy.x),xy.y-2.016);
  float a=atan(arm.x,arm.y);
  float stroke=acos(clamp((a-.038)/.389,-1.,1.))*.159154943;
  float last=min(fract(1.+uWipe.x-stroke*uWipe.y),fract(1.+uWipe.x-(1.-stroke)*uWipe.y));
  float fan=smoothstep(.31,.356,length(arm))*(1.-smoothstep(.902,.927,length(arm)));
  fan*=1.-smoothstep(.383,.399,abs(a-.038));
  return fan*(1.-smoothstep(.034,.87-.41*uRain,last/max(.5,uWipe.z)));
}
vec3 glassBeads(vec2 p,float scale,float load) {
  vec2 uv=p*scale;
  vec2 index2=floor(uv);
  float seq=hash21(index2+.792);
  float r=hash21(index2+10.77);
  float phase=fract(seq+uTime*(.18+.34*r));
  vec2 center=.25+.5*vec2(r,hash21(index2+3.3));
  center.y-=.134*smoothstep(.35,.91,phase);
  vec2 q=(fract(uv)-center)*vec2(1.,.84);
  float radius=(.10+.17*seq)*smoothstep(0.,.21,phase)*(1.-smoothstep(.84,1.,phase));
  float aa=max(.023,.56*fwidth(uv.x)+.22*fwidth(uv.y));
  float bead=(1.-smoothstep(radius-aa,radius+aa,length(q)))*smoothstep(.0,.16,radius)
    *smoothstep(.0,.13,load-r*.86);
  float pin=1.-smoothstep(.0,.15+aa,length(q-vec2(-.05,.073)));
  return vec3(bead,bead*pin,bead*smoothstep(-.02,.15,-q.y));
}
void wetPane(inout vec3 rgb,inout float alpha,float side,float dist){
  if(uRain<.012 || dist>54.) return;
  vec2 p=vec2(mix(vLocal.x,vLocal.z,side),vLocal.y);
  float nearPane=1.-smoothstep(23.,54.,dist);
  float fresh=(1.-side)*clearedPane(p);
  float load=smoothstep(.017,.37,uRain)*nearPane*(1.-fresh);
  vec3 beads=glassBeads(p,10.4,load);
  if(uPaintDetail>.31)beads+=glassBeads(p+2.17,17.8,load*.86)*.68;
  // 行车产生的侧向气流将水珠拉成长线，速度降低后水痕逐渐竖直。
  float gutter=p.x+p.y*side*uSpeed*.88;
  float wobble=.019*sin(p.y*14.8+uTime*1.7+gutter*8.)+.008*sin(gutter*21.+p.y*43.);
  float lane=(gutter+wobble)*5.9;
  float bias=hash21(vec2(floor(lane),.418));
  float run=fract(.54*p.y+uTime*(.39+.53*bias)+bias);
  float aa=max(.014,.41*fwidth(lane));
  float trail=(1.-smoothstep(.042-aa,.079+aa,abs(fract(lane)-.5)))*smoothstep(.32,.59,bias)
   *smoothstep(.0,.054,run)*(1.-smoothstep(.064,.81,run))*load*smoothstep(.29,.89,uRain);
  float body=beads.x+.87*trail;
  rgb*=1.-.28*body-.093*load;
  rgb+=vec3(.69,.865,1.)*(.62*beads.y+.22*beads.z+.45*trail+.067*load)*(.68+.32*uDay);
  alpha=clamp(alpha+.25*body+.095*load-.105*fresh*nearPane, .054,.97);
}
#endif
\`,Gr=\`
#ifdef PLAYER_COAT
varying vec3 vCoach;
uniform vec3 uPaintOrigin;
uniform float uPaintAge,uCoatWeight;

float goldLine(float x,float w){
  float aa=max(.0004,.62*fwidth(x));
  return 1.-smoothstep(w-aa,w+aa,abs(x));
}
float giltStar(vec2 p,float r){
  vec2 q=abs(p)/r;
  float d=max(q.x,q.y*.79)+2.41*min(q.x,q.y*.79);
  float aa=max(.031,.52*fwidth(d));
  return 1.-smoothstep(1.-aa,1.+aa,d);
}

// 两条相反的涡流夹着一线暖色。漆纹和金箔颗粒都在车身局部坐标里。
vec3 blueHour(vec2 p,vec3 n,float bands,float rim,float stripe,float roof){
  float bay=floor((p.x+.35)/4.205);
  float x=mod(p.x+.35,4.205);
  float offset=hash21(vec2(bay,1.319));
  vec2 curl=vec2(x-1.43-.46*offset,p.y-1.268-.064*cos(bay));
  vec2 bend=curl*vec2(.711,1.34);
  float turn=5.65*pow(1.-smoothstep(.025,1.127,length(bend)),1.77);
  float s=sin(turn),c=cos(turn);
  vec2 q=(mat2(c,s,-s,c)*bend-bend)/vec2(.711,1.34)+p;
  float eddy=.127*sin(q.x*1.81+q.y*.86)+.071*sin(q.x*3.42-q.y*1.46);
  vec2 uv=vec2(q.x,q.y+eddy);
  vec2 brush=loadedBrush(uv*vec2(3.64,16.9));
  float ridge=sin(uv.y*32.7+uv.x*1.34+2.1*brush.x);
  float light=.21+.19*ridge+.63*brush.x+.19*brush.y;
  light+=.36*noise2(uv*vec2(.822,4.783))+.12*sin(uv.y*15.2);
  vec3 dark=vec3(.016,.039,.153);
  vec3 blue=mix(dark,vec3(.056,.183,.479),smoothstep(.106,.574,light));
  blue=mix(blue,vec3(.171,.484,.735),.898*smoothstep(.52,.992,light));
  blue+=vec3(.043,.104,.164)*brush.y;
  float wave=p.y-(1.268+.113*sin(1.704*p.x-.35)+.078*sin(2.807*p.x+.5));
  float braid=goldLine(wave+.021*brush.x,.009)*smoothstep(.42,.98,cos(.68*p.x));
  vec3 leaf=mix(vec3(.776,.364,.053),vec3(1.,.837,.294),
      clamp(.638+brush.x*.767+.147*ridge+.088*sin(uv.x*16.),0.,1.));
  vec3 gilt=mix(leaf,vec3(1.,.968,.675),.34*brush.y+.12*rim);
  // 主金带内嵌暗蓝细缝，沿车门、转角、尾车连续延伸。
  float waist=abs(p.y-1.791);
  float hollow=goldLine(waist-.108,.017);
  float line=goldLine(p.y-1.535,.017)+goldLine(p.y-1.582,.008)
    +goldLine(p.y-3.282,.018)+goldLine(p.y-3.315,.006)+goldLine(p.y-.993,.012);
  float foil=max(stripe*(1.-.956*hollow),min(1.,line+braid)*(1.-roof));
  vec3 paint=mix(blue,gilt,foil);
  // 各车窗之间星芒的大小与偏心圆环分别变化，星位始终贴着钣金。
  float upper=step(2.59,p.y);
  float span=mix(1.362,1.933,upper);
  float id=floor((p.x+.031)/span);
  float seed=hash21(vec2(id,upper+5.13));
  vec2 d=vec2(mod(p.x+.031,span)-span*(.39+seed*.22),
    p.y-mix(1.284+.064*cos(id*3.94),3.467+.023*sin(id*2.8),upper));
  float r=(.061+.104*seed)*(1.-.358*upper);
  float distanceToStar=length(d);
  float phi=atan(d.y,d.x+.00001);
  float halo=1.-smoothstep(.25*r,2.03*r,distanceToStar);
  float flank=distanceToStar-(1.314+.081*sin(4.*phi+id))*r;
  float broken=goldLine(flank,.012)*(.64+.36*sin(phi+id));
  float disc=1.-smoothstep(.37*r,.84*r,distanceToStar);
  float crossStar=giltStar(d,r);
  float star=max(mix(crossStar,disc,step(.45,seed)),broken*.84);
  float sparkle=giltStar(d,.59*r);
  float pulse=.926+.074*sin(1.46*uTime+id*13.);
  float sweepGold=mod(uTime,29.7)*13.6-2.;
  float starPulse=1.-smoothstep(.15,2.14,abs(vCoach.z-sweepGold-.74*upper));
  paint+=vec3(1.,.776,.273)*starPulse*(.87*star+.49*halo+.58*sparkle);
  float night=1.-uDay;
  float a=clamp(star+.25*halo+.1*brush.x*halo,0.,1.)*(1.-stripe);
  paint=mix(paint,mix(gilt,vec3(1.,.967,.712),sparkle),a);
  vec2 dustUV=p*vec2(4.776,5.665);
  vec2 cell=floor(dustUV);
  float fleck=hash21(cell+23.);
  vec2 speck=fract(dustUV)-vec2(.2+.6*hash21(cell+.93),.2+.6*hash21(cell));
  float dust=giltStar(speck,.148)*step(.828,fleck)*(1.-stripe);
  paint=mix(paint,gilt,dust);
  float exposure=.738+.294*bands+.058*n.y;
  paint*=exposure*mix(vec3(.63,.682,.81),vec3(1.),uDay);
  paint+=vec3(.013,.041,.095)*rim;
  // 金箔有微弱的余辉。夜里仍能读出蓝色暗面，不盖过车灯。
  paint+=night*(vec3(.014,.026,.061)*(1.-foil)
    +vec3(1.,.694,.198)*(.148*foil+.24*a+.104*halo+.201*dust)*pulse);
  return paint;
}

vec3 revealLivery(vec3 base,vec3 n,float bands,float rim){
  if(uPaintAge<0. || uCoatWeight<=.0)return base;
  float stripe=1.-step(.25,abs(vKind-11.));
  float enamel=1.-step(.25,abs(vKind-13.));
  float top=1.-step(.25,abs(vKind-18.));
  if(stripe+enamel+top<.5)return base;
  vec3 d=vCoach-uPaintOrigin;
  float dist=length(d*vec3(1.28,1.18,1.));
  // 从星星接触的曲面向四周铺色，近处较慢，越过首节后加快。
  float radius=uPaintAge*(1.28+.151*uPaintAge);
  vec2 plane=vCoach.zy;
  if(abs(n.z)>.688)plane=vCoach.xy+vec2(.46,0.)*vCoach.z;
  if(abs(n.y)>.69)plane=vec2(vCoach.z,3.9+vCoach.x);
  float grain=noise2(plane*vec2(2.42,11.));
  float fringe=noise2(plane*vec2(9.,51.));
  float edge=radius-dist+smoothstep(.02,.92,dist)*(.62*grain+.204*fringe-.43);
  float amount=smoothstep(-.145,.167,edge)*smoothstep(.0,.124,uPaintAge);
  if(amount<.001 && edge<-.54)return base;
  vec3 wet=blueHour(plane,n,bands,rim,stripe,top);
  // 车头落点保留从画里飞来的四角星，特写和日常运行都在原位。
  if(dist<.398){
    vec2 mark=d.zy;
    float orbit=length(mark);
    float aura=1.-smoothstep(.028,.259,orbit);
    float crossLight=giltStar(mark,.152);
    float catchLight=giltStar(mark,.081);
    float rimGold=goldLine(orbit-.176-.012*sin(30.*mark.y-8.*mark.x),.008);
    float twinkle=.74+.26*sin(1.6*uTime);
    vec3 leaf=mix(vec3(1.,.745,.15),vec3(1.,.999,.816),catchLight);
    wet=mix(wet,vec3(.019,.082,.247),aura*.98);
    wet=mix(wet,leaf,max(crossLight,.88*rimGold));
    wet+=vec3(1.,.762,.26)*aura*twinkle*(.191+.17*(1.-uDay));
  }
  float trail=1.-smoothstep(.0,.61,abs(edge+.017));
  float lip=goldLine(edge+.016,.017+.044*fringe);
  vec3 result=mix(base,wet,amount);
  result+=vec3(1.,.658,.138)*(.31*trail+lip*.877)*smoothstep(0.,.22,uPaintAge);
  return mix(base,result,uCoatWeight);
}
#endif
\`,$r=\`

vec2 pigment(vec2 p){
  float brushWidth=max(fwidth(p.x),fwidth(p.y));
  vec2 q=p;
  q.y+=.37*sin(q.x*1.18+.37*q.y)+.09*sin(q.x*2.7);
  q.x+=floor(q.y)*.688;
  vec2 id=floor(q);
  float s=hash21(id);
  vec2 uv=fract(q)-.5;
  uv.y+=uv.x*(s-.5)*.65;
  float clump=.5+uv.y*.079+.05*cos(uv.x*7.+s*19.);
  float stripe=sin(uv.y*17.+uv.x*2.+s*31.);
  float h=1.-smoothstep(.19,clump,length(uv*vec2(.81,1.03)));
  float tip=h*(.58+.42*sin(2.7*uv.y+1.33));
  float ridges=h*(.54*stripe+.31*cos(uv.y*31.+s*2.8));
  float weight=1.-smoothstep(.46,1.9,brushWidth);
  float light=(s-.5)*.65+.24*tip+uv.y*h*.91+.088*ridges;
  return vec2((light-.1)*weight,tip*weight);
}
vec2 loadedBrush(vec2 p){
  vec2 brush=pigment(p);
  if(uPaintDetail>1.5)brush=brush*.81+.29*pigment(p*vec2(1.671,2.017)+3.846);
  return brush;
}

vec3 oilSurface(vec3 base,vec3 normal,vec3 eye,float rim){
  vec2 uv=vLocal.zy+vec2(.36,-.31)*vLocal.x;
  if(abs(normal.z)>.68)uv=vLocal.xy+vec2(.2,.16)*vLocal.z;
  if(abs(normal.y)>.72)uv=vLocal.zx;
  float slant=.059*sin(uv.x*.536+uv.y*2.3);
  vec2 paint=loadedBrush(vec2(uv.x,uv.y+slant)*vec2(2.48,10.7));
  float flick=paint.x;
  float facing=.47+.53*dot(normal,uMoon);
  vec3 lapis=vec3(.029,.071,.216);
  vec3 cobalt=vec3(.102,.259,.529);
  vec3 gold=vec3(1.,.793,.267);
  vec3 value=base;
  #ifdef INK
    value=mix(lapis*.53,vec3(.106,.190,.31),.32+.27*flick);
  #elif defined(RIDER)
    vec3 silhouette=mix(vec3(.071,.088,.163),vec3(.239,.221,.226),
      smoothstep(.05,.86,dot(vColor,vec3(.21,.71,.08))));
    value=silhouette+vec3(.124,.108,.06)*flick+gold*rim*.17;
  #elif defined(CABIN)
    value=mix(base*vec3(.872,.735,.61),vec3(.92,.635,.19),.12+.19*paint.y);
  #elif defined(GLASS)
    float reflected=dot(reflect(-eye,normal),uMoon);
    float candle=smoothstep(.55,.78,base.r);
    vec3 pane=mix(lapis,vec3(.928,.581,.124),candle);
    pane=mix(pane,vec3(1.,.903,.491),candle*smoothstep(1.9,3.,vLocal.y));
    value=mix(base,pane,.73)+flick*vec3(.156,.123,.089);
    value+=gold*pow(max(0.,reflected),121.)*.44;
  #elif defined(CABLE)
    value=vec3(.075,.124,.236)+.124*facing*vColor;
  #elif defined(PLANTS)
    value=mix(vec3(.02,.054,.184),vec3(.067,.203,.348),.25+.45*facing+.27*paint.x);
  #else
    float tone=dot(vColor,vec3(.26,.63,.11));
    vec3 shade=mix(lapis,cobalt,.17+.76*tone);
    vec3 light=mix(vec3(.093,.214,.445),vec3(.711,.823,.872),tone*tone);
    float broad=.42+.24*facing+.16*normal.y+.14*smoothstep(.21,.42,base.b);
    value=mix(shade,light,broad)+vec3(.079,.133,.168)*flick;
    float white=smoothstep(.74,.939,tone);
    value+=white*vec3(.094,.118,.124);
    float red=smoothstep(.21,.58,vColor.r-max(vColor.g,vColor.b));
    if(abs(vKind-11.)<.3)red=1.;
    value=mix(value,mix(vec3(.472,.057,.094),vec3(.991,.179,.072),.28+.48*facing+.43*flick),red);
    if(abs(vKind-10.)<.25)value=gold*(.83+.23*facing+.13*flick)+vec3(.145,.083,.12)*rim;
    if(abs(vKind-2.)<.25 || abs(vKind-31.)<.25 || abs(vKind-9.)<.25)
      value=mix(gold,vec3(1.,.987,.679),.38+.28*flick+.29*rim);
    // Signal 是原色涂装，石墨灰贯通折棚也使用它。
    if(abs(vKind-6.)<.25)value=vColor*vec3(.753,.808,.921)+vec3(.025,.031,.071)*flick;
    if(abs(vKind-5.)<.25)value=mix(vec3(.406,.809,.99),gold,.49+.43*flick);
    value+=vec3(.087,.123,.142)*paint.y*(.37+.45*tone);
    value+=rim*vec3(.072,.104,.143);
    if(vP.y<-.14 && abs(vKind-10.)>.26)
      value=mix(value,lapis,.247+.55*smoothstep(.15,2.75,-vP.y));
  #endif
  return value;
}
\`,Ge=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(a=>new de(...a)),_s=Rr.yaw*Math.PI/180;new g(-Math.sin(_s),0,Math.cos(_s)),new g(-Math.cos(_s),0,-Math.sin(_s));const pn=\`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,\${.34},\${1.07});
}
\`,mn=\`
uniform vec2 uChart;
\${pn}
const vec3 front=vec3(-.984807753,0.,.173648178);
const vec3 across=vec3(-.173648178,0.,-.984807753);
// 竖屏中缩短涡心纵轴，让螺旋保持圆润，也为天顶和海天线留出舒展的云带。
float spiralScale(){
  return clamp(uChart.x/(uChart.y*1.61),.408,1.18);
}
vec3 vaultRay(vec2 st){
  vec2 d=(st-vec2(.622,.544))*uChart;
  return normalize(front+across*d.x-vec3(0.,d.y,0.));
}
vec2 vaultUV(vec3 ray){
  return vec2(.622,.544)+vec2(dot(ray,across),-ray.y)/(max(.23,dot(front,ray))*uChart);
}
\`;\`\${mn}\${Ge.length}\${Ge.length}\`;const xn=\`
uniform vec4 uPassage;
uniform float uSectionZ;
const float gapCenter=3.9;
float riftWidth(float z,float side){
  float q=z-uSectionZ;
  return uPassage.x*(53.5+3.7*sin(q*.063+side*1.13)+2.2*cos(q*.123-side*.58)
    +1.07*sin(.317*q+side*3.52)+.27*sin(.95*q));
}
float riftEdge(vec2 point){
  float x=point.x-gapCenter;
  return abs(x)-riftWidth(point.y,sign(x));
}
\`,Xr=\`
// 两列交叉焦散线。投影沿日照方向偏移，沙床、珊瑚和游鱼共享同一组折光。
float caustics(vec3 p){
  vec2 q=p.xz-vec2(0.,uSectionZ)-p.y*uLight.xz/max(.42,uLight.y);
  q*=2.55;
  float a=.87*uTime;
  vec2 drift=vec2(sin(q.y*.74+a)+.39*cos(q.x*1.24-a*.96),
                  cos(q.x*.38-a)+.52*sin(q.y+a*.39));
  vec2 f=q+drift*1.37;
  float v=sin(f.x)+.77*sin(f.y)+.73*cos(f.x-f.y+a*.72);
  float aa=min(.24,.45*fwidth(v));
  return (1.-smoothstep(.018,.154+aa,abs(v)))*(.98-aa*3.);
}
\`,$e=new g;function gt(a,t,e,s,i,n){const r=2*Math.PI*i/4,o=Math.max(n-2*i,0),l=Math.PI/4;$e.copy(t),$e[s]=0,$e.normalize();const h=.5*r/(r+o),c=1-$e.angleTo(a)/l;return Math.sign($e[e])===1?c*h:o/(r+o)+h+h*(1-c)}class pi extends ne{constructor(t=1,e=1,s=1,i=2,n=.1){const r=i*2+1;if(n=Math.min(t/2,e/2,s/2,n),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:n},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new g,h=new g,c=new g(t,e,s).divideScalar(2).subScalar(n),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new g,y=.5/r;for(let x=0,v=0;x<u.length;x+=3,v+=2)switch(l.fromArray(u,x),h.copy(l),h.x-=Math.sign(h.x)*y,h.y-=Math.sign(h.y)*y,h.z-=Math.sign(h.z)*y,h.normalize(),u[x+0]=c.x*Math.sign(l.x)+h.x*n,u[x+1]=c.y*Math.sign(l.y)+h.y*n,u[x+2]=c.z*Math.sign(l.z)+h.z*n,d[x+0]=h.x,d[x+1]=h.y,d[x+2]=h.z,Math.floor(x/p)){case 0:m.set(1,0,0),f[v+0]=gt(m,h,"z","y",n,s),f[v+1]=1-gt(m,h,"y","z",n,e);break;case 1:m.set(-1,0,0),f[v+0]=1-gt(m,h,"z","y",n,s),f[v+1]=1-gt(m,h,"y","z",n,e);break;case 2:m.set(0,1,0),f[v+0]=1-gt(m,h,"x","z",n,t),f[v+1]=gt(m,h,"z","x",n,s);break;case 3:m.set(0,-1,0),f[v+0]=1-gt(m,h,"x","z",n,t),f[v+1]=1-gt(m,h,"z","x",n,s);break;case 4:m.set(0,0,1),f[v+0]=1-gt(m,h,"x","y",n,t),f[v+1]=1-gt(m,h,"y","x",n,e);break;case 5:m.set(0,0,-1),f[v+0]=gt(m,h,"x","y",n,t),f[v+1]=1-gt(m,h,"y","x",n,e);break}}static fromJSON(t){return new pi(t.width,t.height,t.depth,t.segments,t.radius)}}const Xe=[0,Math.PI/2,0],st=[0,0,0],Kt=a=>new g(...a);var Tt=(a=>(a[a.Paint=0]="Paint",a[a.Metal=1]="Metal",a[a.Lamp=2]="Lamp",a[a.Window=3]="Window",a[a.Grass=4]="Grass",a[a.Foam=5]="Foam",a[a.Signal=6]="Signal",a[a.Pearl=7]="Pearl",a[a.Foliage=8]="Foliage",a[a.Neon=9]="Neon",a[a.Fish=10]="Fish",a[a.Livery=11]="Livery",a[a.SnowCap=12]="SnowCap",a[a.Enamel=13]="Enamel",a[a.DetailInk=14]="DetailInk",a[a.Cirrus=15]="Cirrus",a[a.Cloudlet=16]="Cloudlet",a[a.WindowBead=17]="WindowBead",a[a.Roof=18]="Roof",a[a.Platform=19]="Platform",a[a.Flag=20]="Flag",a[a.Linen=21]="Linen",a[a.Chrome=22]="Chrome",a[a.Timber=23]="Timber",a[a.Plaster=24]="Plaster",a[a.Tile=25]="Tile",a[a.Whale=26]="Whale",a[a.SeaStone=27]="SeaStone",a[a.SteelSkin=28]="SteelSkin",a[a.Eye=29]="Eye",a[a.BlackIron=30]="BlackIron",a[a.Amber=31]="Amber",a))(Tt||{});const yn=\`
uniform float uTime, uTravel, uDay, uDusk, uCover, uRain, uSnow;
uniform float uLit, uEmber, uBow, uMirror, uInkWeight;
uniform vec3 uSun, uLight, uStrike;
uniform float uDeck, uIce, uPack, uPlankton;
uniform vec4 uRailArc;
uniform vec4 uTraffic;
uniform vec2 uHarbor;
uniform float uMistRange, uStarTime, uPaintDetail;
uniform vec4 uOil;
uniform vec3 uMoon;
\${xn}
const float returnX = \${cn.toFixed(3)};
float ghostLamp(vec3 pos) {
  if (uTraffic.z<=0.) return 1.;
  float range = 1.-smoothstep(2.,20.,abs(pos.z-uTraffic.x+6.));
  float beat = sin(13.1*uTime+pos.x)*.58+sin(7.3*uTime+pos.z-uTravel)*.42;
  return 1.-.67*uTraffic.z*range*smoothstep(.12,.71,beat);
}
uniform vec4 uCloudFlash;
uniform vec2 uWind, uFlow, uWet;
uniform float uCloudShade, uGlints;
uniform sampler2D uShade;
float sat(float x) { return clamp(x, 0., 1.); }
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash21(i), hash21(i+vec2(1,0)), f.x),
             mix(hash21(i+vec2(0,1)), hash21(i+vec2(1,1)), f.x), f.y);
}
// 雾层中心靠近驾驶室，避免竖屏远摄时车头也被完全吞没。
vec3 harborAir(vec3 dir){
  float height=smoothstep(-.31,.41,dir.y);
  vec3 low=mix(vec3(.114,.178,.253),vec3(.462,.593,.667),uDay);
  vec3 high=mix(vec3(.037,.064,.138),vec3(.252,.337,.451),uDay);
  vec2 p=dir.xz*3.4+dir.y*vec2(4.1,12.6)-uFlow*.003;
  float veil=noise2(p)*.62+noise2(p*2.43+uTime*.057)*.38;
  vec3 haze=(mix(low,high,height)+vec3(.075,.094,.099)*(veil-.32))*(.81-.24*uDay);
  return haze+vec3(.44,.53,.73)*uCloudFlash.w*exp(-16.*dot(dir-uCloudFlash.xyz,dir-uCloudFlash.xyz));
}
vec3 harborMist(vec3 painted,vec3 pos){
  if(uHarbor.x<.001)return painted;
  vec3 ray=pos-cameraPosition;
  float range=distance(pos,mix(cameraPosition,vec3(3.1,2.24,0.),.79));
  vec2 p=(pos.xz-vec2(0.,uTravel)-uFlow*.18)*vec2(.087,.044);
  float eddy=noise2(p+pos.y*.065);
  float bank=(1.-smoothstep(.0,4.,abs(pos.y-.48)))*(.07+.16*eddy);
  float veil=pow(smoothstep(5.2,uMistRange,range),1.74);
  veil+=smoothstep(3.,22.,range)*(1.-veil)*(bank+.09*eddy);
  float wash=dot(painted,vec3(.25,.62,.13));
  vec3 cool=mix(painted,vec3(.81,.94,1.074)*wash,.33);
  cool*=mix(.91-.27*uDay,1.,smoothstep(.54,1.,max(painted.r,painted.g)));
  return mix(painted,mix(cool,harborAir(normalize(ray)),veil),uHarbor.x);
}
float precipitation() { return sat(uRain+uSnow); }
float gloom() {
  return sat(smoothstep(.52,1.,uCover)*.41 + uDeck*.14 + precipitation()*.45);
}
float weatherFog(float dist) {
  float path = max(0.,dist-length(cameraPosition.xz)-5.);
  float p = precipitation();
  return 1.-exp(-path*(.002*uDeck + .009*p + .032*p*p));
}
float exposure() { return 1.-.07*uDeck-.24*uRain-.155*uSnow; }
// 模型烘焙的厚度投影随风移动。用海面里程和高度重建光线在云底的落点，轨道与海面共用 2520 米循环。
float cloudAt(vec3 p) {
  float strength = uCloudShade*uDay*(1.-uDeck)*smoothstep(.005,.16,uCover)*smoothstep(-.025,.19,uSun.y);
  if (strength < .004) return 0.;
  vec2 plane = p.xz + uSun.xz*(42.-p.y)/max(.32,uSun.y) - vec2(0.,uTravel) - uFlow*.58;
  vec2 uv = plane/vec2(252.,315.);
  float cover = texture2D(uShade,uv).r;
  float shade = smoothstep(.05,.92,cover);
  return strength*shade*(.72+.28*smoothstep(.12,.57,uCover));
}
vec3 cloudTint(float amount) {
  return mix(vec3(1.),vec3(.631,.765,.924),amount);
}
vec3 hazeColor() {
  vec3 h = mix(vec3(.105,.195,.385), vec3(.67,.905,1.), uDay);
  h = mix(h, vec3(.995,.588,.404), uDusk*.84);
  return mix(h, mix(vec3(.11,.16,.27),vec3(.61,.735,.83),uDay), gloom()*.91);
}
\`;\`
attribute vec4 aRider;
attribute vec4 aRig;
uniform highp sampler2D uRiders;
mat4 readJoint(float id) {
  ivec2 uv = ivec2(int(id)*4,int(aRider.x));
  return mat4(texelFetch(uRiders,uv,0),texelFetch(uRiders,uv+ivec2(1,0),0),
    texelFetch(uRiders,uv+ivec2(2,0),0),texelFetch(uRiders,uv+ivec2(3,0),0));
}
mat4 skinRider() {
  mat4 m = readJoint(aRig.x);
  if (aRig.z>0.) m = m*(1.-aRig.z)+readJoint(aRig.y)*aRig.z;
  return m;
}
\${Dr}\${He.toFixed(4)}\${Cs.toFixed(4)}\`,\`\${yn}\${Xr}\${$r}\${Hr}\${Gr}\${(3*He).toFixed(3)}\${(3*He+Cs).toFixed(3)}\${He}\${Nr.join(",")}\`;const gn=2;function Yr(a,t,e,s){const i=t.surface??"paint",n=new ze(a,e);if(n.name=t.name??i,i==="cable"&&(n.renderOrder=4),(t.shadow??i==="paint")&&n.layers.enable(gn),t.outline??i==="paint"){const r=new ze(a,s);r.name="轮廓",r.renderOrder=1,n.add(r)}return n}function Kr(){const a=new Ys,t=new Ys;return{materials:{paint:a},mesh:(e,s={})=>Yr(e,s,a,t)}}const mi=new ne,jr="门窗与瓦片";function Qr(a,t){const e=new ne;e.setAttribute("tint",new Qs(t.tint,4,!0));const s=new Hi(e,a.materials.paint,t.tint.length/4);return s.instanceMatrix.array.set(t.matrices),s.userData.coreCount=t.coreCount,s.name=jr,s.computeBoundingSphere(),s}const xi=new Map,yi=new Map,to=new g(0,1,0),_e=[1,1,1],vn=a=>a instanceof Ut?a:new Ut().setFromEuler(new se(...a));function eo(a,t,e){const s=a/2,i=t/2,n=Math.min(s,i,e),r=new zs;return r.moveTo(-s+n,-i),r.lineTo(s-n,-i),r.quadraticCurveTo(s,-i,s,-i+n),r.lineTo(s,i-n),r.quadraticCurveTo(s,i,s-n,i),r.lineTo(-s+n,i),r.quadraticCurveTo(-s,i,-s,i-n),r.lineTo(-s,-i+n),r.quadraticCurveTo(-s,-i,-s+n,-i),r.closePath(),r}class Dt{constructor(){zi(this,"pieces",[])}add(t,e,s=st,i=_e,n=st,r=0){const o=new nt().compose(Kt(s),vn(n),Kt(i));return this.pieces.push({geometry:t,transform:o,color:e,fx:r}),this}box(t,e,s,i=0,n=st,r=0){if(i>0){const o=new pi(...e,1,Math.min(i,...e.map(l=>l/2)));return this.add(o,s,t,_e,n,r)}return this.add(mi,s,t,e,n,r)}snowRoof(t,e,s,i=0,n=st){this.box(t,e,s,i,n,18);const r=Math.min(e[1]-.012,.149),o=new g(0,(e[1]-r)*.5-.007,0).applyQuaternion(vn(n)).add(Kt(t));return this.box([o.x,o.y,o.z],[e[0]-.022,r,e[2]-.022],15332863,.049,n,12)}oval(t,e,s,i=12,n=st,r=0){return xi.has(i)||xi.set(i,new ci(1,i,Math.ceil(i*.65))),this.add(xi.get(i),s,t,e,n,r)}rod(t,e,s,i,n=10,r=0,o=s){const l=Kt(e).sub(Kt(t)),h=l.length();if(h<1e-5)return this;yi.has(n)||yi.set(n,new bs(1,1,1,n));const c=o===s?yi.get(n):new bs(o/s,1,1,n),u=Kt(t).lerp(Kt(e),.5);return this.add(c,i,u.toArray(),[s,h,s],new Ut().setFromUnitVectors(to,l.normalize()),r)}tube(t,e,s,i=20,n=7,r=0,o=!1){const l=new Oe(t.map(Kt),o,"centripetal");return this.add(new fi(l,i,e,n,o),s,st,_e,st,r)}lathe(t,e,s,i=st,n=0,r=20){const o=new hi(e.map(l=>new F(...l)),r);return this.add(o,s,t,_e,i,n)}extrude(t,e,s,i,n=0,r=st,o=0){const l=t instanceof zs?t:new zs(t.map(c=>new F(...c))),h=new ai(l,{depth:e,curveSegments:5,bevelEnabled:n>0,bevelSegments:2,bevelSize:n,bevelThickness:n});return h.translate(0,0,-e/2),this.add(h,i,s,_e,r,o)}plate(t,e,s,i,n=st,r=0){return this.extrude(eo(e[0],e[1],s),e[2],t,i,0,n,r)}ring(t,e,s,i,n=st,r=0,o=20){return this.add(new ui(e,s,6,o),i,t,_e,n,r)}takeFacade(t){const e=[],s=[],i=new g;this.pieces=this.pieces.filter(l=>{if(l.geometry!==mi)return!0;const{x:h,y:c,z:u}=i.setFromMatrixScale(l.transform),d=h+c+u-Math.min(h,c,u)-Math.max(h,c,u);return d>=.14||l.fx===3?e.push(l):s.push({piece:l,width:d}),!1});const n=e.length;s.sort((l,h)=>h.width-l.width);for(const l of s)e.push(l.piece);const r=new Float32Array(e.length*16),o=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:h,fx:c},u)=>{l.toArray(r,16*u),o[4*u]=h>>16,o[4*u+1]=h>>8&255,o[4*u+2]=h&255,o[4*u+3]=c}),Qr(t,{matrices:r,tint:o,coreCount:n})}bake(t=!1){let e=0,s=0;for(const{geometry:x}of this.pieces)e+=x.getAttribute("position").count,s+=x.index?.count??x.getAttribute("position").count;const i=new Float32Array(e*3),n=new Float32Array(e*3),r=new Int8Array(e*3),o=new Uint8Array(e*4),l=e>65535?new Uint32Array(s):new Uint16Array(s),h=t?new Float32Array(e*4):void 0,c=t?new Float32Array(e*3):void 0,u=new g,d=new g,f=new Pt;let p=0,m=0;for(const{geometry:x,transform:v,color:w,fx:b}of this.pieces){const z=x.getAttribute("position");x.hasAttribute("normal")||x.computeVertexNormals();const M=x.getAttribute("normal");f.getNormalMatrix(v);const A=t?new g().setFromMatrixColumn(v,1).normalize():null,S=t?d.setFromMatrixColumn(v,0).length():0;for(let C=0;C<z.count;C++){const T=p+C;u.fromBufferAttribute(z,C),h&&c&&A&&(d.set(0,u.y,0).applyMatrix4(v).toArray(h,4*T),h[4*T+3]=S,A.toArray(c,3*T)),d.fromBufferAttribute(M,C).applyNormalMatrix(f),d.toArray(n,3*T),x===mi&&d.copy(u).applyNormalMatrix(f),r[3*T]=Math.round(d.x*127),r[3*T+1]=Math.round(d.y*127),r[3*T+2]=Math.round(d.z*127),u.applyMatrix4(v).toArray(i,3*T),o[4*T]=w>>16,o[4*T+1]=w>>8&255,o[4*T+2]=w&255,o[4*T+3]=b}if(x.index)for(let C=0;C<x.index.count;C++)l[m++]=p+x.index.getX(C);else for(let C=0;C<z.count;C++)l[m++]=p+C;p+=z.count}this.pieces.length=0;const y=new pt;return y.setAttribute("position",new Q(i,3)),y.setAttribute("normal",new Q(n,3)),h&&c&&(y.setAttribute("aCenter",new Q(h,4)),y.setAttribute("aTangent",new Q(c,3))),y.setAttribute("inkNormal",new Q(r,3,!0)),y.setAttribute("tint",new Q(o,4,!0)),y.setIndex(new Q(l,1)),y.computeBoundingSphere(),y}build(t,e){return t.mesh(this.bake(e?.surface==="cable"),e)}}function ks(a,t){a.updateMatrix();const e={name:a.name,transform:a.matrix.toArray()};if(a.userData.eaves&&(e.eaves=a.userData.eaves),a.userData.roofLights&&(e.roofLights=a.userData.roofLights),a instanceof Hi){const s=a.instanceMatrix.array,i=a.geometry.getAttribute("tint").array;t.push(s.buffer,i.buffer),e.facade={matrices:s,tint:i,coreCount:a.userData.coreCount}}else if(a instanceof ze){const s=a.geometry,i=s.getAttribute("position").array,n=s.getAttribute("normal").array,r=s.getAttribute("inkNormal").array,o=s.getAttribute("tint").array,l=s.index.array;for(const h of[i,n,r,o,l])t.push(h.buffer);e.buffer={position:i,normal:n,ink:r,tint:o,index:l,cuts:s.userData.cuts,shadow:a.layers.isEnabled(gn),outline:a.children.some(h=>h.name==="轮廓")}}else e.parts=a.children.map(s=>ks(s,t));return e}const so=\`
uniform vec2 uDive;
float iceHash(vec2 id) {
  vec3 q = fract(id.xyx * vec3(.1297, .1031, .0871));
  q += dot(q, q.zxy + 19.19);
  return fract((q.x + q.y) * q.z);
}
float iceNoise(vec2 p, float period) {
  vec2 id = floor(p), f = fract(p);
  f *= f * (3. - 2. * f);
  float row = mod(id.y, period);
  float nextRow = mod(row + 1., period);
  vec2 left = vec2(id.x, row), up = vec2(id.x, nextRow);
  return mix(mix(iceHash(left), iceHash(left + vec2(1.,0.)), f.x),
             mix(iceHash(up), iceHash(up + vec2(1.,0.)), f.x), f.y);
}
vec4 unbrokenIce(vec2 sea, float amount) {
  float pool = iceNoise(vec2(.106 * sea.x, sea.y/12. + .041 * sea.x), repeatLength/12.);
  float crest = iceNoise(vec2(.423 * sea.x + 3.7 * pool, sea.y/3. - .127 * sea.x), repeatLength/3.);
  float edge = iceNoise(vec2(.76 * sea.x + 31.7, sea.y + .84 * crest), repeatLength);
  float growth = smoothstep(.236, .778, .58 * pool + .29 * crest + .13 * edge);
  float cover = smoothstep(-.087, .087, 1.174 * amount - .087 - growth);
  return vec4(cover, pool, crest, edge);
}
// x 覆盖度，y 大片薄厚，z 局部冰脊，w 到破冰水道的有符号距离。
vec4 iceField(vec2 p, float mileage, float amount, float passing) {
  vec4 sheet = unbrokenIce(p - vec2(0.,mileage), amount);
  float edge = sheet.w;
  float rim = abs(p.x) - (2.24 + .53 * (sheet.z - .5) + .36 * (edge - .5));
  float bow = -p.y - .53 + .15 * abs(p.x) + .19 * (edge - .5);
  float channel = max(rim, bow);
  if(passing > -200.) {
    float cross = abs(p.x - \${cn.toFixed(3)});
    float cut = cross - 2.24 - .53*(sheet.z-.5) - .36*(edge-.5);
    float bow2 = p.y-passing-.53+.15*cross+.19*(edge-.5);
    // 对向车尾离去后从两侧向内封冻，避免整条水道突然消失。
    float close = 2.75*smoothstep(76.,129.,passing-p.y);
    channel = min(channel,max(cut+close,bow2));
  }
  if(uDive.y<500.) {
    float lead=length((p-uDive)*vec2(1.24,.91))-1.94+.29*(edge-.5);
    channel=min(channel,lead);
  }
  sheet.x *= smoothstep(-.156, .125, channel);
  sheet.w = channel;
  return sheet;
}
float iceHeight(vec4 sheet, float packAmount) {
  float lip = 1. - smoothstep(.01, .36, abs(sheet.w - .13));
  return .062 + .037 * sheet.z + .022 * lip
    + packAmount * (.042 + .059 * smoothstep(.21, .82, sheet.y + .3 * sheet.z));
}
\`;\`\${ln.toFixed(4)}\${so}\`,\`\${He.toFixed(4)}\${hn.toFixed(4)}\${ln.toFixed(4)}\`;const io=\`
varying vec4 vBristle;
varying vec3 vPigment;
void main(){
  float u=vBristle.x,v=vBristle.y,h=vBristle.z,seed=vBristle.w;
  float t=v*13.+sin(u*4.+seed*16.)*.41+.7*u;
  float detail=1.-smoothstep(1.15,4.8,fwidth(t));
  float bristle=(sin(t)+.52*cos(t*2.3+seed*6.))*detail;
  float cracks=smoothstep(.69,.98,abs(u))*(.3+bristle*.35);
  if(cracks>.622)discard;
  #ifdef VAULT_DAB
    if(occludedByStar(vDome,seed,bristle))discard;
    float light=.907+h*.134-.116*v+.074*bristle-.037*u;
  #else
    float light=.82+h*.245-.236*v+.079*bristle-.046*u;
  #endif
  float lustre=smoothstep(.49,.91,h-.29*v+.11*bristle);
  vec3 pigment=vPigment*light+vec3(.061,.068,.064)*lustre;
  gl_FragColor=vec4(pigment,1.);
}\`,bn=new Map;function no(a,t=!1){const e=new DataView(a).getUint32(0,!0),s=new TextDecoder().decode(new Uint8Array(a,4,e)),i=JSON.parse(s);for(const[n,r]of Object.entries(i)){const o=4+e+r.offset,l=new Uint8Array(a,o,r.n*16),h=new Int8Array(a,o,r.n*16),c=new Uint16Array(a,o,r.n*8),u=new Float32Array(r.n*3);for(let m=0;m<r.n;m++)u[3*m]=r.lo[0]+c[8*m]*r.step[0],u[3*m+1]=r.lo[1]+c[8*m+1]*r.step[1],u[3*m+2]=r.lo[2]+c[8*m+2]*r.step[2];const d=r.n<65536?Uint16Array:Uint32Array,f=new d(a,o+l.length,r.cuts[3]),p={...r,bytes:l,vectors:h,pos:u,index:f};if(r.skin){const m=4+e+r.skin.offset;p.joints=new Uint8Array(a,m,r.n*4),p.weights=new Uint8Array(a,m+r.n*4,r.n*4)}bn.set(n,p)}}function gi(a){const t=bn.get(a);if(!t)throw new Error("模型库缺少 "+a);return t}const vi=a=>gi(a).extra,ro=[1,1,1],oo=[],ao=[255,218,139,200,157,193,145,192];class oe{constructor(){zi(this,"instances",[])}add(t,e=st,s=ro,i=0,n=oo,r=0){return this.instances.push({asset:gi(t),center:e,size:s,yaw:i,colors:n,tier:r}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0];for(const{asset:u,tier:d}of this.instances){t+=u.n;for(let f=d;f<4;f++)e[f]+=u.cuts[f]}const s=new Float32Array(3*t),i=new Float32Array(3*t),n=new Int8Array(3*t),r=new Uint8Array(4*t),o=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),l=[0,e[0],e[1],e[2]];let h=0;for(const{asset:u,center:[d,f,p],size:[m,y,x],yaw:v,colors:w,tier:b}of this.instances){const z=Math.cos(v),M=Math.sin(v),A=u.pos,S=u.vectors,C=u.bytes;for(let L=0;L<u.n;L++){const E=L*3,N=(L+h)*3,W=(L+h)*4,O=L*16;s[N]=d+z*m*A[E]+M*x*A[E+2],s[N+1]=f+y*A[E+1],s[N+2]=p+z*x*A[E+2]-M*m*A[E];for(let Ct=0;Ct<2;Ct++){const je=O+6+3*Ct,Te=S[je]/m,Pe=S[je+1]/y,ut=S[je+2]/x,jt=(Ct?127:1)/(Math.sqrt(Te*Te+Pe*Pe+ut*ut)||1),Qe=Ct?n:i;Qe[N]=(z*Te+M*ut)*jt,Qe[N+1]=Pe*jt,Qe[N+2]=(z*ut-M*Te)*jt}const J=C[O+15]>>5,j=J?w[J-1]:void 0,ct=C[O+12],Z=C[O+13],X=C[O+14],V=j===void 0?0:J===3?.88:J===4?.42:.66,ht=Math.min(1,(.25*ct+.6*Z+.15*X)/ao[J]),ot=j??0;r[W]=Math.round(ct*(1-V)+(ot>>16)*V*ht),r[W+1]=Math.round(Z*(1-V)+(ot>>8&255)*V*ht),r[W+2]=Math.round(X*(1-V)+(ot&255)*V*ht);const Ot=C[O+15]&31;r[W+3]=Ot===Tt.Foliage?32+Math.round(223*Math.min(1,Math.max(0,A[E+1]/5.2))):Ot}let T=0;for(let L=b;L<4;L++){let E=l[L];for(;T<u.cuts[L];T++)o[E++]=h+u.index[T];l[L]=E}h+=u.n}this.instances.length=0;const c=new pt;return c.setAttribute("position",new Q(s,3)),c.setAttribute("normal",new Q(i,3)),c.setAttribute("inkNormal",new Q(n,3,!0)),c.setAttribute("tint",new Q(r,4,!0)),c.setIndex(new Q(o,1)),c.userData.cuts=e,c.computeBoundingSphere(),c}build(t,e={}){return t.mesh(this.bake(),e)}}function ae(a,t,e={}){return new oe().add(a).build(t,{name:gi(a).name,...e})}function wn(a,t,e,s){const i=new Dt,n=new ne(.023,e*.514,e,1,7,15),r=n.getAttribute("position");for(let l=0;l<r.count;l++){const h=r.getZ(l)/e+.5,c=r.getY(l),u=s?.22*(1-Math.abs(c)/(e*.257)):0,d=e*(h-u*h**3);r.setXYZ(l,r.getX(l)+.028*h*Math.sin(8*h),c*(s?1:1-h*.961)-e*.254,d)}n.computeVertexNormals(),i.add(n,t,st,[1,1,1],st,Tt.Flag);const o=i.build(a,{outline:!1,shadow:!1,name:"海风旗"});return o.frustumCulled=!1,o}function ho(a,t,e){const s=Yt(t),i=new Dt;for(const r of[-1,1]){const o=r*e*.5;i.rod([-.75,.026,o],[0,.026,o],.036,4413558,7),i.rod([-.75,-.424,o],[-.14,.026,o],.024,5728129,6)}i.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const n=[16775655,4692692,16746840,16765014,5032646];for(let r=0;r<4;r++){const o=e*((r+.5)/4-.5),l=r%2===0,h=e*(.126+.022*s()),c=l?.692:.68+.37*s(),u=new ne(.042,c,h,1,12,10),d=u.getAttribute("position");for(let f=0;f<d.count;f++){const p=.5-d.getY(f)/c,m=d.getZ(f)/h,y=l&&p>.03&&p<=.344?.71*Wr(.04,.27,Math.abs(m)):0,x=.043*Math.sin(15.1*m+2.6*p+r)*(.16+.84*p);d.setXYZ(f,d.getX(f)+x,-c*p-.076*y+.026*p*Math.cos(m*9.1),d.getZ(f)*(1+y))}u.computeVertexNormals(),i.add(u,n[(r+Math.floor(3*s()))%n.length],[0,0,o],[1,1,1],st,Tt.Linen);for(const f of[-1,1])i.box([.013,-.021,o+f*h*.37],[.069,.146,.047],11895888,.012)}return i.build(a,{outline:!1,shadow:!1,name:"晾衣绳"})}new g(-3.9,12.26,2.37);const ke=1852263,Ye=7441826,lo=10312004,bi=15068905,co=12218434,uo=16762449,at=.89,fo=2.126,po=5.35;function mo(a,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const s=e.getContext("2d"),i=new sr(e);i.anisotropy=8;function n(r){s.fillStyle="#fffef4",s.fillRect(0,0,e.width,e.height),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#142f4d";const o=t?185:161;s.font="bold "+o+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=r.name.length<4?221:t?199:181;Array.from(r.name).forEach((h,c)=>s.fillText(h,512+l*(c-(r.name.length-1)*.5),107)),i.name=r.name,i.needsUpdate=!0}return n(a),{map:i,print:n}}function xo(a,t){const{map:e}=mo(a),s=new ze(new li(3.69,.838),t.sign(e));return s.name=a.name,s.rotation.y=Math.PI/2,s}const Mn=-7.838,zn=-3.64,Sn=3.122;function yo(a,t,e){const s=xo(t,e);s.position.set(zn+.118,Sn+.118,Mn),a.getObjectByName("站名牌框").add(s);const n=new Dt,r=new Xt;r.name="近景站名牌";const o=3.171;for(const h of[-1,1])n.rod([0,at,h*.924],[0,o+.336,h*.924],.047,ke,9),n.rod([0,at,h*.924],[0,at+.207,h*.924],.087,Ye),n.tube([[0,o+.256,h*.924],[0,o+.492,h*.924],[.199,o+.515,h*.924]],.018,Ye,8),n.box([.191,o+.486,h*.924],[.212,.054,.318],16770465,.014,st,Tt.Lamp);n.plate([0,o,0],[2.163,.741,.136],.055,ke,Xe),n.plate([.074,o,0],[2.079,.655,.032],.031,bi,Xe),n.box([.099,o-.24,0],[.022,.108,2.047],ke),n.box([.112,o-.24,-.618],[.012,.112,.817],t.accent);const l=s.clone();l.position.set(.106,o+.06,0),l.scale.setScalar(.542),r.add(n.build(e,{outline:!1}),l),r.rotation.y=Math.PI,r.position.set(-3.266,0,-9.483),r.visible=!1,a.add(r)}function go(a,t,e){const s=zn,i=Sn,n=t?ke:lo;for(const r of[-1,1]){const o=e+r*1.684;a.rod([s,at,o],[s,3.715,o],.073,n,10),a.rod([s,at,o],[s,at+.24,o],.127,Ye),a.tube([[s,3.562,o],[s,3.955,o],[s+.156,3.978,o],[s+.316,3.904,o]],.029,n,12),t&&a.box([s+.308,3.863,o],[.197,.08,.41],16770465,.026,st,Tt.Lamp)}if(a.plate([s,i,e],[3.975,1.293,.142],.077,n,Xe),a.plate([s+.081,i,e],[3.842,1.171,.058],.063,t?bi:12890770,Xe),t)a.box([s+.119,i-.386,e],[.031,.188,3.81],ke),a.box([s+.138,i-.386,e-1.28],[.025,.19,1.236],t.accent),a.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[s+.162,i-.39,e-1.467],bi,0,Xe);else{for(let r=0;r<9;r++){const o=.087+r*13%7*.058;a.box([s+.112,i+.576-o/2,e-1.78+r*.404],[.021,o,.051],9659986)}a.rod([s+.125,i-.437,e-.71],[s+.125,i-.123,e+.487],.014,8414034,5)}}function vo(a){return dn.filter(t=>t.seed<a.seed).length%6}function bo(a,t,e,s=!0){const i=Yt(e),n=new Xt,r=new Dt,o=new Dt,l=[],h=t?vo(t):Math.floor(i()*5),c=(t?"station":"old")+h,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];n.name=t?t.name+"站":"旧站";const d=t?0:po,f=new oe().add(c,[-4.32,at,d],[1,1,1],0,u);for(let p=-4;p<=(t?33:26);p+=4)l.push([-2.182,0,p*fo+d]);if(t&&f.add("stationExtension",[-4.32,at,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,at,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,at,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),n.add(f.build(a,{name:c,outline:!1})),go(r,t,Mn+d),n.add(r.build(a,{name:"站名牌框"})),t&&s&&"sign"in a&&yo(n,t,a),t){o.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,Ye,8),o.oval([-6.371,5.685,7.832],[.102,.102,.102],uo,8);const p=wn(a,t.accent,1.894,!0);p.position.set(-6.371,5.564,7.832),n.add(p);const m=[],y=vi(c);for(let x=0;x<15;x++){const v=(x/14-.5)*(y.length-.125);m.push([-2.589,at+y.eave-.179,v,at]),x%3===0&&m.push([-6.89,at+y.eave-.179-(h===4?.403:0),v,0])}for(const[x,v]of[[32.1,8.1],[57.37,5.34]])for(let w=0;w<=6;w++)m.push([-6.56,at+2.8,x+v*(w/6-.5),at]);n.userData.eaves=m;for(let x=0;x<32;x++)o.box([-6.809-x*.37,.793,9.946],[.354,.138,1.96],co);for(const x of[-1,1]){o.rod([-6.88,1.627,9.946+x*.96],[-18.42,1.627,9.946+x*.96],.049,ke);for(let v=0;v<8;v++)o.rod([-6.902-v*1.599,-.62,9.946+x*.96],[-6.902-v*1.599,1.681,9.946+x*.96],.062,Ye)}n.add(o.build(a,{outline:!1,name:"进城栈桥"}))}return{group:n,city:t,supports:l}}new g(0,.836,Cs/2);const wi=16774359,Ts=5653560,wo=9593924,An=Math.PI/2,Mo=[1,1,1],zo={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function Mi(a,t){for(let e=a.length-1;e>0;e--){const s=Math.floor(t()*(e+1)),i=a[e];a[e]=a[s],a[s]=i}return a}function So(a){const t=Yt(a.seed^10518322),e=dn.filter(n=>n.kind===a.kind).findIndex(n=>n.seed===a.seed),s=a.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:a.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],i=new Map;return s.map(n=>Mi(n,t).map(r=>{const o=zo[r];if(!i.has(r)){const l=Mi(Array.from({length:o},(d,f)=>f),Yt(7357+o*197)),h=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[r]%o,c=l.slice(h).concat(l.slice(0,h)),u=r==="house"||r==="hut"||r==="tower"?5:1;i.set(r,[...c.slice(0,u),...Mi(c.slice(u),t)])}return{kind:r,index:i.get(r).shift()}}))}function Ao(a,t,e,s,i,n,r,o,l,h,c,u,d){var L;const f=i.seed*337+c*23+u,p=Yt(f),m=n+r,y=vi(m),x=n==="hut",v=.935+.075*p(),w=.929+.119*p(),b=.912+.074*p(),z=[p()<.8?i.wall:x?14588257:wi,p()<.84?i.roof:i.accent,i.accent,x?i.wall:10777167,i.wall,i.kind==="metro"?i.roof:3307156,i.roof];e.add(m,[o,l,h],[v,w,b],An,z);const M=o+y.depth*b/2,A=l+y.eave*w,S=y.width*v,C=(E,N,W=1,O=An)=>s.add("prop"+E,N,Mo,O,z,W);if(n==="tower"&&i.name==="星汐都会"&&((L=a.userData).roofLights??(L.roofLights=[])).push([o,l+y.ridge*w,h]),n==="landmark"||n==="tower")return;if(c<2)for(const E of[-1,1]){const N=h+E*(S*.5+.212);d.push([M+.216,A-.101,N,l],[M-.82,A-.101,N,l])}if(n==="wharf"){C(8,[M+.595,l,h+1.713]),C(11,[M+.109,l+1.78,h-2.263]),c||C(9,[o+3.64,l,h-1.51]);return}if(n==="flat"){r!==1&&C(2,[o+.731,A+.101,h-1.184],0),r===0||r===2||r===4?C(6,[o-.18,l,h+S*.5+.486],1,0):C(10,[M+.525,l,h+1.713]);for(let E=0;E<2;E++)C(0,[o-.317,l+1.134+2.633*E*w,h-S*.5],2,Math.PI);return}if(n==="shop"){C(5,[M+.648,l,h-2.097]),p()<.58&&C(7,[o+.285,l,h+S*.5+.361],1,0),C(0,[o-.329,l+.491,h-S*.5],2,Math.PI);return}if(p()>.276){const E=l+y.ridge*w;C(3,[o+y.ridgeZ*b,E+.08,h-y.ridgeX*v])}const T=y.entrance;if(x?C(8,[M+.637,l+([0,2,3,9].includes(r)?.238:0),h+T*1.434]):p()<.77&&(C(0,[o+.243,l+.442,h-S*.5],1,Math.PI),C(5,[M+.421,l,h+T*1.983])),!x&&(r===1||r===6||r===13)&&C(4,[o,l+2.272,h+S*.5],1,0),y.eave>4&&c<2&&(u+c+i.seed)%3===0){const E=A-.493,N=ho(t,f,Math.min(2.32,S*.54)),W=M+(y.balcony?.769:.831);N.position.set(W,E,h),a.add(N),C(1,[W-.715,E-.048,h],2)}else!x&&c===0&&p()<.78&&C(7,[M+.88,l,h+T*.753])}function Co(a,t,e,s,i){const n=Math.floor(s/.489);for(let r=0;r<n;r++)a.box([-17.935+r*.49,.847,e],[.47,.182,1.684],i()>.5?12420953:10775369);for(let r=0;r<n;r+=5)for(const o of[-1,1]){const l=-17.946+r*.49,h=e+o*.845;t.rod([l,-1.58,h],[l,1.268,h],.102,Ts,7),t.rod([l,1.131,h],[l,1.236,h],.116,wi,7),r+5<n&&t.tube([[l,1.131,h],[l+1.229,.989,h],[l+2.45,1.131,h]],.025,wi,7,5)}}function _o(a,t){const e=new Xt,s=new Dt,i=new Dt,n=Yt(t.seed),r=[],o=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const h=new oe,c=new oe,u=new oe,d=So(t),f=d.length;for(let p=0;p<f;p++){const m=-20.766-p*8.418,y=l?1.04:o?1.188:1.16+p*1.908;if(l){for(const x of[-1,1]){s.box([m+x*3.292,y-.218,0],[.371,.319,41.998],wo);for(let v=-6;v<=6;v++)s.rod([m+x*3.292,-1.491,v*3.311],[m+x*3.292,y+.131,v*3.311],.134,Ts,7)}if(s.box([m,y-.118,0],[7.422,.202,42.111],11305310),!p)for(const x of[-17.92,-8.96,0,17.92])Co(s,i,x,4.935+n()*4.409,n)}else{s.box([m,y/2-.955,0],[8.526,y+1.909,43.113],o?7770271:8296046),s.box([m,y-.131,0],[8.521,.321,43.26],o?11847112:12172687);for(let x=-7;x<=7;x++){const v=x*2.89;i.box([m+4.283,y/2-.1,v],[.14,y+.461,2.813],o?8558244:7440519),p===0&&i.oval([m+4.405,-.316,v],[.685+n()*.8,.648+n()*.4,1.918],6454148,8,[0,n(),0])}}for(let x=0;x<6;x++){const v=(x-2.5)*6.881+(n()-.5)*.271,w=d[p][x],b=y+(l?-.017:.029);if(Ao(e,a,h,c,t,w.kind,w.index,m-.214+(n()-.5)*.215,b,v,p,x,r),!l&&(!o||p<2)&&(p!==0||x!==3)){const z=.71+n()*.53;u.add("tree"+Math.floor(n()*6),[m+3.54,b,v+3.063],[z,z,z],n()*un)}}}if(l)for(let p=0;p<6;p++){const m=-17+p*6.328;if(i.rod([-16.933,.625,m],[-16.933,4.594,m],.062,Ts,6),p<5){i.tube([[-16.933,4.511,m],[-16.933,3.913,m+3.164],[-16.933,4.511,m+6.328]],.023,Ts,9,5);for(let y=0;y<5;y++)i.oval([-16.933,4.314-.583*Math.sin((y+.5)*un/10),m+(y+.5)*1.2656],[.147,.207,.147],y%2?16739652:16768395,9,st,Tt.Lamp)}}return e.userData.eaves=r,e.add(h.build(a,{name:t.name+" · 建筑群",outline:!1})),c.empty||e.add(c.build(a,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(a,{name:"海岸林",outline:!1})),e.add(s.build(a,{name:"街廓",outline:!1}),i.takeFacade(a),i.build(a,{name:"岸线与附属物",outline:!1,shadow:!1})),e}new g(0,1,0);function ko(a){const t=new Xt,e=[];t.add(ae("gate",a,{outline:!1})),t.position.set(-31.2,0,0),t.rotation.y=2.055;for(const s of[-1,1])for(const i of[-2.029,0,2.029]){const n=new g(4.479*s,0,i).applyQuaternion(t.quaternion).add(t.position);e.push([n.x,n.z,i?.29:.68])}return{group:t,contacts:e}}function To(a,t){const e=new Xt,s=[],i=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],n=Math.floor(t()*3);return i.forEach(([r,o,l],h)=>{const c="boat"+(h+n)%3,u=new Xt,d=wn(a,[16729372,16762706,15614790][h],.923,!1);d.position.set(0,4.529,vi(c).flagZ),u.add(ae(c,a,{outline:!1}),d),u.position.set(r,o,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const p of[-1.89,0,1.89])s.push([r+Math.sin(u.rotation.y)*p*f,l+Math.cos(u.rotation.y)*p*f,(p?.947:1.154)*f]);e.add(u)}),{group:e,contacts:s,update:Po(e)}}function Po(a){return t=>a.children.forEach((e,s)=>{const i=1.215*t+e.position.x*.374-e.position.z*.283,n=.772*t+s*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(i)+.049*Math.sin(n),e.rotation.z=.047*Math.cos(i-.21)+.015*Math.cos(n+.42),e.rotation.x=.032*Math.sin(i+.834)+.014*Math.sin(n)})}function Fo(a,t){const e=new Xt,s=new Dt,i=new oe,n=[];for(let r=0;r<2;r++){const o=-21.211-r*6.201;s.box([o,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],Tt.SeaStone);const l=r?2:4;for(let h=0;h<5;h++){const c=(h-2)*4.116,u=h<l,d=u?0:t()<.53?1:2;i.add("column"+d,[o,0,c],[1,u?1:.78+.425*t(),1],Math.PI/2),n.push([o,c,.857]),u&&i.add(h+1<l?"arch1":"arch0",[o,4.321,c+2.058],[1,1,1],Math.PI/2)}}for(let r=0;r<18;r++)s.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],Tt.SeaStone);return e.add(i.build(a,{name:"楔石回廊",outline:!1}),s.build(a,{outline:!1})),{group:e,contacts:n}}function Lo(a,t,e){const s=new Xt,i=[],n=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(s.position.x=n,t==="mart"){s.add(ae("tideMart",a,{outline:!1}));for(const o of[-1,1]){const l=ae("martDoor",a,{outline:!1});l.position.z=o*.572,l.name="入口"+o,s.add(l);for(let h=-2;h<=2;h++)i.push([n+(o>0?5.46:-4.5),h*4.25,.266])}const r=new oe().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);s.add(r.build(a,{outline:!1}))}else if(t==="lighthouse"){s.add(ae("beacon",a,{outline:!1}));for(let r=0;r<14;r++){const o=r*2*Math.PI/14;i.push([n+6.07*Math.cos(o),6.07*Math.sin(o),1.147])}}else if(t==="wreck"){const r=ae("oldBlue",a),o=e()<.5?-1:1;r.position.set(0,-1.91,0),r.rotation.set(o*.132,-.39-e()*.37,o*.283,"YXZ"),s.add(r);const l=new Dt;for(const h of[-1,1]){const c=-h*9.6;l.rod([h*3.9,-3.77,c],[h*4.92,1.37,c+1.47],.146,8409146,8,Tt.SteelSkin),l.rod([h*4.92,1.37,c+1.47],[h*4.47,1.23,c-.92],.069,10245691),i.push([n+h*4.57,c+.94,.26])}for(let h=-3;h<=3;h++){const c=new g(1.66,1.57,h*2.32).applyQuaternion(r.quaternion);i.push([n+c.x,c.z,.636])}s.add(l.build(a,{outline:!1}))}else{const r=ae("grandLiner",a,{outline:!1});r.rotation.y=Math.PI,s.add(r)}return{group:s,contacts:i}}function Io(a,t,e){const s=Yt(e),i=t==="gate"?ko(a):t==="boats"?To(a,s):t==="ruins"?Fo(a,s):Lo(a,t,s);return i.group.name=t,i}new g(1,0,0),new g(0,0,1),new g(0,1,0);const vt=(a,t)=>new g(a,0,t);[new Oe([vt(.07,0),vt(-1.28,0),vt(-1.925,0),vt(-2.46,-.17),vt(-2.73,-.72),vt(-2.74,-1.36)]),new Oe([vt(-2.782,1.207),vt(-2.682,.631),vt(-2.404,.178),vt(-1.937,0),vt(-1.28,0),vt(.07,0)])].map(a=>a.getLength()),\`\${xn}\${(-150).toFixed(1)}\`,\`\${\`
\${yn}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
\`}\${Er}\${(di/2).toFixed(1)}\${di.toFixed(1)}\${(di/2).toFixed(1)}\`,\`\${mn}\${Ge.length}\`,\`\${pn}\${Ge.length}\${Ge.length}\${io}\`;const Ke=Yt(742832);if(Array.from({length:5120},()=>[Ke(),Ke(),Ke(),Ke(),Ke()]),new g(1,0,0),typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const a=Kr(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const o of e.models)no(o);return}const{id:s,slot:i}=e,n=[];let r;if(i.kind==="station"){const o=bo(a,i.city,i.seed,!1),l=i.city?ks(_o(a,i.city),n):void 0;r={id:s,model:ks(o.group,n),shore:l,contacts:o.supports}}else{const o=Io(a,i.kind,i.seed);r={id:s,model:ks(o.group,n),contacts:o.contacts}}t.postMessage(r,n)}}})();
`,Qn=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",kr],{type:"text/javascript;charset=utf-8"});function sf(a){let t;try{if(t=Qn&&(self.URL||self.webkitURL).createObjectURL(Qn),!t)throw"";const e=new Worker(t,{name:a?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(kr),{name:a?.name})}}function of(a){const t=a==="starry",e=t?"#123679":"#fcfcf3",s=t?"#ffd267":"#ed3540",i=t?"#ffe19b":"#3d6682";return`<svg class="livery-car" viewBox="0 0 118 54" fill="none" aria-hidden="true">
    <path d="M14 46h98M25 18h73M44 15l14-8-19-4h21M20 19v-5h16v5M75 19v-5h19v5" stroke="${t?"#97b8e0":"#27475d"}" stroke-width="1.8" stroke-linejoin="round"/>
    <g fill="#193558"><rect x="19" y="39" width="80" height="4" rx="1.5"/>
    <circle cx="29" cy="43" r="3.6"/><circle cx="38" cy="43" r="3.6"/><circle cx="85" cy="43" r="3.6"/><circle cx="94" cy="43" r="3.6"/></g>
    <path d="M12 40V20q0-3 3-3h83q6 0 7 5l2 13v5Z" fill="${e}" stroke="#193558" stroke-width="1.5"/>
    <path d="M12 32h94" stroke="${s}" stroke-width="2.9"/>
    ${[17,28,50,61,72,92].map(o=>`<rect x="${o}" y="21" width="9" height="8" rx="1.5" fill="${i}" stroke="#193558" stroke-width=".9"/>`).join("")}
    ${[39,82].map(o=>`<rect x="${o}" y="19.7" width="9" height="19.7" rx="1" stroke="${t?"#8eacd9":"#27475d"}" stroke-width=".8"/><path stroke="${i}" stroke-width="5" d="M${o+4.5} 22v7"/>`).join("")}
    <path fill="${t?"#fff7c0":"#f0c754"}" d="M102 35h4v2h-4z"/>
    ${t?`<path d="M14 37q11-5 21 0t21 0t21 0t21 0" stroke="#78bce1"/>
      <path d="m23 35 1 2 2 1-2 .7-1 1.3-1-1.3-2-.7 2-1Zm43-1 1.1 2.5 2 .8-2 .7-1.1 2-1-2-2-.7 2-.8Z" fill="#ffda6d"/>`:""}
  </svg>`}function nf(a,t,e){return`<section class="popup chrome livery-panel" id="livery-panel" aria-label="列车涂装" hidden>
    <header><strong>列车涂装</strong>${a}</header>
    <div class="livery-list">
    ${Object.keys(Bs).map(s=>{const i=Bs[s];return`<button type="button" class="livery-ticket" id="coat-${s}" data-livery="${s}" aria-pressed="false">
        <span class="livery-print">${of(s)}<span class="livery-lock" id="mask-${s}" hidden>${e}</span></span>
        <span class="livery-title"><small>SEA RAILWAY　/　${i.number}</small><b id="coat-title-${s}">${i.name}</b>
        <span id="coat-note-${s}">${i.subtitle}</span></span>
        <span class="livery-check">${t}</span>
      </button>`}).join("")}
    </div>
    <div id="livery-note" role="status"></div>
  </section>`}const ta=a=>Number(a.toFixed(1))+"×",zr=Math.log(gs/.5),af=a=>{const t=.5*Math.exp(zr*a/1e4),e=t<10?.1:t<100?1:t<1e3?5:25;return Math.min(gs,Number((e*Math.round(t/e)).toFixed(1)))},rf={rift:"穿行于两片海之间",reef:"珊瑚与热带鱼群",polar:"浮冰与远方的雪峰",harbor:"浓雾中的旧港",starry:"群星下的海岸小镇"},ii="dogestudios",ea=a=>["北","东北","东","东南","南","西南","西","西北"][Math.round(a/45)%8]+"风",lf={palette:'<path d="M12 2.6c-5.5 0-9.6 4.2-9.6 9.3 0 5.5 4.5 9.5 9.9 9.5 1.8 0 2.6-1.4 1.9-2.9l-.7-1.6c-.6-1.5.1-2.4 1.7-2.4h2.6c2.2 0 3.8-1.6 3.8-4.1 0-4.6-4.3-7.8-9.6-7.8Z"/><g fill="currentColor" stroke="none"><circle cx="6.7" cy="12.9" r="1.5"/><circle cx="8.7" cy="8" r="1.5"/><circle cx="13.3" cy="6.8" r="1.5"/><circle cx="17" cy="9.4" r="1.45"/></g>',tick:'<path d="m5 12 4.4 4.6L19 7"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',letter:'<rect x="2.5" y="5" width="19" height="14" rx="2.7"/><path d="m3 7 9 6 9-6"/>',camera:'<path d="M3.4 6.5H7l1.6-2.4h6.8L17 6.5h3.6c.8 0 1.4.6 1.4 1.4v10.3c0 .9-.6 1.6-1.5 1.6h-17c-.9 0-1.5-.7-1.5-1.6V8c0-.9.6-1.5 1.4-1.5Z"/><circle cx="12" cy="13" r="4"/><path d="M18.8 9.7h.1"/>',flask:'<path d="M8 3h8m-6 0v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3M8 13h8"/><path d="M10 17h.01M14 16h.01"/>',logo:'<path d="M5 15V7q0-4 7-4t7 4v8q0 2-2 2H7q-2 0-2-2ZM5 11h14M9 6h6M7 17l-3 4m13-4 3 4M7 20h10"/><circle cx="8.3" cy="14" r=".65"/><circle cx="15.7" cy="14" r=".65"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.9 2.4"/>',gear:'<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',compact:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',refresh:'<path d="M4 10a8.1 8.1 0 1 1 1 7M4 4v6h6"/>',marker:'<path d="M12 22c3-4 7-8 7-13A7 7 0 0 0 5 9c0 5 4 9 7 13Z"/><circle cx="12" cy="9" r="2.5"/>'};function Bt(a){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.76"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lf[a]}</svg>`}const ns=(a,t,e)=>`<button class="tool" id="${a}" title="${e}" aria-label="${e}">${Bt(t)}</button>`;function Ce(a,t,e,s,i){return`<label class="slider"><span>${t}<output id="${a}-value"></output></span>
    <input id="${a}" type="range" min="${e}" max="${s}" step="${i}"></label>`}function ue(a,t,e,s=i=>i===0?"关闭":i+" px"){return`<label class="setting"><span>${t}</span><select id="${a}">
    ${e.map(i=>`<option value="${i}">${s(i)}</option>`).join("")}</select></label>`}function sa(){const a=navigator;return!!a.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(a.userAgent)||a.maxTouchPoints>0&&window.matchMedia?.("(pointer: coarse)").matches}function ee(a,t){return`<label class="setting"><span>${t}</span><input type="checkbox" id="${a}" role="switch"></label>`}function cf(){const a=Object.entries(Ha).map(([t,e])=>`<optgroup label="${e}">${$e.filter(s=>s.kind===t).map(s=>`<option value="${s.seed}">${s.name}</option>`).join("")}</optgroup>`).join("");return`
    <section class="popup panel chrome debug-panel" id="debug-panel" aria-label="场景调试" hidden>
      <header><strong>场景调试</strong>${ns("close-debug","close","关闭调试面板")}</header>
      <label class="setting"><span>车站</span><select id="debug-city">
        <option id="debug-next" value="next">预告站</option>
        <option value="random">随机正常站</option>
        <option value="abandoned">废弃站台</option>
        <option value="cat">预告站 · 戴帽站长猫</option>
        <option value="umbrella">旧站 · 永远等车的人</option>
        ${a}
      </select></label>
      <button class="restore" id="debug-spawn">${Bt("refresh")}刷新车站</button>
      <div class="divider"></div>
      <h2>异境航段</h2>
      <div class="debug-grid">${Object.entries(ni).map(([t,e])=>`<button data-passage="${t}">${e}</button>`).join("")}
        <button type="button" id="debug-letter" aria-pressed="false">${Bt("letter")}画家的来信</button></div>
      <div class="divider"></div>
      <h2>沿线景观</h2>
      <div class="debug-grid landmarks">${Object.entries(hr).map(([t,e])=>`<button data-wonder="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      ${["海面与天空","海岸小景","海洋生物","隐秘偶遇"].map((t,e)=>{const s=[0,9,19,29,34];return`<details class="encounter-list" ${e===0?"open":""}><summary>${t}</summary>
          <div class="debug-grid landmarks">${Object.entries(_0).slice(s[e],s[e+1]).map(([i,o])=>`<button data-encounter="${i}">${o}</button>`).join("")}</div></details>`}).join("")}
      <div class="divider"></div>
      <h2>对向列车</h2>
      <div class="debug-grid landmarks">${Object.entries(K0).map(([t,e])=>`<button data-train="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      <h2>特殊事件</h2>
      <div class="debug-grid">${Object.entries(Ke).map(([t,e])=>`<button data-scene="${t}">${e.label}</button>`).join("")}</div>
      <p class="caption">近海雷击包含全屏白闪与镜头震动。事件结束后恢复原光照和天气。</p>
      <button class="restore" id="debug-auto">结束事件预览</button>
    </section>`}function hf(){return`
  <div class="branding chrome"><span class="crest">${Bt("logo")}</span>
    <div><h1>海上电车</h1><span>SEA RAILWAY</span></div>
  </div>
  <div class="view-tools chrome">
    <button id="livery" class="view" type="button" aria-label="列车涂装" aria-controls="livery-panel" aria-expanded="false" title="列车涂装">
      ${Bt("palette")}<span>涂装</span>
    </button>
    <button id="view" class="view" type="button" aria-pressed="false">
      ${Bt("camera")}<span id="view-label">全景</span>
    </button>
  </div>
  <div class="controls chrome">
    <button id="clock" class="clock" aria-label="调节时间流速" title="调节时间流速" aria-expanded="false">
      ${Bt("clock")}<span class="clock-body"><b id="clock-time">--:--</b><small id="location"></small></span>
      <span id="multiplier">1×</span>
    </button>
    <div class="actions">
      <button id="debug" class="tool" aria-label="场景调试" aria-expanded="false" aria-controls="debug-panel" title="场景调试" hidden>
        ${Bt("flask")}<span>调试</span>
      </button>
      ${ns("settings","gear","场景设置")}${ns("fullscreen","full","切换全屏 · F")}
    </div>
  </div>
  <section class="popup speed chrome" id="speed-panel" aria-label="时间流速" hidden>
    <header><strong>时间流速</strong>${ns("close-speed","close","关闭调速")}</header>
    <label class="slider"><span>昼夜光照<output id="rate-track-value"></output></span>
      <input type="range" min="0" max="10000" step="1" id="rate-track" aria-label="光照倍率"></label>
    <label class="setting exact-rate">精确倍率<input id="rate" type="number" inputmode="decimal" min=".5" max="${gs}" step=".1"></label>
    <div class="choices speeds">${[.5,1,5,10,50,100,1e3,gs].map(a=>`<button data-rate="${a}">${a}×</button>`).join("")}</div>
    <p class="caption">仅改变昼夜光照的流速。列车、站点和事件照常运行。点击「跟随当地」回到实时时刻。</p>
  </section>
  <section class="popup panel chrome" id="panel" aria-label="场景设置" hidden>
    <header><strong>场景设置</strong>${ns("close-panel","close","关闭设置")}</header>
    <div class="tabs"><button data-tab="space" aria-pressed="true">时间与天气</button>
      <button data-tab="journey" aria-pressed="false">列车与车站</button>
      <button data-tab="graphics" aria-pressed="false">画面品质</button></div>
    <div class="pages">
      <div id="space" class="page">
        <label class="setting"><span class="place">${Bt("marker")}观测地点</span>
          <select id="place">${hs.map((a,t)=>`<option value="${t}">${a.name}</option>`).join("")}
          <option value="-1">自定义</option></select>
        </label>
        <form id="coordinates">
          <label>纬度<input type="number" id="latitude" min="-90" max="90" step="any" required></label>
          <label>经度<input type="number" id="longitude" min="-180" max="180" step="any" required></label>
          <button class="apply" type="submit">应用</button>
        </form>
        <div id="zone" class="caption"></div>
        <div class="divider"></div>
        <div class="setting"><span>当地时间</span><button id="sync-time" class="live">跟随当地</button></div>
        ${Ce("hour","时刻",0,24,1/60)}
        <div class="ticks"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        <div class="divider"></div>
        <div class="setting"><span>天气</span><button class="live" id="sync-weather">实时同步</button></div>
        <div class="choices" id="modes">${Object.entries(vi).filter(([a])=>a!=="auto").map(([a,t])=>`<button data-mode="${a}">${t}</button>`).join("")}</div>
        <p class="caption" id="weather-hint">大雨可能触发雷击、全屏白闪及短暂震动。</p>
        <p class="caption" id="forecast"></p>
        ${ue("weatherPeriod","天气更新间隔",Ma,a=>a<60?a+" 秒":a/60+" 分钟")}
        <div class="divider"></div>
        ${ee("wind-manual","自定义风场")}
        <p class="caption" id="wind-report"></p>
        <div id="wind-controls" hidden>
          ${Ce("wind-angle","来风方向",0,359,1)}
          ${Ce("wind-speed","风速",0,20,.1)}
        </div>
        <button class="restore" id="restore">${Bt("refresh")}恢复真实时间和天气</button>
        <form id="debug-entry" autocomplete="off" hidden>
          <label for="debug-code">场景调试</label>
          <div class="code-row">
            <input type="text" id="debug-code" placeholder="输入调试口令" required maxlength="40" aria-describedby="code-error"
              autocomplete="off" inputmode="text" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go">
            <button class="apply" type="submit">开启</button>
          </div>
          <div id="code-error" role="status" hidden>口令有误，请重新输入</div>
        </form>
      </div>
      <div id="journey" class="page" hidden>
        ${ee("stopAtStations","正常车站停车")}
        <p class="caption">到站开门，上下客共 10 秒。废弃站台直接通过。开始制动后，设置从下一站生效。</p>
        <div class="divider"></div>
        ${ue("stationFrequency","车站频率",pi.map((a,t)=>t),a=>{const t=pi[a];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">正常站和废弃站各占一半。间隔包含停车时间。穿越异境航段时，沿线车站会顺延。</p>
        <div class="divider"></div>
        ${ue("trafficFrequency","对向列车频率",fi.map((a,t)=>t),a=>{const t=fi[a];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">对向电车和高铁独立停靠正常站。夜间偶尔驶来的幽灵列车只在废站停留 5 秒。</p>
        <div class="divider"></div>
        ${ue("crowd","人群密度",[0,.5,1,1.5],a=>["无人","稀疏","适中","热闹"][a*2])}
        <p class="caption">影响站台和车厢。夜间旅客较少，废弃站台始终无人。</p>
        <div class="divider"></div>
        ${ee("closeView","随车近景")}
        <p class="caption">点右上角相机或按 V 切换。近景沿途看海，经过车站时从车头前方绕到站台侧。</p>
      </div>
      <div id="graphics" class="page" hidden>
        <div class="setting"><strong>画质预设</strong><output id="preset-name"></output></div>
        <div class="choices" id="presets" role="group" aria-label="画质预设">
          ${Object.keys(Os).map(a=>`<button data-preset="${a}">${a}</button>`).join("")}
        </div>
        <p id="performance" class="caption"></p>
        ${ue("frameLimit","帧率上限",ba,a=>a?a+" FPS":"不限帧")}
        ${ee("adaptive","自动调节画质")}
        ${ee("powerSave","省电模式")}
        <p class="caption">自动调节以当前画质为上限，优先降低反射与阴影。省电模式最高 30 FPS。选择预设会退出这两种模式，保留帧率上限。</p>
        <div class="divider"></div>
        ${Ce("dpr","渲染分辨率 · DPR",.5,Eo,.1)}
        ${ee("antialias","边缘抗锯齿")}
        ${ee("multisample","增强多重采样")}
        <p class="caption">低配设备建议使用 1× 分辨率，打开边缘抗锯齿，关闭增强多重采样。</p>
        ${ee("outline","手绘轮廓")}
        ${Ce("inkWeight","手绘线宽",.5,1.8,.1)}
        ${ue("shadows","阴影贴图",ya)}
        ${ee("cloudShadows","移动云影")}
        ${ee("highlights","手绘星芒与高光")}
        ${ue("windowReflection","车窗动态倒影",wa)}
        ${ue("reflection","海面反射",to)}
        ${ee("fullReflection","每帧更新反射")}
        ${ue("detail","模型与海面细节",[0,1,2,3],a=>["精简","标准","精细","最高"][a])}
        <div class="divider"></div>
        ${ue("cloudSegments","云模型精度",Al,a=>a===6?"精简":a===12?"标准":"精细")}
        ${Ce("cloudCount","云群数量上限",2,mi,1)}
        ${Ce("flora","水草与鱼群密度",0,xs,.1)}
        ${Ce("particles","天气与特效密度",0,xs,.1)}
      </div>
    </div>
  </section>
  ${nf(ns("close-livery","close","关闭涂装面板"),Bt("tick"),Bt("lock"))}
  ${cf()}
  <div id="notice" role="status" aria-live="polite">
    <div><div id="arrival"></div><small id="district"></small></div>
  </div>
  <div id="hint" role="status" hidden></div><div id="impact" aria-hidden="true"></div>`}class uf{constructor(t,e,s,i){y(this,"root",document.createElement("div"));y(this,"abort",new AbortController);y(this,"idle");y(this,"hintTimer");y(this,"active",null);y(this,"lastLivery",-1);y(this,"lastLetter",!1);y(this,"matched",0);y(this,"unlocked",!1);y(this,"lastPreview");y(this,"lastPassage");y(this,"lastPassagePreview");y(this,"lastCity");y(this,"lastMinute",-1);y(this,"lastReport");y(this,"lastMode","");y(this,"lastHour",0);y(this,"announcement");y(this,"get",t=>this.root.querySelector("#"+t));y(this,"buttons",t=>Array.from(this.root.querySelectorAll(t)));y(this,"listen",(t,e,s)=>t.addEventListener(e,s,{signal:this.abort.signal}));y(this,"wake",()=>{this.root.classList.remove("idle"),document.documentElement.classList.remove("no-pointer"),clearTimeout(this.idle),this.active||(this.idle=window.setTimeout(()=>{this.root.classList.add("idle"),document.documentElement.classList.add("no-pointer")},3e3))});y(this,"lastWhite",0);y(this,"lastPier");this.state=e,this.changed=s,this.debug=i,this.root.className="hud",this.root.innerHTML=hf(),t.append(this.root);const o=(n,r)=>this.listen(this.get(n),"click",r);o("view",()=>this.setView(!this.state.closeView)),o("livery",()=>{this.syncLivery(),this.open("livery-panel")}),o("close-livery",()=>this.open(null));for(const n of this.buttons("[data-livery]"))this.listen(n,"click",()=>{this.debug.chooseLivery(n.dataset.livery)&&(this.syncLivery(),this.open(null))});o("clock",()=>this.open("speed-panel")),o("settings",()=>this.open("panel")),o("close-panel",()=>this.open(null)),o("close-speed",()=>this.open(null)),o("fullscreen",()=>void this.fullscreen()),this.listen(document,"fullscreenchange",()=>{this.get("fullscreen").innerHTML=Bt(document.fullscreenElement?"compact":"full")}),this.listen(window,"pointermove",this.wake),this.listen(window,"pointerdown",n=>{this.wake(),this.active&&n.target instanceof Element&&!n.target.closest(".popup,#clock,#settings,#debug,#livery")&&this.open(null)}),this.listen(window,"keydown",n=>{this.wake();const r=n;if(r.key==="Escape"&&this.open(null),r.target instanceof HTMLElement&&(r.target.isContentEditable||r.target.matches("input,select,textarea"))){this.matched=0;return}this.unlocked||this.unlock(r),!r.repeat&&!r.ctrlKey&&!r.metaKey&&!r.altKey&&r.key.toLowerCase()==="v"&&this.setView(!this.state.closeView),!r.repeat&&!r.ctrlKey&&!r.metaKey&&!r.altKey&&r.key.toLowerCase()==="f"&&this.fullscreen()}),this.buttons("[data-tab]").forEach(n=>{this.listen(n,"click",()=>{const r=n.dataset.tab;for(const l of this.buttons("[data-tab]"))l.setAttribute("aria-pressed",String(n===l));this.get("journey").hidden=r!=="journey",this.get("graphics").hidden=r!=="graphics",this.get("space").hidden=r!=="space"})}),this.listen(window,"blur",()=>{this.matched=0}),this.listen(window,"pagehide",()=>{this.matched=0,this.get("debug-code").value="",this.get("code-error").hidden=!0,this.get("debug-entry").hidden=!sa(),this.unlocked&&(this.unlocked=!1,this.debug.trigger({kind:"auto"}),this.get("debug").hidden=!0,this.active==="debug-panel"&&this.open(null),this.get("hint").hidden=!0)}),this.bindDebug(),this.bindTime(),this.bindQuality(),this.bindJourney(),this.syncLivery(),this.sync(),this.wake()}unlock(t){if(t.repeat||t.key==="Shift")return;if(t.isComposing||t.ctrlKey||t.metaKey||t.altKey||t.key.length!==1){this.matched=0;return}const e=ii.slice(0,this.matched)+t.key.toLowerCase();for(this.matched=e.length;this.matched>0&&!ii.startsWith(e.slice(-this.matched));)this.matched--;this.matched===ii.length&&this.enableDebug()}enableDebug(){this.unlocked=!0,this.matched=0,this.get("debug-entry").hidden=!0,this.get("debug").hidden=!1,this.message("已开启场景调试")}bindDebug(){const t=this.get("debug-entry"),e=this.get("debug-code"),s=this.get("code-error");if(t.hidden=!sa(),this.listen(e,"input",()=>{s.hidden=!0,e.removeAttribute("aria-invalid")}),this.listen(t,"submit",o=>{if(o.preventDefault(),e.value.trim().toLowerCase()!==ii){s.hidden=!1,e.setAttribute("aria-invalid","true"),e.focus(),e.select();return}e.value="",e.removeAttribute("aria-invalid"),e.blur(),this.enableDebug(),this.syncDebug(),this.open("debug-panel"),this.get("debug-panel").scrollTop=0}),window.visualViewport&&!t.hidden){const o=()=>{const n=window.visualViewport,r=this.get("panel"),l=r.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&["text","number"].includes(document.activeElement.type);r.classList.toggle("editing",l),l&&(r.style.setProperty("--visible-height",n.height+"px"),r.style.setProperty("--visible-top",n.offsetTop+"px"),document.activeElement?.scrollIntoView({block:"nearest"}))};this.listen(window.visualViewport,"resize",o),this.listen(this.get("panel"),"focusin",o),this.listen(this.get("panel"),"focusout",()=>this.get("panel").classList.remove("editing"))}const i=o=>{if(!this.unlocked)return;(o.kind==="station"||o.kind==="wonder"||o.kind==="passage"||o.kind==="letter")&&this.announcement?.cancel();const n=this.debug.trigger(o);if(n){this.message(n);return}this.syncDebug(),this.open(null),o.kind==="passage"&&(this.lastPassage=void 0),o.kind==="preview"&&this.message("预览 · "+Ke[o.event].label),o.kind==="auto"&&this.message("已恢复当前时空设置")};this.listen(this.get("debug"),"click",()=>{this.unlocked&&(this.syncDebug(),this.open("debug-panel"))}),this.listen(this.get("close-debug"),"click",()=>this.open(null)),this.listen(this.get("debug-spawn"),"click",()=>{const o=this.get("debug-city").value,n=o==="random"||o==="abandoned"||o==="cat"||o==="umbrella"?o:$e.find(r=>r.seed===Number(o))??"next";i({kind:"station",choice:n})});for(const o of this.buttons("[data-passage]"))this.listen(o,"click",()=>i({kind:"passage",scene:o.dataset.passage}));for(const o of this.buttons("[data-wonder]"))this.listen(o,"click",()=>i({kind:"wonder",site:o.dataset.wonder}));for(const o of this.buttons("[data-encounter]"))this.listen(o,"click",()=>i({kind:"encounter",scene:o.dataset.encounter}));for(const o of this.buttons("[data-train]"))this.listen(o,"click",()=>i({kind:"train",train:o.dataset.train}));for(const o of this.buttons("[data-scene]"))this.listen(o,"click",()=>i({kind:"preview",event:o.dataset.scene}));this.listen(this.get("debug-letter"),"click",()=>i({kind:"letter"})),this.listen(this.get("debug-auto"),"click",()=>i({kind:"auto"}))}syncDebug(){this.lastCity=this.debug.nextCity,this.lastPreview=this.debug.preview,this.get("debug-next").textContent="预告站 · "+this.lastCity.name,this.lastPassagePreview=this.debug.previewPassage,this.get("debug-letter").setAttribute("aria-pressed",String(!!this.debug.letter));const t=this.debug.letter?"画家的来信":this.lastPreview?Ke[this.lastPreview].label:this.lastPassagePreview?ni[this.lastPassagePreview]:"";this.get("debug-auto").hidden=!t;const e=this.get("debug");e.classList.toggle("playing",!!t),e.title=t?"场景调试 · 正在预览"+t:"场景调试";for(const s of this.buttons("[data-passage]"))s.setAttribute("aria-pressed",String(s.dataset.passage===this.lastPassagePreview));e.setAttribute("aria-label",e.title);for(const s of this.buttons("[data-scene]"))s.setAttribute("aria-pressed",String(s.dataset.scene===this.lastPreview))}open(t){this.active=this.active===t?null:t,this.get("panel").hidden=this.active!=="panel",this.get("speed-panel").hidden=this.active!=="speed-panel",this.get("debug-panel").hidden=this.active!=="debug-panel",this.get("livery-panel").hidden=this.active!=="livery-panel",this.get("livery").setAttribute("aria-expanded",String(this.active==="livery-panel")),this.get("debug").setAttribute("aria-expanded",String(this.active==="debug-panel")),this.get("settings").setAttribute("aria-expanded",String(this.active==="panel")),this.get("clock").setAttribute("aria-expanded",String(this.active==="speed-panel")),this.wake()}commit(t){this.lastMinute=-1,this.sync(),El(this.state),this.changed(t)}bindTime(){const t=n=>this.get(n),e=this.state,s=this.get("weatherPeriod");s.value=String(e.weatherPeriod),this.listen(s,"change",()=>{e.weatherPeriod=Number(s.value),this.commit("poll")}),this.listen(this.get("place"),"change",()=>{const n=Number(t("place").value);if(n<0){t("latitude").focus();return}e.place={...hs[n]},this.commit("place")}),this.listen(this.get("coordinates"),"submit",n=>{n.preventDefault();const r=t("latitude").valueAsNumber,l=t("longitude").valueAsNumber,h=hs.find(c=>c.lat===r&&c.lon===l);e.place=h?{...h}:{name:"自定义",lat:r,lon:l,tz:""},this.commit("place")}),this.listen(t("hour"),"input",()=>{e.manualHour=t("hour").valueAsNumber,this.lastHour=e.manualHour,this.commit("time")});const i=n=>{e.manualHour===null&&(e.rate!==1||n!==1)&&(e.manualHour=this.lastHour),e.rate=n,this.commit("rate")};this.listen(t("rate-track"),"input",()=>i(af(t("rate-track").valueAsNumber)));const o=t("rate");this.listen(o,"change",()=>{const n=o.valueAsNumber;i(Number.isFinite(n)?Math.min(gs,Math.max(.5,Math.round(n*10)/10)):e.rate)}),this.listen(o,"keydown",n=>{n.key==="Enter"&&o.blur()}),this.listen(t("wind-manual"),"change",()=>{const n=this.lastReport??io(e.place),r=oo(Re(n,e.weather));e.wind=t("wind-manual").checked?{direction:Math.round(r.direction)%360,speed:Math.min(20,Math.round(r.speed*10)/10)}:null,this.commit("wind")});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"input",()=>{e.wind&&(e.wind.direction=t("wind-angle").valueAsNumber,e.wind.speed=t("wind-speed").valueAsNumber,this.updateBar(n),this.lastMinute=-1)});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"change",()=>this.commit("wind"));this.buttons("[data-rate]").forEach(n=>this.listen(n,"click",()=>{i(Number(n.dataset.rate))})),this.buttons("[data-mode]").forEach(n=>this.listen(n,"click",()=>{e.weather=n.dataset.mode,this.commit("weather")})),this.listen(this.get("sync-time"),"click",()=>{e.rate=1,e.manualHour=null,this.commit("time")}),this.listen(this.get("sync-weather"),"click",()=>{e.weather="auto",this.commit("weather")}),this.listen(this.get("restore"),"click",()=>{e.manualHour=null,e.rate=1,e.weather="auto",e.wind=null,this.commit("restore")})}syncLivery(){const t=this.debug.collection,e=!!this.debug.letter;this.lastLivery=t.revision,this.lastLetter=e,this.get("livery").classList.toggle("starry",t.selected==="starry");for(const s of this.buttons("[data-livery]")){const i=s.dataset.livery,o=i==="starry"&&!t.unlocked;s.disabled=o||e,s.setAttribute("aria-pressed",String(i===t.selected)),s.classList.toggle("sealed",o),this.get("mask-"+i).hidden=!o,this.get("coat-title-"+i).textContent=o?"未发现的涂装":Bs[i].name,this.get("coat-note-"+i).textContent=o?t.seen?"一封午后的来信":"藏在一片星空里":Bs[i].subtitle}this.get("livery-note").textContent=e?"演出结束后可更换涂装":t.persistent?t.unlocked?"已收藏 2 / 2　·　涂装会自动保存":t.seen?"晴朗的午后，留意海上的无名站。":"已收藏 1 / 2　·　涂装会自动保存":"本次选择仅在当前页面保留",this.syncView()}setView(t){if(this.debug.letter){this.syncView();return}this.state.closeView=t,this.syncView(),this.commit("view")}syncView(){const t=this.state.closeView,e=this.get("view");this.get("closeView").checked=t;const s=!!this.debug.letter;this.get("closeView").disabled=s,this.get("view").disabled=s,this.get("view-label").textContent=s?"跟随星光":t?"随车近景":"全景",e.title=s?"剧情镜头 · 结束后恢复原视角":t?"切换至列车全景 · V":"切换至随车近景 · V",e.setAttribute("aria-label",e.title),e.setAttribute("aria-pressed",String(t))}bindJourney(){const t=this.get("stopAtStations");t.checked=this.state.stopAtStations,this.listen(t,"change",()=>{this.state.stopAtStations=t.checked,this.commit("journey")});const e=this.get("closeView");this.listen(e,"change",()=>this.setView(e.checked));for(const s of["stationFrequency","trafficFrequency","crowd"]){const i=this.get(s);i.value=String(this.state[s]),this.listen(i,"change",()=>{this.state[s]=Number(i.value),this.commit("journey")})}this.syncView()}bindQuality(){const t=this.state,e=t.quality,s=Object.keys(e),i=["adaptive","powerSave"],o=this.buttons("[data-preset]"),n=this.get("frameLimit"),r=()=>{const l=Ll(e);this.get("preset-name").textContent=l;for(const h of o)h.setAttribute("aria-pressed",String(h.dataset.preset===l));for(const h of s){const c=this.get(h);c.type==="checkbox"?c.checked=!!e[h]:c.value=String(e[h]),this.updateBar(h)}this.get("inkWeight").disabled=!e.outline,this.get("multisample").disabled=!e.antialias,this.get("fullReflection").disabled=!e.reflection&&!e.windowReflection;for(const h of i)this.get(h).checked=t[h];n.value=String(t.frameLimit)};for(const l of o)this.listen(l,"click",()=>{Object.assign(e,Os[l.dataset.preset]),t.adaptive=t.powerSave=!1,r(),this.commit("quality")});this.listen(n,"change",()=>{t.frameLimit=Number(n.value),this.commit("quality")});for(const l of i){const h=this.get(l);this.listen(h,"change",()=>{t[l]=h.checked,this.commit("quality")})}for(const l of s){const h=this.get(l);h.type==="range"&&this.listen(h,"input",()=>this.updateBar(l)),this.listen(h,"change",()=>{Object.assign(e,{[l]:h.type==="checkbox"?h.checked:Number(h.value)}),r(),this.commit("quality")})}r()}performance(t,e,s,i){const o=ka(this.state),n=[e.x+" × "+e.y,i===void 0?"测量中":Math.round(i)+" FPS"];o&&n.push("上限 "+o),this.state.powerSave&&n.push("省电"),this.state.adaptive&&n.push(s?"自动降低 "+s+" 级":"自动 · 原画质"),t.dpr<this.state.quality.dpr&&n.push("实际 "+t.dpr.toFixed(2)+"×"),this.get("performance").textContent=n.join(" · ")}updateBar(t){const e=this.get(t);if(e.type!=="range")return;const s=e.valueAsNumber,i=(s-Number(e.min))/(Number(e.max)-Number(e.min));e.style.setProperty("--progress",i*100+"%"),this.get(t+"-value").textContent=t==="hour"?nn(s):t==="wind-angle"?ea(s)+" · "+s+"°":t==="wind-speed"?s.toFixed(1)+" m/s":t==="dpr"||t==="rate"||t==="inkWeight"?s.toFixed(1)+"×":t==="flora"||t==="particles"?Math.round(s*100)+"%":String(s)}sync(){const t=this.state,e=(s,i)=>{this.get(s).value=String(i)};e("place",hs.findIndex(s=>s.lat===t.place.lat&&s.lon===t.place.lon)),e("latitude",t.place.lat),e("longitude",t.place.lon),e("rate",t.rate),e("rate-track",Math.round(1e4*Math.log(t.rate/.5)/zr)),this.updateBar("rate-track"),this.get("rate-track").setAttribute("aria-valuetext",ta(t.rate)),this.get("rate-track-value").textContent=this.get("multiplier").textContent=ta(t.rate),this.get("sync-time").setAttribute("aria-pressed",String(t.manualHour===null&&t.rate===1)),this.get("sync-weather").setAttribute("aria-pressed",String(t.weather==="auto")),this.get("wind-manual").checked=!!t.wind,this.get("wind-controls").hidden=!t.wind,t.wind&&(e("wind-angle",t.wind.direction),e("wind-speed",t.wind.speed),this.updateBar("wind-angle"),this.updateBar("wind-speed"));for(const s of this.buttons("[data-rate]"))s.setAttribute("aria-pressed",String(Number(s.dataset.rate)===t.rate));for(const s of this.buttons("[data-mode]"))s.setAttribute("aria-pressed",String(s.dataset.mode===t.weather))}tick(t,e,s=0){this.lastWhite!==s&&(this.get("impact").style.opacity=String(s),this.lastWhite=s);const i=this.lastLetter!==!!this.debug.letter;(i||this.lastLivery!==this.debug.collection.revision)&&(i&&this.debug.letter&&(this.announcement?.cancel(),this.active&&this.open(null)),this.syncLivery(),this.lastMinute=-1),this.unlocked&&(i||this.lastCity!==this.debug.nextCity||this.lastPreview!==this.debug.preview||this.lastPassagePreview!==this.debug.previewPassage)&&this.syncDebug();const o=this.debug.passage,n=this.debug.letter;n&&n!==this.lastPier&&n.dwell>=0&&(this.lastPier=n,this.announce("画家的来信","无名站 · 午后停靠")),o&&this.lastPassage!==o&&this.announce("驶入 · "+ni[o],n?"画家的来信 · 星月镜海":rf[o]),this.lastHour=t;const r=Math.floor(t*60);if(this.lastMinute===r&&this.lastReport===e&&this.lastMode===this.state.weather&&this.lastPassage===this.debug.passage)return;this.lastPassage=this.debug.passage,this.lastReport=e,this.lastMinute=r,this.lastMode=this.state.weather;const l=Fa(this.lastPassage,Re(e,this.debug.letter?"clear":this.state.weather)),h=l.kind,c=oo(l,this.state.wind),u=this.state.wind?"手动":l.wind?"气象观测":"随天气变化";this.get("wind-report").textContent=u+" · "+(c.speed===0?"静风":ea(c.direction)+" · "+c.speed.toFixed(1)+" m/s"),this.get("weather-hint").textContent=h==="moderateSnow"||h==="heavySnow"?"持续降雪 20 秒后结冰，结冰后"+(h==="heavySnow"?" 20～40 秒":" 30～60 秒")+"逐渐积雪。":"大雨可能触发雷击、全屏白闪及短暂震动。",this.get("location").textContent=(this.lastPassage?ni[this.lastPassage]:this.state.place.name)+" · "+vi[h],this.get("clock-time").textContent=nn(this.lastHour);const d=this.get("hour");d.matches(":active")||(d.value=String(Math.floor(t*60)/60)),this.updateBar("hour"),this.get("zone").textContent=e.tz||"按经度估算时区";const f=e.sunrise&&e.sunset?"  ·  日出 "+e.sunrise.slice(11,16)+"  日落 "+e.sunset.slice(11,16):"";this.get("forecast").textContent=e.offline?"离线天气 · "+vi[e.kind]+"  /  Open-Meteo":"Open-Meteo  ·  云量 "+Math.round(e.cloud*100)+"%"+f}pass(t,e=!1){this.announce((e?"到站 · ":"正在经过 · ")+t.name,Ha[t.kind])}announce(t,e){this.get("arrival").textContent=t,this.get("district").textContent=e,this.announcement?.cancel(),this.announcement=this.get("notice").animate([{opacity:0,transform:"translate(-50%, 10px)",offset:0,easing:"ease-out"},{opacity:1,transform:"translate(-50%, 0)",offset:.34/2.8},{opacity:1,transform:"translate(-50%, 0)",offset:2.34/2.8,easing:"ease-in-out"},{opacity:0,transform:"translate(-50%, -7px)",offset:1}],{duration:2800,easing:"linear"})}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.message("当前宿主由系统控制全屏")}}message(t){const e=this.get("hint");e.textContent=t,e.hidden=!1,clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>e.hidden=!0,3e3)}dispose(){clearTimeout(this.idle),clearTimeout(this.hintTimer),this.announcement?.cancel(),this.abort.abort(),this.root.remove(),document.documentElement.classList.remove("no-pointer")}}class df{constructor(){y(this,"level",0);y(this,"elapsed",0);y(this,"frames",0);y(this,"slow",0);y(this,"stable",0);y(this,"recoveryWindows",8);y(this,"sinceUpgrade",1/0)}reset(t){this.elapsed=this.frames=this.slow=this.stable=0,t&&(this.level=0,this.recoveryWindows=8,this.sinceUpgrade=1/0)}sample(t,e,s){if(t<=0||(this.elapsed+=t,this.frames++,this.elapsed<2))return;const i=this.frames/this.elapsed;return this.elapsed=this.frames=0,s&&(this.sinceUpgrade++,this.slow=i<e*.84?this.slow+1:0,this.stable=i>=e*.955?this.stable+1:0,this.slow>=2&&this.level<4?(this.sinceUpgrade<=4&&(this.recoveryWindows=Math.min(60,this.recoveryWindows*2)),this.level++,this.sinceUpgrade=1/0,this.reset(!1)):this.stable>=this.recoveryWindows&&this.level>0&&(this.level--,this.sinceUpgrade=0,this.reset(!1))),i}}function ff(a){const t=Il(),e=new Wl(t.place,t.weatherPeriod),s=new df;let i=sn(t,0),o,n=-1/0,r=0;const l=new Fl,h=new Hs(42,1,.11,650),c=new Fc(h,t.closeView),u=window.matchMedia?.("(prefers-reduced-motion: reduce)"),d=new AbortController,f=window;let m=!1,p=!1,v=!1,g=!1,x=0,b=0,w=0,M=e.report.tz;function S(){o=void 0,M=e.report.tz,l.setHour(t.manualHour,M,e.report.offset)}S();function A(){const N=new dl({alpha:!1,antialias:!1,powerPreference:"high-performance",stencil:!1});return N.domElement.setAttribute("aria-label","海上电车实时三维场景"),a.prepend(N.domElement),N.domElement.addEventListener("webglcontextlost",q=>{q.preventDefault(),N===z&&(v=!0,O(),E.message("图形上下文已暂停，正在等待恢复"))}),N.domElement.addEventListener("webglcontextrestored",()=>{N===z&&(v=!1,C(),O())}),N}const z=A(),T=z.getContext(),P=Math.min(z.capabilities.maxTextureSize,T.getParameter(T.MAX_RENDERBUFFER_SIZE)),_=new v1((N,q)=>E.pass(N,q),ef,()=>new sf({name:"sea-scenery"}));_.configureJourney(t);const E=new uf(a,t,N=>{(N==="place"||N==="time"||N==="weather"||N==="restore")&&_.cancelPreview(),N==="place"&&e.setPlace(t.place),(N==="time"||N==="restore"||N==="place")&&S(),N==="poll"&&e.setPeriod(t.weatherPeriod),(N==="journey"||N==="view")&&_.configureJourney(t),N==="quality"&&(s.reset(!0),C())},_);function C(){const N=Math.max(1,a.clientWidth),q=Math.max(1,a.clientHeight),H=N/q;i=sn(t,s.level);const V=i.antialias&&i.multisample?8388608:16777216;i.dpr=Math.min(i.dpr,P/Math.max(N,q),Math.sqrt(V/(N*q))),i.shadows=Math.min(i.shadows,P),i.reflection=Math.min(i.reflection,P,Math.floor(P*H)),i.windowReflection=Math.min(i.windowReflection,P);const J=_.palette.u.uViewport.value;(z.getPixelRatio()!==i.dpr||J.x!==Math.floor(N*i.dpr)||J.y!==Math.floor(q*i.dpr))&&z.setDrawingBufferSize(N,q,i.dpr),c.resize(N,q),_.configure(i,N,q),E.performance(i,J,s.level),s.reset(!1),r=0}function I(N){if(!p)return;const q=ka(t);if(q&&N+.5<r){b=requestAnimationFrame(I);return}if(q){const gt=1e3/q;r=(r&&N-r<gt?r:N)+gt}const H=w===0?0:at((N-w)/1e3,0,1);w=N,M!==e.report.tz&&S();const V=l.tick(H,t.rate,M,e.report.offset);(!o||Math.abs(V.utc-n)>=1e3)&&(o=gi(V.utc,t.place.lat,t.place.lon),n=V.utc);const J=Re(e.report,t.weather);_.update(H,o,J,V.dateId,i,t.wind,V.hour,V.utc,t.rate);const ct=c.update(H,t.closeView,x,_.route.platformOrbit,_.platformProximity,_.doubleStop,u?.matches,_.traffic.proximity,_.palette.u.uPassage.value.x,_.palette.u.uPassage.value.y,_.palette.u.uHarbor.value.x,_.route.passage.age,_.passage==="starry",_.branch.guide,_.letter);_.storm.shake(h),_.draw(z,h,ct),E.tick(V.hour,e.report,_.storm.white);const dt=s.level,ht=s.sample(H,Math.min(q||60,60),t.adaptive);dt!==s.level&&C(),ht!==void 0&&E.performance(i,_.palette.u.uViewport.value,s.level,ht),b=requestAnimationFrame(I)}function O(){const N=!document.hidden&&!m&&!v&&!g;N!==p&&(p=N,e.setActive(N),w=r=0,s.reset(!1),o=void 0,N?b=requestAnimationFrame(I):cancelAnimationFrame(b))}const D=N=>{m=N,O()};f.wallpaperPropertyListener={setPaused:D},f.livelyWallpaperPlaybackChanged=N=>{try{const q=typeof N=="string"?JSON.parse(N):N;typeof q?.IsPaused=="boolean"&&D(q.IsPaused)}catch{}};const U={signal:d.signal};return window.addEventListener("resize",C,U),window.addEventListener("storage",N=>{N.key===so&&_.collection.refresh()},U),window.addEventListener("pointermove",N=>{_.letter||N.target instanceof Element&&N.target.closest(".popup,.view,.controls")||(x=at(2*N.clientX/Math.max(1,innerWidth)-1,-1,1)*Ge.range)},U),document.addEventListener("pointerleave",()=>{_.letter||(x=0)},U),document.addEventListener("visibilitychange",O,U),window.addEventListener("pagehide",()=>D(!0),U),window.addEventListener("pageshow",N=>{N.persisted&&_.refreshClouds(),D(!1)},U),C(),O(),()=>{g=!0,O(),d.abort(),delete f.wallpaperPropertyListener,delete f.livelyWallpaperPlaybackChanged,E.dispose(),_.dispose(),z.dispose(),z.domElement.remove()}}const Ai=document.querySelector("#app"),pf=Object.assign({"./assets/models/along.srm":fl,"./assets/models/architecture.srm":pl,"./assets/models/coast.srm":ml,"./assets/models/crossing.srm":vl,"./assets/models/harbor.srm":gl,"./assets/models/landscape.srm":xl,"./assets/models/passengers.srm":yl,"./assets/models/polar.srm":wl,"./assets/models/reef.srm":bl,"./assets/models/starry.srm":Ml,"./assets/models/stations.srm":Sl,"./assets/models/train.srm":kl,"./assets/models/whale.srm":zl});async function mf(){const a=document.createElement("div");return a.className="departure",a.textContent="海上电车　·　准备发车",Ai.append(a),await Promise.all(Object.entries(pf).map(async([t,e])=>{const s=await fetch(e);if(!s.ok||!s.body)throw new Error(t+" HTTP "+s.status);const i=await new Response(s.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();Ua(i,/\/(architecture|stations|coast|along)\.srm$/.test(t))})),a.remove(),ff(Ai)}mf().then(a=>{}).catch(a=>{console.error(a),Ai.classList.add("fatal"),Ai.textContent="无法启动海上电车。请确认模型资源可访问，并使用支持 WebGL 2 的新版浏览器。"});
