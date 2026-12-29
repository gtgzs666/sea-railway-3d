var Zh=Object.defineProperty;var Yh=(a,t,e)=>t in a?Zh(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var x=(a,t,e)=>Yh(a,typeof t!="symbol"?t+"":t,e);import{C as Ke,V as C,E as hi,M as wt,D as Xo,R as ca,F as ua,a as Nt,b as Q,O as da,B as Dt,c as Vt,d as vs,e as _i,I as lt,f as J,S as ci,g as ii,Q as qt,T as Kh,L as Jh,h as ot,i as Cs,j as Xi,k as Qh,l as cl,m as dt,n as We,o as st,p as To,q as je,r as jt,s as tc,t as ul,U as dl,W as hs,P as ui,u as Ne,N as Rn,v as cs,w as ke,G as W,x as mt,y as Zi,z as Yi,A as ne,H as be,J as gs,K as fa,X as pa,Y as Zt,Z as ma,_ as fl,$ as oe,a0 as qa,a1 as ec,a2 as sc,a3 as va,a4 as Me,a5 as ic,a6 as pl,a7 as oc,a8 as ga,a9 as xa,aa as ya,ab as nc,ac,ad as Ln,ae as ml,af as rc,ag as Ci,ah as vl,ai as Ue,aj as Di,ak as lc,al as hc,am as cc,an as uc,ao as dc,ap as fc,aq as gl,ar as pc,as as mc,at as vc,au as xl,av as _o,aw as gc,ax as xc,ay as yc,az as wc,aA as yl,aB as bc,aC as Mc,aD as kc,aE as Sc,aF as zc,aG as Ac,aH as Pc,aI as wl,aJ as Tc,aK as Va,aL as ja,aM as Ha,aN as $a,aO as Ga,aP as _c,aQ as Cc,aR as Rc}from"./three-1udO56We.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const Lc=""+new URL("along-B71QpJ2P.srm",import.meta.url).href,Ic=""+new URL("architecture-DZ7ZMrct.srm",import.meta.url).href,Ec=""+new URL("coast-8bZNFMii.srm",import.meta.url).href,Dc=""+new URL("crossing-BXyMYoMS.srm",import.meta.url).href,Nc=""+new URL("harbor-CgNFOgOk.srm",import.meta.url).href,Fc=""+new URL("ink-rwRBaXI6.srm",import.meta.url).href,Oc=""+new URL("landscape-CerJw5xQ.srm",import.meta.url).href,Bc=""+new URL("motorway-KS3ozpeF.srm",import.meta.url).href,Wc=""+new URL("passengers-BDHo7rMG.srm",import.meta.url).href,Uc=""+new URL("polar-D_FO1KNl.srm",import.meta.url).href,qc=""+new URL("reef-DnJUUAVz.srm",import.meta.url).href,Vc=""+new URL("starry-DLJgIksC.srm",import.meta.url).href,jc=""+new URL("stations-BmatA7BX.srm",import.meta.url).href,Hc=""+new URL("train-B6S2KYFV.srm",import.meta.url).href,$c=""+new URL("whale-NXKbkCZ1.srm",import.meta.url).href,K=10.5,wa=240*K,Pt=200,bl=["极低","低","中","高","极高","终极"],X=7.8,se=12.613,Co=[{label:"高",min:15,max:30},{label:"中",min:30,max:60},{label:"低",min:60,max:120},{label:"极低",min:120,max:240}],Ro=[{label:"高",min:30,max:45},{label:"中",min:30,max:60},{label:"低",min:45,max:75},{label:"极低",min:60,max:120}],oi=1e4,Ni=10,_t=5.6,As=[2.696,8.955,15.171],Lt=16.4,Ml=.42,Mt=Lt+Ml,Jt={yaw:80,pitch:.119,pivotAhead:1.5,pivotX:.652,pivotY:.581},Le=-24,Z=36,me=Z/2,Lo=8,Gc=[6,12,24],ba=18,Ma=3,ni=2.5,kl=[0,512,1024,1536,2048,4096],In=[0,320,640,960,1280,1600,1920],Sl=[0,256,384,512,768,1024,1536],zl=[0,24,30,45,60,90,120],Al=[10,30,60,300,900],xo=5.58,Pl=.024,Xc=.085,Tl="sea-railway.1",q=Math.PI*2,j=(a,t=0,e=1)=>Math.max(t,Math.min(a,e)),ft=(a,t)=>(a%t+t)%t,Ot=(a,t,e,s)=>a+(t-a)*(1-Math.exp(-e*s)),S=(a,t,e)=>{const s=j((e-a)/(t-a));return s*s*(3-2*s)};function Fi(a){const{yaw:t,pitch:e,pivotAhead:s,pivotX:i,pivotY:o}=Jt,n=t*Math.PI/180,r=1/Math.hypot(1,e),l=2*Mt+Lt/2,h=1.515,c=h*Math.cos(n)+l*Math.sin(n),u=(l*Math.cos(n)-h*Math.sin(n))*r,d=Math.min(78,2*Math.atan(Math.tan(21*Math.PI/180)*(16/9)/a)*180/Math.PI),f=Math.tan(d*Math.PI/360),m=a*f,p=s*Math.sin(n),g=s*Math.cos(n)*r,y=2*i*m,v=c/y-u,b=(v+Math.sqrt(v*v-4*p*u/y))/2,w=(b-g)*r,M=.5-i-p/(2*m*b),k=.5-o-g*e/(2*f*b);return{distance:w,fov:d,offsetX:M,offsetY:k}}function Zc(a,t=0,e=1){const s=Math.PI/180,i=(Jt.yaw+t)*s,o=(59-t*.41)*s,n=i-(i+o)*e,r=Math.sin(Math.PI*e)**2,l=Math.max(14.7+4.8*(1-e),6.1/a),h=l+11.2*r,c=.166-.054*e,u=l*c+.84*r;function d(b,w){const M=Math.sin(b),k=Math.cos(b),z=Math.hypot(1,w),A=Math.min(-1.47*k,-.635*M)/(l*z+(1.47*M-.066)/z),T=((1.52*k+Lt*.5*M)/(l*z+(Lt*.5*k-1.52*M)/z)-A)/.655;return{width:T,offset:.155+A/T}}const f=d(i,.166),m=d(o,.112),p=(f.width+(m.width-f.width)*e)*l/h,g=2*Math.atan(p/(2*a))/s,y=-n*(n>=0?f.offset/i:m.offset/o),v=-.046+.043*e+j((a-1.78)*.18,0,.153);return{x:h*Math.sin(n),y:2.05+u,z:-h*Math.cos(n),fov:g,offsetX:y,offsetY:v}}function tt(a){let t=a>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const Xs=24;function Xe(a){const t=ft(a,Z)*Xs/Z,e=Math.floor(t),s=i=>xo-4*Xc*i*(Xs-i)/Xs**2;return s(e)+(s(e+1)-s(e))*(t-e)}const Zs=[{name:"丰沙尔",lat:32.65,lon:-16.91,tz:"Atlantic/Madeira"},{name:"镰仓",lat:35.319,lon:139.547,tz:"Asia/Tokyo"},{name:"青岛",lat:36.067,lon:120.383,tz:"Asia/Shanghai"},{name:"厦门",lat:24.479,lon:118.09,tz:"Asia/Shanghai"},{name:"大连",lat:38.914,lon:121.615,tz:"Asia/Shanghai"},{name:"香港",lat:22.3,lon:114.17,tz:"Asia/Hong_Kong"},{name:"花莲",lat:23.99,lon:121.612,tz:"Asia/Taipei"},{name:"新加坡",lat:1.29,lon:103.85,tz:"Asia/Singapore"},{name:"悉尼",lat:-33.86,lon:151.21,tz:"Australia/Sydney"},{name:"旧金山",lat:37.8,lon:-122.42,tz:"America/Los_Angeles"},{name:"雷克雅未克",lat:64.147,lon:-21.94,tz:"Atlantic/Reykjavik"}],Io={auto:"实时",clear:"晴",cloudy:"多云",overcast:"阴",lightRain:"小雨",moderateRain:"中雨",heavyRain:"大雨",lightSnow:"小雪",moderateSnow:"中雪",heavySnow:"大雪"},Rs={whale:{label:"蓝鲸跃水",seconds:5.2,hour:10,sky:"clear"},fireworks:{label:"夜空烟花",seconds:20,hour:22,sky:"clear"},rainbow:{label:"雨后彩虹",seconds:42,hour:10,sky:"clear"},fireflies:{label:"萤火虫",seconds:20,hour:21,sky:"clear"},sunrise:{label:"日出火烧云",seconds:18,hour:6,sky:"cloudy"},sunset:{label:"日落火烧云",seconds:18,hour:18,sky:"cloudy"},lightning:{label:"近海雷击",seconds:6,hour:16,sky:"heavyRain"}},Oi={极低:{farDetail:0,windowReflection:0,cloudShadows:!1,highlights:!1,dpr:.5,antialias:!1,multisample:!1,outline:!1,inkWeight:.5,shadows:0,reflection:0,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:2,flora:0,particles:0},低:{farDetail:1,windowReflection:256,cloudShadows:!0,highlights:!1,dpr:.8,antialias:!0,multisample:!1,outline:!0,inkWeight:.8,shadows:512,reflection:320,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:3,flora:.5,particles:.5},中:{farDetail:2,windowReflection:512,cloudShadows:!0,highlights:!0,dpr:1,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:1536,reflection:640,fullReflection:!0,detail:1,cloudSegments:12,cloudCount:5,flora:1,particles:1},高:{farDetail:3,windowReflection:768,cloudShadows:!0,highlights:!0,dpr:1.5,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:2048,reflection:960,fullReflection:!0,detail:2,cloudSegments:12,cloudCount:6,flora:1.5,particles:1.5},极高:{farDetail:4,windowReflection:1024,cloudShadows:!0,highlights:!0,dpr:2.5,antialias:!0,multisample:!0,outline:!0,inkWeight:1.2,shadows:4096,reflection:1280,fullReflection:!0,detail:2,cloudSegments:24,cloudCount:7,flora:2,particles:2},终极:{farDetail:5,windowReflection:1536,cloudShadows:!0,highlights:!0,dpr:Ma,antialias:!0,multisample:!0,outline:!0,inkWeight:1.8,shadows:4096,reflection:1920,fullReflection:!0,detail:3,cloudSegments:24,cloudCount:Lo,flora:ni,particles:ni}};function Yc(a){return Object.keys(Oi).find(t=>Object.keys(a).every(e=>Oi[t][e]===a[e]))??"自定义"}const _l={natural:"自然线路",straight:"全程直线",gentle:"舒缓微弯",sweeping:"大弯道",serpentine:"连续 S 弯"};function Kc(){return{place:{...Zs[0]},manualHour:null,weather:"auto",wind:null,rate:1,stopAtStations:!0,stationFrequency:1,trafficFrequency:1,crowd:1,closeView:!1,trackType:"natural",frameLimit:0,adaptive:!1,powerSave:!1,weatherPeriod:10,quality:{...Oi.中,dpr:Math.round(j(globalThis.devicePixelRatio||1,1,1.5)*10)/10}}}function le(a,t,e,s){return typeof a=="number"&&Number.isFinite(a)?j(a,e,s):t}function Jc(){const a=Kc();try{const t=JSON.parse(localStorage.getItem(Tl)||"{}"),e=t.place;if(e&&Number.isFinite(e.lat)&&Number.isFinite(e.lon)){const n=j(e.lat,-90,90),r=j(e.lon,-180,180);a.place=Zs.find(l=>l.lat===n&&l.lon===r)??{lat:n,lon:r,name:"自定义",tz:""}}t.manualHour!=null&&(a.manualHour=le(t.manualHour,12,0,24));const s=String(t.weather??"");s==="rain"?a.weather="moderateRain":s==="snow"?a.weather="moderateSnow":t.weather&&Object.hasOwn(Io,t.weather)&&(a.weather=t.weather),t.wind&&Number.isFinite(t.wind.speed)&&Number.isFinite(t.wind.direction)&&(a.wind={speed:j(t.wind.speed,0,20),direction:ft(t.wind.direction,360)}),a.rate=le(t.rate,1,.5,oi),a.stopAtStations=t.stopAtStations!==!1,a.closeView=t.closeView===!0,t.trackType&&Object.hasOwn(_l,t.trackType)&&(a.trackType=t.trackType),a.stationFrequency=Math.round(le(t.stationFrequency,1,0,Ro.length-1)),a.trafficFrequency=Math.round(le(t.trafficFrequency,1,0,Co.length-1)),t.crowd!==void 0&&[0,.5,1,1.5].includes(t.crowd)&&(a.crowd=t.crowd),t.frameLimit!=null&&zl.includes(t.frameLimit)&&(a.frameLimit=t.frameLimit),t.weatherPeriod!=null&&Al.includes(t.weatherPeriod)&&(a.weatherPeriod=t.weatherPeriod),a.adaptive=t.adaptive===!0,a.powerSave=t.powerSave===!0;const i=t.quality,o=a.quality;if(i){o.dpr=le(i.dpr,o.dpr,.5,Ma),o.antialias=typeof i.antialias=="boolean"?i.antialias:o.antialias,o.multisample=typeof i.multisample=="boolean"?i.multisample:o.multisample,o.outline=typeof i.outline=="boolean"?i.outline:o.outline,o.inkWeight=le(i.inkWeight,1,.5,1.8),o.shadows=kl.includes(i.shadows)?i.shadows:o.shadows,o.reflection=In.includes(i.reflection)?i.reflection:o.reflection,o.fullReflection=i.fullReflection!==!1,o.windowReflection=Sl.includes(i.windowReflection)?i.windowReflection:[0,256,512,768,1024,1024,1536][In.indexOf(o.reflection)],o.cloudShadows=typeof i.cloudShadows=="boolean"?i.cloudShadows:o.shadows>0,o.highlights=typeof i.highlights=="boolean"?i.highlights:o.reflection>=640,o.detail=Math.round(le(i.detail,o.detail,0,3));const n=o.detail===3?5:o.detail===2?o.shadows>=4096?4:3:o.detail===1?2:o.shadows?1:0;o.farDetail=Math.round(le(i.farDetail,n,0,bl.length-1));const r=le(i.cloudSegments,o.cloudSegments,6,28),l=Math.round(le(i.cloudCount,o.cloudCount,2,22));o.cloudSegments=r<10?6:r<20?12:24,o.cloudCount=r===8&&l===5?3:l<=Lo?l:Math.min(Lo,Math.round(2.5+l/4)),o.flora=le(i.flora,1,0,ni),o.particles=le(i.particles,1,0,ni)}}catch{}return a}function Qc(a){try{localStorage.setItem(Tl,JSON.stringify(a))}catch{}}function Cl(a){return a.powerSave?Math.min(30,a.frameLimit||30):a.frameLimit}function Xa(a,t){const e={...a.quality};return a.powerSave&&(e.dpr=Math.min(1,e.dpr),e.multisample=!1,e.fullReflection=!1,e.shadows=Math.min(512,e.shadows),e.reflection=Math.min(320,e.reflection),e.windowReflection=0,e.highlights=!1,e.detail=0,e.farDetail=0,e.cloudCount=Math.min(3,e.cloudCount),e.cloudSegments=6,e.flora=Math.min(.6,e.flora),e.particles=Math.min(.6,e.particles)),!a.adaptive||!t||(t>=1&&(e.fullReflection=!1,e.reflection=Math.min(e.reflection,640),e.windowReflection=Math.min(e.windowReflection,384),e.shadows=Math.min(e.shadows,1536),e.detail=Math.min(e.detail,1),e.farDetail=Math.min(e.farDetail,2)),t>=2&&(e.multisample=!1,e.reflection=Math.min(e.reflection,320),e.windowReflection=0,e.shadows=Math.min(e.shadows,512),e.particles*=.7,e.detail=0,e.farDetail=Math.min(e.farDetail,1)),t>=3&&(e.dpr=Math.min(e.dpr,Math.max(.7,Math.min(1.5,e.dpr*.75)))),t>=4&&(e.farDetail=0,e.reflection=e.shadows=0,e.cloudShadows=e.highlights=!1,e.dpr=Math.min(e.dpr,.8),e.cloudSegments=6,e.cloudCount=Math.min(e.cloudCount,3))),e}const Bi={classic:{name:"经典红白",number:"01",subtitle:"白瓷车身 · 朱红腰线"},starry:{name:"星月夜",number:"02",subtitle:"群青厚涂 · 金箔星轨"},ink:{name:"丹青 · 游鱼",number:"03",subtitle:"素纸白描 · 朱鲤相随"}},En="sea-railway.liveries.1";class t0{constructor(t=Math.random){x(this,"data",{seen:!1,misses:0,unlocked:!1,ink:!1,selected:"classic"});x(this,"revision",0);x(this,"persistent",!0);this.random=t,this.refresh()}refresh(){let t;try{t=localStorage.getItem(En)}catch{this.persistent=!1;return}if(!t)return;let e;try{e=JSON.parse(t)}catch{return}if(!e||typeof e!="object")return;const s=this.data,i=s.seen||e.seen===!0,o=s.unlocked||e.unlocked===!0,n=s.ink||e.ink===!0,r=e.selected==="classic"||e.selected==="starry"&&e.unlocked===!0||e.selected==="ink"&&e.ink===!0?e.selected:s.selected,l=o?0:e.seen===!0&&typeof e.misses=="number"&&Number.isInteger(e.misses)?Math.min(19,Math.max(s.misses,e.misses)):s.misses;(s.ink!==n||s.seen!==i||s.unlocked!==o||s.selected!==r||s.misses!==l)&&(this.data={seen:i,unlocked:o,selected:r,misses:l,ink:n},this.revision++)}save(){this.revision++;try{localStorage.setItem(En,JSON.stringify(this.data)),this.persistent=!0}catch{this.persistent=!1}}get selected(){return this.data.selected}get unlocked(){return this.data.unlocked}get inkUnlocked(){return this.data.ink}receiveKoi(){return this.refresh(),this.inkUnlocked?!1:(this.data.ink=!0,this.data.selected="ink",this.save(),!0)}get seen(){return this.data.seen}get chance(){return this.data.seen&&!this.data.unlocked?(1+this.data.misses)*5:0}select(t){return!Object.hasOwn(Bi,t)||t==="starry"&&!this.unlocked||t==="ink"&&!this.inkUnlocked?!1:(t!==this.selected&&(this.data.selected=t,this.save()),!0)}completeNight(){this.seen||(this.refresh(),!this.seen&&(this.data.seen=!0,this.save()))}draw(t,e,s){return this.unlocked||e!=="day"||s!=="clear"||!(t>=14&&t<18)||(this.refresh(),!this.chance)?!1:this.random()*100<this.chance?!0:(this.data.misses=Math.min(19,this.data.misses+1),this.save(),!1)}completeLetter(){this.unlocked||(this.refresh(),!this.unlocked&&(this.data.unlocked=!0,this.data.selected="starry",this.data.misses=0,this.save()))}}const Ms=Math.PI/180,Ht=a=>Math.sin(a*Ms),Ve=a=>Math.cos(a*Ms);function Ri(a,t,e){const s=(a/864e5-10957.5)/36525,i=ft(280.46646+s*(36000.76983+3032e-7*s),360),o=357.52911+s*(35999.05029-1537e-7*s),n=.016708634-s*(42037e-9+1267e-10*s),r=Ht(o)*(1.914602-s*(.004817+14e-6*s))+Ht(2*o)*(.019993-101e-6*s)+Ht(3*o)*289e-6,l=125.04-1934.136*s,h=i+r-.00569-.00478*Ht(l),c=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Ve(l),u=Math.asin(Ht(c)*Ht(h))/Ms,d=Math.tan(c*Ms/2)**2,f=4/Ms*(d*Ht(2*i)-2*n*Ht(o)+4*n*d*Ht(o)*Ve(2*i)-.5*d*d*Ht(4*i)-1.25*n*n*Ht(2*o)),m=ft(a/6e4+f+4*e,1440)/4-180,p=j(Ht(t)*Ht(u)+Ve(t)*Ve(u)*Ve(m),-1,1),g=-Ve(u)*Ht(m),y=Ve(t)*Ht(u)-Ht(t)*Ve(u)*Ve(m),v=Math.asin(p)/Ms,b=ft(Math.atan2(g,y)/Ms,360),w=v<-6?"night":v>8?"day":m<0?"sunrise":"sunset";return{elevation:v,azimuth:b,phase:w,day:S(-7,9,v),twilight:S(-9,-1,v)*(1-S(2,13,v)),x:g,y:p,z:-y}}const Za=new Map;function oo(a,t,e){if(!t)return e;try{let s=Za.get(t);s||(s=new Intl.DateTimeFormat("en-GB",{timeZone:t,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),Za.set(t,s));const i=Object.fromEntries(s.formatToParts(a).map(n=>[n.type,Number(n.value)])),o=Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second);return Math.round(o/1e3-Math.floor(a/1e3))}catch{return e}}function e0(a,t){return ft(a/1e3+t,86400)/3600}function Ya(a){const t=ft(Math.floor(a*60+1e-7),1440);return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,"0")).join(":")}class s0{constructor(){x(this,"virtualUTC",null);x(this,"minute",-1);x(this,"lastZone","");x(this,"offset",0)}setHour(t,e,s,i=Date.now()){if(this.minute=-1,t===null){this.virtualUTC=null;return}const n=Math.floor((i+oo(i,e,s)*1e3)/864e5)*864e5+t*36e5,r=n-oo(n,e,s)*1e3;this.virtualUTC=n-oo(r,e,s)*1e3}tick(t,e,s,i,o=Date.now()){this.virtualUTC===null&&e!==1&&(this.virtualUTC=o),this.virtualUTC!==null&&(this.virtualUTC+=t*e*1e3);const n=this.virtualUTC??o,r=Math.floor(n/6e4);return(r!==this.minute||this.lastZone!==s||!s)&&(this.minute=r,this.lastZone=s,this.offset=oo(n,s,i)),{utc:n,hour:e0(n,this.offset),dateId:Math.floor((n+this.offset*1e3)/864e5)}}}const Rl={lightRain:[.25,0],moderateRain:[.6,0],heavyRain:[1,0],lightSnow:[0,.25],moderateSnow:[0,.6],heavySnow:[0,1]};function i0(a,t){const s=Math.max(a.precipitation,a.rain+a.showers,0)*3600/(a.interval&&a.interval>0?a.interval:3600),i=a.weather_code,o=s>0?+(s>=(t?.5:2.5))+ +(s>=(t?1.5:7.5)):[55,65,67,75,82,86,95,96,99].includes(i)?2:[53,57,63,73,81].includes(i)?1:0;return t?["lightSnow","moderateSnow","heavySnow"][o]:["lightRain","moderateRain","heavyRain"][o]}function o0(a){const t=a.current;if(![t?.weather_code,t?.cloud_cover,t?.precipitation,t?.rain,t?.showers,t?.is_day,a.utc_offset_seconds].every(Number.isFinite)||!a.timezone)throw new Error("气象数据不完整");const s=t.weather_code,i=s>=71&&s<=77||s===85||s===86,n=s>=51||Math.max(t.rain,t.showers,t.precipitation)>0||i?i0(t,i):null,[r,l]=n?Rl[n]:[0,0],h=j(t.cloud_cover/100);return{kind:n||(s>=3||h>=.83?"overcast":s===2||h>.32?"cloudy":"clear"),cloud:h,code:s,wet:r,snow:l,wind:typeof t.wind_speed_10m=="number"&&Number.isFinite(t.wind_speed_10m)&&typeof t.wind_direction_10m=="number"&&Number.isFinite(t.wind_direction_10m)?{speed:j(t.wind_speed_10m,0,32),direction:ft(t.wind_direction_10m,360)}:void 0,isDay:t.is_day===1,sunrise:a.daily?.sunrise?.[0]??"",sunset:a.daily?.sunset?.[0]??"",tz:a.timezone,offset:a.utc_offset_seconds,offline:!1}}function Dn(a){return{kind:"cloudy",cloud:.48,wet:0,snow:0,code:2,sunrise:"",sunset:"",isDay:null,tz:a.tz,offset:Math.round(a.lon/15)*3600,offline:!0}}function Ie(a,t){if(t==="auto")return a;const[e,s]=t==="clear"||t==="cloudy"||t==="overcast"?[0,0]:Rl[t],i=t==="clear"?.21:t==="cloudy"?.56:t==="overcast"?.93:.8+.2*(e+s);return{...a,kind:t,cloud:i,wet:e,snow:s,wind:void 0}}const n0={clear:{speed:2.9,direction:58},cloudy:{speed:4.8,direction:47},overcast:{speed:6.2,direction:35},lightRain:{speed:4.4,direction:67},moderateRain:{speed:7.6,direction:55},heavyRain:{speed:12.6,direction:42},lightSnow:{speed:2.4,direction:332},moderateSnow:{speed:4.8,direction:348},heavySnow:{speed:8.2,direction:18}};function Nn(a,t=null){return t??a.wind??n0[a.kind]}class a0{constructor(t,e=10){x(this,"timer");x(this,"request");x(this,"active",!1);x(this,"report");this.place=t,this.period=e,this.report=Dn(t)}setPeriod(t){this.period!==t&&(this.period=t,this.active&&(clearInterval(this.timer),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}setPlace(t){this.place=t,this.report=Dn(t),this.setActive(this.active,!0)}setActive(t,e=!1){t===this.active&&!e||(this.active=t,clearInterval(this.timer),this.request?.abort(),this.request=void 0,t&&(this.poll(),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}async poll(){if(!this.active||this.request)return;const t=new AbortController;this.request=t;const e=new URLSearchParams({latitude:String(this.place.lat),longitude:String(this.place.lon),current:"weather_code,cloud_cover,precipitation,rain,showers,is_day,wind_speed_10m,wind_direction_10m",wind_speed_unit:"ms",daily:"sunrise,sunset",timezone:"auto",forecast_days:"1"}),s=window.setTimeout(()=>t.abort(),8e3);try{const i=await fetch("https://api.open-meteo.com/v1/forecast?"+e,{signal:t.signal,cache:"no-store",credentials:"omit"});if(!i.ok)throw new Error(String(i.status));const o=o0(await i.json());this.request===t&&!t.signal.aborted&&(this.report=o)}catch{this.request===t&&(this.report={...this.report,offline:!0})}finally{clearTimeout(s),this.request===t&&(this.request=void 0)}}}const Wi=75,Ys=26,ye=60.8,ka={dragon:"鲤跃龙门",kun:"鲲鹏出海",brush:"画师落笔",lotus:"十里莲华",cranes:"万鹤归山",mirror:"天地倒转",village:"江南旧梦",cloud:"云中见龙",bloom:"墨雨生花"},Os=Object.keys(ka),Ut=a=>a==="ink"||a==="changan",r0=(a,t)=>a==="day"&&(t==="clear"||t==="cloudy"),l0=a=>a>=15?100:Math.min(20,5+2*a),Fn="sea-railway.ink-log.1";class h0{constructor(t=Math.random){x(this,"data",{visited:!1,dry:0,waits:0,cruise:0,pending:!1,remaining:[]});x(this,"sinceSave",0);x(this,"snapshot");this.random=t,this.refresh()}refresh(){try{const t=localStorage.getItem(Fn);if(!t||this.snapshot===t)return;const e=JSON.parse(t);if(!e||typeof e!="object")return;const s=this.data;this.snapshot=t,s.visited=s.visited||e.visited===!0,s.pending=s.visited&&e.pending===!0,Number.isFinite(e.dry)&&(s.dry=j(Math.floor(e.dry),0,15));const i=Number.isFinite(e.waits)?j(Math.floor(e.waits),0,4):0,o=Number.isFinite(e.cruise)?j(e.cruise,0,120):0;(s.pending||i>s.waits||i===s.waits&&o>s.cruise)&&(s.waits=i,s.cruise=o),Array.isArray(e.remaining)&&(s.remaining=[...new Set(e.remaining.filter(n=>Os.includes(n)))]),e.last&&Os.includes(e.last)&&(s.last=e.last)}catch{}}get visited(){return this.data.visited}get pending(){return this.data.pending}get chance(){return l0(this.data.dry)}get invitationChance(){return 20*(this.data.waits+1)}get miles(){return this.data.cruise}write(){this.sinceSave=0;try{const t=JSON.stringify(this.data);localStorage.setItem(Fn,t),this.snapshot=t}catch{}}flush(){this.sinceSave>0&&(this.refresh(),this.write())}draw(t){this.refresh(),this.data.dry=t?0:Math.min(15,this.data.dry+1),this.write()}complete(){this.refresh(),this.data.visited||(this.data.visited=!0,this.write())}tick(t,e,s){const i=this.data;if(!(!i.visited||!e||s||i.pending))if(i.cruise+=t,this.sinceSave+=t,i.cruise>=120){if(this.refresh(),i.pending||i.cruise<120)return;i.cruise-=120,this.random()*100<this.invitationChance?i.pending=!0:i.waits=Math.min(4,i.waits+1),this.write()}else this.sinceSave>=12&&this.flush()}collect(){this.refresh(),this.data.pending=!1,this.data.cruise=this.data.waits=0,this.write()}dream(t,e=!1){const s=this.data,i=tt(t^37525472),o=e?Os:s.remaining.length?s.remaining:Os.filter(n=>n!==s.last);return o[Math.floor(i()*o.length)]}open(t){this.refresh();const e=this.data;e.remaining=(e.remaining.length?e.remaining:Os).filter(s=>s!==t),e.last=t,this.write()}}const Zo=32*K,Ll=147,Il=12.6,Li=new C(0,3.849,2.196),Eo=-62,Do=70.9*K,Ki=a=>Il*(1-S(0,Ll,Math.abs(a-Zo)));function c0(a){return S(Eo-38,Eo-4,a)*(1-S(Do+2,Do+39,a))}const Sa=`
uniform vec4 uCauseway;
float gradeAt(float z){
  return uCauseway.x*${Il.toFixed(4)}*(1.-smoothstep(0.,${Ll.toFixed(4)},abs(uCauseway.y-z-${Zo.toFixed(4)})));
}
`,Ui=[{at:6.74,span:2.66,side:1,z:5.1,high:7.9},{at:10.73,span:2.71,side:-1,z:1.8,high:8.6},{at:14.76,span:3.21,side:1,z:6.7,high:10.41}],No=new Ke([new C(-11.6,-1.021,9.42),new C(-10.2,1.52,8.31),new C(-8.11,4.46,6.08),new C(-6.42,6.45,4.41),new C(-4.37,7.94,2.74),new C(-2.43,7.52,1.68),new C(-.91,5.97,1.51),Li]),ls=ye-4.28,u0=No.getPoint(.001).sub(No.getPoint(0)).multiplyScalar(1e3/(ye-ls)),On=(a,t)=>new C(-17.2*a.side,(t?-4:4)*(a.high+.86),-6).divideScalar(a.span),Ka=Ui.map((a,t)=>{const e=Ui[t-1];return{start:e?e.at+e.span:a.at-1.48,end:a.at,a:new C(a.side*8.6,e?-.86:-1.033,e?e.z-3:8.09),b:new C(a.side*8.6,-.86,a.z+3),v:e?On(e,!0):new C,w:On(a,!1)}}),Bs=Ui[2],Bn={start:Bs.at+Bs.span,end:20.07,a:new C(-8.6,-.86,Bs.z-3),b:new C(-11.6,-3.971,Bs.z-3),v:On(Bs,!0),w:new C},Ja={start:ls-2.52,end:ls,a:Bn.b,b:No.getPoint(0),v:Bn.w,w:u0};function Qo(a,t,e){const s=a.end-a.start,i=j((t-a.start)/s),o=s*i*(1-i);return e.lerpVectors(a.a,a.b,i*i*(3-2*i)).addScaledVector(a.v,o*(1-i)).addScaledVector(a.w,-o*i),a.end<=Bs.at&&(e.y=-.86+2.01*Math.tanh((e.y+.86)/2.01)),e}function yo(a,t){if(a>=ls)return No.getPoint(j((a-ls)/(ye-ls)),t);if(a>=Ja.start)return Qo(Ja,a,t);for(let e=0;e<Ui.length;e++){const s=Ui[e];if(a<s.at)return Qo(Ka[e],a,t),e===0&&(t.x+=.7*Math.sin(a*1.42)*(1-S(3.7,Ka[e].start,a))),t;const i=(a-s.at)/s.span;if(i<=1)return t.set(s.side*8.6*(1-2*i),-.86+4*i*(1-i)*(s.high+.86),s.z+3-6*i)}return Qo(Bn,a,t)}const d0=[[0,35,8,-12,0,2,10,64],[3.5,24,5,-9,1,2,7,63],[6,18,3.65,-4,5.4,1.31,6.7,59],[8.1,19,5,-8,0,5,5,61],[10.24,3.9,6.7,-19,-3.26,1.91,1.1,59],[12.26,-3.5,5.7,-18,.4,4.77,1.5,60],[14.11,-18,6.12,-12,2.67,2.14,3.6,64],[16.6,-30,7.95,-10,-1.77,5.74,6,64],[19.3,-41,10,-8,0,3,6,63],[24,-61,12,-14,0,3,8,62],[30,-84,8,-17,0,6.1,13,69],[34,-92,10,13,0,6.4,-4,68],[39,-57,17,29,0,6,-27,68],[42,-25,20,34,0,8.4,-27,72],[45,2.45,11.8,18,0,6.7,-19,67],[47.4,2.45,8.27,13,0,3.43,-18,61],[49.45,1.92,7.36,10,0,3.91,-23,65],[51.42,-4,7.4,6,0,3.51,-18,68],[54,-15.27,5.74,-8,-4.3,2.44,5.5,65],[56.4,-18.4,3.38,-9,-8.18,1.86,7.65,60],[58.6,-13.1,6.57,-9,-4.06,6.614,3.12,52],[60.8,-8.56,8.96,-4.75,0,3.76,2.188,52],[63.24,-16.11,9.64,-5.03,0,3.41,6,62],[67,-35,8.65,-10,0,2.45,13,64],[71,-48,8,-13,0,2,14,68],[Wi,-46,8,-12,0,2,11,66]],tn=new C,pi=new C,no=new C;function f0(a,t,e,s){const i=d0;let o=0;for(;o<i.length-2&&i[o+1][0]<t;)o++;const n=i[o],r=i[o+1],l=i[Math.max(0,o-1)],h=i[Math.min(o+2,i.length-1)],c=r[0]-n[0],u=j((t-n[0])/c),d=u*u*(3-2*u);function f(y){const v=(r[y]-l[y])/(r[0]-l[0]),b=(h[y]-n[y])/(h[0]-n[0]);return n[y]*(1-d)+r[y]*d+c*u*(1-u)*(v*(1-u)-b*u)}tn.set(f(1),f(2),f(3)),pi.set(f(4),f(5),f(6));const m=Ki(t*K);tn.y+=m*(1-.93*S(23,28,t)*(1-S(35,42,t))),pi.y+=m*(.94-.56*S(25,30,t)*(1-S(35,41,t)));const p=Math.max(S(5.2,6.27,t)*(1-S(17.86,19.51,t)),S(54.2,56.72,t)*(1-S(ye,62.1,t)));p>0&&(yo(t,no),no.y=Math.max(.84,no.y),pi.lerp(no,p*(s?.28:.56))),a.position.copy(tn),a.lookAt(pi);const g=f(7)+(s?6:0);return a.fov=j(2*Math.atan(Math.tan(g*Math.PI/360)/Math.max(.69,e))*180/Math.PI,30,92),a.near=.124,a.aspect=e,a.clearViewOffset(),a.updateProjectionMatrix(),a.updateMatrixWorld(),pi}const as=6,Qa=K*as*.5;class Wn{constructor(t=K,e=as,s=Ni,i=!0){x(this,"rampDistance");x(this,"travel",0);x(this,"runningSeconds",0);x(this,"speed",1);x(this,"acceleration",0);x(this,"phase","cruising");x(this,"elapsed",0);x(this,"target",1/0);x(this,"start",0);x(this,"booked",!1);x(this,"hold",0);this.cruise=t,this.ramp=e,this.dwellTime=s,this.service=i,this.rampDistance=t*e*.5}get occupied(){return this.target<1/0}get phaseSeconds(){return this.elapsed}get stopping(){return this.booked&&this.occupied}get dwell(){return this.phase==="dwell"?this.elapsed:-1}get regularStop(){return this.service&&this.hold===this.dwellTime}get doors(){return this.regularStop?S(.48,1.61,this.dwell)*(1-S(8.26,9.42,this.dwell)):0}get bridge(){return this.regularStop?S(.12,.63,this.dwell)*(1-S(9.4,9.9,this.dwell)):0}reset(){this.target=1/0,this.phase="cruising",this.speed=1,this.elapsed=this.acceleration=0,this.booked=!1}book(t,e,s=this.dwellTime){this.hold=s,this.target=t+(e?_t:0),this.booked=e}revise(t,e){this.phase==="cruising"&&this.occupied&&(!e||t+_t-this.travel>=this.rampDistance)&&this.book(t,e)}advance(t){let e,s=t;for(;t>1e-9;){if(this.phase==="cruising"){const n=this.target-(this.booked?this.rampDistance:0),r=Math.max(0,(n-this.travel)/this.cruise);if(r>t){this.travel+=t*this.cruise;break}if(t-=r,this.travel=n,!this.booked){e={at:n,stopped:!1},this.target=1/0;continue}this.start=n,this.phase="braking",this.elapsed=0;continue}const i=this.phase==="dwell"?this.hold:this.ramp,o=Math.min(t,i-this.elapsed);if(this.phase==="dwell"&&(s-=o),this.elapsed+=o,t-=o,this.phase!=="dwell"){const n=this.elapsed/this.ramp,r=this.phase==="braking"?1:-1;this.speed=.5+.5*r*Math.cos(Math.PI*n),this.acceleration=-r*Math.sin(Math.PI*n),this.travel=this.start+this.rampDistance*(n+r*Math.sin(Math.PI*n)/Math.PI)}if(this.elapsed<i-1e-9)break;this.elapsed=this.acceleration=0,this.phase==="braking"?(this.start=this.travel=this.target,this.target=1/0,this.phase="dwell",this.speed=0,e={at:this.travel,stopped:!0}):this.phase==="dwell"?this.phase="departing":(this.speed=1,this.phase="cruising")}return this.runningSeconds+=s,e}}const Rt=15,Ye=30,qi=new C(1.495,3.398,1.806),Ce=new C(-4.94,2.422,-2.81),za=new hi(-.089,-2.219,0,"YXZ"),ks=2.128,Ss=1.362,Un=new C(.092*ks,.343*Ss,.028),El=Un.clone().applyEuler(za).add(Ce);El.z+=_t;const p0=new Ke([El,new C(-5.78,3.31,3.48),new C(-5.11,3.86,5.36),new C(-3.73,3.58,1.78),new C(-3.34,2.69,-2.62),new C(-.57,2.97,-4.22),new C(2.95,3.63,-2.58),new C(4.52,4.26,3.52),new C(4.75,5.33,10.83),new C(2.57,7.53,15.41),new C(-2.73,7.51,13.76),new C(-4.18,4.89,7.2),new C(-3.35,3.07,.15),new C(.36,2.48,-2.11),new C(2.61,3.66,-.38),qi],!1,"centripetal");function Ks(a,t){const e=j(a,0,Rt),s=e<1?e*e*(2-e):e>14?15-(15-e)**2*(2-(15-e)):e;return p0.getPoint(s/Rt,t)}class m0{constructor(t,e,s){x(this,"star",new C);x(this,"anchor");x(this,"shoreZ");x(this,"approach",0);x(this,"dwell",-1);x(this,"flight",-1);x(this,"age",-1);this.motion=t,this.replay=s,this.anchor=e,this.shoreZ=t.travel-e}get inPainting(){return this.age>=0}get nightStart(){return this.anchor+_t+(Rt-as*.5)*K}get timeToNight(){return(this.anchor+_t-this.motion.travel)/K+as*.5+Rt}update(t,e,s){const i=this.motion;this.shoreZ=i.travel-this.anchor,this.age=s?e:-1,this.dwell=i.dwell,this.approach=i.phase==="braking"?S(3.45,5.99,i.phaseSeconds):i.phase==="dwell"||t<=Rt+1e-5?1:0,this.flight=s?Rt+e:i.phase==="departing"||i.phase==="cruising"&&t<Rt?Math.max(0,Rt-t):-1,Ks(this.flight,this.star),this.flight<0&&(this.star.z+=this.shoreZ-_t)}}const v0=new Ke([[-10.2,3.67,-1.87],[-10.78,3.83,-1.62],[-11.64,4.47,-.34],[-11.21,4.03,-3.91],[-8.77,3.81,-8.84],[-2.47,3.68,-12.64],[4.81,3.93,-11.14],[10.89,5.72,-5.2],[14.58,9.45,6.02],[10.86,14.28,20.34],[-3.49,15.72,23.62],[-13.34,11.4,11.84],[-10.21,6.17,-5.67],[-.83,3.77,-12.26],[7.93,4.55,-7.59],[10.34,4.07,-2.71]].map(([a,t,e])=>new C(a,t,e)),!1,"centripetal"),he=wt.lerp;class g0{constructor(){x(this,"eye",new C);x(this,"aim",new C);x(this,"sight",new C);x(this,"station",new C);x(this,"from",new C);x(this,"width",0);x(this,"dx",0);x(this,"dy",0)}arrive(t,e,s,i,o){if(t.flight>=0||t.dwell>=0||o<=0||t.approach>=1)return s;const n=S(.006,.306,o),r=Math.atan2(e.x,-e.z),l=he(17.64,13.23,S(.12,.55,o));this.from.set(l*Math.sin(r),4.22+.233*Math.cos(Math.PI*o),-l*Math.cos(r)),e.lerp(this.from,n);const h=Math.max(11.93,5.21*i);return he(s,Math.min(77,Math.atan(h/(2*l*i))*360/Math.PI),n)}stationView(t,e){const s=Math.max(0,t.dwell),i=S(.24,5.62,s)*(1-S(7.16,10,s))*(e?.44:1);this.eye.set(-10.2+2.18*i,3.67-.606*i,-1.87+2.11*i),this.aim.set(Ce.x+.93-.831*i,Ce.y-.131+.109*i,Ce.z+t.shoreZ-.714+.69*i),this.width=8.75-4.79*i}flightView(t,e){const s=t.flight;v0.getPoint(s/Rt,this.eye);const i=S(0,1.42,s)*(1-S(13.23,15,s)),o=S(12.96,15,s);if(this.aim.set(t.star.x*.664,.638+t.star.y*.685,t.star.z*.88+.564),this.station.set(Ce.x+.93,Ce.y-.131,Ce.z+_t-.714),this.aim.lerp(this.station,1-S(0,1.42,s)),this.aim.lerp(this.sight.set(1.34,3.14,1.862),o),this.width=8.75+4.34*i+6.82*S(6.2,9.55,s)*(1-S(10.1,12.8,s)),e){const n=he(-1.26,1.26,S(.25,14.38,s));this.eye.lerp(this.from.set(17.77*Math.sin(n),5.09,-17.77*Math.cos(n)+2),i),this.aim.lerp(this.sight.set(0,3.19,5.46),.57*i),this.width+=11*i}}nightView(t,e){const s=S(.27,18.75,t),i=S(.18,8.76,t),o=S(12.31,21.89,t),n=i*(1-o),r=56.9+3.2*S(18.75,27.4,t),l=he(10.34,r,s)+n*3.67;this.eye.set(l,he(4.07,8.29,s)+n*.62,he(-2.71,-11.46,s)+10.05*n),this.aim.set(1.34*(1-i),he(3.14,2.07,i),he(1.862,-1.5,o)+10.56*n),this.dx=-.207*o,this.dy=-he(.112,.166,o)*i*Math.min(1,.68*e+.27),this.width=he(8.75,1.48*r,s)+5.82*n}frame(t,e,s,i,o){const n=t.approach*(1-S(Ye-6,Ye,t.age));this.dx=this.dy=0,t.inPainting?this.nightView(t.age,i):t.flight>=0?this.flightView(t,o):this.stationView(t,o),t.flight<0&&(this.width=Math.max(2.031*i,this.width));const r=this.eye.distanceTo(this.aim),l=this.width/(2*i*Math.tan(38.5*Math.PI/180));if(r<l){const c=he(.48,1,S(6,18,t.age));this.eye.sub(this.aim).multiplyScalar(he(1,l/r,c)).add(this.aim)}const h=j(Math.atan(this.width/(2*i*this.eye.distanceTo(this.aim)))*360/Math.PI,16,77);return e.lerp(this.eye,n),s.lerp(this.aim,n),{k:n,fov:h,dx:this.dx,dy:this.dy}}}const qn=252,He=432,en=2*He+1,Dl=Math.PI/180,tr=2*Dl;function zs(){return{x:0,z:0,yaw:0,bank:0}}function x0(a,t,e){const s=tt(a^Math.imul(t,2654435761)^1361172137),i=s(),o=e==="natural"?i<.6?"straight":i<.92?"gentle":i<.99?"sweeping":"serpentine":e,n=s()<.5?-1:1,r=o==="straight"?0:o==="gentle"?4+s()*10:o==="sweeping"?30+s()*25:14+s()*11;return{shape:o,turn:r*Dl*n,ramp:.17+.1*s()}}function y0(a,t){if(!a.turn)return 0;const e=a.shape==="serpentine",s=e?t<.5?2:-2:1;e&&(t=t*2%1);const i=S(0,a.ramp,Math.min(t,1-t));return s*a.turn*i/((1-a.ramp)*qn)}class sn{constructor(t,e){x(this,"cache",new Map);this.seed=t,this.type=e}sample(t){const e=(t+qn*.5)/qn,s=Math.floor(e);let i=this.cache.get(s);return i||(i=x0(this.seed,s,this.type),this.cache.size>=12&&this.cache.delete(this.cache.keys().next().value),this.cache.set(s,i)),y0(i,e-s)}}const Aa=`
uniform highp sampler2D uRoute;
uniform float uBent;
vec4 trackAt(float z){
  float p=clamp(z+${He}.,0.,${2*He-1}.999);
  int i=int(p);
  return mix(texelFetch(uRoute,ivec2(i,0),0),texelFetch(uRoute,ivec2(i+1,0),0),fract(p));
}
mat2 railTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,-s,s,c);
}
vec3 railWarp(vec3 p,vec4 path){
  vec2 q=path.xy+railTurn(path.z)*vec2(p.x,0.);
  return vec3(q.x,p.y+path.w*(p.x-step(3.9,p.x)*${X.toFixed(3)}),q.y);
}
// 从海面坐标投影回切线的垂足，水痕和冰道随两条钢轨走。
vec2 railUV(vec2 p){
  if(uBent<.5 || abs(p.y)>174.)return p;
  float s=p.y;
  vec4 f=trackAt(s);
  s+=dot(p-f.xy,vec2(sin(f.z),cos(f.z)));
  f=trackAt(s);
  return (p-f.xy)*railTurn(f.z)+vec2(0.,s);
}
`;class w0{constructor(t,e="natural"){x(this,"data",new Float32Array(en*4));x(this,"texture",new Xo(this.data,en,1,ca,ua));x(this,"field");x(this,"previous");x(this,"blend",1);x(this,"strength",1);x(this,"held",new Map);x(this,"point",zs());x(this,"front",zs());x(this,"rear",zs());x(this,"lastTravel",NaN);x(this,"changed",!0);x(this,"bent",!1);x(this,"capital");this.seed=t,this.field=new sn(t,e),this.texture.name="双线弧长 · 横移 / 纵移 / 切线角 / 超高",this.texture.needsUpdate=!0,this.update(0,0,[],1)}height(t){return this.capital===void 0?0:Ki(this.capital-t)}fold(t){return this.capital===void 0?0:c0(this.capital-t)}get mode(){return this.field.type}setMode(t,e=!1){t!==this.field.type&&(this.previous=e?void 0:this.field,this.field=new sn(this.seed,t),this.blend=Number(e),this.changed=!0)}reset(t){this.seed=t,this.field=new sn(t,this.mode),this.held.clear(),this.previous=void 0,this.strength=this.blend=1,this.changed=!0,this.lastTravel=NaN}update(t,e,s,i,o=!1){let n=!1;for(const f of s)Math.abs(f-e)>He+130||this.held.has(f)||(this.held.set(f,o||Math.abs(f-e)<95?1:0),n=!0);for(const[f,m]of this.held)e-f>He+130||f-e>117&&!s.includes(f)?(this.held.delete(f),n=!0):m<1&&(this.held.set(f,Math.min(1,m+t/1.8)),n=!0);if(this.previous&&(this.blend=Math.min(1,this.blend+t/3.2),this.blend===1&&(this.previous=void 0),n=!0),this.strength!==i&&(this.strength=o?i:Ot(this.strength,i,2.4,t),Math.abs(this.strength-i)<5e-4&&(this.strength=i),n=!0),!this.changed&&!n&&this.lastTravel===e)return;this.lastTravel=e,this.changed=!1;const r=this.data,l=S(0,1,this.blend),h=this.bent;this.bent=!1;const c=f=>{if(!this.strength)return 0;const m=e-f;let p=this.field.sample(m);if(this.previous&&(p=wt.lerp(this.previous.sample(m),p,l)),!p)return 0;for(const[g,y]of this.held)p*=1-S(0,1,y)*(1-S(75,100,Math.abs(m-g)));return p*this.strength},u=f=>j(-f*K*K/9.81,-tr,tr),d=c(0);r[He*4+3]=u(d);for(const f of[-1,1]){let m=0,p=0,g=0,y=d;for(let v=1;v<=He;v++){const b=(He+f*v)*4,w=c(f*v);let M=f*.5*(y+w);g*M>0&&(M*=1-S(1.08,1.35,Math.abs(g))),m+=f*Math.sin(g+M*.5),p+=f*Math.cos(g+M*.5),g+=M,r[b]=m,r[b+1]=p,r[b+2]=g,r[b+3]=u(w),w!==0&&(this.bent=!0),y=w}}(this.bent||h||this.texture.version===1)&&(this.texture.needsUpdate=!0)}sample(t,e=0,s=zs()){const i=j(t+He,0,en-1.00001),o=Math.floor(i)*4,n=i%1,r=this.data,l=s.yaw=r[o+2]+(r[o+6]-r[o+2])*n;return s.bank=r[o+3]+(r[o+7]-r[o+3])*n,s.x=r[o]+(r[o+4]-r[o])*n+e*Math.cos(l),s.z=r[o+1]+(r[o+5]-r[o+1])*n-e*Math.sin(l),s}mount(t,e,s=0,i=0,o=0,n=0){const r=this.sample(e,s,this.point);t.position.x=r.x-n,t.position.z=r.z-o,t.rotation.y=r.yaw+i}offsetZ(t,e,s){if(!s||!this.bent)return t+e;const i=t+e-s*this.sample(t,0,this.point).yaw;let o=t+e;for(let n=0;n<3;n++)o=i+s*this.sample(o,0,this.point).yaw;return o}alignCar(t,e,s,i){const o=i?X:0,n=i?-1:1,r=e*Mt+Lt*.5,l=this.offsetZ(s,n*(r-5.3875),o),h=this.offsetZ(s,n*(r+5.3875),o),c=this.sample(l,o,this.front),u=this.sample(h,o,this.rear),d=Math.atan2(n*(u.x-c.x),n*(u.z-c.z)),f=n*(c.bank+u.bank)*.5,m=Lt*.5*t.scale.z,p=i?0:this.height(l),g=i?0:this.height(h),y=Math.atan2(p-g,10.775),v=m*Math.cos(y);return t.position.set(n*((c.x+u.x)*.5-o)-Math.sin(d)*v,(p+g)*.5+Math.sin(y)*m,n*((c.z+u.z)*.5-s)-Math.cos(d)*v),t.rotation.set(y,d,f,"YXZ"),t.updateMatrix(),f}alignLink(t,e,s,i){const o=i?X:0,n=i?-1:1,r=this.offsetZ(s,n*e*Mt,o),l=this.sample(r,o,this.point);t.position.set(n*(l.x-o),i?0:this.height(r),n*(l.z-s)),t.rotation.set(i?0:Math.atan2(this.height(r-1)-this.height(r+1),2),l.yaw,n*l.bank,"YXZ")}dispose(){this.texture.dispose()}}const b0=`
uniform vec4 uScroll,uWashEvent;
uniform vec4 uKoiTrack;
const vec3 ricePaper=vec3(.976,.967,.917);
const vec3 pineSoot=vec3(.055,.083,.088);
float greyInk(vec3 col){return dot(col,vec3(.251,.647,.102));}
vec3 riceWash(float l){
  return mix(pineSoot,ricePaper,sat(l))+vec3(-.032,.008,.014)*sin(3.14159*sat(l));
}
float riceTooth(vec2 p){
  float a=noise2(p*vec2(.17,.592)),b=noise2(p.yx*vec2(.164,.881));
  return (a+b-1.)*.029+(hash21(floor(p))-.5)*.043;
}
float wetEdge(vec3 p){
  if(uScroll.x<.001 || uScroll.y>.999)return 0.;
  if(uScroll.x>.999 && uScroll.y<.001)return 1.;
  float dz=p.z-31.;
  float field=.5-.382*dz*inversesqrt(690.+dz*dz);
  vec2 q=vec2(p.x+p.y*.531,p.z-p.y*1.53);
  field+=.118*(noise2(q*.139)-.5)+.042*(noise2(q*.77)-.5)+.014*(noise2(q*4.61)-.5);
  float a=smoothstep(field-.081,field+.032,1.16*uScroll.x-.08);
  float b=smoothstep(.926-field,1.093-field,1.16*uScroll.y-.08);
  return a*(1.-b);
}
vec3 shadowInk(vec3 col,vec3 q,vec3 n){
  float dye=greyInk(col);
  vec2 st=vec2(q.x+q.z*.689,q.y+q.z*.139);
  float soot=noise2(st*vec2(5.2,27.1));
  float mist=.184*noise2(st*vec2(.85,2.4))+.064*soot;
  float tone=.054+.2*smoothstep(.068,.242,dye)+.332*smoothstep(.24,.54,dye)
      +.35*smoothstep(.5,.83,dye)+mist-.106;
  tone+=.029*(n.y-.45)+.036*(noise2(st*vec2(21.3,2.7))-.5);
  return riceWash(tone);
}
`,M0=`
#ifdef PAPER_CAR
#ifndef PLAYER_COAT
 varying vec3 vCoach;
#endif
uniform vec2 uKoiPaint;
float brushEdge(float d,float w){
  float aa=max(.001,fwidth(d)*.638);
  return 1.-smoothstep(w-aa,w+aa,abs(d));
}
// 白描保留体积、车窗透视与机械遮挡。纸面分四级淡墨，腰线只留一道未蘸满的朱砂。
vec3 carriagePaper(vec3 col,vec3 n,vec3 eye,vec3 raw,float kind,vec3 local,float wet){
  bool waist=abs(kind-11.)<.22;
  bool shell=waist || abs(kind-13.)<.22 || abs(kind-18.)<.22;
  float inputTone=greyInk(raw);
  vec2 uv=vec2(vCoach.z+.14*vCoach.x,vCoach.y);
  float granule=noise2(uv*vec2(2.04,11.14))-.5;
  float streak=noise2(uv*vec2(4.8,38.6))-.5;
  float line=1.-smoothstep(.046,.204,abs(dot(n,eye)));
  float l=.071+.24*smoothstep(.156,.28,inputTone)+.39*smoothstep(.479,.612,inputTone)+.21*smoothstep(.72,.83,inputTone);
  if(shell || inputTone>.816){
    l=.998-.056*step(n.y,-.3)-.036*step(.7,abs(n.x))-.019*step(.38,granule);
    if(waist)l=.978;
    float crease=brushEdge(vCoach.y-1.158-.016*granule,.012);
    crease=max(crease,brushEdge(vCoach.y-3.389-.006*granule,.008));
    l-=crease*.418;
  }
  // 夜间与雨中的灯不带彩色光晕。留白提亮上沿，保住下沿的座椅与人物剪影。
  float lanternLight=0.;
  #ifdef CABIN
    lanternLight=uLit*smoothstep(.16,.66,inputTone);
    l=.69*l+.156+.236*lanternLight;
  #endif
  #ifdef GLASS
    float high=smoothstep(2.15,2.95,local.y);
    lanternLight=uLit*(.64+.36*smoothstep(.32,.81,abs(n.x)));
    l=.115+.211*smoothstep(.132,.41,greyInk(col))+.305*smoothstep(.43,.76,greyInk(col))+.088*granule;
    l=mix(l,.912+.086*high+.029*streak,lanternLight);
  #endif
  #ifdef INK
    l=.047+.13*granule;
  #else
    l=mix(l,min(l,.137),line*.58);
  #endif
  vec3 paper=riceWash(l+.019*granule+.013*streak);
  vec3 d=vCoach-vec3(${Li.toArray().map(a=>a.toFixed(4)).join(",")});
  float radius=length(d*vec3(1.31,1.7,1.));
  float seconds=max(0.,uKoiPaint.x);
  float spread=1.54*seconds+.632*seconds*seconds;
  float dyed=(1.-smoothstep(spread-.71,spread+.19,radius+.37*granule+.172*streak))*uKoiPaint.y;
  float dampEdge=smoothstep(.01,.78,wet)*(1.-smoothstep(.8,1.,wet));
  float opacity=max(wet,dyed);
  if(seconds>15.)dyed*=1.-wet;
  paper*=mix(1.,.79+.21*max(uDay,lanternLight),dyed*(1.-wet));
  // 以实际车顶触点为圆心，三圈冷墨和朱砂沿着车壳传开。
  if(uKoiPaint.x>=0. && seconds<10.){
    float pulse=0.;
    for(int i=0;i<3;i++){
      float t=seconds-float(i)*.38;
      float r=2.85*t+.38*t*t;
      pulse+=step(.0,t)*brushEdge(radius-r+granule*.14,.06+.03*float(i))*(1.-smoothstep(.1,3.3,t));
    }
    paper=mix(paper,pineSoot,sat(pulse*.84+dampEdge*.72));
    float contour=brushEdge(radius-spread+.29*streak,.24+.47*smoothstep(.1,3.,seconds));
    paper=mix(paper,vec3(.79,.139,.078),contour*(1.-smoothstep(5.,9.,seconds))*.64);
  }
  if(shell){
    float z=uv.x;
    float grain=noise2(vec2(z*.825,uv.y*69.));
    float arch=.035*sin(.469*z)+.021*sin(.883*z)-.029*cos(.234*z);
    float v=uv.y-1.79-arch-.019*granule;
    float span=.129+.031*sin(z*.75)+.023*cos(z*1.43)+.021*streak;
    float paint=brushEdge(v,span);
    paint*=.39+.61*smoothstep(.079,.41,grain+.52*(1.-smoothstep(.013,.117,abs(v))));
    float dry=brushEdge(v-.142-.032*sin(1.43*z),.013)*smoothstep(.24,.58,grain);
    dry+=brushEdge(v+.127-.039*sin(.423*z),.021)*smoothstep(.32,.71,streak+.5);
    float a=sat(paint+dry);
    vec3 red=mix(vec3(.634,.069,.046),vec3(.934,.204,.107),sat(.53+granule+.39*streak));
    paper=mix(paper,red,a*dyed);
  }
  return mix(col,paper,opacity);
}
#endif
`,k0=`
vec3 paperSky(vec3 dir){
  float altitude=dir.y;
  vec2 q=dir.xz/max(.075,altitude+.14)-uFlow*.0012;
  float wet=noise2(q*vec2(1.7,3.3))*.6+noise2(q*vec2(3.3,7.1))*.28+
    noise2(q*vec2(8.5,14.1))*.12;
  float drag=.19*smoothstep(.44,.92,wet)*smoothstep(.1,.56,altitude);
  vec3 wash=riceWash(1.-.067*smoothstep(.07,.46,altitude)-drag);
  vec3 toDisc=normalize(vec3(-.988,.127,-.094));
  float solar=length(dir-toDisc);
  float sun=1.-smoothstep(.038,.0394,solar+(noise2(q*46.)-.5)*.0014);
  float cloud=smoothstep(.49,.7,wet);
  wash=mix(wash,vec3(.988,.974,.895),.77*exp(-solar*solar*27.));
  wash=mix(wash,vec3(.922,.346,.228),(.78-.54*cloud)*sun);
  wash+=riceTooth(gl_FragCoord.xy)*.59;
  return wash;
}
`,S0=`
vec3 paperRiver(vec3 reflected,vec2 p,float dist,float foam,float film,float fresnel){
  float shade=greyInk(reflected);
  float beyond=smoothstep(12.,186.,dist);
  float textureWave=noise2(p*vec2(.42,3.12)+uTime*.13);
  float stroke=abs(fract(p.x*.37+p.y*.04+film*.341+textureWave*.26)-.5);
  float scratch=(1.-smoothstep(.003,.031,stroke))*smoothstep(.51,.73,textureWave);
  vec3 water=riceWash(.934+.043*(textureWave-.5)-scratch*.43*(1.-beyond));
  float strength=sat(.57+fresnel*.27+.227*beyond);
  float smear=smoothstep(.13,.83,shade)*.89+.071;
  vec3 dye=mix(riceWash(smear),reflected,.46+.4*smoothstep(.09,.45,reflected.r-reflected.b));
  water=mix(water,dye,strength);
  float mirror=1.-step(.25,abs(uWashEvent.y-6.));
  water=mix(water,reflected,mirror*uWashEvent.z*.925);
  water=mix(water,pineSoot,sat(foam*.818)*(.67+.27*textureWave));
  return water+riceTooth(gl_FragCoord.xy)*.43;
}
`,z0=`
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
`,A0=`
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
`,Ji=`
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
`,P0=`
${Ji}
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
`,Fe=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(a=>new Nt(...a)),Fo=Jt.yaw*Math.PI/180,Vn=new C(-Math.sin(Fo),0,Math.cos(Fo)),T0=new C(-Math.cos(Fo),0,-Math.sin(Fo));function jn(a,t,e,s=new C){return s.copy(Vn).addScaledVector(T0,(t-.622)*a.x),s.y=(.544-e)*a.y,s.normalize()}function Nl(a){const t=Math.min(68,Math.max(37,Fi(a.x/a.y).distance*1.105));return new C(-Vn.x*t,2.059+.111*t,-1.5-Vn.z*t)}function _0(a,t,e){const s=Math.min(Math.tan(77*Math.PI/360),.724/a);t.set(s*2*a,s*2),jn(t,Fe[0].x,Fe[0].y,e)}const C0=.34,R0=1.07,Fl=`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,${C0},${R0});
}
`,Ol=`
uniform vec2 uChart;
${Fl}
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
`,Bl=`
${Ol}
uniform vec4 uOrbs[${Fe.length}];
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
  for(int i=0;i<${Fe.length};i++){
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
}`,Pa=`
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
`,L0=`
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
`,I0=new da(-1,1,1,-1,0,1);class E0 extends Dt{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const D0=new E0;class Vi{constructor(t){this._mesh=new Q(D0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,I0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const mi=new C;function ce(a,t,e,s,i,o){const n=2*Math.PI*i/4,r=Math.max(o-2*i,0),l=Math.PI/4;mi.copy(t),mi[s]=0,mi.normalize();const h=.5*n/(n+r),c=1-mi.angleTo(a)/l;return Math.sign(mi[e])===1?c*h:r/(n+r)+h+h*(1-c)}class Ta extends vs{constructor(t=1,e=1,s=1,i=2,o=.1){const n=i*2+1;if(o=Math.min(t/2,e/2,s/2,o),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:o},n===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const l=new C,h=new C,c=new C(t,e,s).divideScalar(2).subScalar(o),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,p=new C,g=.5/n;for(let y=0,v=0;y<u.length;y+=3,v+=2)switch(l.fromArray(u,y),h.copy(l),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),u[y+0]=c.x*Math.sign(l.x)+h.x*o,u[y+1]=c.y*Math.sign(l.y)+h.y*o,u[y+2]=c.z*Math.sign(l.z)+h.z*o,d[y+0]=h.x,d[y+1]=h.y,d[y+2]=h.z,Math.floor(y/m)){case 0:p.set(1,0,0),f[v+0]=ce(p,h,"z","y",o,s),f[v+1]=1-ce(p,h,"y","z",o,e);break;case 1:p.set(-1,0,0),f[v+0]=1-ce(p,h,"z","y",o,s),f[v+1]=1-ce(p,h,"y","z",o,e);break;case 2:p.set(0,1,0),f[v+0]=1-ce(p,h,"x","z",o,t),f[v+1]=ce(p,h,"z","x",o,s);break;case 3:p.set(0,-1,0),f[v+0]=1-ce(p,h,"x","z",o,t),f[v+1]=1-ce(p,h,"z","x",o,s);break;case 4:p.set(0,0,1),f[v+0]=1-ce(p,h,"x","y",o,t),f[v+1]=1-ce(p,h,"y","x",o,e);break;case 5:p.set(0,0,-1),f[v+0]=ce(p,h,"x","y",o,t),f[v+1]=1-ce(p,h,"y","x",o,e);break}}static fromJSON(t){return new Ta(t.width,t.height,t.depth,t.segments,t.radius)}}const Qt=[Math.PI/2,0,0],vt=[0,Math.PI/2,0],N=[0,0,0],ts=a=>new C(...a);var _=(a=>(a[a.Paint=0]="Paint",a[a.Metal=1]="Metal",a[a.Lamp=2]="Lamp",a[a.Window=3]="Window",a[a.Grass=4]="Grass",a[a.Foam=5]="Foam",a[a.Signal=6]="Signal",a[a.Pearl=7]="Pearl",a[a.Foliage=8]="Foliage",a[a.Neon=9]="Neon",a[a.Fish=10]="Fish",a[a.Livery=11]="Livery",a[a.SnowCap=12]="SnowCap",a[a.Enamel=13]="Enamel",a[a.DetailInk=14]="DetailInk",a[a.Cirrus=15]="Cirrus",a[a.Cloudlet=16]="Cloudlet",a[a.WindowBead=17]="WindowBead",a[a.Roof=18]="Roof",a[a.Platform=19]="Platform",a[a.Flag=20]="Flag",a[a.Linen=21]="Linen",a[a.Chrome=22]="Chrome",a[a.Timber=23]="Timber",a[a.Plaster=24]="Plaster",a[a.Tile=25]="Tile",a[a.Whale=26]="Whale",a[a.SeaStone=27]="SeaStone",a[a.SteelSkin=28]="SteelSkin",a[a.Eye=29]="Eye",a[a.BlackIron=30]="BlackIron",a[a.Amber=31]="Amber",a))(_||{});const us=3,ee=a=>a.traverse(t=>{t instanceof Q&&t.name!=="轮廓"&&t.layers.enable(us)});function N0(){return{uStreamMask:{value:new ot},uScroll:{value:new Nt},uWashEvent:{value:new Nt},uCauseway:{value:new Nt},uKoiTrack:{value:new Nt},uLens:{value:new Nt(40,0,0,0)},uViaduct:{value:null},uRoute:{value:null},uBent:{value:0},uPassing:{value:new ot(-1e3,0)},uBeacon:{value:new Nt(0,999,0,0)},uTraffic:{value:new Nt(-1e3,0,0,0)},uWipe:{value:new C(0,1,1)},uPlankton:{value:0},uShoal:{value:new Nt},uLunarRail:{value:new ot},uRailArc:{value:new Nt},uSpeed:{value:1},uRiders:{value:null},uTime:{value:0},uTravel:{value:0},uSun:{value:new C},uLight:{value:new C},uDay:{value:1},uDusk:{value:0},uDeck:{value:0},uCloudFade:{value:new Float32Array(ba)},uWind:{value:new ot},uFlow:{value:new ot},uWet:{value:new ot},uDrip:{value:0},uShade:{value:null},uCloudShade:{value:0},uGlints:{value:1},uWindow:{value:null},uWindowView:{value:new C},uLampZ:{value:new C(0,1,0)},uPlatform:{value:new ot(1e3,0)},uIce:{value:0},uPack:{value:0},uPassage:{value:new Nt(0,0,0,0)},uSectionZ:{value:0},uHarbor:{value:new ot},uMistRange:{value:35},uHarborDoor:{value:new Nt},uOil:{value:new Nt},uGallery:{value:0},uStarTime:{value:0},uPaintDetail:{value:1},uFall:{value:new Nt(0,0,-1,0)},uBreach:{value:new Nt(0,0,-1,0)},uMoon:{value:new C(-1,.3,-.25).normalize()},uChart:{value:new ot(1.448,.8145)},uOrbs:{value:Fe},uDive:{value:new ot(0,900)},uCalving:{value:new C(0,0,-1)},uCloudFlash:{value:new Nt},uStrike:{value:new C(0,0,10)},uCover:{value:.48},uRain:{value:0},uSnow:{value:0},uLit:{value:0},uEmber:{value:0},uBow:{value:0},uMirror:{value:0},uShadow:{value:null},uShadowVP:{value:new J},uInkWeight:{value:1},uShadowStep:{value:0},uDpr:{value:1},uViewport:{value:new ot}}}function F0(a,t,e,s,i,o,n=1){const r=t<0?1:1-Math.exp(-t*1.05),l=Math.min(20,1+n/580),h=t<0?1:1-Math.exp(-t*1.05*l);a.uSun.value.lerp(new C(e.x,e.y,e.z),h).normalize(),a.uDay.value+=(e.day-a.uDay.value)*h,a.uDusk.value+=(e.twilight-a.uDusk.value)*h,a.uCover.value+=(s.cloud-a.uCover.value)*r,a.uRain.value+=(s.wet-a.uRain.value)*r,a.uSnow.value+=(s.snow-a.uSnow.value)*r;const c=s.kind==="overcast"||s.wet>0||s.snow>0;a.uDeck.value=t<0?Number(c):Ot(a.uDeck.value,Number(c),.58,t);const u=e.elevation<-.833||s.wet>0||s.snow>0;a.uLit.value=t<0?Number(u):Ot(a.uLit.value,Number(u),2*l,t),a.uEmber.value+=(Number(i)*e.twilight-a.uEmber.value)*h,a.uBow.value=o;const d=new C(-e.x,Math.max(.32,-e.y),-e.z).normalize(),f=new C(e.x,Math.max(.14,e.y),e.z).normalize();f.lerp(d,1-S(-7,-1,e.elevation)).normalize(),a.uLight.value.lerp(f,h).normalize()}const ae=`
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
${Pa}
const float returnX = ${X.toFixed(3)};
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
${b0}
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
`,Wl=`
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
`,on=`
#ifdef RIDER
  ${Wl}
  varying float vIndoor;
#endif
#include <skinning_pars_vertex>
attribute vec4 tint;
#ifdef PAPER_CAR
  varying vec3 vCoach;
#endif
#if defined(HIGHWAY) || defined(DISTANT)
  uniform highp sampler2D uViaduct;
  vec4 freeway(float z){
    float p=clamp(z*.5+224.,0.,447.999);
    int i=int(p);
    return mix(texelFetch(uViaduct,ivec2(i,0),0),texelFetch(uViaduct,ivec2(i+1,0),0),fract(p));
  }
#endif
#ifdef MOTOR
  attribute vec3 aTail;
  varying vec3 vTail;
#endif
#ifdef TRACK_WARP
  ${Aa}
  ${Sa}
#endif
uniform float uTime, uPack, uIce;
uniform vec2 uWind;
#ifdef CLOUD
  uniform float uCloudFade[${ba}];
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
  #ifdef PAPER_CAR
    // 对齐四辆编组的静止坐标。末节沿 Z 反装，推拉门开合时不让星纹滑动。
    float pitch=${Mt.toFixed(4)};
    float base=floor(modelMatrix[3].z/pitch+.5)*pitch;
    float z=modelMatrix[2].z<0.?base-(pitch-${Lt.toFixed(4)})-position.z:base+position.z;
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
  #ifdef MOTOR
    vTail=aTail;
    if(abs(vKind-13.)<.2)vColor*=instanceColor;
  #endif
  #ifdef RIDER
    vColor *= vec3(1.+aRider.z,1.+aRider.w,1.-aRider.z*.83);
  #endif
  #ifdef CLOUD
    vColor.g = uCloudFade[int(tint.g*255.+.5)];
  #endif
  vLocal = pos;
  #if defined(RIDER) || defined(MOTOR)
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
  #ifdef DISTANT
    // 公路背岸沿桥轴向后展开。跟随桥面横移，连续大弯处也不会让桥墩扎进山里。
    if(vLocal.x>21. && vP.x>95.){
      vec4 h=freeway(vLocal.z);
      vP.xz=h.xy+vec2(vLocal.x,vLocal.z-clamp(vLocal.z,-448.,448.));
      vN=normalize(vec3(vN.x,vN.y,vN.z-vN.x*h.w/max(.35,h.z)));
    }
  #endif
  #ifdef HIGHWAY
    vec4 highwayPath=freeway(vP.z);
    mat2 roadTurn=mat2(highwayPath.z,-highwayPath.w,highwayPath.w,highwayPath.z);
    vP.xz=highwayPath.xy+roadTurn*vec2(vP.x,0.);
    vN.xz=roadTurn*vN.xz;
  #endif
  #ifdef TRACK_WARP
    #ifndef MARINE
      if(uCauseway.x>.0){
        float s=uCauseway.y-vP.z;
        #ifdef FAR_RAIL
          if(s>uCauseway.z && s<uCauseway.w && vP.y>.06)vP.y-=36.;
        #endif
        vP.y+=gradeAt(vP.z);
      }
    #endif
    if(uBent>.5){
      vec4 path=trackAt(vP.z);
      #ifdef MARINE
        // 珊瑚和海草随路线转弯，始终以海面为高度基准。
        vP.xz=path.xy+railTurn(path.z)*vec2(vP.x,0.);
      #else
        vP=railWarp(vP,path);
      #endif
      vN.xz=railTurn(path.z)*vN.xz;
    }
  #endif
  vec4 view = viewMatrix*vec4(vP,1.);
  gl_Position = projectionMatrix*view;
  #ifdef CABLE
    // 将实体线缆的外圈拓宽到覆盖边缘采样点，圆柱轴心和受电弓接触位置保持不动。
    vec3 wireStart=(modelMatrix*vec4(aCenter.xyz,1.)).xyz;
    vec3 wireEnd=(modelMatrix*vec4(aCenter.xyz+aTangent,1.)).xyz;
    #ifdef TRACK_WARP
      if(uBent>.5){
        wireStart=railWarp(wireStart,trackAt(wireStart.z));
        wireEnd=railWarp(wireEnd,trackAt(wireEnd.z));
      }
    #endif
    vec4 axis = projectionMatrix*viewMatrix*vec4(wireStart,1.);
    vec4 endPoint = projectionMatrix*viewMatrix*vec4(wireEnd,1.);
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
`,nn=`
#ifdef MOTOR
  varying vec3 vTail;
#endif
${ae}
${L0}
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
${P0}
${z0}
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
${A0}
${M0}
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
uniform vec2 uStreamMask;
void main() {
  if(uStreamMask.x+uStreamMask.y>0.){
    // 与时间无关的交错梯度噪声。深度写入不变，透视反射与实体共用相同覆盖率。
    float rank=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
    if(rank<uStreamMask.x || rank>=1.-uStreamMask.y)discard;
  }
  if(uMirror>.5 && vP.y<.005) discard;
  if(abs(vKind-12.)<.2 && uPack<.002) discard;
  #ifndef MOTOR
    if(abs(vKind-14.)<.2 && uInkWeight<.001) discard;
  #endif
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
    if(vLocal.x>21. && vP.x>95.){
      // 公路背岸的远峰与近林分开罩染，保留轮廓高低差和山体转折。
      float h=vLocal.y;
      float groove=noise2(vLocal.zy*vec2(.126,.077)+vLocal.x*.128);
      float flecks=noise2(vLocal.zy*vec2(.61,.427)+groove);
      float sunward=paintStep(.031,facing+.08*stroke+.12*(groove-.5));
      float forest=1.-paintStep(17.,h-4.9*groove-1.6*flecks);
      vec3 shadowHill=mix(vec3(.157,.301,.504),vec3(.043,.263,.305),forest);
      vec3 hill=mix(vec3(.25,.504,.682),vec3(.161,.444,.437),forest);
      vec3 layer=mix(shadowHill,hill,.12+.74*sunward)+vec3(.026,.042,.035)*(groove-.38);
      layer+=vec3(.052,.072,.066)*paintStep(.74,flecks)*forest;
      float stone=paintStep(.73,.49*groove+.36*(1.-n.y)+.32*flecks);
      layer=mix(layer,vec3(.434,.602,.705),stone*(1.-forest)*.42);
      layer+=vec3(.136,.116,.089)*sunward*paintStep(48.,h+7.*groove);
      layer=mix(layer,vec3(.815,.898,.958),uPack*paintStep(28.,h+8.4*groove+.83*flecks));
      layer*=mix(vec3(.208,.257,.441),vec3(.997,1.,1.),uDay);
      layer=mix(layer,layer*vec3(1.28,.849,.942),uDusk);
      float fogHill=.16+.24*smoothstep(36.,94.,vLocal.x)+.14*smoothstep(144.,320.,dist);
      result=mix(layer,fog,fogHill+.225*rain);
    }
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
      #ifndef PLAYER_COAT
      {
        stripe = mix(vec3(.019,.448,.276),vec3(.014,.794,.413),bands);
        result = stripe*mix(vec3(.22,.51,.61),vec3(1.),uDay);
      }
      #endif
      result = mix(result,stripe,sat(uDay*.88+.1)*(1.-rain*.24));
      float line = nib(abs(vLocal.y-1.791)-.156,.32);
      result *= 1.-.48*line;
    }
    #ifndef MOTOR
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
    #endif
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
        float carZ = along>=${(3*Mt).toFixed(3)} ? ${(3*Mt+Lt).toFixed(3)}-along : mod(max(along,0.),${Mt});
        vec3 openings = abs(vec3(carZ)-vec3(${As.join(",")}));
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
    #if defined(MOTOR) || defined(HIGHWAY)
      air*=.43+.57*rain;
    #endif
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
  #ifdef MOTOR
    float beam=0.;
    vec3 lamps=vec3(0.);
    if(abs(vKind-2.)<.2){lamps=vec3(1.32,1.15,.817);beam=uLit;}
    if(abs(vKind-6.)<.2){lamps=vec3(1.73,.079,.018);beam=max(.56*uLit,vTail.x);}
    if(abs(vKind-9.)<.2){
      beam=step(.4,vLocal.x*vTail.y*10.);
      lamps=vec3(1.56,.68,.053);
      result*=.44;
    }
    if(abs(vKind-14.)<.2){
      beam=step(0.,vTail.z*vLocal.x);
      lamps=vLocal.x>0.?vec3(1.64,.09,.046):vec3(.34,.872,1.58);
    }
    result=mix(result,lamps,beam*(1.-smoothstep(144.,376.,dist))*(1.-.71*rain));
    if(abs(vKind-13.)<.2)result+=vec3(.115,.164,.213)*rim*(.4+.6*uDay);
  #endif
  #if defined(HIGHWAY) || defined(MOTOR)
    float roadAir=smoothstep(186.,368.,dist);
    result=mix(result,fog,roadAir);
    if(roadAir>.99)discard;
  #endif
  #if defined(SLENDER) || defined(CABLE)
    // 近镜头的细杆不驱动镜头避障，掠过近裁面时淡出，防止整屏被电线切开。
    alpha*=smoothstep(.64,3.82,dist);
    if(alpha<.008)discard;
  #endif
  #if defined(TRACK_WARP) || defined(FAR_RAIL)
    result=mix(result,fog,smoothstep(134.,288.,length(vP.xz)));
    #if defined(FAR_RAIL) && defined(SLENDER)
      alpha*=1.-smoothstep(166.,314.,dist);
      if(alpha<.005)discard;
    #endif
  #endif
  float inkWet=wetEdge(vP);
  #ifdef PAPER_CAR
    if(inkWet>.001 || uKoiPaint.y>.001)
      result=carriagePaper(result,n,eye,vColor,vKind,vLocal,inkWet);
  #else
    if(inkWet>.001){
      vec3 washTone=shadowInk(result,vLocal,n);
      #ifdef DESTINATION
        washTone=riceWash(smoothstep(.09,.78,greyInk(result)));
      #endif
      result=mix(result,washTone,inkWet);
    }
  #endif
  #if defined(CLOUD) || defined(CEILING)
    alpha*=1.-uScroll.z;
    if(alpha<.007)discard;
  #endif
  gl_FragColor = vec4(harborMist(result,vP),alpha);
}
`,ds=2,Ul=4;function ql(a,t,e,s){const i=t.surface??"paint",o=new Q(a,e);if(o.name=t.name??i,i==="cable"&&(o.renderOrder=4),(t.shadow??i==="paint")&&o.layers.enable(ds),t.outline??i==="paint"){const n=new Q(a,s);n.name="轮廓",n.renderOrder=1,o.add(n)}return o}function O0(){const a=new _i,t=new _i;return{materials:{paint:a},mesh:(e,s={})=>ql(e,s,a,t)}}class B0{constructor(){x(this,"u",N0());x(this,"railMaterials",new Map);x(this,"materials");const t=(e,s=je,i=!1)=>new st({uniforms:this.u,defines:{[e]:1},vertexShader:on,fragmentShader:nn,side:s,transparent:i,depthWrite:!i,name:"Sea/"+e});this.materials={paint:t("PAINT"),cabin:t("CABIN"),glass:t("GLASS",je,!0),cloud:t("CLOUD",je,!0),ceiling:t("CEILING",je,!0),distant:t("DISTANT",jt),cable:t("CABLE",je,!0),leaves:t("PLANTS",jt),ink:t("INK",To)},this.materials.glass.depthWrite=!0,this.materials.cloud.depthWrite=this.materials.ceiling.depthWrite=!0}railway(t,e,s=!1,i=!1,o=!1){t.traverse(n=>{if(!(n instanceof Q))return;const r=n.material,l=r.name+"-"+Number(e)+Number(s)+Number(i)+Number(o);let h=this.railMaterials.get(l);h||(h=new st({name:"Rail/"+l,uniforms:this.u,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{...r.defines,...e?{TRACK_WARP:1}:{},...s?{SLENDER:1}:{},...i?{MARINE:1}:{},...o?{FAR_RAIL:1}:{}},side:r.side,transparent:s||r.transparent,depthWrite:r.depthWrite}),h.defines.INK&&(h.visible=this.materials.ink.visible),this.railMaterials.set(l,h)),n.material=h,s&&(n.renderOrder=n.name==="轮廓"?6:5),e&&(n.frustumCulled=!1)})}outlines(t){this.materials.ink.visible=t;for(const e of this.railMaterials.values())e.defines.INK&&(e.visible=t)}rider(t=!1){return new st({uniforms:this.u,defines:t?{RIDER:1,INK:1}:{RIDER:1,PAINT:1},vertexShader:on,fragmentShader:nn,side:t?To:je,name:t?"Sea/RiderInk":"Sea/Rider"})}sign(t,e=!1){return new st({uniforms:{...this.u,uLettering:{value:t}},defines:e?{SIGNS:1,DESTINATION:1}:{SIGNS:1},vertexShader:on,fragmentShader:nn,name:"Sea/Station",polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}mesh(t,e={}){return ql(t,e,this.materials[e.surface??"paint"],this.materials.ink)}dispose(){Object.values(this.materials).forEach(t=>t.dispose()),this.railMaterials.forEach(t=>t.dispose())}}function Wt(a){const t=new Set,e=new Set;a.traverse(s=>{s instanceof Q&&(t.add(s.geometry),s instanceof lt&&s.dispose(),s.material.name==="Sea/Station"&&!e.has(s.material)&&(e.add(s.material),s.material.uniforms.uLettering.value.dispose(),s.material.dispose()))}),t.forEach(s=>s.dispose()),a.removeFromParent()}const an=new vs,Vl="门窗与瓦片";function jl(a,t){const e=new vs;e.setAttribute("tint",new We(t.tint,4,!0));const s=new lt(e,a.materials.paint,t.tint.length/4);return s.instanceMatrix.array.set(t.matrices),s.userData.coreCount=t.coreCount,s.name=Vl,s.computeBoundingSphere(),s}const rn=new Map,ln=new Map,W0=new C(0,1,0),Ls=[1,1,1],er=a=>a instanceof qt?a:new qt().setFromEuler(new hi(...a));function U0(a,t,e){const s=a/2,i=t/2,o=Math.min(s,i,e),n=new Cs;return n.moveTo(-s+o,-i),n.lineTo(s-o,-i),n.quadraticCurveTo(s,-i,s,-i+o),n.lineTo(s,i-o),n.quadraticCurveTo(s,i,s-o,i),n.lineTo(-s+o,i),n.quadraticCurveTo(-s,i,-s,i-o),n.lineTo(-s,-i+o),n.quadraticCurveTo(-s,-i,-s+o,-i),n.closePath(),n}class F{constructor(){x(this,"pieces",[])}add(t,e,s=N,i=Ls,o=N,n=0){const r=new J().compose(ts(s),er(o),ts(i));return this.pieces.push({geometry:t,transform:r,color:e,fx:n}),this}box(t,e,s,i=0,o=N,n=0){if(i>0){const r=new Ta(...e,1,Math.min(i,...e.map(l=>l/2)));return this.add(r,s,t,Ls,o,n)}return this.add(an,s,t,e,o,n)}snowRoof(t,e,s,i=0,o=N){this.box(t,e,s,i,o,18);const n=Math.min(e[1]-.012,.149),r=new C(0,(e[1]-n)*.5-.007,0).applyQuaternion(er(o)).add(ts(t));return this.box([r.x,r.y,r.z],[e[0]-.022,n,e[2]-.022],15332863,.049,o,12)}oval(t,e,s,i=12,o=N,n=0){return rn.has(i)||rn.set(i,new ci(1,i,Math.ceil(i*.65))),this.add(rn.get(i),s,t,e,o,n)}rod(t,e,s,i,o=10,n=0,r=s){const l=ts(e).sub(ts(t)),h=l.length();if(h<1e-5)return this;ln.has(o)||ln.set(o,new ii(1,1,1,o));const c=r===s?ln.get(o):new ii(r/s,1,1,o),u=ts(t).lerp(ts(e),.5);return this.add(c,i,u.toArray(),[s,h,s],new qt().setFromUnitVectors(W0,l.normalize()),n)}tube(t,e,s,i=20,o=7,n=0,r=!1){const l=new Ke(t.map(ts),r,"centripetal");return this.add(new Kh(l,i,e,o,r),s,N,Ls,N,n)}lathe(t,e,s,i=N,o=0,n=20){const r=new Jh(e.map(l=>new ot(...l)),n);return this.add(r,s,t,Ls,i,o)}extrude(t,e,s,i,o=0,n=N,r=0){const l=t instanceof Cs?t:new Cs(t.map(c=>new ot(...c))),h=new Xi(l,{depth:e,curveSegments:5,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return h.translate(0,0,-e/2),this.add(h,i,s,Ls,n,r)}plate(t,e,s,i,o=N,n=0){return this.extrude(U0(e[0],e[1],s),e[2],t,i,0,o,n)}ring(t,e,s,i,o=N,n=0,r=20){return this.add(new Qh(e,s,6,r),i,t,Ls,o,n)}takeFacade(t){const e=[],s=[],i=new C;this.pieces=this.pieces.filter(l=>{if(l.geometry!==an)return!0;const{x:h,y:c,z:u}=i.setFromMatrixScale(l.transform),d=h+c+u-Math.min(h,c,u)-Math.max(h,c,u);return d>=.14||l.fx===3?e.push(l):s.push({piece:l,width:d}),!1});const o=e.length;s.sort((l,h)=>h.width-l.width);for(const l of s)e.push(l.piece);const n=new Float32Array(e.length*16),r=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:h,fx:c},u)=>{l.toArray(n,16*u),r[4*u]=h>>16,r[4*u+1]=h>>8&255,r[4*u+2]=h&255,r[4*u+3]=c}),jl(t,{matrices:n,tint:r,coreCount:o})}streamCuts(){const t=Array.from({length:9},()=>[]),e=new C,s=new C;for(const n of this.pieces){const r=n.geometry;r.boundingBox||r.computeBoundingBox(),r.boundingBox.getSize(e).multiply(s.setFromMatrixScale(n.transform));const l=Math.abs(e.x),h=Math.abs(e.y),c=Math.abs(e.z);let u=Math.sqrt(Math.max(l*h,h*c,c*l));u=Math.max(u,.14*Math.max(l,h,c)),(n.fx===6||n.fx===3||n.fx===2||n.fx===31)&&(u=Math.max(.58,u*1.68));const d=Math.min(8,Math.max(0,Math.ceil(Math.log2(1.28/Math.max(.001,u))*2)));t[d].push(n)}const i=[];let o=0;this.pieces.length=0;for(const n of t){for(const r of n)o+=r.geometry.index?.count??r.geometry.getAttribute("position").count,this.pieces.push(r);i.length<8&&i.push(o)}return i}bake(t=!1,e=!1){const s=e?this.streamCuts():void 0;let i=0,o=0;for(const{geometry:b}of this.pieces)i+=b.getAttribute("position").count,o+=b.index?.count??b.getAttribute("position").count;const n=new Float32Array(i*3),r=new Float32Array(i*3),l=new Int8Array(i*3),h=new Uint8Array(i*4),c=i>65535?new Uint32Array(o):new Uint16Array(o),u=t?new Float32Array(i*4):void 0,d=t?new Float32Array(i*3):void 0,f=new C,m=new C,p=new cl;let g=0,y=0;for(const{geometry:b,transform:w,color:M,fx:k}of this.pieces){const z=b.getAttribute("position");b.hasAttribute("normal")||b.computeVertexNormals();const A=b.getAttribute("normal");p.getNormalMatrix(w);const P=t?new C().setFromMatrixColumn(w,1).normalize():null,T=t?m.setFromMatrixColumn(w,0).length():0;for(let R=0;R<z.count;R++){const L=g+R;f.fromBufferAttribute(z,R),u&&d&&P&&(m.set(0,f.y,0).applyMatrix4(w).toArray(u,4*L),u[4*L+3]=T,P.toArray(d,3*L)),m.fromBufferAttribute(A,R).applyNormalMatrix(p),m.toArray(r,3*L),b===an&&m.copy(f).applyNormalMatrix(p),l[3*L]=Math.round(m.x*127),l[3*L+1]=Math.round(m.y*127),l[3*L+2]=Math.round(m.z*127),f.applyMatrix4(w).toArray(n,3*L),h[4*L]=M>>16,h[4*L+1]=M>>8&255,h[4*L+2]=M&255,h[4*L+3]=k}if(b.index)for(let R=0;R<b.index.count;R++)c[y++]=g+b.index.getX(R);else for(let R=0;R<z.count;R++)c[y++]=g+R;g+=z.count}this.pieces.length=0;const v=new Dt;return v.setAttribute("position",new dt(n,3)),v.setAttribute("normal",new dt(r,3)),u&&d&&(v.setAttribute("aCenter",new dt(u,4)),v.setAttribute("aTangent",new dt(d,3))),v.setAttribute("inkNormal",new dt(l,3,!0)),v.setAttribute("tint",new dt(h,4,!0)),v.setIndex(new dt(c,1)),s&&(v.userData.farCuts=s),v.computeBoundingSphere(),v}build(t,e){return t.mesh(this.bake(e?.surface==="cable",e?.streamed),e)}}const q0=`
uniform mat4 uInverseProjection, uCameraWorld;
varying vec2 vSheet;
varying float vRayY;
void main() {
  vSheet = uv;
  vec4 view = uInverseProjection*vec4(position.xy,1.,1.);
  vRayY = (mat3(uCameraWorld)*(view.xyz/max(.00001,-view.z))).y;
  gl_Position = vec4(position.xy,0.,1.);
}
`,V0=`
${ae}
uniform sampler2D uSceneColor, uSceneDepth;
uniform vec2 uViewport, uClip;
uniform float uCameraY, uEyeDistance;
uniform vec4 uLens;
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
  // 高角度远眺时海面最外圈的深度会跳到天球，不能沿着网格边缘画一条地平线。
  line*=1.-smoothstep(290.,382.,front)*(1.-smoothstep(2.,13.,y));
  line*=1.-uHarbor.x*smoothstep(.54*uMistRange,uMistRange+8.,front-.31*uEyeDistance);
  line*=1.-uWashEvent.x*mix(.268,.959,smoothstep(64.,189.,front));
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
  float depth=eyeDepth(vSheet);
  float ink = uInkWeight>.0 ? inkAt(depth,painted.a) : 0.;
  vec3 pen = mix(vec3(.018,.023,.068),vec3(.061,.059,.117),uDay);
  pen = mix(pen,vec3(.133,.054,.112),uDusk*.83);
  float luminous = smoothstep(.69,.98,painted.r)*smoothstep(.6,.95,painted.g)*
                   (1.-smoothstep(.42,.81,painted.b));
  vec3 color = mix(painted.rgb,min(painted.rgb,pen),ink*(1.-luminous*.62*uLit));
  // 瞬间掠过镜头的细杆用短笔迹轻微拖尾。摄影时速度归零，改用焦平面散景。
  if(uLens.w<.5 && depth<3.68){
    float blur=1.-smoothstep(.45,3.68,depth);
    vec2 d=vec2(2.5,0.)/uViewport;
    vec3 streak=texture2D(uSceneColor,vSheet+d).rgb+texture2D(uSceneColor,vSheet-d).rgb;
    color=mix(color,streak*.5,blur*.53);
  }
  if(uLens.w>.5){
    float coc=clamp(abs(1.-uLens.x/max(.14,depth))*1.5,0.,1.)*uLens.y;
    if(coc>.014){
      vec3 sum=color*1.6;
      float total=1.6;
      vec2 dir=vec2(.824,.566);
      for(int i=0;i<20;i++){
        dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
        float r=sqrt((float(i)+.5)/20.);
        vec2 uv=vSheet+dir*r*(coc*.0114*min(uViewport.x,uViewport.y))/uViewport;
        float neighbor=eyeDepth(uv);
        float valid=smoothstep(-.31,-.029,(neighbor-depth)/max(.2,depth));
        float k=mix(valid,1.,step(depth,uLens.x)*.78);
        sum+=texture2D(uSceneColor,uv).rgb*k;
        total+=k;
      }
      color=mix(color,sum/total,smoothstep(.02,.26,coc));
    }
    color*=exp2(.54*uLens.z);
    if(uLens.z>.0){
      vec3 shoulder=max(vec3(0.),color-.86);
      vec3 soft=min(color,vec3(.86))+.14*(1.-exp(-shoulder/.14));
      color=mix(color,soft,smoothstep(.0,.21,uLens.z));
    }
  }
  if(uScroll.x>.001 && uScroll.y<.999){
    // 在成纸上只让浓墨沿纸丝渗出，轮廓和前后景深仍取原始样本。
    float v=uWashEvent.x;
    vec2 paperPixel=gl_FragCoord.xy;
    float tooth=riceTooth(paperPixel*.86);
    float wick=0.;
    if(uPaintDetail>.5){
      vec2 grainDir=vec2(.95,.37*sin(paperPixel.y*.072))*(1.58+26.*abs(tooth))/uViewport;
      vec3 a=texture2D(uSceneColor,vSheet+grainDir).rgb;
      vec3 b=texture2D(uSceneColor,vSheet-grainDir).rgb;
      wick=max(0.,greyInk(color)-min(greyInk(a),greyInk(b)));
      if(uPaintDetail>1.5){
        vec2 minor=vec2(-grainDir.y,grainDir.x)*.68;
        vec3 c=texture2D(uSceneColor,vSheet+minor).rgb;
        vec3 d=texture2D(uSceneColor,vSheet-minor).rgb;
        wick=max(wick,.83*max(0.,greyInk(color)-min(greyInk(c),greyInk(d))));
      }
    }
    color+=vec3(v*(tooth-wick*(.142+tooth*1.3)));
  }
  gl_FragColor = vec4(color,1.);
}
`,j0=`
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
`;class H0{constructor(t){x(this,"target");x(this,"inked");x(this,"previous","");x(this,"outline",!1);x(this,"smooth",!1);x(this,"inputs",{uSceneColor:{value:null},uSceneDepth:{value:null},uInverseProjection:{value:new J},uCameraWorld:{value:new J},uClip:{value:new ot},uCameraY:{value:0},uEyeDistance:{value:0}});x(this,"image",{value:null});x(this,"material");x(this,"quad");x(this,"edgeMaterial");x(this,"edgeQuad");this.u=t,this.material=new st({uniforms:{...t,...this.inputs},vertexShader:q0,fragmentShader:V0,blending:Rn,depthTest:!1,depthWrite:!1,name:"Sea/Ink"}),this.quad=new Vi(this.material),this.edgeMaterial=new st({uniforms:{uImage:this.image,uViewport:t.uViewport},vertexShader:"varying vec2 vSheet; void main(){vSheet=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:j0,blending:Rn,depthTest:!1,depthWrite:!1,name:"Sea/EdgeAA"}),this.edgeQuad=new Vi(this.edgeMaterial)}configure(t,e,s,i,o=!1){this.u.uInkWeight.value=t?e:0;const n=this.u.uViewport.value,r=s&&i?!o&&n.x*n.y>36e5?2:4:0;t=t||this.u.uLens.value.w>.5;const l=[n.x,n.y,t,s,r].join("/");if(l===this.previous||(this.dropTarget(),this.previous=l,this.outline=t,this.smooth=s,!t&&!s))return;const h=t?new ul(n.x,n.y,dl):null,c={stencilBuffer:!1,minFilter:Ne,magFilter:Ne,generateMipmaps:!1};this.target=new hs(n.x,n.y,{...c,depthTexture:h,depthBuffer:!0,samples:r}),this.inputs.uSceneColor.value=this.target.texture,this.inputs.uSceneDepth.value=h,s&&t&&(this.inked=new hs(n.x,n.y,{...c,depthBuffer:!1})),this.image.value=this.inked?.texture??this.target.texture}draw(t,e,s,i){const o=t.getRenderTarget();if(this.target&&t.setRenderTarget(this.target),i&&t.compile(i,s,e),t.render(e,s),!!this.target){if(this.outline){const n=this.inputs;n.uCameraWorld.value.copy(s.matrixWorld),n.uInverseProjection.value.copy(s.projectionMatrixInverse),n.uClip.value.set(s.near,s.far),n.uCameraY.value=s.position.y,n.uEyeDistance.value=Math.hypot(s.position.x,s.position.z),t.setRenderTarget(this.inked??o),this.quad.render(t)}this.smooth&&(t.setRenderTarget(o),this.edgeQuad.render(t))}}dropTarget(){this.target?.dispose(),this.inked?.dispose(),this.target=this.inked=void 0,this.image.value=this.inputs.uSceneDepth.value=this.inputs.uSceneColor.value=null}dispose(){this.dropTarget(),this.quad.dispose(),this.material.dispose(),this.edgeQuad.dispose(),this.edgeMaterial.dispose()}}class $0{constructor(t){x(this,"camera",new ui);x(this,"buffer");x(this,"skip",!1);x(this,"full",!0);this.u=t,this.camera.layers.set(us);const e=.18;this.camera.near=e,this.camera.far=680,this.camera.projectionMatrix.makePerspective(-2.32*e,.72*e,.432*e,-.05*e,e,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),this.camera.rotation.y=Math.PI/2}configure(t,e){this.full=e,this.skip=!1,(this.buffer?.width??0)!==t&&(this.dispose(),t&&(this.buffer=new hs(t,Math.round(t*.482/3.04),{generateMipmaps:!1,minFilter:Ne,magFilter:Ne}),this.u.uWindow.value=this.buffer.texture))}draw(t,e,s){if(!this.buffer)return;const i=s.position,o=this.u.uWindowView.value,n=Math.abs(i.x-o.x)+Math.abs(i.z-o.y)>.008,r=this.full||n||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!r&&this.skip){this.skip=!1;return}this.skip=!r,this.camera.position.set(i.x,1.425,i.z);const l=i.x<0?-1:1;if(this.camera.rotation.y!==l*Math.PI/2){const c=this.camera.near;this.camera.rotation.y=l*Math.PI/2,this.camera.projectionMatrix.makePerspective((l>0?-2.32:-.72)*c,(l>0?.72:2.32)*c,.432*c,-.05*c,c,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()}this.camera.updateMatrixWorld(),o.set(i.x,i.z,1);const h=t.getRenderTarget();t.setRenderTarget(this.buffer),t.render(e,this.camera),t.setRenderTarget(h)}dispose(){this.buffer?.dispose(),this.buffer=void 0,this.u.uWindowView.value.z=0,this.u.uWindow.value=null}}class G0{constructor(t){x(this,"camera",new da(-35,35,31,-31,.2,130));x(this,"depth",new tc({side:jt}));x(this,"target");x(this,"focus",new C(-1,1.5,14));x(this,"people");this.u=t,this.camera.layers.set(ds),this.people=new st({uniforms:{uRiders:t.uRiders},side:jt,colorWrite:!1,vertexShader:Wl+`
        void main() {
          gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*skinRider()*vec4(position,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"})}resize(t){if(this.target?.width===t||(this.target?.dispose(),this.target=void 0,this.u.uShadowStep.value=0,this.u.uShadow.value=null,t===0))return;const e=new ul(t,t,dl);this.target=new hs(t,t,{depthTexture:e}),this.u.uShadow.value=e,this.u.uShadowStep.value=1/t}draw(t,e){if(!this.target)return;this.camera.position.copy(this.u.uLight.value).multiplyScalar(63).add(this.focus),this.camera.lookAt(this.focus),this.camera.updateMatrixWorld(),this.u.uShadowVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);const s=e.overrideMaterial,i=t.getRenderTarget();if(e.overrideMaterial=this.depth,t.setRenderTarget(this.target),t.render(e,this.camera),this.u.uRiders.value){const o=t.autoClear;t.autoClear=!1,this.camera.layers.set(Ul),e.overrideMaterial=this.people,t.render(e,this.camera),this.camera.layers.set(ds),t.autoClear=o}t.setRenderTarget(i),e.overrideMaterial=s}dispose(){this.resize(0),this.depth.dispose(),this.people.dispose()}}function ji(a,t=18,e=a.length*3,s=1){const i=new Ke(a.map(([c,u,d])=>new C(u,d,c)),!1,"catmullrom",.4),o=new Ke(a.map(([c,,,u])=>new C(0,u,c)),!1,"catmullrom",.4),n=[],r=[],l=c=>Math.sign(c)*Math.abs(c)**s;for(let c=0;c<=e;c++){const u=i.getPoint(c/e),d=o.getPoint(c/e).y;for(let f=0;f<t;f++){const m=f*q/t;n.push(Math.max(.001,u.x)*l(Math.cos(m)),d+Math.max(.001,u.y)*l(Math.sin(m)),u.z);const p=c*t+f,g=c*t+(f+1)%t;c<e&&r.push(p,g,p+t,p+t,g,g+t)}}const h=new Dt;return h.setAttribute("position",new Vt(n,3)),h.setIndex(r),h.computeVertexNormals(),h}function wo(a,t){a.updateMatrix();const e={name:a.name,transform:a.matrix.toArray()};if(a.userData.eaves&&(e.eaves=a.userData.eaves),a.userData.roofLights&&(e.roofLights=a.userData.roofLights),a.userData.cameraVolumes&&(e.cameraVolumes=a.userData.cameraVolumes),a instanceof lt){const s=a.instanceMatrix.array,i=a.geometry.getAttribute("tint").array;t.push(s.buffer,i.buffer),e.facade={matrices:s,tint:i,coreCount:a.userData.coreCount}}else if(a instanceof Q){const s=a.geometry,i=s.getAttribute("position").array,o=s.getAttribute("normal").array,n=s.getAttribute("inkNormal").array,r=s.getAttribute("tint").array,l=s.index.array;for(const u of[i,o,n,r,l])t.push(u.buffer);s.boundingBox||s.computeBoundingBox(),s.boundingSphere||s.computeBoundingSphere();const h=s.boundingBox,c=s.boundingSphere;e.buffer={bounds:[...h.min.toArray(),...h.max.toArray(),...c.center.toArray(),c.radius],position:i,normal:o,ink:n,tint:r,index:l,cuts:s.userData.cuts,farCuts:s.userData.farCuts,shadow:a.layers.isEnabled(ds),outline:a.children.some(u=>u.name==="轮廓")}}else e.parts=a.children.map(s=>wo(s,t));return e}function sr(a,t){function e(s){let i;const o=s.buffer;if(s.facade)i=jl(t,s.facade);else if(o){const n=new Dt;n.setAttribute("position",new dt(o.position,3)),n.setAttribute("normal",new dt(o.normal,3)),n.setAttribute("inkNormal",new dt(o.ink,3,!0)),n.setAttribute("tint",new dt(o.tint,4,!0)),n.setIndex(new dt(o.index,1)),o.cuts&&(n.userData.cuts=o.cuts),o.farCuts&&(n.userData.farCuts=o.farCuts),n.boundingBox=new cs(new C().fromArray(o.bounds),new C().fromArray(o.bounds,3)),n.boundingSphere=new ke(new C().fromArray(o.bounds,6),o.bounds[9]),i=t.mesh(n,{outline:o.outline,shadow:o.shadow})}else{i=new W;for(const n of s.parts??[])i.add(e(n))}return i.name=s.name,s.eaves&&(i.userData.eaves=s.eaves),s.roofLights&&(i.userData.roofLights=s.roofLights),s.cameraVolumes&&(i.userData.cameraVolumes=s.cameraVolumes),i.name==="海风旗"&&(i.frustumCulled=!1),i.matrix.fromArray(s.transform).decompose(i.position,i.quaternion,i.scale),i}if(a.buffer||a.facade)throw new Error("景物根节点必须是组合模型");return e(a)}const bo={rift:"海之裂隙",reef:"翡翠珊瑚海",polar:"镜海冰原",harbor:"雾隐亡港",starry:"星月夜",ink:"一川入墨",changan:"锦鲤入长安"},hn=120,X0=30,ai=90,Z0=5,rs=5;function Hl(a){const t=S(0,9.5,Math.min(a,ai-a)),e=.445;return(t-e)/(t<e?e:1-e)}const Y0=["rift","reef","polar"],Hn=a=>a==="changan"?Wi:a==="harbor"||a==="starry"||a==="ink"?ai:X0;function K0(a,t){return a==="night"?t==="clear"?"clearNight":"mist":a==="day"&&t==="heavyRain"?"mist":"ordinary"}function J0(a,t){const e=a==="ordinary"?0:Math.min(100,(a==="clearNight"?15:10)+5*t),s=a==="clearNight"?e/3:0;return{starry:s,harbor:e-s,ordinary:100-e}}function $l(a,t){return a==="starry"||a==="changan"?Ie(t,"clear"):a==="harbor"?t.wet>0||t.snow>0?t:Ie(t,"overcast"):a&&t.kind!=="clear"&&t.kind!=="cloudy"?Ie(t,"cloudy"):t}class Q0{constructor(t,e){x(this,"docks",[]);x(this,"misses",0);x(this,"next",0);this.origin=t;const s=tt(e^691747306),i=ai-7;for(let o=0;o+15<=i;){const n=o<ai-25?Math.min(25,i-o):25,r=o+15+(n-15)*s();if(r>i)break;this.docks.push({at:r,anchor:t+r*K,city:null,served:!1,boarding:-1}),o=r}}get due(){return this.docks[this.next]}account(t){for(;this.due&&t>=this.due.at+3.45;)this.misses=this.due.served?0:this.misses+1,this.next++}}class t1{constructor(t=Math.random){x(this,"chance",1);x(this,"now",0);x(this,"start",hn);x(this,"last");x(this,"natural");x(this,"naturalSeed",0);x(this,"streak",0);x(this,"next");x(this,"seed",0);x(this,"serial",0);x(this,"preview",!1);x(this,"letter",!1);x(this,"diary");x(this,"daylight",!1);x(this,"dream");x(this,"resumeAt");this.random=t,this.next=this.pick()}get extra(){return this.resumeAt!==void 0}get invitation(){return this.next==="changan"&&(this.extra||!!this.active)}pick(){this.chance=this.random();const t=Y0.filter(e=>e!==this.last);return this.seed=this.naturalSeed=Math.floor(this.random()*2147483647),this.natural=t[Math.floor(this.random()*t.length)]}get active(){return this.now>=this.start?this.next:void 0}get remaining(){return Math.max(0,this.start-this.now)}get age(){return Math.max(0,this.now-this.start)}get duration(){return this.letter?Ye:Hn(this.next)}get edge(){return Math.min(this.age,this.duration-this.age)}get inPort(){return this.active==="harbor"}get amount(){return S(0,Z0,this.edge)}get ordinaryStreak(){return this.streak}predict(t){if(this.letter||this.active||this.extra||this.preview)return this.next;if(t==="ordinary")return this.daylight&&this.diary&&this.chance*100<this.diary.chance?"ink":this.next;const e=J0(t,this.streak);return this.chance*100<e.starry?"starry":this.chance*100<100-e.ordinary?"harbor":this.next}update(t,e="ordinary"){for(!this.letter&&!this.extra&&!this.preview&&!this.active&&t>=this.start&&(this.next=this.predict(e),this.daylight&&e==="ordinary"&&this.diary?.draw(this.next==="ink"),this.next==="ink"?(this.dream=this.diary?.dream(this.seed),this.dream&&this.diary?.open(this.dream)):this.streak=Hn(this.next)===ai?0:Math.min(18,this.streak+1)),this.now=t;this.now>=this.start+this.duration;){if(this.dream=void 0,this.resumeAt!==void 0){this.start=this.resumeAt,this.restore(),this.serial++;continue}this.start+=hn+this.duration,this.letter||this.preview?this.restore():(this.last=this.next,this.next=this.pick()),this.serial++}}scheduleCapital(){return this.letter||this.extra||this.preview||this.active||this.remaining<Ys+30?!1:(this.resumeAt=this.start+Wi,this.start=this.now+Ys,this.next="changan",this.seed=(this.naturalSeed^1391921377)>>>0,this.serial++,!0)}scheduleLetter(t){this.letter=!0,this.preview=!1,this.next="starry",this.start=this.now+t,this.seed=Math.floor(this.random()*2147483647),this.serial++}restore(){this.resumeAt=void 0,this.dream=void 0,this.letter=!1,this.preview=!1,this.next=this.natural,this.seed=this.naturalSeed}enter(t,e){this.letter=!1,this.resumeAt=void 0,this.start=this.now,this.next=t,this.seed=Math.floor(this.random()*2147483647),this.preview=!0,this.dream=t==="ink"?e??this.diary?.dream(this.seed,!0)??"dragon":void 0,this.serial++}restart(){this.dream=void 0,(this.letter||this.active||this.extra)&&(this.letter||this.preview||this.extra?this.restore():(this.last=this.active,this.next=this.pick()),this.serial++),this.start=this.now+hn}}const Gl=[{floor:0,full:24,train:62},{floor:1,full:31,train:77},{floor:2,full:40,train:93},{floor:3,full:53,train:111},{floor:4,full:65,train:133},{floor:5,full:79,train:155}];function Qi(a){return 1-S(Pt-36,Pt,a)}function e1(a,t){const e=Gl[t].train;return 1-S(e-14,e+14,a)}function s1(a){const t=new Dt;for(const e in a.attributes)t.setAttribute(e,a.attributes[e]);return t.setIndex(a.index),t.boundingBox=a.boundingBox,t.boundingSphere=a.boundingSphere,t.userData=a.userData,t}class fs{constructor(t,e=!1){x(this,"layers",[]);x(this,"level",-1);x(this,"lastDetail",-1);x(this,"lastQuality",-1);x(this,"mask",new ot);const s=new Map,i=this.mask,o=(r,l,h,c,u)=>{if(!i.x&&!i.y||!(u instanceof st))return;const d=u.uniforms.uStreamMask;d&&(d.value.copy(i),u.uniformsNeedUpdate=!0)},n=(r,l,h,c,u)=>{if(!i.x&&!i.y||!(u instanceof st))return;const d=u.uniforms.uStreamMask;d&&(d.value.set(0,0),u.uniformsNeedUpdate=!0)};t.traverse(r=>{if(!(r instanceof Q))return;r.onBeforeRender=o,r.onAfterRender=n;const l=r.geometry,{cuts:h,farCuts:c}=l.userData;if(!h&&!c)return;let u=s.get(l);if(!u){u=e?s1(l):l,s.set(l,u);const d=l.index?.count??l.getAttribute("position").count,f=h??[d,d,d,d];this.layers.push({geometry:u,counts:[...c??new Array(8).fill(f[0]),...f]})}r.geometry=u})}coverage(t,e=0){this.mask.set(e,1-t)}select(t,e,s){const{floor:i,full:o}=Gl[s],n=8+e,r=j((t-o)/(Pt-o)),l=n-(n-i)*r;if(!(this.lastDetail===e&&this.lastQuality===s&&Math.abs(l-this.level)<.6)){this.lastDetail=e,this.lastQuality=s,this.level=Math.round(l);for(const{geometry:h,counts:c}of this.layers)h.setDrawRange(0,c[this.level])}}}const Xl=new Map,Zl=[],i1=()=>Zl;function Yl(a,t=!1){t&&Zl.push(a);const e=new DataView(a).getUint32(0,!0),s=new TextDecoder().decode(new Uint8Array(a,4,e)),i=JSON.parse(s);for(const[o,n]of Object.entries(i)){const r=4+e+n.offset,l=new Uint8Array(a,r,n.n*16),h=new Int8Array(a,r,n.n*16),c=new Uint16Array(a,r,n.n*8),u=new Float32Array(n.n*3);for(let p=0;p<n.n;p++)u[3*p]=n.lo[0]+c[8*p]*n.step[0],u[3*p+1]=n.lo[1]+c[8*p+1]*n.step[1],u[3*p+2]=n.lo[2]+c[8*p+2]*n.step[2];const d=n.n<65536?Uint16Array:Uint32Array,f=new d(a,r+l.length,n.cuts[3]),m={...n,bytes:l,vectors:h,pos:u,index:f};if(n.skin){const p=4+e+n.skin.offset;m.joints=new Uint8Array(a,p,n.n*4),m.weights=new Uint8Array(a,p+n.n*4,n.n*4)}Xl.set(o,m)}}function to(a){const t=Xl.get(a);if(!t)throw new Error("模型库缺少 "+a);return t}const di=a=>to(a).extra;function o1(a){const{lo:t,step:e}=to(a);return new cs(new C(...t),new C(...e).multiplyScalar(65535).add(new C(...t)))}function $n(a){const t=to(a);if(!t.skin||!t.joints||!t.weights)throw new Error("模型缺少骨架 "+a);const e=new bt().add(a).bake();return e.setAttribute("skinIndex",new dt(t.joints,4)),e.setAttribute("skinWeight",new dt(t.weights,4,!0)),{geometry:e,skin:t.skin}}const n1=[1,1,1],a1=[],r1=[255,218,139,200,157,193,145,192];class bt{constructor(){x(this,"instances",[])}add(t,e=N,s=n1,i=0,o=a1,n=0){return this.instances.push({asset:to(t),center:e,size:s,yaw:i,colors:o,tier:n}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0],s=new Array(8).fill(0);for(const{asset:f,tier:m}of this.instances){if(m===0)for(let p=0;p<s.length;p++)s[p]+=f.farCuts?.[p]??f.cuts[0];t+=f.n;for(let p=m;p<4;p++)e[p]+=f.cuts[p]}const i=new Float32Array(3*t),o=new Float32Array(3*t),n=new Int8Array(3*t),r=new Uint8Array(4*t),l=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),h=[s[7],e[0],e[1],e[2]],c=[0,...s.slice(0,-1)];let u=0;for(const{asset:f,center:[m,p,g],size:[y,v,b],yaw:w,colors:M,tier:k}of this.instances){const z=Math.cos(w),A=Math.sin(w),P=f.pos,T=f.vectors,R=f.bytes;for(let I=0;I<f.n;I++){const D=I*3,B=(I+u)*3,U=(I+u)*4,V=I*16;i[B]=m+z*y*P[D]+A*b*P[D+2],i[B+1]=p+v*P[D+1],i[B+2]=g+z*b*P[D+2]-A*y*P[D];for(let $=0;$<2;$++){const nt=V+6+3*$,at=T[nt]/y,kt=T[nt+1]/v,Bt=T[nt+2]/b,Je=($?127:1)/(Math.sqrt(at*at+kt*kt+Bt*Bt)||1),Se=$?n:o;Se[B]=(z*at+A*Bt)*Je,Se[B+1]=kt*Je,Se[B+2]=(z*Bt-A*at)*Je}const Y=R[V+15]>>5,et=Y?M[Y-1]:void 0,E=R[V+12],O=R[V+13],H=R[V+14],G=et===void 0?0:Y===3?.88:Y===4?.42:.66,it=Math.min(1,(.25*E+.6*O+.15*H)/r1[Y]),ht=et??0;r[U]=Math.round(E*(1-G)+(ht>>16)*G*it),r[U+1]=Math.round(O*(1-G)+(ht>>8&255)*G*it),r[U+2]=Math.round(H*(1-G)+(ht&255)*G*it);const gt=R[V+15]&31;r[U+3]=gt===_.Foliage?32+Math.round(223*Math.min(1,Math.max(0,P[D+1]/5.2))):gt}let L=0;if(k===0)for(let I=0;I<s.length;I++){let D=c[I];const B=f.farCuts?.[I]??f.cuts[0];for(;L<B;L++)l[D++]=u+f.index[L];c[I]=D}for(let I=k;I<4;I++){let D=h[I];for(;L<f.cuts[I];L++)l[D++]=u+f.index[L];h[I]=D}u+=f.n}this.instances.length=0;const d=new Dt;return d.setAttribute("position",new dt(i,3)),d.setAttribute("normal",new dt(o,3)),d.setAttribute("inkNormal",new dt(n,3,!0)),d.setAttribute("tint",new dt(r,4,!0)),d.setIndex(new dt(l,1)),d.userData.cuts=e,d.userData.farCuts=s,d.computeBoundingSphere(),d}build(t,e={}){return t.mesh(this.bake(),e)}}function ut(a,t,e={}){return new bt().add(a).build(t,{name:to(a).name,...e})}function Oe(a){const t=new Set;a.traverse(s=>{s instanceof Q&&s.geometry.userData.cuts&&t.add(s.geometry)});let e=-1;return s=>{if(e!==s){e=s;for(const i of t)i.setDrawRange(0,i.userData.cuts[s])}}}function l1(a,t){const e=new ci(1,a,Math.max(6,Math.floor(a*.75))),s=e.getAttribute("position");for(let o=0;o<s.count;o++){let n=s.getX(o),r=s.getY(o),l=s.getZ(o);const h=Math.sin(n*4.161+t)*Math.cos(r*4.346+l*2.217),c=Math.cos(n*8.43+r*5.137+t)*Math.sin(l*7.631+r*2.849),d=1+(.073*h+.021*c+.006*Math.cos(n*15.41+l*11.25+t))*1.48;n*=d,l*=d,r*=d,s.setXYZ(o,n,r,l)}e.computeVertexNormals();const i=e.getAttribute("normal");for(let o=0;o<s.count;o+=a+1){const n=o+a,r=new C().fromBufferAttribute(i,o).add(new C().fromBufferAttribute(i,n)).normalize();i.setXYZ(o,r.x,r.y,r.z),i.setXYZ(n,r.x,r.y,r.z)}return e}function h1(a,t,e){const s=new lt(t,a.materials.ceiling,e.length),i=new Uint8Array(e.length*4),o=new J,n=new qt,r=new hi,l=new C,h=new C;return e.forEach(({center:c,radii:u,rotation:d,tone:f},m)=>{n.setFromEuler(r.set(...d)),s.setMatrixAt(m,o.compose(l.set(...c),n,h.set(...u))),i.set([Math.min(255,f),0,0,_.Paint],m*4)}),t.setAttribute("tint",new We(i,4,!0)),s.computeBoundingSphere(),s.name="层云 · 褶皱",s}function c1(a,t){const e=new F,s=tt(1405719),i=new vs(990,52,1260,34,1,42),o=i.getAttribute("position");for(let f=0;f<o.count;f++){const m=o.getX(f),p=o.getZ(f);o.setY(f,o.getY(f)+4*Math.sin(.036*m+.025*p)+2.5*Math.cos(.058*p-.015*m))}i.computeVertexNormals(),e.add(i,8781958,[-238,88,42]);const n=[],r=Math.min(20,t.cloudSegments),l=l1(r,s()*240),h=[31,76,124,170,223,288,362,449,535];for(let f=0;f<h.length;f++){const m=h[f],p=35+m*.099,g=Math.ceil(2.72*m/p)+1;for(let y=0;y<g;y++){const v=-.13+2.72*(y+.48*s())/g,b=m+(s()-.5)*p*.53,w=36-Math.sin(v)*b,M=-5+Math.cos(v)*b,k=Math.sin(w*.031-M*.018)+.65*Math.cos(w*.011+M*.048),z=62+k*4.24+s()*5,A=18+s()*13,P=Math.floor(94+131*s()),T=.41+.64*s()+.23*k;n.push({center:[w,z,M],radii:[p*(.72+s()*.52),A,p*(.58+s()*.31)],rotation:[.054*k,T,.04*k],tone:P}),s()<.36+.021*t.cloudCount&&n.push({center:[w+p*.41,z-A*.5,M+p*(.5-s())],radii:[p*(.31+s()*.34),A*(.3+s()*.39),p*.36],rotation:[0,T+s(),0],tone:P+14})}}const c=new W,u=e.build(a,{surface:"ceiling",name:"层云 · 云盖"}),d=h1(a,l,n);return u.renderOrder=-8,d.renderOrder=-7,c.name="层云 · 云底",c.add(u,d),i.dispose(),c}function Kl(a,t,e,s){const i=new F,o=new vs(.023,e*.514,e,1,7,15),n=o.getAttribute("position");for(let l=0;l<n.count;l++){const h=n.getZ(l)/e+.5,c=n.getY(l),u=s?.22*(1-Math.abs(c)/(e*.257)):0,d=e*(h-u*h**3);n.setXYZ(l,n.getX(l)+.028*h*Math.sin(8*h),c*(s?1:1-h*.961)-e*.254,d)}o.computeVertexNormals(),i.add(o,t,N,[1,1,1],N,_.Flag);const r=i.build(a,{outline:!1,shadow:!1,name:"海风旗"});return r.frustumCulled=!1,r}function u1(a,t,e){const s=tt(t),i=new F;for(const n of[-1,1]){const r=n*e*.5;i.rod([-.75,.026,r],[0,.026,r],.036,4413558,7),i.rod([-.75,-.424,r],[-.14,.026,r],.024,5728129,6)}i.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const o=[16775655,4692692,16746840,16765014,5032646];for(let n=0;n<4;n++){const r=e*((n+.5)/4-.5),l=n%2===0,h=e*(.126+.022*s()),c=l?.692:.68+.37*s(),u=new vs(.042,c,h,1,12,10),d=u.getAttribute("position");for(let f=0;f<d.count;f++){const m=.5-d.getY(f)/c,p=d.getZ(f)/h,g=l&&m>.03&&m<=.344?.71*S(.04,.27,Math.abs(p)):0,y=.043*Math.sin(15.1*p+2.6*m+n)*(.16+.84*m);d.setXYZ(f,d.getX(f)+y,-c*m-.076*g+.026*m*Math.cos(p*9.1),d.getZ(f)*(1+g))}u.computeVertexNormals(),i.add(u,o[(n+Math.floor(3*s()))%o.length],[0,0,r],[1,1,1],N,_.Linen);for(const f of[-1,1])i.box([.013,-.021,r+f*h*.37],[.069,.146,.047],11895888,.012)}return i.build(a,{outline:!1,shadow:!1,name:"晾衣绳"})}function d1(a){const t=new W,e={surface:"distant",outline:!1,shadow:!1},s=ut("liner",a,e);t.add(s);const i=new fs(s),o=Array.from({length:3},(d,f)=>{const m=ut("ridge"+f,a,e),p=m.geometry.getAttribute("position");for(let y=0;y<p.count;y++){const v=p.getX(y),b=p.getZ(y),w=Math.atan2(-v,b),M=Math.hypot(v,b),k=1-S(.41,1.18,w);p.setX(y,v+(-M*.828-v)*k),p.setZ(y,b+(1.18-w)*k*(168+36*f)-124*S(2,2.52,w))}m.geometry.computeBoundingSphere(),m.geometry.computeBoundingBox();const g=new cs().setFromObject(m).max.y+.36;return t.add(m),{ridge:m,drop:g,view:new fs(m)}}),n=ut("gullWing",a,{outline:!1,shadow:!1}),r=ut("gull",a,{outline:!1,shadow:!1}),l=Array.from({length:8},()=>{const d=new W,f=n.clone(),m=n.clone();return m.scale.x=-1,d.add(r.clone(),f,m),t.add(d),{bird:d,a:f,b:m}}),h=Oe(t);let c=2,u=1;return{group:t,setDetail(d,f=2){h(d),c=f,u=d},update(d,f,m=1,p=a.u.uStarTime.value){const g=1+Math.min(0,Hl(p)),y=Math.max(g,1-m),v=m*(1-S(0,.938,a.u.uOil.value.x)),b=1-v;t.visible=y<1||v>.001;for(const[k,{ridge:z,drop:A,view:P}]of o.entries()){const T=S(k*.33,k*.33+3.65,d);z.position.y=-A*y,z.visible=y<1&&T>.001,P.coverage(T)}const w=v*S(.39,3.17,d);s.visible=w>.001,s.position.set(-105-15*b,.143*Math.sin(d*.725),32.8+22*Math.sin(d*.0122)+29*b),i.coverage(w),i.select(s.position.length(),u,c),s.scale.setScalar(.574),s.rotation.y=.274,s.rotation.x=.008*Math.sin(d*.575);const M=S(.015,.55,f);l.forEach(({bird:k,a:z,b:A},P)=>{k.visible=v>.001;const T=d*.064+P*.238;k.position.set(-53-14*Math.sin(T+P*.426)-M*(87+P*3.5),8.541+P*.536+Math.sin(d*.679+P)*.507+M*(6+P*.38)+(42+P*1.11)*Math.max(b,1-S(.43+P*.139,3.74+P*.19,d)),19+28*Math.cos(T)+P*2.51-56*M-58*b),k.rotation.set(.046*Math.cos(T)+M*.08,T-.49,.162*Math.sin(T));const R=d*4.42+P*2.148,L=S(-.12,.82,Math.sin(d*.934+P*2.697)),I=(1-L)*(.367*Math.sin(R)+.051*Math.sin(R*2));z.rotation.z=.138+I,A.rotation.z=-.138-I,z.rotation.x=A.rotation.x=.088*(1-L)*Math.cos(R-.187)})}}}const es=4676468,Is=1978440,ir=12769500,ie=Z*.174,At=3.342,Tt=-2.429;function Jl(a){const t=new F;for(const e of[-1,1]){const s=(i,o,n)=>{const r=ji(i,10,32,.88),l=r.getAttribute("position"),h=i[0][0],c=i[i.length-1][0]-h;for(let u=0;u<l.count;u++){const d=j((l.getZ(u)-h)/c);l.setX(u,l.getX(u)+e*(o+n*Math.sqrt(d)))}r.computeVertexNormals(),t.add(r,15006463,N,[1,1,1],N,_.Foam)};s([[-.48,.003,.002,.025],[.01,.144,.152,.129],[.58,.229,.184,.168],[1.09,.218,.135,.125],[1.61,.147,.092,.108],[2.74,.124,.051,.094],[4.68,.044,.034,.061],[5.51,.002,.002,.016]],1.16,1.14),s([[.04,.002,.002,.077],[.51,.107,.111,.224],[.86,.085,.099,.324],[1.34,.048,.043,.428],[1.83,.002,.002,.461]],1.41,.55),s([[.76,.005,.005,.052],[1.28,.103,.071,.128],[1.84,.072,.075,.196],[2.48,.028,.032,.286],[2.94,.002,.002,.309]],1.66,.62),s([[1.82,.002,.002,.046],[2.22,.122,.142,.125],[2.81,.167,.141,.163],[3.47,.168,.098,.131],[4.38,.096,.048,.102],[6.34,.002,.002,.024]],1.19,.71)}return t.build(a,{outline:!1,shadow:!1,name:"车头 · 卷浪与飞白"})}function f1(a,t){const e=new F,s=4547451,i=9940662,o=10662580;for(let n=0;n<Z;n+=me){const r=n+me*.5;for(const l of[-1,1]){const h=l*.806,c=me/t;for(let u=0;u<t;u++){const d=r+(u+.5-t/2)*c;e.box([h,-.522,d],[1.07,.135,c-.023/t],i),e.box([h,-.896,d],[.51,.63,c-.07/t],s),e.box([h,-1.257,d],[.82,.105,c-.035/t],6786464)}for(const u of[-.39,.39])e.box([h,-1.389,n+u],[.739,.16,.5],3231329);for(let u=0;u<6;u++)e.box([h,-.9,n+1.5+3*u],[.78,.625,.126],8165532)}for(let l=0;l<6;l++)e.box([0,-.791,n+3*l],[2.854,.405,.197],s);e.extrude([[-1.9,0],[1.9,0],[1.9,-.42],[.85,-1.19],[-.85,-1.19],[-1.9,-.42]],1.564,[0,-1.466,n],o,.033),e.box([0,-1.536,n],[3.94,.159,1.69],i),e.rod([0,Le+.61,n],[0,-2.323,n],1.14,7178129,12,_.Paint,.789);for(const l of[-2.58,-6,-11,-16,-21]){const h=.85+(-l-2)*.017;e.rod([0,l-.125,n],[0,l+.125,n],h,s,12),e.rod([0,l+.125,n],[0,l+.174,n],h+.027,i,12)}e.box([0,Le+.379,n],[3.94,1.23,3.37],5533565,.131),e.rod([0,Le+.929,n],[0,Le+1.512,n],1.58,o,12,_.Paint,1.23);for(const l of[-1,1]){const h=n+ie;e.box([l*2.13,-.694,h],[2.77,.205,.457],s),e.rod([l*1.04,-1.218,h],[l*3.229,-.729,h],.111,i,8),e.rod([l*At,-.867,h],[l*At,-.412,h],.329,o,10),e.box([l*2.116,-1.737,n],[1.13,.331,.762],s)}}return e.build(a,{name:"海上高架 · 箱梁与深水墩",outline:!1,shadow:!1})}function Ql(a,t=1){const e=new W,s=new F,i=new F;for(let h=0;h<48;h++){const c=(h+.5)*Z/48;s.box([0,-.354,c],[2.913,.207,.276],h%3===0?6310718:7888195);for(const u of[-1,1])s.box([u*.781,-.226,c],[.341,.053,.247],es),s.rod([u*.956,-.219,c],[u*.956,-.156,c],.036,ir,6)}for(const h of[-1,1]){const c=h*.781;for(let u=0;u<t;u++){const d=Z/t,f=(u+.5)*d;s.extrude([[-.12,-.214],[.12,-.214],[.12,-.174],[.045,-.151],[.043,-.119],[.086,-.098],[.086,-.031],[-.086,-.031],[-.086,-.098],[-.043,-.119],[-.045,-.151],[-.12,-.174]],d,[c,0,f],9944775,.006,N,_.Metal),s.box([c,-.027,f],[.102,.009,d],12839150,0,N,_.Metal)}for(let u=0;u<Z;u+=me){s.box([c,-.021,u],[.103,.006,.029],Is);for(const d of[-1,1]){s.box([c+d*.065,-.127,u],[.048,.091,.651],es,.009);for(const f of[-.21,-.087,.087,.21])s.rod([c+d*.086,-.124,u+f],[c+d*.107,-.124,u+f],.024,ir,6)}}}const o=h=>6.745-4*.739*(h/Z)*(1-h/Z);for(let h=0;h<Xs;h++){const c=h*Z/Xs,u=(h+1)*Z/Xs;i.rod([0,Xe(c),c],[0,Xe(u),u],Pl,Is,8,_.Metal),i.rod([0,o(c),c],[0,o(u),u],.025,es,8),i.rod([Tt-.29,o(c)-.094,c],[Tt-.29,o(u)-.094,u],.024,es,8),h%3===0&&i.rod([0,o(c),c],[0,Xe(c),c],.018,Is,6)}const n=new F;n.rod([Tt,-1.606,0],[Tt,7.253,0],.126,6322567,12,_.Metal,.079),n.rod([Tt,-1.051,0],[Tt,.557,0],.218,3755102,10);for(let h=0;h<4;h++)n.rod([Tt,.337+h*.236,0],[Tt,.46+h*.236,0],.144,h%2===0?16759352:Is,8);for(const h of[4.886,5.757,6.848])n.rod([Tt,h-.057,0],[Tt,h+.053,0],.147,Is,8);n.rod([Tt,6.803,0],[.356,6.803,0],.055,es,8),n.rod([Tt,4.875,0],[-.253,6.806,0],.045,es,8),n.rod([Tt,5.758,0],[-.892,5.709,0],.039,Is,7),n.rod([-.892,5.709,0],[0,Xe(0)+.027,0],.021,es,7),n.rod([Tt-.497,6.649,0],[Tt,6.649,0],.048,es,8);const r=ut("bracket",a,{outline:!1,shadow:!1});r.position.x=Tt;const l=new W;return l.name="悬臂总成",l.add(n.build(a,{name:"斜撑立柱"}),r),e.add(s.build(a,{outline:!1,shadow:!1,name:"水下路基"}),i.build(a,{surface:"cable",name:"接触网"}),l,f1(a,t)),e}function th(a){const t=new W;return t.add(ut("lantern",a,{outline:!1})),t}function p1(a){const t=new F;return t.box([0,Le-.6,0],[698,1.2,698],408161),t.build(a,{outline:!1,shadow:!1,name:"深水海床"})}function m1(a,t,e){const s=new W,i=[],o=Math.round(6*e),n=Math.round(9*e),r=new J,l=new C,h=[];for(let v=0;v<Math.min(3,o);v++){const b=new lt(new bt().add("reed"+v).bake(),a.materials.leaves,Math.ceil((o-v)/3));b.name=["海菖蒲","长叶草","宽叶藻"][v],b.instanceMatrix.setUsage(mt),h.push(b),s.add(b)}for(let v=0;v<o;v++)i.push([0,.429,0]);const c=n?new bt().add("fish").bake():void 0,u=[];if(c)for(let v=0;v<2;v++){const b=new lt(c,a.materials.paint,n);b.name="浅海鱼群",u.push(b),s.add(b)}const d=[...h,...u].map(v=>({mesh:v,local:new ke})),f={x:0,z:0,yaw:0,bank:0};let m=0,p=0;function g(v){const b=tt(v^73244475);t=b()*1e3,m=2.6+b()*3.5,p=14.8+b()*6.5;const w=b()*Z;for(let M=0;M<o;M++){const k=M%3===1?14.75+b()*8.93:(M%6===2?-1:1)*(2.67+b()*2.53),z=.96+ft(w+(M+b()*.8)*(Z-2)/o,Z-2);i[M][0]=k,i[M][2]=z,r.makeRotationY(b()*q).scale(l.set(.85+.38*b(),.81+.36*b(),.84+.28*b())),r.setPosition(k,0,z),h[M%3].setMatrixAt(Math.floor(M/3),r)}for(const M of h)M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere();for(const M of u){M.count=n;for(let k=0;k<n;k++)r.makeRotationY((b()-.5)*.493).scale(l.setScalar(.626+.44*b())),r.setPosition(b()*1.678,-.203-b()*.489,b()*3.916),M.setMatrixAt(k,r);M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere()}for(const{mesh:M,local:k}of d)k.copy(M.boundingSphere)}g(t);const y=new fs(s);return{group:s,anchors:i,reseed:g,stream(v,b,w,M){const k=Math.max(0,-v-Z,v),z=b*Qi(k);if(s.position.z=v,s.visible=z>.001,!s.visible)return;y.coverage(z),y.select(k,w,M);const A=40+M*19,P=1-S(A,A+57,k);for(const T of u)T.count=Math.round(n*P),T.visible=T.count>0},curveBounds(v,b){for(const{mesh:w,local:M}of d){const k=w.boundingSphere;if(w.frustumCulled=!0,k.copy(M),k.radius=k.radius*1.16+(w.name==="浅海鱼群"?.29:2.7),!v.bent)continue;w.updateMatrix();const z=k.center.applyMatrix4(w.matrix);v.sample(b+z.z,z.x,f),z.set(f.x,z.y,f.z-b).applyMatrix4(r.copy(w.matrix).invert())}},setCovered(v,b){const w=h[v%3],M=Math.floor(v/3),k=b?-2.4:0;w.getMatrixAt(M,r),r.elements[13]!==k&&(r.elements[13]=k,w.setMatrixAt(M,r),w.instanceMatrix.needsUpdate=!0)},update(v){if(!u.length||!u[0].visible)return;const b=v*.347+t;u[0].position.set(m+1.039*Math.sin(b),.032*Math.cos(v*2.44),9+ft(t*3.708,12)+4.716*Math.cos(b)),u[0].rotation.y=Math.atan2(-1.039*Math.cos(b),4.716*Math.sin(b));const w=v*.362+t;u[1].position.set(p+1.733*Math.cos(w),.057*Math.sin(v*1.56),17+Math.sin(t)*8.263+4.571*Math.sin(w)),u[1].rotation.y=Math.atan2(1.733*Math.sin(w),-4.571*Math.cos(w))}}}function eh(a=!0){const t=new F,e=new F;for(let s=0;s<9;s++){const i=(s+.5)*4,o=s/9,n=(s+1)/9;for(const r of[-1,1])t.box([r*.781,-.088,i],[.178,.127,4.02],11981017),t.box([r*.781,-.766,i],[.718,.983,4.03],5532286);t.box([0,-.334,i],[2.82,.17,.27],7033936),a&&(t.rod([0,xo,4*s],[0,xo,4*s+4],.036,2372688,5),t.rod([0,6.75-2.96*o*(1-o),4*s],[0,6.75-2.96*n*(1-n),4*s+4],.037,3557984,5))}for(const s of[0,Z/2])t.rod([0,-24,s],[0,-.74,s],.95,5401471,8);t.rod([Tt,-1,0],[Tt,7.15,0],.129,6586258,7),t.rod([Tt,6.75,0],[.26,6.75,0],.072,6586258,6),t.rod([Tt,4.96,0],[0,6.75,0],.063,6586258,5),t.rod([0,6.75,0],[0,xo,0],.04,6586258,5);for(const s of[-1,1])e.rod([s*At,-.51,0],[s*At,3.09,0],.075,2701397,6),e.rod([s*At,3.09,0],[s*(At-.77),3.37,0],.061,2505552,5),e.box([s*(At-.82),3.29,0],[.49,.204,.359],16109977,0,N,_.Lamp);return{track:t,lamps:e}}function v1(a){const{track:t,lamps:e}=eh(!1),s=t.bake(),i=e.bake(),o=new F,n=new F;for(let l=1;l<=8;l++){const h=-Z*l;o.add(s,5993097,[0,0,h]),o.add(i,4941439,[0,0,h+ie+Z*.5]);for(let c=0;c<9;c++){const u=h+4*c,d=u+4,f=c/9,m=(c+1)/9;n.rod([0,Xe(u),u],[0,Xe(d),d],Pl,2372688,6),n.rod([0,6.745-2.956*f*(1-f),u],[0,6.745-2.956*m*(1-m),d],.025,3557984,6)}}const r=new W;return r.name="外海支线 · 远处接触网",r.add(o.build(a,{outline:!1,shadow:!1}),n.build(a,{surface:"cable"})),a.railway(r,!1,!0,!1,!0),r}class g1{constructor(t){x(this,"group",new W);x(this,"track");x(this,"lamps");x(this,"mat",new J);x(this,"frustum",new Zi);x(this,"sphere",new ke(new C,29));x(this,"point",{x:0,z:0,yaw:0,bank:0});x(this,"blocks",new Float64Array(144));x(this,"size",0);this.group.name="远处轨道 · 海天线";const{track:e,lamps:s}=eh(),i=o=>{const n=o.build(t,{outline:!1,shadow:!1}),r=new lt(n.geometry,n.material,48);return r.instanceMatrix.setUsage(mt),t.railway(r,!0,!1,!1,!0),this.group.add(r),r};this.track=i(e),this.lamps=i(s)}update(t,e,s,i,o,n){this.size=0;for(let r=e-9;r<=e+11;r++){if(r>=e-s&&r<e+i)continue;const l=t-r*Z;for(const h of[0,X]){if(h&&!o.straight(r))continue;const c=l+ie+(h?Z*.5:0);this.blocks[this.size++]=h,this.blocks[this.size++]=l,this.blocks[this.size++]=n(c)?c:NaN}}}draw(t,e){const{track:s,lamps:i,mat:o,frustum:n,blocks:r,sphere:l}=this;s.count=i.count=0,n.setFromProjectionMatrix(o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(let h=0;h<this.size;h+=3){const c=r[h],u=r[h+1],d=r[h+2],f=e.sample(u+Z*.5,c,this.point);l.center.set(f.x,-8,f.z),!(!n.intersectsSphere(l)&&(l.center.y=8,!n.intersectsSphere(l)))&&(s.setMatrixAt(s.count++,o.makeTranslation(c,0,u)),Number.isFinite(d)&&i.setMatrixAt(i.count++,o.makeTranslation(c,0,d)))}for(const h of[s,i])h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)}}const Ze=109;function x1(a,t){a.updateMatrixWorld(!0);const e=new C,s=new C,i=new Map,o=new W;return a.traverse(n=>{if(!(n instanceof Q))return;let r=i.get(n.geometry);if(!r){let h=function(f){const m=Ze-f.x,p=(f.z-t)/Ze;return f.set(Ze-m*Math.cos(p),f.y,m*Math.sin(p))};r=n.geometry.clone(),i.set(n.geometry,r);const c=r.getAttribute("position"),u=["normal","inkNormal","aTangent"].map(f=>r.getAttribute(f)).filter(Boolean),d=r.getAttribute("aCenter");for(let f=0;f<c.count;f++){e.fromBufferAttribute(c,f).applyMatrix4(n.matrixWorld);const m=(e.z-t)/Ze,p=Math.cos(m),g=Math.sin(m);h(e),c.setXYZ(f,e.x,e.y,e.z);for(const y of u)s.fromBufferAttribute(y,f).transformDirection(n.matrixWorld),y.setXYZ(f,s.x*p+s.z*g,s.y,s.z*p-s.x*g);d&&(h(e.fromBufferAttribute(d,f).applyMatrix4(n.matrixWorld)),d.setXYZ(f,e.x,e.y,e.z))}r.computeBoundingSphere()}const l=new Q(r,n.material);l.name=n.name,l.layers.mask=n.layers.mask,l.renderOrder=n.renderOrder,o.add(l)}),o}class y1{constructor(t,e){x(this,"root",new W);x(this,"origin");x(this,"level");x(this,"serial",-1);x(this,"entry",0);x(this,"exit",0);x(this,"split",!1);x(this,"sweeping",!1);x(this,"outer",new ot);x(this,"recovery");x(this,"rejoin",0);x(this,"coasting",!1);x(this,"guide",new ot);this.scene=t,this.palette=e,this.root.name="临海弯道 · 航段分流",this.root.visible=!1,t.add(this.root)}get coastBend(){return this.split&&this.sweeping?this.outer:void 0}get reserved(){return this.split&&this.rejoin<52}prepare(t){if(!this.level){if(!this.origin){const e=this.origin=Ql(this.palette,18);for(const s of[-1,1]){const i=th(this.palette);i.position.set(s*At,0,ie+Z/2),i.rotation.y=s<0?Math.PI:0,e.add(i)}if(!t)return}do this.root.add(x1(this.origin,Z*(this.root.children.length+1)));while(t&&this.root.children.length<5);if(this.root.children.length===5){const e=-5*Z/Ze,s=v1(this.palette);s.position.set(Ze*(1-Math.cos(e)),0,Ze*Math.sin(e)),s.rotation.y=e,this.root.add(s),Wt(this.origin),this.origin=void 0,this.level=Oe(this.root)}}}update(t,e,s,i,o,n=!1){const r=e.active==="starry"||Ut(e.active),l=r||s,h=t+se,c=this.split&&this.serial===e.serial;if(this.root.visible=!1,this.recovery&&(this.recovery.visible=!1),this.guide.set(0,0),this.guide.returnZ=void 0,this.coasting&&!l&&!e.active&&this.serial+1===e.serial&&h-this.exit*Z<5*Z){this.rejoin=h-this.exit*Z,this.outer.set(h-this.entry*Z,this.rejoin),this.root.position.set(X,0,this.rejoin),this.root.scale.z=-1,this.root.visible=!0,this.guide.set(this.rejoin,-1);return}if(this.coasting=(e.letter||Ut(e.active))&&r&&e.age>e.duration-1.15,l){const p=o===void 0?h+(r?-e.age:e.remaining)*K:o+se;if(c&&n&&(this.sweeping=!0),!c){this.serial=e.serial,this.sweeping=n||Ut(e.active);const g=Math.floor((p-(e.preview?this.sweeping?103:-68:this.sweeping?127:72))/Z);this.entry=e.preview?g:Math.max(g,Math.ceil((h+37)/Z))}this.exit=Math.ceil((p+e.duration*K-(this.sweeping?-69:e.letter?2:91))/Z)}else{const p=h-this.entry*Z;if(!c||!this.level||e.remaining>(this.sweeping?26:18)||p<-48||p>6*Z+76){this.split=!1;return}this.exit=this.entry+6}this.split=!0,this.prepare(r||e.remaining<14),this.level?.(i);const u=h-this.entry*Z,d=h-this.exit*Z;this.rejoin=d,this.outer.set(u,d);const f=!l||u<-d,m=f?u:d;this.root.position.set(X,0,m),this.root.scale.z=f?1:-1,this.root.visible=!!this.level&&Math.abs(m)<248,this.guide.set(m,this.root.visible?this.root.scale.z:0),l||(this.recovery||(this.recovery=this.root.clone(),this.recovery.name="临海弯道 · 回接",this.scene.add(this.recovery)),this.recovery.visible=Math.abs(d)<248,this.recovery.position.z=d,this.recovery.scale.z=-1,this.guide.returnZ=d)}straight(t){return!this.split||!this.level||t<=this.entry||t>this.exit}dispose(){this.origin&&Wt(this.origin),this.recovery?.removeFromParent(),Wt(this.root)}}function or(a,t,e,s){if(!t||(a-s)*t<0)return 0;const i=Math.hypot(e-X-Ze,s-a);return(1-S(6,31,Math.abs(i-Ze)))*S(0,20,(a-s)*t)}function sh(a,t,e){const s=or(a.x,a.y,t,e);return a.returnZ===void 0?s:Math.max(s,or(a.returnZ,-1,t,e))}class w1{constructor(t,e){x(this,"pivot",new C);x(this,"letter",new g0);x(this,"wide",Fi(1));x(this,"width",1);x(this,"height",1);x(this,"orbit",0);x(this,"yaw",0);x(this,"zoom");x(this,"lift",0);x(this,"approach",0);x(this,"passing",0);x(this,"previous",[NaN,NaN,NaN,NaN]);this.camera=t,this.zoom=Number(e)}resize(t,e){this.width=t,this.height=e,this.wide=Fi(t/e),this.previous[0]=NaN}update(t,e,s,i,o,n,r=!1,l=0,h=0,c=0,u=0,d=0,f=!1,m,p){const g=this.camera,y=this.wide,v=wt.lerp;p&&p.age<19&&(e=!0,s=0),this.zoom=r?Number(e):j(this.zoom+t*(e?1:-1)/(1.34+1.04*this.orbit)),this.yaw=Math.abs(this.yaw-s)<1e-4?s:Ot(this.yaw,s,3.57,t),this.orbit=j(i,this.orbit-t*.58,this.orbit+t*.58),this.lift=Ot(this.lift,n,3.6,t),this.approach=Ot(this.approach,o,4.2,t),this.passing=Ot(this.passing,l,5.3,t);const b=f&&!p?S(0,10,d)*(1-S(80,90,d)):0,w=S(0,1,this.zoom)*(1-h),M=this.width/this.height,k=(Jt.yaw+this.yaw*(1-.668*b*(1-S(.39,1.04,M))))*Math.PI/180,z=w?Zc(this.width/this.height,this.yaw,this.orbit):void 0,A=z?v(k,Math.atan2(z.x,-z.z),w*(1-b)):k,P=this.passing*w*(1-S(.06,.43,this.orbit)),T=(z?v(y.distance,Math.hypot(z.x,z.z),w):y.distance)+3.75*P,R=v(23.1,19.8,w)+1.7*P,L=S(0,.59,u),I=b*S(39,50,d)*(1-S(54,65,d)),D=w*(1-I),B=Math.min(68,Math.max(37,y.distance*v(1.105,.85,D))),U=v(v(v(T,68,h),R,L),B,b);this.pivot.set(0,v(v(2.059,2.05,w)-c*.65,-12,h),-1.5*(1-w));const V=u*this.lift;this.pivot.x+=V*8.54,this.pivot.z+=V*2.26-I*w*Jt.pivotAhead;const Y=U*Math.sin(A),et=S(-12,-3,Y)*(1-S(11,18,Y)),E=(3.3+9.8*this.lift)*this.approach,O=v(this.pivot.y+y.distance*Jt.pitch,z?.y??0,w)+E*(1-w)+w*this.approach*S(0,13,Y)*2.1,H=v(6.74,4.61,w)+.72*this.lift,G=v(.111,.073,D),it=v(v(v(O-c*.46*(1-w),47,h),H,L),this.pivot.y+G*U,b),ht=this.pivot.z-U*Math.cos(A),gt=m?sh(m,Y,ht):0,$=Math.max(it,v(2.05,8.65,et)),nt=Math.max(0,9.92-$)*gt;g.position.set(Y,$+nt,ht);let at=v(y.fov,z?.fov??y.fov,w)+P*3.35;p&&(at=this.letter.arrive(p,g.position,at,M,this.orbit));const kt=p?this.letter.frame(p,g.position,this.pivot,M,r):void 0;g.lookAt(this.pivot);const Bt=Math.min(77,Math.atan(v(.744,.683,D)/M)*360/Math.PI),Je=v(Math.max(49,y.fov),Math.max(34,at),w);let Se=v(v(v(at,Math.min(80,Math.max(56,y.fov)),h),Je,L),Bt,b),Qe=v(v(v(v(y.offsetX,z?.offsetX??y.offsetX,w),-.09,h),.022,V),-.122,b);const io=-.044-(G+nt/U)/(2*Math.tan(Bt*Math.PI/360)),xt=v(v(y.offsetY,z?.offsetY??y.offsetY,w)+.108*P+c*.069,.004,h);let re=v(v(xt,-.028,V),io,b);kt&&(Se=v(Se,kt.fov,kt.k),Qe=v(Qe,kt.dx,kt.k),re=v(re,kt.dy,kt.k));const qe=.11+1.3*et*(1-(kt?.k??0)),ve=this.previous;return(ve[0]!==Se||ve[1]!==Qe||ve[2]!==re||ve[3]!==qe)&&(g.fov=ve[0]=Se,ve[1]=Qe,ve[2]=re,g.near=ve[3]=qe,g.setViewOffset(this.width,this.height,this.width*Qe,this.height*re,this.width,this.height)),g.updateMatrixWorld(),w>.01}}const Js=Math.PI/180,vi=Jt.yaw*Js,cn=Math.atan(Jt.pitch),un=(a,t)=>a+Math.atan2(Math.sin(t-a),Math.cos(t-a)),Yt=wt.lerp;function b1(a,t){return 2*Math.atan(18/(Math.max(1,t)*a))/Js}function M1(a,t){return 18/(Math.max(1,t)*Math.tan(a*Js*.5))}class k1{constructor(t){x(this,"filmCamera",new ui(42,1,.11,650));x(this,"film",new w1(this.filmCamera,!1));x(this,"focus",new C);x(this,"eye",new C);x(this,"savedEye",new C);x(this,"savedRotation",new qt);x(this,"filmAim",new C);x(this,"blendedAim",new C);x(this,"startBearing",0);x(this,"returning",!1);x(this,"home",Fi(1));x(this,"width",1);x(this,"height",1);x(this,"yaw",vi);x(this,"pitch",cn);x(this,"radius",40);x(this,"goal",vi);x(this,"targetPitch",cn);x(this,"distance",40);x(this,"defaultDistance",!0);x(this,"drift",0);x(this,"parallax",0);x(this,"ready",!1);x(this,"keys",new Set);x(this,"movie",0);x(this,"capital",!1);x(this,"fixed",!1);x(this,"entered",!1);x(this,"shutter");x(this,"previousFilm",{fov:42,x:0,y:0});x(this,"startY",vi);x(this,"dragging",!1);x(this,"coastX",0);x(this,"coastY",0);x(this,"holdTime",0);this.camera=t}get locked(){return this.entered||this.movie>.001}get focal(){return M1(this.camera.fov,this.width/this.height)}get range(){return this.camera.position.distanceTo(this.focus)}get isPhoto(){return!!this.shutter}resize(t,e){this.width=t,this.height=e,this.home=Fi(t/e),this.film.resize(t,e),this.defaultDistance&&(this.distance=this.homeDistance()),this.ready||(this.radius=this.distance)}homeDistance(){return j(this.home.distance*Math.hypot(1,Jt.pitch),6,100)}reset(){this.locked&&!this.isPhoto||(this.goal=un(this.yaw,vi),this.targetPitch=cn,this.defaultDistance=!0,this.distance=this.homeDistance(),this.coastX=this.coastY=this.drift=this.parallax=0,this.keys.clear())}photo(t){if(this.capital){this.fixed=t,this.keys.clear();return}if(t&&!this.shutter){if(this.shutter={yaw:this.goal,pitch:this.targetPitch,radius:this.distance,home:this.defaultDistance},this.defaultDistance=!1,this.locked){const e=this.camera.position;this.yaw=this.goal=Math.atan2(e.x,-e.z-Jt.pivotAhead),this.pitch=this.targetPitch=Math.atan2(e.y-2.059,Math.hypot(e.x,e.z+Jt.pivotAhead)),this.radius=this.distance=j(e.distanceTo(this.focus),6,100),this.defaultDistance=!1}}else!t&&this.shutter&&(this.goal=un(this.yaw,this.shutter.yaw),this.targetPitch=this.shutter.pitch,this.distance=this.shutter.radius,this.defaultDistance=this.shutter.home,this.shutter=void 0,this.locked&&(this.yaw=this.goal,this.pitch=this.targetPitch,this.radius=this.distance));this.drift=this.coastX=this.coastY=0,this.keys.clear()}orbit(t,e){this.capital||(this.goal+=t,this.targetPitch=j(this.targetPitch+e,-12*Js,84*Js),this.parallax=0)}zoom(t){this.capital||(this.distance=j(this.distance*t,6,100),this.defaultDistance=!1)}bind(t,e){const s=new Map;let i=0,o=0,n=0,r=0,l=0,h=0;const c=()=>{const[p,g]=Array.from(s.values());return Math.max(4,Math.hypot(p.x-g.x,p.y-g.y))},u=()=>!this.locked||this.isPhoto,d={signal:e},f=()=>{s.clear(),this.keys.clear(),this.dragging=!1,this.coastX=this.coastY=this.parallax=0};window.addEventListener("blur",f,d),document.addEventListener("visibilitychange",f,d),window.addEventListener("keydown",p=>{!u()||p.ctrlKey||p.altKey||p.metaKey||p.isComposing||p.target instanceof Element&&p.target.closest("input,select,textarea,[contenteditable]")||["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(p.key)&&(p.preventDefault(),!p.repeat&&!this.keys.has(p.key)&&this.orbit(p.key==="ArrowLeft"?-.012:p.key==="ArrowRight"?.012:0,p.key==="ArrowUp"?.009:p.key==="ArrowDown"?-.009:0),this.keys.add(p.key))},d),window.addEventListener("keyup",p=>this.keys.delete(p.key),d),t.addEventListener("contextmenu",p=>p.preventDefault(),d),t.addEventListener("pointerdown",p=>{!u()||p.button!==0||s.size>=2||(t.setPointerCapture(p.pointerId),s.set(p.pointerId,{x:p.clientX,y:p.clientY,time:p.timeStamp}),this.dragging=!0,this.parallax=this.coastX=this.coastY=0,s.size===1?(l=p.timeStamp,r=0):(h=c(),r=999,i=0))},d),t.addEventListener("pointermove",p=>{if(!u())return;const g=s.get(p.pointerId);if(!g){if(!s.size&&p.pointerType==="mouse"&&!this.isPhoto&&!p.buttons){const w=t.getBoundingClientRect();this.parallax=j(2*(p.clientX-w.left)/Math.max(1,w.width)-1,-1,1)*3*Js}return}const y=p.clientX-g.x,v=p.clientY-g.y,b=j((p.timeStamp-g.time)/1e3,.008,.09);if(g.x=p.clientX,g.y=p.clientY,g.time=p.timeStamp,r+=Math.hypot(y,v),s.size===2){const w=c();this.zoom(h/w),h=w}else{const w=-y*Math.PI/Math.max(330,t.clientWidth),M=v*1.57/Math.max(335,t.clientHeight);this.orbit(w,M),this.coastX=Yt(this.coastX,j(w/b,-4.6,4.6),.36),this.coastY=Yt(this.coastY,j(M/b,-1.48,1.48),.36),this.holdTime=performance.now()}},d);const m=p=>{s.delete(p.pointerId)&&(this.dragging=!!s.size,(performance.now()-this.holdTime>90||p.type!=="pointerup")&&(this.coastX=this.coastY=0),p.type==="pointerup"&&!s.size&&r<9&&p.timeStamp-l<280&&(i&&p.timeStamp-i<330&&Math.hypot(o-p.clientX,n-p.clientY)<42?(this.reset(),i=0):(i=p.timeStamp,o=p.clientX,n=p.clientY)))};for(const p of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(p,m,d);t.addEventListener("pointerleave",()=>{this.parallax=0},d),t.addEventListener("wheel",p=>{if(!u())return;p.preventDefault();const g=p.deltaY*(p.deltaMode===1?16:p.deltaMode===2?t.clientHeight:1);this.zoom(Math.exp(j(g*.00131,-.61,.61)))},{passive:!1,signal:e})}advance(t,e){if(!this.locked||this.isPhoto){const s=r=>Number(this.keys.has("Arrow"+r)),i=s("Right")-s("Left"),o=s("Up")-s("Down");if((i||o)&&this.orbit(i*t*q/12,o*t*.56),!this.dragging&&Math.abs(this.coastX)+Math.abs(this.coastY)>.001){const r=e?84:10.5,l=Math.exp(-t*r);this.orbit(this.coastX*(1-l)/r,this.coastY*(1-l)/r),this.coastX*=l,this.coastY*=l}const n=e?32:this.dragging?22:9.5;this.drift=Ot(this.drift,e?0:this.parallax,3.9,t),this.yaw=Ot(this.yaw,this.goal,n,t),this.pitch=Ot(this.pitch,this.targetPitch,n,t),this.radius=Ot(this.radius,this.distance,9.5,t)}else this.keys.clear()}update(t,e,s=!1,i){const{route:o,passage:n,letter:r,traffic:l}=e,h=e.palette.u,c=this.camera,u=this.filmCamera,d=this.home,f=this.width/this.height;if(this.fixed)return c.aspect=f,c.updateProjectionMatrix(),c.position.length()<25;this.capital=e.capital;const m=h.uPassage.value.x;if(!this.isPhoto){const P=this.capital||!!r||n==="starry",T=P&&o.passage.active?S(0,r||this.capital?5:7,o.passage.duration-o.passage.age):1;P&&!this.entered&&(this.startY=this.yaw+this.drift,this.startBearing=this.startY,this.returning=!1,this.coastX=this.coastY=0),this.entered=P,this.movie=P?Math.min(T,this.movie+t/(r?1.86:4.8)):Math.max(0,this.movie-t/1.53),(P||this.movie===0)&&(this.capital?this.filmAim.copy(f0(u,o.passage.age,f,s)):this.film.update(t,!1,0,o.platformOrbit,e.platformProximity,e.doubleStop,s,l.proximity,0,0,0,o.passage.age,n==="starry",e.branch.guide,r),this.savedEye.copy(u.position),this.savedRotation.copy(u.quaternion),this.previousFilm={fov:u.fov,x:(u.view?.offsetX??0)/this.width,y:(u.view?.offsetY??0)/this.height})}this.advance(t,s);const p=this.isPhoto?0:S(0,1,this.movie),g=this.yaw+this.drift,y=this.radius*Math.cos(this.pitch),v=Yt(2.059,-12,m)-.61*h.uPassage.value.y,b=y*Yt(1,1.67,m);this.focus.set(0,v+(this.capital?Ki(h.uCauseway.value.y):0),-1.5),this.eye.set(b*Math.sin(g),Math.max(.96,v+this.radius*Math.sin(this.pitch)+m*(54*this.radius/41)),this.focus.z-b*Math.cos(g)),m>0&&this.eye.sub(this.focus).clampLength(6,100).add(this.focus);const w=sh(e.branch.guide,this.eye.x,this.eye.z);this.eye.y+=Math.max(0,9.92-this.eye.y)*w,(!p||p<.999)&&e.protectCamera(this.focus,this.eye,t);let M=i?b1(i,f):Yt(d.fov,Math.min(80,Math.max(56,d.fov)),m);const k=Math.sin(g)/Math.sin(vi);let z=Yt(d.offsetX,-.09,m)*k,A=Yt(d.offsetY+h.uPassage.value.y*.057,.004,m);if(c.position.copy(this.eye),c.lookAt(this.focus),p>0){const P=this.savedEye,T=Math.atan2(P.x,-P.z-Jt.pivotAhead);this.capital&&o.passage.age>o.passage.duration-5.5&&!this.returning&&(this.startBearing=this.startY,this.returning=!0),this.startBearing=un(this.capital?this.startBearing:this.startY,T);const R=Yt(this.startY,this.startBearing,p),L=Yt(Math.hypot(this.eye.x,this.eye.z+Jt.pivotAhead),Math.hypot(P.x,P.z+Jt.pivotAhead),p);c.position.set(L*Math.sin(R),Yt(this.eye.y,P.y,p),-1.5-L*Math.cos(R)),this.capital?c.lookAt(this.blendedAim.lerpVectors(this.focus,this.filmAim,p)):(c.lookAt(this.focus),c.quaternion.slerp(this.savedRotation,p)),M=Yt(M,this.previousFilm.fov,p),z=Yt(z,this.previousFilm.x,p),A=Yt(A,this.previousFilm.y,p)}return c.fov=M,c.near=Yt(.105,u.near,p),c.setViewOffset(this.width,this.height,this.width*z,this.height*A,this.width,this.height),c.updateMatrixWorld(),this.ready=!0,c.position.length()<25}}class S1{constructor(t){x(this,"group",new W);x(this,"lamplight");x(this,"pools");x(this,"transform",new J);x(this,"color",new ne);x(this,"glow");x(this,"contact");this.u=t,this.group.name="海堤车灯 · 桥面投光";const e=s=>new st({name:s?"Sea/LampGlass":"Sea/RoadShade",uniforms:t,transparent:!0,depthWrite:!1,blending:s?gs:fa,vertexShader:`
        varying vec3 tint;
        varying float strength;
        varying vec2 offset;
        uniform float uRain, uSnow;
        void main(){
          tint=instanceColor;
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
          vec3 n=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);
          float facing=max(0.,dot(n,-normalize(eye.xyz)));
          strength=${s?"pow(facing,2.3)":"1."}*(1.-smoothstep(144.,328.,-eye.z));
          strength*=exp(-max(0.,length(eye.xyz)-length(cameraPosition)-5.)*.019*(uRain+uSnow));
          offset=position.xz;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        varying vec3 tint;
        varying float strength;
        varying vec2 offset;
        uniform float uLit;
        void main(){
          ${s?"gl_FragColor=vec4(tint*strength,.96);":`
          float weight=1.-smoothstep(.22,1.03,length(offset));
          gl_FragColor=vec4(tint,strength*weight*(tint.r<.1?.46:.29*uLit));`}
        }`});this.glow=e(!0),this.contact=e(!1),this.lamplight=new lt(new Yi(1,1),this.glow,820),this.pools=new lt(new ii(1,1,.014,12),this.contact,384);for(const s of[this.lamplight,this.pools])s.setColorAt(0,this.color),s.instanceColor.setUsage(mt),s.instanceMatrix.setUsage(mt),s.count=0,s.frustumCulled=!1,s.renderOrder=s===this.pools?2:4,this.group.add(s)}begin(){this.lamplight.count=this.pools.count=0}put(t,e,s,i,o,n,r,l,h,c){c<=.008||t.count>=t.instanceMatrix.count||(this.transform.makeScale(n,r,l).setPosition(s,i,o).premultiply(e),t.setMatrixAt(t.count,this.transform),t.setColorAt(t.count++,this.color.setHex(h,be).multiplyScalar(c)))}bridge(t){const e=this.u.uLit.value;if(!(e<.02))for(const s of[-1,1])this.put(this.lamplight,t,s*2.94,27.04,4,1.56,.656,.752,16771507,.83*e),this.put(this.lamplight,t,s*10.11,16.779,.14,.676,.467,.521,16760424,.88*e),this.put(this.pools,t,s*4.8,20.061,4,5.34,1,12.71,16764033,e)}vehicle(t,e,s){const i=this.u.uLit.value,o=t.width,n=t.length*.5,r=n>3.4?1.055:.736,l=t.age*1.58%1<.52?t.indicator:0;s&&this.put(this.pools,e,0,.067,0,o*.747,1,n*1.06,727093,1),i>.03&&s&&this.put(this.pools,e,0,.06,-n-2.65,o*1.14,1,4.243,16772536,i);for(const h of[-1,1])this.put(this.lamplight,e,h*o*.429,r,-n-.071,.446,.371,.496,16774874,i*1.47),this.put(this.lamplight,e,h*o*.429,r+.107,n+.022,.401,.336,.458,16724507,i*.877+.883*t.brake),h===l&&this.put(this.lamplight,e,h*o*.506,r+.112,n-.113,.396,.341,.447,16746252,1.19);if(t.model>=28){const h=Math.cos(t.age*12.54)>0?1:-1;this.put(this.lamplight,e,h*.42,[1.65,2.56,3.04][t.model-28],1.09-n,1.078,.604,.622,h===1?16720662:2589695,1.22)}}finish(){for(const t of[this.lamplight,this.pools])t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0)}dispose(){this.glow.dispose(),this.contact.dispose()}}const Oo=42,z1=20,Te=6520726,ns=12702937,Ge=15331565,Ws=10268347,A1=2718616,Us=3756914,P1=5267575,Gn=16771772;function nr(a){const t=new F,e=a?14:6,s=Oo/e;for(let i=0;i<e;i++){const o=(i+.5)*s;t.box([0,19.764,o],[24.69,.357,s+.006],ns),t.box([0,19.968,o],[24.04,.064,s+.003],P1,0,N,_.Platform),t.box([0,20.32,o],[.624,.66,s+.01],Ws),t.box([0,20.69,o],[.696,.09,s+.01],Ge);for(const n of[-1,1]){t.box([n*6.01,18.57,o],[8.19,1.893,s+.006],Te),t.box([n*6.01,17.59,o],[8.84,.194,s+.03],ns),t.box([n*11.04,19.436,o],[2.488,.339,s],A1),t.box([n*12.109,20.074,o],[.411,.289,s],Ws),t.box([n*12.135,20.517,o],[.095,.119,s],ns,0,N,_.Metal);for(const r of[.667,10.901])t.box([n*r,20.016,o],[.159,.027,s],Ge);a&&(t.box([n*12.14,20.824,o],[.111,.074,s],Ge,0,N,_.Metal),t.box([n*12.107,20.477,o],[.129,.765,.119],Te),t.box([n*12.198,20.557,o],[.08,.117,.27],i%2?Gn:16741685,0,N,_.Neon),t.rod([n*10.11,18.281,o],[n*11.897,19.438,o],.112,Ws,6),i%3===0&&(t.rod([n*.405,20.49,o],[n*.405,21.02,o],.044,Us,5),t.box([n*.404,21.042,o],[.142,.156,.069],16757576,0,N,_.Neon)))}}for(const i of[-1,1]){for(const r of[4.145,7.638])for(let l=0;l<6;l++)t.box([i*r,20.019,1.741+7*l],[.15,.03,3.502],Ge);for(const r of[2.14,9.55])t.box([i*r,17.416,0],[1.33,.314,1.482],Us),t.box([i*r,17.215,0],[1.558,.158,1.777],Te);const o=i*5.379;t.rod([o,Le-.6,0],[o,12.964,0],1.645,Ws,a?12:7,_.Paint,1.242),t.rod([o,-1.49,0],[o,.798,0],1.872,Te,10);for(const r of[1.41,10.653,12.07])t.rod([o,r,0],[o,r+.156,0],r<2?1.55:1.326,Te,10);const n=[[-5.128,0],[5.128,0],[5.128,-.742],[3.91,-1.298],[1.076,-4.702],[-1.076,-4.702],[-3.91,-1.298],[-5.128,-.742]];if(t.extrude(n,2.362,[o,17.128,0],ns,0),t.box([o,17.069,0],[10.776,.214,2.618],Ws),a)for(const r of[-1,1])t.rod([o+r*.6,11.514,0],[o+r*4.199,16.421,0],.408,Te,6),t.box([o+r*4.706,16.741,-1.242],[.468,.214,.148],Gn,0,N,_.Lamp)}t.box([0,20.028,0],[23.88,.039,.12],Us),t.box([0,12.759,0],[10.732,1.046,1.803],Te),t.box([0,13.264,0],[10.732,.162,1.993],ns),t.rod([0,20.47,4],[0,27.04,4],.121,Us,8,_.Metal,.078);for(const i of[-1,1])t.tube([[0,26.141,4],[i*.62,26.964,4],[i*1.618,27.226,4],[i*2.879,27.22,4]],.069,Te,a?8:3,5),t.box([i*2.92,27.213,4],[1.074,.206,.464],Us),t.box([i*2.92,27.087,4],[.991,.084,.422],16769705,0,N,_.Lamp);return t.bake()}function T1(){const a=new F;for(const t of[-1,1]){const e=12.247*t;a.rod([e,19.467,0],[e,28.211,0],.168,Te,9),a.rod([e,24.521,0],[e-2.5*t,28.274,0],.087,ns,6),a.box([e,20.547,0],[.434,1.073,.54],Ws);for(const i of[-1,1])a.rod([e,28.164,0],[e-.02,28.164,.377*i],.12,ns,7);const s=t*6.12;a.box([s,27.728,.404],[8.833,3.561,.189],1533789),a.box([s,27.728,-.404],[8.833,3.561,.189],1465740);for(const i of[-1,1]){const o=.517*i;for(const r of[-1,1])a.box([s+r*4.258,27.72,o],[.094,3.226,.043],Ge),a.box([s,27.72+r*1.574,o],[8.557,.108,.043],Ge);const n=s-2.662*i;a.box([n,27.739,o],[.276,2.216,.061],Ge);for(const r of[-1,1])a.box([n+r*.322,28.397,o],[.263,1.226,.065],Ge,0,[0,0,r*.763]);for(let r=0;r<3;r++)a.box([s+.901*i,28.509-r*.369,o],[4.375-r*.546,.139,.056],Ge);for(let r=0;r<6;r++)a.box([s+i*(-.94+r*.716),26.968,o],[.814,.146,.058],16772508,0,[0,0,r%2?.499:-.499]);a.box([s,29.61,o],[1.533,.316,.304],Us),a.box([s,29.427,o],[1.446,.074,.27],Gn,0,N,_.Lamp)}}for(const t of[-.302,.302])a.rod([-12.231,28.227,t],[12.231,28.227,t],.104,ns,8);for(let t=-12;t<12;t++)a.rod([t,28.227,-.302],[t+1,28.227,.302],.059,Te,5);return a.bake()}function _1(a){const t=new F;t.box([0,.31,0],[1,.411,1],15791613,0,N,_.Enamel),a?(t.box([0,.74,.107],[1,.52,.786],11914974),t.box([0,.632,-.396],[.962,.28,.201],2176339),t.box([0,.806,-.396],[.988,.088,.201],15660543,0,N,_.Enamel)):(t.box([0,.721,.04],[.87,.393,.635],2639715),t.box([0,.953,.04],[.848,.1,.59],15660543,0,N,_.Enamel));for(const e of[-1,1]){for(const s of[-.318,.318])t.box([e*.445,.147,s],[.136,.301,.113],1385529);t.box([e*.353,.386,-.505],[.282,.14,.046],16777179,0,N,_.Lamp),t.box([e*.353,.39,.505],[.257,.15,.044],15807033,0,N,_.Signal)}return t.bake()}function C1(a,t){const i=[],o=[],n=[],r=t%939*.163;for(let c=0;c<19;c++)for(let u=0;u<=222;u++){const d=(u/222-.5)*922,f=(c-8)/8,m=z=>.5+.5*Math.sin(z),g=80+(11*Math.sin(d*.021+r)+6*Math.cos(d*.052+.8))+f*41+2.2*Math.sin(1.993*c+u*.069),y=m(d*.0461+r*.16),v=22+37*Math.pow(y,1.52)+10*m(d*.104+1.73)+5*m(d*.252+r),b=5.3*m(.078*d+c*.46)+3.11*Math.sin(1.69*u+c*.352)*Math.cos(c*.67),w=(7+15*m(d*.079+r))*Math.exp(-((f+.704)**2)*56),M=-3.8+Math.max(w+b*.63,(v+b)*Math.max(0,1-Math.abs(f)**1.33))*(1-S(322,464,Math.abs(d)));i.push(g,M,d);const k=.62+.26*S(0,67,M)+.046*Math.cos(d*.17+c*.73);if(n.push(49*k,115*k,163*k,0),u<222&&c<18){const z=c*223+u,A=z+222+1;o.push(z,z+1,A,A,z+1,A+1)}}const l=new Dt;l.setAttribute("position",new Vt(i,3)),l.setAttribute("tint",new pa(n,4,!0)),l.setIndex(o),l.computeVertexNormals();const h=a.mesh(l.toNonIndexed(),{surface:"distant",shadow:!1,outline:!1,name:"海堤背岸 · 七十米山脊"});return h.geometry.computeVertexNormals(),l.dispose(),h}const Xn=31,dn=393,Zn=3.38,R1=.72;function L1(a,t){return a*(-9.14+3.49*t)}const ih=a=>S(R1,Zn,a.phase),I1=a=>L1(a.direction,a.lane+(a.target-a.lane)*ih(a));function E1(a,t,e){const s=Number.isFinite(a)?a:t>.5?13:1,i=r=>1-S(.79,2.37,Math.abs(s-r)),o=Math.max(i(8.21),i(18.07));return{spacing:126-53*(S(4.7,7,s)*(1-S(20.5,24,s)))-31*o+e*8,pace:(1-.12*o)*(1-.32*e)}}const ar=[16776695,16777215,16185851,8492976,3490140,12991811,938877,7388608,15443783,11977160,2568520,16575180];function D1(a,t){const e=a(),s=(i,o)=>i+Math.floor(a()*o);return e<.013?s(28,3):t===0&&e<.241?s(19,6):t!==2&&e<(t===0?.327:.107)?s(16,3):t===2&&e<.22?s(25,3):s(0,16)}function ao(a,t){return a.lane===t||a.target===t}class N1{constructor(t){x(this,"vehicles",[]);x(this,"rand");x(this,"budget",0);x(this,"id",0);x(this,"initialized",!1);x(this,"gaps",Array(6).fill(0));x(this,"lastTravel",0);x(this,"headway",80);x(this,"pace",1);this.rand=tt(t^653040749)}add(t,e,s){const i=this.rand,o=D1(i,e),n=di("road"+o),l=o>=16&&o<=24||o===30?19.8+4.1*i():o>=25?30.7+i()*5:21.6+3.7*e+i()*5.6,h=o===30?14757933:o===28||o===29?16317695:ar[Math.floor(i()*ar.length)],c={id:this.id++,model:o,color:h,length:n.length,width:n.width,direction:t,lane:e,target:e,speed:l*this.pace,desired:l,mile:s,age:i()*3,phase:0,indicator:0,wait:1.6+i()*9,spacing:1.05+.63*i(),brake:0};this.vehicles.push(c)}supply(t){const e=!this.initialized;for(const s of[-1,1])for(let i=0;i<3;i++){const o=t-s*dn,n=i+(s>0?3:0),r=()=>this.headway*(.74+.53*this.rand())*(i===2?1.19:1);if(e){for(let l=this.rand()*r();l<dn*2;l+=r())this.add(s,i,o+s*l);this.gaps[n]=r()}else{let l=1/0;for(const h of this.vehicles)h.direction===s&&ao(h,i)&&(l=Math.min(l,s*(h.mile-o)));l>this.gaps[n]&&(this.add(s,i,o),this.gaps[n]=r())}}this.initialized=!0}clear(t,e){for(const s of this.vehicles){if(s===t||s.direction!==t.direction||!ao(s,e))continue;const i=t.direction*(s.mile-t.mile),o=(t.length+s.length)*.5+5.2,n=(s.speed-t.speed)*Zn;if((i>0?i+Math.min(0,n):-i-Math.max(0,n))<o+(i>0?t.speed:s.speed)*.94)return!1}return!0}move(t,e){const s=this.vehicles;this.supply(e);for(let i=s.length-1;i>=0;i--){const o=s[i];if(Math.abs(o.mile-e)>dn+8){s[i]=s[s.length-1],s.pop();continue}o.age+=t,o.wait-=t;const n=o.direction;let r,l=1/0;for(const m of s){if(m===o||m.direction!==n||!ao(m,o.lane)&&!ao(m,o.target))continue;const p=n*(m.mile-o.mile);if(p<=0)continue;const g=p-(o.length+m.length)*.5;g<l&&(l=g,r=m)}const h=o.desired*this.pace,c=3.98+o.speed*o.spacing,u=r&&l<c*2&&h>r.speed+1.21;if(o.lane===o.target&&o.wait<0){const m=u&&o.lane<2&&!(o.lane===1&&o.model>=16&&o.model<25),p=!u&&o.lane>0&&this.rand()<.36,g=m?o.lane+1:p?o.lane-1:o.lane;o.lane!==g&&this.clear(o,g)?(o.target=g,o.indicator=g-o.lane,o.phase=0):o.wait=.88+1.18*this.rand()}o.lane!==o.target&&(o.phase+=t,o.phase>Zn&&(o.lane=o.target,o.wait=4+this.rand()*11,o.phase=o.indicator=0));const d=r?j(r.speed+(l-c)*.48,0,h):h,f=j((d-o.speed)*1.67,-5.8,2.04);o.speed=j(o.speed+f*t,0,Math.max(0,(l-2.7)/t)),o.brake=Ot(o.brake,+(f<-.61||o.speed<7),6,t),o.mile+=n*o.speed*t}}update(t,e,s,i,o,n){if(this.budget+=t,!n&&this.budget<.19&&this.initialized)return;const r=E1(s,i,o);this.headway=r.spacing,this.pace=r.pace,this.initialized||(this.lastTravel=e);const l=Math.max(1,Math.ceil(this.budget/.085)),h=this.budget/l;if(h>0)for(let c=1;c<=l;c++)this.move(h,this.lastTravel+(e-this.lastTravel)*c/l);else this.supply(e);this.lastTravel=e,this.budget=0}}const xs=449,F1=Oo*.5;class O1{constructor(t){x(this,"data",new Float32Array(xs*4));x(this,"point",zs());x(this,"phase",0);x(this,"phase2",0);x(this,"texture",new Xo(this.data,xs,1,ca,ua));const e=tt(t^2090724051);this.phase=e()*6.283,this.phase2=e()*6.283,this.texture.name="海堤高速 · 桥面里程"}separation(t){return 88+7.86*Math.sin(this.phase+t*.0057)+4.12*Math.cos(this.phase2-t*.0082)}update(t,e,s){const i=this.data;for(let o=0;o<xs;o++){const n=(o-224)*2,r=this.separation(t-n),l=e.sample(n,0,this.point),h=Math.cos(l.yaw),c=l.x+h*r,u=76+(r-76)*S(47,142,Math.abs(n)),d=Math.max(0,1-Math.abs(c-u)/4);i[o*4]=Math.max(u,c)+d*d;let f=l.z-r*Math.sin(l.yaw);if(s){const p=s.x-n,g=n-s.y,y=Math.max(0,Math.min(p,g)),v=137,b=Math.min(1.33,y/v),w=y-v*b;i[o*4]+=v*(1-Math.cos(b))+Math.sin(b)*w,f+=(p<g?1:-1)*(y-v*Math.sin(b)-w*Math.cos(b))}const m=o>0?i[(o-1)*4+1]:0;i[o*4+1]=o>224?Math.max(f,m+.38):f}for(let o=224;o>0;o--){const n=i[(o-1)*4+1];i[(o-1)*4+1]=Math.min(n,i[o*4+1]-.38)}for(let o=0;o<xs;o++){const n=Math.max(0,o-1)*4,r=Math.min(xs-1,o+1)*4,l=i[r]-i[n],h=Math.max(.18,i[r+1]-i[n+1]),c=1/Math.hypot(l,h);i[o*4+2]=h*c,i[o*4+3]=l*c}this.texture.needsUpdate=!0}clearanceAt(t){const e=this.data;let s=0,i=xs-1;for(;i-s>1;){const h=s+i>>1;e[4*h+1]<=t?s=h:i=h}const o=4*s,n=j((t-e[o+1])/(e[o+5]-e[o+1])),r=e[o]+(e[o+4]-e[o])*n,l=e[o+2]+(e[o+6]-e[o+2])*n;return r-14.3*(1/Math.max(.48,l)-1)}pointAt(t,e,s,i){const o=j(t*.5+224,0,xs-1.00001),n=Math.floor(o)*4,r=this.data,l=o%1,h=r[n+2]+(r[n+6]-r[n+2])*l,c=r[n+3]+(r[n+7]-r[n+3])*l;return i.set(r[n]+(r[n+4]-r[n])*l+e*h,s,r[n+1]+(r[n+5]-r[n+1])*l-e*c),Math.atan2(c,h)}}function rr(a,t){const e=a.materials.paint;return new st({uniforms:a.u,defines:{PAINT:1,[t]:1},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,name:"Sea/"+t})}function Ai(a,t,e,s,i){const o=new lt(t,e,s);return o.instanceMatrix.setUsage(mt),o.frustumCulled=!1,o.name=i,o.count=0,a.add(o),o}class B1{constructor(t,e,s){x(this,"mesh");x(this,"tail");x(this,"color",new ne);const i=e>=Xn,o=i?_1(e===Xn+1):new bt().add("road"+e).bake(),n=i?180:42;this.tail=new We(new Float32Array(n*3),3).setUsage(mt),o.setAttribute("aTail",this.tail),this.mesh=Ai(t,o,s,n,i?"远方车流":"海堤车辆 "+(1+e)),this.mesh.setColorAt(0,this.color),this.mesh.instanceColor.setUsage(mt)}push(t,e){const s=this.mesh.count;if(s>=this.mesh.instanceMatrix.count)return;this.mesh.setMatrixAt(s,e),this.mesh.setColorAt(s,this.color.setHex(t.color,be));const i=t.age*1.58%1<.52;this.tail.setXYZ(s,t.brake,i?t.indicator:0,Math.sin(t.age*12.54)),this.mesh.count++}commit(t){const e=this.mesh;if(e.visible=e.count>0,!e.visible)return;const s=e.geometry.userData.cuts;s&&e.geometry.setDrawRange(0,s[t]),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=this.tail.needsUpdate=!0}}function W1(a){return new st({name:"Sea/TyreSpray",uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
      varying float light;
      void main(){
        light=.6+.38*normal.y;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float light;
      uniform float uRain,uDay;
      void main(){
        gl_FragColor=vec4(mix(vec3(.32,.43,.55),vec3(.83,.92,.98),uDay),.28*light*uRain);
      }`})}class lr{constructor(t,e){x(this,"root",new W);x(this,"span");x(this,"far");x(this,"sign");x(this,"spray");x(this,"material");x(this,"road");x(this,"traffic");x(this,"spine");x(this,"fleets",new Map);x(this,"matrix",new J);x(this,"basis",new Zt);x(this,"frustum",new Zi);x(this,"vp",new J);x(this,"sphere",new ke);x(this,"roadLights");x(this,"ridge");x(this,"travel",0);x(this,"detail",1);x(this,"density",1);x(this,"drop",0);x(this,"shown",!1);x(this,"reveal",0);x(this,"visibility",0);x(this,"offshore",!1);x(this,"full",!1);this.palette=t,this.root.name="海堤高速 · 双向六车道",this.roadLights=new S1(t.u),this.root.add(this.roadLights.group),this.material=rr(t,"MOTOR"),this.road=rr(t,"HIGHWAY"),this.spine=new O1(e),t.u.uViaduct.value=this.spine.texture,this.traffic=new N1(e),this.span=Ai(this.root,nr(!0),this.road,24,"箱梁、分岔支墩及防撞栏"),this.far=Ai(this.root,nr(!1),this.road,24,"远端桥面"),this.sign=Ai(this.root,T1(),this.road,8,"跨线门架 · 立体导向标"),this.spray=Ai(this.root,new Yi(1,0),W1(t.u),320,"轮胎水雾"),this.spray.renderOrder=4,this.root.add(this.ridge=C1(t,e))}update(t,e,s,i,o,n,r,l){this.travel=s,this.detail=r.detail,this.density=r.particles,this.full=r.reflection>0,this.reveal=j(o,this.reveal-t/3.87,this.reveal+t/3.87),this.visibility=S(0,1,Math.min(this.reveal,e/3.87)),this.drop=-(1-this.visibility)*32,this.offshore=!!l&&Math.min(l.x,-l.y)>430,this.root.visible=this.visibility>0&&!this.offshore,this.ridge.position.set(this.spine.separation(s),-84*(1-this.visibility),0);const h=this.palette.u;this.traffic.update(t,s,i,h.uDay.value,Math.max(h.uRain.value,h.uSnow.value),this.shown&&this.root.visible),this.root.visible&&this.spine.update(s,n,l)}get clearanceHeight(){return 29.2+this.drop}obstacle(t){if(!(this.offshore||this.visibility<=0||t.y>this.clearanceHeight+17||t.x<48))return this.spine.clearanceAt(t.z)}within(t){const e=this.sphere;if(e.radius=t,this.frustum.intersectsSphere(e))return!0;if(!this.full)return!1;const s=e.center.y;e.center.y=-s;const i=this.frustum.intersectsSphere(e);return e.center.y=s,i}drawVehicle(t,e){const s=this.sphere.center,i=this.travel-t.mile,o=this.spine.pointAt(i,I1(t),z1+this.drop,s),n=s.distanceTo(e.position);if(n>385||!this.within(t.length*.56+3.5))return;const r=n>[139,188,242,289][this.detail],l=r?Xn+ +(t.length>7):t.model;let h=this.fleets.get(l);h||this.fleets.set(l,h=new B1(this.root,l,this.material));const c=this.basis;c.position.copy(s);const u=ih(t),d=(t.target-t.lane)*4*u*(1-u);c.rotation.set(0,o+(t.direction<0?Math.PI:0)-d*.082,d*.017,"YXZ"),c.scale.set(1,1,1),c.updateMatrix(),this.roadLights.vehicle(t,c.matrix,n<184),r&&c.scale.set(t.width,di("road"+t.model).height,t.length),c.updateMatrix(),h.push(t,c.matrix);const f=this.palette.u.uRain.value;if(f<.05||this.density<.05||t.speed<4||n>186)return;const m=Math.min(5,Math.ceil(2.3*this.density*f));for(const p of[-1,1])for(let g=0;g<m&&this.spray.count<320;g++){const y=ft(t.age*2.46+g/m+p*.34,1),v=.183+.73*y;this.matrix.makeScale(.44*v,.53*v,1.86*v),this.matrix.setPosition((p*.36+p*.16*y)*t.width,.134+.29*y,t.length*.34+y*2.54),this.spray.setMatrixAt(this.spray.count++,this.matrix.premultiply(c.matrix))}}draw(t){if(this.shown=!1,!this.visibility||this.offshore)return;this.root.visible=!0,this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));const{span:e,far:s,sign:i,spray:o}=this,n=this.sphere.center;e.count=s.count=i.count=o.count=0,this.roadLights.begin();const r=Math.floor(this.travel/Oo);for(let l=r-9;l<=r+10;l++){const h=this.travel-l*Oo;this.spine.pointAt(h+F1,0,10+this.drop,n);const c=n.distanceTo(t.position);if(c>414||!this.within(39))continue;const u=c<[126,172,217,275][this.detail]?e:s;if(this.matrix.makeTranslation(0,this.drop,h),u.setMatrixAt(u.count++,this.matrix),ft(l,5)===0&&i.setMatrixAt(i.count++,this.matrix),c<238&&this.visibility>.9){const d=this.spine.pointAt(h,0,this.drop,n);this.matrix.makeRotationY(d).setPosition(n),this.roadLights.bridge(this.matrix)}}if(this.shown=e.count+s.count>0,!this.shown){let l=!1;for(let h=-360;h<=360;h+=60)if(this.spine.pointAt(h,0,32+this.ridge.position.y,n),n.x+=80,this.within(83)){l=!0;break}if(this.root.visible=l,l){e.visible=s.visible=i.visible=o.visible=!1,this.roadLights.group.visible=!1;for(const h of this.fleets.values())h.mesh.visible=!1}return}this.roadLights.group.visible=!0;for(const l of this.fleets.values())l.mesh.count=0;if(this.visibility>.286)for(const l of this.traffic.vehicles)this.drawVehicle(l,t);this.roadLights.finish();for(const l of this.fleets.values())l.commit(this.detail);for(const l of[e,s,i,o])l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=!0)}get visibleCount(){if(!this.shown||!this.root.visible)return 0;let t=0;for(const e of this.fleets.values())t+=e.mesh.count;return t}dispose(){this.roadLights.dispose(),this.material.dispose(),this.road.dispose(),this.spray.material.dispose(),this.spine.texture.dispose(),Wt(this.root)}}class hr{constructor(t,e){x(this,"value",0);x(this,"velocity",0);x(this,"hold",0);this.speed=t,this.acceleration=e}rebase(t,e){t>0?this.value+=Math.min(t,Math.max(0,e-this.value)):t<0&&(this.value=Math.max(0,this.value+t))}advance(t,e){if(e<=0)return this.value;t>this.value+.001?this.hold=.19:this.hold=Math.max(0,this.hold-e);const s=t>=this.value;!s&&this.hold>0&&(t=this.value);const i=s?10.6:5.1,o=Math.max(1,Math.ceil(e*120)),n=e/o;for(let r=0;r<o;r++){const l=t-this.value,h=i*i*l-2*i*this.velocity;this.velocity=j(this.velocity+n*j(h,-this.acceleration,this.acceleration),-.73*this.speed,this.speed),this.value=Math.max(0,this.value+n*this.velocity)}return Math.abs(this.value-t)<3e-5&&Math.abs(this.velocity)<4e-4&&(this.value=t,this.velocity=0),this.value}}function ro(a,t,e,s,i,o){return Math.max((a-s-.63)/(o+Math.max(0,-i)),(e-t-.63)/(o+Math.max(0,i)))}class U1{constructor(){x(this,"zoom",new hr(.73,2.12));x(this,"rise",new hr(6.8,21));x(this,"slip",new C);x(this,"free",new C);x(this,"limit",0);x(this,"height",0);x(this,"p",zs());x(this,"requested",new C);x(this,"velocity",new C);x(this,"sight",new C);x(this,"inputRate",0);x(this,"lastRadius",0);x(this,"solids",[]);x(this,"count",0);x(this,"trainAlert",0);x(this,"clearAge",0)}collect(t){var l,h;if(!t.visible)return;const e=t.userData.cameraVolumes;if(!e?.length)return;t.updateWorldMatrix(!0,!1);const s=t.matrixWorld.elements,i=Math.hypot(s[0],s[2])||1,o=s[0]/i,n=s[2]/i,r=Math.abs(s[10]*o-s[8]*n);for(const[c,u,d,f,m,p]of e){const g=s[13]+s[5]*m+Math.max(s[1]*c,s[1]*d)+Math.max(s[9]*u,s[9]*f);if(g<.1)continue;const y=(c+d)*.5,v=(u+f)*.5,b=(l=this.solids)[h=this.count++]??(l[h]={x:0,z:0,cos:1,sin:0,halfX:0,halfZ:0,top:0,wide:!1});b.x=s[12]+s[0]*y+s[8]*v+s[4]*m*.5,b.z=s[14]+s[2]*y+s[10]*v+s[6]*m*.5,b.cos=o,b.sin=n,b.halfX=(d-c)*.5*i+Math.abs(s[4])*m*.5,b.halfZ=(f-u)*.5*r+Math.abs(s[6])*m*.5,b.top=g,b.wide=!!p}}plan(t,e,s,i){const{cos:o,sin:n,halfX:r,halfZ:l}=t,h=t.x-e.x,c=t.z-e.z,u=o*h+n*c,d=o*c-n*h,f=o*this.sight.x+n*this.sight.z,m=o*this.sight.z-n*this.sight.x,p=Math.abs(o)*r+Math.abs(n)*l,g=Math.hypot(Math.max(0,Math.abs(u)-r),Math.max(0,Math.abs(d)-l));if(g>s+4.5+i*4.9)return;const y=j(-c,0,i*1.65),v=Math.hypot(Math.max(0,Math.abs(u+n*y)-r),Math.max(0,Math.abs(d+o*y)-l)),b=j(Math.max(5.65,Math.min(v,g)-2.55)/s,.05,1),w=t.wide,M=w?b:1,k=t.top+.92-e.y-this.sight.y*M;if(k<=0)return;const z=-Math.log(b),A=Math.min(5.3,1.47+2.19*z),P=w?.34+.25*Math.min(1.6,z):.31,R=Math.abs(h)>p&&h*this.sight.x<0?P*(1-S(.24,.82,Math.abs(this.sight.x)/s)):P,L=-this.velocity.x*R,I=i*A-this.velocity.z*R,D=L*o+I*n,B=I*o-L*n,U=1.42+Math.min(2.5,.038*s);let V=Math.max(ro(u-r,u+r,Math.min(f*M,f),Math.max(f*M,f),D,U),ro(d-l,d+l,Math.min(m*M,m),Math.max(m*M,m),B,U));if(V>=1)return;if(V=Math.max(V,ro(h-p,h+p,Math.min(this.sight.x*M,this.sight.x),Math.max(this.sight.x*M,this.sight.x),L,w?U:1.08)),w){const gt=(u*m-d*f)/s,$=(r*Math.abs(m)+l*Math.abs(f))/s;V=Math.max(V,ro(gt-$,gt+$,0,0,(D*m-B*f)/s,U))}const Y=(u*f+d*m)/s,et=(r*Math.abs(f)+l*Math.abs(m))/s,E=Y-et-s;V=Math.max(V,(-Y-et)/Math.max(4,s*.21));const O=Math.max(0,-(L*this.sight.x+I*this.sight.z)/s);V=Math.max(V,(E-.47)/(.65+O));const H=1-S(.18,1,V);if(H<=0)return;const G=!w&&t.top<7.55,it=G?0:S(.61,2.34,k);this.limit=Math.max(this.limit,z*H*it);const ht=Math.min(6.45,k/Math.max(.55,M))*(1-S(2.34,3.62,k));this.height=Math.max(this.height,(G?Math.min(6.45,k):ht)*H)}roofs(t,e){if(this.inputRate<.6)return;const s=Math.min(11,3.2+.24*e);let i=0;for(let o=0;o<this.count;o++){const n=this.solids[o];if(n.top>=9.4||n.top+.58<=t.y)continue;const r=t.x-n.x,l=t.z-n.z,h=Math.max(0,Math.abs(r*n.cos+l*n.sin)-n.halfX),c=Math.max(0,Math.abs(l*n.cos-r*n.sin)-n.halfZ);if(h>=s||c>=s)continue;const u=(1-S(.53,s,Math.hypot(h,c)))*(1-S(7.55,9.4,n.top));i=Math.max(i,(n.top+.58-t.y)*u)}t.y+=i*S(.6,1.76,this.inputRate)}slide(t,e){this.free.copy(t),t.addScaledVector(this.slip,Math.exp(-e*5.3));for(let s=0;s<this.count;s++){const i=this.solids[s],o=i.top+.37-t.y;if(o<=0)continue;const n=t.x-i.x,r=t.z-i.z,l=n*i.cos+r*i.sin,h=r*i.cos-n*i.sin,c=i.halfX+.4-Math.abs(l),u=i.halfZ+.4-Math.abs(h);if(!(c<=0||u<=0))if(o<Math.min(c,u))t.y+=o;else if(c<u){const d=l<0?-c:c;t.x+=d*i.cos,t.z+=d*i.sin}else{const d=h<0?-u:u;t.x-=d*i.sin,t.z+=d*i.cos}}this.slip.subVectors(t,this.free)}bridge(t,e,s,i){const o=e.x-s+14.36,n=7.2;if(o<=-n||e.x<=t.x)return;const r=S(-2.8,6.7,i)*(1-S(0,16,e.y-i)),l=o>=n?o:(o+n)**2/(4*n),h=r*l;e.z-=(e.z-t.z)*h/(e.x-t.x),e.x-=h}tracks(t,e,s,i,o,n){const r=t.z,l=t.x,h=t.y,c=e.sample(r,0,this.p),u=Math.abs(l-c.x),f=S(-4.7,-.62,r)*(1-S(4*Mt+.65,4*Mt+9.6,r))*(1-S(2.4,6.16+.28*s,u)),m=e.sample(r,X,this.p),p=1-S(2.15,4.37+.159*s,Math.abs(l-m.x));if(i!==void 0){const v=i-r,b=Math.max(5.8,4+1.34*o);this.trainAlert=S(-b,-2.88,v)*(1-S(83,114,v)),this.clearAge=0}else this.clearAge=Math.min(.8,this.clearAge+n);const g=this.trainAlert*(1-S(0,.8,this.clearAge)),y=Math.max(0,8.56-h)*f+Math.max(0,7.53-h)*p*g*(1-f);t.y=Math.max(.91,h+y)}protect(t,e,s,i,o,n,r,l,h=K*2,c=29.2){const u=this.sight.copy(e).sub(t),d=Math.max(.01,Math.hypot(u.x,u.z));if(this.lastRadius>0&&s>0){const p=this.velocity,g=1-Math.exp(-13*s),y=this.requested.x-t.x,v=this.requested.z-t.z,b=Math.abs(Math.atan2(y*u.z-v*u.x,y*u.x+v*u.z))/s;this.inputRate+=g*(Math.min(3,b)-this.inputRate),p.x+=g*(j((e.x-this.requested.x)/s,-103,103)-p.x),p.z+=g*(j((e.z-this.requested.z)/s,-103,103)-p.z)}this.requested.copy(e),this.limit=this.height=this.count=0;for(const p of o)this.collect(p);for(let p=0;p<this.count;p++)this.plan(this.solids[p],t,d,r);const f=1+Math.min(2.7,this.inputRate)*S(.22,1.16,this.inputRate)*1.11;this.lastRadius>0?this.zoom.rebase(Math.log(d/this.lastRadius),this.limit):(this.zoom.value=this.limit,this.rise.value=this.height),this.lastRadius=d;const m=Math.max(Math.min(1,5.5/d),Math.exp(-this.zoom.advance(this.limit,s*f)));return e.copy(t).addScaledVector(u,m),e.y+=Math.min(5,Math.max(0,u.y)*.72)*(1-m),e.y+=this.rise.advance(this.height,s*f),this.roofs(e,d*m),l!==void 0&&this.bridge(t,e,l,c),this.tracks(e,i,d*m,n,h,s),this.slide(e,s),e}}const oh={metro:"滨海都会 · 海港高楼群",town:"海岸小镇 · 坡屋顶街区",village:"潮间渔村 · 木屋与栈桥"};function St(a,t,e,s,i,o){return Object.freeze({name:a,kind:t,seed:e,wall:s,roof:i,accent:o})}const Ee=Object.freeze([St("苍海市","metro",1061,14479356,4811420,5490906),St("碧湾新都","metro",1171,13366506,3506067,16755544),St("潮鸣中央港","metro",1217,15133431,5400994,15688273),St("星汐都会","metro",1423,15066100,7039143,8906218),St("琉璃海港城","metro",1549,12839167,4026787,15978617),St("汐见町","town",2017,16774101,14111810,3571622),St("白鸥浦","town",2081,16776954,3433898,6140616),St("风铃海岸","town",2137,16181962,4491395,16746342),St("晴岚镇","town",2203,16773085,6651832,14969187),St("琥珀岬","town",2371,16768675,11553846,4822194),St("蓝鲸坡","town",2437,15202047,3429783,15246140),St("珊瑚原","town",2503,16769228,14966350,4306358),St("浅夏湾","town",2621,14940141,2590615,15964510),St("云塔镇","town",2711,16446207,8415133,7641808),St("听涛驿","town",2801,15330528,5072522,15121236),St("蟹壳浜","village",3001,12948584,10172461,16759891),St("鱼灯村","village",3109,11172696,3430777,15817020),St("拾贝里","village",3217,14203017,5273990,6936774),St("盐风澳","village",3313,14730655,7493730,5021872),St("礁石津","village",3407,11436128,4412273,15241302),St("萤火坞","village",3511,11768418,3633268,16504937),St("归帆屿","village",3631,13544316,10897464,4562628),St("浪花渡","village",3727,14924682,3232903,15962452),St("芦苇滩","village",3821,13149048,6386257,16111763),St("浮标岬","village",3911,13144690,6115949,15096379)]);function q1(a=Math.random,t){const e=Ee[Math.floor(a()*Ee.length)];if(e!==t)return e;const s=Ee.filter(i=>i.kind===e.kind&&i!==e);return s[Math.floor(a()*s.length)]}function cr(){return(globalThis.crypto?.getRandomValues(new Uint32Array(1))[0]??Math.floor(Math.random()*4294967296))>>>0}const nh=a=>(a>>>0).toString(16).toUpperCase().padStart(8,"0");class V1{constructor(t){x(this,"deck",[]);x(this,"draw");this.seed=t,this.draw=tt(t^1962606909),this.refill()}refill(){const t=[...Ee];for(let e=t.length-1;e>0;e--){const s=Math.floor(this.draw()*(e+1));[t[e],t[s]]=[t[s],t[e]]}if(this.deck.at(-1)===t[0]){const e=1+Math.floor(this.draw()*(t.length-1));[t[0],t[e]]=[t[e],t[0]]}this.deck.push(...t)}get next(){return this.deck[0]}get order(){return this.deck.slice(0,Ee.length)}pass(t){return t===this.next&&(this.deck.shift(),this.deck.length<Ee.length&&this.refill()),this.next}}const _a=`
${Aa}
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
  p=railUV(p);
  float edge = sheet.w;
  float rim = abs(p.x) - (2.24 + .53 * (sheet.z - .5) + .36 * (edge - .5));
  float bow = -p.y - .53 + .15 * abs(p.x) + .19 * (edge - .5);
  float channel = max(rim, bow);
  if(passing > -200.) {
    float cross = abs(p.x - ${X.toFixed(3)});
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
`,j1=`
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
`,H1=`
uniform float uIce, uTravel;
const float repeatLength = ${wa.toFixed(4)};
${_a}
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
  if(uBent>.5)p.xyz=railWarp(p.xyz,trackAt(p.z));
  vPoint = p.xyz;
  gl_Position = projectionMatrix*viewMatrix*p;
}
`,$1=`
${ae}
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
`,ah=16,rh=6,ur=.814,dr=ah*rh*2;class fr{constructor(t,e){x(this,"mesh");x(this,"source",new We(new Float32Array(dr*4),4));x(this,"matrix",new J);x(this,"angle",new hi(0,0,0,"YXZ"));x(this,"rotation",new qt);x(this,"center",new C);x(this,"scale",new C);const s=new Cs([new ot(-.453,-.218),new ot(-.124,-.453),new ot(.331,-.369),new ot(.471,-.043),new ot(.224,.371),new ot(-.249,.429),new ot(-.438,.156)]),i=new Xi(s,{depth:.72,bevelEnabled:!0,bevelThickness:.134,bevelSize:.043,bevelSegments:1});i.translate(0,0,-.854),i.rotateX(-Math.PI/2),this.source.setUsage(mt),i.setAttribute("aFloe",this.source);const o=new st({uniforms:t,vertexShader:H1,fragmentShader:$1});this.mesh=new lt(i,o,dr),this.mesh.name="车头 · 裂冰与薄片",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.visible=!1,e.add(this.mesh)}seed(t,e,s){const i=Math.sin(t*93.27+e*67.135+s*31.174)*4739.812;return i-Math.floor(i)}update(t,e,s,i,o){if(this.mesh.visible=e>.001,!this.mesh.visible)return;const n=Math.floor(t/ur);let r=0;for(let l=n-ah+4;l<=n+3;l++)for(let h=0;h<rh;h++){const c=(h-2.5)*.713+(this.seed(h,l,1)-.5)*.306,u=t-l*ur+(this.seed(h,l,2)-.5)*.426,d=Math.sign(c),f=-.52+.15*Math.abs(c),m=u-f;if(m<-1.52||m>8.91)continue;const p=this.seed(h,l,3),g=this.seed(h,l,4),y=this.seed(h,l,5),v=this.seed(h,l,6),b=Math.max(0,m/K),w=S(-1.49,-.036,m);for(let M=0;M<2;M++){const k=M===1;if(k&&(p<.32||b<=0||i<.12))continue;const z=i*(.78+g*.89+.66*M)*(1-Math.exp(-10.9*b)),A=b===0?u:f-z+K*b*b/(b+.46),T=Math.max(0,1.79-Math.abs(c))*S(.012,.31,b)+b*(.64+1.59*v+.67*M),R=b*(i*(1.44+1.21*p+1.12*M)-4.905*b),L=.094+s*.074+.061*w*y-.298*(1-w),I=.037*Math.sin(9*b+y*5)-.48*S(.485,.82,b),D=L+(k?R:Math.max(R,I-.091));if(D<-.34)continue;const B=i*b*(1-S(.32,.8,b))*(1+2*M);this.angle.set(B*(5.37*v-2.61)+.089*w*(g-.5),6.28*g+B*(4.32*p-1.9),-d*(B*(2.46+3.41*g)+.098*w)),this.rotation.setFromEuler(this.angle),this.center.set(c+d*T,D,A);const U=k?.133+.146*v:(.58+.335*y)*(1-.31*S(.14,.63,b));if(this.scale.set(U,k?.067:.122+.089*g+.049*s,U*(.67+.48*p)),this.matrix.compose(this.center,this.rotation,this.scale),o!==void 0){const V=this.matrix.elements;for(let Y=0;Y<12;Y+=4)V[Y]*=-1,V[Y+2]*=-1;V[12]=X-V[12],V[14]=o-V[14],this.source.setXYZW(r,X-c,o-u,p,g)}else this.source.setXYZW(r,c,u,p,g);this.mesh.setMatrixAt(r++,this.matrix)}}if(this.mesh.count=r,!!r)for(const l of[this.mesh.instanceMatrix,this.source])l.clearUpdateRanges(),l.addUpdateRange(0,r*l.itemSize),l.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const lh=`
uniform vec4 uFall,uBreach;
float impactRing(vec2 p,vec4 hit,float speed){
  if(hit.z<0.)return 0.;
  float d=length(p-hit.xy)-hit.z*speed;
  float osc=1.54+speed*.22;
  float a=sin(d*osc)*exp(-abs(d)*.716);
  float b=sin((d+1.82)*osc)*exp(-abs(d+1.82)*.95);
  return (a+.55*b)*hit.w*smoothstep(.0,.24,hit.z);
}
`,G1=`
${Ji}
${lh}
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
`,pr=20,mr=20,vr=20,fn=30;class X1{constructor(){x(this,"cold",0);x(this,"phase",0);x(this,"clearSeconds",0);x(this,"heldPhase",0);x(this,"heldIce",0);x(this,"ice",0)}get pack(){return S(1,2,this.phase)}update(t,e){if(t<=0)return;if(e==="lightSnow"||e==="moderateSnow"||e==="heavySnow"){if(this.clearSeconds=0,e==="lightSnow")return;const o=Math.min(t,pr-this.cold);if(this.cold+=o,this.cold<pr)return;const n=t-o;o>0&&(this.ice=.055),this.ice=Math.min(1,this.ice+n/2.8),this.phase=Math.min(2,this.phase+n/(e==="heavySnow"?20:30));return}this.clearSeconds===0&&(this.heldPhase=this.phase,this.heldIce=this.ice,this.ice===0&&(this.cold=0)),this.clearSeconds=Math.min(mr+fn,this.clearSeconds+t);const s=this.clearSeconds-mr;if(s<=0)return;const i=j(s/vr);this.phase=Math.min(1,this.heldPhase)*(1-S(vr,fn,s))+Math.max(0,this.heldPhase-1)*(1-i),this.ice=this.heldIce*(1-s/fn),this.ice<=0&&(this.cold=this.phase=this.ice=0)}}const hh=`
uniform float uSpeed;
const float carPitch = ${Mt.toFixed(4)};
const float trackSpeed = ${K.toFixed(4)};
const float repeatLength = ${wa.toFixed(4)};
float rollover(float d) {
  return smoothstep(repeatLength - 4. * trackSpeed, repeatLength, d);
}
`,Hs=48,Bo=24,Ca=`
${hh}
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
`,Z1=`
${Ca}
${Pa}
${_a}
${lh}
${Sa}
uniform vec4 uOil,uWashEvent;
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
  vec2 trackUV=railUV(p.xz);
  float forward = clamp(trackUV.y+.55,0.,51.);
  float gap = abs(trackUV.x)-1.21-.235*sqrt(forward);
  float bow = uSpeed*(1.-smoothstep(.0,.23,gradeAt(trackUV.y)))*exp(-gap*gap*2.6)*smoothstep(-.57,1.04,trackUV.y)*(1.-smoothstep(12.,48.,trackUV.y));
  float wave = w.x*mix(.45,1.,smoothstep(1.,3.2,abs(trackUV.x)))+.079*bow;
  float crossX = trackUV.x - ${X.toFixed(3)};
  float behind = uPassing.x-trackUV.y;
  float railGap = abs(crossX)-1.21-.26*sqrt(max(0.,behind));
  float bow2 = uPassing.y*exp(-railGap*railGap*2.5)*smoothstep(-.56,1.2,behind)*(1.-smoothstep(12.,48.,behind));
  wave += .094*bow2;
  if(uOil.y>.0){
    wave*=1.-uOil.y*(.36+.61*uOil.w)*smoothstep(3.7,33.,abs(p.x));
    wave*=1.-uGallery*.93;
    wave+=.116*impactRing(p.xz,uFall,2.7)+.26*impactRing(p.xz,uBreach,2.2);
  }
  wave*=1.-uWashEvent.x*(.55+.43*uWashEvent.z*(1.-step(.5,abs(uWashEvent.y-6.))));
  float level=mix(iceHeight(sheet,uPack),.081,uPassage.z);
  p.y = mix(wave,level,ice);
  vSlope = (w.yz + vec2(-.35*(gap*bow*sign(trackUV.x)+railGap*bow2*sign(crossX)),0.))*(1.-ice);
  vP = p;
  vRef = uReflectVP*vec4(p,1.);
  vShadow = (uShadowVP*vec4(p,1.)).xyz*.5+.5;
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Y1=`
${ae}
${G1}
${S0}
${Sa}
uniform vec4 uShoal;
uniform vec2 uLunarRail;
${hh}
uniform sampler2D uRefMap, uShadow;
uniform float uHasRef, uShadowStep, uGallery;
uniform vec2 uPassing;
uniform vec4 uBeacon;
uniform vec3 uCalving;
uniform vec4 uRings[${Hs}];
uniform vec4 uLights[${Bo}];
uniform int uRingCount, uLightCount;
varying vec3 vP, vShadow;
varying vec2 vSlope;
varying vec4 vRef;

float inkLine(float d, float radius) {
  float px = max(.002,min(.13,fwidth(d)))*.67;
  return 1.-smoothstep(radius-px,radius+px,abs(d));
}

${_a}
${j1}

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
  vec2 trackUV=railUV(vP.xz);
  float behind = max(0.,trackUV.y+.32);
  float wing = abs(trackUV.x)-1.33-.39*sqrt(behind);
  float afloat=uSpeed*(1.-smoothstep(.0,.23,gradeAt(trackUV.y)));
  float run = afloat*smoothstep(-.38,.72,trackUV.y)*(1.-smoothstep(44.,69.,trackUV.y));
  float peak = wing + .18*(mid-.5);
  float waveband = sin(peak*7.3-uTime*3.1+.81*film)*exp(-abs(peak)*.59)*run;
  vec2 slope = vSlope + (vec2(mid,grain)-.5)*(.057+uRain*.112)*small;
  slope.x += .117*waveband*sign(trackUV.x);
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
    if(uWashEvent.x>.001){
      float glass=1.-step(.5,abs(uWashEvent.y-6.));
      choppy*=1.-uWashEvent.x*(.68+.305*uWashEvent.z*glass);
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
  for(int i=0;i<${Hs};i++) {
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
  float z = trackUV.y+.18;
  float trainEdge = abs(trackUV.x)-1.07;
  float track = abs(trackUV.x)-.79;
  float surge = inkLine(trainEdge-.17*sqrt(max(.0,z))-.28*(grain-.5),.14);
  float wake = afloat*smoothstep(.06,1.2,z)*(1.-smoothstep(9.,28.,z));
  foam = max(foam,(surge*.69 + inkLine(track,.41)*.52)*wake*smoothstep(.29,.65,mid));
  float surf = inkLine(peak,.063+.056*grain) + .63*inkLine(peak-.52,.048);
  foam = max(foam,run*(.33+.67*smoothstep(.28,.62,film))*surf);
  float wheelZ = mod(max(0.,trackUV.y),carPitch);
  float axle = wheelZ < 12.65 ? 1.87 : 12.65;
  float rear = wheelZ-axle;
  float crestD = abs(trackUV.x)-1.11-sqrt(max(0.,rear))*.45;
  float wheelBand = smoothstep(.0,.75,rear)*(1.-smoothstep(2.,6.,rear))*run;
  foam = max(foam,wheelBand*(inkLine(crestD,.098)+.61*inkLine(crestD-.27,.05))*smoothstep(.21,.67,film));
  if(uPassing.y>.001) {
    float path = uPassing.x - trackUV.y;
    float rail = abs(trackUV.x-returnX);
    float ridge = rail-1.234-.35*sqrt(max(0.,path))-.16*grain;
    float swell = inkLine(ridge,.156)+.49*inkLine(ridge-.46,.051);
    float wheel = mod(max(0.,uTraffic.x-trackUV.y),carPitch);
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
  for(int i=0;i<${Bo};i++) {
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
  float underX = trackUV.x-.153*eye.x/max(.095,eye.y);
  float clearTrack = (1.-smoothstep(1.44,2.86,min(abs(underX),abs(underX-returnX))))*(1.-smoothstep(46.,68.,abs(vP.z)));
  float alpha = mix(.68,.986,smoothstep(.15,.94,1.-eye.y))-.51*clearTrack;
  // 视线穿过水面的点比桥墩更靠近相机，按入射角让浅层梁柱在水下可辨。
  vec2 pier=trackUV-1.91*eye.xz/max(.11,eye.y);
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
    float aft = uTraffic.x-trackUV.y;
    float local = exp(-abs(trackUV.x-returnX)*.43)*smoothstep(-5.,8.,aft)*(1.-smoothstep(64.,84.,aft));
    float curl = smoothstep(.29,.73,low+.14*mid);
    water = mix(water,vec3(.21,.31,.431),local*curl*uTraffic.z*.49);
    float glow = exp(-abs(trackUV.x-returnX-2.17)*.82)*(.19+film)*smoothstep(.38,.65,mid);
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
  if(uScroll.x>.0){
    float k=wetEdge(vP);
    vec3 river=paperRiver(mirrored,sea,dist,foam,film,fresnel);
    water=mix(water,river,k);
    alpha=mix(alpha,mix(.492,.987,smoothstep(13.,54.,dist)),k);
    alpha=mix(alpha,1.,k*uWashEvent.z*(1.-step(.25,abs(uWashEvent.y-6.))));
  }
  if(uKoiTrack.w>.0){
    vec2 hit=vP.xz-eye.xz*max(.06,-uKoiTrack.y)/max(.066,eye.y);
    float clear=(1.-smoothstep(.74,3.8,length(hit-uKoiTrack.xz)))*uKoiTrack.w;
    alpha=mix(alpha,min(alpha,.251),clear);
  }
  gl_FragColor = vec4(water,clamp(alpha,mix(.24,.17,uPassage.y),1.));
}
`;function gr(a){const t=[128,256,320,384][a],e=new ma(2,2,t-4,t);e.rotateX(-Math.PI/2);const s=e.getAttribute("position");for(let i=0;i<s.count;i++){const o=s.getX(i),n=s.getZ(i);s.setXYZ(i,o*(34+458*o**6),0,n*(51+445*n**6))}return e.computeBoundingSphere(),e}class K1{constructor(t,e){x(this,"winter",new X1);x(this,"breaker");x(this,"reverseBreaker");x(this,"mirror",new ui);x(this,"detail",1);x(this,"skipNext",!1);x(this,"lastRotation",new qt);x(this,"lastPosition",new C);x(this,"direction",new C);x(this,"buffer");x(this,"water");x(this,"data",{uIceAxis:{value:new ot(.37,.929)},uIceDetail:{value:1},uReflectVP:{value:new J},uRefMap:{value:null},uHasRef:{value:0},uRings:{value:Array.from({length:Hs},()=>new Nt)},uLights:{value:Array.from({length:Bo},()=>new Nt)},uRingCount:{value:0},uLightCount:{value:0}});x(this,"fullReflection",!0);x(this,"path");x(this,"anchor",zs());x(this,"site");x(this,"referenceZ",0);this.u=t,this.breaker=new fr(t,e),this.reverseBreaker=new fr(t,e);const s=gr(this.detail),i=new st({uniforms:{...t,...this.data},vertexShader:Z1,fragmentShader:Y1,transparent:!0,depthWrite:!0});this.water=new Q(s,i),this.water.name="潮面",this.water.renderOrder=3,e.add(this.water)}configure(t,e){this.skipNext=!1,this.fullReflection=e,this.data.uIceDetail.value=t>0?1:0,t!==this.detail&&(this.detail=t,this.water.geometry.dispose(),this.water.geometry=gr(t))}get snowPack(){return this.winter.pack}updateWinter(t,e,s){const i=this.winter.pack;this.winter.update(t,e);const o=this.u.uPassage.value,n=Math.max(o.z,this.winter.ice*(1-o.y)*(1-this.u.uOil.value.y)*(1-this.u.uScroll.value.z));if(o.w=o.x>0&&this.winter.ice>0?Math.min(1,this.winter.ice/.055):0,n>0&&this.u.uIce.value===0){const f=this.u.uWind.value;f.lengthSq()>.01&&this.data.uIceAxis.value.copy(f).normalize()}this.u.uIce.value=n;const r=wt.smoothstep(o.x,0,.055);this.u.uPack.value=this.snowPack*(1-o.y)*(1-o.z)*(1-r)*(1-this.u.uOil.value.y)*(1-this.u.uScroll.value.z);const l=i-this.winter.pack;if(l>0){const f=this.u.uWet.value;f.x=Math.min(1,f.x+.74*l),f.y=Math.min(1,f.y+.91*l),this.u.uDrip.value=Math.min(1,this.u.uDrip.value+.86*l)}const h=n*(1-r);this.breaker.update(s,h,this.u.uPack.value,this.u.uSpeed.value);const{x:c,y:u}=this.u.uPassing.value,d=c>-72&&c<96?h:0;this.reverseBreaker.update(c-s,d,this.u.uPack.value,u,c)}trackPoint(t,e){return this.path?.bent?this.path.sample(e,t,this.anchor):void 0}siteFrame(t,e=0){this.site=t,this.referenceZ=e}contactPoint(t,e){if(this.path?.bent){if(this.site){const s=this.site.rotation.y,i=Math.cos(s),o=Math.sin(s);return this.anchor.x=this.site.position.x+i*t+o*(e-this.referenceZ),this.anchor.z=this.site.position.z+i*(e-this.referenceZ)-o*t,this.anchor}return t>-8&&t<17?this.trackPoint(t,e):void 0}}resetContacts(t){this.site=void 0,this.path=t,this.data.uRingCount.value=this.data.uLightCount.value=0}ringWorld(t,e,s,i=1){const o=this.data.uRingCount.value;o>=Hs||Math.abs(e)>120||(this.data.uRings.value[o].set(t,e,s,i*(1-S(74,120,Math.abs(e)))),this.data.uRingCount.value++)}ringOnRail(t,e,s,i=1){const o=this.data.uRingCount.value;if(o>=Hs)return;const n=this.trackPoint(t,e);this.data.uRings.value[o].set(n?.x??t,n?.z??e,s,i),this.data.uRingCount.value++}ring(t,e,s,i=1){const o=this.data.uRingCount.value;if(o>=Hs||Math.abs(e)>=120)return;i*=1-S(74,120,Math.abs(e));const n=this.contactPoint(t,e);this.data.uRings.value[o].set(n?.x??t,n?.z??e,s,i),this.data.uRingCount.value++}light(t,e,s,i=1){const o=this.data.uLightCount.value;if(o>=Bo||Math.abs(e)>=120)return;i*=1-S(74,120,Math.abs(e));const n=this.contactPoint(t,e);this.data.uLights.value[o].set(n?.x??t,n?.z??e,s,i),this.data.uLightCount.value++}resize(t,e){this.skipNext=!1,this.buffer?.dispose(),this.buffer=void 0,this.data.uHasRef.value=t>0?1:0,this.data.uRefMap.value=null,t&&(this.buffer=new hs(t,Math.max(96,Math.round(t/e)),{minFilter:Ne,magFilter:Ne}),this.data.uRefMap.value=this.buffer.texture)}reflect(t,e,s){if(!this.buffer)return;const i=this.lastPosition.distanceToSquared(s.position)>25e-6||1-Math.abs(this.lastRotation.dot(s.quaternion))>1e-8,o=this.fullReflection||i||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!o&&this.skipNext){this.skipNext=!1;return}this.skipNext=!o,this.lastRotation.copy(s.quaternion),this.lastPosition.copy(s.position);const n=s.getWorldDirection(this.direction);this.mirror.position.copy(s.position),this.mirror.position.y=.162*this.u.uPassage.value.z-s.position.y,n.y*=-1,this.mirror.up.set(0,-1,0),this.mirror.lookAt(n.add(this.mirror.position)),this.mirror.projectionMatrix.copy(s.projectionMatrix),this.mirror.projectionMatrix.elements[8]*=-1,this.mirror.projectionMatrixInverse.copy(this.mirror.projectionMatrix).invert(),this.mirror.updateMatrixWorld(),this.data.uReflectVP.value.multiplyMatrices(this.mirror.projectionMatrix,this.mirror.matrixWorldInverse);const r=t.getRenderTarget();this.water.visible=!1,this.u.uMirror.value=1,t.setRenderTarget(this.buffer),t.render(e,this.mirror),t.setRenderTarget(r),this.u.uMirror.value=0,this.water.visible=!0}dispose(){this.buffer?.dispose(),this.breaker.dispose(),this.reverseBreaker.dispose(),this.water.geometry.dispose(),this.water.material.dispose(),this.water.removeFromParent()}}const J1=`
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
}`,Q1=`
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
}`;class tu{constructor(t){x(this,"camera",new ui(90,1,1,620));x(this,"silhouette",new fl);x(this,"proxies",[]);x(this,"mask",new hs(144,144,{depthBuffer:!1}));x(this,"rays",new hs(144,144,{depthBuffer:!1}));x(this,"power",{value:0});x(this,"basis",{value:new cl});x(this,"direction",new C);x(this,"focus",new C);x(this,"shade");x(this,"quad");x(this,"shell");this.palette=t;const e=t.u;this.silhouette.background=new ne(0),this.shade=new st({name:"Sea/CloudTransmission",depthTest:!1,depthWrite:!1,uniforms:{uCloud:{value:this.mask.texture},uQuality:e.uPaintDetail},vertexShader:"varying vec2 vUv;void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:J1}),this.quad=new Vi(this.shade),this.shell=new Q(new ci(107,36,22),new st({name:"Sea/Crepuscular",transparent:!0,depthWrite:!1,side:To,blending:gs,uniforms:{uPower:this.power,uBeams:{value:this.rays.texture},uBasis:this.basis,uDusk:e.uDusk,uMirror:e.uMirror},vertexShader:"varying vec3 vSky;void main(){vSky=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}",fragmentShader:Q1})),this.shell.name="云隙光 · 向阳散射",this.shell.visible=this.shell.frustumCulled=!1,this.shell.renderOrder=-8}draw(t,e,s,i){const o=this.palette.u,n=o.uSun.value;this.shell.visible=!1;const r=e.getWorldDirection(this.direction).dot(n),l=S(.19,.88,r)*S(-.043,.093,n.y)*(1-S(.58,.86,n.y))*(1-o.uDeck.value)*(1-o.uOil.value.x)*(1-o.uHarbor.value.x)*(.41+.59*o.uDay.value);if(l<.004||!s.visible)return;const h=this.camera;h.position.copy(e.position),h.lookAt(this.focus.copy(h.position).add(n)),h.updateMatrixWorld(),this.basis.value.setFromMatrix4(h.matrixWorldInverse);let c=0;s.updateMatrixWorld(),s.traverseVisible(f=>{if(!(f instanceof Q)||f.material!==this.palette.materials.cloud)return;const m=f.userData.skySlot,p=o.uCloudFade.value[m];if(!(p>.008))return;let g=this.proxies[c++];if(!g){const y=new oe({depthTest:!1,depthWrite:!1,transparent:!0,blending:sc,blendEquation:ec,blendSrc:qa,blendDst:qa});g=new Q(f.geometry,y),g.matrixAutoUpdate=!1,this.silhouette.add(g),this.proxies.push(g)}g.geometry=f.geometry,g.material.color.setScalar(p*(m>=14?.49:1)),g.matrix.copy(f.matrixWorld),g.matrixWorldNeedsUpdate=!0,g.visible=!0});for(let f=c;f<this.proxies.length;f++)this.proxies[f].visible=!1;if(!c)return;const u=[112,184,264,392][i];this.mask.width!==u&&(this.mask.setSize(u,u),this.rays.setSize(u,u));const d=t.getRenderTarget();try{t.setRenderTarget(this.mask),t.render(this.silhouette,h),t.setRenderTarget(this.rays),this.quad.render(t)}finally{t.setRenderTarget(d)}this.power.value=l,this.shell.visible=!0}dispose(){this.mask.dispose(),this.rays.dispose(),this.quad.dispose(),this.shade.dispose(),this.shell.material.dispose(),this.shell.geometry.dispose(),this.shell.removeFromParent();for(const t of this.proxies)t.material.dispose();this.proxies.length=0}}const eu=`
varying vec3 vDirection;
void main() {
  vDirection = position;
  vec4 clip = projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position = clip.xyww;
}
`,su=`
${ae}
${Bl}
${k0}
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
  if(uScroll.x>.001)sky=mix(sky,paperSky(dir),wetEdge(dir*200.));
  gl_FragColor = vec4(sky,step(uInkWeight,.001));
}
`;function iu(a){const t=new ci(1,48,24),e=new st({uniforms:a,vertexShader:eu,fragmentShader:su,side:To,depthWrite:!1,depthTest:!1}),s=new Q(t,e);return s.frustumCulled=!1,s.renderOrder=-1e3,s.name="天球",s}function Be(a,t,e,s,i,o,n=!1){var l;((l=a.userData).cameraVolumes??(l.cameraVolumes=[])).push([t,e,s,i,o,Number(n)])}function De(a,t,e,s=!1){const i=o1(t);e&&i.applyMatrix4(e),Be(a,i.min.x,i.min.z,i.max.x,i.max.z,i.max.y,s)}const rt=3359296,pt=1581604,It=9412247,Et=16118495,ps=14233115,ou=`
attribute vec4 tint;
uniform float uTime;
varying vec3 vPos,vNorm,vRest;
varying vec4 vTint;
void main(){
  vec3 p=position, normal0=normal;
  vTint=vec4(tint.rgb,tint.a*255.);
  vRest=position;
  mat4 world=modelMatrix;
  #ifdef USE_INSTANCING
    world=world*instanceMatrix;
  #endif
  #ifdef SWIM
    // 避免对鱼头做匀幅摆动。弯曲沿着脊柱向尾端延迟，水下胸鳍单独开合。
    float k=uTime*7.13+world[3].x*.065;
    float bend=smoothstep(-.78,1.74,p.z);
    float a=k-2.82*p.z;
    float impulse=.394*sin(a)+.118*sin(1.86*a);
    p.x+=bend*impulse;
    p.z-=bend*.138*abs(impulse);
    p.y+=.071*bend*sin(k*1.64-p.z*2.4);
    p.y+=smoothstep(.254,.47,abs(position.x))*.082*sin(k*.96);
    normal0.z+=normal0.x*(bend*1.083*cos(a)-impulse*.38);
  #endif
  #ifdef CASCADE
    float drop=-p.y;
    float ripple=sin(35.3*drop-6.5*uTime+world[3].x)+.51*sin(18.*drop-8.6*uTime);
    p.x+=.063*drop*ripple;
    p.z+=.085*drop*sin(uTime*2.41-8.21*drop+world[3].x);
  #endif
  #ifdef REEDS
    p.x+=sin(1.31*uTime+p.z*.75+world[3].x*1.49)*.174*smoothstep(1.,7.,p.y);
    p.z+=.066*sin(p.x*1.74+uTime*.85)*smoothstep(.9,4.5,p.y);
  #endif
  if(abs(vTint.w-20.)<.3){
    p.z+=.08*sin(position.y*3.14+uTime*2.42)*smoothstep(0.,2.2,abs(position.x));
  }
  mat3 l=mat3(world);
  vNorm=normalize(l*(normal0/max(vec3(.000001),vec3(dot(l[0],l[0]),dot(l[1],l[1]),dot(l[2],l[2])))));
  vPos=(world*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}
`,nu=`
${ae}
varying vec3 vPos,vNorm,vRest;
varying vec4 vTint;
void main(){
  if(uMirror>.5 && vPos.y<.001)discard;
  #ifdef REFLECT_ONLY
    if(uMirror<.5)discard;
  #endif
  float dist=length(cameraPosition-vPos);
  if(dist<1.46)discard;
  float wash=uWashEvent.x;
  #if !defined(FAMILIAR)
    if(wash<.001)discard;
  #endif
  vec3 n=normalize(vNorm);
  vec3 e=normalize(cameraPosition-vPos);
  vec2 grain=vec2(vRest.x+.72*vRest.z,vRest.y+.127*vRest.z);
  float vein=noise2(grain*vec2(2.67,9.1));
  float bristle=noise2(grain.yx*vec2(32.4,6.1)+vein);
  float tooth=vein*.116+bristle*.068-.09;
  float edge=abs(dot(e,n));
  float l=greyInk(vTint.rgb);
  float sun=dot(n,vec3(.463,.776,-.377));
  float tint=.316*smoothstep(.053,.311,l+tooth)+.283*smoothstep(.342,.579,l)+
    .312*smoothstep(.64,.85,l)+.044;
  tint+=.06*step(.46,sun)-.15*(1.-smoothstep(-.34,.05,sun+tooth))+.74*tooth;
  tint-=.11*(1.-smoothstep(.3,2.3,vPos.y));
  float rim=1.-smoothstep(.044,.213,edge);
  float blackInk=.72+.16*vein;
  vec3 color=riceWash(mix(tint,.04+.12*bristle,rim*blackInk));
  if(abs(vTint.w-6.)<.33){
    vec3 lamp=mix(vTint.rgb*.7,vTint.rgb*1.165,sat(.42+.44*sun+tooth));
    if(vTint.r-vTint.b<.128)lamp=vec3(.984,.872,.827);
    color=mix(lamp,pineSoot,rim*.48);
  }
  if(abs(vTint.w-3.)<.33){
    vec2 bar=vec2((vRest.x+vRest.z)*2.26,vRest.y*1.46);
    vec2 aa=max(fwidth(bar),vec2(.021));
    vec2 sash=1.-smoothstep(vec2(.067)-aa*.45,vec2(.067)+aa*.5,abs(fract(bar)-.5));
    sash*=1.-smoothstep(vec2(.51),vec2(.91),aa);
    vec3 window=mix(color,vec3(.994,.76,.456),.47);
    color=mix(window,pineSoot,.77*max(sash.x,.69*sash.y));
  }
  if(abs(vTint.w-27.)<.33){
    vec2 tile=vec2(vRest.x*.64,vRest.y*1.49);
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 width=max(fwidth(tile),vec2(.019));
    vec2 joint=1.-smoothstep(vec2(.011)-width*.5,vec2(.011)+width*.5,abs(fract(tile)-.5));
    color*=.96+.067*hash21(floor(tile))-.32*max(joint.x,joint.y);
  }
  #ifdef SWIM
    float gleam=smoothstep(.66,.771,dot(n,normalize(vec3(.23,.93,-.22))))*smoothstep(.37,.57,bristle);
    color=mix(color,ricePaper,gleam*.7);
    color=mix(color,vec3(.102,.153,.17),.11*smoothstep(.0,1.,-vPos.y));
  #endif
  #ifdef CASCADE
    float fall=sqrt(max(.0,-vRest.y));
    vec2 stream=vec2(vRest.z*6.21+.38*sin(vRest.y*11.+uTime),fall*18.9-uTime*6.48);
    float veinFall=noise2(stream*vec2(1.46,.284));
    float fleck=noise2(stream*vec2(1.2,1.67));
    float breaks=smoothstep(.29,.88,fall)*smoothstep(.2,.76,abs(vRest.z));
    if(veinFall+.41*fleck<.51*breaks)discard;
    float lather=.63+.37*smoothstep(.04,.843,veinFall+.18*fleck)-.22*rim;
    color=riceWash(lather);
  #endif
  #ifdef FAMILIAR
    // 独立朱鲤在普通海面、落笔前的晴空下依然保持水墨质感。
    color*=mix(.8,1.,max(wash,uDay));
    color=mix(color,vec3(.47,.653,.727),smoothstep(42.,193.,dist)*.72*(1.-wash));
  #else
    float fog=.78*smoothstep(25.,251.,dist);
    float smoke=noise2(vec2(vPos.x+.32*(vPos.z-uTravel)+uTime,vPos.y*4.)*.087);
    fog+=.19*(1.-smoothstep(0.,7.7,vPos.y))*smoothstep(64.,131.,dist)*smoke;
    float wet=smoothstep(.02,.99,wash+.20*tooth);
    float stain=wetEdge(vPos);
    if(wet<.013 || stain<.22+.172*vein)discard;
    wet*=smoothstep(.22,.69,stain);
    color=mix(ricePaper,mix(color,ricePaper,sat(fog)),wet);
  #endif
  gl_FragColor=vec4(color,1.);
}`;class ch{constructor(t){x(this,"materials",new Map);this.palette=t}paint(t="paper"){let e=this.materials.get(t);if(e)return e;const s={};return(t==="carp"||t==="shoal")&&(s.SWIM=1),(t==="carp"||t==="drop")&&(s.FAMILIAR=1),t==="willow"&&(s.REEDS=1),t==="cascade"&&(s.CASCADE=1),t==="reflection"&&(s.REFLECT_ONLY=1),e=new st({name:"墨池/"+t,uniforms:this.palette.u,vertexShader:ou,fragmentShader:nu,defines:s,side:jt}),this.materials.set(t,e),e}mesh(t,e,s,i="paper"){const o=new Q(e,this.paint(i));return o.name=s,o.layers.enable(us),t.add(o),o}dispose(){for(const t of this.materials.values())t.dispose();this.materials.clear()}}const uh=a=>new bt().add(a).bake();function au(a){const t=new Dt;for(const e of Object.keys(a.attributes))t.setAttribute(e,a.attributes[e]);return t.setIndex(a.index),t.boundingSphere=a.boundingSphere,t}const gi=new Zt,ze=new ke;class Yn{constructor(t,e,s,i,o="paper",n=uh(e),r=!0){x(this,"near");x(this,"far");x(this,"points",[]);x(this,"shields",[]);x(this,"n",0);x(this,"cuts");x(this,"low");this.name=e,this.capacity=i,this.separate=r,this.cuts=n.userData.cuts,this.low=n.userData.farCuts,n.boundingSphere||n.computeBoundingSphere();const l=h=>{const c=new lt(h,s.paint(o),i);return c.name=e,c.layers.enable(us),c.instanceMatrix.setUsage(mt),c.frustumCulled=!1,c.count=0,t.add(c),c};this.near=l(n),this.low&&r&&(this.far=l(au(n)));for(let h=0;h<i;h++)this.points.push(new J)}reset(){this.n=0}put(t){this.n<this.capacity&&this.points[this.n++].copy(t)}place(t,e,s,i=0,o=1,n=0,r=0,l=o,h=o){gi.position.set(t,e,s),gi.rotation.set(n,i,r,"YXZ"),gi.scale.set(o,l,h),gi.updateMatrix(),this.put(gi.matrix)}obstacles(t){const e=this.near.geometry;e.boundingBox||e.computeBoundingBox();const{min:s,max:i}=e.boundingBox;let o=0;for(let n=0;n<this.n;n++){const r=this.points[n],l=r.elements;if(Math.abs(l[14])>138||Math.abs(l[12])>119||l[13]>12)continue;let h=this.shields[o];h||(h=this.shields[o]=new Zt,h.name=this.name,h.matrixAutoUpdate=!1,Be(h,s.x,s.z,i.x,i.z,i.y)),h.matrix.copy(r),h.matrixWorldNeedsUpdate=!0,t.push(h),o++}}present(t,e,s){const{near:i,far:o,cuts:n,low:r}=this,l=i.geometry.boundingSphere;i.count=0,o&&(o.count=0);for(let h=0;h<this.n;h++){const c=this.points[h];if(ze.copy(l).applyMatrix4(c),ze.radius+=.7,e&&!e.intersectsSphere(ze)){ze.center.y*=-1;const f=e.intersectsSphere(ze);if(ze.center.y*=-1,!f)continue}const u=s?ze.center.distanceTo(s.position):Math.hypot(ze.center.x,ze.center.z),d=o&&u>36+t.farDetail*7+ze.radius?o:i;d.setMatrixAt(d.count++,c)}if(n&&i.geometry.setDrawRange(0,n[t.detail]),o&&r&&n){let h=Math.min(7,t.farDetail+1);for(;h<7&&r[h]<.55*n[0];)h++;o.geometry.setDrawRange(0,r[h]||n[0])}i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0),o&&(o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0))}}class ru{constructor(t,e){x(this,"pools",new Map);x(this,"solid",[]);x(this,"buildings",[]);this.root=t,this.studio=e}stock(t,e,s="paper",i,o=!0){const n=new Yn(this.root,t,this.studio,e,s,i,o);return this.pools.set(t,n),(t.startsWith("washHome")||t.startsWith("washBoat")||t==="小桥流水")&&this.solid.push(n),n}at(t){return this.pools.get(t)}begin(){for(const t of this.pools.values())t.reset()}obstacles(t){for(const e of this.solid)e.obstacles(t);t.push(...this.buildings)}draw(t,e,s){for(const i of this.pools.values())i.present(t,e,s)}}function ri(a,t,e,s,i){a.rod([t,e+i,s],[t,e+i*2.63,s],.044*i,pt,6).lathe([t,e,s],[[.45*i,-1.18*i],[.87*i,-.97*i],[i,-.51*i],[i,.51*i],[.87*i,.97*i],[.45*i,1.18*i]],ps,[0,0,0],_.Signal,10);for(const o of[-1,1])a.rod([t,e+o*1.14*i,s],[t,e+o*1.34*i,s],i*.5,rt,8);a.rod([t,e-i*1.29,s],[t,e-i*2.41,s],i*.087,ps,6,_.Signal,i*.21)}const Es=new C,xi=new C,pn=new C,ys=new C,lu=new C(0,1,0),hu=new C(0,0,1);class Kn{constructor(t,e,s,i=!1,o=!1){x(this,"mesh");x(this,"pos");x(this,"norm");x(this,"sides",5);this.count=s;const n=new Dt,r=s*this.sides;this.pos=new dt(new Float32Array(r*3),3).setUsage(mt),this.norm=new dt(new Float32Array(r*3),3).setUsage(mt);const l=new Uint8Array(r*4),h=[];for(let c=0;c<r;c++){const u=i?ps:pt;l.set([u>>16,u>>8&255,u&255,i?_.Signal:_.Paint],c*4);const d=c,f=c%this.sides===this.sides-1?c+1-this.sides:c+1;c<r-this.sides&&h.push(d,f,d+this.sides,f,f+this.sides,d+this.sides)}n.setAttribute("position",this.pos),n.setAttribute("normal",this.norm),n.setAttribute("tint",new dt(l,4,!0)),n.setIndex(h),this.mesh=e.mesh(t,n,"游丝 · 飞白",o?"drop":"paper"),this.mesh.frustumCulled=!1,this.mesh.visible=!1}draw(t,e,s,i=0,o=t.length){if(this.mesh.visible=e>4e-4&&o>=3,!this.mesh.visible)return;const n=Math.min(this.count,o);for(let r=0;r<n;r++){const l=t[r],h=r/(n-1);Es.subVectors(t[Math.min(n-1,r+1)],t[Math.max(0,r-1)]).normalize(),Es.lengthSq()<.1&&Es.set(0,0,1),xi.crossVectors(Es,Math.abs(Es.y)>.93?hu:lu).normalize(),pn.crossVectors(xi,Es).normalize();const c=e*(.14+.86*Math.sin(Math.PI*h**.63))*(1-.65*h)*(.8+.2*Math.sin(r*2.77+s)+.26*Math.sin(r*.86))*Math.min(1,(1-h)*9),u=i*(1+.3*Math.sin(7*h+s));for(let d=0;d<this.sides;d++){const f=d*q/this.sides,m=r*this.sides+d;ys.copy(xi).multiplyScalar(Math.cos(f)).addScaledVector(pn,Math.sin(f)),this.norm.setXYZ(m,ys.x,ys.y,ys.z),this.pos.setXYZ(m,l.x+ys.x*c+xi.x*u,l.y+ys.y*c+pn.y*u*.43,l.z+ys.z*c+xi.z*u)}}this.mesh.geometry.setDrawRange(0,(n-1)*this.sides*6),this.pos.needsUpdate=this.norm.needsUpdate=!0}}const lo=new C,mn=new C,Wo=new C,Uo=new C;class dh{constructor(t,e){x(this,"root",new W);x(this,"fish");x(this,"trail");x(this,"silk");x(this,"beads");x(this,"drops");x(this,"events",[]);x(this,"path",Array.from({length:39},()=>new C));x(this,"count",0);x(this,"time",0);x(this,"step",0);x(this,"lastY");x(this,"touched",!1);x(this,"pos",new C);this.studio=e,t.add(this.root),this.root.name="锦书 · 朱砂锦鲤",this.fish=e.mesh(this.root,uh("washKoi0"),"锦书","carp"),this.trail=new Kn(this.root,e,39,!0,!0),this.silk=new Kn(this.root,e,39,!1,!0),this.beads=new Yn(this.root,"朱砂墨珠",e,112,"drop",new F().oval([0,0,0],[1,1,1],ps,6,[0,0,0],_.Signal).bake()),this.drops=new Yn(this.root,"松烟墨点",e,112,"drop",new F().oval([0,0,0],[1,1,1],pt,6).bake())}hide(){this.root.visible=!1,this.fish.visible=!1,this.count=this.step=0,this.lastY=void 0,this.events.length=0,this.trail.mesh.visible=this.silk.mesh.visible=!1}burst(t,e,s=!1,i=1){this.events.push({p:t.clone(),t:this.time,travel:e.travel,height:i,roof:s}),s||e.effects.splash(t.x,t.z,e.travel,.59*i,1,0,0,!1)}swim(t,e,s,i,o=0,n=1){this.time+=t.dt,this.root.visible=!0;const r=this.fish;r.visible=i>.03,r.position.copy(e),r.scale.setScalar(Math.max(.001,i));const l=Math.atan2(-s.x,-s.z),h=Math.atan2(s.y,Math.max(1e-4,Math.hypot(s.x,s.z)));r.rotation.set(h,l,o,"YXZ"),r.geometry.setDrawRange(0,r.geometry.userData.cuts[Math.max(1,t.quality.detail)]),this.lastY!==void 0&&this.lastY*e.y<0&&i>.38&&this.burst(e,t,!1,Math.min(2.5,i)),this.lastY=r.visible?e.y:void 0;const c=this.studio.palette.u;for(r.visible&&e.y<1.28&&e.y>-3.41&&(c.uKoiTrack.value.set(e.x,e.y,e.z,(1-S(.1,1.28,e.y))*S(-3.41,-1.51,e.y)*n),t.ocean.ringWorld(e.x,e.z,.58*i,(1-S(.27,2.12,Math.abs(e.y)))*.82)),this.beads.reset(),this.drops.reset(),this.step+=t.dt,lo.set(.17*Math.sin(this.time*7.13-3.11),.062,1.18).multiplyScalar(i).applyQuaternion(r.quaternion).add(e),this.count&&lo.distanceToSquared(this.path[0])>36&&(this.count=0),this.count||(this.path[0].copy(lo),this.count=1);this.step>=1/43;){this.step-=1/43,this.count=Math.min(this.count+1,this.path.length);for(let d=this.count-1;d>0;d--)this.path[d].copy(this.path[d-1]);this.path[0].lerp(lo,j(1-this.step/Math.max(1e-4,t.dt)))}const u=S(-.76,1.9,e.y)*i*n;if(this.trail.draw(this.path,.106*u,this.time,0,this.count),this.silk.draw(this.path,.042*u,-this.time,.134*i,this.count),u>.02)for(let d=2;d<this.count;d+=2){const f=this.path[d],m=.032*u*(1+.65*Math.sin(13.14*d)),p=d*.016*i;(d%6===0?this.drops:this.beads).place(f.x+p*Math.cos(d*1.7),f.y+p*Math.sin(d*12.4)-p*p,f.z+p*Math.sin(d*4.1),0,m,0,d*.41,m*1.7)}for(let d=this.events.length-1;d>=0;d--){const f=this.events[d],m=this.time-f.t;if(m>1.83){this.events.splice(d,1);continue}const{p,height:g,roof:y}=f,v=p.z+(y?0:t.travel-f.travel);!y&&m<1.45&&(t.ocean.ringWorld(p.x,v,.42+2.8*m,1.41*(1-S(.32,1.45,m))),m>.23&&t.ocean.ringWorld(p.x,v,.21+1.94*m,1.1*(1-S(.4,1.45,m))));const b=y?77:36;for(let w=0;w<b;w++){const M=m-.017*(w%8);if(M<0)continue;const k=w*2.399963,z=(.37+2.23*M)*(.64+.52*Math.sin(w*42.9))*Math.sqrt(g),A=(y?Li.y:.07)+M*((3.71+1.82*Math.cos(w*4.54))*Math.sqrt(g)-6.75*M);if(A<(y?Li.y-.1:-.04))continue;const P=(.038+.032*Math.sin(3.14*w+.53))*g*(1-S(.3,1.59,M));(w%3===0?this.drops:this.beads).place(p.x+Math.sin(k)*z,A,v+Math.cos(k)*z,k,P,.48-M,.01,P*(y?1.3:2.45))}}this.beads.present(t.quality),this.drops.present(t.quality)}story(t,e){if(t<2.8||t>ye+2.06){this.hide();return}yo(t,this.pos),yo(t-.032,Wo),yo(t+.032,Uo),mn.subVectors(Uo,Wo).multiplyScalar(1/.064),mn.z-=1.22;const s=S(ls,ls+.74,t),i=S(ye-1.29,ye,t),o=(1.47+S(12,16,t)*.39+.25*s)*(1-i),n=S(2.8,5.32,t)*(1-S(18.61,21.16,t))+S(53,56.63,t);if(this.pos.y-=(1-n)*4.16,t>21&&t<53){this.hide();return}t>=ye&&!this.touched&&(this.touched=!0,this.burst(Li,e,!0,1.49)),this.swim(e,this.pos,mn,o*S(.01,.48,n),.15*Math.sin(t*4.5),n)}}class cu{constructor(t,e){x(this,"studio");x(this,"actor");x(this,"age",0);x(this,"wait",12+Math.random()*10);x(this,"crossing",-1);x(this,"side",1);x(this,"amount",0);x(this,"duration",3.4);x(this,"z0",4);x(this,"dock",0);x(this,"p",new C);x(this,"dir",new C);this.studio=new ch(e),this.actor=new dh(t,this.studio),this.actor.hide()}get airborne(){return this.crossing>=0}get bank(){return this.side}update(t,e,s,i,o=!1,n=1){const{dt:r}=t;if(this.age+=r,this.amount=Ot(this.amount,Number(s),s?1.63:2.64,r),!s&&this.amount<.021){this.actor.root.visible&&this.actor.hide(),this.crossing=-1,this.dock=0,this.wait=Math.max(this.wait,5);return}const l=this.crossing<0?(o?1:-1)/2.56:0;this.dock=j(this.dock+l*r),this.crossing<0&&s&&i&&!o&&!this.dock&&(this.wait-=r,this.wait<=0&&(this.crossing=0,this.duration=3.26+Math.random()*.61,this.z0=5.31+Math.sin(this.age*.437)*2.58)),this.crossing>=0&&(this.crossing+=r,this.crossing>=this.duration&&(this.side*=-1,this.crossing=-1,this.wait=17+Math.random()*24));const h=(c,u)=>{const d=this.age+c;let f=this.side*(5.79+.52*Math.sin(d*.71)),m=5.31+2.58*Math.sin(d*.437),p=-.49-.154*Math.cos(1.111*d);if(this.crossing>=0){const y=j((this.crossing+c)/this.duration),v=1-2*y;f=this.side*v*(5.79+.52*Math.sin(d*.71)),p+=(1-v*v)*11.82,m+=2.94*Math.sin(y*Math.PI)+.41*Math.sin(2*Math.PI*y),m=wt.lerp(m,this.z0+2.94*Math.sin(Math.PI*y),.51*(1-v*v))}if(this.dock>0){const y=S(0,1,j(this.dock+l*c)),v=this.side<0?4*y*(1-y):0,b=1-n;f=wt.lerp(f,5.52+.56*Math.cos(d*.91),y),m=wt.lerp(m,1.83+2.88*Math.sin(d*.91)*b,y)-7.94*v,p-=2.97*v}const g=e.sample(m,f);u.set(g.x,p-3.9*(1-this.amount),g.z)};h(0,this.p),h(-.036,Wo),h(.036,Uo),this.dir.subVectors(Uo,Wo).multiplyScalar(1/.072),this.dir.z-=this.airborne?1.68:3.58*n,this.actor.swim(t,this.p,this.dir,(1.29+.158*Math.max(0,this.p.y/10))*S(0,.52,this.amount),.11*Math.sin(this.age*2.4),this.amount)}dispose(){this.studio.dispose(),Wt(this.actor.root),this.actor.root.removeFromParent()}}class uu{constructor(t,e){x(this,"oil",{value:new Nt});x(this,"timer",{value:-1});x(this,"weight",{value:1});x(this,"paper",{value:new ot(-1,0)});x(this,"variants",new Map);x(this,"ink");x(this,"classic",!0);this.palette=e;const s=e.materials;for(const i of[s.paint,s.cabin,s.glass,s.ink]){const o=i===s.paint,n=new st({name:o?"Sea/Coach":i.name+"/Coach",vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,uniforms:{...e.u,uOil:this.oil,uPaintOrigin:{value:qi},uPaintAge:this.timer,uCoatWeight:this.weight,uKoiPaint:this.paper},defines:o?{...i.defines,PLAYER_COAT:1,PAPER_CAR:1}:{...i.defines,PAPER_CAR:1},side:i.side,transparent:i.transparent,depthWrite:i.depthWrite});this.variants.set(i,n)}this.ink=this.variants.get(s.ink),t.traverse(i=>{i instanceof Q&&(i.material=this.variants.get(i.material)??i.material)})}update(t,e,s=-1,i=!1){this.ink.visible=this.palette.materials.ink.visible;const o=!!e?.inPainting;if(this.classic=!o&&(t.selected==="classic"||!!e),this.classic?this.oil.value.copy(this.palette.u.uOil.value):this.oil.value.set(0,0,0,0),this.timer.value=o?e.age:!e&&t.selected==="starry"?Ye:-1,s>=ye){const n=i&&t.selected!=="ink"?1-S(Wi-5,Wi,s):1;this.paper.value.set(s-ye,n)}else this.paper.value.set(88,t.selected==="ink"&&!e?1:0);this.weight.value=o&&t.unlocked&&t.selected!=="starry"?1-S(Ye-3,Ye,e.age):1}dispose(){for(const t of this.variants.values())t.dispose();this.variants.clear()}}function eo(a=5,t=4){const e=new va,s=[],i=[];for(let o=0;o<=a;o++)for(let n=0;n<=t;n++){const r=o/a*2-1,l=n/t*2-1,h=Math.max(0,(1-r*r)*(1-l*l));if(s.push(r,l,Math.sqrt(h)),o===a||n===t)continue;const c=o*(t+1)+n,u=c+t+1;i.push(c,u,u+1,u+1,c+1,c)}return e.setAttribute("position",new Vt(s,3)),e.setIndex(i),e}function Xt(a,t,e,s=4){a.setAttribute(t,new We(new Float32Array(e),s))}const Yo=`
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
}`,xr=`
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
  vCanvas=vec2(.5+p.x/${ks},.5-p.y/${Ss});
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,yr=`
${ae}
${Ji}
${Bl}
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
}`;function du(a){const t=new W;t.name="尚未画完的星月夜";const e={value:0},s={...a.u,uLift:e,uStarTime:{value:17.6},uChart:{value:new ot(1.49,1.49*Ss/ks)}},i=new st({uniforms:s,vertexShader:xr,fragmentShader:yr,name:"Sea/Underpainting"}),o=new vs(ks,Ss,.037);t.add(new Q(o,i));const n=eo(4,3),r=[],l=[],h=tt(1512217);function c(f,m,p,g,y){const v=(f-.5)*ks,b=(.5-m)*Ss;Math.abs(v)+Math.hypot(p,g)>ks/2||Math.abs(b)+Math.hypot(p,g)>Ss/2||Math.hypot(v-Un.x,b-Un.y)<.048||(r.push(p,g,v,b),l.push(y,.002+.0031*h(),h(),0))}for(let f=0;f<2450;f++){const m=h(),p=h(),g=.012+.039*h();let y=.14*Math.sin(m*22+p*7)+.077*Math.sin(p*58);p<.391&&Math.hypot((m-.378)*1.56,p-.243)<.242&&(y=Math.atan2(.243-p,(m-.378)*1.56)+1.33),c(m,p,Math.cos(y)*g,Math.sin(y)*g,.118+.182*h())}Fe.forEach(({x:f,y:m,z:p},g)=>{for(let y=0;y<(g?35:201);y++){const v=q*h(),b=p*(.49+h()*1.34),w=b*(.12+.27*h());c(f+Math.cos(v)*b/1.49,m-Math.sin(v)*b/.953,-w*Math.sin(v),w*Math.cos(v),.31)}}),Xt(n,"aAxis",r),Xt(n,"aTip",l),n.instanceCount=r.length/4;const u=new st({uniforms:s,vertexShader:`attribute vec4 aAxis,aTip;
`+xr,fragmentShader:yr,name:"Sea/EaselRelief",defines:{DAB:1},side:jt}),d=new Q(n,u);return d.frustumCulled=!1,t.add(d),{group:t,release:e,dispose(){u.dispose(),i.dispose()}}}const we=10705968,xe=13534531,Ra=15052391,li=6766897,Ii=15711318,fh=3163221,Ps=16313540,Jn=2255494,Qs=[1256293,2444451,2654131,6930122,14925110,16769902,13054758,16774349],qs=-10,Qn=63.6,ph=.89;function fu(a){const t=new F,e=new F,s=tt(8391),i=Qn-qs,o=(qs+Qn)/2,n=[];for(let u=0;u<=12;u++){const d=qs+.48+(i-.96)*u/12;n.push(d);for(const f of[-2.216,-5.014,-7.16])t.rod([f,-9,d],[f,.39,d],.172,li,9),t.rod([f,.063,d],[f,.223,d],.19,fh,9,_.Metal),t.rod([f,-.27,d],[f,.41,d+.68],.106,we,7);t.box([-4.734,.415,d],[5.91,.217,.34],we)}for(const u of[-1.875,-3.78,-5.82,-7.446])t.box([u,.598,o],[.24,.194,i],li);const r=208,l=i/r,h=[11830877,12554338,13739382,12224859,13014887,13146479];for(let u=0;u<r;u++){const d=qs+l*(u+.5);if(e.box([-4.641,.788,d],[5.912,.204,l-.007],h[Math.floor(s()*h.length)],0,N,_.Platform),!(d>10)){for(const f of[-2.48,-5.784,-7.361])e.rod([f,.886,d],[f,.894,d],.018,7036237,7);for(let f=0;f<4;f++){const m=-2.93-s()*3.959;e.box([m,.891,d+s()*.25-.129],[.12+s()*.721,.002,.006+s()*.007],9856067)}}}e.box([-1.814,.899,o],[.246,.029,i],Ps),e.box([-2.219,.897,o],[.094,.022,i],16759101);for(let u=0;u<=23;u++){const d=qs+u*i/23;if(!(d>-7.5&&d<1)&&(t.box([-7.46,1.41,d],[.127,1.221,.127],10446916,.012),t.box([-7.46,2.003,d],[.154,.091,.154],Ps,.013),!(u!==0&&d>1&&d<4)&&!(u===23||d<-7.5&&d+i/23>-7.5)))for(const f of[1.32,1.85])t.tube([[-7.46,f,d],[-7.42,f-.17,d+i/46],[-7.46,f,d+i/23]],.022,15060116,10,6)}const c=new W;return c.add(t.build(a,{name:"无名站 · 随潮木栈桥",outline:!1}),e.build(a,{name:"无名站 · 蜂蜜色旧木板",outline:!1})),{group:c,supports:n}}function pu(a){const t=new F,e=tt(9489),s=ks/2,i=Ss/2;for(const l of[-1,1])t.box([l*.389,1.124,-.101],[.089,2.27,.105],xe,.013,[0,0,l*.226],_.Timber),t.box([l*.635,.054,-.102],[.117,.095,.147],li,.013),t.rod([l*.49,.697,-.074],[l*.49,.697,.046],.036,Ii,13,_.Metal);t.box([0,1.265,-.118],[.116,2.518,.119],we,.014,N,_.Timber),t.rod([0,.035,-.986],[0,2.078,-.157],.061,we,6),t.box([0,.604,-.125],[1.094,.088,.101],Ra,.009),t.plate([0,2.274,-.056],[.38,.121,.186],.023,xe),t.rod([0,2.283,.03],[0,2.283,.109],.043,Ii,12,_.Chrome),t.box([0,.795,.018],[2.29,.083,.368],xe,.018,N,_.Timber),t.box([0,.844,.187],[2.309,.107,.047],we,.009);for(let l=0;l<28;l++){const h=(e()-.5)*2.138,c=Qs[Math.floor(e()*Qs.length)];t.oval([h,.841,.082+.06*e()],[.009+.045*e(),.009,.011+.009*e()],c,7),l%4===0&&t.oval([h,.861,.211],[.013,.041,.003],c,7)}for(const l of[0,1]){const h=l?.4:-.87,c=.881+.009*l,u=.121+.023*l;t.rod([h,c,u],[h+.41,c,u],.011,l?Jn:we,9,_.Paint,.006),t.rod([h-.065,c,u],[h,c,u],.014,Ii,9,_.Metal),t.rod([h-.147,c,u],[h-.065,c,u],.004,Qs[4+l],9,_.Paint,.014)}const o=new F;o.box([0,0,-.048],[2*s+.028,2*i+.028,.058],li,.015);for(const l of[-1,1])o.box([l*(s+.009),0,-.009],[.021,2*i+.02,.058],Ps,.006),o.box([0,l*(i+.009),-.009],[2*s,.017,.058],Ps),o.box([l*(s-.044),0,-.088],[.059,2*i,.044],xe);const n=new W;n.name="画家的来信 · 旅行画架",n.add(t.build(a,{name:"山毛榉画架",outline:!1}));const r=du(a);return r.group.add(o.build(a,{name:"绷框与亚麻包边",outline:!1})),r.group.rotation.x=za.x,r.group.position.y=Ce.y-ph,n.add(r.group),{group:n,picture:r}}function mu(a){const t=new F;for(const o of[-1,1])t.box([o*.241,.379,0],[.058,.087,.568],li,.009,[0,0,o*.028],_.Timber),t.box([o*.241,.428,0],[.094,.119,.663],xe,.01),t.rod([o*.241,.026,-.247],[o*.241,1.068,-.349],.044,we,7),t.rod([o*.252,.026,.263],[o*.238,.489,.228],.039,we,7),t.rod([o*.241,.21,-.26],[o*.241,.21,.26],.026,xe,8);for(let o=0;o<6;o++)t.box([0,.49,-.224+.092*o],[.637,.049,.084],Ra,.01),o<4&&t.rod([-.15+.1*o,.527,-.294],[-.15+.1*o,.929,-.332],.018,xe,8);t.box([0,.961,-.339],[.651,.158,.059],xe,.023,[-.12,0,0]),t.rod([-.22,.198,.26],[.22,.198,.26],.027,xe,8);const e=t.build(a,{name:"海风中的空木椅",outline:!1}),s=new F;s.lathe(N,[[0,.022],[.254,.014],[.336,.001],[.36,.013],[.357,.033],[.221,.052],[.191,.063],[.18,.176],[.163,.211],[.152,.225],[.131,.232],[.066,.215],[0,.209]],16040555,N,_.Paint,42);for(let o=0;o<12;o++)s.ring([0,.028+o*.0038,0],.353-o*.014,.0037,14326079,[Math.PI/2,0,0],_.Paint,38);s.rod([0,.065,0],[0,.123,0],.197,10563878,38,_.Paint,.192);for(const o of[-1,1])s.oval([.096*o,.094,.174],[.083,.036,.022],11614249,9,[0,o*.346,o*.34]);s.box([0,.097,.202],[.038,.06,.04],13977138,.01);const i=s.build(a,{name:"草帽与朱红绸带",outline:!1});return i.position.set(.028,.532,.061),i.rotation.y=.397,e.add(i),e}function vu(a){const t=new F;for(const e of[-1,1]){for(const s of[-1,1])t.rod([e*.448,.024,s*.265],[e*.421,.781,-s*.218],.03,we,8);t.box([0,.772,e*.256],[1.008,.143,.037],we,.009),t.box([e*.496,.772,0],[.032,.143,.525],we,.008),t.box([e*.327,.782,.274],[.039,.079,.019],Ii,.003,N,_.Metal)}t.box([0,.74,0],[1.013,.065,.53],xe,.008),t.box([0,.991,-.333],[1.01,.492,.048],li,.014,[-.316,0,0]),t.box([0,1,-.309],[.922,.398,.021],Ra,.005,[-.316,0,0]);for(let e=0;e<5;e++){const s=-.421+.081*e;t.rod([s,.818,-.147],[s,.818,.086],.038,Ps,12,_.Paint,.024),t.rod([s,.818,-.082],[s,.818,.011],.0385,Qs[e],12,_.Paint,.034),t.rod([s,.818,.086],[s,.818,.126],.021,fh,12)}t.lathe([.312,.781,-.115],[[0,0],[.079,.009],[.085,.218],[.086,.237],[.077,.242],[.071,.236],[.069,.021],[0,.018]],Ps),t.ring([.312,1.004,-.115],.084,.01,Jn,[Math.PI*.5,0,0]);for(let e=0;e<7;e++){const s=q*e/7,i=[.31+.142*Math.cos(s),1.167+.142*Math.abs(Math.sin(e*1.94)),-.127+.082*Math.sin(s)];t.rod([.312,.884,-.115],i,.009,e%2?Jn:xe,7,_.Paint,.013),t.rod(i,[i[0],i[1]+.061,i[2]],.016,Ii,7,_.Metal),t.rod([i[0],i[1]+.061,i[2]],[i[0],i[1]+.127,i[2]],.014,Qs[e],8,_.Paint,.004)}t.oval([.129,.837,.127],[.325,.024,.192],15387032,22);for(let e=0;e<8;e++){const s=q*(e+.5)/8;t.oval([.129+.237*Math.cos(s),.861,.127+.121*Math.sin(s)],[.043,.019,.032],Qs[e],10)}return t.plate([-.073,1.051,-.296],[.429,.233,.017],.012,Ps,[-.316,0,.065]),t.extrude([[-.275,.115],[.129,.139],[-.072,.015]],.006,[0,1,-.279],14928269,0,[-.316,0,0]),t.rod([-.072,1.031,-.274],[-.072,1.031,-.259],.037,12203559,14),t.build(a,{name:"打开的颜料箱与一封信",outline:!1})}function gu(a){const{group:t,supports:e}=fu(a);let s;t.name="无名站 · 画家的来信";const{group:i,picture:o}=pu(a),n=mu(a);n.position.set(-1.497,0,.068),n.rotation.y=.438;const r=vu(a);return r.position.set(1.647,0,.07),r.rotation.y=-.465,i.add(n,r),i.position.set(Ce.x,ph,Ce.z),i.rotation.y=za.y,t.add(i),{group:t,update(l,h){s??(s=l.shoreZ);const c=S(0,Math.min(21,Math.max(6,-s-4)),l.shoreZ-s),u=S(72,105,l.shoreZ);if(t.position.set(0,-5.7*(1-c+u),l.shoreZ),t.visible=u<1,o.release.value=S(0,.7,l.flight),!!t.visible)for(const d of e){const f=d+l.shoreZ;if(Math.abs(f)<39)for(const m of[-2.216,-7.16])h.ring(m,f,.219,.65)}},dispose(){o.dispose()}}}function xu(){const i=new dt(new Float32Array(3807),3);i.setUsage(mt);const o=[],n=[];for(let v=0;v<3;v++)for(let b=0;b<=46;b++)for(let w=0;w<=8;w++){if(n.push(b/46,w/8,v),b===46||w===8)continue;const M=(47*v+b)*9+w;o.push(M,M+1,M+9,M+9,M+1,M+9+1)}const r=new Dt;r.setIndex(o),r.setAttribute("position",i),r.setAttribute("strand",new Vt(n,3));const l={value:0},h=new st({name:"Sea/GoldFilament",transparent:!0,depthWrite:!1,uniforms:{uPower:l},vertexShader:`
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
      }`}),c=new Q(r,h);c.name="画笔 · 三缕流金",c.renderOrder=6,c.visible=c.frustumCulled=!1;const u=new C,d=new C,f=new C,m=new C,p=new C,g=new C(0,1,0),y=Array.from({length:9},(v,b)=>[Math.cos(q*b/8),Math.sin(q*b/8)]);return{mesh:c,update(v,b){const w=1-S(Rt-.28,Rt+.83,v);if(l.value=S(0,.92,v)*w,c.visible=l.value>1e-4,!c.visible)return;const M=Math.min(Rt,v),k=Math.min(M,1.16)*w;for(let z=0;z<=46;z++){const A=z/46,P=M-k*A;Ks(P,u),Ks(P-.009,d),f.subVectors(u,d),f.lengthSq()<1e-12&&(Ks(P+.009,d),f.subVectors(d,u)),f.normalize(),z||m.crossVectors(g,f).normalize(),p.crossVectors(f,m).normalize(),m.crossVectors(p,f).normalize(),u.addScaledVector(b,S(Rt-1.11,Rt,P));const T=l.value*(1-A**1.47);for(let R=0;R<3;R++){const L=3.1*R+5.36*P,D=(R?.017:.062)*T*(1+.135*Math.sin(16*P+R)),B=R?T*(.084+.187*A):0,U=B*Math.cos(L),V=B*Math.sin(L);let Y=(R*47+z)*9;for(const[et,E]of y){const O=U+et*D,H=V+E*D;i.setXYZ(Y++,u.x+O*m.x+H*p.x,u.y+O*m.y+H*p.y,u.z+O*m.z+H*p.z)}}}i.needsUpdate=!0},dispose(){h.dispose()}}}const yu=`
varying vec3 vNormal,vDir;
varying float vPhase;
void main(){
  vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  vNormal=normal;
  vDir=cameraPosition-p;
  vPhase=instanceMatrix[3].x*9.;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,wu=`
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
}`;function fi(a){const t=new st({name:"Sea/LampRings",uniforms:{uTime:{value:0}},vertexShader:yu,fragmentShader:wu,transparent:!0,depthWrite:!1,blending:gs}),e=new lt(new ci(1,22,15),t,a);e.name="金色灯晕",e.instanceMatrix.setUsage(mt),e.frustumCulled=!1,e.renderOrder=9;const s=new J;return{mesh:e,begin(i){e.count=0,t.uniforms.uTime.value=i},add(i,o,n,r){r<.004||e.setMatrixAt(e.count++,s.makeScale(r,r,r).setPosition(i,o,n))},end(){e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0},dispose(){t.dispose()}}}const wr=new C(-3.9,12.26,2.37),bu=`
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
}`;function Mu(a,t){const e=new W,s=tt(t^62575001),i=[15.6,29.5,41.6,73.3,79.92].map((g,y)=>({at:g+s()*.75,x:[.213,.816,.656,.287,.483][y],endX:[.779,.622,.87,.716,.858][y],dist:19+s()*16,duration:1.72+s()*.92})).reverse(),o=fi(18),n=new C,r=new C,l=new C,h=new C,c=eo(8,3),u=[],d=[];for(let g=-5;g<=5;g++)for(let y=0;y<58;y++){const v=Math.abs(g)>2;if(v&&s()<.39)continue;const b=(y+s()*.76)/58;u.push(b,.0045+s()*(v?.019:.032),g*.188,(.041+.091*s())*(v?.65:1.15)),v&&s()<.48?d.push(.32+.28*s(),.67+.26*s(),.92,s()):d.push(1,.682+.312*s(),.087+.38*s()+(g===0?.32:0),s())}Xt(c,"aStroke",u),Xt(c,"aColor",d),c.instanceCount=u.length/4;const f=new st({name:"Sea/Meteor",vertexShader:bu,fragmentShader:Yo,side:jt,uniforms:{uStart:{value:n},uEnd:{value:r},uPhase:{value:0},uArch:{value:wr}}}),m=new Q(c,f);m.name="流星 · 鎏金轨迹",m.frustumCulled=!1;const p=new Q(new Me(1),new oe({color:16773549}));return p.name="流星 · 星核",e.add(m,p,o.mesh),{root:e,update({age:g,travel:y,ocean:v}){o.begin(g),p.visible=m.visible=!1;const b=ft(y+se+ie,Z);for(let M=-3;M<4;M++){const k=b+M*Z;for(const z of[-1,1]){const A=a.uOil.value.z*(1.48+.088*Math.sin(g+4.71*M));o.add(z*(At-1.017),3.642,k,A)}}const w=i.find(M=>g>=M.at&&g<=M.at+M.duration+4.786);if(w){const{x:M,endX:k,dist:z,at:A,duration:P}=w,T=(g-A)/P,R=g-(A+P);if(h.copy(Nl(a.uChart.value)),jn(a.uChart.value,M,.094,n),n.multiplyScalar(109).add(h),jn(a.uChart.value,k,.5,r),r.multiplyScalar((h.x+z)/-r.x).add(h),r.y=.033,f.uniforms.uPhase.value=T,m.visible=T<1.47,T<=1){l.lerpVectors(n,r,T);const L=T*(1-T)*4;l.addScaledVector(wr,L),p.position.copy(l),p.visible=!0,p.scale.setScalar(.519*S(0,.106,T)),o.add(l.x,l.y,l.z,p.scale.x*5.74)}else{const L=r.z+R*K,I=1-S(1.4,4.78,R);a.uFall.value.set(r.x,L,R,I),v.ring(r.x,L,.33+R*2.7,I),v.light(r.x,L,2.47,I),o.add(r.x,.23,L,2.1*(1-S(.02,1.121,R)))}}o.end()},dispose(){o.dispose(),f.dispose(),p.material.dispose()}}}function La(){const a=[],t=[],e=[];for(const i of[.62,-.62])a.push(i,0,0),t.push(1,1,.775);for(let i=0;i<8;i++){const o=q*i/8,n=i%2?.46:1;a.push(0,Math.cos(o)*n,Math.sin(o)*n),t.push(1,.66+.24*(i%2),.045+.126*(i%2));const r=i+2,l=2+(i+1)%8;e.push(0,r,l,1,l,r)}const s=new Dt;return s.setAttribute("position",new Vt(a,3)),s.setAttribute("color",new Vt(t,3)),s.setIndex(e),new Q(s,new oe({vertexColors:!0}))}class ku{constructor(t){x(this,"halo",fi(1));x(this,"time",-1);x(this,"group",new W);x(this,"bead",La());x(this,"sparks",new lt(new Me(1),new oe({color:16772486}),9));x(this,"transform",new J);this.group.name="随车星",this.group.visible=!1,this.sparks.frustumCulled=!1,this.group.add(this.halo.mesh,this.bead,this.sparks),t.add(this.group)}update(t,e,s){if(e>82?this.time=e-82:s?this.time=8:this.time>=8&&e<0?this.time+=t:this.time=-1,this.group.visible=this.time>=0&&this.time<13.56,!this.group.visible)return;const i=this.time,o=j(i/4),n=S(9.47,13.56,i),r=S(0,.49,i)*(1-n);this.group.position.set(2.67+.31*Math.sin(i*1.6),3.46+.296*Math.cos(i*1.845)+n*4.2+(1-o)*5.5,-1.613-7.4*(1-o)+Math.sin(i*.963)-n*2.3);const l=r*(.338+.04*Math.cos(3.38*i));this.bead.scale.set(.82*l,1.37*l,.86*l),this.bead.rotation.set(.19*Math.sin(1.66*i),.21*Math.cos(i*1.41),-.08);for(let h=0;h<this.sparks.count;h++){const c=ft(i*.87+h*.309,1),u=r*(.023+.03*(h%2))*Math.sin(Math.PI*c),d=h*5.31+2.16*c;this.transform.makeScale(u,u*1.36,u).setPosition(.46*c*Math.sin(d),.46*c*Math.cos(d)-c*(.28+1.21*n),.19+1.21*c),this.sparks.setMatrixAt(h,this.transform)}this.sparks.instanceMatrix.needsUpdate=!0,this.halo.begin(i),this.halo.add(0,0,0,3.04*l),this.halo.end()}dispose(){this.halo.dispose(),this.halo.mesh.dispose(),this.halo.mesh.geometry.dispose(),this.sparks.dispose(),this.sparks.geometry.dispose(),this.sparks.material.dispose(),this.bead.geometry.dispose(),this.bead.material.dispose(),this.group.removeFromParent()}}function Su(){const a=new W,t=La();a.name="星星 · 归来的信使";const e=fi(3),s=xu(),i=new Q(new Me(1,1),new oe({color:16776152})),o=tt(71356),n=Array.from({length:226},()=>({phase:q*o(),drift:.4+o(),size:.35+.65*o()})),r=new lt(new Me(1),new oe({transparent:!0,depthWrite:!1}),n.length),l=new ne;r.frustumCulled=!1,r.renderOrder=7,r.instanceMatrix.setUsage(mt);for(let M=0;M<n.length;M++){const k=n[M];r.setColorAt(M,l.setRGB(1,.53+.45*k.size,.056+.72*k.size*k.size))}a.add(t,i,e.mesh,r,s.mesh);const h=new C,c=new C,u=new C,d=new C,f=new C,m=new C,p=new C(0,1,0),g=new qt,y=new J,v=new ne,b=new qt().setFromAxisAngle(p,-Math.PI*.5),w=Array.from({length:19},(M,k)=>({r:(k+1)/19*q,t:o(),h:o()}));return{root:a,update(M,k,z,A){const P=M.flight,T=M.dwell,R=P>=0?1:S(5.23,8.82,T);if(a.visible=R>0&&P<Rt+1.68,!a.visible)return;const L=P<0?T-10:P,I=S(Rt-1.11,Rt,P);m.copy(qi).applyMatrix4(k.matrix).sub(qi),s.update(P,m),h.copy(M.star).addScaledVector(m,I);const D=S(Rt-.56,Rt+.058,P),U=(.92+.08*Math.sin(L*4.14))*R*(1-D)*(.042+.278*S(0,1.49,P));if(t.position.copy(h),t.scale.set(U*.87,U*1.34,U),i.position.copy(h),i.scale.setScalar(U*.39),e.begin(L),e.add(h.x,h.y,h.z,U*3.45),e.add(h.x,h.y,h.z,U*1.21),I>0){const E=S(14.45,15,P)*(1-S(15,15.92,P));e.add(h.x,h.y,h.z,E*.956)}e.end(),z.light(h.x,h.z,Math.max(1,h.y),U*3);const V=[66,112,161,207][A];let Y=0;for(let E=0;E<V;E++){const O=n[E],H=(E+.5)/V,G=H*(E%3?1.02:1.53),it=P-G;if(it<0||it>Rt)continue;Ks(it,d),Ks(it-.052,c),u.subVectors(d,c);const ht=O.phase+it*2.63,gt=H*(E%3?.071:.426)*O.drift;d.x+=Math.cos(ht)*gt,d.y+=Math.sin(ht)*gt-.245*G*G,d.z+=Math.cos(ht*.7)*gt+.104*G;const $=(1-S(.44,1,H))*(1-S(14.92,16.54,P)),nt=(.014+.027*O.size)*$*S(0,.81,it);if(nt<.001)continue;const at=Math.min(.22,.337*u.length())*$;g.setFromUnitVectors(p,u.normalize()),f.set(nt*.72,nt+(E%3?at:nt),nt*.72),r.setMatrixAt(Y++,y.compose(d,g,f))}if(P>14.72)for(const E of w){const O=j((P-14.75-.104*E.t)/1.28),H=.086*E.h*Math.sin(O*Math.PI);H<.001||(d.copy(h),d.x+=Math.sin(O*Math.PI)*E.t*.621,d.y+=O*Math.sin(E.r)*1.29,d.z+=O*Math.cos(E.r)*1.68,r.setMatrixAt(Y++,y.makeScale(.56*H,H,.56*H).setPosition(d)))}r.count=Y,r.instanceMatrix.needsUpdate=!0;const et=S(0,1.12,P);t.material.color.copy(v.setRGB(1,.858+.142*et,.535+.465*et))},orient(M,k){if(!a.visible)return;const z=k.flight<0?k.dwell-10:k.flight;t.quaternion.copy(M.quaternion).multiply(b),t.rotateX(.22*Math.sin(2.16*z)),t.rotateY(.27*Math.cos(1.93*z))},dispose(){t.material.dispose(),i.material.dispose(),e.dispose(),r.material.dispose(),s.dispose()}}}function zu(a,t,e){const s=new W,i=gu(t),o=Su();return s.name="画家的来信",s.add(i.group,o.root),ee(s),a.add(s),{trip:e,update(n,r,l){i.update(e,r),o.update(e,n,r,l)},orient(n){o.orient(n,e)},dispose(){i.dispose(),o.dispose(),Wt(s)}}}class Ia{constructor(t,e){x(this,"root",new W);x(this,"motion",new W);x(this,"cycles",[]);x(this,"releases",[]);this.palette=t,this.root.name=e,this.root.add(this.motion)}add(t,e=!1,s=this.motion){const i=t.build(this.palette,{streamed:!0,outline:e,name:this.root.name});return s.add(i),i}animate(t){this.cycles.push(t)}step(t){for(const e of this.cycles)e(t)}release(t){this.releases.push(t)}dispose(){for(const t of this.releases)t()}}function Ea(a){const t=ut("gullWing",a,{outline:!1,shadow:!1}),e=t.clone();e.scale.x=-1;const s=new W;return s.add(ut("gull",a,{outline:!1}),t,e),{root:s,flap(i,o){const n=8.7*i,r=.15+(.74*Math.sin(n)+.094*Math.sin(2*n))*o;t.rotation.z=r,e.rotation.z=-r,t.rotation.x=e.rotation.x=.118*o*Math.cos(n),t.rotation.y=1.36*(1-o),e.rotation.y=-t.rotation.y,t.scale.x=.74+.26*o,e.scale.x=-t.scale.x,t.rotation.z-=.36*(1-o),e.rotation.z=-t.rotation.z}}}function mh(a,t,e,s,i,o=!1){a.rod([t-.08,e-i*3,s+.04],[t,e,s],i*.059,5343043,6),a.oval([t-.05,e-1.31*i,s+.35*i],[.17*i,.22*i,.68*i],7183936,7,[-.5,0,0]);for(let n=0;n<11;n++){const r=n*q/11;a.oval([t,e+Math.cos(r)*.67*i,s+Math.sin(r)*.67*i],[.087*i,.46*i,.173*i],o?16775921:n%2?16758563:16768045,6,[r,0,0],_.Pearl)}a.oval([t+.034*i,e,s],[.24*i,.49*i,.49*i],o?16763198:7880227,9)}function Da(a,t,e=2.8){for(let s=0;s<13;s++){const i=s*2.4,o=e*Math.sqrt(s/13),n=1-.57*o/e;a.oval([Math.sin(i)*o*.65,-.21,Math.cos(i)*o],[e*(.36+t()*.21),n*(.72+t()*.72),e*.39],[5859193,6845319,4674406,9343640][s%4],6,[.27*t(),i,.24*t()],_.SeaStone)}}function vh(a,t=15876400){a.lathe(N,[[0,-.77],[.39,-.57],[.514,-.08],[.52,.137],[.38,.24],[.26,.33],[.25,.49],[0,.49]],t,N,_.Enamel),a.ring([0,.088,0],.498,.055,3162189,Qt),a.lathe(N,[[.32,.31],[.26,.43],[.132,1.07],[.132,1.14],[0,1.14]],16773590);for(const e of[.51,.91,1.178])a.ring([0,e,0],.302-.145*e,.042,t,Qt);a.rod([0,1.13,0],[0,1.35,0],.122,6173736,10);for(const e of[-1,1])a.tube([[e*.38,.21,0],[e*.274,.9,0],[e*.16,1.38,0],[0,1.41,0]],.022,t,8,6)}function Au(a,t){const[e,s,i]=t;a.box([e,s,i],[.21,.52,.39],2510164,.033),a.box([e+.112,s+.129,i],[.025,.116,.249],10143406);for(let o=0;o<4;o++)for(let n=-1;n<2;n++)a.box([e+.116,s+.016-o*.062,i+n*.063],[.017,.045,.046],10793131);a.tube([[e,s-.236,i-.24],[e+.12,s-.5,i-.19],[e+.16,s-.47,i-.03],[e+.16,s-.24,i-.04]],.014,1581867,14,5),a.rod([e+.079,s-.17,i-.238],[e+.07,s+.23,i-.233],.051,1713464,7);for(const o of[-1,1])a.oval([e+.083,s+o*.204,i-.231],[.092,.073,.069],1384500,8)}function Pu(a,t){const e=Math.min(2.18,.18*t);return S(0,e,a)*(1-S(t-e,t,a))}function Tu(a,t,e,s,i,o){a.extrude([[-2,.33],[-1.33,-.32],[1.21,-.32],[2.1,.38],[.1,.16]],1,[t,e,s],o,.036,vt),a.rod([t,e+.17,s],[t,e+4.65*i,s],.051,7817787),a.extrude([[.09,.73],[1.82*i,.76],[.09,i*4.61]],.059,[t,e,s],16776691,.011,vt),a.extrude([[-.094,.74],[-1.59*i,.89],[-.1,i*3.99]],.057,[t,e,s],16772554,.012,vt)}const Ts=1852263,Hi=7441826,_u=10312004,ta=15068905,Cu=12218434,Ru=16762449,Ft=.89,Pi=2.126,ea=5.35,br={active:{start:-6.5*Pi,end:33.5*Pi},old:{start:ea-5.5*Pi,end:ea+26.5*Pi}};function Mo(a){return a?br.active:br.old}function Lu(a){const t=new F;for(const e of[.68,1.017])t.rod([-6.596,Ft+e,8.504],[-6.596,Ft+e,11.154],.043,Ts,7);return t.build(a,{streamed:!0,outline:!1})}function gh(a,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const s=e.getContext("2d"),i=new ic(e);i.anisotropy=8;function o(n){s.fillStyle="#fffef4",s.fillRect(0,0,e.width,e.height),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#142f4d";const r=t?185:161;s.font="bold "+r+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=n.name.length<4?221:t?199:181;Array.from(n.name).forEach((h,c)=>s.fillText(h,512+l*(c-(n.name.length-1)*.5),107)),i.name=n.name,i.needsUpdate=!0}return o(a),{map:i,print:o}}function Iu(a,t){const{map:e}=gh(a),s=new Q(new ma(3.69,.838),t.sign(e));return s.name=a.name,s.rotation.y=Math.PI/2,s}const xh=-7.838,yh=-3.64,wh=3.122;function bh(a,t,e){const s=Iu(t,e);s.position.set(yh+.118,wh+.118,xh),a.getObjectByName("站名牌框").add(s);const o=new F,n=new W;n.name="近景站名牌";const r=3.171;for(const h of[-1,1])o.rod([0,Ft,h*.924],[0,r+.336,h*.924],.047,Ts,9),o.rod([0,Ft,h*.924],[0,Ft+.207,h*.924],.087,Hi),o.tube([[0,r+.256,h*.924],[0,r+.492,h*.924],[.199,r+.515,h*.924]],.018,Hi,8),o.box([.191,r+.486,h*.924],[.212,.054,.318],16770465,.014,N,_.Lamp);o.plate([0,r,0],[2.163,.741,.136],.055,Ts,vt),o.plate([.074,r,0],[2.079,.655,.032],.031,ta,vt),o.box([.099,r-.24,0],[.022,.108,2.047],Ts),o.box([.112,r-.24,-.618],[.012,.112,.817],t.accent);const l=s.clone();l.position.set(.106,r+.06,0),l.scale.setScalar(.542),n.add(o.build(e,{outline:!1}),l),n.rotation.y=Math.PI,n.position.set(-3.266,0,-9.483),n.visible=!1,a.add(n)}function Mr(a){const t=a.getObjectByName("站名牌框"),e=a.getObjectByName("近景站名牌");return s=>{t&&e&&(t.visible=!s,e.visible=s)}}function Eu(a,t,e){const s=yh,i=wh,o=t?Ts:_u;for(const n of[-1,1]){const r=e+n*1.684;a.rod([s,Ft,r],[s,3.715,r],.073,o,10),a.rod([s,Ft,r],[s,Ft+.24,r],.127,Hi),a.tube([[s,3.562,r],[s,3.955,r],[s+.156,3.978,r],[s+.316,3.904,r]],.029,o,12),t&&a.box([s+.308,3.863,r],[.197,.08,.41],16770465,.026,N,_.Lamp)}if(a.plate([s,i,e],[3.975,1.293,.142],.077,o,vt),a.plate([s+.081,i,e],[3.842,1.171,.058],.063,t?ta:12890770,vt),t)a.box([s+.119,i-.386,e],[.031,.188,3.81],Ts),a.box([s+.138,i-.386,e-1.28],[.025,.19,1.236],t.accent),a.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[s+.162,i-.39,e-1.467],ta,0,vt);else{for(let n=0;n<9;n++){const r=.087+n*13%7*.058;a.box([s+.112,i+.576-r/2,e-1.78+n*.404],[.021,r,.051],9659986)}a.rod([s+.125,i-.437,e-.71],[s+.125,i-.123,e+.487],.014,8414034,5)}}function qo(a){return Ee.filter(t=>t.seed<a.seed).length%6}function Na(a,t,e,s=!0){const i=tt(e),o=new W,n=new F,r=new F,l=[],h=t?qo(t):Math.floor(i()*5),c=(t?"station":"old")+h,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];o.name=t?t.name+"站":"旧站";const d=t?0:ea,f=new bt().add(c,[-4.32,Ft,d],[1,1,1],0,u);De(o,c,new J().makeTranslation(-4.32,Ft,d)),t&&(De(o,"stationExtension",new J().makeTranslation(-4.32,Ft,0)),Be(o,-6.65,7.54,-6.17,8.12,5.79));for(let m=-4;m<=(t?33:26);m+=4)l.push([-2.182,0,m*Pi+d]);if(t&&f.add("stationExtension",[-4.32,Ft,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,Ft,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,Ft,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),o.add(f.build(a,{name:c,outline:!1})),Eu(n,t,xh+d),o.add(n.build(a,{streamed:!0,name:"站名牌框"})),t&&s&&"sign"in a&&bh(o,t,a),t){r.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,Hi,8),r.oval([-6.371,5.685,7.832],[.102,.102,.102],Ru,8);const m=Kl(a,t.accent,1.894,!0);m.position.set(-6.371,5.564,7.832),o.add(m);const p=[],g=di(c);for(let y=0;y<15;y++){const v=(y/14-.5)*(g.length-.125);p.push([-2.589,Ft+g.eave-.179,v,Ft]),y%3===0&&p.push([-6.89,Ft+g.eave-.179-(h===4?.403:0),v,0])}for(const[y,v]of[[32.1,8.1],[57.37,5.34]])for(let b=0;b<=6;b++)p.push([-6.56,Ft+2.8,y+v*(b/6-.5),Ft]);o.userData.eaves=p;for(let y=0;y<32;y++)r.box([-6.809-y*.37,.793,9.946],[.354,.138,1.96],Cu);for(const y of[-1,1]){r.rod([-6.88,1.627,9.946+y*.96],[-18.42,1.627,9.946+y*.96],.049,Ts);for(let v=0;v<8;v++)r.rod([-6.902-v*1.599,-.62,9.946+y*.96],[-6.902-v*1.599,1.681,9.946+y*.96],.062,Hi)}o.add(r.build(a,{streamed:!0,outline:!1,name:"进城栈桥"}))}return{group:o,city:t,supports:l}}const Ct=16774107,de=15288122,Kt=4809601,fe=10578750,Vs=15117629,te=[-1,1];function Du(a,t,e,s,i,o){a.rod([t,.871,s],[t,e+.567,s],.037,fe);const n=Array.from({length:12},(r,l)=>{const h=l*q/12;return[t+o*Math.cos(h),e,s+o*Math.sin(h)]});for(let r=0;r<12;r++){const l=n[r],h=n[(r+1)%12],c=new pl(1,.59,12,1,!1,r*q/12,q/12);a.add(c,r%2?i:Ct,[t,e+.295,s],[o,1,o],N),a.rod(l,h,.034,r%2?i:Ct),a.rod([t,e+.56,s],l,.019,14269057,5)}}function Nu(a,t,e){for(const o of te)a.rod([-8.21,-1,o*2.72],[-8.21,3.89,o*2.72],.08,Kt),a.oval([-8.21,3.91,o*2.72],[.108,.09,.108],Vs,7);a.rod([-8.21,3.7,-2.72],[-8.21,3.7,2.72],.029,Kt);const s=new F;for(const o of te)for(let n=0;n<12;n++){const r=o*1.31+(n-5.5)*.191;s.box([.047*Math.sin(n*1.247),-.849,r],[.043,1.698,.207],n%3?16776954:15529471,0,N,_.Linen),(n===0||n===11)&&s.box([.032,-.026,r],[.051,.187,.062],de)}const i=s.build(e,{outline:!1});i.position.set(-8.21,3.7,0),t.add(i);for(const o of te)Du(a,-9.07,3.134,-9.5+o*1.72,o>0?3315136:de,1.66);a.box([-9.1,.659,-9.5],[3.243,.46,7.45],fe,.033),a.box([-8.2,1.371,-9.5],[1.314,.97,4.98],10180147),a.box([-8.2,1.847,-9.5],[1.49,.112,5.149],Ct,.025);for(let o=0;o<9;o++){const n=-9.5+.532*(o-4);if(o%3){a.oval([-8.18,2.153,n],[.276,.25,.251],3970649,10);for(let r=-1;r<=1;r++)a.ring([-8.18,2.153,n+.099*r],r?.232:.257,.021,2118969,N,_.Paint,10)}else{a.extrude([[-.278,.16],[0,-.183],[.278,.16]],.247,[-8.08,2.109,n],15025221,.032,vt);for(let r=-1;r<=1;r++)a.oval([-7.919,2.13,n+r*.082],[.012,.026,.012],5124141,5)}}}function Fu(a,t,e,s,i=!1){const[o,n,r]=t;for(let l=0;l<(i?4:3);l++){const h=l*q/(i?4:3),c=i?[16756044,15881319,5152718,5224094][l]:Ct;a.oval([o,n+.522*e*Math.cos(h),r+.522*e*Math.sin(h)],[.039*e,.533*e,(i?.184:.074)*e],c,7,[h,.28,0],_.Pearl)}a.oval(t,[.15*e,.13*e,.13*e],s,9)}function Ou(a,t,e){const s=new W,i=new F,o=[],n=tt(a.seed^439329),{accent:r,roof:l}=a;s.name=a.name+" · 站边风物";const h=(c,u=0,d=0,f=0)=>{const m=c.build(t,{outline:!1});return m.position.set(u,d,f),s.add(m),m};i.rod([-6.5,.84,8.51],[-6.5,2.76,8.51],.047,Kt),i.rod([-6.57,2.67,8.51],[-6.44,2.67,8.51],.361,r,15,_.Enamel),i.ring([-6.44,2.67,8.51],.304,.029,Ct,vt);for(let c=0;c<3;c++)i.box([-6.423,2.753-.082*c,8.51],[.02,.051,.438-.056*c],Ct);switch(a.name){case"苍海市":{i.lathe([-11.4,0,-6],[[1.86,-1],[1.84,.86],[1.56,1.06],[.84,1.24],[0,1.24]],Kt);for(let c=0;c<3;c++){const u=-6+(c-1)*.793,d=3.7+c*1.448;i.extrude([[-.493,0],[.04,d],[.558,1.14],[.46,0]],.181,[-11.35,1.244,u],c===1?r:Ct,.047,[0,1.7+c*.27,.019])}break}case"碧湾新都":case"晴岚镇":{const c=a.name==="晴岚镇",u=c?13:3;for(let d=0;d<u;d++){const f=c?-6.376:-41.66-d*4.2,m=c?2.34+n()*.32:12.1+n()*7,p=c?-12.98+d*.651:-42+d*8.9,g=c?.293:5.97;i.rod([f,c?.9:-2,p],[f,m,p],c?.021:.487,c?fe:Ct,9,_.Paint,c?.021:.229);const y=new F;Fu(y,N,g,r,c);const v=h(y,f+(c?.053:.54),m,p),b=n()*q;o.push(w=>{v.rotation.x=b+w*(c?2.63+.11*d:.527)+t.u.uFlow.value.x*(c?.13:.02)})}break}case"潮鸣中央港":{for(const c of te){for(const u of te)i.rod([-24+u*1.34,-2,-28.5+c*3.21],[-24+u*1.21,10,-28.5+c*2.09],.266,de,7);i.box([-24,10.19+c*.61,-27],[3.269,.316,21.661],c>0?de:Ct),i.rod([-24,10,-34],[-24,15.36,-29],.13,de),i.rod([-24,15.36,-29],[-24,10.62,-17.13],.048,Kt),i.rod([-24+c*.49,10.6,-23.61],[-24+c*.49,4.7,-23.61],.04,Kt)}for(let c=0;c<10;c++)i.rod([-22.45,9.68,-37+c*2],[-22.45,10.8,-35+c*2],.086,de,6);i.box([-24,4.63,-23.61],[2.17,1.97,3.7],l,.083),i.box([-22.82,9.02,-28.74],[1.93,1.82,2.23],Vs);break}case"星汐都会":{(e?.userData.roofLights??[]).sort((u,d)=>u[2]-d[2]).forEach(([u,d,f],m)=>{const p=new F;p.oval(N,[.219,.241,.219],16728373,9,N,_.Signal);const g=h(p,u,d+.42,f);i.rod([u,d-1.23,f],[u,d+.39,f],.084,Kt,7),o.push(y=>{const v=ft(y-m*.191,3.13);g.scale.setScalar(.17+(1-S(.071,.396,v))*1.71)})});break}case"琉璃海港城":case"拾贝里":case"风铃海岸":{const c=a.name==="拾贝里",u=a.name==="风铃海岸",d=.89+[2.969,2.974,3.441,2.969,3.342,2.979][qo(a)]-.096,f=-2.45;for(let m=0;m<15;m++){const p=-4.16+m*.593,g=.169+.197*n(),y=new F,v=[r,l,4567765,15293780,16304998][m%5];if(y.rod(N,[0,-g,0],.01,fe,5),c)for(let w=0;w<3;w++)for(let M=-2;M<=2;M++)y.oval([0,-g-w*.24,.04*M],[.043,.111,.049],w%2?Ct:15643793,7,[-M*.26,0,0],_.Pearl);else u?(y.lathe([0,-g,0],[[.126,-.149],[.15,-.081],[.138,.021],[.092,.079],[0,.106]],v,N,_.Pearl,11),y.ring([0,-g-.147,0],.129,.014,Ct,Qt,_.Pearl,12),y.oval([.109,-g+.016,.04],[.031,.057,.029],15073279,6,N,_.Signal),y.rod([0,-g,0],[0,-g-.298,0],.012,Vs,6),y.box([0,-g-.446,0],[.019,.323,.108],m%2?Ct:v),y.box([.011,-g-.428,0],[.01,.174,.02],m%2?v:Ct)):(y.lathe([0,-g,0],[[0,-.48],[.168,-.16],[0,.079]],v,N,_.Neon,5),y.rod([.094,-g-.27,0],[0,-g+.06,0],.022,Ct));const b=h(y,f,d,p);o.push(w=>{const M=.163*Math.sin(w*2.227+p*.83)+.09*Math.sin(w*3.36+m);b.rotation.set(.139*Math.cos(w*1.41+m*.31),.314*Math.cos(w*1.624+m),M+.024*t.u.uWind.value.x)})}break}case"汐见町":{for(let c=0;c<3;c++){const u=-9.47-c*.781,d=-6.18+c*2;i.rod([u,-1,d],[u,3.21,d],.105,fe,8),i.box([u+.091,1.317,d],[.091,3.629,.354],Ct);for(let f=0;f<19;f++)i.box([u+.149,.021+f*.153,d],[.043,.051,f%3?.174:.342],f%6?l:de);i.oval([u,3.21,d],[.164,.124,.17],Vs,8)}break}case"白鸥浦":{for(let c=0;c<11;c++){const u=Ea(t),d=c<6?-12.5+c*1.28:12.5+c*1.303;s.add(u.root),u.root.scale.setScalar(.563+n()*.104),o.push((f,m)=>{const p=S(-6,3,m+d),g=c%3===1?p*Math.max(0,m+d+4):0;u.root.position.set(-6.596-.317*g,2.036+.24*g,d-.186*g),u.root.rotation.y=1.67+.594*Math.cos(f*.817+c),u.flap(f+c,g>0?p:0)})}break}case"琥珀岬":for(const c of te)for(let u=0;u<3;u++){const f=c*(5.91+2.17*u);i.box([-6.251,1.127,f],[.496,.491,1.918],10572083,.061);for(let m=0;m<5;m++)mh(i,-6.251,1.934+n()*.36,f+(m-2)*.374,.171+.081*n())}break;case"浅夏湾":Nu(i,s,t);break;case"蓝鲸坡":{i.lathe([-5.34,.89,-11.71],[[.744,0],[.77,.14],[.476,.227],[.383,.597],[.627,.694],[0,.745]],l),i.oval([-5.34,2.133,-11.71],[.634,.586,1.397],4356524,17,[-.27,0,0],_.Enamel),i.oval([-5.34,1.81,-11.71-.151],[.518,.34,1.087],Ct,12,[-.23,0,0]),i.tube([[-5.34,2.264,-11.71+.81],[-5.34,2.61,-11.71+1.36],[-5.34,3.054,-11.71+1.611]],.188,4619960,13,8);for(const d of te)i.oval([-5.34+.426*d,3.03,-11.71+1.628],[.634,.119,.369],4356524,10,[0,d*.37,d*.183]),i.oval([-5.34+.615*d,2.02,-11.71+.09],[.381,.106,.207],3367566,10,[0,-d*.81,d*.06]),i.oval([-5.34+.492*d,2.109,-11.71-.69],[.069,.071,.062],2372168,8),i.tube([[-5.34,2.62,-11.71-.169],[-5.34,3.234,-11.71-.19],[-5.34,3.36,-11.71-.17+.314*d]],.048,8640759,11,6,_.Pearl);break}case"珊瑚原":{for(let c=0;c<3;c++){const u=-11.51+c*3.875;i.rod([-8.73,-1,u],[-8.73,.43,u],.727,6847373,7,_.SeaStone);for(let d=-3;d<=3;d++){const f=1.59+n()*1.84,m=[-8.73+n()*.314,f,u+.35*d],p=[de,r,15830376][c];i.tube([[-8.73,.34,u],[-8.7,.86,u+d*.221],m],.093,p,11,6);for(const g of te)i.tube([[-8.66,.83,u+d*.195],[-8.443,f*.617,u+.329*d+g*.279],[-8.416,f*.783,u+.321*d+g*.292]],.051,p,7,5)}}break}case"云塔镇":{for(let c=0;c<3;c++){const u=-6.64+c*3.81,d=7.24+n()*4.63,f=new F;f.rod(N,[0,d,u*.023],.016,fe,5),f.box([0,d-.19,u*.023],[.441,.361,.458],fe,.04);for(const p of te)f.rod([0,d,.219*p],[0,d+.76,.613*p],.017,fe,5);for(let p=0;p<10;p++){const g=p*q/10;f.oval([.721*Math.sin(g),d+1.769,.721*Math.cos(g)],[.403,1.443,.537],p%2?Ct:[l,r,de][c],8,[0,g,0])}const m=h(f,-13.51,.94,u);i.rod([-13.51,-2,u],[-13.51,.94,u],.133,fe),o.push(p=>m.rotation.set(.14*Math.sin(p*.527+c),0,.116*Math.cos(p*.62+c)+t.u.uWind.value.x*.007))}break}case"听涛驿":{for(const c of[-11.916,11.693]){i.rod([-6.241,.89,c],[-6.241,4.208,c],.06,Kt,9);for(const u of te)i.lathe([-6.241,3.806,c+u*.351],[[0,-.31],[.139,-.21],[.09,.07],[.147,.222],[.348,.486],[.397,.53],[.386,.559],[.292,.47],[.04,.09]],Vs,[u*1.75,0,0],_.Metal,13),i.ring([-6.241,3.701,c+u*.882],.385,.029,Ct)}break}case"蟹壳浜":{for(let c=0;c<5;c++){const d=c>2?1.814:1.184,f=-11.367+(c>2?c-3.5:c-1)*1.158;for(const m of[-1,0,1])i.ring([-5.813,d+m*.286,f],.529,.036,fe,Qt);for(let m=0;m<12;m++){const p=m*q/12,g=-5.813+.515*Math.cos(p),y=f+.515*Math.sin(p);i.rod([g,d-.284,y],[g,d+.285,y],.017,l,5)}i.oval([-5.813,d-.168,f],[.146,.106,.267],13586736,8);for(const m of te){i.oval([-5.813+.229,d-.119,f+m*.204],[.101,.105,.069],de,7);for(let p=0;p<3;p++)i.rod([-5.813-.054*p,d-.16,f],[-5.813+.121-.124*p,d-.256,f+m*.367],.017,de,5)}}break}case"鱼灯村":{for(const c of[-7.11,-10.683,-14.54]){for(const u of[-15,0,15])i.rod([c,-1,u],[c,4.34,u],.067,fe,8);i.tube([[-15,4.3],[-7.5,3.412],[0,4.3],[7.5,3.412],[15,4.3]].map(([u,d])=>[c,d,u]),.023,Kt,43,6);for(let u=0;u<16;u++){const d=(u-7.5)*1.875,f=4.29-.912*Math.sin(Math.abs(d)*Math.PI/15);i.rod([c,f+.073,d],[c,f-.781,d],.087,fe,6),i.oval([c,f-.388,d],[.233,.341,.237],u%3?16757324:16741947,9,N,_.Lamp)}}o.push((c,u,d,f)=>{for(let m=-2;m<=2;m++)f.light(-7.11,u+m*3.75,2.831,.62)});break}case"盐风澳":{for(let c=0;c<4;c++){const u=-13.62+c*3.64;i.box([-11.661,.421,u],[5.42,.686,3.369],11371106),i.box([-11.661,.801,u],[5.181,.094,3.112],10146769,0,N,_.Pearl);for(let d=0;d<3;d++)i.rod([-12.98+d*1.51,.756,u],[-12.98+d*1.51,1.613+n(),u],.891,16775399,8,_.Pearl,.117)}break}case"礁石津":{i.box([-5.45,1.17,-11.163],[1.38,.57,2.91],7504012,.12),i.ring([-5.45,3.551,-11.156],.26,.092,Kt,vt),i.rod([-5.45,1.591,-11.156],[-5.45,3.358,-11.156],.126,Kt),i.rod([-5.45,2.887,-11.981],[-5.45,2.887,-10.335],.096,Kt),i.tube([[-5.45,2.478,-12.338],[-5.45,1.863,-11.921],[-5.45,1.631,-11.156],[-5.45,1.863,-10.384],[-5.45,2.478,-9.974]],.101,Kt);for(const u of te)i.extrude([[0,.357],[-.261,-.176],[.244,-.19]],.134,[-5.45,2.348,-11.16+u*1.164],Kt,.025,vt);break}case"萤火坞":{for(let c=0;c<22;c++){const u=(c-11)*1.466,d=-7.36-n()*3;i.oval([d,.053,u],[.773,.048,.71],4490073,8),i.oval([d,.15,u],[.261,.105,.264],c%2?Ct:15904443,8)}o.push((c,u,d)=>{for(let f=0;f<14;f++)d.push([f%2?-7.39:-3.98,.216+1.14*(f%3),u+(f-7)*2.116])});break}case"归帆屿":{const c=new F;for(let d=0;d<17;d++)Tu(c,-47-n()*27,0,(d-8)*5.36,1.05+n()*.823,d%2?l:r);const u=h(c);o.push(d=>u.position.set(0,.159*Math.cos(d*.835),4.231*Math.sin(d*.142)));break}case"浪花渡":{for(let c=0;c<6;c++){const u=-11.38+(c-2.5)*.494,d=[-.269,.317,-.266];i.oval([-5.839,1.996,u],[.093,1.139,.294],[3974333,15960140,Ct][c%3],12,d,_.Enamel),i.oval([-5.752,1.996,u],[.021,1.074,.052],c%3===2?de:Ct,9,d)}break}case"芦苇滩":{for(const c of te)for(let u=0;u<89;u++){const d=(c===1?X+7.79:-8.74)+n()*1.698,f=(n()-.5)*45,m=.64+n()*1.37,p=[d+.14,m,f+.146];i.rod([d,-.25,f],p,.022,10065238,5,_.Grass),i.rod(p,[d+.185,m+.367,f+.21],.045,14925689,5,_.Grass,.019),i.oval([d,m*.48,f],[.082,m*.51,.034],7837272,6,[.281,0,.197],_.Grass)}break}case"浮标岬":{for(let c=0;c<12;c++){const u=new F;vh(u,[14371627,Vs,4230046][c%3]);const d=h(u,-11.256+1.51*Math.sin(c),0,(c-6)*2.641);o.push(f=>{d.position.y=.137*Math.sin(f*2.16+c),d.rotation.z=.179*Math.cos(f*1.93+c*.69)})}break}}return s.add(i.build(t,{outline:!1,name:a.name+"的风物"})),{root:s,update(c,u,d,f){for(const m of o)m(c,u,d,f)}}}function Bu(a,t=!1){const e=tt(a^4530604);if(!(e()>.38&&!t))return{fur:Math.floor(e()*6),hat:t||e()<.027,nap:e()<.39,phase:q*e(),shelter:-1,run:0,chaseAt:-1}}function Wu(a,t){const e=new W,s=new W;e.name=t.hat?"小站长":"候车的猫",e.add(s);const i=[14259522,5002854,15656923,3486784,12102305,15656921][t.fur],o=[10442541,3160395,13202488,2566453,6906976,3618628][t.fur],n=16773852,r=2301738,l=new F;l.oval([-.053,0,0],[.283,.163,.153],i,14),l.oval([.123,.041,0],[.16,.159,.136],n,10),l.oval([-.237,.008,0],[.129,.145,.148],o,9);for(let b=-1;b<=1;b++)l.oval([-.084+b*.073,.113,0],[.028,.052,.134],o,7,[0,0,.11*b]);l.ring([.181,.113,0],.131,.021,13055526,vt),l.oval([.262,.011,0],[.038,.036,.036],16759358,8,N,_.Metal);const h=l.build(a,{outline:!1});s.add(h);const c=new F;c.oval(N,[.154,.157,.181],i,14),c.oval([.086,-.033,0],[.087,.091,.114],n,11);for(const b of[-1,1]){c.extrude([[-.079,-.013],[-.049,.152],[.073,.011]],.07,[0,.098,b*.108],i,.017,[b*.38,0,0]),c.extrude([[-.052,-.015],[0,.089],[.043,0]],.014,[.042,.133,b*.125],13863806,.004,[b*.28,1.57,0]),c.oval([.116,.04,.081*b],[.044,.073,.069],b<0&&t.fur===2?5654077:o,9);for(let w=-1;w<=1;w++)c.rod([.151,-.052,b*.058],[.173,-.061+.028*w,b*.212],.004,n,4)}c.oval([.174,-.031,0],[.017,.014,.024],10444121,7),t.hat&&(c.lathe([0,.153,0],[[0,0],[.174,0],[.176,.042],[.197,.082],[.17,.119],[0,.127]],1387342),c.oval([.13,.155,0],[.151,.016,.166],1450036,10),c.oval([.197,.227,0],[.011,.032,.028],16760119,9,N,_.Metal));const u=c.build(a,{outline:!1}),d=new F;for(const b of[-1,1])d.oval([.151,0,b*.086],[.018,.032,.021],r,9),d.oval([.166,.009,b*.083],[.007,.008,.006],16776922,6,N,_.Signal);const f=d.build(a,{outline:!1});f.position.y=.033,u.add(f),e.add(u);const m=Array.from({length:4},()=>{const b=new F;b.oval([0,-.083,0],[.056,.134,.056],i,8),b.oval([.021,-.202,0],[.071,.049,.053],n,8);const w=b.build(a,{outline:!1});return e.add(w),w}),p=new F;p.tube([[0,0,0],[-.17,.019,.057],[-.301,.176,.091],[-.396,.331,.024],[-.367,.39,-.018]],.045,i,14,7),p.oval([-.366,.394,-.018],[.054,.066,.052],o,8);const g=p.build(a,{outline:!1});e.add(g);let y=-1;function v(b,w,M){const k=y<0?0:Math.min(.08,b-y);y=b;const z=+(a.u.uRain.value>.081);t.shelter<0&&(t.shelter=z),t.chaseAt<0&&(M||w>6.3)&&(t.chaseAt=b),t.chaseAt<0&&(t.shelter+=(z-t.shelter)*(1-Math.exp(-k*1.18)));const A=t.shelter,P=t.chaseAt<0?0:b-t.chaseAt,T=S(.12,.72,P)*(1-S(2.014,2.56,P));t.run=S(0,1.19,P);const R=b+t.phase,L=S(-17,-4,w)*(1-S(8,19,w)),I=S(.073,.697,P),D=Number(t.nap)*(1-A),B=D*(1-S(-13,-2,w)),U=ho(t.nap?-5.358:-3.221,-4.699,A),V=ho(t.nap?1.409:-7.583,3.383,A),Y=T*.058*Math.abs(Math.sin(P*12)),et=ho(U,-2.855,S(0,1.076,P));e.position.set(et,.895+D*(.493*(1-I)+.197*Math.sin(I*Math.PI))+Y,V-4.668*S(.284,2.61,P)),e.rotation.y=ho(.035*Math.sin(R*.78),1.58,S(.147,.811,P))-B*1.09;const E=(1-L)*(1-B)*(1-t.run)*S(.28,.74,Math.sin(.879*R)),O=.009*Math.sin(R*3.19);s.position.y=.245+O-.086*B,s.rotation.z=.123*(1-T)-.086*B,u.position.set(.189-.084*B,.478-.253*B-.139*E+O+.024*T,.113*B),u.rotation.set(.079*Math.sin(R*1.613),.13*Math.sin(R*.861)+L*.469-.96*B,.286*L-.652*E-.21*B),f.scale.y=.046+.954*(1-B)*S(.015,.128,Math.abs(R%3.96-.21)),m.forEach((H,G)=>{const it=G<2,ht=G%2?1:-1,gt=Math.sin(P*12+(G===1||G===2?Math.PI:0));H.position.set((it?.16:-.171)*(1-.56*B),.247-.079*B+Math.max(0,gt)*.078*T,ht*.079),H.scale.y=1-.669*B,H.rotation.z=gt*.794*T+(G===0?E*(1.624+.31*Math.cos(R*7.78)):0)}),g.position.set(-.271,.27-.131*B,0),g.rotation.set(.226*Math.cos(2*R),.613*Math.sin(R*1.7)-1.97*B,.67*B+.439*T-.233)}return{group:e,update:v}}const ho=wt.lerp;function Uu(a){const t=new F,e=3291461,s=9459257;t.lathe(N,[[0,.128],[.294,.141],[.182,.958],[.233,1.31],[.098,1.427],[0,1.441]],e),t.oval([0,1.51,0],[.146,.214,.147],13872522,10),t.oval([-.062,1.581,0],[.163,.186,.167],2893353,11);for(const o of[-1,1])t.oval([.049,.074,o*.109],[.161,.081,.082],3747378,8),t.rod([0,1.299,o*.189],[.197,.92,o*.213],.096,e,8),t.rod([.197,.92,o*.213],[.29,1.15,o*.079],.082,e,8),t.oval([.285,1.149,o*.079],[.064,.071,.055],13211513,7);t.rod([.319,.901,.036],[.319,2.263,.036],.024,4602935,7);for(let o=0;o<12;o++){const n=q*o/12;t.add(new pl(.767,.397,3,1,!0,n,q/12),o%2?13179687:14624563,[.319,1.977,.036]),t.rod([.319,2.17,.036],[.319+.767*Math.sin(n),1.78,.036+.767*Math.cos(n)],.011,6368296,5)}t.box([.059,.279,-.631],[.34,.529,.766],s,.047,N,_.Timber),t.tube([[.038,.46,-.747],[.038,.627,-.707],[.038,.627,-.548],[.038,.46,-.524]],.027,4600621,9,5);for(const o of[-.884,-.392])t.box([.056,.28,o],[.357,.536,.066],5323062,.012);const i=t.build(a,{name:"永远等车的人"});return i.position.set(-3.093,.897,2.492),i.rotation.y=.31,i}const kr=new WeakMap;function zt(a,t,e){let s=kr.get(t);s||kr.set(t,s=new Map);let i=s.get(a);return i||(i=ut(a,t,e),a==="straps"&&i.geometry.translate(0,-3.031,0),s.set(a,i)),i.clone()}const sa=4.35,qu=4.085;function Vu(a){const t=new W;t.name="单臂受电弓";const e=1.267,s=zt("panLower",a,{outline:!1}),i=zt("panUpper",a,{outline:!1}),o=zt("panShoe",a,{outline:!1});t.add(s,i,o);const n=new C;function r(l,h,c=0,u=0){n.set(0,qu,sa),h&&n.applyMatrix4(h);const d=n.z-l,f=wt.lerp(Xe(d)+c,n.y+.309,u),m=(f-.155-n.y)/2,p=Math.sqrt(Math.max(0,e*e-m*m)),g=Math.atan2(p,m);s.position.copy(n),s.rotation.x=g,i.position.set(n.x,n.y+m,n.z+p),i.rotation.x=-g,o.position.set(n.x,f,n.z),o.rotation.x=-(1-u)*Math.atan2(Xe(d+.111)-Xe(d-.111),.222)}return r(0),{root:t,update:r,shoe:o}}function ju(a,t){const{map:e,print:s}=gh(t,!0),i=new Q(new ma(2.175,.659),a.sign(e,!0));i.position.set(0,3.546,-.178),i.rotation.y=Math.PI;let o=t;return i.name="下一站 · "+t.name,{root:i,show(n){n!==o&&(o=n,s(n),i.name="下一站 · "+n.name)}}}function $s(a,t,e,s){const i=ft(a-t-e*K,me)/K;return Math.exp(-3.94*i)*Math.sin(i*s)*(1-S(1.02,1.65,i))}const Sr=new C(0,.836,Lt/2);function Hu(a,t,e,s,i){const o=.045+.012*e,n=10.31-e*.319,r=$s(t,1.869,o,n)+.79*$s(t,3.769,o,n),l=$s(t,12.644,o,n)+.79*$s(t,14.544,o,n),h=.0147*(r+l)+.0033*Math.sin(t*.435+e*.34),c=.00254*(r-l),u=.00352*(r-.76*l)+.00142*Math.sin(t*.31+.41*e);a.rotation.set(c*s-i*.0038,0,u*s),a.position.copy(Sr).applyQuaternion(a.quaternion).negate().add(Sr),a.position.y+=h*s,a.updateMatrix()}function Mh(a,t,e="main"){const s=e==="express",i=e==="main",o=new W,n=new W,r=new W;o.name=s?"蓝梭号 · 四辆编组":i?"海上电车 · 702":"返程电车 · 702",r.name="车身悬挂";const l={outline:!1,shadow:!1},h={...l,surface:"cabin"},c={...l,surface:"glass"},u=zt("straps",a,h);u.name="客室吊环",u.position.y=3.031,r.add(zt("cabin",a,h),u),s?r.add(zt("fastShell",a),zt("fastPanes",a,c)):r.add(zt("shell",a),zt("trim",a,l),zt("panes",a,c),zt("hvac",a),zt("wiring",a,l));const d=["Fore","Aft"];for(const E of d){const O=new W;O.name="滑门 · "+E,O.add(zt((s?"fastDoor":"door")+E,a,{outline:!1}),zt((s?"fastPane":"pane")+E,a,c)),r.add(O)}n.add(r,zt("gear",a,{outline:!1}));const f=zt("axle",a,{outline:!1}),m=[1.869,3.769,12.644,14.544];for(let E=0;E<m.length;E++){const O=f.clone();O.name="轮对"+E,O.position.set(0,.329,m[E]),n.add(O)}const p=zt("bridge",a,{outline:!1});p.name="伸缩渡板",r.add(p);const g=n.clone(),y=[n,n.clone(),n.clone(),g],v=y.map(E=>E.getObjectByName("车身悬挂")),b=v.map(E=>({leaves:d.map(O=>E.getObjectByName("滑门 · "+O)),bridge:E.getObjectByName("伸缩渡板")})),w=y.map(E=>E.getObjectByName("客室吊环")),M=y.flatMap(E=>E.children.filter(O=>O.name.startsWith("轮对"))),k=zt("gangway",a,{outline:!1}),z=[],A=y.map((E,O)=>{const H=Vu(a);if(E.position.z=O*Mt,E===g&&(E.position.z+=Lt,E.scale.z=-1),E.updateMatrix(),E.add(H.root),O){const G=k.clone();z.push(G),G.position.z=O*Mt,o.add(G)}return o.add(E),H}),P=s?void 0:ju(a,t);if(s)for(const E of[v[0],v[3]])E.add(zt("fastNose",a));else if(P){const E=new W;E.add(zt("controls",a,h),zt("cab",a),zt("windshield",a,c),zt("noseTrim",a,{outline:!1}),P.root),r.add(E);const O=E.clone();O.scale.x=-1,v[3].add(O)}const T=zt("wiper",a,l),R=(s?[]:[-1,1]).map(E=>{const O=T.clone();return O.position.set(E*.91,2.016,-.204),O.rotation.order="YXZ",O.rotation.x=.085,O.rotation.y=-.069*E,r.add(O),O}),L=i?zt("farCoach",a,{outline:!1,shadow:!1}):void 0,I=L?y.slice(1).map((E,O)=>{const H=(O+1)*Mt,G=L.clone();G.visible=!1,G.position.z=H,o.add(G);const it=new cs(new C(-1.81,-5.91,H-Ml-.22),new C(1.81,5.91,H+Lt+.4));return it.translate(new C(0,0,-H)),{car:E,proxy:G,bounds:it}}):[];let D=0;const B=new Zi,U=new J,V=new cs,Y=new C,et=new C(0,0,1);return{root:o,shells:v,cars:y,shoes:A.map(E=>E.shoe),setDetail:Oe(o),setView(E,O){B.setFromProjectionMatrix(U.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));for(const{car:H,proxy:G,bounds:it}of I){Y.copy(et).applyQuaternion(H.quaternion),G.position.copy(H.position).addScaledVector(Y,H===g?-Lt:0),G.quaternion.copy(H.quaternion),G.updateMatrix();const ht=!B.intersectsBox(V.copy(it).applyMatrix4(G.matrix));G.visible=O&&ht,H.visible=!ht||!O&&H!==g}},update(E,O,H=0,G=1,it=0,ht=0,gt=0,$,nt=0){P?.show(O);const at=-.134*S(0,.19,ht),kt=.746*S(.14,1,ht);for(const{leaves:xt,bridge:re}of b)xt[0].position.set(at,0,-kt),xt[1].position.set(at,0,kt),re.visible=gt>.002,re.position.set(.53*(1-gt),-.12*(1-gt),0);const Bt=a.u.uRain.value;(Bt>.065||D>0)&&(D+=H*(.56+.84*Bt),D>=1&&(D=Bt>.065?D%1:0));const Je=.5+.5*S(.15,.6,Bt);i&&a.u.uWipe.value.set(D,Je,.56+.84*Bt);const Se=Math.min(1,D/Je),Qe=.427-.389*(1-Math.cos(2*Math.PI*Se));s||(R[0].rotation.z=-Qe,R[1].rotation.z=Qe);const io=-(E/.368)%(Math.PI*2);for(const xt of M)xt.rotation.x=xt.parent===g?-io:io;for(let xt=0;xt<y.length;xt++){const re=$?.alignCar(y[xt],xt,nt,!i)??0;xt>0&&$?.alignLink(z[xt-1],xt,nt,!i);const qe=E-xt*Mt,ve=xt===3?-it:it;Hu(v[xt],qe,xt,G,ve);const Gh=$s(qe,1.869,.12,6.51)+$s(qe,12.644,.12,6.51);w[xt].rotation.z=G*(.049*Gh+.017*Math.sin(.486*qe+.47*xt)),w[xt].rotation.z+=re*(.69*G*G-1),w[xt].rotation.x=-.123*ve;const Xh=xt===3?Lt-qe:qe,Jo=xt*Mt+(xt===3?Lt-sa:sa),Ua=!i&&$?$.offsetZ(nt,-Jo,X)-nt+Jo:0;A[xt].update(Xh+(xt===3?-Ua:Ua),v[xt].matrix,2.79*re*re,i?$?.fold(Jo)??0:0)}}}}const ia=16774359,ko=5653560,$u=9593924,vn=Math.PI/2,Gu=[1,1,1],Xu={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function gn(a,t){for(let e=a.length-1;e>0;e--){const s=Math.floor(t()*(e+1)),i=a[e];a[e]=a[s],a[s]=i}return a}function Zu(a){const t=tt(a.seed^10518322),e=Ee.filter(o=>o.kind===a.kind).findIndex(o=>o.seed===a.seed),s=a.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:a.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],i=new Map;return s.map(o=>gn(o,t).map(n=>{const r=Xu[n];if(!i.has(n)){const l=gn(Array.from({length:r},(d,f)=>f),tt(7357+r*197)),h=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[n]%r,c=l.slice(h).concat(l.slice(0,h)),u=n==="house"||n==="hut"||n==="tower"?5:1;i.set(n,[...c.slice(0,u),...gn(c.slice(u),t)])}return{kind:n,index:i.get(n).shift()}}))}function Yu(a,t,e,s,i,o,n,r,l,h,c,u,d){var R;const f=i.seed*337+c*23+u,m=tt(f),p=o+n,g=di(p),y=o==="hut",v=.935+.075*m(),b=.929+.119*m(),w=.912+.074*m(),M=[m()<.8?i.wall:y?14588257:ia,m()<.84?i.roof:i.accent,i.accent,y?i.wall:10777167,i.wall,i.kind==="metro"?i.roof:3307156,i.roof];e.add(p,[r,l,h],[v,b,w],vn,M),De(a,p,new J().makeRotationY(vn).scale(new C(v,b,w)).setPosition(r,l,h),!0);const k=r+g.depth*w/2,z=l+g.eave*b,A=g.width*v,P=(L,I,D=1,B=vn)=>s.add("prop"+L,I,Gu,B,M,D);if(o==="tower"&&i.name==="星汐都会"&&((R=a.userData).roofLights??(R.roofLights=[])).push([r,l+g.ridge*b,h]),o==="landmark"||o==="tower")return;if(c<2)for(const L of[-1,1]){const I=h+L*(A*.5+.212);d.push([k+.216,z-.101,I,l],[k-.82,z-.101,I,l])}if(o==="wharf"){P(8,[k+.595,l,h+1.713]),P(11,[k+.109,l+1.78,h-2.263]),c||P(9,[r+3.64,l,h-1.51]);return}if(o==="flat"){n!==1&&P(2,[r+.731,z+.101,h-1.184],0),n===0||n===2||n===4?P(6,[r-.18,l,h+A*.5+.486],1,0):P(10,[k+.525,l,h+1.713]);for(let L=0;L<2;L++)P(0,[r-.317,l+1.134+2.633*L*b,h-A*.5],2,Math.PI);return}if(o==="shop"){P(5,[k+.648,l,h-2.097]),m()<.58&&P(7,[r+.285,l,h+A*.5+.361],1,0),P(0,[r-.329,l+.491,h-A*.5],2,Math.PI);return}if(m()>.276){const L=l+g.ridge*b;P(3,[r+g.ridgeZ*w,L+.08,h-g.ridgeX*v])}const T=g.entrance;if(y?P(8,[k+.637,l+([0,2,3,9].includes(n)?.238:0),h+T*1.434]):m()<.77&&(P(0,[r+.243,l+.442,h-A*.5],1,Math.PI),P(5,[k+.421,l,h+T*1.983])),!y&&(n===1||n===6||n===13)&&P(4,[r,l+2.272,h+A*.5],1,0),g.eave>4&&c<2&&(u+c+i.seed)%3===0){const L=z-.493,I=u1(t,f,Math.min(2.32,A*.54)),D=k+(g.balcony?.769:.831);I.position.set(D,L,h),a.add(I),P(1,[D-.715,L-.048,h],2)}else!y&&c===0&&m()<.78&&P(7,[k+.88,l,h+T*.753])}function Ku(a,t,e,s,i){const o=Math.floor(s/.489);for(let n=0;n<o;n++)a.box([-17.935+n*.49,.847,e],[.47,.182,1.684],i()>.5?12420953:10775369);for(let n=0;n<o;n+=5)for(const r of[-1,1]){const l=-17.946+n*.49,h=e+r*.845;t.rod([l,-1.58,h],[l,1.268,h],.102,ko,7),t.rod([l,1.131,h],[l,1.236,h],.116,ia,7),n+5<o&&t.tube([[l,1.131,h],[l+1.229,.989,h],[l+2.45,1.131,h]],.025,ia,7,5)}}function kh(a,t){const e=new W,s=new F,i=new F,o=tt(t.seed),n=[],r=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const h=new bt,c=new bt,u=new bt,d=Zu(t),f=d.length;for(let m=0;m<f;m++){const p=-20.766-m*8.418,g=l?1.04:r?1.188:1.16+m*1.908;if(Be(e,p-4.27,-21.63,p+4.27,21.63,g),l){for(const y of[-1,1]){s.box([p+y*3.292,g-.218,0],[.371,.319,41.998],$u);for(let v=-6;v<=6;v++)s.rod([p+y*3.292,-1.491,v*3.311],[p+y*3.292,g+.131,v*3.311],.134,ko,7)}if(s.box([p,g-.118,0],[7.422,.202,42.111],11305310),!m)for(const y of[-17.92,-8.96,0,17.92])Ku(s,i,y,4.935+o()*4.409,o)}else{s.box([p,g/2-.955,0],[8.526,g+1.909,43.113],r?7770271:8296046),s.box([p,g-.131,0],[8.521,.321,43.26],r?11847112:12172687);for(let y=-7;y<=7;y++){const v=y*2.89;i.box([p+4.283,g/2-.1,v],[.14,g+.461,2.813],r?8558244:7440519),m===0&&i.oval([p+4.405,-.316,v],[.685+o()*.8,.648+o()*.4,1.918],6454148,8,[0,o(),0])}}for(let y=0;y<6;y++){const v=(y-2.5)*6.881+(o()-.5)*.271,b=d[m][y],w=g+(l?-.017:.029);if(Yu(e,a,h,c,t,b.kind,b.index,p-.214+(o()-.5)*.215,w,v,m,y,n),!l&&(!r||m<2)&&(m!==0||y!==3)){const M=.71+o()*.53;u.add("tree"+Math.floor(o()*6),[p+3.54,w,v+3.063],[M,M,M],o()*q)}}}if(l)for(let m=0;m<6;m++){const p=-17+m*6.328;if(i.rod([-16.933,.625,p],[-16.933,4.594,p],.062,ko,6),m<5){i.tube([[-16.933,4.511,p],[-16.933,3.913,p+3.164],[-16.933,4.511,p+6.328]],.023,ko,9,5);for(let g=0;g<5;g++)i.oval([-16.933,4.314-.583*Math.sin((g+.5)*q/10),p+(g+.5)*1.2656],[.147,.207,.147],g%2?16739652:16768395,9,N,_.Lamp)}}return e.userData.eaves=n,e.add(h.build(a,{name:t.name+" · 建筑群",outline:!1})),c.empty||e.add(c.build(a,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(a,{name:"海岸林",outline:!1})),e.add(s.build(a,{streamed:!0,name:"街廓",outline:!1}),i.takeFacade(a),i.build(a,{streamed:!0,name:"岸线与附属物",outline:!1,shadow:!1})),e}const Ju={high:["high","medium","low"],medium:["medium","low"],low:["low"]},co=[[1.409,.762,1.007,1.771,1.106,1.641,.561,1.492],[1.022,1.542,1.371,.638,1.289,.851,1.829,1.695],[1.253,1.776,.823,.746,1.527,1.592,1.952,1.087],[1.531,.963,1.147,1.226,.642,1.816,.829,1.734]],Qu=[253,229,374,303,206,424,343,278],td=[1,.95,1.21,.96,.77,1.04,.9,.88];function yi(a,t){const e=a.filter(s=>!t.includes(s));for(let s=e.length-1;s>0;s--){const i=Math.floor(Math.random()*(s+1)),o=e[s];e[s]=e[i],e[i]=o}return e}function ed(a,t){const e=yi([1,2,3,4,5,6],a),s=yi([7,8,9,10,11,12],a),i=yi([13,14],a)[0],o=yi([15,16],a)[0],n=yi([17,18],a)[0],r=Math.random()<(t?.73:.43)?n:o;return[...t&&Math.random()<.58?[e[0],i,r,s[0]]:[s[0],e[0],r,i],e[1],r===n?o:n,s[1],e[2]]}function xn(a){a?.geometry.dispose(),a?.shadow?.dispose()}class sd{constructor(t,e){x(this,"group",new W);x(this,"opposite",new W);x(this,"slots",Array.from({length:ba},(t,e)=>({id:e+1,opacity:0,retryAt:0,lastSeen:0})));x(this,"order",[]);x(this,"arrangement",-1);x(this,"quality");x(this,"detail","medium");x(this,"ceiling");x(this,"farCeiling");x(this,"deckOrigin",new ot);x(this,"entering",!0);x(this,"pending",0);x(this,"time",0);x(this,"casting");this.palette=t,this.acquire=e,this.group.name="海上云层",this.opposite.rotation.y=2.86,this.opposite.visible=!1,this.group.add(this.opposite)}releaseCeiling(){this.ceiling&&(this.farCeiling&&this.ceiling.add(this.farCeiling),Wt(this.ceiling),this.ceiling=this.farCeiling=void 0)}configure(t){this.ceiling&&(this.quality.cloudSegments!==t.cloudSegments||this.quality.cloudCount!==t.cloudCount)&&this.releaseCeiling(),this.quality=t,this.detail=t.cloudSegments===6?"low":t.cloudSegments===12?"medium":"high"}refresh(){this.entering=!0}choose(t){this.order=ed(this.order,t),this.arrangement=(this.arrangement+1+Math.floor(Math.random()*(this.arrangement<0?co.length:co.length-1)))%co.length;const e=co[this.arrangement],s=this.palette.u.uFlow.value.clone(),i=t?16:13;for(let o=0;o<this.order.length;o++){const n=this.order[o],r=this.slots[n-1],l=Qu[o],h=n>=17?l*.203:n>=15?l*.154:i,c=td[o]*(o===0&&n<=6?1.22:1);r.pose={rank:o,angle:e[o],radius:l,base:h,scale:c,origin:s}}this.entering=!1}async request(t){const e={detail:this.detail,controller:new AbortController},{signal:s}=e.controller;t.job=e,this.pending++;try{for(const i of Ju[e.detail]){if(s.aborted)return;if(i===t.detail)break;let o;try{o=await this.acquire(t.id,i,s)}catch{continue}if(s.aborted){xn(o);return}if(t.mesh)t.mesh.geometry=o.geometry,t.twin&&(t.twin.geometry=o.geometry),xn(t.model);else{const n=new Q(o.geometry,this.palette.materials.cloud);n.name=o.name,n.userData.skySlot=t.id-1,n.visible=!1,n.renderOrder=-9,ee(n),this.group.add(n),t.mesh=n,t.twin=n.clone(),this.opposite.add(t.twin)}t.model=o,t.detail=i,t.retryAt=i===e.detail?0:this.time+45;return}s.aborted||(t.retryAt=this.time+25)}finally{this.pending--,t.job===e&&(t.job=void 0)}}remove(t){t.job?.controller.abort(),t.mesh?.removeFromParent(),t.twin?.removeFromParent(),xn(t.model),t.mesh=t.twin=t.model=t.detail=void 0,t.opacity=t.retryAt=0}place(t,e,s){const i=t.mesh,o=this.palette.u.uFlow.value,n=o.x-e.origin.x,r=o.y-e.origin.y,l=(.34*n+.94*r)*(t.id>=15?34e-5:26e-5),h=.14+ft(e.angle-l-.14,2.15),c=S(.14,.38,h)*(1-S(2.05,2.29,h)),u=t.opacity*s*c;if(this.palette.u.uCloudFade.value[t.id-1]=u,i.visible=t.twin.visible=u>.003,!i.visible)return;const d=e.radius+17*Math.tanh((-.94*n+.34*r)/470),f=1-S(0,.94,t.opacity*c);i.position.set(38-Math.sin(h)*d-6*f,e.base+f*4.37,-7+Math.cos(h)*d+f*11),i.rotation.y=-h,i.scale.setScalar(e.scale);const m=t.twin;m.position.copy(i.position),m.rotation.y=-h+.46,m.scale.setScalar(e.scale*.89)}turn(t){this.opposite.visible=t>.001,this.opposite.position.y=99*(1-t)}storm(t){const e=this.palette.u,s=e.uDeck.value;if(s<=.012){this.ceiling&&(this.ceiling.visible=!1),this.farCeiling&&(this.farCeiling.visible=!1);return}this.ceiling||(this.ceiling=c1(this.palette,this.quality),ee(this.ceiling),this.group.add(this.ceiling),this.farCeiling=this.ceiling.clone(),this.opposite.add(this.farCeiling),this.deckOrigin.copy(e.uFlow.value));const i=e.uFlow.value.x-this.deckOrigin.x,o=e.uFlow.value.y-this.deckOrigin.y,n=1-S(.015,.98,s),r=.15/Math.hypot(1,i/338,o/338);this.ceiling.visible=!0,this.ceiling.position.set(i*r-32*n,1.4*Math.sin(.043*t)+47*n,o*r-23*n),this.farCeiling.visible=!0,this.farCeiling.position.copy(this.ceiling.position),this.farCeiling.position.y+=4.6}update(t,e,s){this.time=t;const i=this.palette.u,o=s.kind==="clear"||s.kind==="cloudy";o?this.entering&&this.choose(s.kind==="clear"):this.entering=!0;const n=this.quality.cloudCount,r=!o||s.cloud<=0?0:Math.min(n,Math.max(s.cloud>=.14?2:1,1+Math.round((n-1)*s.cloud/.8)));for(let m=0;m<r&&this.pending<3;m++){const p=this.slots[this.order[m]-1];!p.job&&p.detail!==this.detail&&t>=p.retryAt&&this.request(p)}const l=1-S(.03,.87,i.uDeck.value),h=S(0,.055,s.cloud);let c;for(const m of this.slots){const p=m.pose;if(!p)continue;const g=p.rank<r&&this.order[p.rank]===m.id;if(g&&(m.lastSeen=t),m.job&&(!g||m.job.detail!==this.detail)&&m.job.controller.abort(),!!m.mesh){if(m.opacity=Ot(m.opacity,g?h:0,g?2.4:2,Math.max(0,e)),!g&&(l<.002||m.opacity<.003)){m.opacity=0,m.mesh.visible=m.twin.visible=!1,i.uCloudFade.value[m.id-1]=0,(t-m.lastSeen>24||this.order[p.rank]!==m.id)&&this.remove(m);continue}this.place(m,p,l),m.model?.shadow&&(!c||p.rank<c.pose.rank)&&(c=m)}}const u=i.uCloudShade,d=this.quality.cloudShadows?c:void 0;(!this.casting?.model?.shadow||e<0||u.value<.004)&&(this.casting=d,u.value=0);const f=d&&d===this.casting?d.opacity:0;u.value=e<0?f:Ot(u.value,f,f>0?5:12,e),i.uShade.value=this.casting?.model?.shadow??null,this.storm(t)}launchPoint(t){const e=.24+Math.random()*.24,s=[];for(const{mesh:n,id:r}of this.slots){if(!n?.visible||r>14||this.palette.u.uCloudFade.value[r-1]<.68)continue;n.updateWorldMatrix(!0,!1),n.geometry.boundingBox||n.geometry.computeBoundingBox();const l=n.geometry.boundingBox;for(const h of[0,-.14,.14]){const c=new C(.5+h,h===0?.46:.34,.5);c.multiply(l.getSize(new C)).add(l.min).applyMatrix4(n.matrixWorld);const u=39-c.x,d=(c.z+8)/u,f=(c.y-6)/u;u<134||d<.016||d>.85||f<.032||f>.232||s.push({mesh:n,point:c,score:Math.abs(d-e)+Math.abs(h)+1.7*Math.abs(f-.13)+u*.0012})}}if(!s.length)return!1;const i=new C(39,6,-8),o=new oe({side:jt});try{for(const{mesh:n,point:r}of s.sort((l,h)=>l.score-h.score)){const l=r.sub(i).normalize(),h=new oc(i,l),c=l.clone().transformDirection(new J().copy(n.matrixWorld).invert()),u=new Q(n.geometry,o);u.matrixWorld.copy(n.matrixWorld);const d=h.intersectObject(u,!1);let f=-1;for(const m of d)if(m.face){if(m.face.normal.dot(c)<0)f<0&&(f=m.distance);else if(f>=0){const p=m.distance-f;if(p>8)return h.ray.at(f+Math.min(24,p*.53),t),!0;f=-1}}}return!1}finally{o.dispose()}}dispose(){this.casting=void 0;for(const t of this.slots)this.remove(t);this.releaseCeiling(),this.palette.u.uShade.value=null,this.palette.u.uCloudShade.value=0}}const id=[[[0,-.06,-8.155],.684,.853,.16],[[0,-1.093,-4.23],.492,.844,.37],[[0,-1.244,-1.7],.566,1.257,.49],[[0,-.115,5.814],.548,.434,.22],[[-3.783,-1.284,-1.316],.297,.553,.82],[[3.783,-1.284,-1.316],.297,.553,.82],[[-3.174,.222,7.637],.492,.676,1],[[3.174,.222,7.637],.492,.676,1],[[0,1.269,-2.567],.358,.573,.53]];function Sh(a){const t=new W;t.name="蓝鲸 · 跃水";const{geometry:e,skin:s}=$n("whale"),i=s.bones.map(k=>new C(...k.at)),o=s.bones.map((k,z)=>{const A=new ga;return A.name=k.name,A.position.copy(i[z]),k.parent>=0&&A.position.sub(i[k.parent]),A});s.bones.forEach(({parent:k},z)=>(k<0?t:o[k]).add(o[z])),t.updateMatrixWorld(!0);const n=new xa(o),r=(k,z)=>{const A=new ya(e,k);return A.name=z,A.bind(n,new J),A.frustumCulled=!1,t.add(A),A},l=r(a.materials.paint,"蓝鲸 · 体表");l.layers.enable(ds);const h=r(a.materials.ink,"轮廓");h.renderOrder=1;const c=e.getAttribute("position"),u=new C,d=id.map(([k,z,A,P])=>{const T=new C(...k);let R=0,L=1/0;for(let I=0;I<c.count;I++){const D=u.fromBufferAttribute(c,I).distanceToSquared(T);D<L&&(R=I,L=D)}return{vertex:R,exit:z,entry:A,wet:P,previous:new C,lifted:-1,submerged:!1,emit:0}}),f=1+4*(o.length+1),m=new qt,p=new qt,g=new C(0,1,0),y=new C,{keys:v}=s;let b=-1;t.visible=!1;function w(k,z,A,P){const T=j(k)*(s.frames-1),R=Math.min(s.frames-2,Math.floor(T)),L=T-R,I=R*f;t.position.set(z,wt.lerp(v[I],v[I+f],L),A);for(let D=0;D<=o.length;D++){const B=I+1+4*D;(D?o[D-1].quaternion:p).fromArray(v,B).slerp(m.fromArray(v,B+f),L).normalize()}t.quaternion.setFromAxisAngle(g,P).multiply(p),t.updateMatrixWorld(!0)}function M(k,z,A,P,T){if(b===k)return;const R=b<0||k<b,L=R?0:k-b;b=k;for(const I of d){l.getVertexPosition(I.vertex,y).applyMatrix4(l.matrixWorld);const D=I.previous;R&&(I.lifted=-1,I.submerged=!1,I.emit=0,D.copy(y),D.y=Math.min(D.y,-.22));const B=L>0?(y.y-D.y)/L:0,U=y.y>=0&&D.y<0&&I.lifted<0,V=y.y<0&&D.y>=0&&!I.submerged&&I.lifted>=0;if(U||V){const et=j(D.y/(D.y-y.y)),E=wt.lerp(D.x,y.x,et),O=wt.lerp(D.z,y.z,et)+K*A*L*(1-et),H=j(Math.abs(B)/10,.42,1.185),G=(U?I.exit:I.entry)*(.61+.39*H);P.splash(E,O,z,G,A,U?1:-1,L*et),U?I.lifted=k-(1-et)*L:I.submerged=!0}Math.abs(y.y)<.83&&T.ring(y.x,y.z,.743+I.entry,.85*(1-S(.17,.83,Math.abs(y.y))));const Y=k-I.lifted;if(I.lifted>=0&&!I.submerged&&y.y>.085&&Y<1.21){I.emit+=L*31*I.wet*(1-S(.19,1.21,Y));const et=Math.min(9,Math.floor(I.emit));I.emit-=Math.floor(I.emit);for(let E=0;E<et;E++){const O=(E+.5)/et;P.shed(wt.lerp(D.x,y.x,O),wt.lerp(D.y,y.y,O),wt.lerp(D.z,y.z,O)+K*A*L*(1-O),z,A,B)}}D.copy(y)}}return{root:t,pose:w,surface:M,setDetail:Oe(t),hide(){t.visible=!1,b=-1},dispose(){n.dispose()}}}const zr=228,od=new C(0,1,0),nd=3*Mt+Lt;class ad{constructor(){x(this,"material",new st({vertexShader:`
      varying vec3 pigment;
      void main(){
        pigment=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 pigment;
      void main(){gl_FragColor=vec4(pigment,1.);}
    `}));x(this,"mesh",new lt(new Me(1),this.material,zr));x(this,"temp",new Zt);x(this,"col",new ne);x(this,"direction",new C);x(this,"contact",new C);x(this,"arcTime",8+Math.random()*16);x(this,"arcCar",0);x(this,"goldTime",21+Math.random()*35);x(this,"powder",0);x(this,"brakes",0);x(this,"index",0);x(this,"motes",Array.from({length:zr-24},()=>({kind:"brake",life:0,time:0,r:.02,x:0,y:0,z:0,dx:0,dy:0,dz:0})));this.mesh.name="轮缘火屑 · 弓网弧光 · 雪雾与金箔",this.mesh.setColorAt(0,this.col),this.mesh.instanceMatrix.setUsage(mt),this.mesh.instanceColor.setUsage(mt),this.mesh.frustumCulled=!1,this.mesh.visible=!1}emit(t,e,s,i,o,n,r,l,h){const c=this.motes[this.index++%this.motes.length];c.kind=t,c.time=0,c.life=e,c.r=s,c.x=i,c.y=o,c.z=n,c.dx=r,c.dy=l,c.dz=h}stroke(t,e,s,i,o,n,r){const l=this.temp,h=this.direction.set(i,o,n);l.position.set(t+i*.5,e+o*.5,s+n*.5),l.scale.set(r,h.length()*.57+r,r),l.quaternion.setFromUnitVectors(od,h.normalize()),l.updateMatrix(),this.mesh.setColorAt(this.mesh.count,this.col),this.mesh.setMatrixAt(this.mesh.count++,l.matrix)}update(t,e,s,i,o,n,r){const l=i.speed,h=Math.min(1.5,r);if(this.mesh.count=0,e.uRailArc.value.w=0,this.arcTime-=t*l,this.arcTime<=0&&this.arcTime>-.153&&l>.4&&h>0){const c=this.arcCar,u=this.contact.copy(s.shoes[c].position).applyMatrix4(s.cars[c].matrix),d=(.55+.45*Math.random())*(1-.68*e.uDay.value)*(1+this.arcTime/.153);e.uRailArc.value.set(u.x,u.y,u.z,2.7*d);let f=u.x,m=u.y,p=u.z-.075;for(let g=1;g<=7;g++){const y=Math.sin(g*Math.PI/7),v=u.x+(Math.random()-.5)*.19*y,b=u.y-.017-.21*(.61+Math.random()*.7)*y,w=u.z-.075+g*.069;this.col.setRGB(.43,.34,1.08).multiplyScalar(.73+d),this.stroke(f,m,p,v-f,b-m,w-p,.04),this.col.setRGB(.88,1,1.65),this.stroke(f,m+.013,p,v-f,b-m,w-p,.022),f=v,m=b,p=w}Math.random()<t*48*h&&this.emit("arc",.26,.022,u.x,u.y,u.z,Math.random()*3-1.5,Math.random()*2-.7,2.7+Math.random()*4)}else this.arcTime<=0&&(this.arcTime=16+Math.random()*26,this.arcCar=Math.floor(Math.random()**1.9*4));for(this.brakes+=t*h*Math.max(0,-i.acceleration)*S(.09,.61,l)*22;this.brakes>=1;){this.brakes--;const c=Math.random()>.5?1:-1,u=[1.869,3.769,12.644,14.544][Math.floor(Math.random()*4)],d=Mt*Math.floor(Math.random()**1.5*4)+u;this.emit("brake",.18+Math.random()*.2,.014+Math.random()*.016,c*.923,.081,d,c*(.58+Math.random()*1.5),.3+Math.random()*1.26,1+l*3)}for(this.powder+=t*h*e.uPack.value*S(.69,1,l)*97;this.powder>=1;){this.powder--;const c=Math.random()<.5?-1:1;this.emit("powder",.64+Math.random()*.78,.021+Math.random()*.038,c*1.25,3.805,1.13+Math.random()*62,c*(.5+Math.random()*1.17)+e.uWind.value.x*.11,.46+Math.random()*.83,2+Math.random()*3)}if(n&&l>.66&&h>0&&e.uIce.value<.15&&(this.goldTime-=t)<=0){this.goldTime=44+Math.random()*60;for(let c=0;c<Math.ceil(9*h);c++){const u=Math.random()<.7?1:-1;this.emit("gold",2.51,.037+Math.random()*.033,u*1.39,1.32+Math.random()*2,nd-.19-Math.random()*4,u*(.42+Math.random()*1.28),Math.random()*.67,-.86+Math.random()*1.74)}}for(const c of this.motes){if(c.time>=c.life)continue;c.time+=t;const u=c.time/c.life,d=c.kind==="powder",f=c.kind==="gold";if(c.x+=t*(c.dx+(d||f?.53*Math.sin(7*c.time+c.z):0)),c.y+=(c.dy-=t*(f?2.86:d?3.2:8.9))*t,c.z+=t*(c.dz+K*l*(d?.49:f?.18:.12)),c.y<.027){f&&o.ring(c.x,c.z,.197,.71),c.time=c.life;continue}d?this.col.setRGB(.89,.96,1).multiplyScalar(.51+.49*e.uDay.value):f?this.col.setRGB(1.4,1,.31).multiplyScalar(.89+.22*Math.cos(15*c.time)):c.kind==="arc"?this.col.setRGB(.49,.63,1.4):this.col.setRGB(.94,.263,.076).multiplyScalar(.81-.43*u);const m=f?.016:d?.006:.031,p=c.kind==="arc"?void 0:o.trackPoint(c.x,c.z);this.stroke(p?.x??c.x,c.y,p?.z??c.z,c.dx*m,c.dy*m,c.dz*m,c.r*(1-S(.48,1,u)))}this.mesh.visible=!!this.mesh.count,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.material.dispose()}}const Fa={flyingFish:"飞鱼滑翔",jellies:"月光水母",mantaRay:"桥下蝠鲼",otter:"抱贝壳的海獭",seaLions:"礁石上的海豹",oceanTurtle:"巡游海龟",whaleShark:"斑点鲸鲨",sardines:"沙丁鱼风暴",whaleSpout:"座头鲸喷水",plankton:"夜光藻"};function rd(a){const t=tt(77221),e=new F;e.oval(N,[.052,.061,.231],6798036,8,N,_.Pearl),e.oval([0,-.026,-.016],[.047,.046,.204],15006719,7),e.extrude([[-.177,0],[-.332,.112],[-.291,.002],[-.37,-.135]],.02,N,3702711,0,vt);for(const o of[-1,1])e.oval([o*.034,.012,-.14],[.015,.02,.022],1254717,6),e.oval([o*.122,.008,.047],[.184,.009,.091],10673396,7,[0,-o*.69,o*.23],_.Pearl);const s=a.add(e),i=Array.from({length:13},(o,n)=>{const r=n?s.clone():s;return a.motion.add(r),r.scale.setScalar(1.21+t()*.58),{body:r,lag:t()*1.78,x:t()*2.2-1.1,h:t()*1.04+1.31,last:-1}});a.animate(({age:o,length:n,q:r,x:l,z:h,travel:c,ocean:u,effects:d})=>{const f=o-n*.39;i.forEach((m,p)=>{m.body.visible=p<6+r.detail*3;const g=(f-m.lag)/2.16;if(g<-.34||g>1.38){m.body.visible=!1,m.last=-1;return}const y=m.h*4*g*(1-g),v=m.body.position.set(m.x+3.91*g,y,2.51*Math.sin(3.17*p)-13.84*g);m.body.rotation.set(Math.atan2(4*m.h*(1-2*g),13.84),-.28,.22*Math.sin(g*16.7+p),"YXZ"),y*m.last<0&&m.body.visible&&(r.particles>0&&p%2===0&&d.splash(l+v.x,h+v.z,c,.091,1,g>.5?-1:1),u.ring(l+v.x,h+v.z,.46,.91)),m.last=y})})}function ld(a){const t=new F;t.lathe(N,[[.345,.011],[.36,.078],[.33,.196],[.261,.284],[.173,.338],[.052,.371],[0,.37]],9956863,N,_.Signal,16);const e=a.add(t),s=new st({transparent:!0,depthWrite:!1,side:jt,uniforms:{clock:a.palette.u.uTime},vertexShader:`varying vec3 N,V;void main(){
      vec4 w=modelViewMatrix*vec4(position,1.);
      N=normalMatrix*normal;V=-w.xyz;gl_Position=projectionMatrix*w;}`,fragmentShader:`uniform float clock;varying vec3 N,V;void main(){
      vec3 n=normalize(N);float edge=pow(1.-abs(dot(n,normalize(V))),1.62);
      float rib=pow(abs(cos(6.*atan(n.z,n.x))),14.);
      gl_FragColor=vec4(vec3(.08,.83,1.)+edge*vec3(.52,.25,.23),.38+.44*edge+.11*rib+.033*sin(3.*clock));}`});e.material=s,e.renderOrder=0,a.release(()=>s.dispose());const i=new F;i.ring([0,.047,0],.337,.019,8519679,Qt,_.Signal);for(let r=0;r<8;r++){const l=r*q/8,h=Math.cos(l),c=Math.sin(l);r%2===0&&i.ring([.105*h,.153,.105*c],.081,.022,7667706,Qt,_.Signal,9);const u=Array.from({length:6},(d,f)=>[.21*h+.053*Math.cos(f*2+r),.069-f*(.115+.027*Math.sin(r*8.2)),.21*c+.053*Math.sin(f*1.7+r)]);i.tube(u,r%2?.014:.023,r%2?5686779:9173247,9,5,_.Signal)}const o=a.add(i),n=Array.from({length:11},(r,l)=>{const h=l?e.clone():e,c=l?o.clone():o,u=new W;return u.add(h,c),a.motion.add(u),u.scale.setScalar(.66+.52*Math.cos(l*2.47)**2),{rig:u,bell:h,arms:c}});a.animate(({t:r,q:l,ocean:h,x:c,z:u,weight:d})=>n.forEach(({rig:f,bell:m,arms:p},g)=>{f.visible=g<5+l.detail*3;const y=r*(1.97+.2*Math.sin(g))+2.657*g,v=.5+.5*Math.cos(y);f.position.set(1.65*Math.cos(g*3.67+r*.31),-.69-.29*Math.sin(y)+.061*Math.cos(g*4),.913*(g-5)+.37*Math.sin(r+g)),f.rotation.set(.17*Math.sin(y),.39*r+g,.12*Math.cos(y*.83)),m.scale.set(1.04-.24*v,.89+.34*v,1.04-.24*v),p.scale.set(m.scale.x,.91+.17*Math.sin(y-.53),m.scale.z),p.rotation.z=.19*Math.sin(y-.74),g%4===0&&h.ring(c+f.position.x,u+f.position.z,.29,.29*d*v)}))}function Ar(a,t){const e=ut(t?"manta":"turtle",a.palette,{outline:!1,shadow:!1}),s=ut(t?"mantaWing":"flipper",a.palette,{outline:!1,shadow:!1}),i=s.clone();t||(s.position.set(.368,-.029,-.365),i.position.set(-.368,-.029,-.365)),i.scale.x=-1,e.add(s,i),a.motion.add(e),e.scale.setScalar(t?1.28:1.47),a.animate(({age:o,length:n,t:r,weight:l})=>{const h=r*(t?1.91:2.73),c=o/n;e.rotation.set(.115*Math.cos(h),t?-1.18:-.387,.13*Math.sin(h*.66),"YXZ"),e.position.set(t?24*(c-.58):.94*Math.sin(h*.22),(t?-1.31:-.8)+.23*Math.sin(h)-2*(1-l),-1.23*o);for(const[u,d]of[s,i].entries()){const f=u===0?1:-1;t?d.rotation.z=f*(.347*Math.cos(h)+.099*Math.sin(h*2)-.037):d.rotation.set(.12*Math.sin(h),f*(.293+.39*Math.sin(h)),f*.51*Math.cos(h))}})}function hd(a){const e=new F;e.oval(N,[.347,.306,.779],7096631,13),e.oval([0,.196,0],[.276,.153,.586],9925721,11),e.tube([[0,-.09,.55],[.04,-.15,.92],[.132,-.23,1.317]],.108,5716268,12,7);for(const r of[-1,1])e.oval([r*.192,.017,.669],[.136,.096,.257],4666673,10,[.23,r*.25,0]),e.oval([r*.206,.274,-.123],[.129,.142,.25],7096631,10,[.07,r*.24,-r*.46]);a.add(e,!0);const s=new F;s.oval([0,0,0],[.297,.285,.264],11834997,12);for(const r of[-1,1]){s.oval([.225*r,.083,-.128],[.087,.097,.074],7096631,8),s.oval([r*.095,.095,-.216],[.035,.047,.038],2368569,9),s.oval([r*.072,.018,-.241],[.103,.087,.072],14929837,8);for(let l=0;l<3;l++)s.rod([r*.084,-.027,-.289],[r*.298,-.081+.062*l,-.36],.006,zh,4)}s.oval([0,.065,-.3],[.069,.05,.046],2235680,8);const i=a.add(s,!0);i.position.set(0,.126,-.627);const o=new F;for(let r=-3;r<=3;r++)o.oval([r*.032,.34,-.199],[.047,.129,.051],r%2?15251345:16767151,8,[0,0,-r*.224],_.Pearl);const n=a.add(o);a.animate(({t:r,variant:l})=>{a.motion.position.y=.056*Math.sin(r*2),a.motion.rotation.set(.082*Math.cos(r*2),-1.35+.18*Math.cos(.78*r),.17*Math.sin(1.65*r)),i.rotation.set(.49+.106*Math.cos(1.7*r),.326*Math.sin(r),.17*Math.cos(2*r)),n.rotation.x=.156*Math.sin(r*3.6+l)})}const zh=16772556;function cd(a){const t=new F;Da(t,tt(779),3.26),a.add(t,!0);const e=Array.from({length:4},(s,i)=>{const o=[7832726,6715275,11712444,8819100][i],n=new F;n.oval([0,0,.12],[.384,.374,.934],o,11),n.oval([0,-.178,.024],[.316,.238,.751],12172218,10);for(const c of[-1,1])n.oval([c*.346,-.16,-.12],[.151,.063,.443],o,8,[.24,c*.57,.21]),n.oval([c*.133,.063,1.053],[.147,.076,.38],o,8,[-.25,c*.31,0]);const r=a.add(n,!0);r.position.set(i%2?-.64:.65,.968-i%2*.23,i<2?-1:1.056),r.rotation.set(.16,i%2?1.11:-1.33,.06),r.scale.setScalar(i===2?.698:.93);const l=new F;l.oval([0,.157,-.123],[.269,.269,.334],o,12),l.oval([0,.139,-.377],[.189,.139,.153],13815230,9),l.oval([0,.177,-.515],[.064,.037,.047],2630960,8);for(const c of[-1,1]){l.oval([c*.143,.233,-.378],[.027,.034,.026],1186084,7);for(let u=-1;u<=1;u++)l.rod([c*.096,.104,-.474],[c*.288,.088+u*.044,-.521],.006,zh,4)}const h=a.add(l,!1,r);return h.position.z=-.569,h});a.animate(({t:s,z:i})=>e.forEach((o,n)=>{o.rotation.y=.376*Math.cos(s*.821+n)+.346*Math.tanh((i-n)/3),o.rotation.x=.17+.28*Math.sin(s*1.52+n)}))}function ud(a){const t=new F,e=3562871,s=[[0,-3.81],[.724,-3.71],[1.088,-3.29],[1.16,-2.49],[1.138,-1.17],[.982,.17],[.763,1.226],[.508,2.366],[.22,3.68],[0,3.85]];t.lathe(N,s,e,Qt,_.Whale,22),t.oval([0,-.425,-1.067],[.925,.728,2.661],11982809,16),t.oval([0,-.153,-3.728],[.681,.137,.046],2504260,11),t.extrude([[-.94,.839],[-.47,1.547],[.09,2.03],[-.14,1.097],[.27,.92]],.168,N,e,.034,vt);for(const r of[-1,1]){t.oval([r*.881,.03,-3.478],[.069,.084,.079],1515565,8),t.oval([r*1.312,-.127,-.68],[1.272,.121,.453],e,12,[0,-r*.707,-r*.128]);for(let l=0;l<5;l++)t.oval([r*1.147,-.04,-2.34+l*.217],[.029,.32,.048],2506074,6,[.21,0,0])}for(let r=1;r<8;r++){const[l,h]=s[r],[c,u]=s[r+1],d=Math.round(4.6*(u-h));for(let f=0;f<d;f++)for(let m=-6;m<=6;m++){const p=(f+.35)/d,g=l+(c-l)*p,y=h+(u-h)*p,v=m*.23+.055*Math.sin(13*m+17*y),b=.036+.027*Math.sin(4*m+12*y)**2;t.oval([g*Math.sin(v),g*Math.cos(v),y],[b,b,b],14216935,5,N,_.Pearl)}}const i=a.add(t);i.scale.y=.688;const o=new F;o.extrude([[.24,0],[-.193,.344],[-.61,1.207],[-1.509,1.911],[-.886,.434],[-.96,-.546],[-1.234,-1.348],[-.382,-.744]],.156,N,e,.048,vt);const n=a.add(o,!1,i);n.position.z=3.514,a.animate(({t:r,age:l})=>{i.position.set(.618*Math.sin(r*.87),-1.046+.155*Math.sin(r*.794),-1.81*l),i.rotation.set(.041*Math.sin(r),.103*Math.sin(r*1.78),.093*Math.cos(r*.93)),n.rotation.y=.491*Math.sin(1.78*r-.63)})}function dd(a){const t=new F;t.oval(N,[.049,.069,.221],11656938,6,N,_.Pearl),t.oval([0,.03,-.031],[.048,.041,.186],3434630,6),t.extrude([[-.127,0],[-.293,.081],[-.249,0],[-.293,-.068]],.014,N,7580609,0,vt);const e=396,s=new lt(t.bake(),a.palette.materials.paint,e);s.instanceMatrix.setUsage(mt),s.frustumCulled=!1,a.motion.add(s);const i=new Zt,o=tt(96722),n=Array.from({length:e},()=>[o(),o(),o(),o()]);a.animate(({t:r,age:l,q:h,z:c})=>{s.count=Math.min(e,Math.round(164+h.detail*69+h.flora*22));const u=1-S(1.7,9,Math.abs(c));for(let d=0;d<s.count;d++){const[f,m,p,g]=n[d],y=q*f+r*(.994+.261*p)+p*4,v=.684+2.69*Math.sqrt(m)+u*.71*p+.31*Math.sin(3*y+l),b=-.469-p*1.142-.27*Math.sin(2.23*y+d*.042);i.position.set(Math.cos(y)*v,b,Math.sin(y)*v*1.35-.63*l),i.rotation.set(.132*Math.cos(2*y),Math.PI-y+.073*Math.sin(r*14+p*23),.58*Math.cos(r*3.1+d),"YXZ"),i.scale.setScalar(.71+.51*g),i.updateMatrix(),s.setMatrixAt(d,i.matrix)}s.instanceMatrix.needsUpdate=!0})}function fd(a){const t=new F;t.oval(N,[1.583,1.487,5.84],3887201,18,N,_.Whale),t.extrude([[-1.56,.987],[-2.01,1.722],[-2.624,1.91],[-2.479,1.3],[-3.16,.97]],.211,N,3162964,.062,vt);for(const r of[-1,1])t.ring([r*.145,1.512,-2.07],.117,.047,2636364,Qt);const e=a.add(t),s=tt(1865),i=new lt(new Me(1),new oe({color:14939903,transparent:!0,opacity:.73,depthWrite:!1}),156);i.frustumCulled=!1,a.motion.add(i),a.release(()=>i.material.dispose());const o=new Zt,n=Array.from({length:156},()=>[s(),s(),s(),s()]);a.animate(({age:r,length:l,ocean:h,x:c,z:u,q:d,u:f,weight:m,dt:p,effects:g,travel:y})=>{const v=r/l,b=S(.159,.35,v)*(1-S(.58,.839,v)),w=r-l*.356;e.position.set(0,-2.02+b*1.601,-r*1.13),e.rotation.x=.111*Math.cos(v*q),w>=0&&w<p&&d.particles>0&&g.splash(c,u+e.position.z-2.07,y,.764),i.count=Math.min(156,Math.round(62+d.particles*73));for(let M=0;M<i.count;M++){const[k,z,A,P]=n[M],T=j((w-k*1.73)/2.27),R=T*T*4.68,L=4*T*(1-T)*(5.7+4.3*A),I=(.046+.194*P)*Math.sin(Math.PI*T)**.45;o.position.set((z-.5)*R+f.uWind.value.x*T*.53,1.09+L,e.position.z-2.07+(P-.471)*R),o.scale.set(I,I*(1.94+3.27*(1-T)),I),o.rotation.z=(.5-z)*T,o.updateMatrix(),i.setMatrixAt(M,o.matrix)}i.instanceMatrix.needsUpdate=!0,i.material.color.setRGB(.77,.923,1).multiplyScalar(.41+.59*f.uDay.value),b>.08&&h.ring(c,u+e.position.z,2.167+1.537*b,m*b)})}function pd(a,t){const e=new Ia(a,Fa[t]);return{flyingFish:rd,jellies:ld,mantaRay:i=>Ar(i,!0),otter:hd,seaLions:cd,oceanTurtle:i=>Ar(i,!1),whaleShark:ud,sardines:dd,whaleSpout:fd,plankton:i=>i.animate(({u:o,weight:n})=>{o.uPlankton.value=n})}[t](e),["whaleShark","oceanTurtle","mantaRay","sardines","jellies"].includes(t)&&e.animate(({x:i,z:o,age:n,u:r,weight:l})=>{const h=e.motion.children[0]?.position,c=t==="sardines"?-.63*n:t==="jellies"?0:h.z;r.uShoal.value.set(i+(t==="jellies"?0:h.x),o+c,l,t==="whaleShark"?7.41:5.65)}),e}const $i={beaconBuoy:"红白航标",gullBuoy:"浮标上的海鸥",lifebuoy:"旧救生圈",origami:"纸船队",bouquet:"漂流花束"},so={pineIsland:"一松一社",swing:"海上秋千",phoneBox:"海上电话亭",rustCar:"沉入水中的汽车",semaphore:"废弃信号灯",postbox:"海上邮筒",castaway:"搁浅帆船",wirePole:"孤独的电线杆",soda:"水上贩卖机",tideGate:"潮汐小鸟居"},Gi=8409141,ms=3684675,Vo=15116358,yn=15090220,_s=16774106;function Pr(a,t){const e=new F;vh(e),t&&e.rod([0,1.362,0],[0,1.446,0],.23,ms),a.add(e,!0);const s=a.add(new F().oval([0,1.276,0],[.156,.136,.156],16733998,12,N,_.Signal)),i=t?Ea(a.palette):null;i&&(i.root.scale.setScalar(.73),a.root.add(i.root)),a.animate(({z:o,t:n,ocean:r,x:l,weight:h,u:c,age:u})=>{const d=(1-S(.19,.48,n%2.26))*c.uLit.value;s.scale.x=s.scale.z=.034+1.44*d,d>.08&&r.light(l,o,1.41,d*h);const f=S(-1.4,2.6,o)*(1-S(4,19,o));if(a.motion.rotation.x+=.246*f,a.motion.rotation.z-=.262*f,i){const m=S(-10,-4,o),p=Math.max(0,o+8);i.flap(u,m),i.root.position.set(-.39*p,1.605+.163*p+.167*m*Math.sin(4*n),-.44*p),i.root.rotation.set(.32*m,1.59-m*.8,.24*m)}})}function md(a){const t=new F;t.ring(N,.489,.137,14448466,Qt);for(let e=0;e<4;e++){const s=e*q/4;t.box([.483*Math.sin(s),0,.483*Math.cos(s)],[.19,.252,.294],15981249,.058,[0,s,0])}t.tube(Array.from({length:16},(e,s)=>{const i=s*q/16,o=.681+.067*Math.sin(4*i);return[Math.sin(i)*o,.076*Math.cos(4*i),Math.cos(i)*o]}),.021,11373925,48,6,_.Timber,!0);for(let e=0;e<22;e++){const s=e*1.92,i=.462+.079*Math.sin(e*5),o=i*Math.sin(s),n=i*Math.cos(s);t.rod([o,.074,n],[o,.152,n],.038,12564122,6,_.SeaStone,.021),t.ring([o,.15,n],.018,.008,_s,Qt,_.Paint,7)}a.add(t,!0),a.animate(({age:e})=>{a.motion.rotation.y=e*.39})}function vd(a){const t=tt(6328);for(let e=0;e<5;e++){const s=[16776952,16536658,4099044,16773858,14043185][e],i=new F;for(const r of[-1,1])i.extrude([[-.56,.235],[-.28,-.057],[.28,-.057],[.56,.235],[0,.117]],.019,[r*.093,0,0],s,.004,[0,Math.PI/2,-r*.39]),i.extrude([[-.24,.094],[.24,.094],[.017,.448]],.012,[r*.068,0,0],e%2?16772578:s,.002,[0,Math.PI/2,r*.18]);const o=a.add(i,!0),n=t()*1.35+e*.78;o.scale.setScalar(.78+t()*.45),a.animate(({t:r,variant:l,x:h,z:c,ocean:u,weight:d})=>{o.visible=e<3+Math.floor(l*3),o.position.set(Math.sin(e*4.257)*.87,.065*Math.sin(2.7*r+n),(e-2)*1.113),o.rotation.set(.154*Math.sin(2.4*r+e),n*.48+.32*Math.cos(r+n),.12*Math.sin(3*r+n)),(e===1||e===2)&&u.ring(h+o.position.x,c+o.position.z,.38,d*.41)})}}function gd(a){const t=new F;for(let s=0;s<7;s++){const i=.27*Math.sin(s*2.4),o=.33*Math.cos(s*2.4);t.rod([0,-.737,0],[o,.23,i],.016,3965509,6),mh(t,o,.24+.15*Math.cos(s*4.3),i,s%2?.145:.193,s%2===1)}t.ring([0,-.394,0],.108,.044,13448244,Qt);for(const s of[-1,1])t.tube([[0,-.396,0],[s*.14,-.473,.1],[s*.28,-.648,.16]],.039,16077904,6,4);const e=a.add(t);e.rotation.set(1.37,.2,1.1),e.position.y=.098,a.animate(({t:s})=>{a.motion.rotation.y=.35*Math.sin(s*.61)+s*.18})}function xd(a){const t=new F,e=tt(1817);Da(t,e,3.83),t.tube([[0,.33,.51],[-.2,1.53,.7],[.04,2.05,.53],[.2,2.56,1.46],[.04,3.18,1.93]],.153,Gi,17,9,_.Timber);for(let s=0;s<5;s++){const i=[-.37,1.76,.54,2.79,1.96][s],o=2.16+s*.38;t.tube([[0,1.44+.28*s,.69+.19*s],[-.07,o-.34,i*.71],[0,o,i]],.088,6044720,9,7,_.Timber);for(let n=0;n<5;n++)t.oval([.34*Math.sin(n*3.7),o+.23*Math.cos(n*4),i+.56*Math.sin(n*4)],[.79,.297,.72],[2189146,3243612,5408339,7117650,4094289][n],8,[0,e()*3,.09],_.Foliage)}t.box([.56,.872,-1.13],[1.18,.29,1.46],8488855,.06),t.box([.56,1.536,-1.13],[.945,1.15,1.23],12596520,.027),t.box([1.045,1.438,-1.13],[.05,.8,.91],5717560);for(let s=-2;s<=2;s++)t.box([1.079,1.47,-1.13+s*.155],[.045,.75,.05],Vo);t.extrude([[-.96,0],[-.87,.16],[0,.65],[.9,.16],[.96,0],[0,.34]],1.49,[.52,2.02,-1.13],3426902,.035,vt),t.rod([1.26,2.11,-1.13],[1.26,1.42,-1.13],.042,_s),t.oval([1.26,1.96,-1.13],[.104,.097,.1],Vo),a.add(t,!0)}function yd(a){const t=new F;for(const i of[-1,1]){t.rod([0,-2,i*1.84],[0,3.73,i*1.84],.123,Gi,9,_.Timber),t.rod([0,2.66,i*1.84],[0,3.57,i*1.09],.083,7815990,8,_.Timber);for(let o=0;o<4;o++)t.ring([0,.23+o*.061,i*1.84],.143,.028,11836275,Qt)}t.rod([0,3.58,-2.06],[0,3.58,2.06],.135,9459512,10,_.Timber),a.add(t,!0);const e=new F;for(const i of[-1,1]){for(const o of[-1,1])e.rod([0,0,i*.65],[o*.238,-2.916,i*.65],.021,13413234,6,_.Timber);e.ring([0,0,i*.65],.157,.038,ms,vt)}e.box([0,-2.884,0],[.55,.116,1.529],12350019,.023,N,_.Timber);const s=a.add(e,!0);s.position.y=3.58,a.animate(({t:i,u:o})=>{s.rotation.z=.22*Math.sin(i*1.72)+.032*o.uWind.value.x+.061*Math.cos(i*.57)})}function wd(a){for(const t of[13185581,3377514]){const e=new F;e.box([0,2.662,0],[1.53,.17,1.48],t,.069),e.box([0,2.462,0],[1.334,.26,1.294],15984831,.021,N,_.Lamp),e.box([0,.08,0],[1.31,.55,1.31],t,.028),e.box([-.53,1.43,0],[.113,2.05,1.27],3169377);for(const i of[-1,1]){for(const o of[-1,1])e.box([.62*i,1.36,.62*o],[.117,2.54,.117],t,.017);for(let o=0;o<5;o++)e.box([0,.35+o*.497,.62*i],[1.24,.065,.075],t),e.box([.62*i,.35+o*.497,0],[.066,.061,1.23],t);e.box([0,1.4,.62*i],[.055,2.1,.059],t),e.box([.622,1.4,.31*i],[.063,2.1,.06],t)}Au(e,[-.28,1.27,0]),e.tube([[.681,.9,-.49],[.77,.93,-.49],[.77,1.32,-.49],[.681,1.35,-.49]],.023,Vo,9,6,_.Metal),e.tube([[.677,2.45,-.192],[.691,2.53,-.105],[.691,2.53,.103],[.677,2.45,.19]],.041,t,10,7);const s=a.add(e,!0);a.animate(({variant:i})=>{s.visible=i<.5==(t===13185581)})}a.animate(({t})=>{a.motion.rotation.y=.34+.016*Math.sin(t)})}function bd(a){const t=new F;t.box([0,-.52,0],[1.82,1.01,4.21],11163706,.183,N,_.Enamel),t.extrude([[-1.64,-.22],[-.824,.68],[.78,.67],[1.53,-.21]],1.578,[0,0,0],3490903,.083,vt),t.box([0,.68,0],[1.725,.171,2.11],12218697,.081);for(const s of[-1,1]){for(const i of[-1,1])t.rod([s*.83,-.1,i*1.593],[s*.804,.687,i*.84],.063,9913130,7),t.ring([s*.88,-.887,1.249*i],.26,.124,2107194,vt);t.box([s*.844,.274,0],[.091,.758,.124],8732464),t.oval([s*.987,.034,-1.266],[.194,.12,.079],8014137,8),t.rod([s*.737,.81,-.966],[s*.737,.81,.966],.04,6701366)}for(let s=0;s<25;s++)t.oval([Math.sin(7*s)*.682,.763,.763*Math.cos(11*s)],[.047+.054*Math.cos(s)**2,.008,.098],s%2?8602671:10309163,6);a.add(t,!0).rotation.set(.146,-.58,-.063)}function Md(a){const t=new F;t.rod([0,-2,0],[0,3.8,0],.127,10050362);for(let s=0;s<6;s++)t.rod([0,s*.34,0],[0,s*.34+.174,0],.136,s%2?14265405:ms);t.plate([0,3.5,0],[.93,2.25,.32],.44,3883591,vt);const e=[];for(let s=0;s<3;s++){const i=2.844+s*.65;if(t.ring([.21,i,0],.21,.05,1252907,vt),t.oval([.214,i,0],[.081,.195,.195],2896188,10),t.box([.265,i+.26,0],[.398,.058,.568],4539460,.028),s!==1){const o=a.add(new F().oval(N,[.115,.195,.195],s===0?16329766:4325271,12,N,_.Signal));o.position.set(.257,i,0),e.push(o)}}a.add(t,!0),a.motion.rotation.z=-.119,a.animate(({z:s,weight:i,ocean:o,x:n})=>{const r=S(-3,-1.55,s);e[0].scale.setScalar(1.001-r),e[1].scale.setScalar(.001+r),o.light(n,s,3.68,.27*i)})}function kd(a){const t=new F;t.lathe(N,[[0,-1],[.28,-.73],[.29,.43],[.401,.46],[.44,.55],[.422,1.63],[.46,1.69],[.525,1.71],[.52,1.83],[.25,1.95],[0,1.985]],15149082,N,_.Enamel,22),t.plate([.417,1.42,0],[.56,.119,.043],.028,3284512,vt),t.box([.477,1.51,0],[.19,.067,.554],13770266,.023),t.box([.431,.714,0],[.042,.317,.325],_s);for(const e of[1.14,1.232])t.box([.436,e,0],[.031,.051,.315],_s);t.box([.437,1.06,0],[.034,.164,.052],_s);for(const e of[.47,1.65])t.ring([0,e,0],.417,.027,11609882,Qt);a.add(t,!0)}function Sd(a){const t=new F;Da(t,tt(619),2.74),a.add(t);const e=new F;e.extrude([[-2.72,.17],[-1.4,-.56],[1.47,-.49],[2.21,.046],[2.46,.34],[.28,.16]],1.61,N,3434893,.085,vt),e.box([0,.23,0],[1.68,.14,4.43],12943698,.057),e.rod([0,.09,0],[0,5.23,0],.078,Gi,8,_.Timber,.043),e.rod([0,.91,0],[0,.93,1.96],.045,Gi,9,_.Timber),e.tube([[0,5,0],[.08,3.53,1.03],[0,.33,2.19]],.017,ms,12,5);const s=a.add(e,!0);s.position.y=.765,s.rotation.set(.161,.361,-.41);const i=new F;i.extrude([[0,4.97],[0,.891],[.51,1.12],[.25,1.83],[.66,1.23],[.86,1.33],[.531,2.056],[1.17,1.418],[1.73,1.34]],.037,N,16772553,.008,[0,-Math.PI/2,0]),i.extrude([[-.15,4.244],[-1.16,1.089],[-.64,1.51],[-.345,1.2],[-.118,1.63]],.031,N,15708789,.009,[0,-Math.PI/2,0]);const o=a.add(i,!1,s);a.animate(({t:n,u:r})=>{o.rotation.y=.14*Math.sin(2*n)+.051*Math.sin(4.3*n)+.065*r.uWind.value.x,o.rotation.z=.037*Math.cos(2.45*n)})}function zd(a){const t=new F;t.rod([0,-2.54,0],[0,6.39,0],.187,8867891,9,_.Timber,.11);for(let e=0;e<13;e++)t.rod([0,e*.327+.78,0],[0,e*.327+.83,(e%2?1:-1)*.361],.023,6702647,6,_.Metal);for(const e of[5.33,6.01]){t.box([0,e,0],[.152,.147,2.515],Gi,.014);for(const s of[-1,1]){for(const i of[.66,1.06])t.lathe([0,e,s*i],[[.043,0],[.047,.11],[.116,.152],[.067,.215],[.075,.27],[0,.27]],13228751,N,_.Pearl,8);t.rod([0,e-.56,0],[0,e,s*.84],.043,4601908,6)}}t.tube([[0,6.241,-1.076],[.34,5.84,-2.316],[.48,5.388,-3.921],[.71,5.238,-5.017],[.77,5.44,-6.22],[.512,3.21,-6.43]],.03,ms,20,6),t.tube([[0,5.53,1.07],[.03,5.22,2.34],[.13,4.665,3.38],[.124,3.195,3.93]],.03,ms,14,6),a.add(t,!0),a.motion.rotation.x=.191;for(let e=0;e<4;e++){const s=Ea(a.palette);s.root.scale.setScalar(.387),s.root.position.set(.412+.087*e,5.779-.227*e+.04*e*e,-2.79-e*.831),s.root.rotation.y=1.55+e*.349,s.flap(0,0),a.motion.add(s.root),a.animate(({t:i})=>{s.root.rotation.x=.15*Math.sin(i*2+e)})}}function Ad(a){const t=new F;t.box([-.14,-.07,0],[1.83,.32,2.37],6383734,.043),t.box([0,1.194,0],[1.049,2.207,1.476],12986919,.075,N,_.Enamel),t.box([.52,1.67,0],[.051,1.014,1.34],16772044,.019,N,_.Lamp);for(let e=0;e<3;e++){const s=1.292+e*.332;for(let i=0;i<7;i++){const o=(i-3)*.172;t.rod([.599,s,o],[.599,s+.187,o],.067,[15354148,4680083,16756273,9222730][(i+e)%4],8,_.Enamel),t.rod([.599,s+.082,o],[.599,s+.124,o],.069,_s,8),t.oval([.639,s-.029,o],[.031,.022,.041],6212603,7,N,_.Signal)}t.box([.578,s-.06,0],[.148,.051,1.264],10724776)}t.box([.556,.484,0],[.074,.315,1.085],2173748,.024),t.box([.563,.895,-.38],[.087,.33,.43],ms,.021),t.box([.609,.958,-.38],[.027,.083,.271],6158251,0,N,_.Signal),a.add(t,!0),a.animate(({x:e,z:s,u:i,ocean:o,weight:n})=>{o.light(e,s,1.92,i.uLit.value*n)})}function Pd(a){const t=new F;for(const e of[-1,1])t.rod([0,-1.54,1.4*e],[0,3.291,e*1.24],.16,yn,12,_.Enamel,.118),t.rod([0,-.4,1.377*e],[0,.494,e*1.344],.187,ms),t.rod([.8,-.8,e*1.953],[.8,1.05,e*1.953],.113,7965076,7,_.SeaStone),t.lathe([.8,1,e*1.953],[[.31,0],[.21,.16],[.15,.184],[.15,.45],[.32,.46],[.12,.61],[.06,.72],[0,.75]],6582910,N,_.SeaStone,6),t.oval([.924,1.314,e*1.953],[.08,.119,.11],16764266,8,N,_.Lamp);t.box([0,2.495,0],[.19,.152,3.718],yn),t.box([0,3.148,0],[.356,.223,3.742],yn),t.box([0,2.826,0],[.213,.783,.395],Vo,.021),t.extrude([[-2.23,.13],[-1.214,0],[1.214,0],[2.23,.13],[2.33,.38],[1.08,.244],[-1.08,.244],[-2.33,.38]],.53,[0,3.19,0],2567744,.026,vt),t.tube([[.15,2.293,-1.31],[.15,2.037,-.64],[.15,1.948,0],[.15,2.037,.64],[.15,2.293,1.31]],.061,14069603,22,7);for(let e=-2;e<=2;e++)t.extrude([[0,0],[.135,0],[.064,-.156],[.163,-.157],[.054,-.341],[-.049,-.324],[.017,-.208],[-.077,-.202]],.026,[.14,1.969+.047*e*e,e*.463],_s,0,vt);a.add(t,!0)}function Td(a,t){const e=new Ia(a,{...$i,...so}[t]),s=t in $i;return e.animate(({t:o,variant:n,ocean:r,x:l,z:h,weight:c})=>{const u=o*1.83+n*6;e.motion.position.y=s?.087*Math.sin(u):0,s?e.motion.rotation.set(.104*Math.cos(u),n*2.62,.093*Math.sin(u*.74)):e.motion.rotation.y=n*.68-.34,r.ring(l,h,s?.63:t==="pineIsland"||t==="castaway"?2.71:.87,c*.68)}),{beaconBuoy:o=>Pr(o,!1),gullBuoy:o=>Pr(o,!0),lifebuoy:md,origami:vd,bouquet:gd,pineIsland:xd,swing:yd,phoneBox:wd,rustCar:bd,semaphore:Md,postbox:kd,castaway:Sd,wirePole:zd,soda:Ad,tideGate:Pd}[t](e),e}const Oa={artistBottle:"画家的漂流瓶",whaleCloud:"天空之鲸",lunarRail:"月亮列车",openFrame:"海上的绘画",stowaway:"偷偷跟来的星星"},_d=1652357,Ah=16763475;function Cd(a){const t=new F;t.lathe(N,[[0,-.48],[.208,-.443],[.228,-.398],[.23,.163],[.217,.227],[.105,.311],[.104,.491],[.124,.512],[.117,.568],[.084,.576]],16772234,Qt,_.Pearl,22);const e=a.add(t),s=new st({transparent:!0,depthWrite:!1,uniforms:{fade:{value:0}},vertexShader:`varying vec3 vN,vEye;void main(){
      vec4 pos=modelViewMatrix*vec4(position,1.);
      vN=normalMatrix*normal;vEye=-pos.xyz;gl_Position=projectionMatrix*pos;}`,fragmentShader:`uniform float fade;varying vec3 vN,vEye;void main(){
      vec3 n=normalize(vN);
      float edge=1.-clamp(dot(n,normalize(vEye)),0.,1.);
      float band=smoothstep(.84,.97,dot(n,normalize(vec3(.24,.86,.43))));
      gl_FragColor=vec4(vec3(1.,.824,.362)+.42*band,fade*(.135+.56*edge+.34*band));}`});e.material=s,e.renderOrder=4,a.release(()=>s.dispose());const i=new F;i.rod([0,0,.462],[0,0,.68],.095,11497274,11,_.Timber,.116),i.rod([0,0,-.364],[0,0,.191],.149,_d,19,_.Signal);for(const n of[-.352,.173,.416,.461])i.ring([0,0,n],n>.21?.112:.147,.013,Ah,N,_.Signal);i.tube(Array.from({length:32},(n,r)=>{const l=r*.43;return[.151*Math.cos(l),.151*Math.sin(l),-.257+.011*r+.052*Math.sin(r*.741)]}),.011,8829950,40,5,_.Signal);for(let n=0;n<11;n++){const r=2.39*n;i.oval([.151*Math.cos(r),.151*Math.sin(r),-.288+.04*n],[.02,.02,.022],16767831,7,N,_.Signal)}a.add(i),a.motion.scale.setScalar(1.68);const o=fi(1);a.motion.add(o.mesh),a.release(()=>o.dispose()),a.animate(({t:n,ocean:r,x:l,z:h,weight:c})=>{a.motion.position.y=.179+.081*Math.sin(2*n),a.motion.rotation.set(-.32+.173*Math.sin(2.79*n),.46+.21*Math.cos(n),.26*n),s.uniforms.fade.value=c,o.begin(n),o.add(0,0,-.041,c*(.58+.064*Math.sin(n*3))),o.end(),r.ring(l,h,.496,.73*c),r.light(l,h,.47,.65*c)})}function Rd(a){const t=new F,e=tt(10292),s=(n,r,l,h)=>{t.oval([n,r,l],[h*.934,h*.846,h*1.17],16777215,9,[e()*.46,e()*.46,e()*.46])};for(let n=0;n<21;n++){const r=-26+n*2.58,l=2.51+6.3*Math.exp(-((r+10)**2)/219);s(0,Math.sin(r*.13)*2.5,r,l);for(let h=0;h<5;h++){const c=h*1.257+e()*.58;s(Math.cos(c)*l*.63,Math.sin(r*.13)*2.5+Math.sin(c)*l*.63,r,l*(.26+.28*e()))}}for(const n of[-1,1])for(let r=0;r<11;r++)s(.69*r*n,1.55+r*.95,22.1+r*.71,3.66-.223*r),s(.83*r*n,-4.43-r*.95,-6.7+r*.69,3.07-.193*r);for(let n=0;n<7;n++)s(0,5.93+1.43*n,-15+.39*n,1.21+.062*n);for(let n=0;n<12;n++)s(e()*3,15+e()*2.56,-12+e()*8,1.34+e());const i=a.add(t),o=new st({transparent:!0,uniforms:{amount:{value:0},day:a.palette.u.uDay,sun:a.palette.u.uLight},vertexShader:`varying vec3 N,P;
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
    }`});i.material=o,i.layers.set(0),a.release(()=>o.dispose()),a.animate(({t:n,age:r,length:l,weight:h,u:c})=>{const u=r/l;o.uniforms.amount.value=h,i.position.set(-169+c.uWind.value.x*r*.47,27+4.2*Math.sin(Math.PI*u),-44+99*u),i.rotation.set(-.112+.078*Math.sin(1.34*u),.087,.055*Math.sin(.51*n))})}function Ld(a){const t=new F;for(let s=0;s<4;s++){const i=(s-1.5)*8.12;t.box([0,1.711,i],[1.742,2.4,7.91],11128315,.269,N,_.Signal),t.box([0,2.997,i],[1.663,.192,7.66],13891071,.057,N,_.Signal);for(const o of[-1,1]){t.box([o*.88,1.374,i],[.04,.14,7.683],5276106,0,N,_.Signal);for(let n=-3;n<=3;n++)t.plate([o*.892,2.146,i+n*1.038],[.813,.798,.085],.079,16772500,vt,_.Signal);t.rod([-.573,.409,i+o*2.759],[.543,.409,i+o*2.759],.346,7637684,10,_.Signal),t.box([0,1.632,i+o*3.98],[1.509,1.86,.17],6847394)}}t.oval([0,1.923,-16.158],[.638,.39,.29],16772756,9,N,_.Signal),a.add(t);const e=fi(5);a.motion.add(e.mesh),a.release(()=>e.dispose()),a.animate(({t:s,age:i,length:o,weight:n,u:r,ocean:l})=>{const h=j(-r.uSun.value.z*54,-29,29),c=h+(i/o-.5)*188;a.motion.position.set(-132,1.22+.29*Math.cos(s*1.16)-9*(1-n),c),a.motion.rotation.y=Math.PI,e.begin(s);for(let u=-2;u<=2;u++)e.add(0,2,u*6.112,5.14*n);e.end(),r.uLunarRail.value.set(h,n),l.light(-132,c,6,.73*n)})}function Id(a){const t=new F;for(const[e,s,i]of[[0,.59,6832680],[.16,.415,12684085],[.37,.173,15910495],[-.33,.16,9261863]])for(const o of[-1,1])t.box([e,6.17+o*(5.32-e),0],[.63,s,17.84-2*e],i,.059,N,_.Metal),t.box([e,6.17,o*(8.76-e)],[.64,10.65-2*e,s],i,.064,N,_.Metal);for(const e of[-1,1]){t.box([-.073,-.27,e*7.61],[.61,3.59,.641],5257524,.041);for(const s of[-1,1]){const i=6.17+s*5.27,o=e*8.62;t.ring([.731,i,o],.369,.11,Ah,vt,_.Pearl);for(let n=0;n<6;n++)t.oval([.56,i-s*.092*n,o-e*(.52+n*.212)],[.11,.278,.11],14989400,8,[e*s*.76,0,0])}}a.add(t,!0),a.animate(({t:e})=>{a.motion.rotation.set(.03,-.172,.017*Math.cos(e*.71))})}function Ed(a){const t=La(),e=fi(9);a.motion.add(t,e.mesh),a.release(()=>{t.material.dispose(),e.dispose()});const s=new C,i=(o,n)=>{const r=S(0,2.91,o)*(1-S(n-3.13,n,o));return s.set(3.53+.47*Math.sin(2.13*o),3.83+.61*Math.sin(o*1.86),-1.43+1.863*Math.cos(o*.87)).lerp(qi,1-r)};a.animate(({age:o,length:n,t:r,weight:l,ocean:h})=>{t.position.copy(i(o,n));const c=(.27+.052*Math.sin(4.017*r))*l;t.scale.set(.84*c,1.46*c,.92*c),t.rotation.set(.173*Math.sin(o),.33*Math.cos(r*1.14),.16*Math.sin(o*2)),e.begin(r),e.add(t.position.x,t.position.y,t.position.z,c*3.8);for(let u=1;u<=8;u++)i(o-u*.061,n),e.add(s.x,s.y-.037*u,s.z+.11*u,c*(1-u/10));e.end(),h.light(t.position.x,t.position.z,2.26,.566*l)})}function Dd(a,t){const e=new Ia(a,Oa[t]);return{artistBottle:Cd,whaleCloud:Rd,lunarRail:Ld,openFrame:Id,stowaway:Ed}[t](e),e}function Nd(a){const t=29.530588853,s=((a-Date.UTC(2e3,0,6,18,14))/864e5%t+t)%t;return Math.abs(s-t*.5)<1.08}const Fd={...$i,...so,...Fa,...Oa},So={float:[8,18],swim:[20,45],shore:[35,75],rare:[180,480],secret:[900,2400]},Tr=a=>Object.keys(a),Od=a=>a[Math.floor(Math.random()*a.length)],Ds=a=>So[a][0]+Math.random()*(So[a][1]-So[a][0]),_r=a=>a==="whaleCloud"||a==="stowaway"||a==="lunarRail"?"sky":a in so||a==="openFrame"||a==="whaleSpout"||a==="seaLions"?"shore":"near",Cr=a=>a in $i||a in so||a==="openFrame"||a==="artistBottle"||a==="seaLions",Rr=a=>!a.anchored||Math.abs(a.mount.position.z)<56,Bd={wirePole:8,castaway:6,pineIsland:6,openFrame:14,whaleSpout:16,jellies:3,whaleShark:6,mantaRay:4,seaLions:4};class Wd{constructor(t){x(this,"root",new W);x(this,"pool",new Map);x(this,"runs",[]);x(this,"due",{float:Ds("float"),swim:Ds("swim"),shore:Ds("shore"),rare:Ds("rare"),secret:Ds("secret")});x(this,"previous",{});x(this,"gap",0);this.palette=t,this.root.name="海岸小景"}get near(){return this.runs.some(t=>t.lane==="near"&&Rr(t))}get shore(){return this.runs.some(t=>t.lane==="shore"&&Rr(t))}get sky(){return this.runs.some(t=>t.lane==="sky")}get playing(){return this.runs.some(t=>t.debug)}acquire(t){let e=this.pool.get(t);if(!e){const s=t in Oa?Dd(this.palette,t):t in Fa?pd(this.palette,t):Td(this.palette,t);ee(s.root);const i=new W;i.add(s.root),e={sketch:s,mount:i,kind:t,lane:_r(t),view:new fs(s.root),anchored:Cr(t)},this.root.add(i),this.pool.set(t,e)}return e}start(t,e,s=!0){const i=this.acquire(t),o=Math.random(),n=i.lane==="shore",r=t==="whaleSpout"?-62:t==="mantaRay"?11.8:t==="flyingFish"?11.74:i.lane==="sky"?0:n?-14.6-o*9.4:13.18+o*2.14,l=i.lane==="sky"?15.6:t==="whaleSpout"?15.3:t==="plankton"?12:n?11.68:8.43,h=i.anchored?Pt:n?49:31.5;this.runs.push({...i,origin:e+h,age:0,length:l,x:r,variant:o,debug:s,exit:0}),this.root.visible=i.sketch.root.visible=!0,this.gap=3.66}options(t,e,s){const i=e.phase==="night",o=[];return t==="secret"?(o.push("openFrame"),e.unlocked&&o.push("artistBottle"),s==="clear"&&(e.phase==="sunset"&&o.push("whaleCloud"),i&&Nd(e.utc)&&o.push("lunarRail"),i&&e.starry&&e.unlocked&&o.push("stowaway"))):t==="rare"?(o.push("whaleSpout","sardines"),s==="clear"&&!i&&Math.random()<.28&&o.push("whaleShark")):t==="swim"?(o.push("mantaRay","oceanTurtle","flyingFish","otter"),i?o.push("jellies","plankton"):(s==="clear"||s==="cloudy")&&o.push("seaLions")):o.push(...Tr(t==="float"?$i:so)),o.filter(n=>n!==this.previous[t]||o.length===1)}tick(t,e,s,i,o,n,r,l,h,c){const u=this.palette.u;u.uPlankton.value=u.uShoal.value.z=u.uLunarRail.value.y=0,this.gap-=t;for(const d of Tr(So))this.due[d]-=t;if(o&&u.uIce.value<.11&&this.gap<=0&&!this.playing)for(const d of["secret","rare","swim","shore","float"]){if(this.due[d]>0)continue;const f=this.options(d,i,s).filter(p=>{const g=_r(p);if(this.runs.some(y=>y.kind===p))return!1;if(Cr(p)){const y=e+Pt;return i.remaining<Pt/K+4||i.clearance?.(y,g==="shore")===!1?!1:!this.runs.some(v=>v.anchored&&v.lane===g&&Math.abs(v.origin-y)<62)}return g==="near"?!n&&!this.near:g==="sky"?!r&&!this.sky:i.middle&&!this.shore});if(!f.length)continue;const m=Od(f);this.start(m,e,!1),this.previous[d]=m,this.due[d]=Ds(d);break}for(let d=this.runs.length-1;d>=0;d--){const f=this.runs[d],{sketch:m,lane:p,kind:g,length:y,x:v,variant:b}=f,w=f.age+=t,M=p==="shore"?49:31.5,k=p==="sky"?0:f.debug&&!f.anchored?w*K-M:e-f.origin,z=k+M,A=f.anchored?i.clearance?.(f.origin,p==="shore")===!1:p==="shore"&&!i.middle;if((f.exit>0||!f.debug&&(i.remaining<1.9||u.uIce.value>.29||A))&&(f.exit+=t),(f.anchored?k>=Pt:w>=y)||f.exit>=1.77){m.root.visible=!1,this.runs.splice(d,1);continue}const P=(f.anchored?Qi(Math.abs(k)):Pu(w,y))*(1-S(0,1.77,f.exit));if(f.view.select(f.anchored?Math.abs(k):0,c.detail,c.farDetail),f.anchored)f.view.coverage(P),m.root.visible=P>.001,i.path?i.path.mount(f.mount,k):f.mount.position.z=k,m.root.position.set(v,0,0),l.siteFrame(f.mount,k);else{const T=p==="sky"?0:Bd[g]??(p==="shore"?5.58:2.94);m.root.position.set(v,-(1-P)*T,k)}m.step({age:w,length:y,t:u.uTime.value,dt:t,distance:z,travel:e,x:v,z:k,variant:b,weight:P,u,ocean:l,effects:h,q:c}),f.anchored&&l.siteFrame()}}reset(){for(const e of this.runs)e.sketch.root.visible=!1;this.runs.length=0,this.gap=2.82;const t=this.palette.u;t.uPlankton.value=t.uShoal.value.z=t.uLunarRail.value.y=0}dispose(){for(const t of this.pool.values())t.sketch.dispose()}}const Ud={bottle:"漂流瓶",timber:"漂木与树桩",dolphins:"海豚追车",jet:"穿云客机",...Fd},$t=(a,t)=>a+Math.random()*(t-a);function qd(a){const t=new st({uniforms:{uDay:a.u.uDay,fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 n,eye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n,eye;
      uniform float uDay,fade;
      void main(){
        vec3 N=normalize(n);
        float rim=pow(1.-clamp(dot(N,normalize(eye)),0.,1.),2.);
        float gleam=smoothstep(.89,.955,dot(N,normalize(vec3(.18,.72,.69))));
        vec3 color=mix(vec3(.047,.72,.62),vec3(.81,1.,1.),rim+gleam);
        gl_FragColor=vec4(color*(.39+.61*uDay),fade*min(.95,.33+.67*rim+gleam));
      }`}),e=ut("bottle",a,{outline:!1,shadow:!1});e.material=t,e.renderOrder=4;const s=ut("letter",a,{outline:!1});e.add(s),e.scale.setScalar(1.32);const i=ut("driftwood",a),o=ut("stump",a),n=new W,r=new W;r.add(e,i,o),n.add(r);const l=new fs(r);n.visible=!1;let h=0,c=0,u=0,d=0,f=0,m=!1;return{group:n,glass:t,get near(){return n.visible&&Math.abs(n.position.z)<56},start(p,g,y){h=g+Pt,m=y,c=f=0,u=$t(-.8,.8),d=$t(16.3,19.4),e.visible=p,i.visible=o.visible=!p,n.visible=!0},tick(p,g,y,v,b){c+=p;const w=g-h;if((f>0||!m&&(b.remaining<1.9||a.u.uIce.value>.29||b.clearance?.(h,!1)===!1))&&(f+=p),w>=Pt||f>=1.77){n.visible=!1;return}const M=Qi(Math.abs(w))*(1-S(0,1.77,f));l.coverage(M),l.select(Math.abs(w),v.detail,v.farDetail),r.visible=M>.001,t.uniforms.fade.value=M,b.path?b.path.mount(n,w):n.position.z=w;const k=d+.31*Math.sin(c+u);r.position.set(k,.071*Math.sin(2.44*c+u),0),y.siteFrame(n,w),e.visible?(e.position.y=.085,e.rotation.set(-.22+.16*Math.sin(3.1*c),u+.18*Math.cos(.94*c),.22*Math.cos(2*c)),y.ring(k,w,.32,.64*M)):(i.position.set(-.82,-.018,2.6),i.rotation.set(.094*Math.cos(2*c),u-.35,.08*Math.sin(2.37*c)),o.position.set(1.21,-.124-.083*Math.cos(2*c),-2.4),o.rotation.set(.093*Math.sin(c),-u,.132+.09*Math.cos(1.4*c)),y.ring(k-.82,w+2.6,.54,.61*M),y.ring(k+1.21,w-2.4,.81,.78*M)),y.siteFrame()}}}function Vd(a){const t=ut("porpoise",a,{outline:!1}).geometry,e=t.getAttribute("position"),s=new Uint16Array(e.count*4),i=new Float32Array(e.count*4),o=[-1.1,-.4,.29,.96,1.49];for(let h=0;h<e.count;h++){const c=e.getZ(h);let u=0;for(;u<o.length-2&&c>o[u+1];)u++;const d=S(o[u],o[u+1],c);s[h*4]=u,s[h*4+1]=u+1,i[h*4]=1-d,i[h*4+1]=d}t.setAttribute("skinIndex",new dt(s,4)),t.setAttribute("skinWeight",new dt(i,4));const n=new W;n.visible=!1;const r=Array.from({length:5},(h,c)=>{const u=new W,d=o.map((m,p)=>{const g=new ga;return g.position.z=m-(p?o[p-1]:0),g});d.forEach((m,p)=>(p?d[p-1]:u).add(m)),u.updateMatrixWorld(!0);const f=new xa(d);for(const m of[!1,!0]){const p=new ya(t,m?a.materials.ink:a.materials.paint);p.name=m?"轮廓":"海豚",p.frustumCulled=!1,p.bind(f,new J),m?p.renderOrder=1:p.layers.enable(ds),u.add(p)}return n.add(u),u.scale.setScalar([1,.89,.73,.95,.84][c]),{root:u,skeleton:f,bones:d,phase:0,period:0,lastY:-1,crest:0}});let l=0;return{group:n,start(h){n.visible=!0,l=h?2.75:0;for(const[c,u]of r.entries())u.phase=c*.97+$t(-.31,.31),u.period=$t(2.35,3.04),u.crest=$t(1.52,2.27)*u.root.scale.x,u.lastY=NaN},tick(h,c,u,d,f){if(l+=h,l>13){n.visible=!1;return}const m=S(0,1.81,l)*(1-S(10.14,12.8,l));for(let p=0;p<r.length;p++){const g=r[p],y=g.root;if(y.visible=p<3+Math.min(f.detail,2),!y.visible)continue;const v=q*l/g.period-g.phase,b=15.86+1.35*p+.49*Math.sin(.93*l+g.phase),w=26-5.21*l+p%3*4.85+Math.sin(v*.5)*.24,M=-1.85+m*((g.crest+.64)*Math.cos(v)+1.21),k=-m*(g.crest+.64)*Math.sin(v)*q/g.period;y.position.set(b,M,w),y.rotation.set(Math.atan2(k,K+5.21),-.036*Math.cos(.93*l+g.phase),.135*Math.sin(v+.7),"YXZ"),g.bones.forEach((z,A)=>{const P=(1-S(-.48,.7,M))*.78+.22;z.rotation.x=.041*A*Math.sin(v-.46*A)+P*.093*A*Math.sin(v*3-.92*A)}),g.lastY*M<0&&f.particles>0&&d.splash(b,w+(k>0?.82:-.86),c,k>0?.22:.36,1,k>0?1:-1),g.lastY=M,Math.abs(M)<.77&&u.ring(b,w,.63+.23*Math.sin(v),.89)}},dispose(){for(const h of r)h.skeleton.dispose()}}}function jd(a){const t=new W,e=ut("egretJet",a,{outline:!1,shadow:!1});t.visible=!1,e.scale.setScalar(.5),t.add(e);const s=new C,i=new C,o=new st({transparent:!0,depthWrite:!1,uniforms:{day:a.u.uDay,age:{value:0}},vertexShader:`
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
      }`}),n=new ii(.94,.15,69,9,1,!0);for(const h of[-1,1]){const c=new Q(n,o);c.position.set(h*5.931,-2.246,33.33),c.rotation.x=Math.PI/2,e.add(c)}let r=0,l=0;return{group:t,start(h,c){return c!=="clear"&&c!=="cloudy"||!h.launchPoint(s)?!1:(t.visible=!0,r=l=0,e.position.copy(s),o.uniforms.age.value=0,i.set(j((-s.x-57)*.092,11,23),1.23,-$t(34,40)),!0)},tick(h,c){r+=h,(c||l>0)&&(l+=h);const u=S(0,2.28,l);if(e.position.copy(s).addScaledVector(i,r),e.position.y+=117*u,e.position.z-=154*u,e.position.z<-313||e.position.x>-32||l>2.33){t.visible=!1;return}e.rotation.set(Math.atan2(i.y,Math.hypot(i.x,i.z)),-Math.atan2(i.x,-i.z),.17*Math.sin(.62*r-.57),"YXZ"),e.rotation.x+=.39*u,o.uniforms.age.value=(r+.12)*(1-S(.3,1.69,l))},dispose(){o.dispose()}}}class Hd{constructor(t){x(this,"root",new W);x(this,"life");x(this,"floats");x(this,"pod");x(this,"jet");x(this,"selectDetail");x(this,"floatIn",$t(6,11));x(this,"podIn",$t(20,40));x(this,"jetIn",$t(34,62));x(this,"nextBottle",Math.random()<.5);this.palette=t,this.life=new Wd(t),this.floats=qd(t),this.pod=Vd(t),this.jet=jd(t),this.root.name="沿途偶遇",this.root.add(this.floats.group,this.pod.group,this.jet.group,this.life.root),ee(this.root);const e=Oe(this.pod.group),s=Oe(this.jet.group);this.selectDetail=i=>{e(i),s(i)}}get middle(){return this.life.shore}reset(){for(const t of this.root.children)t.visible=!1;this.life.reset(),this.life.root.visible=!0,this.floatIn=$t(13,28),this.podIn=$t(20,40),this.jetIn=$t(34,62)}show(t,e,s,i){if(t==="jet"){if(!this.jet.start(s,i))return!1;this.life.reset(),this.floats.group.visible=this.pod.group.visible=!1,this.jetIn=$t(80,149)}else this.reset(),t==="dolphins"?this.pod.start(!0):t==="bottle"||t==="timber"?this.floats.start(t==="bottle",e,!0):this.life.start(t,e);return!0}update(t,e,s,i,o,n,r,l,h){this.selectDetail(l.detail);const c=this.palette.u,u=c.uIce.value<.15,d=e==="clear"||e==="cloudy";this.life.tick(t,s,e,h,i,this.floats.near||this.pod.group.visible,this.jet.group.visible,n,r,l),this.floatIn-=t,this.podIn-=t,this.jetIn-=t,i&&!this.life.playing&&!this.life.near&&!this.life.sky&&!this.floats.near&&!this.pod.group.visible&&!this.jet.group.visible&&(this.podIn<=0&&u&&c.uRain.value+c.uSnow.value<.32?(this.pod.start(!1),this.podIn=$t(59,104)):this.jetIn<=0&&d&&c.uDeck.value<.18?this.jetIn=this.jet.start(o,e)?$t(80,149):8:this.floatIn<=0&&u&&!this.floats.group.visible&&h.remaining>Pt/K+4&&h.clearance?.(s+Pt,!1)!==!1&&(this.floats.start(this.nextBottle,s,!1),this.nextBottle=!this.nextBottle,this.floatIn=$t(27,51))),this.floats.group.visible&&this.floats.tick(t,s,n,l,h),this.pod.group.visible&&this.pod.tick(t,s,n,r,l),this.jet.group.visible&&this.jet.tick(t,!d||h.remaining<2.55)}dispose(){this.life.dispose(),this.floats.glass.dispose(),this.jet.dispose(),this.pod.dispose()}}const Ph={gate:"海上鸟居",boats:"渔船群",ruins:"半沉遗迹",lighthouse:"白岬灯塔",mart:"海上便利店",cruise:"白浪号邮轮",wreck:"废弃旧电车"},Th={gate:12,boats:12,ruins:12,lighthouse:11,mart:12,cruise:42,wreck:16};function $d(a){const t=new W,e=[];t.add(ut("gate",a,{outline:!1})),t.position.set(-31.2,0,0),De(t,"gate"),t.rotation.y=2.055;for(const s of[-1,1])for(const i of[-2.029,0,2.029]){const o=new C(4.479*s,0,i).applyQuaternion(t.quaternion).add(t.position);e.push([o.x,o.z,i?.29:.68])}return{group:t,contacts:e}}function Gd(a,t){const e=new W,s=[],i=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],o=Math.floor(t()*3);return i.forEach(([n,r,l],h)=>{const c="boat"+(h+o)%3,u=new W,d=Kl(a,[16729372,16762706,15614790][h],.923,!1);d.position.set(0,4.529,di(c).flagZ),u.add(ut(c,a,{outline:!1}),d),u.position.set(n,r,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const m of[-1.89,0,1.89])s.push([n+Math.sin(u.rotation.y)*m*f,l+Math.cos(u.rotation.y)*m*f,(m?.947:1.154)*f]);u.updateMatrix(),De(e,"boat"+(h+o)%3,u.matrix),e.add(u)}),{group:e,contacts:s,update:_h(e)}}function _h(a){return t=>a.children.forEach((e,s)=>{const i=1.215*t+e.position.x*.374-e.position.z*.283,o=.772*t+s*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(i)+.049*Math.sin(o),e.rotation.z=.047*Math.cos(i-.21)+.015*Math.cos(o+.42),e.rotation.x=.032*Math.sin(i+.834)+.014*Math.sin(o)})}function Xd(a,t){const e=new W,s=new F,i=new bt,o=[];for(let n=0;n<2;n++){const r=-21.211-n*6.201;s.box([r,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],_.SeaStone);const l=n?2:4;Be(e,r-.94,-9.28,r+.94,-8.232+l*4.116,7.29),Be(e,r-.94,-8.232+l*4.116,r+.94,9.28,3.21);for(let h=0;h<5;h++){const c=(h-2)*4.116,u=h<l,d=u?0:t()<.53?1:2;i.add("column"+d,[r,0,c],[1,u?1:.78+.425*t(),1],Math.PI/2),o.push([r,c,.857]),u&&i.add(h+1<l?"arch1":"arch0",[r,4.321,c+2.058],[1,1,1],Math.PI/2)}}for(let n=0;n<18;n++)s.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],_.SeaStone);return e.add(i.build(a,{name:"楔石回廊",outline:!1}),s.build(a,{streamed:!0,outline:!1})),{group:e,contacts:o}}function Zd(a,t,e){const s=new W,i=[],o=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(s.position.x=o,t==="mart"){De(s,"tideMart"),s.add(ut("tideMart",a,{outline:!1}));for(const r of[-1,1]){const l=ut("martDoor",a,{outline:!1});l.position.z=r*.572,l.name="入口"+r,s.add(l);for(let h=-2;h<=2;h++)i.push([o+(r>0?5.46:-4.5),h*4.25,.266])}const n=new bt().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);s.add(n.build(a,{outline:!1}))}else if(t==="lighthouse"){Be(s,-8,-8.14,7.2,7.22,2.02),Be(s,-2.45,-2.45,2.45,2.45,20.56),s.add(ut("beacon",a,{outline:!1}));for(let n=0;n<14;n++){const r=n*2*Math.PI/14;i.push([o+6.07*Math.cos(r),6.07*Math.sin(r),1.147])}}else if(t==="wreck"){const n=ut("oldBlue",a),r=e()<.5?-1:1;n.position.set(0,-1.91,0),n.rotation.set(r*.132,-.39-e()*.37,r*.283,"YXZ"),n.updateMatrix(),De(s,"oldBlue",n.matrix),s.add(n);const l=new F;for(const h of[-1,1]){const c=-h*9.6;l.rod([h*3.9,-3.77,c],[h*4.92,1.37,c+1.47],.146,8409146,8,_.SteelSkin),l.rod([h*4.92,1.37,c+1.47],[h*4.47,1.23,c-.92],.069,10245691),i.push([o+h*4.57,c+.94,.26])}for(let h=-3;h<=3;h++){const c=new C(1.66,1.57,h*2.32).applyQuaternion(n.quaternion);i.push([o+c.x,c.z,.636])}s.add(l.build(a,{streamed:!0,outline:!1}))}else{const n=ut("grandLiner",a,{outline:!1});n.rotation.y=Math.PI,n.updateMatrix(),De(s,"grandLiner",n.matrix,!0),s.add(n)}return{group:s,contacts:i}}function Ch(a,t,e){const s=tt(e),i=t==="gate"?$d(a):t==="boats"?Gd(a,s):t==="ruins"?Xd(a,s):Zd(a,t,s);return i.group.name=t,i}function Lr(a,t,e){const s=t.position.x;if(a==="boats")return _h(t);if(a==="mart"){const u=t.getObjectByName("入口1"),d=t.getObjectByName("入口-1");return(f,m,p)=>{const g=(f+7.8)%9,y=wt.smoothstep(g,1,1.74)*(1-wt.smoothstep(g,3.38,4.17));u.position.z=.572+y*1.069,d.position.z=-u.position.z;for(const v of[-1,0,1])p.light(s+5.47,m+v*4.98,4.94,1.064)}}if(a==="cruise")return(u,d,f)=>{t.position.z=8.3*Math.tanh((d+3.1)/43),t.position.y=.162*Math.sin(u*.862),t.rotation.z=.018*Math.sin(u*.724),t.rotation.x=.007*Math.cos(u*.961);const m=d+t.position.z;for(const p of[-1,1])for(let g=0;g<9;g++){const y=30-6.72*g;f.ring(s+p*(g===0?1.393:g===1?3.716:4.72),m+y,1.58,g<2?1.55:.72)}for(let p=-3;p<=3;p++)f.light(s+5.31,m+p*6.44,7.82,1.16)};if(a!=="lighthouse")return;const i=48,o=16.67,n=new st({uniforms:{uLit:e.u.uLit,rangeFade:{value:0}},transparent:!0,depthWrite:!1,side:je,blending:gs,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uLit,rangeFade;varying vec2 v;
      void main(){float light=pow(v.y,1.28)*(.056+.211*uLit);
        gl_FragColor=vec4(1.,.89,.61,rangeFade*light*smoothstep(.0,.24,uLit));}`}),r=new ii(.43,4.96,Math.hypot(i,o),32,1,!0);r.addEventListener("dispose",()=>n.dispose());const l=new Q(r,n);l.renderOrder=5,t.add(l);const h=new C(0,1,0),c=new C;return(u,d,f)=>{const m=u*.83+.147,p=Math.cos(m),g=Math.sin(m);if(l.position.set(p*i*.5,o*.5,g*i*.5),l.quaternion.setFromUnitVectors(h,c.set(-p*i,o,-g*i).normalize()),n.uniforms.rangeFade.value=1-wt.smoothstep(Math.abs(d),123,171),l.visible=e.u.uLit.value>.005&&n.uniforms.rangeFade.value>.001,l.visible){const y=t.parent,v=y?.rotation.y??0,b=Math.cos(v),w=Math.sin(v);e.u.uBeacon.value.set((y?.position.x??0)+b*s,(y?.position.z??d)-w*s,b*p+w*g,b*g-w*p)}f.light(s,d,9.25,.84)}}const Yd=`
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
`;class Kd{constructor(t){x(this,"target");x(this,"frame",{value:null});x(this,"motion",new ot);x(this,"center",new ot);x(this,"fade",{value:1});x(this,"a",new C);x(this,"b",new C);x(this,"material");x(this,"quad");this.u=t,this.material=new st({name:"Sea/NightExpress",depthTest:!1,depthWrite:!1,blending:Rn,uniforms:{uFrame:this.frame,uHarbor:t.uHarbor,uDay:t.uDay,uTime:t.uTime,uTraffic:t.uTraffic,uTrail:{value:this.motion},uCenter:{value:this.center},uFalloff:this.fade},vertexShader:"varying vec2 vUV;void main(){vUV=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Yd}),this.quad=new Vi(this.material)}draw(t,e,s){const i=this.u.uTraffic.value;if(i.z<.002&&this.u.uHarbor.value.y<.001){this.target&&(this.target.dispose(),this.target=void 0,this.frame.value=null),s();return}const o=this.u.uViewport.value;this.target||(this.target=new hs(o.x,o.y,{stencilBuffer:!1}),this.frame.value=this.target.texture),this.target.setSize(o.x,o.y);const n=wt.clamp(0,i.x-64,i.x);this.a.set(X,2.15,n).project(e),this.b.set(X,2.15,n+.324).project(e),this.motion.set(this.b.x-this.a.x,this.b.y-this.a.y).multiplyScalar(.5).clampLength(0,.018),this.center.set(this.a.x*.5+.5,this.a.y*.5+.5),this.fade.value=wt.clamp(106*this.motion.length(),.51,1.98);const r=t.getRenderTarget();t.setRenderTarget(this.target),s(),t.setRenderTarget(r),this.quad.render(t)}dispose(){this.target?.dispose(),this.material.dispose(),this.quad.dispose()}}const Jd={local:"绿色电车",express:"高速列车",phantom:"幽灵列车"},Rh={local:1,express:3,phantom:2.5},zo=7.48,Qd=3*Mt+Lt,Ao=3.4,Ei=K*Rh.phantom,wn=(Pt+_t+Ei*(Ao/2+1.07))/(K+Ei),tf=(a,t)=>a?t<.45?"local":t<.9?"express":"phantom":t<.6?"local":"express";class ef{constructor(t=Math.random){x(this,"kind");x(this,"motion",new Wn);x(this,"target");x(this,"head",-1e3);x(this,"port");x(this,"caller");x(this,"elapsed",0);x(this,"portClearance",0);x(this,"fraction");x(this,"requested");x(this,"frequency",1);x(this,"serial",0);this.random=t,this.fraction=t()}get selected(){return this.requested??this.kind}get nose(){return this.head+(this.kind==="express"?zo:0)}get tail(){return this.head-Qd-(this.kind==="express"?zo:0)}get distance(){return Math.max(0,-this.nose,this.tail)}get portExit(){return this.port?1-S(94,112,this.head):1}request(t){this.requested=t}clear(){this.port=void 0,this.caller=void 0,this.kind=this.target=this.requested=void 0,this.motion.reset(),this.head=-1e3}get interval(){const t=Co[this.frequency],e=t.min+this.fraction*(t.max-t.min);return this.port?Math.max(e,this.portClearance):e}get proximity(){return this.kind?S(-34,-6,this.head)*(1-S(67,104,this.head)):0}get nearStation(){return this.target&&this.kind!=="phantom"?1-this.motion.speed:0}get ghost(){return this.kind==="phantom"?S(-32,-4,this.head)*(1-S(67,104,this.head)):0}dispatch(t,e,s){this.serial++,this.portClearance=0,this.kind=t,this.elapsed=0,this.fraction=this.random();const i=t==="phantom",o=this.motion=new Wn(K*Rh[t],i?Ao:4,i?5:Ni,!i);this.target=void 0;for(const r of s){const l=e-r.anchor;l<-Pt||l>29||i!==!r.city||(!this.target||r.anchor>this.target.anchor)&&(this.target=r)}const n=Pt+(t==="express"?zo:0);if(o.travel=-e-n,this.target){const r=-this.target.anchor;o.travel=Math.min(o.travel,r+_t-o.rampDistance-1),o.book(r,!0)}this.head=o.travel+e}summon(t,e,s){let i=t.due,o=t.misses>=2;i&&!i.served&&t.misses===1&&i.at-e<4.9&&(i=t.docks[t.next+1],o=!0),this.dispatch("phantom",s,[]),this.port=t;const n=i?i.at-e:1/0;if(!i||i.served||n>(o?wn+9.75:wn+1.45)||n<4.9)return;const r=this.motion,l=Math.max(r.ramp+.08,n-1.07);r.travel=Math.min(-s-Pt,-i.anchor+_t-(l-r.ramp/2)*r.cruise),r.book(-i.anchor,!0,rs),this.caller=this.target=i,this.head=s+r.travel;const h=(-i.anchor+_t-r.travel)/Ei+1.5*Ao+rs,c=(112-this.head+(Ao+rs)*Ei)/(K+Ei);this.portClearance=Math.max(h,c)}get portFocus(){return this.caller?S(-29,1,this.head)*(1-S(43,77,this.head)):0}advance(t,e,s,i,o,n=0,r=!0){if(this.port!==o&&(this.port=o,this.caller=void 0,o&&this.kind&&this.kind!=="phantom")){const l=this.elapsed,h=this.fraction,c=this.head;this.dispatch("phantom",s,[]),this.head=c,this.motion.travel=c-s,this.elapsed=l,this.fraction=h}if((r||this.kind||o)&&(this.elapsed+=t),this.kind){this.motion.advance(t),this.head=s+this.motion.travel;const l=this.caller;l&&this.motion.phase==="dwell"?(l.served=!0,l.boarding=this.motion.dwell):l?.served&&(l.boarding=rs),(o?this.head>=112:this.tail>=Pt)&&this.motion.phase==="cruising"&&(this.clear(),this.port=o)}if(o){o.account(n);const l=o.misses>=2&&o.due&&o.due.at-n<=wn+.12;r&&!this.kind&&(l||this.elapsed>=this.interval)&&this.summon(o,n,s),this.requested=void 0;return}r&&(this.requested||!this.kind&&this.elapsed>=this.interval)&&(this.dispatch(this.requested??tf(e,this.random()),s,i),this.requested=void 0)}}const Lh=16120318,wi=2242640,os=1513769,Ih=1587086;function sf(a){const t=[[-zo,.07,.93,1.06],[-7.19,.63,.76,1.29],[-6.2,1.02,.56,1.51],[-4.2,1.29,.45,2.07],[-3.47,1.34,.42,2.5],[-2.25,1.4,.39,3.22],[-1.33,1.45,.37,3.58],[-.37,1.47,.34,3.75],[.14,1.48,.34,3.81]],e=[],s=[],i=12;for(const[n,[r,l,h,c]]of t.entries()){const u=d=>Math.sign(d)*Math.pow(Math.abs(d),.84-n*.064);for(let d=0;d<i;d++){const f=d*q/i;if(e.push(l*u(Math.cos(f)),(h+c+(c-h)*u(Math.sin(f)))/2,r),n){const m=(n-1)*i+d,p=(n-1)*i+(d+1)%i;s.push(m,p,m+i,p,p+i,m+i)}}}const o=new Dt;o.setAttribute("position",new Vt(e,3)),o.setIndex(s),a.add(o,Lh),a.oval([0,3.04,-2.55],[1.15,.215,1.47],2115430,9,[-.535,0,0],_.Pearl);for(const n of[-1,1])a.rod([n*.83,1.32,-6.62],[n*1.45,1.77,.18],.081,Ih,5),a.oval([n*.82,1.32,-5.87],[.206,.098,.423],14678783,6,[-.17,0,0],_.Lamp)}function of(a){a.rod([0,2.46,.65],[0,2.46,11.3],1.13,os,12,_.BlackIron);for(const t of[.73,2.14,6.28,9.43])a.rod([0,2.46,t],[0,2.46,t+.15],1.193,3421767,10,_.BlackIron);a.box([0,2.24,13.66],[2.97,3.12,5.39],os,.11,N,_.BlackIron),a.box([0,3.87,13.64],[3.13,.32,5.52],2631478,.12,N,_.BlackIron),a.rod([0,3.28,2.176],[0,4.69,2.176],.387,os,9,_.BlackIron),a.rod([0,4.47,2.176],[0,4.77,2.176],.535,os,9,_.BlackIron),a.rod([0,3.21,7.28],[0,3.98,7.28],.514,os,8,_.BlackIron);for(const t of[4.351,6.441,8.531,10.621])a.rod([-1.23,.955,t],[1.23,.955,t],.946,2237236,10,_.BlackIron);for(const t of[11.98,13.48])a.box([0,2.91,t],[3.015,1.04,.87],16756804,0,N,_.Amber);a.box([0,1.02,8.2],[2.64,.35,16.3],os,0,N,_.BlackIron)}function Ir(a,t,e){const s=new F,i=t==="phantom",o=t==="express";if(i&&e)of(s);else{const n=i?os:Lh;if(s.box([0,o?2.06:2.24,8.2],[2.95,o?3.44:2.86,16.4],n,.19,N,i?_.BlackIron:_.Enamel),i){s.box([0,3.69,8.2],[3.03,.45,16.35],2106165,.157,N,_.BlackIron);for(let r=0;r<11;r++)s.box([0,2.6,1.394+r*1.363],[2.998,.951,.617],16757573,0,N,_.Amber)}else{s.box([0,1.79,8.2],[2.995,o?.236:.32,16.4],o?Ih:1424245,0,N,o?_.Paint:_.Livery),o&&s.box([0,1.58,8.2],[2.999,.066,16.4],3524073);for(let r=0;r<10;r++)s.box([0,2.6,.99+r*1.603],[2.99,1.01,r%4===1?.82:1.32],2442076,0,N,_.Window);for(const r of[2.55,7.68,13.46])s.box([0,3.84,r],[1.85,.364,1.98],12833243,0,N,_.Roof);if(s.rod([0,3.83,4.35],[0,4.89,5.19],.068,wi,6),s.rod([0,4.89,5.19],[0,5.73,4.35],.063,wi,6),s.rod([-1,5.73,4.35],[1,5.73,4.35],.055,wi,6),e&&o&&sf(s),e&&!o){s.box([0,2.72,-.012],[2.77,1.63,.21],wi),s.box([0,1.77,-.041],[2.91,.32,.15],1424245,0,N,_.Livery);for(const r of[-1,1])s.box([r*.99,1.329,-.07],[.437,.222,.143],16447178,0,N,_.Lamp)}}}s.box([0,.578,8.2],[2.41,.418,15.89],wi);for(const n of[2.82,13.58])s.box([0,.349,n],[2.45,.623,3.1],os);return(!e||!i)&&s.box([0,2.063,16.61],[2.63,2.53,.46],3685963),s.build(a,{name:"远车剪影",streamed:!0,outline:!1,shadow:!1})}function nf(a,t){const e=new W,s=Ir(a,t,!0),i=Ir(a,t,!1),o=[s,i,i.clone(),t==="phantom"?i.clone():s.clone()];return e.name="远处对向列车",o.forEach((n,r)=>{const l=r===3&&t!=="phantom";n.position.z=r*Mt+(l?Lt:0),l&&(n.scale.z=-1),e.add(n)}),{root:e,align(n,r){for(let l=0;l<o.length;l++)n.alignCar(o[l],l,r,!0)}}}function af(a){const t=new W;t.name="钟楼号 · 夜行列车";const e=ut("nightEngine",a),s=ut("nightCoach",a),i=new W;i.add(e),t.add(i);const o=[i];for(let d=1;d<4;d++){const f=s.clone();f.position.z=d*Mt,o.push(f),t.add(f)}const n=ut("nightWheel",a,{outline:!1}),r=Array.from({length:4},(d,f)=>{const m=n.clone();return m.position.set(0,.955,4.351+f*2.09),i.add(m),m}),l=new F,h=new F;for(const d of[-1,1]){l.box([d*1.237,0,3.135],[.097,.139,6.337],5595507,.018,N,_.BlackIron),l.box([d*1.288,0,3.135],[.012,.045,6.119],1909548,0,N,_.BlackIron);for(let f=0;f<4;f++){const m=f*2.09;l.rod([d*1.186,0,m],[d*1.319,0,m],.136,3883855,12,_.BlackIron),l.rod([d*1.32,0,m],[d*1.349,0,m],.064,7570581,6,_.BlackIron)}h.box([d*1.367,0,-1.481],[.062,.124,2.962],6977154,.014,N,_.BlackIron),h.rod([d*1.308,0,0],[d*1.436,0,0],.169,5464955,12,_.BlackIron),h.rod([d*1.356,0,-2.96],[d*1.414,0,-2.96],.114,3423045,10,_.BlackIron)}const c=l.build(a,{outline:!1,name:"偏心销联动杆"}),u=h.build(a,{outline:!1,name:"十字头主连杆"});return i.add(c,u),{root:t,setDetail:Oe(t),update(d,f,m=0){f&&o.forEach((v,b)=>f.alignCar(v,b,m,!0));const p=-(d/.955)%q;for(const v of r)v.rotation.x=p;const g=.955+.372*Math.cos(p),y=4.351+.372*Math.sin(p);c.position.set(0,g,y),u.position.set(0,g,y+2.09),u.rotation.x=Math.asin((.785-g)/2.962)}}}const rf=`
${Aa}
varying vec3 vN,vLocal;
varying float vRange;
attribute float aOpacity;
varying float vOpacity;
void main(){
  vN=normalize(mat3(instanceMatrix)*normal);
  vLocal=position;
  vOpacity=aOpacity;
  vec4 world=instanceMatrix*vec4(position,1.);
  if(uBent>.5)world.xyz=railWarp(world.xyz,trackAt(world.z));
  vRange=distance(cameraPosition,world.xyz);
  gl_Position=projectionMatrix*viewMatrix*world;
}
`,lf=`
varying vec3 vN,vLocal;
varying float vOpacity;
uniform vec3 uLight;
uniform float uDay;
uniform vec2 uHarbor;
uniform float uSmokeAlpha;
varying float vRange;
void main() {
  float d=dot(normalize(vN),uLight)*.39+vN.y*.51+.06*sin(vLocal.z*9.+vLocal.x*4.);
  float band=.44*smoothstep(-.16,-.09,d)+.56*smoothstep(.43,.51,d);
  vec3 coal=mix(vec3(.027,.033,.057),vec3(.212,.236,.282),band);
  if (vOpacity<0.) {
    float edge=abs(dot(normalize(vN),normalize(vec3(1.,.33,.07))));
    gl_FragColor=vec4(mix(vec3(.217,.326,.469),vec3(.556,.691,.822),band),-vOpacity*(.28+.72*edge));
  } else gl_FragColor=vec4(coal*(.73+.27*uDay),vOpacity);
  gl_FragColor.a*=uSmokeAlpha*(1.-uHarbor.x*smoothstep(12.,50.,vRange));
}
`;class hf{constructor(t){x(this,"material");x(this,"opacity",new We(new Float32Array(272),1));x(this,"mesh");x(this,"pose",new Zt);x(this,"time",0);x(this,"id",0);x(this,"pulses",Array.from({length:80},()=>({age:100,z:0,flowX:0,flowZ:0,seed:0,speed:0})));this.u=t;const e=new Yi(1,2),s=e.getAttribute("position");for(let i=0;i<s.count;i++){const o=s.getX(i),n=s.getY(i),r=s.getZ(i),l=1+.115*Math.sin(o*4.7+r*3.6)*Math.sin(n*5.43+o*2.61)+.066*Math.cos(n*6-r*5);s.setXYZ(i,o*l,n*l,r*l)}e.setAttribute("aOpacity",this.opacity.setUsage(mt)),this.material=new st({vertexShader:rf,fragmentShader:lf,uniforms:{...t,uSmokeAlpha:{value:1}},transparent:!0,depthWrite:!1}),this.mesh=new lt(e,this.material,272),this.mesh.name="钟楼号 · 烟囱排烟",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.visible=!1,this.mesh.renderOrder=5}reset(){for(const t of this.pulses)t.age=100;this.time=0,this.mesh.visible=!1}update(t,e,s,i,o,n,r=!1,l=1){this.material.uniforms.uSmokeAlpha.value=l;const h=r?0:X,c=r?-1:1,u=this.u.uFlow.value,d=(.133-.076*i)/Math.min(1.14,.86+.14*n);this.time+=t;for(const p of this.pulses)p.age+=t;for(;this.time>=d;){this.time-=d;const p=this.pulses[this.id++%this.pulses.length];p.age=this.time,p.seed=this.id*2.39996,p.z=s-e-c*(2.176+p.age*o*i),p.flowX=u.x,p.flowZ=u.y,p.speed=i}const f=this.pose;let m=0;for(const p of this.pulses){const g=p.age;if(g>=3.96)continue;const y=1-Math.exp(-g*1.76),v=4.69+1.83*g+.89*y,b=h+(u.x-p.flowX)*.27+.42*y*Math.sin(p.seed+g),w=e+p.z+(u.y-p.flowZ)*.27+c*p.speed*1.62*y,M=(.316+1.07*y+.364*g)*(.95+.117*Math.sin(p.seed));for(let k=0;k<(n<.5?1:n<1?2:3);k++){const z=p.seed+k*2.113+g*.64,A=M*(k?.661:1);f.position.set(b+.74*A*k*Math.cos(z),v+.24*A*k*Math.sin(z),w+.65*A*k*Math.sin(z)),f.rotation.set(.56*g,z,.26*z),f.scale.set(A,.91*A,1.24*A),f.updateMatrix(),this.opacity.setX(m,.86*(1-S(.92,3.96,g))),this.mesh.setMatrixAt(m++,f.matrix)}}if(i>.02&&n>0)for(let p=0;p<32;p++){const g=(this.u.uTime.value*.717+p*.618034)%1,y=p%2?1:-1,v=.24+.57*g;f.position.set(h+y*(1.35+g*.92),.26+.49*g,s-c*(2.14+17*g)),f.scale.set(v,.365*v,v*1.97),f.rotation.set(.06*Math.cos(p),.12*Math.sin(p),.034*Math.cos(p*.16)),f.updateMatrix(),this.opacity.setX(m,-.231*i*Math.sin(Math.PI*g)),this.mesh.setMatrixAt(m++,f.matrix)}this.mesh.count=m,this.mesh.visible=m>0,this.mesh.instanceMatrix.needsUpdate=this.opacity.needsUpdate=!0}dispose(){this.material.dispose()}}const ws=144,cf={wait:5.74,sit:6.41,read:6.82,phone:5.07,driver:6.07,wave:3.81,chat:4.62,rain:4.32,doze:7.31,look:5.64,strap:4.7,watch:6.85,shade:8.4,point:6.2,stretch:9.8,bow:5.8,relax:10.4,adjust:7.32},Ae=new C(1,0,0),Er=new C(0,0,1),oa=new C(0,1,0);class uf{constructor(t){x(this,"clips");x(this,"chain");x(this,"q",new qt);x(this,"next",new qt);x(this,"target",new qt);x(this,"poseAngle",new hi);x(this,"pivot",new C);x(this,"inverse",new J);x(this,"stride");this.skin=t,this.clips=Object.fromEntries(t.clips.map((e,s)=>[e,s*t.frames])),this.stride=1+4*t.bones.length,this.chain=t.bones.map(({at:e,parent:s})=>{const i=new C(...e),o=i.clone();return s>=0&&o.sub(new C(...t.bones[s].at)),{parent:s,local:o,rest:i,absolute:new J}})}sample(t,e,s,i){const o=this.skin.keys;return i.fromArray(o,t).slerp(this.next.fromArray(o,e),s).normalize()}pose(t,e,s,i,o,n,r,l,h,c,u){const{frames:d,keys:f}=this.skin,m=.86+e.seed*.28,p=ft(i*m/cf[s]+e.seed,1)*d,g=(this.clips[s]+Math.floor(p))*this.stride,y=(this.clips[s]+(Math.floor(p)+1)%d)*this.stride,v=p%1,b=(this.clips.wait+Math.floor(p))*this.stride,w=(this.clips.wait+(Math.floor(p)+1)%d)*this.stride,M=ft(o/(1.04*e.scale),1)*d,k=(this.clips.walk+Math.floor(M))*this.stride,z=(this.clips.walk+(Math.floor(M)+1)%d)*this.stride,A=M%1,P=(f[g]*(1-v)+f[y]*v)*(1-n)+(f[k]*(1-A)+f[z]*A)*n;for(let T=0;T<this.chain.length;T++){const R=this.chain[T],L=1+T*4,I=this.sample(g+L,y+L,v,this.q);if(h<1&&I.slerp(this.sample(b+L,w+L,v,this.target),1-h),n>0&&I.slerp(this.sample(k+L,z+L,A,this.target),n),(T===1||T===2)&&l){const U=l*(.84+.29*e.seed)*(T===1?.107:-.026);I.multiply(this.target.setFromAxisAngle(Ae,U*Math.cos(u))),I.multiply(this.target.setFromAxisAngle(Er,U*Math.sin(u)))}if(T===1&&c>0&&I.multiply(this.target.setFromAxisAngle(oa,-.423*c)),T===2&&c>0&&(I.multiply(this.target.setFromAxisAngle(oa,-1.057*c)),I.multiply(this.target.setFromAxisAngle(Ae,-.316*c))),e.role==="photograph"&&s==="phone"){const U=.5+.5*Math.sin(i*1.467+e.seed*q),V=S(.06,.76,U);T===2&&I.multiply(this.target.setFromAxisAngle(Ae,-.48*V)),(T===3||T===6)&&(this.target.setFromEuler(this.poseAngle.set(-1.162,0,(T===3?-1:1)*.156)),I.slerp(this.target,V)),(T===4||T===7)&&(this.target.setFromEuler(this.poseAngle.set(-1.108,0,(T===4?1:-1)*.753)),I.slerp(this.target,V))}if(e.role==="pet"&&s!=="rain"){const U=(e.attention??1)*(.79+.145*Math.sin(i*2.325));(T===1||T===2)&&I.multiply(this.target.setFromAxisAngle(Ae,U*(T===1?.803:.359))),T===3&&I.multiply(this.target.setFromAxisAngle(Ae,(-.424+.217*Math.sin(i*4))*U)),T===4&&I.multiply(this.target.setFromAxisAngle(Ae,-.341*U)),(T===9||T===12)&&I.multiply(this.target.setFromAxisAngle(Ae,-.399*U)),(T===10||T===13)&&I.multiply(this.target.setFromAxisAngle(Ae,.819*U)),(T===11||T===14)&&I.multiply(this.target.setFromAxisAngle(Ae,-.421*U))}if(e.role==="child"&&T===2&&I.multiply(this.target.setFromAxisAngle(Ae,-.226)),T>=15){const U=Math.sin(i*3.23+T*.94+e.seed*q);I.multiply(this.target.setFromAxisAngle(Er,r*(.39+.15*U)))}this.pivot.copy(R.local),T===0&&(this.pivot.y+=P-(e.role==="pet"&&s!=="rain"?.051*(e.attention??1):0));const D=R.absolute.makeRotationFromQuaternion(I).setPosition(this.pivot);R.parent>=0&&D.premultiply(this.chain[R.parent].absolute);const B=R.rest;this.inverse.makeTranslation(-B.x,-B.y,-B.z).premultiply(D).toArray(t,T*16)}}}class df{constructor(t){x(this,"group",new W);x(this,"frame");x(this,"library");x(this,"boneFloats");x(this,"matrices");x(this,"map");x(this,"actors",new WeakMap);x(this,"used",0);x(this,"batches",new Map);x(this,"props",new Map);x(this,"shapes",new Map);x(this,"body");x(this,"outline");x(this,"spirit");x(this,"spiritInk");x(this,"frustum",new Zi);x(this,"probe",new ke);x(this,"vp",new J);x(this,"camera",new C);x(this,"propAngle",new hi);x(this,"hand",new J);x(this,"arm",new J);x(this,"rotation",new qt);x(this,"scale",new C);x(this,"palm",new C);x(this,"other",new C);x(this,"point",new C);x(this,"transform",new J);x(this,"time",0);x(this,"quality",0);x(this,"inkEnabled",!0);this.palette=t,this.group.name="同乘者";const{geometry:e,skin:s}=$n("guest0");this.shapes.set("guest0",e),this.library=new uf(s),this.boneFloats=s.bones.length*16,this.matrices=new Float32Array(ws*this.boneFloats),this.map=new Xo(this.matrices,this.boneFloats/4,ws,ca,ua),this.map.internalFormat="RGBA32F",this.body=t.rider(),this.spirit=t.rider(),this.spirit.defines.SPIRIT=1,this.spirit.transparent=!0,this.spirit.name="Sea/HarborRider",this.outline=t.rider(!0),this.spiritInk=t.rider(!0),this.spiritInk.defines.SPIRIT_INK=1,this.spiritInk.transparent=!0,this.spiritInk.depthWrite=!1,this.spiritInk.name="Sea/HarborRiderInk"}batch(t,e){const s=t>=12,i=s&&t<16,o=s?"spirit"+(t-12):(e<1?"far":"guest")+t,n=o+":"+e,r=this.batches.get(n);if(r)return r;const l=this.shapes.get(o)??$n(o).geometry;this.shapes.set(o,l);const h=new Dt;for(const f of["position","normal","inkNormal","tint"])h.setAttribute(f,l.getAttribute(f));if(!l.hasAttribute("aRig")){const f=l.getAttribute("skinIndex"),m=l.getAttribute("skinWeight"),p=new dt(new Float32Array(4*f.count),4);for(let g=0;g<f.count;g++)p.setXYZW(g,f.getX(g),f.getY(g),m.getY(g),0);l.setAttribute("aRig",p)}h.setAttribute("aRig",l.getAttribute("aRig")),h.setIndex(l.index),h.setDrawRange(0,l.userData.cuts[e===2?3:0]);const c=new We(new Float32Array(4*ws),4).setUsage(mt);h.setAttribute("aRider",c);const u=new lt(h,i?this.spirit:this.body,ws);i&&(u.renderOrder=5),u.name=n,u.instanceMatrix.setUsage(mt),u.count=0,u.frustumCulled=!1,u.layers.enable(us),e>0&&!i&&u.layers.enable(Ul),this.group.add(u);const d={mesh:u,data:c};if(e===2){const f=new lt(h,i?this.spiritInk:this.outline,ws);f.instanceMatrix=u.instanceMatrix,f.frustumCulled=!1,f.renderOrder=i?6:1,f.name="人物线稿",d.ink=f,this.group.add(f)}return this.batches.set(n,d),d}begin(t,e,s,i){this.used=0,this.time=e,this.quality=s,this.inkEnabled=i,this.camera.copy(t.position),this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const o of this.batches.values())o.mesh.count=0;for(const o of this.props.values())o.count=0}accessory(t,e,s,i){const o=t==="rain",n=o?"umbrella"+Math.floor(e.seed*3):t==="read"?"book":"phone";let r=this.props.get(n);if(!r){const l=ut(n,this.palette,{outline:!1});r=new lt(l.geometry,l.material,ws),r.layers.mask=l.layers.mask,r.layers.enable(us),r.frustumCulled=!1,r.name=n,r.count=0,r.instanceMatrix.setUsage(mt),this.props.set(n,r),this.group.add(r)}if(this.palm.set(-.222,.729,.006).applyMatrix4(this.arm.fromArray(s,80)),this.other.set(.222,.729,.006).applyMatrix4(this.arm.fromArray(s,128)),o?this.palm.copy(this.other):t==="read"&&this.palm.lerp(this.other,.5),this.hand.makeRotationX(o?-.128:-.413),e.role==="photograph"&&t==="phone"){const l=S(.06,.76,.5+.5*Math.sin(this.time*1.467+e.seed*q));this.palm.lerp(this.other,.5*l),this.hand.makeRotationFromEuler(this.propAngle.set(-.412+.334*l,0,l*1.57))}if(o){const l=S(.42,.94,i),h=this.palette.u.uWind.value;this.hand.multiply(this.arm.makeRotationZ(.037*Math.sin(this.time*1.58+e.seed*q)+h.x*.009)),this.hand.scale(this.scale.set(.035+.965*l,.32+.68*i,.035+.965*l))}this.hand.setPosition(this.palm).premultiply(this.transform),r.setMatrixAt(r.count++,this.hand)}draw(t,e,s,i,o,n,r=t.activity,l=0,h=0,c,u=0,d=0){if(this.used>=ws||(this.probe.center.set(e,s+.86,i),c&&this.probe.center.applyMatrix4(c),this.frame&&this.probe.center.applyMatrix4(this.frame),this.probe.radius=r==="rain"?1.68:1.23,!this.frustum.intersectsSphere(this.probe)))return;const f=this.camera.distanceTo(this.probe.center);if(f>(t.style>=12?52:105))return;const m=f>(this.quality===0?25:48+this.quality*6)?0:f<(this.quality===0?10:19+this.quality*5)?2:1,p=ft(this.time+t.seed*6,8.26),g=r==="wave"?t.role==="child"?t.attention??1:S(.17,.92,p)*(1-S(3.62,4.44,p)):r==="rain"?S(.018,.143,this.palette.u.uRain.value):1,y=this.batch(t.style,m);let v=this.actors.get(t);if(v||(v={bones:new Float32Array(this.boneFloats),last:-1/0,action:r,inertia:0},this.actors.set(t,v)),m===2||h>0||v.action!==r||this.time-v.last>=(m===1?1/30:1/12)-1e-4){const M=this.palette.u.uWind.value,k=(M.x*Math.cos(o)-M.y*Math.sin(o))*.055*(1-n);v.inertia+=(u-v.inertia)*(1-Math.exp(-(this.time-v.last)*(4+5*t.seed))),this.library.pose(v.bones,t,r,this.time,l,h,k,v.inertia,g,d,o),v.last=this.time,v.action=r}const b=this.used++;this.matrices.set(v.bones,b*this.boneFloats);const w=y.mesh.count++;y.data.setXYZW(w,b,n,(t.seed-.5)*.211,Math.sin(t.seed*q)*.065),this.transform.compose(this.point.set(e,s,i),this.rotation.setFromAxisAngle(oa,o),this.scale.setScalar(t.scale)),c&&this.transform.premultiply(c),this.frame&&this.transform.premultiply(this.frame),y.mesh.setMatrixAt(w,this.transform),(r==="rain"||m&&(r==="phone"||r==="read"))&&this.accessory(r,t,v.bones,g)}end(){this.palette.u.uRiders.value=this.used?this.map:null,this.used&&(this.map.needsUpdate=!0);for(const{mesh:t,ink:e,data:s}of this.batches.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0,s.needsUpdate=!0),e&&(e.visible=t.visible&&this.inkEnabled,e.count=t.count);for(const t of this.props.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0)}dispose(){this.map.dispose(),this.palette.u.uRiders.value=null,this.outline.dispose(),this.spirit.dispose(),this.spiritInk.dispose(),this.body.dispose(),this.shapes.forEach(t=>t.dispose())}}const $e=Math.PI,Re=$e/2,uo=.893,Dr=1.074,ff=[1,5,6,9,11],Eh=[0,1,3,4,5,6,7,8,9,10,11],ti=(a,t="wait",e)=>{const s=["sit","read","doze","relax"].includes(t)?ff:Eh;return{activity:t,seed:a(),style:e??s[Math.floor(a()*s.length)],scale:.922+.092*a()}},bn=(a,t)=>a-.506*t.scale,Nr=(a,t,e)=>a+Math.atan2(Math.sin(t-a),Math.cos(t-a))*e,ue=(a,t)=>new C(a,0,t),Dh=[new Ke([ue(.07,0),ue(-1.28,0),ue(-1.925,0),ue(-2.46,-.17),ue(-2.73,-.72),ue(-2.74,-1.36)]),new Ke([ue(-2.782,1.207),ue(-2.682,.631),ue(-2.404,.178),ue(-1.937,0),ue(-1.28,0),ue(.07,0)])],pf=Dh.map(a=>a.getLength()),mf=["wait","look","phone","wave","watch","adjust","shade","stretch","point","bow"],Fr=["read","sit","relax","doze"],fo=(a,t)=>{for(let e=a.length-1;e>0;e--){const s=Math.floor(t()*(e+1));[a[e],a[s]]=[a[s],a[e]]}return a};function Or(a,t,e,s,i=!1){const o=[],n=[],r=[],l=w=>e?Math.abs(w-32.1)<3.86||Math.abs(w-57.37)<2.44:Math.abs(w)<4.95,h=(w,M)=>{if(o.some(k=>Math.hypot(w-k.x,M-k.z)<(k.seated?1.04:1.22)))return!1;if(e){if(w<-4.59&&[14.2,18.44,21.4,26,28.61,32.64,38.2,42.1,43.6,50.3,53.5,57.26,62.626,64.4,67.34].some(A=>Math.abs(M-A)<1.49))return!1;const k=(M+_t)%Mt,z=M+_t>=3*Mt?Lt-k:k;if(w>-3.35&&As.some(A=>Math.abs(z-A)<1.26))return!1}else if(s&&(w<-4.43&&Math.abs(M-1.406)<.94||w>-4.26&&M<-6.28||w<-4.18&&Math.abs(M-3.38)<.85)||w>-3.44&&As.some(k=>Math.abs(M-k+_t)<1.69)||Math.abs(M)<5&&Math.abs(w+3.99)<.77||w>-4.55&&M<-5.25&&M>-10.88||w<-4.45&&Math.abs(M)<4.86||M>4.08&&M<8.63&&w<-4.17||Math.abs(w+3.324)<.59&&[-3.25,0,4.155].some(k=>Math.abs(M-k)<.64)||w<-5.63&&Math.abs(M+6.42)<1.2)return!1;return!0};function c(w,M,k,z,A=!1){n.length||n.push(...fo([...Eh],a));const P=ti(a,z,A?void 0:n.pop());return o.push({x:w,z:M,yaw:k,actor:P,seated:A,roof:l(M)}),P}const d=fo((e?[18.44,32.64,43.6,57.26,67.34]:t===3?[1.406]:[1.406,-1.53]).flatMap(w=>[-.65,0,.65].map(M=>w+M)),a);if(s?.nap)for(let w=d.length-1;w>=0;w--)Math.abs(d[w]-1.406)<.73&&d.splice(w,1);const f=e?12:18,m=1+Math.floor(a()*(e?5:Math.min(d.length,4)));for(const w of d.slice(0,m))c(-5.435,w,Re,Fr[Math.floor(a()*Fr.length)],!0);if(!e){if(s&&a()<.74){const w=s.nap?c(-4.631,1.417,-Re,"wait"):c(-4.051,-7.18,2.03,"wait");w.role="pet",w.scale=.792}if(i||a()<.27){const w=c(-5.109,-10.182,-1.38,"phone");w.role="photograph"}if(a()<.58){const w=c(-3.342,.973,Re,"wave");w.role="child",w.scale=.639+.089*a()}}if(a()<.58){const w=e?-4.16:-3.87,M=e?23.5+a():9.22+a()*1.04;h(w,M)&&h(w,M+1.32)&&(c(w,M,.149,"chat").role="conversation",c(w,M+1.32,$e-.167,a()<.5?"bow":"chat").role="conversation")}for(let w=0;w<240&&o.length<f;w++){const M=e?12.5+a()*56.6:-12.86+a()*23.96,k=-2.74-a()*(e?2.58:3.18);if(!h(k,M))continue;r.length||r.push(...fo([...mf],a));const z=r.pop(),A=(z==="shade"||z==="point"?-Re:a()<.68?Re:a()<.5?0:$e)+(a()-.5)*1.55;c(k,M,A,z)}const p=fo(o,a),g=p.filter(w=>w.actor.role==="conversation"),y=p.filter(w=>w.actor.role&&w.actor.role!=="conversation"),v=p.filter(w=>!w.actor.role);return(a()<.5?[...g,...y]:[...y,...g]).concat(v)}class Br{constructor(t,e,s=!1,i=!1){x(this,"cat");x(this,"waiting");x(this,"boarders");x(this,"size");x(this,"phase");x(this,"wing");x(this,"foot");x(this,"stride");x(this,"pace");x(this,"age",-1);x(this,"leaving");const o=tt(t.seed^e);this.phase=o()*q,this.stride=2.58+o()*1.32,this.pace=(.89+o()*.52)/this.stride,this.size={village:5,town:8,metro:11}[t.kind]+Math.floor(o()*3),this.boarders=As.map(()=>ti(o)),s&&(this.cat=Bu(e,i)),this.waiting=Or(o,qo(t),!1,this.cat,s&&t.name==="白鸥浦"),this.wing=Or(o,qo(t),!0),this.foot=ti(o,"look")}}const vf=[[-1,4.645],[1,5.463],[-1,10.917],[1,13.264],[-1,6.171],[1,7.702],[-1,12.445],[1,10.209],[1,3.937],[-1,7.702],[-1,13.972],[1,11.737]];class Nh{constructor(t,e){x(this,"rig");x(this,"cabin",[]);x(this,"driver");x(this,"moving");x(this,"curvePos",new C);x(this,"tangent",new C);x(this,"rock",new J);x(this,"cabFrame",new J);x(this,"deckFrame",new J);x(this,"platforms",[]);x(this,"exchange");x(this,"time",0);x(this,"density",1);x(this,"opposite",new J().makeRotationY(Math.PI));this.palette=t,this.rig=e??new df(t);const s=tt(Math.floor(Math.random()*2147483646));this.driver=ti(s,"driver",2),this.moving=As.map(()=>ti(s));for(let i=0;i<4;i++)this.cabin.push(vf.map(([o,n],r)=>{const l=["read","sit","doze","sit","read","doze"][(r+i)%6];return{actor:ti(s,l),x:o*.995,z:n,facing:-o*Re}}))}reset(){this.exchange=void 0,this.platforms.length=0}startFrame(t,e,s){this.time=t,this.density=s,this.platforms.length=0;const i=this.exchange;i&&(i.age=e.dwell,e.dwell<0&&(i.age=Ni,this.moving=i.boarders,this.exchange=void 0))}platform(t,e,s,i){s>=0&&!t.leaving&&(this.exchange=t,t.leaving=this.moving,t.age=s),e>-147&&e<95&&this.platforms.push({people:t,z:e,frame:i})}carriage(t,e){const s=this.driver;this.cabFrame.multiplyMatrices(t[0].parent.matrix,t[0].matrix),this.rig.draw(s,-.825,bn(1.616,s),1.234,$e,1,"driver",0,0,this.cabFrame,.28*e.acceleration);const i=1-this.palette.u.uDay.value,o=Math.max(this.palette.u.uHarbor.value.x,this.palette.u.uOil.value.z);for(let n=0;n<t.length;n++){const r=t[n].parent;this.rock.multiplyMatrices(r.matrix,t[n].matrix);const l=r.matrix.elements[10]*e.acceleration,h=Math.min(this.cabin[n].length,Math.max(1,Math.round((6+n%3-3*i)*this.density)));for(let c=0;c<h;c++){const{actor:u,x:d,z:f,facing:m}=this.cabin[n][c],p=o*S(.095,.791,Math.cos(this.time*(.36+.133*u.seed)+u.seed*q))*(c%3===0?1:0);this.rig.draw(u,d,bn(1.615,u),f,m-.46*p,1,u.activity,0,0,this.rock,l*.43,p)}}this.exchange||this.moving.forEach((n,r)=>{const l=e.phase==="braking"?1-e.speed:0;this.rig.draw(n,.07,Dr,As[r],Re-$e*l,1,o>.04&&r===1?"look":"wait",0,0,this.cabFrame,e.acceleration)})}passage(t,e,s,i,o){const n=Number(i),r=Dh[n],l=(i?4.973:1.62)+.082*e,h=i?2.982:3.085,c=j((s-l)/h),u=.129,d=(c<u?c*c/(2*u):c>1-u?1-u-(1-c)**2/(2*u):c-.5*u)/(1-u),f=S(0,u,c)*(1-S(1-u,1,c)),m=r.getPointAt(d,this.curvePos),p=r.getTangentAt(d,this.tangent);let g=Math.atan2(p.x,p.z);g=Nr(i?Re:-Re,g,S(l-.53,l+.31,s)),g=Nr(g,i?Re:-$e*1.46,S(.87,1,c));const y=S(-1.87,-1.41,m.x);this.rig.draw(t,m.x,uo+(Dr-uo)*y,o+As[e]-_t+m.z,g,y,"wait",d*pf[n],f)}platformScene(t,e){t.age<Ni&&t.boarders.forEach((r,l)=>this.passage(r,l,t.age,!0,e)),t.leaving?.forEach((r,l)=>this.passage(r,l,t.age,!1,e));const s=this.palette.u.uRain.value>.02,i=1-this.palette.u.uDay.value,o=Math.min(18,Math.max(2,Math.round(t.size*this.density*(1-.43*i)))),n=this.time+t.phase;for(const r of[t.waiting,t.wing]){const l=Math.min(r.length,r===t.wing?Math.ceil(o*.7):o);for(let h=0;h<l;h++){const{x:c,z:u,yaw:d,actor:f,seated:m,roof:p}=r[h];if(f.role==="conversation"&&r.slice(0,l).filter(y=>y.actor.role==="conversation").length<2)continue;let g=f.activity;f.role==="child"&&(f.attention=S(-21,-2,e)*(1-S(13,35,e))),f.role==="pet"&&(f.attention=(1-(t.cat?.run??1))*Math.max(0,1-(t.cat?.shelter??0))),!m&&!p&&s?g="rain":g==="shade"&&(i>.37||p)&&(g="look"),this.rig.draw(f,c,m?bn(1.383,f):uo,e+u,d+(m?0:.085*Math.sin(n*.53+f.seed*q)),0,g)}}if(o>3){const r=n*t.pace,l=Math.sin(r);this.rig.draw(t.foot,-3.98,uo,e-t.stride*Math.cos(r),$e*(1-S(-.173,.173,l)),0,"look",t.stride*(2*Math.floor(r/$e)+1-Math.cos(r%$e)),S(.025,.24,Math.abs(l)))}}oppositeScene(t,e,s){if(!(this.density<=0)){this.opposite.setPosition(X,0,0);for(const{people:i,z:o,frame:n}of this.platforms)this.rig.frame=n?this.deckFrame.multiplyMatrices(n,this.opposite):this.opposite,this.platformScene(i,o);t&&(this.rig.frame=this.opposite.setPosition(X,0,s),this.carriage(t,e)),this.rig.frame=void 0}}draw(t,e,s,i,o,n){if(this.rig.begin(t,this.time,i,this.palette.materials.ink.visible),this.density>0){this.carriage(e,s);for(const{people:r,z:l,frame:h}of this.platforms)this.rig.frame=h,this.platformScene(r,l);this.rig.frame=void 0}o&&o.people.oppositeScene(o.shells,o.motion,o.head),n?.(this.rig),this.rig.end()}}class gf{constructor(t,e){x(this,"traffic",new ef);x(this,"people");x(this,"group",new W);x(this,"electric",{});x(this,"steam");x(this,"smoke");x(this,"layers",{});x(this,"active");x(this,"quality");x(this,"visibility",0);x(this,"ridersVisible",!1);x(this,"center",new C);x(this,"serial",0);x(this,"destination");x(this,"wave");x(this,"consist",new W);this.palette=t,this.people=new Nh(t,e.rig),this.smoke=new hf(t.u),this.wave=Jl(t),this.consist.rotation.y=Math.PI,this.consist.add(this.wave),this.group.add(this.consist,this.smoke.mesh)}reset(){this.traffic.clear(),this.people.reset(),this.smoke.reset(),this.consist.visible=this.ridersVisible=!1}update(t,e,s,i,o,n,r){var v;const l=this.traffic,{kind:h,head:c,motion:u}=l,d=this.palette.u;this.quality=n;const{nose:f,distance:m}=l,p=this.visibility=h?Qi(m)*l.portExit:0;if(this.ridersVisible=!1,d.uTraffic.value.set(c,u.speed*p,l.ghost,u.doors),d.uPassing.value.set(f,u.speed*p),this.consist.visible=p>.001,!h){this.smoke.mesh.visible&&this.smoke.reset();return}if(this.serial!==l.serial){if(this.serial=l.serial,this.destination=l.target?.city??i,this.smoke.reset(),this.active&&(this.active.root.visible=this.active.far.root.visible=!1),!this.layers[h]){const b=h==="phantom"?this.steam??(this.steam=af(this.palette)):(v=this.electric)[h]??(v[h]=Mh(this.palette,this.destination,h));b.root.traverse(M=>{M instanceof Q&&M.material===this.palette.materials.paint&&M.layers.enable(us)});const w=nf(this.palette,h);ee(w.root),this.consist.add(b.root,w.root),this.layers[h]={root:b.root,body:new fs(b.root,!0),far:w,silhouette:new fs(w.root)}}this.active=this.layers[h]}if(!this.consist.visible){this.smoke.mesh.visible=!1;return}if(this.consist.position.set(X,0,c),this.wave.position.set(0,-.146*(1-u.speed),c-f),r){this.active.far.align(r,c);const b=r.sample(f,X);this.wave.position.x=X-b.x,this.wave.position.z=c-b.z,this.wave.rotation.y=b.yaw}const g=1-S(65,110,Math.abs(f));this.wave.visible=g>.001&&u.speed>.015&&d.uPassage.value.x<.037,this.wave.scale.y=Math.max(.001,u.speed*g)*(h==="local"?1:1.29);const y=u.travel-s;if(h==="phantom"){this.steam.update(y,r,c);const b=n.particles*(1-.8*S(60+10*n.farDetail,170,m));this.smoke.update(t,e,c,u.speed,u.cruise,b,!1,p);for(let w=0;w<4;w++)o.light(X+1.37,c-14-16.8*w,1.47,.74)}else{this.electric[h].update(y,this.destination,t,u.speed,u.acceleration,u.doors,u.bridge,r,c);for(const w of[-1,1])o.light(X+w*.99,f-.3,1.52)}}draw(t){const e=this.active,s=this.quality;if(!e||!s||!this.consist.visible)return;const{root:i,body:o,far:n,silhouette:r}=e;let l=this.traffic.distance;if(l>0){n.root.updateWorldMatrix(!0,!0);for(const u of n.root.children)this.center.set(0,2,Lt/2).applyMatrix4(u.matrixWorld),l=Math.min(l,Math.max(0,this.center.distanceTo(t.position)-Lt/2))}const h=e1(l,s.farDetail),c=h*this.visibility;this.ridersVisible=h>.66,i.visible=c>.001,n.root.visible=this.visibility-c>.001,i.visible&&(o.coverage(c),o.select(l,s.detail,s.farDetail)),n.root.visible&&(r.coverage(this.visibility,c),r.select(l,s.detail,s.farDetail))}get riders(){const{kind:t,motion:e,head:s}=this.traffic,i=this.ridersVisible&&t&&t!=="phantom"?this.electric[t]?.shells:void 0;return{people:this.people,shells:i,motion:e,head:s}}dispose(){this.smoke.dispose()}}const ei=-150,Fh=`
${Pa}
uniform float uCascade;
uniform float uSide;
const float bottom = ${ei.toFixed(1)};
float mouth(float z,float t) {
  float span=riftWidth(z,uSide);
  float a=z-uSectionZ+uSide*103.;
  float fold=.62*sin(a*1.45+t*3.2)+.42*cos(.76*a+t*2.3)+.33*sin(a*2.95-t*5.);
  float ridge=(1.65+fold)*smoothstep(.0,.23,t);
  float lip=1.31*exp(-44.*t);
  float overhang=1.72*t+ridge+1.25*sin(t*2.3)+.24*sin(uCascade*4.-11.*t+2.45*a);
  return gapCenter+uSide*(span+lip-min(span*.22,overhang));
}
`,Wr=`
${Fh}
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
`,Ba=`
${ae}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
`,xf=`
${Ba}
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
`,yf=`
uniform float uTime,uSectionZ;
varying vec3 vP;
void main(){
  vP=position;
  float z=vP.z-uSectionZ;
  vP.y+=.291*sin(vP.x*.872+z*.26+uTime*1.8)+.217*sin(z*.62-uTime*.88);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,wf=`
${Ba}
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
  float pier=abs(mod(vP.z-uTravel-${se}+${(me/2).toFixed(1)},${me.toFixed(1)})-${(me/2).toFixed(1)});
  float eddy=length(vec2(min(abs(p.x),abs(p.x-returnX)),pier));
  float collar=(1.-smoothstep(.1,.76,abs(eddy-3.14-1.22*rolling)));
  c=mix(c,vec3(.823,1.,1.),sat(surge*(.59+.36*wash+.27*rip)+.62*crest+.55*collar));
  gl_FragColor=vec4(riftLight(c,vP),1.);
}
`,Ur=`
${Fh}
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
`,bf=`
${Ba}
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
`;function*na(a,t,e,s,i,o,n){const r=a+1,l=r*(t+1),h=new Float32Array(l*3),c=new Float32Array(l*2),u=n?new Uint8Array(l*4):void 0,d=n?new Float32Array(l*3):void 0,f=l<=65535?new Uint16Array(6*a*t):new Uint32Array(6*a*t);let m=0;for(let g=0;g<=t;g++){g%16===15&&(yield);const y=g/t,v=(y-.5)*s+o;for(let b=0;b<=a;b++){const w=g*r+b,M=b/a,k=(M-.5)*e;if(h[3*w]=k,h[3*w+1]=i,h[3*w+2]=v,c[2*w]=M,c[2*w+1]=1-y,n&&d&&u){const z=n(k,v),A=(z+5.4)*.31+.058*Math.sin(3.71*v+1.47*k+Math.cos(k));h[3*w+1]=z,d[3*w]=(z-n(k+.42,v))/.42,d[3*w+1]=1,d[3*w+2]=(z-n(k,v+.42))/.42,u[w*4]=121+128*A,u[w*4+1]=179+71*A,u[w*4+2]=149+84*A}g===t||b===a||(f[m++]=w,f[m++]=w+r,f[m++]=w+1,f[m++]=w+r,f[m++]=w+r+1,f[m++]=w+1)}}const p=new Dt;return p.setIndex(new dt(f,1)),p.setAttribute("position",new dt(h,3)),p.setAttribute("uv",new dt(c,2)),d&&u&&(p.setAttribute("normal",new dt(d,3)),p.setAttribute("tint",new dt(u,4,!0))),p.boundingSphere=new ke(new C(0,i,o),Math.hypot(e*.5,s*.5,7)),p}function Mf(a){const t=new F,e=new F,s=new ii(.5,.5,1,9).rotateX(Math.PI/2),i=8690859,o=4811136,n=12043980;for(const h of[0,X]){t.rod([h,ei-4,0],[h,Le+.46,0],2.33,i,12,_.Paint,1.39);for(let c=0;c<10;c++){const u=Le-c*12-6,d=1.53+.09*c;t.rod([h,u-.2,0],[h,u+.2,0],d,o,12),t.rod([h,u+.2,0],[h,u+.33,0],d+.064,n,12),c%2!==0&&(t.rod([h,u-1.09,0],[h,u+.83,0],d+.33,i,12),t.rod([h,u+.83,0],[h,u+1.081,0],d+.48,n,12))}t.rod([h,ei-3,0],[h,ei+2.13,0],3.36,o,12,_.Paint,2.67);for(let c=0;c<12;c++){const u=c*1.5+.75;for(const d of[-1,0,1]){const f=d===0?1.116:.453;e.add(s,d===0?14479101:15923967,[h+1.212*d,.017*Math.sin(c*2.63+d),u],[f,.18,1.539])}}}for(let h=0;h<6;h++){const c=Le-24*h;t.box([X*.5,c,0],[X+.3,1.39,1.94],o),t.box([X*.5,c+.767,0],[X+.56,.171,2.04],n);for(const u of[-1,1])t.rod([X*.5+u*3.65,c-4.45,0],[X*.5,c,0],.46,o,7),t.rod([X*.5+u*3.65,c-4.45,0],[X*.5,c-1,0],.334,i,7)}const r=new lt(t.bake(),a.materials.paint,49),l=new lt(e.bake(),a.materials.paint,23);for(const h of[r,l]){for(let c=0;c<h.count;c++)h.setMatrixAt(c,new J().makeTranslation(0,0,(c-(h.count>>1))*me));h.instanceMatrix.setUsage(mt)}return r.name="双线高架 · 深海墩柱",l.name="高架 · 轨间积雪",{piers:r,snow:l}}function*kf(a,t){const e=new W,s=tt(t),i=a.u;e.name="海之裂隙";const o=[],n={value:0},r={value:0};let l=0;const h=s()<.54,c=(M,k,z=0,A=!1)=>{const P=new st({vertexShader:M,fragmentShader:k,uniforms:{...i,uSide:{value:z},uPrism:n,uCascade:r},defines:A?{MIST:1}:{},side:M===Wr?jt:je,transparent:!!z,depthWrite:M!==Ur});return P.forceSinglePass=!0,o.push(P),P},u=yield*na(86,248,166,1030,ei,0),d=new Q(u,c(yf,wf));d.name="下层海洋 · 150 米",yield;const{piers:f,snow:m}=Mf(a);yield,e.add(d,f,m);const p=yield*na(576,46,1,1,0,0);yield;const g=[],y=[],v=new bt().add("fish").bake();for(const M of[-1,1]){const k=new Q(p,c(Wr,xf,M));k.name=M<0?"外海水幕":"近海水幕",k.frustumCulled=!1,k.renderOrder=2,e.add(k);const z=new lt(v,a.materials.paint,97),A=new J,P=new C;for(let T=0;T<z.count;T++){const R=Math.floor(T/12)*38-174;A.makeRotationY((T%2?.24:-.24)+Math.floor(T/12)%2*Math.PI),A.scale(P.setScalar(2+s()*3.5)),A.setPosition(M*s()*2,-5-12*Math.sin(R)**2-s()*6,R+s()*21),z.setMatrixAt(T,A)}z.computeBoundingSphere(),z.position.x=3.9+M*62,e.add(z),y.push(z);for(const T of[!1,!0]){const R=T?new Yi(1,1):new Me(1),L=new lt(R,c(Ur,bf,M,T),T?173:1142);L.name=T?"瀑脚 · 潮雾":"瀑布 · 水束",L.frustumCulled=!1,L.renderOrder=4;const I=new J;for(let D=0;D<L.count;D++)I.setPosition(D*.61803398875%1,s(),s()),I.elements[15]=s(),L.setMatrixAt(D,I);L.userData.mist=T,g.push(L),e.add(L)}}const b=new cs,w=new J;return{root:e,update({age:M,amount:k,travel:z,weather:A,quality:P,ocean:T}){const R=i.uPassage.value.w;r.value+=(M-l)*(1-R),l=M;const L=ft(z+se,me);f.position.z=m.position.z=L;const I=T.snowPack*S(0,.055,k);m.visible=I>.005,m.position.y=-.342+.19*I,n.value=Number(A==="clear"&&h);for(const D of g){const B=D.userData.mist?.51+.25*P.particles:.4*P.particles;D.count=Math.floor(D.instanceMatrix.count*Math.min(1,B)),D.visible=D.count>0&&R<.999&&k>(D.userData.mist?.14:.075)}for(let D=0;D<y.length;D++){const B=y[D];B.visible=R<.99&&k>.62,B.position.z=(M-15)*(6.2+1.3*D),B.position.y=-21*(1-S(.62,.95,k))}},setView(M){for(const k of[f,m]){if(!k.visible)continue;const z=k.instanceMatrix.count;k.count=0,k.frustumCulled=!1;for(let A=0;A<z;A++){const P=(A-(z>>1))*me;b.min.set(-3.7,k===m?-.55:ei-5,k.position.z+P-4),b.max.set(X+3.7,k===m?.1:Le+2,k.position.z+P+me),M.intersectsBox(b)&&k.setMatrixAt(k.count++,w.makeTranslation(0,0,P))}k.instanceMatrix.needsUpdate=!0}},dispose(){o.forEach(M=>M.dispose())}}}function Oh(a,t){return-4.24+.37*Math.cos(a*.57+t*.31)+.42*Math.sin(t*.19-.41*a)+.28*Math.sin(a*.31+.061*t)}function*Sf(a){const t=yield*na(87,293,150,584,-4,-151,Oh);return a.mesh(t,{name:"白沙 · 潮汐脊",outline:!1,shadow:!1})}function zf(){const a=new nc(1,1),t=a.getAttribute("position");for(let e=0;e<t.count;e++){const s=t.getX(e),i=t.getY(e),o=t.getZ(e),n=1+.079*Math.cos(4*s+7*i+3*o)+.034*Math.sin(13*s-7*o);t.setXYZ(e,s*n,i>.7?.7+(i-.7)*.36:i,o*n)}return a.computeVertexNormals(),new F().add(a,10860950).bake()}function Af(a){const t=ut("turtle",a,{outline:!1,shadow:!1}),e=ut("manta",a,{outline:!1,shadow:!1}),s=[t,e].map((i,o)=>{const n=ut(o?"mantaWing":"flipper",a,{outline:!1,shadow:!1}),r=n.clone();return r.scale.x=-1,o||(n.position.set(.368,-.029,-.365),r.position.set(-.368,-.029,-.365)),i.add(n,r),[n,r]});return t.scale.setScalar(1.24),{turtle:t,manta:e,move(i){const o=2.74*i,n=1.93*i;for(const[r,l]of[t,e].entries()){const c=i-(r?19.7:9.6),u=(r?16.8:13.86)+1.34*Math.sin(.78*c),d=(r?-1.32:-.84)+.24*Math.sin(1.86*c);l.visible=Math.abs(c)<6.8,l.position.set(u,d,6.92*c),l.rotation.set(.113*Math.cos(1.86*c),-.286*Math.cos(.78*c),.095*Math.sin(c),"YXZ")}for(let r=0;r<2;r++){const l=r===0?1:-1;s[0][r].rotation.set(.1*Math.sin(o),l*(.293+.39*Math.sin(o)),l*.51*Math.cos(o)),s[1][r].rotation.z=l*(.31*Math.cos(n)+.096*Math.sin(n*2)-.043)}}}}function Pf(a,t){const e=Array.from({length:84},(r,l)=>{const h=l%6;return{species:l%3,x:[4,12.9,18.3,-4.2,14.6,20.8][h]+t()*1.68-1,z:-382+l*6+t()*3.1,phase:q*t(),pace:.43+.34*t(),fish:Array.from({length:45},(c,u)=>{const d=u*2.4;return{x:Math.sin(d)*(.22+t()*.84),y:-.21-t()*.71,z:u*.077+Math.cos(d)*.85,scale:.58+t()*.66,angle:t()-.5}})}}),s=Array.from({length:3},(r,l)=>{const h=new lt(new bt().add("reefFish"+l).bake(),a.materials.paint,405);return h.name=["双带小丑鱼群","蓝吊鱼群","月斑蝶鱼群"][l],h.instanceMatrix.setUsage(mt),h.frustumCulled=!1,h}),i=new J,o=new C,n=new ke;return n.radius=4.91,{group:s,move(r,l,h,c,u,d){const f=Math.min(45,2*Math.round(9*h));for(const m of s)m.count=0;for(const m of e){const p=m.z+l;if(p<-52||p>73)continue;const g=m.phase+r*m.pace,y=m.x+1.24*Math.sin(g),v=p+3.15*Math.cos(g),b=d.trackPoint(y,v);if(n.center.set(b?.x??y,c-.6,b?.z??v),!u.intersectsSphere(n))continue;const w=Math.atan2(-1.24*Math.cos(g),3.15*Math.sin(g)),M=Math.cos(w),k=Math.sin(w),z=s[m.species];for(let A=0;A<f;A++){const P=m.fish[A],T=.26*Math.sin(g*2.14+A);i.makeRotationY(w+.43*P.angle+T*.38).scale(o.setScalar(P.scale)),i.setPosition(y+M*(P.x+T)+k*P.z,P.y+.071*Math.cos(2.6*r+A*2.3),p+3.15*Math.cos(g)-k*(P.x+T)+M*P.z),z.setMatrixAt(z.count++,i)}}for(const m of s)m.visible=m.count>0,m.visible&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,m.count*16),m.instanceMatrix.needsUpdate=!0)}}}function*Tf(a,t){const e=new W;e.name="翡翠珊瑚海";const s=tt(t),i=yield*Sf(a);yield;const o=new W,n=[],r=new Uint16Array(14);for(let y=0;y<r.length;y++){const v=new bt().add("coral"+y).bake();v.computeBoundingBox(),n.push(v),yield}const l=[],h=[-4.21,3.92,11.46,15.84,20.16,-9.34,24.96];for(let y=0;y<113;y++){y%20===0&&(yield);const v=-392+y*4.26+s()*.63;for(let b=0;b<h.length;b++){const w=h[b]+(s()-.5)*(b<2?1.24:3.13),M=v+s()*2.36,k=(y*3+b*5+Math.floor(s()*4))%14,z=Oh(w,M),A=.67+.81*s();r[k]++;const P=n[k].boundingBox.max.y,T=k===2||k===3?(s()-.5)*1.56:q*s(),R=s()*1.37-1.11,L=Math.min(-.63,R-P*A),I=(L-z+.91)/1.79,D=new J().makeRotationY(T+.54).scale(new C(1.22*A,I,1.52*A)).setPosition(w,L-I*.78,M),B=new J().makeRotationY(T).scale(new C(A,A,A)).setPosition(w,L-.043,M);l.push({type:k,z:M,rock:D,coral:B,rank:s()*.71+(b>4?.29:0)})}}const c=n.map((y,v)=>{const b=new lt(y,a.materials.paint,r[v]);return b.name="礁坪 · "+(v+1),b}),u=new lt(zf(),a.materials.paint,l.length);u.name="石灰岩礁";const d=[...c,u];for(const y of d)y.frustumCulled=!1,y.instanceMatrix.setUsage(mt),o.add(y);const f=Pf(a,s),m=Af(a);e.add(i,o,...f.group,m.turtle,m.manta),a.railway(e,!0,!1,!0);const p=new ke;let g;return{root:e,update(y){var k,z;g=y;const{age:v,amount:b,distance:w,quality:M}=g;e.position.y=-7.58*(1-b)-11*(1-S(0,.77,b)),i.position.z=o.position.z=w,m.move(v),(k=m.turtle).visible&&(k.visible=M.flora>0),(z=m.manta).visible&&(z.visible=M.flora>0),o.visible=b>.058},setView(y){const{age:v,amount:b,distance:w,quality:M}=g,k=M.flora;for(const A of d)A.count=0;const z=.238+.294*k;p.radius=3.85;for(const A of l){if(A.rank>z)continue;p.center.setFromMatrixPosition(A.rock),p.center.y+=e.position.y,p.center.z+=w;const P=g.ocean.trackPoint(p.center.x,p.center.z);if(P&&p.center.set(P.x,p.center.y,P.z),!y.intersectsSphere(p))continue;const T=c[A.type];T.setMatrixAt(T.count++,A.coral),u.setMatrixAt(u.count++,A.rock)}for(const A of d)A.visible=A.count>0,A.visible&&(A.instanceMatrix.clearUpdateRanges(),A.instanceMatrix.addUpdateRange(0,A.count*16),A.instanceMatrix.needsUpdate=!0);f.move(v,w,k,e.position.y,y,g.ocean);for(const A of f.group)A.visible&&(A.visible=b>.2)}}}const _f=`
${Ol}
uniform float uStarTime,uPaintDetail;
uniform vec4 uOil;
uniform vec4 uOrbs[${Fe.length}];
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
`,Cf=`
#define VAULT_DAB
uniform vec2 uChart;
${Fl}
uniform vec4 uOrbs[${Fe.length}];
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
  for(int i=0;i<${Fe.length};i++){
    vec4 orb=uOrbs[i];
    vec2 r=(p.xy-orb.xy)*uChart;
    float radius=orb.z*size*grain*(i==0?1.61:2.48);
    if(dot(r,r)<radius*radius)return true;
  }
  return false;
}
${Yo}
`,Rf=[1456503,2637445,3301795,2316689,2451881,2376580,1126001,3697573],Mn=[1130113,2843042,5344698,7251399,10209230,13228472,9681615,5675706,2708892,1193075],qr=[3171217,4489133,9283733,11256721,14730060,15842070,16768582,16773010],Lf=[3565973,5278897,7514035,11652781,14608519,16311665,16772729,16774573],If=[2310023,4681369,9019805,12367737,15642188,15835414,16760902,16767858],Ef=[15110422,15904267,16762383,16768544,16769099,16774049],Df=[1260649,2116474,3173763,2185859,3372952,5933716],kn=[5668525,7844034,10865094,13554325,11190452,7910591,8628930,3375273];function*Bh(a,t){const e=tt(t^125951731),s=[],i=(p,g)=>p+(g-p)*e(),o=p=>p[Math.floor(e()*p.length)];function n(p,g,y,v,b,w,M,k,z){const A=i(.869,1.082)/255;s.push([p,g,y,v,b,w,M,k,(z>>16)*A,(z>>8&255)*A,(z&255)*A,e()])}for(let p=0;p<4930;p++){const g=i(-.253,1.252),y=i(-.136,.558),v=.34*Math.cos(10*g+5*y)+.39*Math.sin(7*y+4*g)+i(-.212,.211),b=i(.006,.0195);n(g,y,b,v*b,i(.00135,.004),i(-9e-4,.0013),.04,0,y>.422&&e()<.43?o(kn):o(Rf))}yield;function r(p,g,y,v,b,w=0){const M=new Ke(p.map(([T,R])=>new C(T*1.61,R,0)));M.arcLengthDivisions=320;const k=M.getLength(),z=new C,A=new C,P=new C;for(let T=0;T<y;T++){const R=(T+.5)/y,L=i(-.015,.015);for(let I=e()*.023;I<k;){const D=I/k,B=i(.0097,.035),U=g/y*i(.73,1.67);I+=B*i(1.46,2.56),M.getPointAt(D,z),M.getTangentAt(D,A),M.getTangentAt(Math.min(.999,D+B/k),P);const V=(A.x*P.y-A.y*P.x)*B*.49,Y=.16+.84*Math.pow(Math.sin(Math.PI*D),.47),et=((R-.5)*2*g+.002*Math.sin(36*D+T*.4)+L*.14)*Y,E=v[Math.min(v.length-1,Math.max(0,Math.floor((R+i(-.085,.085))*v.length)))];n((z.x-A.y*et)/1.61,z.y+A.x*et,A.x*B/1.61,A.y*B,U*(.4+.6*Y),V,b+.09*e(),w,E)}}}r([[-.32,.373],[-.021,.331],[.104,.271],[.217,.218],[.325,.116],[.426,.151],[.481,.267],[.515,.308],[.635,.245],[.826,.345],[1.29,.21]],.059,31,Mn,.22),r([[-.3,.209],[.01,.204],[.078,.273],[.199,.319],[.293,.292],[.386,.338],[.52,.321],[.58,.22],[.698,.177],[.859,.309],[1.31,.319]],.036,18,Mn,.16),r([[-.29,.453],[.148,.437],[.241,.393],[.369,.419],[.485,.401],[.61,.443],[.809,.368],[.94,.41],[1.22,.379]],.045,19,kn,.33),r([[-.21,.498],[.129,.481],[.38,.455],[.59,.495],[.75,.446],[.989,.423],[1.19,.47]],.025,14,kn,.34),yield;for(const p of[!0,!1]){const g=[];for(let y=0;y<60;y++){const v=y/59,b=(p?3.02:-.33)+(p?1:-1)*v*9.87,w=(p?.182:.136)*Math.pow(1-v,1.23)+.004;g.push([(p?.378:.567)+Math.cos(b)*w/1.61,(p?.243:.277)+Math.sin(b)*w*.83])}r(g,p?.041:.029,p?24:17,Mn,.54,p?1:2)}yield,Fe.forEach((p,g)=>{const y=g===0?17:10,v=g===0?1.916:i(2.5,3.68),b=g===0?qr:g%4===0||g%4===1?Lf:g%4===2?If:qr;for(let w=0;w<y;w++){const M=w/y,k=v*(1-M)+(g===0?.936:.43)*M,z=b[Math.floor(M*b.length)],A=Math.round((g===0?38:9)*k+3);for(let P=0;P<A;P++){if(e()<.198+.248*(1-M))continue;const T=(P+e()*.56)*q/A;n(p.x,p.y,T,k+i(-.024,.024),i(.34,.84)*(v-.62)/y,i(3.98,8.2)/A,.766+.198*M,g+10,z)}}});for(const p of[!0,!1]){const g=p?Df:Ef,y=p?31:30;for(let v=0;v<13;v++){const b=.052+.072*v,w=Math.max(13,Math.round(b*64));for(let M=0;M<w;M++){const k=(M+.61*e())*q/w;if(!p&&b<.294)continue;const z=Math.floor(i(0,.79)*g.length+v*.085);n(0,0,k,b+i(-.023,.023),i(.026,.053),i(3.57,7.4)/w,.951+e()*.07,y,g[z])}}}for(let p=s.length-1;p>0;p--){const g=Math.floor(e()*(p+1)),y=s[p];s[p]=s[g],s[g]=y}const l=eo(5,3),h=[],c=[],u=[];for(const p of s)h.push(p[0],p[1],p[2],p[3]),c.push(p[4],p[5],p[6],p[7]),u.push(p[8],p[9],p[10],p[11]);Xt(l,"aFoot",h),Xt(l,"aStroke",c),Xt(l,"aTint",u);const d=new st({name:"Sea/ImpastoSky",vertexShader:_f,fragmentShader:Cf,uniforms:a,side:jt}),f=new Q(l,d);f.frustumCulled=!1,f.renderOrder=-700,f.name="夜空 · 流动的厚涂笔触";const m=s.length;return{sky:f,update(p){l.instanceCount=Math.round(m*[.187,.373,.68,1][p])},dispose(){d.dispose()}}}const Nf=`
${Ca}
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
}`;function Ff(a,t){const e=tt(t^75680),s=[],i=[],o=eo(4,3);for(let l=0;l<3460;l++){const h=(e()>.38?1:-1)*(1.982+31*e());s.push(h,137*e(),.281+e()*.96,.029+e()*.144),i.push(e(),.28*(e()-.5),.046+.096*e(),e())}Xt(o,"aField",s),Xt(o,"aShape",i);const n=new st({name:"Sea/ThickWater",uniforms:a,vertexShader:Nf,fragmentShader:Yo,side:jt}),r=new Q(o,n);return r.name="海面 · 蓝金色刀痕",r.frustumCulled=!1,{mesh:r,update(l){r.visible=a.uOil.value.y>.04,o.instanceCount=[396,946,2018,3460][l]},dispose(){n.dispose()}}}const Of=`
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
}`;function Vr(a,t){const e=new bt().add(t?"cab":"shell").bake(),s=e.getAttribute("position"),i=e.getAttribute("tint"),o=e.index,n=tt(a),r=new C,l=new C,h=new C,c=new C,u=new C,d=new C,f=new C,m=new C,p=new C,g=[],y=[],v=[];for(let w=0;w<o.count;w+=3){const M=o.getX(w),k=Math.round(i.getW(M)*255);if(k!==_.Enamel&&k!==_.Livery&&k!==_.Roof)continue;r.fromBufferAttribute(s,M),l.fromBufferAttribute(s,o.getX(w+1)),h.fromBufferAttribute(s,o.getX(w+2)),u.subVectors(l,r),d.subVectors(h,r),f.crossVectors(u,d);const z=.5*f.length();if(z<.0017||(f.normalize(),f.y<-.47||f.x<-.2))continue;const A=u.lengthSq(),P=d.lengthSq(),T=u.dot(d),R=4*z*z,L=Math.floor(z*48+n());for(let I=0;I<L;I++){let D=function(O){const H=O.dot(u),G=O.dot(d),it=(P*H-T*G)/R,ht=(A*G-T*H)/R;return .762*Math.min(V/(Math.abs(it)+1e-7),U/(Math.abs(ht)+1e-7),(1-V-U)/(Math.abs(it+ht)+1e-7))};const B=Math.sqrt(n()),U=B*n(),V=B-U;if(c.copy(r).addScaledVector(u,V).addScaledVector(d,U),c.y<.791||c.z<-.254||c.y<3.54&&c.x<1.41&&!t)continue;const Y=f.y>.64?.34:.087;if(m.set(t?1:0,(n()-.5)*Y,t?0:1).projectOnPlane(f),m.lengthSq()<.01)continue;m.normalize(),p.crossVectors(f,m);const et=Math.min(D(m),.084+n()*.236),E=Math.min(D(p),.018+n()*.044);E<.009||et<.034||(g.push(c.x,c.y,c.z,E),y.push(m.x,m.y,m.z,et),v.push(f.x,f.y,f.z,n()))}}e.dispose();const b=eo(4,3);return Xt(b,"aCenter",g),Xt(b,"aTangent",y),Xt(b,"aNormal",v),b.instanceCount=g.length/4,b}function Bf(a,t){const e=new st({name:"Sea/Vermilion",uniforms:a,vertexShader:Of,fragmentShader:Yo,side:jt}),s=new W;s.name="白瓷与朱红 · 车漆肌理";const i=Vr(t,!1),o=Vr(t+1,!0),n=Array.from({length:5},(r,l)=>{const h=new Q(l===4?o:i,e);return h.name=l===4?"车头笔迹":"侧壁笔迹",h.frustumCulled=!1,h.matrixAutoUpdate=!1,s.add(h),h});return{group:s,sync(r){if(s.visible=!!r&&a.uOil.value.z>.04,!!r)for(let l=0;l<n.length;l++){const h=n[l],c=r[l===4?0:l];h.visible=l===4||l<=a.uPaintDetail.value,h.matrix.multiplyMatrices(c.parent.matrix,c.matrix),h.matrixWorldNeedsUpdate=!0}},dispose(){e.dispose()}}}const jr=`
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
}`,Hr=`
${ae}
${Ji}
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
}`;function Wf(a,t){const i=[],o=[],n=[],r=[],l=[1389665,2513038,1917822,2641295,3437470];for(let u=0;u<=18;u++){const d=u/18;for(let f=0;f<=156;f++){const m=(f/156-.5)*623,p=Math.sin(m*.076+.48*a+d*4.3),y=-3+(16.2+7.84*Math.cos(m*.044-a*2)+6.08*p+2.34*Math.sin(m*.23)+4.2*a)*Math.pow(Math.sin(Math.PI*d),.67);i.push(-118-a*61-92*d+4.28*p,y,m),r.push(118.39+39.827*a+42.134*d);const v=l[(Math.floor(8.23*d+.81*p)+a+5)%5];o.push(v>>16,v>>8&255,v&255,0);const b=u*157+f;f<156&&u<18&&n.push(b,b+156+1,b+1,b+1,b+156+1,b+156+2)}}const h=new Dt;h.setAttribute("position",new Vt(i,3)),h.setAttribute("tint",new pa(o,4,!0)),h.setAttribute("aCoastRadius",new Vt(r,1)),h.setIndex(n),h.computeVertexNormals();const c=new Q(h,t);return c.name="群青远山 "+(a+1),c.renderOrder=-17-a,h.computeBoundingBox(),{mesh:c,drop:h.boundingBox.max.y+.36}}function*Uf(a,t){const e=tt(t^9534094),s=new st({uniforms:a.u,vertexShader:jr,fragmentShader:Hr,name:"Sea/Provence",transparent:!0,side:jt});s.forceSinglePass=!0;const i=new W;i.name="圣雷米 · 入夜";const o={value:1},n=new st({name:"Sea/ProvenceRidge",vertexShader:jr,fragmentShader:Hr,defines:{RIDGE:1},uniforms:{...a.u,uCoastAnchor:o},transparent:!0,side:jt});n.forceSinglePass=!0;const r=[0,1,2].map(y=>Wf(y,n)),l=new W;l.name="暖窗与钟楼",i.add(l,...r.map(y=>y.mesh));for(let y=0;y<3;y++){const v=new bt,b=-84-y*10.1;for(let M=-11;M<=12;M++){if(y>=1&&Math.abs(M)<=1)continue;const k=M*8.14+1.74*e(),z=.831+.195*e();v.add("eveningHome"+Math.floor(8*e()),[b+1.4*e(),1.51*y+.47*e(),k],[z,.793+.38*e(),z],Math.PI/2+(e()-.5)*1.38)}const w=new Q(v.bake(),s);w.name="暮色石屋 · "+(y+1),w.renderOrder=-9-y,l.add(w),yield}const h=ut("eveningAbbey",a,{outline:!1,shadow:!1});h.material=s,h.position.set(-98,1.6,0),h.rotation.y=1.284,h.renderOrder=-10,l.add(h);const c=new vs(34,4.7,202,7,2,56),u=c.getAttribute("position"),d=[];for(let y=0;y<u.count;y++){const v=u.getX(y),b=u.getY(y),w=u.getZ(y);u.setXYZ(y,v+.814*Math.sin(w*.21),b-.121*v+.281*Math.cos(w*.18),w),d.push(29,58,83,0)}c.setAttribute("tint",new pa(d,4,!0)),c.computeVertexNormals();const f=new Q(c,s);f.position.set(-94,-1.85,2),f.renderOrder=-12,l.add(f);const m=new bt;for(let y=0;y<17;y++){const v=.19+e()*.53;m.add("eveningCypress"+y%5,[-79+e()*2,-1,-91+y*11.15+e()*3],[v,v,v],e()*6)}const p=new Q(m.bake(),s);p.renderOrder=-8,l.add(p),yield;const g=Array.from({length:5},(y,v)=>{const b=ut("eveningCypress"+v,a,{outline:!1,shadow:!1}),w=[.66,1.26,.87,.47,.86][v];return b.scale.set(w*1.16,w,w),b.rotation.y=e()*6,b.material=s,b.renderOrder=-3,i.add(b),b});return{shore:i,update(y){const v=S(46,61,y);i.visible=y>3&&y<87&&!(y>44&&y<64),l.position.z=(y-21)*3.42-9-v*181;const b=Math.max(0,Hl(y));o.value=1-S(0,1,b),r.forEach(({mesh:M,drop:k},z)=>{M.position.set(0,-k*(1-b),(y-24)*(.51+.41*(2-z))),M.visible=b>0});const w=(y-17-v*57)*5.39;g.forEach((M,k)=>{M.position.set(-38-k%2*6,-.98,[33,41.5,49.6,-55,-61.8][k]+w),M.rotation.z=.023*Math.sin(.44*y+k)-.047})},dispose(){s.dispose(),n.dispose()}}}const qf=`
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
`,Vf=`
varying vec3 vColor;
void main(){gl_FragColor=vec4(vColor,1.);}
`;function jf(a,t){const e=tt(t^1066146236),s=new va,i=new Me(1);for(const h of["position","normal"])s.setAttribute(h,i.getAttribute(h));const o=[],n=[];for(let h=0;h<664;h++){const c=h%4!==0,u=e()*q,d=.36+.54*e()+.12*Math.sin(7*u),f=(c?11.7:7.92)*d;o.push(Math.cos(u),Math.sin(u),f,(c?3.89:2.7)*(.46+.74*e())),n.push(.26*e()+(c?.19:0)*Math.abs(Math.sin(u)),(.049+.068*e())*(c?1.34:1),e(),+c)}Xt(s,"aSpray",o),Xt(s,"aFlow",n);const r=new st({name:"Sea/StarSpray",uniforms:a,vertexShader:qf,fragmentShader:Vf}),l=new Q(s,r);return l.name="星屑 · 溅起的金色水冠",l.frustumCulled=!1,{mist:l,update(h){const c=a.uBreach.value.z,u=a.uFall.value.z;l.visible=c>=0&&c<2.91||u>=0&&u<1.98,s.instanceCount=[171,272,458,664][h]},dispose(){r.dispose(),i.dispose()}}}const Hf=`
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
}`,$f=`
${ae}
${Ji}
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
}`,Gf=`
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
}`,Xf=`
varying vec3 vLight;
void main(){gl_FragColor=vec4(vLight,1.);}
`;function Zf(a,t){const e=a.u,s=Sh(a);s.root.name="星鲸 · 月前一跃";const i=s.root.getObjectByName("蓝鲸 · 体表"),o=s.root.getObjectByName("轮廓");o.visible=!1,i.layers.disable(ds);const n=new st({name:"Sea/Cetus",vertexShader:Hf,fragmentShader:$f,uniforms:e});i.material=n;const r=new W;r.name="星鲸与归天的金砂";const l=new va,h=new Me(1);for(const P of["position","normal"])l.setAttribute(P,h.getAttribute(P));const c=new st({name:"Sea/WhaleStardust",uniforms:e,vertexShader:Gf,fragmentShader:Xf}),u=new Q(l,c);u.frustumCulled=!1,u.name="星鲸 · 金砂",r.add(s.root,u);const d=tt(t^14600633),f=i.geometry.getAttribute("position"),m=2380,p=Array.from({length:m},()=>Math.floor(d()*f.count)),g=[];for(let P=0;P<m;P++)g.push(18*Math.cos(d()*q),27+32*d(),d(),6.9+5.93*d());Xt(l,"aDrift",g);const y=new We(new Float32Array(m*4),4);l.setAttribute("aBirth",y);const v=new C,b=new ot,w=new C;let M=4.47;const k=P=>v.z-M*P*(1-.236*Math.tanh(P*.38)),z=P=>{const T=P-52,R=v.x-1.82*Math.sin(T*.36),L=k(T),I=v.y*(1-(T/6.48)**2);s.pose(j(.477+T*.047),R,L,.089),s.root.position.y=I,s.root.updateMatrixWorld(!0)};function A(){b.copy(e.uChart.value);const P=Nl(b),T=e.uMoon.value,R=(P.x+35.9)/-T.x;v.copy(P).addScaledVector(T,R);const L=Math.max(.53,b.x)*R/Math.hypot(1,.362*b.y),I=j(L*.0203,1.28,2.31);v.z+=L*.153,v.y-=1.26*I,M=L*.0388,s.root.scale.setScalar(I);const D=Array.from({length:55},()=>[]);p.forEach((B,U)=>{const V=j(Math.round(27+f.getZ(B)*3.09),0,54);D[V].push(U)}),D.forEach((B,U)=>{if(!B.length)return;const V=57.25+(U-27)*.235/3.09;z(V);for(const Y of B)i.getVertexPosition(p[Y],w).applyMatrix4(i.matrixWorld),y.setXYZW(Y,w.x,Math.max(.018,w.y),w.z,V)}),y.needsUpdate=!0}return A(),{group:r,update({age:P,quality:T,ocean:R}){if(r.visible=P>=42.8&&P<72,!r.visible)return;b.equals(e.uChart.value)||A(),s.root.visible=P<=59.91,s.root.visible&&z(P),u.visible=P>=55,l.instanceCount=[413,907,1630,m][T.detail];const L=P>52,I=L?57.81:45.94,D=P-I;if(D>=0&&D<6.3){const B=k(I-52),U=v.x+(L?-1.29:1.29);e.uBreach.value.set(U,B,D,1-S(2,6.3,D)),R.ring(U,B,.92+D*2.2,.79*(1-D/6.3))}},dispose(){s.dispose(),c.dispose(),n.dispose(),h.dispose()}}}function*Yf(a,t){const e=yield*Bh(a.u,t),s=new W;return s.name="画家的来信 · 星月镜海",s.add(e.sky),{root:s,update({quality:i}){e.update(i.detail)},dispose(){e.dispose()}}}function*Kf(a,t){const e=new W,s=a.u;e.name="星月夜";const i=yield*Bh(s,t);yield;const o=yield*Uf(a,t);yield;const n=Bf(s,t);yield;const r=Ff(s,t),l=Mu(s,t);yield;const h=Zf(a,t),c=jf(s,t);return e.add(i.sky,o.shore,n.group,r.mesh,l.root,h.group,c.mist),{root:e,update(u){const{age:d,quality:f}=u;i.update(f.detail),o.update(d),r.update(f.detail),l.update(u),h.update(u),c.update(f.detail)},setView(u,d,f){n.sync(f)},dispose(){for(const u of[i,o,n,r,l,h,c])u.dispose()}}}const Ti=[1,2,3].map(a=>Mt*a+1.394),aa=6379084,jo=2831680,po=12292450,Jf=.966;function Qf(a,t){const e=new F;for(const s of[-3.91,-2.12]){e.box([s,.745,29.2],[.144,.244,46.5],jo);for(let i=0;i<12;i++)e.rod([s,-1.83,7+4*i],[s,.826,7+4*i],.104,aa,7,_.Timber)}for(let s=0;s<114;s++){const i=6.21+s*.405;if(e.box([-2.959,.925,i],[2.12+.13*t(),.082,.393],s%3?aa:7956306,0,N,_.Timber),s%3===0)for(const o of[-2.12,-3.91])e.rod([o,.965,i],[o,.973,i],.022,jo,5)}return e.build(a,{name:"潮汐便道",outline:!1})}function tp(a){const t=new W,e=new F,s=new F,i=new F;for(const r of Ti){e.box([-1.528,2.038,r],[.087,2.219,1.304],jo),e.box([-1.58,2.04,r],[.025,2.047,1.09],11961416,0,N,_.Amber),e.box([-1.604,1.248,r],[.027,.438,1.09],9529158);for(const l of[-1,1])e.rod([-1.619,1.186,r+.606*l],[-1.619,2.347,r+.606*l],.021,po,7,_.Metal);s.box([-1.616,2.048,r],[.049,2.12,1.14],1909551,.016,N,_.BlackIron),s.box([-1.644,2.39,r],[.023,.819,.647],po),s.box([-1.658,2.39,r],[.014,.749,.591],16768904,0,N,_.Amber),s.box([-1.672,2.39,r],[.014,.76,.044],jo),s.box([-1.666,1.856,r-.397],[.04,.05,.149],po),i.box([-.281,0,r],[.571,.096,1.17],aa,0,N,_.Timber),i.box([-.529,.051,r],[.059,.014,1.17],po)}const o=s.build(a,{name:"钟楼号 · 活动门扇",outline:!1}),n=i.build(a,{name:"钟楼号 · 踏板",outline:!1});return n.position.set(-1.467,.934,0),t.add(e.build(a,{name:"钟楼号 · 门框",outline:!1}),o,n),{group:t,panels:o,ramp:n}}function $r(a,t,e){const s=Na(a,null,Math.floor(t()*2147483647)).group,i=e?tp(a):void 0;s.add(Qf(a,t)),s.name=(e?"对向":"本线")+" · 雾港废站";const o=e?-1:1,n=e?X:0,r=e?Math.PI:0;for(const v of i?[s,i.group]:[s])v.position.x=n,v.rotation.y=r;const l=v=>({style:v,seed:t(),scale:.884+.119*t(),activity:t()<.36?"look":t()<.46?"bow":"wait"}),h=(v,b)=>{const w=[];return()=>{if(!w.length)for(let M=0;M<b;M++)w.push(v+M);return w.splice(Math.floor(t()*w.length),1)[0]}},c=h(12,4),u=h(16,2),d=Ti.flatMap((v,b)=>[0,1].map(w=>({guest:l((b+w)%2?u():c()),z:v-_t,x:-2.72-.78*w,offset:(w?1:-1)*(.39+.23*t()),delay:.79+w*.91+t()*.27}))),f=Array.from({length:9},(v,b)=>({guest:l(b%3===1?u():c()),center:[-3.75,.62,4.4,8.72,19.14,24.2,35.33,40.61,49.92][b],x:-2.48-(b<3?.41:.88)*t(),radius:1.04+t()*.63,speed:.37+.34*t(),phase:q*t()}));let m=0,p=-1,g=0;const y=new J;return{station:s,car:i?.group,update(v,b,w,M,k,z){m=v,g=b,s.position.z=b,z?.mount(s,b,n,r);const A=z?.sample(b);if(A&&y.makeRotationY(A.yaw).setPosition(A.x-b*Math.sin(A.yaw),0,A.z-b*Math.cos(A.yaw)),!i)return;p=M,i.group.visible=k&&w>-90&&w<128,i.group.position.z=w,z?.mount(i.group,w,n,r);const P=S(.21,.84,M)*(1-S(rs-.94,rs-.28,M));k&&P>0&&a.u.uHarborDoor.value.set(w-Ti[0],w-Ti[1],w-Ti[2],P),i.panels.position.z=1.139*P,i.ramp.scale.x=.004+.996*S(.03,.4,M)*(1-S(rs-.38,rs-.04,M))},visitors(v){const b=v.frame;v.frame=y;function w(M,k,z,A,P,T,R=0){const L=M.style<16?.061+.043*Math.sin(m*1.63+q*M.seed):0,I=.899+(Jf-.899)*S(5.79,6.16,z);v.draw(M,n+o*k,I+L+R,g+o*z,A+r,0,M.activity,T,P)}for(const M of f){const k=M.phase+M.speed*m,z=Math.cos(k),A=M.center+M.radius*Math.sin(k),P=Math.PI*(1-S(-.236,.236,z))+.13*Math.sin(k*.73),T=M.radius*(2*Math.floor((k+Math.PI/2)/Math.PI)+1+Math.sin(k)*Math.sign(z));w(M.guest,M.x+.095*Math.sin(k),A,P,S(0,.51,Math.abs(z)),T)}for(const M of d){const k=p-M.delay;if(k>=2.19)continue;const z=S(0,2.19,k),A=-.86-M.x,P=Math.PI/2+Math.atan2(M.offset,A)+.27*Math.sin(m*.86+M.guest.seed*q)*(1-z);w(M.guest,M.x+A*z,M.z+M.offset*(1-z),P,S(0,.31,k)*(1-S(1.9,2.19,k)),z*Math.hypot(A,M.offset),.056*S(.38,.82,z))}v.frame=b}}}const Gr=[{name:"沉桩渔港",lots:["hut","hut","wharf","hut","wharf","hut"],wall:9733497,roof:4282724},{name:"旧盐街",lots:["house","shop","flat","house","shop","house"],wall:11905433,roof:5392727},{name:"荒潮船坞",lots:["wharf","hut","wharf","shop","wharf","house"],wall:9405828,roof:3560807},{name:"退潮里",lots:["flat","shop","house","house","flat","shop"],wall:10399408,roof:6771034}],ep={house:16,hut:12,shop:8,flat:8,wharf:6};function sp(a){const t=a.getAttribute("tint").array,e=a.getAttribute("position");for(let s=0;s<e.count;s++){const i=s*4,o=t[i+3];if(o===_.Window||o===_.Lamp||o===_.Neon||o===_.Signal){t.set([39,53,65,_.Paint],i);continue}const r=.25*t[i]+.61*t[i+1]+.14*t[i+2],l=.52+.27*Math.min(1,Math.max(0,e.getY(s)*.63));for(let h=0;h<3;h++)t[i+h]=(.54*t[i+h]+.46*r)*l}}function ip(a,t){const e=[...Gr];return()=>{e.length||e.push(...Gr);const[s]=e.splice(Math.floor(t()*e.length),1);return op(a,t,s)}}function*op(a,t,e){const s=new W;s.name=e.name;const i=[e.wall,e.roof,9136481,7625812,7829122,3230034,5399139],o=new F;for(let n=0;n<e.lots.length;n++){const r=e.lots[n],l=r+Math.floor(t()*ep[r]),h=di(l),c=Math.min(8.84,h.width),u=Math.min(7.92,h.depth),d=-.27+n*10.53+t()*.97,f=-18.1-t()*1.86,m=n===2||n===5||t()<.22,p=[c/h.width,.83+t()*.23,u/h.depth],g=new bt().add(l,[0,0,0],p,Math.PI/2,i).build(a,{name:e.name+" · "+l,shadow:!1,outline:!1});sp(g.geometry),g.rotation.set((t()-.5)*(m?.65:.106),t()*.217-.11,(m?.48+t()*.4:t()*.156)*(n%2?1:-1)),g.position.set(f,m?-2.24-t()*1.53:.56-t()*.53,d),g.updateMatrix();const y=new J().makeRotationY(Math.PI/2).scale(new C(...p));De(s,l,y.premultiply(g.matrix),!0),s.add(g);for(const b of[-1,1])for(const w of[-1,1]){const M=f+b*u*.42,k=d+w*c*.42;o.rod([M,-2.3,k],[M+.12*b,m?.74+t()*1.5:.54,k],.17,5785144,8,_.Timber)}if(m)for(let b=0;b<9;b++)o.box([f+u*.45+t()*2.9,.31+t()*.73,d+(t()-.5)*6],[.144,.167,1.6+t()*3],6967622,0,[t()-.65,t()*2.86,.33],_.Timber);else{o.box([f,.188,d],[u+.47,.41,c+.32],5392196,0,[0,0,0],_.Timber);for(let b=0;b<3;b++){const w=t()*.86-.43;o.box([f+u*.5+.02,1.27+.274*b,d-.34],[.097,.177,2.378],7033158,0,[w,0,0],_.Timber)}}for(let b=0;b<9;b++)t()<.17||o.box([-11.96,.34+t()*.14,d+b*.388],[2.144,.116,.364],7692628,0,[.041,.072,t()*.13],_.Timber);const v=.96+t();o.rod([-10.87,-1.72,d],[-10.71,v,d+.26],.141,5719351,7,_.Timber),n<5&&o.tube([[-10.71,v-.14,d+.26],[-10.9,.21,d+3],[-11.4,-.16,d+6]],.034,5326142,12,5),yield}return s.add(o.build(a,{name:"倾覆桩基和旧系缆",outline:!1,shadow:!1})),s}function np(a,t){const e=new W;e.name="没水林";const s=Array.from({length:6},(i,o)=>new bt().add("saltTree"+o).bake());for(let i=0;i<49;i++){const o=-121+i*4.96+t()*1.88,n=i%3===1,r=a.mesh(s[i%6],{name:"盐蚀枯木",outline:!1,shadow:!1});r.position.set(n?-28-t()*9:-8.88-t()*1.04,-.12-t()*.44,o),r.userData.mile=o+121,r.rotation.set((t()-.5)*.29,t()*6.28,(t()-.5)*.42);const l=.48+.58*t();r.scale.set(l,l*(.88+.46*t()),l),e.add(r)}return e}const ap=`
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
}`,rp=`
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
}`;function lp(a,t){const e=new W;e.name="引路鬼火";const s=Array.from({length:Math.ceil((ai*K+120)/3.83)},(r,l)=>({z:53-l*3.83+t()*1.49,x:[-4.1,3.9,11.44,14.77,-6.08][Math.floor(t()*5)],phase:q*t(),speed:1.47+1.8*t(),size:.079+.108*t(),lift:.64+1.27*t()})),i=new ci(1,11,9),o=[!1,!0].map(r=>{const l=new st({uniforms:a.u,vertexShader:ap,fragmentShader:rp,defines:r?{HALO:1}:{},transparent:!0,depthWrite:!1,blending:r?gs:fa}),h=new lt(i,l,s.length);return h.frustumCulled=!1,h.renderOrder=r?8:7,h.instanceMatrix.setUsage(mt),e.add(h),h}),n=new J;return{group:e,update({age:r,distance:l,quality:h,amount:c}){let u=0;for(const d of s){const f=d.z+l+.46*Math.cos(r+d.phase);if(f<-48)break;if(f>49)continue;const m=d.phase+r*d.speed,p=d.x+.56*Math.sin(.72*r+d.phase),g=.5+.5*Math.cos(m),y=d.lift+.68*g*g+.27*Math.sin(.56*m),v=d.size*c*(.73+.27*Math.sin(1.73*m))*(.19+.81*S(-.88,.08,Math.sin(m*.41)));n.makeScale(v,v*1.58,v).setPosition(p,y,f);for(const b of o)b.setMatrixAt(u,n);u++}for(const[d,f]of o.entries())f.visible=u>0&&(!d||h.particles>0),f.count=u,f.instanceMatrix.needsUpdate=!0},dispose(){for(const r of o)r.material.dispose()}}}function hp(a,t){const e=ut("corsair",a,{outline:!1,shadow:!1}),s=ut("corsairFlag",a,{outline:!1,shadow:!1});s.position.set(0,15.19,-.216),e.add(s);const i=new F,o=new F;for(const u of[-1,1])i.rod([0,.149,0],[.086*u,.119,0],.031,4207409),i.rod([.104*u,.115,0],[.097*u,-.125,0],.017,4667704);for(const u of[-.145,.147])i.rod([0,u-.022,0],[0,u+.022,0],.172,4273718,8);o.rod([0,-.122,0],[0,.131,0],.131,16700533,9,_.Amber);const n=i.build(a,{outline:!1}),r=o.build(a,{outline:!1}),l=new F().box(N,[.093,.544,.319],16760683,0,N,_.Amber).build(a,{outline:!1}),h=[0,1,2,3,4].map(u=>{const d=u<2,f=(d?r:l).clone();if(d){f.position.set(u?2.37:-2.37,5.213,8.8);const m=n.clone();m.position.copy(f.position),e.add(m)}else f.position.set(2.006,3.531,5.84+1.22*(u-2));return e.add(f),{m:f,phase:t()*q}}),c=1.15*t();return{ship:e,update({age:u,travel:d,port:f,ocean:m,amount:p}){const g=-2+12.38*Math.sin(u*.169-1.14)+3.92*Math.cos(u*.084);let y=0;for(const M of f.docks){const k=g-(d-M.anchor);y=Math.max(y,S(-45,-17,k)*(1-S(73,102,k)))}const v=.5+.5*Math.cos(u*.271+.34),b=1-S(.02,.997,p);e.position.set(-13.4-18.9*y-7.45*v-58*b,.124*Math.sin(u*1.23)-7*b,g-24*b),e.rotation.set(.018*Math.cos(.81*u),-.22+.046*Math.sin(u*.29),.044*Math.sin(u*1.16),"YXZ");const w=S(.084,.71,Math.sin((u-4.71)*.88+c));for(const{m:M,phase:k}of h){const z=w*(.51+.49*Math.sin((u-21)*1.96+k));M.visible=z>.036,M.scale.setScalar(.17+.83*S(.03,.5,z))}Math.abs(e.position.z)<38&&p>.79&&(m.ring(e.position.x,e.position.z-8.35,1.6,.64),w>.04&&m.light(e.position.x+2.7,e.position.z+7.41,3.71,w))}}}function cp(a,t){const e=ut("greyShark",a,{outline:!1,shadow:!1}),{vertexShader:s,fragmentShader:i}=a.materials.paint,o=new st({uniforms:a.u,vertexShader:s,fragmentShader:i,defines:{PAINT:1,SHARK:1}});o.name="Sea/Mako",e.material=o;const n=new W;n.name="薄雾下的鲭鲨";const r=c=>S(-16,-6,c)*(1-S(62,72,c)),l=(c,u)=>{const d=ft(u-se+Z/2,Z)-Z/2,f=Math.abs(d-ie),m=Math.abs(d+Z/2-ie);return c=wt.lerp(c,3.27,1-S(1.28,3.81,Math.abs(d))),c=wt.lerp(c,4.91,1-S(1.51,5.1,f)),wt.lerp(c,2.74,1-S(1.42,5.78,m))},h=Array.from({length:16},(c,u)=>{const d=3.6+5.39*u+t()*2.91,f=e.clone(),m=.87+.33*t(),p=u%2===0?1:-1;f.scale.setScalar(m),n.add(f);const g=1.38+t()*.86,y=d*K,v=u%3!==2;return{m:f,size:m,at:d,sign:p,position:y,cruise:g,phase:q*t(),inside:v,lane:v?3.47+t()*.46:10.22+t()*1.56}});return{group:n,update({age:c,distance:u,travel:d,port:f,ocean:m}){for(const p of h){const g=c-p.at,y=u-p.position-g*p.cruise*p.sign,v=.67*g+p.phase;if(p.m.visible=Math.abs(y)<48&&a.u.uIce.value<.64,!p.m.visible)continue;const b=p.cruise*p.sign;let w,M;if(p.inside){const A=P=>l(p.lane+.397*Math.sin(v+.67*P),y-d-b*P);w=A(0),M=(A(.039)-A(-.039))/.078}else{let A=-1/0;for(const T of f.docks){const R=d-T.anchor-y;if(R>=-16&&R<=72){A=R;break}}const P=16.91-p.lane;w=p.lane+P*r(A)+.72*Math.sin(v),M=.4824*Math.cos(v)+P*(r(A+.05)-r(A-.05))*10*b}p.m.position.set(w,-.688*p.size+.026*Math.sin(g*2.85),y),p.m.rotation.y=Math.atan2(-M,b);const k=Math.sin(p.m.rotation.y),z=Math.cos(p.m.rotation.y);m.ring(w-.21*k,y-.21*z,.184*p.size,.77);for(let A=0;A<3;A++){const P=(c*1.62+A/3)%1;m.ring(w+k*P*1.71,y+z*P*1.71,.156+P*.53,.53*(1-P))}}},dispose(){o.dispose()}}}function*up(a,t){const e=new W;e.name="雾隐亡港";const s=tt(t),i=ip(a,s),o=[];for(let c=0;c<2;c++){const u=new W,d=$r(a,s,!1);yield;const f=$r(a,s,!0);e.add(d.station,f.station,f.car,u),yield,u.name="潮退旧岸";const m=yield*i(),p=yield*i();p.rotation.y=Math.PI,p.position.x=X+7.7,u.add(m,p),o.push({coast:u,main:d,other:f})}const n=np(a,s);e.add(n);for(const c of n.children)Object.assign(c.userData,{waterline:c.position.y,side:c.position.x,turn:c.rotation.y});const r=hp(a,s),l=cp(a,s),h=lp(a,s);return e.add(r.ship,l.group,h.group),{root:e,update(c){const{age:u,travel:d,otherHead:f,port:m,ocean:p,distance:g}=c;if(!m)return;const y=S(0,.976,c.amount);for(const v of o)v.coast.visible=v.main.station.visible=v.other.station.visible=v.other.car.visible=!1;for(const[v,b]of m.docks.entries()){const w=d-b.anchor;if(Math.abs(w)>122)continue;const{coast:M,main:k,other:z}=o[v%2];M.visible=k.station.visible=z.station.visible=!0;const A=v===2||v===3;M.rotation.y=A?Math.PI:0;const P=y*(1-S(73,121,Math.abs(w)));M.position.set(A?X+7.7:0,-37*(1-P),w),k.station.position.y=z.station.position.y=-8*(1-P);for(const T of M.children)T.scale.z=v===4?-1:1,T.position.z=v===4?T.position.x?-53:53:0;p.path?.mount(M,w,A?X+7.7:0,A?Math.PI:0),k.update(u,w,0,-1,!1,p.path),z.update(u,w,f,b.boarding,c.calling===b,p.path);for(const T of[0,X])for(let R=-1;R<=6;R++){const L=w+(T?-1:1)*(5.35+R*8.504);Math.abs(L)<24&&p.ring(T+(T?2.182:-2.182),L,.24,.39)}}for(const v of n.children){const b=(g+v.userData.mile+242)%242-121;p.path?p.path.mount(v,b,v.userData.side,v.userData.turn):v.position.z=b;const M=(v.userData.side<-23?1:m.docks.reduce((k,z)=>Math.min(k,S(17,26,Math.abs(d-z.anchor-b+13))),1))*y*(1-S(34,56,Math.abs(b)));v.position.y=v.userData.waterline-13*(1-M),v.visible=M>.003}r.update(c),l.update(c),h.update(c)},visitors(c){for(const{main:u,other:d}of o)u.station.visible&&u.station.position.y>-.02&&(u.visitors(c),d.visitors(c))},dispose(){h.dispose(),l.dispose()}}}const dp=`
attribute vec4 aPeak;
varying vec4 vPeak;
varying vec3 vWorld,vLocal,vNorm;
void main(){
  vLocal=position;
  vPeak=aPeak;
  vNorm=normal;
  vWorld=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}`,fp=`
${ae}
varying vec4 vPeak;
varying vec3 vWorld,vLocal,vNorm;
// 披麻皴。长线沿坡向分叉，短擦不到山足，低处用横向云带把远近几层隔开。
void main(){
  if(uMirror>.5 && vWorld.y<.001)discard;
  vec3 ray=cameraPosition-vWorld;
  float d=length(ray);
  vec3 n=normalize(vNorm);
  float altitude=vPeak.x, layer=vPeak.y, ink=vPeak.z;
  vec2 p=vec2(vLocal.x+.714*vLocal.z,vLocal.y)*.113;
  float fibre=noise2(p*vec2(2.81,.903)+vPeak.w);
  float ledge=noise2(p*vec2(.7,1.45)+fibre*.49);
  float smudge=noise2(p*vec2(3.4,1.29)+ledge*1.02);
  float l=p.x+p.y*.44+ledge*.64+.19*smudge;
  float split=noise2(vec2(l*15.2,p.y*1.84));
  float stroke=smoothstep(.5,.72,split)*smoothstep(.21,.82,fibre);
  float blot=noise2(vec2(l*8.34,p.y*11.6)+smudge);
  float spot=smoothstep(.583,.738,blot+.2*smudge)*smoothstep(.59,.9,ledge+.27*fibre);
  float edge=1.-smoothstep(.036,.33,abs(dot(normalize(ray),n)));
  float steep=1.-smoothstep(.26,.74,n.y+smudge*.17);
  float light=.44+.56*dot(n,vec3(.66,.61,-.42));
  float tone=.46+.236*light+.24*(ledge-.5)+.156*(smudge-.5)-.19*steep;
  tone-=.252*stroke+.213*spot+.116*edge;
  float specks=smoothstep(.642,.823,noise2(p*13.14)+fibre*.157)*smoothstep(.41,.88,altitude+ledge*.24);
  tone-=.31*specks;
  float sky=smoothstep(.925,.995,altitude);
  tone-=sky*(.142+.176*stroke);
  tone=mix(1.,tone,ink);
  vec2 sea=vec2(vLocal.x+.74*vLocal.z+uTime*2.12,vLocal.y);
  float fogBank=noise2(sea*vec2(.011,.089))*.63+noise2(sea*vec2(.032,.231))*.37;
  float cloud=smoothstep(.39,.72,fogBank)*(.78-.43*smoothstep(.36,.95,altitude));
  float base=1.-smoothstep(-.03,.44,altitude+.24*(fogBank-.5));
  float mist=sat(.17+.39*layer+.51*base+.09*fibre);
  mist=mix(mist,1.,cloud*(.35+.61*base));
  float curtain=smoothstep(274.,465.,d);
  mist=mix(mist,1.,curtain);
  vec3 rock=riceWash(mix(tone,1.,mist));
  // 朱日隔着远山的水汽透出，山石和近树仍遮住日轮。
  vec3 direction=-normalize(ray);
  float sun=length(direction-normalize(vec3(-.988,.127,-.094)));
  float disc=1.-smoothstep(.038,.0394,sun+.0014*(smudge-.5));
  rock=mix(rock,vec3(.897,.341,.213),disc*smoothstep(.42,.891,mist)*.81);
  float wet=smoothstep(.04,.99,uWashEvent.x+.21*(smudge-.5));
  if(abs(uWashEvent.y-3.)<.5 && layer<.4){
    float flow=smoothstep(-.025,.18,(uScroll.w-31.)*.049-altitude+.15*ledge-.02*vPeak.w);
    wet*=mix(1.,flow,smoothstep(23.,30.,uScroll.w));
  }
  // 沿着天光的同一条墨界退去，避免逐像素筛孔令后处理把整座山画成黑点。
  float edgeOfPaper=wetEdge(direction*200.);
  if(wet<.013 || edgeOfPaper<.27+.036*smudge)discard;
  wet*=smoothstep(.29,.76,edgeOfPaper);
  gl_FragColor=vec4(mix(ricePaper,rock,wet),1.);
}`;class pp{constructor(t){x(this,"vertices",[]);x(this,"meta",[]);x(this,"indices",[]);x(this,"sparse",[]);this.rnd=t}peak(t,e,s,i,o,n,r,l){const{rnd:h}=this,c=n>.8?10:n>.45?13:18,u=n>.8?16:n>.45?21:29,d=h()*q,f=h()-.5,m=h()-.5,p=r===0?.85:r===1?.42:.246,g=this.vertices.length/3,y=h()*.67+.32,v=5*h();for(let k=0;k<=c;k++){const z=k/c,A=z*.98,P=r===0?.44:r===1?.35:.18,T=k===c?.007:(1-A)**p*(1-P*Math.sin(A*2.241));for(let R=0;R<u;R++){const L=q*R/u,I=L+(.172*z+.14*Math.sin(z*4.1))*y,D=.138*Math.sin(3*L+d)+.109*Math.sin(5*L+2.16*z+d)+.087*Math.sin(9*L+z*3.43-d),B=.34*Math.cos(L-1.8)*Math.sin(5.36*z+d),U=(h()-.5)*.118,V=T*(1+D+.39*B+U),Y=s*(z+(h()-.5)*.058*Math.sin(Math.PI*z))-3.5;if(this.vertices.push(t+i*(Math.cos(I)*V+f*z*.72+.064*Math.sin(z*7+d)),Y,e+o*(Math.sin(I)*V+m*z*.83+.064*Math.cos(z*5.3+d))),this.meta.push(z,n,l,v),k===c)continue;const et=g+k*u+R,E=g+k*u+(R+1)%u;this.indices.push(et,et+u,E,E,et+u,E+u)}}const b=g+c*u;for(let k=1;k<u-1;k++)this.indices.push(b,b+k+1,b+k);const w=Math.ceil(u/2),M=k=>Math.floor(k%w*u/w);for(let k=0;k<c;k+=2){const z=Math.min(2,c-k)*u;for(let A=0;A<w;A++){const P=g+k*u+M(A),T=g+k*u+M(A+1);this.sparse.push(P,P+z,T,T,P+z,T+z)}}for(let k=1;k<w-1;k++)this.sparse.push(b,b+M(k+1),b+M(k))}bake(){const t=new Dt;return t.setAttribute("position",new Vt(this.vertices,3)),t.setAttribute("aPeak",new Vt(this.meta,4)),t.setIndex(this.indices),t.computeVertexNormals(),t.setIndex(this.indices.concat(this.sparse)),t.userData.full=this.indices.length,t.setDrawRange(0,this.indices.length),t.computeBoundingBox(),t.computeBoundingSphere(),t}}function*mp(a,t,e,s,i){const o=tt(e^3157719),n=i==="village"?0:i==="cloud"?2:Math.floor(o()*3),r=new W;a.add(r),r.name=["烟雨丘陵","苍松翠嶂","石林云海"][n];const l=new st({name:"山外山 · 披麻皴",uniforms:t.u,vertexShader:dp,fragmentShader:fp,side:jt}),h=[];for(let u=-480;u<=1440;u+=240){for(const d of[-1,1]){const f=new pp(o);for(const p of[1,.58,.07]){const g=p>.8?3:p>.3?4:3+Math.floor(o()*2);for(let y=0;y<g;y++){if(p<.3&&o()<.24)continue;const v=p>.8,b=d*((s?161:113)+p*177+o()*42),w=-(u+240*(y+.18+.62*o())/g),M=(v?89:p>.45?63:38)*(.69+.56*o()),k=(p*61+32)*(.54+.87*o())*(n===0?.77:n===2?1.17:1),z=.76+.33*o(),A=n===0?1.32:n===2?.76:1;if(f.peak(b,w,k,M*A,M*A*(.89+.38*o()),p,n,z),p<.92){const P=o()>.5?1:-1;f.peak(b+d*M*.19,w+P*.43*M,k*(.72+.32*o()),M*.68,M*.52,p,n,z),n===2&&f.peak(b-d*M*.51,w+M*.38,.57*k,.43*M,.36*M,p,n,z)}}}const m=new Q(f.bake(),l);m.name=(d<0?"西岭 · ":"东岭 · ")+u,m.layers.enable(us),r.add(m),h.push({mesh:m,start:u})}yield}const c=new cs;return{update(u){r.position.z=u,r.visible=t.u.uWashEvent.value.x>.001},setView(u,d){if(!r.visible)return;const f=r.position;for(const{mesh:m,start:p}of h){const g=m.geometry;if(Math.abs(p+120-f.z)>692){m.visible=!1;continue}if(c.copy(g.boundingBox).translate(f),m.visible=u.intersectsBox(c),!m.visible){const v=c.min.y;c.min.y=-c.max.y,c.max.y=-v,m.visible=u.intersectsBox(c)}const y=g.userData.full;d<2?g.setDrawRange(y,g.index.count-y):g.setDrawRange(0,y)}},dispose(){l.dispose()}}}const Ns=new Zt,Fs=new Zt;function Wa(a,t,e,s,i,o,n,r=0,l=0){Ns.position.set(t,e,s),Ns.rotation.set(r,i,l,"YXZ"),Ns.scale.setScalar(o),Ns.updateMatrix(),a.at("washCrane").put(Ns.matrix);for(const h of[-1,1])Fs.scale.set(h,1,1),Fs.position.set(0,.048,0),Fs.rotation.set(.114*n,0,h*n),Fs.updateMatrix(),Fs.matrix.premultiply(Ns.matrix),a.at("washWing").put(Fs.matrix)}function vp(){const a=new F,t=[];for(let s=0;s<=30;s++){const i=s/30;t.push(new ot(16*i-8,.54+2.78*Math.sin(i*Math.PI)))}t.push(new ot(8,-1.2),new ot(6.35,-1.2));for(let s=0;s<=30;s++)t.push(new ot(6.35*Math.cos(s*Math.PI/30),2.49*Math.sin(s*Math.PI/30)));t.push(new ot(-6.35,-1.2),new ot(-8,-1.2));const e=new Xi(new Cs(t),{depth:2.6,bevelEnabled:!1});a.add(e,It,[-1.3,0,0],[1,1,1],vt);for(const s of[-1,1])for(let i=0;i<=12;i++){const o=s*1.22,n=8-16*i/12,r=.54+2.78*Math.sin(i*Math.PI/12);if(a.box([o,r+.38,n],[.182,.89,.21],Et),a.oval([o,r+.89,n],[.154,.159,.154],rt,7),i<12){const l=.54+2.78*Math.sin((i+1)*Math.PI/12);a.rod([o,r+.66,n],[o,l+.66,n-16/12],.088,rt,6)}(i===2||i===10)&&(a.rod([o,r,n],[o,r+2.8,n],.061,pt,7),a.rod([o,r+2.8,n],[o+s*.61,r+2.8,n],.061,rt,7),ri(a,o+.46*s,r+2.13,n,.248))}return a.bake()}function gp(){const a=new F;a.box([0,-.65,0],[15.61,2.118,10.4],It);for(const t of[-1,1]){a.box([t*7.42,.41,0],[.81,.145,10.38],Et);for(let e=0;e<4;e++)a.rod([t*7.81,-1.14,e*3.05-4.51],[t*7.81,1.1,e*3.05-4.51],.145,rt,7),a.box([t*7.58,.053,e*2.61-3.91],[.78,.38,2.47],e%2?6254699:It)}return a.bake()}function xp(a,t,e,s,i,o,n,r){if(Math.abs(i)>230)return;const l=t.age,h=.049*Math.sin(l*1.53+r),c=.068*Math.sin(l*2.38+r),u=.021*Math.cos(l*1.54+r),d=e===0?.49:1;if(a.at("washBoat"+e).place(s,c,i,o,n,u*d,h*d),Math.abs(i)<86){const m=e===0?2.43:1.02;t.ocean.ringWorld(s,i,m*n,.73);const p=(e===0?8.8:3.4)*n;t.ocean.ringWorld(s-Math.sin(o)*p,i-Math.cos(o)*p,m*.51*n,.85)}if(Math.abs(i)>120)return;const f=(m,p,g,y)=>{const v=p*n;a.at("washPerson"+m).place(s+v*Math.sin(o),c+g*n-u*v*d,i+v*Math.cos(o),o+y+.027*Math.sin(l*1.51),n,Math.sin(r+1.4*l)*.042,h*d)};e===0&&f(1,-1,1.06,Math.PI),e===1&&f(1,2.78,.47,Math.PI),e===2&&f(2,1.47,.26,Math.PI*.68),e===3&&f(0,-2.68,.456,Math.PI)}function*yp(a,t,e,s){const i=tt(t^25610);for(let u=0;u<5;u++)a.stock("washTree"+u,44,"willow"),a.stock("washPerson"+u,48),u<4&&a.stock("washBoat"+u,12),yield;if(!e){for(let u=0;u<8;u++)a.stock("washHome"+u,14),yield;a.stock("水巷 · 石埠",40,"paper",gp()),a.stock("小桥流水",5,"paper",vp()),yield}a.stock("washCrane",146),a.stock("washWing",292),a.stock("washLotus",96),a.stock("washLeaf",179),a.stock("washKoi0",18,"shoal");for(let u=1;u<=3;u++)a.stock("washKoi"+u,54,"shoal");yield,a.stock("舟上落英",210,"paper",new F().oval([0,0,0],[.061,.015,.141],15238774,5,[0,0,0],_.Signal).bake()),a.stock("灯河",152,"paper",new F().box([0,0,0],[.61,.094,.61],pt).lathe([0,.289,0],[[.18,-.21],[.22,.15],[.15,.24]],ps,[0,0,0],_.Signal,7).oval([0,.5,0],[.106,.238,.103],16768921,6,[0,0,0],_.Signal).bake()),a.stock("苔矶",88,"paper",new F().oval([0,-.34,0],[4.1,1.11,3.38],rt,8).oval([-1.89,.13,-.91],[1.88,1.13,1.59],It,7).oval([2.46,-.43,1.65],[2.78,1.11,1.71],rt,7).bake());const o=[],n=(u,d,f,m=0,p=0,g=1)=>o.push({key:u,x:d,s:f,y:m,yaw:p,k:g});if(!e){for(const[u,d,f]of[[-1,163,47],[1,244,67],[-1,714,54],[1,788,65],...s==="village"?[[-1,437,32],[-1,554,44],[1,483,55]]:[]]){const m=u*f;n("小桥流水",m-6*u,d),n("washPerson3",m-6*u,d-.41,3.37,-u*Math.PI*.6);for(const p of[-1,1]){const g=3+Math.floor(2*i());for(let y=0;y<g;y++){const v=d+p*(12.48+10.34*y);n("水巷 · 石埠",m,v),n("washHome"+Math.floor(8*i()),m+.85*u,v,.008,-u*Math.PI/2,.873+.198*i()),y%2===0&&(n("washTree"+(i()<.53?2:4),m-4.81*u,v+.51,.51,q*i(),.97+.57*i()),y&&n("washPerson"+(i()<.5?0:4),m-6.84*u,v+2.1,.48,-u*Math.PI/2)),i()<.7&&n("washHome"+Math.floor(7*i()),m+11*u,v+1,.05,-u*Math.PI/2,1.11),n("washTree"+Math.floor(2*i()),m+19*u,v,.14,q*i(),1.46+1.48*i())}}}for(let u=0;u<41;u++){const d=83+i()*756,f=(i()>.47?1:-1)*(71+i()*29),m=.8+i()*1.8;n("苔矶",f,d,-.184,i()*6,m),n("washTree"+Math.floor(i()*4),f,d,.48,i()*q,m)}}const l=(e?[[1,13,59],[1,14,52],[3,11,48],[2,16,63],[1,-13,53],[0,82,33],[1,21,28]]:[[0,86,12],[3,-17,16],[1,16,22],[0,73,30],[2,-21,29],[1,18,40],[0,67,51],[1,14,54],[3,18.6,60],[1,-17,65],[0,84,70],[2,18,75],[1,17,81]]).map(([u,d,f],m)=>({key:u,x:d,at:f,angle:(m%3?0:Math.PI)+.214*(i()-.5),speed:1.33+1.682*i(),scale:u===0?.94+i()*.29:1.17+i()*.34})),h=Array.from({length:e?8:24},(u,d)=>({x:(d%2===0?-1:1)*(5.47+i()*7.9),s:(e?204:61)+d*(e?51:36)+i()*31,dir:i()*q,seed:i()*100,leaf:d%3===0})),c=Array.from({length:159},(u,d)=>({x:(d%2===0?-1:1)*(2+i()*26),z:i()*99,phase:i()*q,speed:2.74+i()*3.7,k:.52+.94*i()}));return u=>{const{age:d,distance:f}=u,m=u.quality.detail;if(!(d<(e?16.1:1.9))){for(const p of o){const g=f-p.s;Math.abs(g)>225||a.at(p.key).place(p.x,p.y,g,p.yaw,p.k)}for(const[p,g]of l.entries()){const y=d-g.at,v=g.x-Math.sin(g.angle)*g.speed*y,b=(10.5-Math.cos(g.angle)*g.speed)*y;e&&g.x<0&&(d>52||d<44)||!e&&Math.abs(v)<10||xp(a,u,g.key,v,b,g.angle,g.scale,p)}for(const p of h){const g=f-p.s;if(Math.abs(g)>72)continue;const y=4+m*2;if(p.leaf)for(let v=0;v<y;v++){const b=p.x+Math.sin(v*2.188)*2.38,w=g+v*1.36+.15*Math.sin(d+v),M=.022+.035*Math.cos(d*1.47+v*6.71);a.at("washLeaf").place(b,M,w,v,.54+.27*Math.sin(v*9.87),.061*Math.sin(d+v)),v%3===0&&a.at("washLotus").place(b,M+.054,w,v,.76)}for(let v=0;v<y;v++){const b=d*.68+v*2.4+p.seed,w=p.x+1.95*Math.sin(b)+Math.cos(1.36*v),M=-.29-.66*(.5+.5*Math.sin(b*.531)),k=.277+.123*Math.cos(b*.24);a.at("washKoi"+(1+v%3)).place(w,M,g+3*Math.cos(b)+v*1.57,p.dir+.619*Math.cos(b),k,.09*Math.sin(b))}}for(let p=0;p<3;p++){const g=p===1?1:-1,y=p===1?.32:-.67;for(let v=0;v<6+m;v++){const b=v%2?1:-1,w=Math.floor((v+1)/2),M=.75*Math.sin(3.48*d+.7*v+p),k=g*(39+p*14)+11*Math.sin(d*.11+p)+w*4.56*b,z=(d-[13,37,64][p])*4.6-4+w*3.44;Math.abs(z)>167||Wa(a,k,11.67+p*1.71+Math.sin(v*.95+d),z,y,1.06,M,.08,.17*Math.sin(.74*d))}}if(!e&&s!=="bloom"&&s!=="lotus")for(let p=0;p<34+m*20;p++){const g=c[p],y=(d*g.speed+g.z)%58;a.at("舟上落英").place(g.x+2.75*Math.sin(d*.74+g.phase),.24+y*.207,(g.z+d*10.5)%99-53,g.phase+d*.9,g.k,Math.sin(d*1.64+p),g.phase+d*1.34)}if(e||s==="village"){const p=e?516:338;for(let g=0;g<106;g++){const y=f-p-g*1.93+Math.sin(g*2.43)*8.1;if(Math.abs(y)>109)continue;const v=g%2?1:-1;a.at("灯河").place(v*(4.21+3.84*(1+Math.sin(g*7.93))),.091+.057*Math.sin(d*1.67+g),y,.13*d+g,.76+.41*Math.sin(g*2.519),.083*Math.sin(d+g))}}}}}const wp=[Zo,56,10.35],bp=[wp,[253,21,3.63],[419,21,3.63],[222,8,.38],[450,8,.38]],Sn=(a,t,e,s)=>-1.57+(s+1.57)*Math.sqrt(Math.max(0,1-((a-t)/e)**2)),Gs=a=>Ki(a)-.464,Xr=(a,t)=>{const e=new Cs(a.map(s=>new ot(s[0],s[1])));return new Xi(e,{depth:t,bevelEnabled:!1,curveSegments:1})};function Mp(){const a=new F,t=[];for(let s=156;s<=516;s+=2)t.push([s,Gs(s)]);const e=[];for(const[s,i,o]of[...bp].sort((n,r)=>n[0]-r[0])){const n=i>40?56:i>10?26:14;for(let r=0;r<=n;r++){const l=s-i*Math.cos(Math.PI*r/n);e.push([l,Sn(l,s,i,o)])}for(let r=0;r<n;r++){const l=s-i*Math.cos(Math.PI*r/n),h=s-i*Math.cos(Math.PI*(r+1)/n),c=(h-l)*.022,u=Sn(l,s,i,o),d=Sn(h,s,i,o),f=Math.min(.974,(Gs(l)-u)*.74,(Gs(h)-d)*.74),m=Xr([[l+c,u],[h-c,d],[h-c,d+f],[l+c,u+f]],4.97);a.add(m,[10989217,13749949,12369840,8950931][r%4],[-2.485,0,0],[1,1,1],vt);for(const p of[-2.49,2.49])a.rod([p,u,-l],[p,d,-h],.092,rt,6)}for(const r of[-1,1]){const l=s+r*(i+1.7),h=Gs(l);a.box([0,(h-4)*.5,-l],[5.28,h+4,2.88],9015434),a.box([0,h-.49,-l],[5.56,.29,3.32],13684418),a.rod([0,-3.3,-l],[0,.41,-l],3.141,rt,8,_.Paint,2.9)}}return t.push([516,-1.57],...e.reverse(),[156,-1.57]),a.add(Xr(t,4.72),It,[-2.36,0,0],[1,1,1],vt),a.bake()}function kp(a,t){const e=new F;for(let s=a;s<t;s+=3){const i=Gs(s),o=Gs(s+3),n=Math.atan2(o-i,3);e.box([0,(i+o)/2-.076,-s-1.5],[5.27,.23,3.04/Math.cos(n)],12830908,0,[n,0,0]);for(const r of[-1,1]){const l=r*2.377;e.box([l,i+.76,-s],[.33,1.51,.33],Et),e.box([l,i+1.51,-s],[.41,.13,.41],It),e.oval([l,i+1.702,-s],[.151,.24,.151],It,6);for(const h of[.19,.79,1.176])e.rod([l,i+h,-s],[l,o+h,-s-3],h>1?.106:.088,h>1?Et:It,6);for(const h of[.22,.5,.78]){const c=-s-h*3,u=i+(o-i)*h;e.box([l,u+.53,c],[.127,.681,.138],It)}(s-Zo)%24===0&&(e.rod([l,i+.81,-s],[l,i+3.85,-s],.102,pt,8,_.Paint,.069),e.rod([l,i+3.58,-s],[l+.97*r,i+3.7,-s],.071,rt,8),ri(e,l+.73*r,i+2.75,-s,.34),e.oval([l,i+3.93,-s],[.151,.21,.151],Et,7))}}return e.bake(!1,!0)}function Sp(a){const t=[[[.07,.93],[.07,.41]],[[.07,.91],[.63,.91]],[[.07,.74],[.56,.74]],[[.07,.57],[.57,.57]],[[-.04,.4],[.78,.4]],[[.118,.4],[.118,.04],[.39,.17]],[[.34,.4],[.5,.21],[.78,.046]],[[.64,.36],[.511,.232]],[[1.26,1],[1.34,.89]],[[.984,.82],[.948,.653]],[[.99,.841],[1.726,.841],[1.652,.699]],[[.91,.55],[1.78,.55]],[[1.32,.73],[1.093,.34],[1.392,.241],[1.706,.048]],[[1.565,.584],[1.47,.318],[1.273,.126],[.95,.02]]];a.box([0,15.65,9.493],[7.12,3.14,.62],pt);for(const e of[14.19,17.12])a.box([0,e,9.86],[7.05,.102,.19],14864034);for(const e of[-3.45,3.45])a.box([e,15.66,9.86],[.123,2.98,.19],14864034);for(const e of t){const s=e.map(([i,o])=>[(i-.866)*2.787,14.35+2.59*o,9.92]);a.tube(s,.102,Et,Math.max(2,s.length*2),6)}}const mo=504;function zp(){const a=new F;for(const t of[-1,1]){for(let e=0;e<5;e++){const s=(e?26.77+16*(e-1):13)*t,i=e?8.9:13.8;a.box([s,(i-2.76)/2,0],[e?16.1:11.6,i+2.76,10.62],It,0,[0,0,0],_.SeaStone);for(const o of[-5.45,5.45]){a.box([s,i*.51,o],[.38,i-.98,.3],9148306);for(const n of[2.1,i-1.26])a.box([s,n,o],[e?16:11.6,.161,.54],7503480);a.box([s,i-.51,o],[e?16:11.6,.41,.48],rt),a.box([s,1.1,o],[e?16:11.6,.61,.48],6847091);for(let n=0;n<6;n++){const r=s+(e?2.68:1.92)*(n-2.5);a.box([r,i+.688,o],[1.41,1.47,.71],10989217),a.box([r,i+1.47,o],[1.643,.23,.96],rt)}}}for(const e of[-5.86,5.86]){a.rod([t*8.82,.1,e],[t*8.82,16.57,e],.521,rt,10);for(const i of[4.45,7.45,10.45])ri(a,t*8.83,i,e+Math.sign(e)*.99,1.02);const s=t*18.26;a.rod([s,10,e],[s,22.41,e],.189,pt,8),a.rod([s-t*1.61,20.71,e],[s+t*1.61,20.7,e],.117,rt,8),a.box([s,17.5,e],[2.49,6.43,.11],11153958,0,[0,0,0],_.Signal),a.ring([s,18.56,e+.071],.756,.077,Et)}}for(let t=-7;t<=7;t++)a.box([t*2.41,16.81,6.34],[1.37,.45,.53],pt);a.box([0,15.18,0],[37.57,3.71,12.05],7832188),a.box([0,16.82,0],[39.81,.53,12.78],rt),a.box([0,13.24,0],[35,.417,11.23],pt);for(let t=-4;t<=4;t++)a.box([0,13.07,t*1.27],[15.36,.72,.374],pt);for(const t of[-1,1])for(const e of[-5,5])a.rod([t*7.74,8.89,e],[t*4.16,13.66,e],.45,pt,7),ri(a,t*5.22,10.963,e,.651);return Sp(a),a.bake(!1,!0)}function*Ap(a,t){const e=new W,s=tt(t^2137831);e.name="长安 · 丹凤门与御河",a.root.add(e);const i=a.studio,o=i.mesh(e,Mp(),"长虹卧波 · 五孔石拱"),n=[];yield;for(let f=156;f<516;f+=60)n.push(i.mesh(e,kp(f,f+60),"白石栏与挑灯")),yield;const r=i.mesh(e,zp(),"长安 · 丹凤门");r.position.z=-mo;const l=[];for(let f=0;f<5;f++)a.stock("tangHall"+f,f===3?70:28),yield;l.push({key:"tangHall0",x:0,y:16.91,s:mo,yaw:0,size:1.94});const h=new F,c=new F;for(const f of[-1,1]){for(let m=0;m<3;m++)l.push({key:"tangHall"+(m===1?2:0),x:f*(25.3+23.5*m),s:mo,y:8.97,yaw:0,size:1.29});for(let m=0;m<10;m++){if(f<0&&m>=7)continue;const p=f*(30+s()*4),g=531+17.17*m,y=-f*Math.PI/2;h.box([f*43,-.7,-g],[39,3.66,17.22],It),h.box([f*23.65,1.134,-g],[1.32,.324,17.22],rt);for(const v of[-1,1])h.box([f*23.65,1.68,-g+6.9*v],[.58,1.61,.615],Et),c.rod([f*23.72,2.01,-g+6.9*v],[f*23.72,2.01,-g+6.9*v+3.41],.079,pt,6);l.push({key:"tangHall"+(m%4===0?2:3),x:p,y:.96,s:g,yaw:y,size:1.18}),l.push({key:"tangHall"+(m%3?3:0),x:p+f*16,y:1.08,s:g+1.6,yaw:y,size:1.13}),m%3===0&&l.push({key:"tangHall4",x:p+f*34,y:.5,s:g-11,yaw:y,size:1.47+s()*.68}),m%2===0&&l.push({key:"washTree4",x:f*26.12,y:1.13,s:g-6.82,yaw:y,size:1.37}),m%2&&l.push({key:"washTree2",x:f*25.42,y:.93,s:g+6,yaw:y,size:1.26});for(let v=0;v<4;v++)l.push({key:"washPerson"+(v%2?3:4),x:f*(24.9+s()*1.62),y:1.31,s:g+4*s()-2,yaw:y+s()*.52,size:1.03});if(m%3===1){for(let v=-2;v<=2;v++){const b=f*(15+v*3),w=10.8+Math.abs(v)*.8;ri(c,b,w,-g,.49),v<2&&c.rod([b,w+1.27,-g],[b+3*f,10.8+Math.abs(v+1)*.8+1.27,-g],.04,pt,5)}for(const v of[8.25,22.17])c.rod([v*f,-1,-g],[v*f,14.8,-g],.169,rt,8)}}for(let m=0;m<11;m++){const p=f*(62+s()*54),g=372+m*34,y=m%3===1?3.8:.4;y>1&&h.box([p,1.2,-g],[37,5.45,31],It),l.push({key:"tangHall"+(m%3===0?4:1),x:p,y,s:g,yaw:-f*.39,size:1.47+s()*.5})}}for(let f=-2;f<3;f++)f&&l.push({key:"tangHall"+(Math.abs(f)===1?2:1),x:f*36,y:1,s:791+Math.abs(f)*9,yaw:0,size:1.61});const u=i.mesh(e,h.bake(),"御街 · 白石河岸");yield;const d=i.mesh(e,c.bake(),"灯市 · 朱纱成串");return yield,f=>{const m=f.distance;if(e.position.z=m,e.visible=f.age>15.9&&f.age<75,!e.visible)return;o.visible=m<716,r.visible=Math.abs(m-mo)<279,u.visible=d.visible=m>156;for(let g=0;g<n.length;g++){const y=Math.abs(m-186-g*60);n[g].visible=y<245;const v=n[g].geometry;v.setDrawRange(0,y>118&&v.userData.farCuts?v.userData.farCuts[Math.min(7,4+f.quality.farDetail)]:v.index.count)}for(const g of l){const y=m-g.s;Math.abs(y)>255||Math.abs(y)>103&&g.key.startsWith("washPerson")||g.key.startsWith("washPerson")&&f.quality.detail===0&&g.key==="washPerson4"||a.at(g.key).place(g.x,g.y,y,g.yaw,g.size)}const p=S(198,283,m)*(1-S(405,525,m));if(p>0)for(const g of[280,392,232,440])for(const y of[-2.42,2.42])f.ocean.ringWorld(y,m-g,1.61,.74*p)}}function Pp(a){const t=tt(a),e=new F,s=(i,o,n,r,l,h,c)=>{const u=[.08,.07,.035,-.08,-.19,-.37,-.53,-.71,-.87,-.98,-1],d=[.005,.56,.91,1,.85,.814,.56,.495,.23,.098,.006],f=q*t(),m=t()-.5,p=t()-.5,g=[],y=[],v=27,b=Array.from({length:v},()=>t()-.5);for(const[M,k]of u.entries())for(let z=0;z<v;z++){const A=z*q/v,P=.092*Math.sin(A*5+f)+.16*Math.sin(2*A-f)+.205*b[z],T=d[M]*(1+P+.124*(t()-.5));g.push(i+(Math.cos(A)*T+m*k)*r,o+l*(k-.083+(M<2?.008:.089)*(t()-.5)+.054*k*b[z]),n+(Math.sin(A)*T+p*k)*h);const R=M*v+z,L=M*v+(z+1)%v;M&&y.push(R,R-v,L,L,R-v,L-v)}const w=new Dt;w.setAttribute("position",new Vt(g,3)),w.setIndex(y),w.computeVertexNormals(),e.add(w,c)};s(0,0,0,6.96,10.85,6.39,It);for(let i=0;i<9;i++){const o=i*q/9,n=Math.cos(o)*4.39,r=Math.sin(o)*4.12;s(n,.25-t()*.85,r,1.62+1.03*t(),2.95+t()*5.93,1.68+1.22*t(),i%3?rt:It),e.oval([n,-.064,r],[1.6+t(),.227+.583*t(),1.36+t()],i%2?rt:pt,7)}for(let i=0;i<5;i++){const o=i*q/5,n=2.68*Math.cos(o),r=2.81*Math.sin(o),l=4.7+t()*4.21;e.tube([[n,-.13,r],[n*1.82,-1.79,r*1.82],[n*1.92,-3.84,r*1.78],[n*1.63,-l,r*1.51]],.097,pt,13,4)}return e.bake()}function Wh(a){const t=new F;for(const[i,o,n]of[[0,.7,1.21],[-.86,.162,1.36],[.95,.102,1.74]]){const r=[],l=[];for(let c=0;c<=23;c++){const u=c/23;for(let d=0;d<8;d++){const f=d*q/8,m=o*(.973-.39*Math.sin(u*2.57)+u*u*.25);r.push(n*(1-Math.exp(-u*7.33))+.39*u+.174*m*Math.cos(f),-u,i*(.84+.266*u)+m*Math.sin(f));const p=c*8+d,g=c*8+(d+1)%8;c&&l.push(p,p-8,g,g,p-8,g-8)}}const h=new Dt;h.setAttribute("position",new Vt(r,3)),h.setIndex(l),t.add(h,Et)}const e=a.stock("悬泉 · 飞练",16,"cascade",t.bake()),s=a.stock("悬泉 · 溅玉",226,"paper",new F().oval([0,0,0],[1,.66,.81],Et,6,[0,0,0],_.Paint).bake());return(i,o,n,r,l,h,c)=>{if(h<.044||c<.012||Math.abs(r)>145||(e.place(o,n,r,l,h,0,0,(n+.28)*c),c<.986||Math.abs(r)>80))return;const u=o+Math.cos(l)*1.6*h,d=r-Math.sin(l)*1.6*h,f=i.age*1.83;i.ocean.ringWorld(u,d,1.98*h,.99);for(let m=0;m<10+3*i.quality.detail;m++){const p=2.399*m,g=(f+.427*m)%1,y=(.17+.84*g)*h,v=(1.55-g)*(.145+.068*Math.cos(m*4.36))*h;s.place(u+y*Math.cos(p),h*(.082+.47*4*g*(1-g)),d+y*Math.sin(p),p,v,.68-g)}}}function Tp(){const a=new F;a.add(ji([[-2.24,.23,.17,.12],[-1.91,.74,.38,.14],[-1.44,.68,.42,.17],[-.48,.96,.75,.25],[.16,.99,.95,.11],[1.14,.85,.77,0]],14),rt),a.oval([0,-.495,-1.31],[.69,.164,1.052],Et,10,[.091,0,0]),a.oval([0,-.255,-1.321],[.687,.139,1.076],pt,10);for(const t of[-1,1]){a.oval([.76*t,.416,-.641],[.247,.251,.441],16763256,10,[.4,-t*.3,0],_.Signal),a.oval([.906*t,.428,-.79],[.134,.174,.127],pt,8),a.oval([.43*t,.43,-1.986],[.164,.106,.171],pt,7),a.tube([[t*.46,.55,-1],[t*.887,.695,-.538],[t*1.21,.953,.15],[t*1.316,1.155,.483]],.152,pt,13,6);const e=[t*1.184,1.65,1.438];a.tube([[t*.546,.72,.001],[t*.694,1.33,.647],e,[t*1.435,2.251,2.178]],.123,Et,16,7),a.rod(e,[t*1.752,2.31,1.267],.13,It,6,_.Paint,.021),a.rod([t*.762,1.38,.71],[t*.951,2.124,.683],.108,Et,7,_.Paint,.025);for(let s=0;s<5;s++)a.rod([t*.528,-.068,-2+s*.233],[t*.539,-(s===2?.614:.328),-2.07+s*.232],s===2?.113:.068,Et,5,_.Paint,.012),a.oval([t*.897,.513-.247*s,.416],[.25,.174,1.61],s%2?pt:It,7,[.51-.193*s,t*.58,.15]);a.tube([[t*.421,.09,-1.994],[t*1.618,-.22,-1.641],[t*2.507,-.645,-.32],[t*2.746,.163,1.23],[t*2.896,.647,2.572],[t*3.024,.476,3.719]],.042,ps,28,5,_.Signal),a.tube([[t*.18,-.47,-1.74],[t*.27,-1.13,-1.14],[t*.42,-1.134,-.07]],.132,rt,11,5)}return a.bake()}function _p(){const a=new F;a.oval([0,0,0],[.94,.816,.81],rt,10),a.oval([0,-.51,-.02],[.76,.377,.72],13618356,8),a.rod([0,.477,-.21],[0,1.24,.671],.239,pt,5,_.Paint,.017);for(const t of[-1,1])for(let e=0;e<3;e++){const s=(e+.465)*.754,i=.792*Math.cos(s),o=.872*t*Math.sin(s);a.oval([o,i,.054],[.118,.37,.64],e===2?It:5596256,6,[0,.31*t,t*(s-Math.PI/2)])}return a.bake()}function Cp(){const a=new F;for(const t of[-1,1]){a.box([0,-.41,9.523*t],[5.4,5.2,5.06],rt),a.box([0,2.03,9.523*t],[4.04,1.49,3.81],It),a.rod([0,.12,9.523*t],[0,17.31,9.523*t],1.027,rt,12,_.Paint,.793),a.rod([0,3.43,9.523*t],[0,14.7,9.523*t],1.034,11678497,12,_.Signal,.917);for(const e of[3.3,5.72,12.018,13.5,14.5,16.37])a.rod([0,e-.165,9.523*t],[0,e+.165,9.523*t],1.238,11775115,12);for(const e of[-1,1])ri(a,e*1.266,11.161,6.7*t,.723),a.rod([e*1.137,14,4*t],[e*1.137,9.45,9.42*t],.216,rt,7)}a.box([0,14.07,0],[2.7,1.437,25.81],pt);for(let t=-8;t<=8;t++){const e=t*1.614,s=15.48+.044*(t/1.18)**2;a.box([0,s,e],[5.61,.446,1.82],rt,0,[-t*.041,0,0]);for(const i of[-1,1])a.rod([0,s+.708,e],[i*2.9,s-.061,e],.163,pt,7);a.rod([0,s+.73,e-.87],[0,s+.73,e+.87],.286,rt,6)}for(const t of[-1,1])a.ring([t*1.41,14.14,0],1.392,.297,Et,[0,Math.PI/2,0]),a.oval([t*1.46,14.14,0],[.368,1.198,1.198],ps,10,[0,0,0],_.Signal);return a.bake()}function Zr(a,t,e){const s=e?"paper":"reflection",i=a.studio.mesh(a.root,Tp(),e?"云起 · 见首":"鳞光 · 只见水中龙",s),o=a.stock("龙脊",92,s,_p()),n=e?void 0:Wh(a),r=e?void 0:a.studio.mesh(a.root,Cp(),"龙门 · 丹柱瓦脊");if(r){for(const d of[-1,1])Be(r,-2.7,d*9.523-2.53,2.7,d*9.523+2.53,2.78),Be(r,-1.32,d*9.523-1.23,1.32,d*9.523+1.23,17.64);a.buildings.push(r)}const l=new C,h=new C,c=new C,u=(d,f,m)=>{const p=d-f*.168,g=p*.843;return e?(m.set(-62-13*Math.sin(p*.369),14.6+6.23*Math.sin(g+.14)+3.7*Math.cos(.451*p),13+37*Math.sin(p*.311)-f*.61),m.y+=25*(1-S(30,40,d))+47*S(56,65,d)):m.set(-32+8*Math.sin(p*.61),9.62+7.31*Math.sin(g),-34+(p-42)*5.21+2.13*Math.sin(g)),m};return d=>{const f=d.age;if(r){r.position.set(-35,.04,d.distance-476),r.visible=Math.abs(r.position.z)<209;const p=S(32,39,f)*(1-S(51,58,f));if(p>.01)for(const v of[-1,1])n(d,-35.5,13.88,r.position.z+v*5.72,Math.PI+.13*v,p*1.47,p);const g=j((f-41.17)/6.78),y=4*g*(1-g);if(f>39&&f<50.3){const v=-13-44*g,b=r.position.z+3*Math.sin(g*q);l.set(v,-1.7+y*10.93,b),h.set(-6.49,6.45*(1-2*g),2.78*Math.cos(g*q)),t.swim(d,l,h,2.59*S(39,41.18,f)*(1-S(47.94,50.3,f)),.19*Math.cos(g*q));for(const w of[-1,1])d.ocean.ringWorld(-35,r.position.z+w*9.523,2.758,1.54)}else t.hide()}const m=e?S(26,36,f)*(1-S(57,67,f)):S(39,44,f)*(1-S(57,66,f));if(i.visible=m>.012,!!i.visible)for(let p=0;p<89;p++){const g=p/88;u(f,p,l),u(f,p+1,c),h.subVectors(l,c);const y=Math.atan2(-h.x,-h.z),v=Math.atan2(h.y,Math.hypot(h.x,h.z)),b=(e?2.56:1.789)*(.46*m+.54*Math.sqrt(m))*(1-.85*g**2.31);p===0?(i.position.copy(l),i.rotation.set(v,y,.18*Math.sin(.77*f),"YXZ"),i.scale.setScalar(b*1.233)):o.place(l.x,l.y,l.z,y,b,v,.161*Math.sin(g*q+f),b,Math.max(b,1.11*h.length()))}}}function Rp(){const a=new F;a.add(ji([[-14,.07,.04,.48],[-13,2.5,1.71,.56],[-11,3.61,2.883,.52],[-6,4.63,3.4,.08],[0,4.085,3.19,.04],[6,2.321,1.79,.33],[11,.62,.76,.61],[14,.25,.3,.74]],26,42),rt),a.add(ji([[-13.93,.07,.04,.38],[-12,2.422,1.61,-.78],[-7,3.75,2.097,-1.34],[0,3.25,1.87,-1.48],[7,1.479,.74,-.65],[12,.38,.18,.29]],20,26),Et);for(const t of[-1,1]){a.oval([t*3.863,.368,-8.763],[.32,.39,.59],pt,8),a.oval([t*4.011,.478,-8.851],[.24,.29,.272],16764795,8,[0,0,0],_.Signal),a.oval([t*3.53,1.01,15.02],[4.73,.311,1.94],rt,13,[.16,-t*.442,.014]),a.oval([t*5.72,-1.07,1.57],[5.78,.459,1.51],rt,12,[0,-t*.63,-t*.189]);for(let e=0;e<7;e++){const s=e*.34;a.tube([[t*(2.13-s*.42),-.509-s*.32,-12.88],[t*(3.52-s*.55),-.941-s,-8.81],[t*(3.762-s*.81),-1.21-s,-4.57],[t*(2.721-s*.56),-.89-s*.86,2.84]],.055,rt,14,5)}for(let e=0;e<39;e++){const s=e*.302;a.oval([t*(4.402-.061*(s-6)**2),1+Math.sin(e*2.44)*.47,s-9.52],[.224,.123,.219],It,6)}}return a.bake()}function Lp(a){const t=a.studio.mesh(a.root,Rp(),"北冥 · 鲲背浮岛"),e=a.studio.mesh(a.root,new F().add(ji([[-5.4,.02,.05,.42],[-4.61,.66,.73,.831],[-2,1.41,1.18,.01],[1,1.34,1.19,.15],[4,.611,.59,0],[8,.118,.172,-.1]],16),rt).oval([0,.665,-5.289],[.465,.193,1.146],11113311,8).bake(),"长风 · 鹏鸟"),s=[-1,1].map(n=>{const r=new F;r.oval([n*3.83,.05,0],[4.52,.496,2.26],rt,11,[0,n*.14,0]);for(let l=0;l<14;l++)r.oval([n*(7.41+.267*l),.124,l*.392-1.7],[6.6-.2*l,.178,.67],l%3?pt:rt,8,[-.055,.367*n-.079*l*n,n*(.131-.021*l)]);return a.studio.mesh(e,r.bake(),"鹏翼 · "+n)}),i=a.stock("鲲化鹏 · 墨尘",182,"paper",new F().oval([0,0,0],[1,1,1],rt,6).bake());let o=!1;return n=>{const r=n.age,l=S(28,40,r),h=S(42.1,51.6,r),c=S(44,55,r);if(t.visible=r>=27&&r<51.6,e.visible=r>=42.1&&r<77,!t.visible&&!e.visible)return;const u=-43-5*Math.cos(.27*r),d=19.4-(r-41)*1.08,f=-10.52+16.96*l-18.5*h;if(t.position.set(u,f,d),t.scale.setScalar(1.88),t.rotation.set(.23*(1-l)-.39*h,.347+.28*Math.sin(r*.3),.083*Math.cos(r*.93),"YXZ"),t.visible){t.updateMatrix(),!o&&r>32&&(o=!0,n.effects.splash(u,d-14,n.travel,3.31,.34));for(const m of[-1,1]){n.ocean.ringWorld(u+m*5,d,6.19,1.31);const p=m*6,g=new C(1.14*m,2.91,p*.61).applyMatrix4(t.matrix);a.at("washTree0").place(g.x,g.y,g.z,.33,1.34)}}e.position.set(u-17*c,7.41+c*8.64+Math.max(0,r-54)**1.39,d+3*Math.sin(.39*r)),e.scale.setScalar(.02+1.94*S(42,49,r)),e.rotation.set(.21*Math.sin((r-44)*.243),-1.16-.34*Math.cos(.31*r),.11*Math.sin(.93*r),"YXZ");for(let m=0;m<2;m++)s[m].rotation.z=(2*m-1)*(.621*Math.sin(1.51*r)+.12);if(!(r<42||r>57))for(let m=0;m<178;m++){const p=(r-42-m%17*.297)/8.28;if(p<0||p>1)continue;const g=m*2.4+p*q,y=.36*Math.sin(p*Math.PI)*(.75+.45*Math.sin(m*3.13));i.place(u+Math.sin(g)*(4+24*p),5.8+15.3*p+2.81*Math.cos(m+.3*r),d+Math.cos(g)*14+.24*m%4,g,y,g,p,y*2.7)}}}function Ip(){const a=new F;a.lathe([0,0,0],[[.02,.01],[.84,2.77],[1.194,4.17],[1.18,5.02]],pt,[0,0,0],_.Paint,18),a.lathe([0,0,0],[[1.18,4.95],[1.15,5.81],[1.05,6.68],[.97,7.24]],Et,[0,0,0],_.Paint,18),a.rod([0,7.21,0],[0,27.93,0],.984,rt,12,_.Paint,.77);for(const t of[7.26,8.38,8.92,27.47])a.rod([0,t,0],[0,t+.334,0],1.039,11769201,12);return a.ring([0,28.64,0],.68,.131,ps,[0,0,0],_.Signal),a.bake()}function Ep(a){const t=a.studio.mesh(a.root,Ip(),"远山 · 一笔"),e=[0,1,2,3].map(()=>new Kn(a.root,a.studio,81)),s=Array.from({length:81},()=>new C),i=(o,n)=>{const r=j(o);return n.set(-33-17*Math.sin(r*Math.PI)+4*Math.sin(13*r),.116+(12.7+3*Math.sin(19*r))*Math.sin(3*Math.PI*r)**2,46-r*63)};return o=>{const n=o.age,r=S(29,33,n)*(1-S(54,64,n));if(t.visible=r>.003,!t.visible){for(const h of e)h.mesh.visible=!1;return}const l=j((n-33)/21.15);i(l,t.position),t.position.y+=61*(1-r),t.rotation.set(-.39-.067*Math.sin(n),.15*Math.cos(n*.62),-.317),t.position.y<.81&&o.ocean.ringWorld(t.position.x,t.position.z,1.14,1.3);for(let h=0;h<81;h++)i(l*(1-h/80),s[h]),s[h].y-=.021*h;for(let h=0;h<e.length;h++)e[h].draw(s,(h?.13:.92)*r*S(0,.08,l),.28*n,[0,.93,-.84,1.18][h])}}const Yr=new C,bi=new C;function zn(a,t){const e=a<40,s=e?S(4.32,7.13,a):1-S(82.14,85.16,a),i=e?S(7.7,13.36,a):1-S(74.6,81.66,a),o=e?S(9.21,12.28,a):S(76.32,79.82,a),n=e?1:-1;return t.set(1.478+5.73*s+2.45*i+1.46*Math.sin(i*4.72),1.78-2.32*s+1.22*Math.sin(s*Math.PI)+3.77*(4*o*(1-o)),4.1+(e?18:1)*s+n*4.67*i-6.41*o)}function Kr(a,t,e){const s=tt(e^19285),i=a.stock("落墨成花",262,"paper",new F().oval([0,0,0],[.041,.62,.041],pt,5).bake()),o=t?void 0:a.stock("莲塘 · 清茎",21,"paper",new F().tube([[.23,-1,.14],[.042,-.31,.063],[0,.06,0],[0,.59,0]],.054,rt,9,5).bake()),n=Array.from({length:241},(r,l)=>({x:(l%3?1:-1)*(4.12+s()*34),z:s()*99-61,k:.71+s()*.96,start:s()*57,spin:q*s(),drift:s()}));return r=>{const l=r.age,h=S(25,34,l)*(1-S(59,68,l));if(h===0)return;const c=r.quality.detail;let u=0;for(let d=0;d<(t?96+46*c:55+26*c);d++){const f=n[d],m=f.x,p=(f.z+118+l*7.84)%119-65,g=(l*.19+f.start)%1,y=f.spin+l*.53;if(t&&g<.52){i.place(m+.084*Math.sin(y),(.52-g)*63.52,p,y,h*f.k,.017,.139);continue}const v=g-(t?.52:0),b=t?.48:1;t&&v<.121&&Math.abs(p)<37&&r.ocean.ringWorld(m,p,.19+v*6.3,.94);const w=h*S(0,.112,v)*(1-S(b-.17,b,v)),M=f.k*w;M>.046&&u<70&&(a.at("washLeaf").place(m,.028+.039*Math.sin(y),p,y,M,.132*Math.sin(y*.5)),d%4!==0&&(a.at("washLotus").place(m,.051+.038*M,p,y,M,.01,.07,M*(1.73-.73*w)),u++));const k=S(.06,b,v)*h;k>.018&&a.at("舟上落英").place(m+Math.sin(y+v)*3*k,12.47*k*f.drift+.12,p,y,2.83*w,y*.6,l*1.7+d,1.56*M,2.31*M)}if(o)for(let d=0;d<16;d++){const f=d*2.39996,m=l-d*.42,p=S(32.7,38.3,m)*(1-S(48.6,55.2,m));if(p<.018)continue;const g=-25.73+Math.cos(f)*(5.51+d*.42),y=-6+Math.sin(f)*(9+d*1.074)+(l-44)*1.66,v=2.91+.98*Math.sin(d*3.71)+.68*Math.cos(1.39*d),b=v*p,w=.085*Math.sin(m*1.17+d),M=.12+.219*b+.082*Math.sin(.67*l+d),k=.34+.66*S(.28,.96,p);if(o.place(g,0,y,f,b,0,0,1.93*M,b),a.at("washLeaf").place(g,.036,y,f,b*.991,w*.39,.021,b*.42),a.at("washLotus").place(g,M,y,f,b*k,w,w*.86,b*(1.27-.36*k)),p<.5&&r.ocean.ringWorld(g,y,b*1.35,.68),d%2===0&&m>38.5){const z=m-38.5,A=S(0,1.78,z),P=S(0,.62,z)*(1-S(8.4,10,z));P>.01&&Wa(a,g-2.58*z,M+v*.471+z*(1.74+.44*Math.cos(f))*A,y+3.48*z,2.5,.955*P,.84*Math.sin(4.9*z+d),.46-.38*A,w*2)}}}}function Dp(a){return t=>{const e=t.age,s=S(23,35,e)*(1-S(58,72,e));if(s<.01)return;const i=56+19*t.quality.detail;for(let o=0;o<i;o++){const n=o*2.39996,l=-43+(12.1+8.84*Math.cos(o*2.1))*Math.sin(n+e*.27)+12.47*Math.sin(.313*e),c=-(o%5)*8.42+28.3*Math.cos(n+e*.27)+2.4*(e-43),u=S(29,42,e)*(1-S(48,60,e)),d=4.2+o%7*1.84+Math.sin(e+o)*1.74,f=3.12+13.1*Math.abs(Math.sin(c*.085))+.97*Math.sin(n),m=.85*Math.sin(e*4.1+o*3.94)*(.84-.67*u);Wa(a,l,Math.max(1.66,wt.lerp(d,f,u)),c,-1.571+n+e*.27,s*(.541+.38*(o%3)),m,.134*Math.sin(1.31*e+o),.41*Math.cos(e*.56+o))}}}function Np(a){const t=[0,1,2].map(o=>a.stock("镜中悬山"+o,6,"paper",Pp(245+43*o))),e=Wh(a),s=a.studio.mesh(a.root,new F().oval([0,0,0],[8.94,8.94,8.94],Et,20).ring([0,0,0],9.34,.17,pt,[0,Math.PI/2,0]).bake(),"水中月","reflection"),i=a.stock("镜中独钓",1,"reflection",new F().oval([0,0,0],[1.2,.27,5.4],pt,16).oval([0,1.12,0],[.81,1.07,.71],rt,9).lathe([0,2.08,0],[[1.1,0],[.13,.73]],It,[0,0,0],_.Paint,11).tube([[0,1.4,-.63],[.21,2.66,-3.39],[0,2.48,-5.94],[0,.14,-6.56]],.047,pt,16,4).bake());return o=>{const n=o.age,r=S(24,37,n)*(1-S(57,68,n));if(s.visible=r>.03,!!s.visible){s.position.set(-66,11+64*(1-r),-12+12*Math.sin(n*.213)),i.place(-26,1.06,(n-45)*2.56,.45,r*1.31);for(let l=0;l<15;l++){const h=(l%3?1:-1)*(35+11*(l%4)),c=153-l*23.17+(n-45)*3.7,u=1.47+Math.sin(l*8.23)*.74,d=13+10*u+64*(1-r)+1.86*Math.sin(.41*n+l),f=l*1.85;if(t[(l+Math.floor(l/3))%3].place(h,d,c,f,u),l%4!==1){const m=(h<0?0:Math.PI)+.86*Math.sin(l*2.52);e(o,h+Math.cos(m)*4.71*u,d+.12,c-Math.sin(m)*4.71*u,m,u*(1.27+.295*Math.sin(l)),S(.43,.97,r))}a.at("washTree0").place(h,d,c,l,u),a.at("washTree1").place(h+2.37*u,d-.46,c-1.73*u,l,u*.68),l%3!==1&&a.at("washHome7").place(h-2.87*u,d,c+1.62*u,l,u*.61)}}}}function Fp(a){const t=new F().rod([0,.2,0],[0,5.1,0],.084,pt,6),e=new Cs([[.07,4.7],[2.94,4.32],[2.16,3.68],[3.04,2.84],[.05,2.42]].map(([i,o])=>new ot(-i,o)));t.add(new Xi(e,{depth:.036,bevelEnabled:!1}),11873574,[-.018,0,0],[1,1,1],[0,Math.PI/2,0],_.Signal);for(const i of[-1,1]){const o=.039*i;t.oval([o,3.61,1.08],[.038,.339,.574],Et,10,[-.135,0,0]).oval([o+.036*i,3.686,.827],[.031,.068,.062],pt,7);for(const n of[-1,1])t.rod([o,3.551,1.421],[o,3.58+n*.281,1.993],.075,Et,6,_.Paint,.141)}const s=a.stock("春社 · 扬帆",10,"paper",t.bake());return i=>{const o=i.age;for(let n=0;n<7;n++){const r=-13.7-3.41*(n%3),l=(o-46.7)*6.4-15.87*(n-3);if(Math.abs(l)>84)continue;const h=.126*Math.sin(n+o*2.12),c=.048*Math.sin(n+o*1.19);a.at("washBoat2").place(r,h,l,0,1.38,0,c),s.place(r,h,l,0,1.1,0,c),a.at("washPerson1").place(r,h+.284,l-1.67,Math.PI,1.14,.09*Math.sin(2.6*o),c),a.at("washPerson4").place(r,h+.284,l+1.46,Math.PI/2,1.19,0,c),i.ocean.ringWorld(r,l-3.36,1.77,.71)}}}function Op(a,t,e,s){const o={dragon:()=>Zr(a,s,!1),kun:()=>Lp(a),brush:()=>Ep(a),lotus:()=>Kr(a,!1,e),cranes:()=>Dp(a),mirror:()=>Np(a),village:()=>Fp(a),cloud:()=>Zr(a,s,!0),bloom:()=>Kr(a,!0,e)}[t](),n=new C;return r=>{o(r);const l=r.age;if(l>4.21&&l<17.43||l>72&&l<85.51){zn(l,Yr),zn(l+.035,n),zn(l-.035,bi),bi.subVectors(n,bi).multiplyScalar(14.2857),bi.z-=1.48;const h=S(4.22,5.6,l)*(1-S(14,17.39,l))+S(72,75,l)*(1-S(84.14,85.43,l));s.swim(r,Yr,bi,1.3*h,Math.sin(l*2.83)*.187)}else(t!=="dragon"||l<38||l>51)&&s.hide();for(let h=0;h<4;h++){const c=(l-[19.1,25.6,62.17,67.94][h])/3.62;if(c<0||c>1)continue;const u=(h%2?1:-1)*(8.49+2.92*Math.sin(c*3.14)),d=-8.14+18*c,f=-.93+c*(1-c)*(14.6+h);a.at("washKoi0").place(u,f,d,Math.PI+.21*Math.cos(c*3.14),1.18,Math.atan2((1-2*c)*(14.6+h),12),.24*Math.sin(c*q)),Math.abs(f)<1.21&&r.ocean.ringWorld(u,d,1.41,.9)}}}function*Bp(a,t,e,s="dragon"){const i=new W,o=new ch(a);i.name=e?"锦鲤入长安":"一川入墨";const n=new ru(i,o);let r,l=!1;const h=()=>{o.dispose(),r?.()};try{const c=yield*mp(i,a,t,e,s);r=c.dispose;const u=yield*yp(n,t,e,s),d=new dh(i,o);yield;let f;if(e){const p=yield*Ap(n,t);f=g=>{p(g),d.story(g.age,g)}}else f=Op(n,s,t,d);let m;return l=!0,{root:i,update(p){m=p,n.begin(),c.update(p.distance),u(p),f(p)},obstacles(p){!e&&a.u.uWashEvent.value.x>.32&&n.obstacles(p)},setView(p,g){m&&(c.setView(p,m.quality.farDetail),n.draw(m.quality,p,g))},dispose:h}}finally{l||(h(),Wt(i))}}const Wp=`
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
`,Up=`
${ae}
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
`;function qp(a){return new st({uniforms:a,vertexShader:Wp,fragmentShader:Up,name:"冰山 · 融蚀与透光"})}function Vp(a,t){const e=new W;e.name="帝企鹅 · 冰缘群落";const s=[],i=(g,y=!1)=>{const v=new bt().add(g).bake();if(y){v.scale(-1,1,1);const w=v.index.array;for(let M=0;M<w.length;M+=3){const k=w[M];w[M]=w[M+1],w[M+1]=k}}const b=new lt(v,a.materials.paint,g==="penguinFoot"?156:78);return b.frustumCulled=!1,b.instanceMatrix.setUsage(mt),b.name=g,b.layers.enable(ds),s.push(b),e.add(b),b},o=[i("penguin"),i("penguinYoung")],n=[i("penguinHead"),i("penguinHeadYoung")],r=[i("penguinWing",!0),i("penguinWing")],l=i("penguinFoot"),h=new Zt,c=new Zt,u=new J;function d(g,y,v,b,w,M,k){c.position.set(y,v,b),c.rotation.set(w,M,k,"YXZ"),c.updateMatrix(),g.setMatrixAt(g.count++,u.multiplyMatrices(h.matrix,c.matrix))}const f=8.6+t()*1.26,m=[{at:f,x:-8.7,z:-9.81,splashed:!1},{at:f+9.58,x:16.74,z:-5.57,splashed:!1}],p=Array.from({length:11},(g,y)=>{const v=y===3?m[0]:y===6?m[1]:void 0,b=v?v.z-v.at*K:-6-(f+(y-3)*3.18)*K,w=y%2===0,M=w?13.34+2.1*t():-9.14-4.4*t(),k=6+Math.floor(5*t()),z=w?-.44:1.22;return Array.from({length:k},(A,P)=>{const T=!!v&&P===0,R=!T&&P>1&&t()<.29,L=!v&&!R&&P===1,I=!T&&!L&&(t()<.53||!!v),D=v?w?11.26:-14.6:M;return{child:R,dive:T,water:v,slide:L,walk:I,z:b+(T?3.48:P%4*1.77-3.18+.37*t()),x:T&&v?v.x:D+Math.floor(P/4)*1.16+.31*t(),yaw:T?0:L?.19:z+t()*1.42-.71,phase:q*t(),speed:1.7+t()*.77,scale:(.96+.19*t())*(R?.594:1)}})});return{group:e,update({age:g,amount:y,distance:v,travel:b,quality:w,effects:M,ocean:k}){const z=w.flora;if(e.visible=y>.49&&z>0,!e.visible)return;const A=g<f+5.9?m[0]:m[1],P=A.z+(g-A.at)*K;a.u.uDive.value.set(A.x,P);const T=g-A.at;!A.splashed&&T>=.78&&(w.particles>0&&T<1.61&&M.splash(A.x,P+.36,b,.41,1,-1,0,!0),A.splashed=!0),Math.abs(P)<31&&k.ringOnRail(A.x,P,1.59,.72);for(const R of s)R.count=0;for(const R of p){const L=Math.min(R.length,Math.ceil(R.length*(.46+.46*z)));for(let I=0;I<L;I++){const D=R[I],B=D.z+v;if(B<-46||B>68||D.dive&&(D.water!==A||T>1.5))continue;const U=g*D.speed*Math.PI+D.phase,V=Math.sin(U),Y=D.walk?1:D.slide?.14:.04,et=Math.max(0,T),E=D.dive?j(et):0,O=D.dive?S(-.26,.06,T):0,H=D.dive?4.08*et:D.slide?2.71*Math.tanh(B*.095):D.walk?1.24*Math.tanh(B*.057):0,G=D.dive?3.97*et-4.905*et*et-.13*(O-S(.02,.17,T)):0,it=D.yaw+.067*V*Y,ht=D.slide?-1.41+.035*V:-.064*Math.sin(.49*U)-2.66*S(0,1,E)-.3*O;h.rotation.set(ht,it,Y*.144*V+.033*Math.sin(.42*U),"YXZ"),h.scale.setScalar(D.scale),h.position.set(D.x-Math.sin(it)*H,.091+G+D.scale*(D.slide?.307:.029*Math.abs(V)*Y),B-Math.cos(it)*H),k.path?.bent&&k.path.mount(h,h.position.z,h.position.x,it),h.updateMatrix();const gt=Number(D.child);o[gt].setMatrixAt(o[gt].count++,h.matrix);const $=.73*Math.sin(.272*U)+.26*Math.sin(.85*U),nt=.163*Math.cos(.41*U)+.27*Math.max(0,Math.cos(.72*U))**8;d(n[gt],0,.814,-.02,D.slide?1.12:nt,$*(1-O),-.044*V);for(const at of[-1,1]){const kt=at*V*Y,Bt=.136+.104*Math.cos(U*.61)+.49*O+.58*Number(D.slide);d(r[at>0?1:0],at*(D.child?.196:.161),.708,0,.19*kt,.07*V,at*Bt),d(l,.084*at,.081+.083*Math.max(0,kt),-.014-.128*at*Math.cos(U)*Y,.23*kt,-at*.23,0)}}}for(const R of s)R.visible=R.count>0,R.visible&&(R.instanceMatrix.clearUpdateRanges(),R.instanceMatrix.addUpdateRange(0,16*R.count),R.instanceMatrix.needsUpdate=!0)}}}const Ho=-142,jp=1.82;function Hp(a,t,e,s){const i=new W;i.name="冰架 · 活动断层";const o=s||e()<.46,n=8.6+e()*10.18,r=-35-n*K;i.position.set(Ho,0,r);const l=Array.from({length:3},(f,m)=>{const p=new Q(new bt().add("serac"+m).bake(),t);return p.name="冰柱 "+(m+1),i.add(p),p}),h=new lt(new bt().add("calf0").bake(),t,54),c=new lt(new bt().add("calf1").bake(),t,136);for(const f of[h,c])f.frustumCulled=!1,f.instanceMatrix.setUsage(mt);i.add(h,c);const u=Array.from({length:h.count+c.count},()=>({x:e(),y:e(),z:e(),dir:e()*q,delay:e()*.63})),d=new Zt;return{group:i,origin:r,update(f,m,p){const g=o?f-n:-1,y=g-jp;for(let v=0;v<3;v++){const b=Math.max(0,g-.158*v),w=S(0,.85,b),M=Math.max(0,b-.31),k=l[v];k.visible=b<3.47,k.position.set(9.38+.38*v+1.47*w+3.42*M,9.7-4.905*M*M,(v-1)*(4.038+.68*b)),k.rotation.set((v-1)*.1*b,.062*b,-.089*w-(.35+.069*v)*M*M)}y>=0&&y<5&&a.u.uCalving.value.set(Ho+24,r+m,y),h.count=c.count=0,g>0&&g<6.8&&u.forEach((v,b)=>{const w=b>=54,M=(w?y:g)-v.delay;if(M<0||M>4.32||w&&v.y>.49*p)return;const k=w?5.24+13*v.y:4.61*v.y,z=w?0:11.17+v.y*17.41,A=w?5.32:4.98,P=w?24:11,R=(w?.67+v.x*1.51:.63+1.44*v.x)*S(0,.17,M)*(1-S(1.68,3.74,M));if(d.position.set(P+A*M*(1.39+Math.cos(v.dir)),z+k*M-4.905*M*M,(v.z-.5)*15.86+Math.sin(v.dir)*M*7.26),d.position.y<-2.7)return;d.rotation.set(M*(1.94+v.x),v.dir+1.12*M,w?.1:v.z*5.52*M),d.scale.set(R,R*(w?1.82:.93),R),d.updateMatrix();const L=w?c:h;L.setMatrixAt(L.count++,d.matrix)});for(const v of[h,c])v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0)}}}function*$p(a,t,e){const s=tt(t),i=new W,o=new W;i.name="镜海冰原",o.name="冰蚀海岸";const n=qp(a.u),r=Hp(a,n,s,e);o.add(r.group),yield;const l=[],h=[];for(let w=0;w<4;w++)l.push(new bt().add("shelf"+w).bake()),yield;for(let w=0;w<12;w++)h.push(new bt().add("berg"+w).bake()),yield;for(let w=-9;w<=10;w++){const M=new Q(l[Math.floor(s()*4)],n);if(M.position.set(Ho-(w===0?0:7.41*s()),0,r.origin+73*w),M.scale.set(1,w===0?1.13:.59+s()*.71,1.09),o.add(M),w%2===0){const k=new Q(l[(w+12)%4],n);k.position.set(Ho-77,0,r.origin+79*w+27),k.scale.set(1.68,.94+s()*1.14,2.25),o.add(k)}}const c=[],u=Array.from({length:12},(w,M)=>M);for(let w=11;w>0;w--){const M=Math.floor(s()*(w+1));[u[w],u[M]]=[u[M],u[w]]}for(let w=0;w<27;w++){const M=-497+w*24+s()*9.5,k=w%3===1,z=u[w%12],A=new Q(h[z],n),P=k?-19-14*s():-49-49*s(),T=k?.27+.45*s():.69+.93*s();A.position.set(P,0,M),A.rotation.y=z===4||z===5?-.44+.44*s():s()*q;const R=Math.abs(M-r.origin)<39;A.scale.set(T,T*(R?.28:.62+.68*s()),T),A.name="航道冰山",De(A,"berg"+z,void 0,!0),c.push({rock:A,lane:P,z:M,yaw:A.rotation.y}),o.add(A)}const d=new lt(new bt().add("calf1").bake(),n,141),f=new Zt;for(let w=0;w<d.count;w++){const M=.24+1.37*s();f.rotation.set(s()*.35,s()*q,s()*.35),f.position.set(-17.8-78*s(),-.156*M,-431+s()*537),f.scale.set(M*1.32,M*.58,M*1.52),f.updateMatrix(),d.setMatrixAt(w,f.matrix)}const m=d.instanceMatrix.array.slice(),p={x:0,z:0,yaw:0,bank:0},g=new J,y=new J;let v=!1;d.frustumCulled=!1,d.instanceMatrix.setUsage(mt),o.add(d),yield;const b=Vp(a,s);return i.add(o,b.group),ee(i),{root:i,update(w){const{distance:M,amount:k,age:z,quality:A}=w;o.position.set(0,-94*(1-S(.058,.949,k)),M),o.visible=k>.058;const P=w.ocean.path;for(const{rock:T,lane:R,z:L,yaw:I}of c){const D=L+M;T.visible=Math.abs(D)<422,T.visible&&P&&P.mount(T,D,R,I,M)}if(P?.bent){for(let T=0;T<d.count;T++){y.fromArray(m,16*T);const R=y.elements[14]+M;Math.abs(R)<431&&(P.sample(R,y.elements[12],p),y.premultiply(g.makeRotationY(p.yaw)),y.elements[12]=p.x,y.elements[14]=p.z-M),d.setMatrixAt(T,y)}d.instanceMatrix.needsUpdate=v=!0}else v&&(d.instanceMatrix.array.set(m),d.instanceMatrix.needsUpdate=!0,v=!1);r.update(z,M,A.particles),b.group.position.y=-1.65*(1-S(.53,.951,k)),b.update(w)},dispose(){n.dispose()}}}const Gp={rift:kf,reef:Tf,polar:$p,harbor:up,starry:Kf};class Xp{constructor(t,e){x(this,"asset");x(this,"assembling");x(this,"frustum",new Zi);x(this,"vp",new J);x(this,"warmup",[]);x(this,"mirrored",!1);x(this,"serial",-1);x(this,"kind");x(this,"dream");x(this,"detail");this.scene=t,this.palette=e}prepare(t,e="ordinary"){const s=t.predict(e),i=this.palette.u,o=t.amount,n=Ut(t.active),r=t.active==="changan",l=n?t.age:0,h=s==="ink"?t.dream??t.diary?.dream(t.seed,t.preview)??"dragon":void 0,c=S(r?15.35:.1,r?21.6:11,l),u=S(r?67.5:80,t.duration,l),d=t.invitation?r?(t.preview?S(0,3.4,l):1)*(1-S(70,75,l)):1-S(1,8,t.remaining):S(0,7.5,l)*(1-S(81,90,l)),f=S(r?16.3:2,r?23:11,l)*(1-S(r?67:79,t.duration,l)),m=S(27,40,l)*(1-S(56,69,l));i.uScroll.value.set(c,u,d,l),i.uWashEvent.value.set(f,h?Os.indexOf(h)+1:0,m,Number(r)),i.uKoiTrack.value.set(0,0,0,0);const p=t.active==="harbor"?t.edge:0;i.uHarbor.value.set(S(0,3.7,p),.28*S(.05,1.58,p)*(1-S(1.58,3.92,p)));const g=t.active==="starry"?t.age:0;if(i.uHarborDoor.value.w=0,i.uStarTime.value=g,i.uFall.value.z=i.uBreach.value.z=-1,i.uGallery.value=t.letter&&t.active?S(.3,4.5,t.edge):0,t.letter){const y=t.active?t.edge:0;i.uOil.value.set(S(0,4.5,y),S(.65,5,y),S(2.1,5.7,y),S(1.1,4.8,y))}else i.uOil.value.set(S(0,4.5,g)*(1-S(86,90,g)),S(2.2,7.1,g)*(1-S(83,88,g)),S(5.25,10,g)*(1-S(80,85,g)),S(32,45,g)*(1-S(64,76,g)));if(i.uPassage.value.set(t.active==="rift"?o:0,t.active==="reef"?o:0,t.active==="polar"?o:0,0),i.uSectionZ.value=t.age*K,i.uCalving.value.z=-1,i.uDive.value.y=900,(this.asset||this.assembling)&&(this.serial!==t.serial||t.remaining>8||s!==this.kind||h!==this.dream)&&this.dispose(),!this.asset&&t.remaining<=8){this.kind=s,this.dream=h,this.assembling??(this.assembling=t.letter?Yf(this.palette,t.seed):s==="changan"||s==="ink"?Bp(this.palette,t.seed,s==="changan",h):Gp[s](this.palette,t.seed,t.preview)),this.serial=t.serial;const y=performance.now()+1.35;let v=this.assembling.next();for(;!v.done&&(t.remaining<.25||performance.now()<y);)v=this.assembling.next();if(!v.done)return;if(this.asset=v.value,this.assembling=void 0,this.detail=Ut(s)?void 0:Oe(this.asset.root),this.asset.root.visible=!1,!t.active){const b=new Set(Object.values(this.palette.materials));this.asset.root.traverse(w=>{!(w instanceof Q)||Array.isArray(w.material)||b.has(w.material)||(b.add(w.material),this.warmup.push(w))})}this.scene.add(this.asset.root)}}update(t,e,s,i,o,n,r,l,h){this.asset&&(this.mirrored=Ut(t.active)||t.active==="polar"||t.inPort||t.active==="starry",this.asset.root.visible=Ut(t.active)?!0:t.active==="harbor"?t.inPort:t.amount>0,this.asset.root.visible&&(this.detail?.(i.detail),this.asset.update({age:t.age,amount:t.amount,dt:r,speed:this.palette.u.uSpeed.value,otherHead:this.palette.u.uPassing.value.x,distance:this.palette.u.uSectionZ.value,travel:e,port:l,calling:h,weather:s,quality:i,ocean:o,effects:n})))}obstacles(t){const e=this.asset?.root;if(e?.visible){if(this.asset?.obstacles?.(t),this.kind==="polar"){const s=e.getObjectByName("冰蚀海岸");if(s?.visible)for(const i of s.children)i.visible&&i.name==="航道冰山"&&Math.abs(i.position.z+s.position.z)<134&&Math.abs(i.position.x)<127&&t.push(i)}else if(this.kind==="harbor")for(const s of e.children)!s.visible||!(s instanceof W)||(s.name==="潮退旧岸"?t.push(...s.children):s.name.includes("站")&&t.push(s))}}nextMaterial(){return this.warmup.shift()}visitors(t){this.asset?.root.visible&&this.asset.visitors?.(t)}setView(t,e){!this.asset?.root.visible||!this.asset.setView||(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.asset.setView(this.frustum.setFromProjectionMatrix(this.vp),t,e))}reflect(t){if(this.mirrored||!this.asset?.root.visible)return t();const e=this.asset.root;e.visible=!1;try{t()}finally{e.visible=!0}}dispose(){this.warmup.length=0,this.assembling?.return(void 0),this.assembling=void 0,this.asset&&(this.asset.dispose?.(),Wt(this.asset.root),this.asset=void 0,this.detail=void 0)}}class Zp{constructor(t){x(this,"air",new ot);x(this,"target",new ot);this.u=t}update(t,e,s){const i=this.u,o=i.uTime.value,n=Nn(e,s),r=n.direction*q/360,l=Math.min(22,n.speed);this.target.set(-Math.sin(r)*l,Math.cos(r)*l);const h=1+.119*Math.sin(o*.71)+.061*Math.sin(1.793*o+1.83);this.air.lerp(this.target,t<0?1:1-Math.exp(-1.17*t)),i.uWind.value.copy(this.air).multiplyScalar(h),i.uFlow.value.addScaledVector(i.uWind.value,Math.max(0,t));const c=i.uWet.value;if(e.wet>0){const u=.52+.48*e.wet,d=.39+.61*e.wet;c.x=t<0?u:Ot(c.x,u,.97,t),c.y=t<0?d:Ot(c.y,d,.44,t),i.uDrip.value=t<0?e.wet:Ot(i.uDrip.value,.24+.76*e.wet,1.3,t)}else{const u=i.uDay.value*(1-.79*i.uDeck.value),d=Math.max(0,t)*(.47+.59*u+.038*this.air.length()+1.6*e.snow);c.x=Math.max(0,c.x-d/59),c.y=Math.max(0,c.y-d/103),i.uDrip.value=Math.max(0,i.uDrip.value-d/31)}}}const Yp=`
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
`,Kp=`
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
`;class Jr{constructor(t,e,s){x(this,"mesh");x(this,"matrix",new J);x(this,"tint");x(this,"index",0);this.max=e;const i=s?new Yi(1,0):new Me(1,0);this.tint=new We(new Float32Array(e*4),4),this.tint.setUsage(mt),i.setAttribute("aTint",this.tint);const o=new st({uniforms:{uMirror:t.uMirror,uViewport:t.uViewport},vertexShader:Yp,fragmentShader:Kp,transparent:!0,depthWrite:!1,defines:s?{GLOW:1}:{},blending:s?gs:fa});this.mesh=new lt(i,o,e),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.renderOrder=s?7:6,this.mesh.count=0}put(t,e,s,i,o,n,r,l,h=0,c=0){this.index>=this.max||l<.004||(this.matrix.set(i,h,0,t,0,o,0,e,0,c,n,s,0,0,0,1),this.mesh.setMatrixAt(this.index,this.matrix),this.tint.setXYZW(this.index,(r>>16)/255,(r>>8&255)/255,(r&255)/255,l),this.index++)}finish(){this.mesh.count=this.index,this.mesh.visible=this.index>0,this.index&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,16*this.index),this.mesh.instanceMatrix.needsUpdate=!0,this.tint.clearUpdateRanges(),this.tint.addUpdateRange(0,4*this.index),this.tint.needsUpdate=!0),this.index=0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Mi=[16735616,16762962,7072767,9018111,16417788,8454081,16749141],ki=tt(742832),yt=Array.from({length:5120},()=>[ki(),ki(),ki(),ki(),ki()]);class Jp{constructor(t,e){x(this,"mesh");x(this,"matrix",new J);x(this,"center",new C);x(this,"anchors",[1.231,4.291,5.817,7.348,10.563,12.091,13.618]);x(this,"fans",[1.323,7.675,11.479,14.613]);x(this,"scale",new C);this.u=e;const s=new Dt,i=[],o=[],n=new Me(1,0),r=n.getAttribute("position"),l=new C;for(const[c,u,d]of[[.104,1.46,.17],[1.675,1.08,.156],[-.64,.475,.123],[.935,.38,.109]])for(let f=0;f<r.count;f++)l.fromBufferAttribute(r,f),o.push(Math.abs(l.z)),l.set(l.x*.17,l.y*d,l.z*u).applyAxisAngle(Qp,c),i.push(l.x,l.y,l.z);n.dispose(),s.setAttribute("position",new Vt(i,3)),s.setAttribute("aTip",new Vt(o,1));const h=new st({name:"Sea/SunGlints",uniforms:e,depthWrite:!1,transparent:!0,blending:gs,vertexShader:`
        ${Ca}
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
        ${ae}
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
      `});this.mesh=new lt(s,h,48),this.mesh.name="日光星芒",this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.count=0,t.add(this.mesh)}flash(t,e,s){const i=t*Math.sin(Math.PI*e)**2;i<=.007||(this.matrix.makeRotationX(s+.13*e),this.matrix.scale(this.scale.setScalar(i)),this.matrix.setPosition(this.center),this.mesh.setMatrixAt(this.mesh.count++,this.matrix))}update(t,e){const s=this.u;if(this.mesh.count=0,this.mesh.visible=s.uGlints.value>.5&&s.uSun.value.y>.03&&s.uDeck.value<.85,!!this.mesh.visible){for(let i=0;i<e.length;i++)for(let o=0;o<3;o++){const n=t+3.719*i+1.375*o,r=2.55+.346*i+.71*o,l=Math.floor(n/r),h=(n-l*r)/(.52+o*.163);if(h>=1)continue;const[c,u,d]=yt[(l*73+119*i+59*o)%yt.length];if(o===0){const f=this.anchors[Math.floor(c*this.anchors.length)];this.center.set(u<.43?1.55:1.528,u<.43?2.007:3.084,f+(d-.5)*.793)}else if(o===1)this.center.set(1.534,3.615,.45+15.2*c+h*.41);else{const f=this.fans[Math.floor(c*this.fans.length)];this.center.set(.417+.081*(Math.floor(d*7)-3),4.21,f+(h-.5)*.36)}this.center.applyMatrix4(e[i].matrix).applyMatrix4(e[i].parent.matrix),this.flash((.26+.204*u)*(1-.74*s.uPack.value),h,.41*d-.18)}if(s.uIce.value<.95&&s.uPassage.value.x<.03)for(let i=0;i<29;i++){const[o,n,r]=yt[214+i],l=t+o*4.9,h=2.1+1.51*r,c=Math.floor(l/h),u=l-c*h,d=u/(.54+n*.46);if(d>=1)continue;const[f,m,p]=yt[(c*97+i*29)%yt.length],g=i%3===0?-4.1-33*f:3.43+19*f;this.center.set(g,.056,-19.5+m*44+u*K*s.uSpeed.value),this.flash((.137+p*.285)*(1-s.uIce.value),d,.29*o-.21)}this.mesh.visible=this.mesh.count>0,this.mesh.instanceMatrix.needsUpdate=!0}}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const Qp=new C(1,0,0);class t2{constructor(t,e,s){x(this,"solids");x(this,"lights");x(this,"glints");x(this,"gutters",[]);x(this,"sprays",[]);x(this,"runoffDrops",[]);x(this,"bursts",[]);x(this,"launchIn",0);x(this,"time",0);x(this,"dropPoint",new C);this.u=e,this.ocean=s,this.solids=new Jr(e,9600,!1),this.lights=new Jr(e,14400,!0),this.glints=new Jp(t,e),t.add(this.solids.mesh,this.lights.mesh)}clearBursts(){this.launchIn=0,this.bursts.length=0,this.clearSplashes(),this.gutters.length=0}clearSplashes(){this.sprays.length=0,this.runoffDrops.length=0}registerEaves(t,e){this.u.uDrip.value>.003&&t.userData.eaves?.length&&e>-56&&e<68&&this.gutters.push({eaves:t.userData.eaves,z:e})}runoff(t,e){const s=this.u.uDrip.value*(1-this.u.uPack.value);if(s*t<.004)return;const i=this.u.uWind.value,o=(l,h,c,u,d,f)=>{const[m,p,g,y]=yt[d%yt.length],v=1.38+.97*p,b=this.time+m*v,w=yt[(d+Math.floor(b/v)*11)%yt.length][1],M=S(w-.16,w+.13,s*(1.36+t*.48));if(M<.015)return;const k=ft(b,v),z=Math.sqrt(Math.max(0,h-u)/4.905);if(k>z+.21)return;const A=Math.min(k,z),P=i.x*.055,T=i.y*.055+(f?2.15*this.u.uSpeed.value:0),R=l+P*A*A,L=c+T*A*A,I=.023+.017*g;if(k<z)this.solids.put(R,h-4.905*A*A,L,I,I*(1.4+3.5*A),I,14153727,.83*M,-.009*P,-.009*T);else{const D=k-z;for(const B of[-1,1])this.solids.put(R+B*D*.635,u+.023+D*(1.04-4.91*D),L+D*(y-.5),I*.83,I,I*.86,15399679,M*(1-D/.21))}},n=Math.ceil(t);for(const{eaves:l,z:h}of this.gutters)for(let c=0;c<l.length;c++){const[u,d,f,m]=l[c];for(let p=0;p<n;p++)yt[c*7+p][2]>=t-p||o(u,d,h+f+p*.071,m,c*13+p*97,!1)}const r=this.dropPoint;for(let l=0;l<e.length;l++){const h=Math.round(8*t);for(let c=0;c<h;c++){const u=118+53*l+7*c;r.set(1.536,3.574,.51+yt[u][4]*15.5).applyMatrix4(e[l].matrix).applyMatrix4(e[l].parent.matrix),o(r.x,r.y,r.z,.025,u,!0)}}}splash(t,e,s,i,o=1,n=0,r=0,l=!1){this.sprays.push({x:t,y:0,z:e,origin:s,drift:o,age:-r,direction:n,onTrack:l,color:13040383,seed:Math.floor(Math.random()*550),size:i})}shed(t,e,s,i,o,n){this.runoffDrops.push({x:t,y:e,z:s,travel:i,drift:o,age:0,vy:j(n*.29,-4,4),vx:Math.random()*1.21-.605,vz:Math.random()*1.43-.951,radius:.029+.057*Math.random()})}spray(t,e,s){if(this.runoffDrops.length){let i=0;for(const o of this.runoffDrops){const n=o.age+=t,r=o.y+o.vy*n-4.905*n*n,l=o.x+o.vx*n,h=o.z+n*o.vz+(e-o.travel)*o.drift;if(r<=.012){o.radius>.075&&s>.6&&this.ocean.ring(l,h,.18,.59);continue}if(this.runoffDrops[i++]=o,s<=0)continue;const c=o.radius;this.solids.put(l,r,h,c,c*(1+Math.abs(o.vy-9.81*n)*.29),c,15334655,.84)}this.runoffDrops.length=i}for(const i of this.sprays){i.age+=t;const o=i.age;if(o<0)continue;const n=i.z+(e-i.origin)*i.drift,r=i.onTrack?this.ocean.trackPoint(i.x,n):void 0,l=r?.x??i.x,h=r?.z??n,c=i.direction<0,u=i.direction>0,d=i.size,f=(.45+3.91*o)*d,m=(1-S(.41,2.87,o))*Math.min(1,.41+d);if(i.onTrack?this.ocean.ringOnRail(i.x,n,f,m):this.ocean.ring(l,h,f,m),c&&d>.81&&o>.118&&this.ocean.ring(l,h,f*.693,m*.69),!s)continue;if(i.direction&&o<.89){const g=Math.ceil(25*Math.min(1.5,s));for(let y=0;y<g;y++){const v=q*y/g,b=Math.cos(v),w=Math.sin(v),M=d*(c?1.95:2.51)*Math.max(0,4.71*o-5.68*o*o)*(.71+.174*Math.sin(5*v+i.seed)+.14*Math.cos(9*v)),k=(.531+(c?3.1:1.3)*o)*d,z=(.165+k*.129)*Math.min(1,d+.236);this.solids.put(l+b*k,M*.434,h+w*k,z,M*.72,z,15793151,.923*(1-S(.26,.831,o)),b*k*.361,w*k*.361)}}const p=(i.direction?143:312)*s*Math.min(1.5,d);for(let g=0;g<p;g++){const[y,v,b,w,M]=yt[g+i.seed],k=y*q,z=o-M*(c?.19:.283);if(z<0)continue;const A=.203+z*(.471+v*(c?5.341:u?3.315:4.369))*d,P=(2.741+b*8.62)*d,T=P*z-4.905*z*z;if(T<0)continue;const R=(.035+w*.124)*Math.min(1,d+.264),L=Math.cos(k),I=Math.sin(k),D=(P-9.81*z)*.051;this.solids.put(l+L*A,T,h+I*A,R,R*(1.101+Math.abs(P-9.81*z)*.241),R,w>.58?16055807:i.color,.93-z*.263,L*R*D,I*R*D)}}this.sprays=this.sprays.filter(i=>i.age<3.12)}wheelWake(t){const e=this.u.uIce.value,s=this.u.uDay.value;for(let i=0;i<492*t;i++){const[o,n,r,l,h]=yt[i+621],c=i%2?1:-1,u=i%6<2,d=Math.floor(i/6)%16,m=Math.floor(d/4)*Mt+(d%4<2?1.869:12.644)+1.9*(d%2),p=(u?.48+.35*e:.33)+h*.21,g=ft(this.time/p+o,1),y=g*p,v=u?-.42+y*(3.29+n*3.17)-e*(1.3+n)*Math.sin(Math.PI*g):m+y*(4.68+n*4.2),b=this.u.uCauseway.value;if(b.x&&Ki(b.y-v)>.14)continue;const w=c*((u?1.14:.848)+.236*r+y*(1.15+1.74*h)),M=.028+4.94*this.u.uSpeed.value*y*(p-y)*(.51+.73*l),k=u?e*(.46+.54*this.u.uPack.value):0,z=(.015+.047*r)*(u?1.23:1)*(1-.46*k),A=(1-S(.33,1,g))*(.51+.42*s),P=o<this.u.uOil.value.y,T=o<this.u.uWashEvent.value.x?l<.31?5728613:16776170:P?l<.49?16766284:9362175:l<k?16580095:l>.38?15138047:9234687;if(P&&g>.65&&i%3===0){const L=Math.sin(Math.PI*(g-.65)/.35);this.lights.put(w,M+.009,v,z*2.6,z*2.6,z*2.6,T,.64*L)}const R=this.ocean.trackPoint(w,v);this.solids.put((R?.x??w)+c*k*y*.48,M+k*.12,R?.z??v,z,z*(1.21+l-.62*k),z*1.51,T,A,c*z*.76,z*(1-2*g))}}passingSpray(t){const{x:e,y:s}=this.u.uPassing.value;if(s<=.012||t<=0)return;const i=this.u.uTraffic.value.x,o=this.u.uIce.value,n=e-i>3;for(let r=0;r<t*s*304;r++){const[l,h,c,u,d]=yt[1281+r],f=r%5<2,m=r%2?1:-1,p=Math.floor(r/5)%8,g=f?e:i-Math.floor(p/2)*Mt-(p%2?12.64:1.87);if(g<-44||g>68)continue;const y=(f?.51+o*.21:.29)+.18*h,v=ft(this.time/y+l,1),b=v*y,w=X+m*((f?1.24:.86)+b*(1.35+1.66*u)+.16*h),M=g-b*(4.41+3.16*d)+(f?1.76*o*Math.sin(Math.PI*v):0),k=.031+s*(4.51+1.97*c)*(n?1.38:1)*b*(y-b),z=.018+.039*u,A=this.ocean.trackPoint(w,M);this.solids.put(A?.x??w,k,A?.z??M,z,z*(1.11+c),z*1.38,c>.35?16121855:9758975,(.57+.36*this.u.uDay.value)*(1-S(.27,1,v)),m*z*.67,z*(2*v-1))}}surfaceSpray(t){const e=this.u.uIce.value;if(t<=0||e>.997)return;const s=.348,i=Math.floor(this.time/s),o=this.u.uRain.value;for(let n=0;n<5;n++){const r=i-n;if(r<0)break;const l=this.time-r*s,[h,c,u,d]=yt[r*239%yt.length],f=3.25+h*17.16,m=-10.15+20.19*c+l*K*this.u.uSpeed.value,p=.62+u*.66,g=(1-e)*(.67+.22*o)*Math.min(1,t),y=(.12+l*1.41)*p;if(this.ocean.ring(f,m,y,g*(1-S(.19,1.69,l))),l>.29&&this.ocean.ring(f,m,y-.36*p,.44*g*(1-S(.27,1.37,l))),!(l>.58))for(let v=0;v<16*t;v++){const[b,w,M,k,z]=yt[(r*61+v)%yt.length],A=l-k*.104,P=A*((1.15+1.44*w)*p-5.09*A);if(A<0||P<0)continue;const T=(.06+A*(1.1+z*.61))*p,R=.016+.038*M;this.solids.put(f+Math.cos(b*q)*T,P+.034,m+Math.sin(b*q)*T,R,R*(1.6+d),R,14023167,g*.97)}}}precipitation(t,e,s){const i=this.u.uSnow.value,o=this.u.uRain.value,n=Math.min(yt.length,Math.round((o*1944+i*968)*e)),r=this.time,l=this.u.uWind.value,h=this.u.uFlow.value,c=this.u.uPassage.value.x,u=s?133:52,d=s?207:53,f=s?111:15;for(let m=0;m<n;m++){const p=c>0&&c<1?S(0,.12,c-.88*yt[(m+241)%yt.length][0]):c,g=s?p:1-p;if(g<=0)continue;const[y,v,b,w,M]=yt[m],k=v*i>o*(1-v),z=k?.37:.73,A=ft(y*u+h.x*z,u)-(s?57:17),P=ft(b*d+t+h.y*z,d)-(s?87:15),T=ft(M*f-r*(k?1.01+w:12.915+w*5.731),f)-(s?49:0);if(k){const R=(.019+.034*w)*(s?2.64:1);this.solids.put(A+.427*Math.sin(r*1.486+v*78),T,P,R,R*.864,R,15792639,.941*g)}else{const R=S(4,25,A)*S(.819,.949,v),L=(.112+.158*w)*(1+1.28*R)*(s?2.26:1),I=(.009+.009*R)*(s?2.13:1),D=12.915+w*5.731;this.solids.put(A,T,P,I,L,I,R>.38?15990015:12051711,(.257+.274*v+.32*R)*g,-l.x*z*L/D,-(K*this.u.uSpeed.value+l.y*z)*L/D)}}}fireflies(t,e,s){const i=(1-this.u.uDay.value)*(1-Math.max(this.u.uRain.value,this.u.uSnow.value));if(!(i<.022))for(const[o,n,r]of t){if(r<-25||r>56)continue;const l=ft(Math.round((r-s)*23)+Math.round(o*163),yt.length),h=S(-25,-13,r)*(1-S(44,56,r));for(let c=0;c<24*e;c++){const u=l+c*53,d=yt[u%yt.length],f=this.time/(1.46+d[2]*1.48)+d[0],m=f-Math.floor(f),[p,g,y,v,b]=yt[(u+193*Math.floor(f))%yt.length],w=this.time*(.87+b*.88)+24.417*y,M=.68+.32*Math.cos(4.21*w+b),k=i*h*M*S(0,.16,m)*(1-S(.79,1,m)),z=o+(p-.5)*2.68+Math.sin(w)*.594,A=n+g*1.19+.247*Math.cos(w*1.417)+.26*m,P=r+(v-.5)*2.63+.516*Math.sin(w*1.343),T=.023+.018*b,R=3.94*T;this.lights.put(z,A,P,T,T,T,b>.33?16776852:13369225,k),this.lights.put(z,A,P,R,R,R,13172578,.24*k)}}}fireworks(t,e,s){if(!e){this.launchIn=0,this.bursts.length=0;return}if(this.launchIn-=t,this.launchIn<=0){const i=1.035+Math.random()*.828,o=110+Math.random()*51;this.bursts.push({x:-Math.sin(i)*o,y:16.067+Math.random()*16.13,z:Math.cos(i)*o,age:-1.093,color:Mi[Math.floor(Math.random()*Mi.length)],seed:Math.floor(Math.random()*1100),size:6.83+Math.random()*6.616}),this.launchIn=.664+Math.random()*.942}for(const i of this.bursts){if(i.age+=t,i.age<0){const n=i.y*(1-i.age*i.age/1.2);for(let r=0;r<21;r++){const l=n-r*.276;l>0&&this.lights.put(i.x,l,i.z,.09,.17,.09,16761958,1-r/21)}continue}const o=Mi[(Mi.indexOf(i.color)+3)%Mi.length];for(let n=0;n<169*s;n++){const[r,l,h,c,u]=yt[i.seed+n],d=2*l-1,f=Math.sqrt(1-d*d),m=Math.cos(r*q)*f,p=Math.sin(r*q)*f,g=c<.237;for(let y=0;y<5;y++){const v=i.age-.055*y;if(v<0)continue;const b=i.size*(1-Math.exp(-2.14*v))*(.847+.317*h)*(g?.501:1),w=(1-S(1.023,2.041+u*.84,v))*(1-y*.191),M=(.132+.12*h)*(1.147-.105*y),k=i.x+m*b,z=i.y+d*b-1.777*v*v,A=i.z+p*b,P=g?o:i.color;this.lights.put(k,z,A,M,M,M,y===0&&u>.793?16773825:P,w),y===0&&this.lights.put(k,z,A,M*2.83,M*2.83,M*2.83,P,.396*w)}}}this.bursts=this.bursts.filter(i=>i.age<3.15)}update(t,e,s,i,o,n=[]){this.time+=t,this.glints.update(this.time,n),this.runoff(s,n),this.gutters.length=0,this.u.uPassage.value.x<1&&this.precipitation(e,s,!1),this.u.uPassage.value.x>0&&this.precipitation(e,s,!0);const r=s*(1-S(0,.04,this.u.uPassage.value.x));this.wheelWake(r*this.u.uSpeed.value),this.passingSpray(r),this.spray(t,e,s),this.surfaceSpray(r),this.u.uHarbor.value.x<.01&&this.u.uOil.value.x<.02&&this.fireflies(i,s,e),this.fireworks(t,o&&s>0,s);const l=this.u.uLit.value;if(n.length)for(const c of[-1,1])for(let u=1;u<=4;u++){const d=.084+u*.093;this.lights.put(c*1.026,1.395,-.321,d,d,d,16759892,l*.273/u)}const h=this.u.uTraffic.value;if(h.z>0)for(const c of[-1,1])for(let u=0;u<4;u++){const d=u===0?3:11;for(let f=0;f<d;f++){const m=h.x-(u===0?[12.126,13.328,14.905][f]:Mt*u+1.394+f*1.363),p=X+c*(u===0?1.5:1.582),g=this.ocean.trackPoint(p,m);this.lights.put(g?.x??p,u===0?2.836:2.61,g?.z??m,.3,.81,.644,16758068,.128*h.z)}}this.solids.finish(),this.lights.finish()}dispose(){this.glints.dispose(),this.solids.dispose(),this.lights.dispose()}}const e2=`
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
`;class s2{constructor(t){x(this,"weather");x(this,"nextGlow",0);x(this,"glowAge",1/0);x(this,"strikeClock",0);x(this,"strikeAge",1/0);x(this,"forced",!1);x(this,"anchor",0);x(this,"point",new C);x(this,"screen",new C);x(this,"material",new st({transparent:!0,blending:gs,depthTest:!1,depthWrite:!1,uniforms:{uHit:{value:new ot},uAge:{value:0},uAspect:{value:1},uSeed:{value:0}},vertexShader:"varying vec2 vScreen; void main(){vScreen=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:e2}));x(this,"pass",new Vi(this.material));this.u=t}get white(){return 1-S(.05,.158,this.strikeAge)}requestStrike(){this.forced=!0}reset(){this.forced=!1,this.weather=void 0,this.strikeClock=0,this.glowAge=this.strikeAge=1/0,this.u.uCloudFlash.value.w=0,this.u.uStrike.value.z=10}update(t,e,s,i){const o=e==="heavyRain",n=()=>o?2.2+Math.random()*4.2:8+Math.random()*13;e!==this.weather&&(this.weather=e,this.strikeClock=0,this.nextGlow=n(),this.glowAge=1/0),this.strikeAge+=t,this.glowAge+=t;const r=this.u.uCloudFlash.value;if((o||e==="moderateRain")&&(this.nextGlow-=t,this.nextGlow<=0)){this.nextGlow=n();const h=1.02+Math.random()*.73;r.set(-Math.sin(h),.13+Math.random()*.175,Math.cos(h),0),this.glowAge=0}o&&(this.strikeClock+=t,this.strikeClock>=10&&(this.strikeClock%=10,Math.random()<.2&&(this.forced=!0))),this.forced&&o&&(this.forced=!1,this.strikeAge=this.glowAge=0,this.anchor=s,this.point.set(6.5+Math.random()*5,.04,-10.5+Math.random()*6),this.material.uniforms.uSeed.value=Math.random()*533,r.set(-.98,.23,-.14,1),i.splash(this.point.x,this.point.z,s,.86)),r.w=(o?1:.7)*(1-S(.024,.31,this.glowAge)),this.u.uStrike.value.set(this.point.x,this.point.z+s-this.anchor,Math.min(this.strikeAge,10))}shake(t){const e=this.strikeAge;if(e>=.51)return;const s=(1-e/.51)**2;t.rotateX(.049*s*Math.cos(e*133)),t.rotateY(.034*s*Math.sin(e*179)),t.rotateZ(.054*s*Math.sin(e*103+.62)),t.updateMatrixWorld()}draw(t,e){if(this.strikeAge>=.45)return;const s=this.u.uStrike.value,i=this.screen.set(s.x,.04,s.y).project(e),o=this.material.uniforms;o.uHit.value.set(i.x*.5+.5,i.y*.5+.5),o.uAspect.value=e.aspect,o.uAge.value=this.strikeAge;const n=t.autoClear;t.autoClear=!1,this.pass.render(t),t.autoClear=n}dispose(){this.pass.dispose(),this.material.dispose()}}function i2(a,t){const e=[];for(const[s,i]of[[a,0],[t,X]]){const o=[];for(const n of s.children){if(!(n instanceof Q))continue;const r=n.geometry;r.boundingBox||r.computeBoundingBox();const l=r.boundingBox,h=.5*(l.min.y+l.max.y),c=Math.hypot(Z*.5*1.07+Math.max(0,-l.min.z,l.max.z-Z),4,l.max.y-h+.36)+.5,u=new ke(new C(0,h,Z*.5),c);Object.assign(n,{boundingSphere:u,frustumCulled:!0}),o.push({sphere:u,y:h})}e.push({lane:i,spheres:o})}return e}const An=Pt+16,Qr=8,Ko=Rs.whale.seconds,ra=-28,Uh=-17,qh=3.7,Po=1.14,vo=a=>a.kind==="station"?Math.ceil(Mo(a.city).end):Th[a.kind];class tl{constructor(t=Math.random,e=Math.floor(t()*4294967296)){x(this,"motion",new Wn);x(this,"passage");x(this,"harbor");x(this,"letter");x(this,"quietSpan");x(this,"lastStationAt",0);x(this,"lastPass",-1/0);x(this,"previousStop",!1);x(this,"destination");x(this,"scheduled");x(this,"stop",!0);x(this,"frequency",1);x(this,"fraction");x(this,"normal");x(this,"opening");x(this,"last");x(this,"nextWonder");x(this,"remaining",[]);x(this,"previousWonder","gate");x(this,"arrival");x(this,"stopping");x(this,"itinerary");this.random=t,this.itinerary=new V1(e),this.passage=new t1(tt(Math.floor(this.random()*2147483647))),this.destination=this.itinerary.next,this.fraction=t(),this.normal=t()>=.5,this.opening=this.reserve({kind:"gate"},Pt),this.last=this.opening,this.nextWonder=this.last.anchor+119}get travel(){return this.motion.travel}get nextCity(){return this.destination}configure(t){this.frequency=t.stationFrequency,this.stop=t.stopAtStations,this.scheduled?.kind==="station"&&this.scheduled.city&&(this.motion.revise(this.scheduled.anchor,this.stop),this.stopping=this.motion.stopping?this.scheduled:void 0)}get platformOrbit(){const{phase:t,phaseSeconds:e}=this.motion,s=this.travel-this.lastPass,i=S(-29,2.8,s)*(1-S(9.2,39,s));if(t==="braking")return Math.max(i,S(.88,as-.62,e));if(t==="dwell")return 1;if(t==="departing")return 1-S(.53,as-.87,e);const o=this.scheduled&&!this.stopping?S(-29,2.8,this.travel-this.scheduled.anchor):0;return Math.max(o,i)}reserve(t,e){return{...t,anchor:e,radius:vo(t),seed:Math.floor(this.random()*2147483647)}}book(t){this.scheduled=t;const e=this.stop&&t.kind==="station"&&!!t.city;this.motion.book(t.anchor,e),this.stopping=e?t:void 0}invite(){return this.motion.phase!=="cruising"||this.scheduled||this.letter||this.passage.active||this.motion.occupied||this.last&&this.last.anchor+this.last.radius+90>this.travel+Ys*K?!1:this.passage.scheduleCapital()}clearForWhale(){if(this.passage.invitation)return!1;const t=this.scheduled?.anchor??this.nextAnchor();return this.passage.remaining>Ko+2&&this.motion.phase==="cruising"&&t-this.travel>110+K*(qh+.2)}get futureStation(){if(this.letter||this.passage.extra||this.passage.active||this.scheduled)return;const t=this.nextAnchor();if(!(t-this.travel>355||t<this.travel||this.passage.remaining*K<t-this.travel+215))return t}nextAnchor(){const{min:t,max:e}=Ro[this.frequency],s=t+(e-t)*this.fraction,i=this.previousStop?Ni+as/2:0,o=this.stop&&this.normal?Qa+_t:0;return this.lastStationAt+(s-i)*K-o}beginLetter(t=this.travel+Qa-_t+8.5,e=!0){t+=ft(21.5-se-_t-t,Z),this.motion.book(t,!0),this.letter=new m0(this.motion,t,e),this.passage.scheduleLetter(this.letter.timeToNight),this.quietSpan={start:t+_t-6,end:this.letter.nightStart+(Ye-4.3)*K},this.letter.update(this.passage.remaining,0,!1)}hasLamp(t){if(!this.quietSpan)return!0;const e=this.travel-t;return e<this.quietSpan.start||e>this.quietSpan.end}glassLamps(t){const e=this.quietSpan;t.set(ft(this.travel+se+ie,Z),e?this.travel-e.end:1,e?this.travel-e.start:0)}refresh(t){if(this.quietSpan=void 0,this.letter=void 0,this.passage.restart(),this.harbor=void 0,this.motion.reset(),this.lastPass=-1/0,this.stopping=this.scheduled=this.last=void 0,this.arrival=void 0,this.lastStationAt=this.travel,this.previousStop=!1,this.fraction=this.random(),this.normal=this.random()>=.5,this.nextWonder=this.travel+An+76,!!t)return this.last=this.reserve(t,this.travel+Pt),t.kind==="station"?(t.city&&(this.destination=t.city),this.book(this.last)):(this.previousWonder=t.kind,this.remaining=this.remaining.filter(e=>e!==t.kind)),this.last}advance(t,e,s="ordinary",i){const o=this.motion.advance(t);this.quietSpan&&this.travel>this.quietSpan.end+6*Z&&(this.quietSpan=void 0);const n=this.passage.active;if(this.passage.update(this.motion.runningSeconds,s),this.arrival=void 0,this.letter){if(this.passage.letter){this.letter.update(this.passage.remaining,this.passage.age,!!this.passage.active);return}const y=!this.letter.replay;return this.letter=void 0,this.last=this.scheduled=this.stopping=void 0,this.lastPass=-1/0,this.previousStop=!1,this.lastStationAt=this.travel,this.nextWonder=this.travel+An+76,y?(this.last=this.reserve({kind:"station",city:this.destination},this.travel+Pt),this.book(this.last),this.nextWonder=this.last.anchor+139,this.last):void 0}if(this.passage.inPort&&!this.harbor&&(this.harbor=new Q0(this.travel-this.passage.age*K,this.passage.seed)),this.passage.active||this.passage.extra)return;if(n){const y=Hn(n)*K;this.lastStationAt+=y,this.nextWonder+=y,this.harbor=void 0}if(o&&this.scheduled&&(this.arrival={slot:this.scheduled,stopped:o.stopped},this.scheduled.kind==="station"&&this.scheduled.city&&(this.destination=this.itinerary.pass(this.scheduled.city)),this.scheduled=void 0,this.lastStationAt=o.at,this.lastPass=o.stopped?-1/0:o.at,this.previousStop=o.stopped,this.fraction=this.random(),this.normal=this.random()>=.5),(this.motion.phase==="departing"||this.motion.phase==="cruising"&&!this.scheduled)&&(this.stopping=void 0),this.scheduled||e||this.motion.phase!=="cruising")return;const r=this.travel+An,l=this.last?this.last.anchor+this.last.radius+Qr:-1/0,h=this.nextAnchor(),c={kind:"station",city:this.normal?this.destination:null},u=this.travel+this.passage.remaining*K,d=u-vo(c)-82-_t-as*K,f=r;if(h<=f&&f<=d){const y=Math.max(h,l+vo(c),f-t*K);if(y>f)return;if(this.normal&&i?.()){this.beginLetter(y,!1);return}return this.last=this.reserve(c,y),this.book(this.last),this.nextWonder=y+72+this.random()*34,this.last}if(r<this.nextWonder)return;this.remaining.length||(this.remaining=Object.keys(Ph));const m=h<=d?h-Qr-vo(c):1/0,p=Math.min(r-l,Math.min(u-85,m)-r),g=this.remaining.filter(y=>y!==this.previousWonder&&Th[y]<=p);if(g.length)return this.previousWonder=g[Math.floor(this.random()*g.length)],this.remaining.splice(this.remaining.indexOf(this.previousWonder),1),this.last=this.reserve({kind:this.previousWonder},r),this.nextWonder=r+117+this.random()*34,this.last}}function o2(a,t){return!t.some(e=>{if(e.kind==="station"&&!e.city)return!1;const s=a-e.anchor,i=ra-8,o=Uh+(Po-1)*K*Ko+8;return s>i-e.radius&&s<o+e.radius})}class n2{constructor(t=Math.random){x(this,"demo");x(this,"previous");x(this,"whaleIn");x(this,"fireworkIn",90);x(this,"fireworkLeft",0);x(this,"rainbowLeft",0);x(this,"decisions",new Map);x(this,"ember",!1);x(this,"bow",0);x(this,"whaleAge",-1);this.random=t,this.whaleIn=30+t()*60}get preview(){return this.demo}get fireworks(){return this.fireworkLeft>0}force(t){if(this.fireworks&&(this.fireworkIn=90),this.whaleAge=-1,this.previous=void 0,this.fireworkLeft=this.rainbowLeft=this.bow=0,this.ember=!1,this.demo=void 0,!t)return;const e=Rs[t],s=Ri(Date.UTC(2025,2,20,e.hour,7),0,0);this.demo={name:t,age:0,sun:s},t==="whale"&&(this.whaleIn=30+this.random()*60),t==="fireworks"&&(this.fireworkIn=90),this.stepDemo(0)}stepDemo(t){const e=this.demo;e.age+=t;const{name:s,age:i}=e,o=Rs[s].seconds-i;if(o<=0){this.force();return}s==="whale"&&(this.whaleAge=i),s==="fireworks"&&(this.fireworkLeft=o),s==="rainbow"&&(this.bow=S(0,36,o)*S(0,1.25,i)),this.ember=s==="sunrise"||s==="sunset"}tick(t,e,s,i,o){if(this.demo){this.stepDemo(t);return}const n=s==="clear",r=e.phase==="night";if(this.whaleAge>=0&&(this.whaleAge+=t,this.whaleAge>Ko&&(this.whaleAge=-1)),this.whaleIn-=t,this.whaleIn<=0&&(this.whaleIn=30+this.random()*60,n&&o&&this.whaleAge<0&&(this.whaleAge=0)),this.fireworks?(this.fireworkLeft=n&&r?Math.max(0,this.fireworkLeft-t):0,this.fireworks||(this.fireworkIn=90)):n&&r&&(this.fireworkIn-=t,this.fireworkIn<=0&&(this.random()<.5&&(this.fireworkLeft=20),this.fireworkIn=90)),n&&e.phase==="day"&&(this.previous==="cloudy"||this.previous==="overcast"||this.previous?.endsWith("Rain"))&&(this.rainbowLeft=42),(!n||e.phase!=="day")&&(this.rainbowLeft=0),this.rainbowLeft=Math.max(0,this.rainbowLeft-t),this.bow=S(0,36,this.rainbowLeft)*S(0,2.4,42-this.rainbowLeft),this.previous=s,this.ember=!1,(e.phase==="sunset"||e.phase==="sunrise")&&s==="cloudy"){const l=i+"-"+e.phase;this.decisions.has(l)||this.decisions.set(l,this.random()<.5),this.decisions.size>16&&this.decisions.delete(this.decisions.keys().next().value),this.ember=this.decisions.get(l)}}}if(typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const a=O0(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const r of e.models)Yl(r);return}const{id:s,slot:i}=e,o=[];let n;if(i.kind==="station"){const r=Na(a,i.city,i.seed,!1),l=i.city?wo(kh(a,i.city),o):void 0;n={id:s,model:wo(r.group,o),shore:l,contacts:r.supports}}else{const r=Ch(a,i.kind,i.seed);n={id:s,model:wo(r.group,o),contacts:r.contacts}}t.postMessage(n,o)}}class a2{constructor(t,e,s){x(this,"scene",new fl);x(this,"palette",new B0);x(this,"guard",new U1);x(this,"obstacles",[]);x(this,"seed",cr());x(this,"route",new tl(tt(this.seed^286735282),this.seed));x(this,"path",new w0(this.seed));x(this,"farRail",new g1(this.palette));x(this,"highway",new lr(this.palette,this.seed));x(this,"routeSnap",!0);x(this,"weatherKind","cloudy");x(this,"events",new n2);x(this,"terrain",new Xp(this.scene,this.palette));x(this,"bed",p1(this.palette));x(this,"sky",iu(this.palette.u));x(this,"sunRays",new tu(this.palette));x(this,"shadow",new G0(this.palette.u));x(this,"windows",new $0(this.palette.u));x(this,"field",new Zp(this.palette.u));x(this,"ink",new H0(this.palette.u));x(this,"ocean",new K1(this.palette.u,this.scene));x(this,"koi");x(this,"train",Mh(this.palette,this.route.nextCity));x(this,"collection",new t0);x(this,"diary",new h0);x(this,"wasIssued",!1);x(this,"scrollSerial",-1);x(this,"inkWeather","clear");x(this,"inkLight");x(this,"livery",new uu(this.train.root,this.palette));x(this,"studio");x(this,"afternoon",Ri(Date.UTC(2026,2,20,16,21),0,0));x(this,"passengers",new Nh(this.palette));x(this,"crossing",new gf(this.palette,this.passengers));x(this,"traffic",this.crossing.traffic);x(this,"ghostPass",new Kd(this.palette.u));x(this,"halts",[]);x(this,"platformProximity",0);x(this,"crowd",1);x(this,"wake",Jl(this.palette));x(this,"trainEffects",new ad);x(this,"encounters",new Hd(this.palette));x(this,"lastUmbrella",!1);x(this,"receding",[]);x(this,"whale",Sh(this.palette));x(this,"effects",new t2(this.scene,this.palette.u,this.ocean));x(this,"clouds");x(this,"far",d1(this.palette));x(this,"companion",new ku(this.scene));x(this,"branch",new y1(this.scene,this.palette));x(this,"track",Ql(this.palette,12));x(this,"lamp",th(this.palette));x(this,"trackDetail",Oe(this.track));x(this,"lampDetail",Oe(this.lamp));x(this,"chunks",new Map);x(this,"marine",new Map);x(this,"sites",[]);x(this,"paintedNight",Ri(Date.UTC(2026,2,20,0,23),0,0));x(this,"density",-1);x(this,"detail",1);x(this,"farDetail",2);x(this,"seconds",0);x(this,"firstFrame",!0);x(this,"breach");x(this,"storm",new s2(this.palette.u));x(this,"lastReflect",-1);x(this,"lastAspect",0);x(this,"worker");x(this,"boundCenter",{x:0,z:0,yaw:0,bank:0});this.onPass=t,this.clouds=new sd(this.palette,e),this.palette.u.uRoute.value=this.path.texture;for(const i of this.track.children){const o=i.name==="悬臂总成";this.palette.railway(i,!o,o)}if(this.palette.railway(this.lamp,!1,!0),this.palette.railway(this.wake,!0,!1,!0),this.scene.add(this.farRail.group,this.highway.root),s&&typeof Worker<"u")try{this.worker=s(),this.worker.postMessage({models:i1()}),this.worker.onmessage=i=>this.receive(i.data),this.worker.onerror=i=>{i.preventDefault(),this.stopWorker()},this.worker.onmessageerror=()=>this.stopWorker()}catch{this.stopWorker()}this.scene.add(this.sky,this.sunRays.shell,this.clouds.group,this.far.group,this.train.root,this.whale.root,this.encounters.root,this.bed,this.wake,this.trainEffects.mesh,this.passengers.rig.group,this.crossing.group),ee(this.sky),ee(this.far.group),ee(this.lamp),this.addSite(this.route.opening)}get worldSeed(){return this.seed}get doubleStop(){return this.route.passage.inPort?this.traffic.portFocus:this.traffic.target!==this.route.stopping&&this.route.motion.phase!=="departing"?0:this.traffic.nearStation*(1-this.route.motion.speed)}get nextCity(){return this.route.nextCity}get passage(){return this.route.passage.active}get capital(){return this.passage==="changan"}get letter(){return this.route.letter}chooseLivery(t){return this.letter||Ut(this.passage)?!1:this.collection.select(t)}get previewPassage(){return this.route.passage.preview?this.passage:void 0}get preview(){return this.events.preview?.name}regenerate(t,e=cr()){if(!this.capital){this.cancelPreview(),this.encounters.reset(),this.crossing.reset(),this.passengers.reset(),this.studio?.dispose(),this.studio=void 0,this.terrain.dispose(),this.halts.length=0;for(const s of this.sites)Wt(s.root);for(const{site:s}of this.receding)Wt(s.root);this.sites.length=this.receding.length=0,this.seed=e>>>0,this.scrollSerial=-1,this.route=new tl(tt(this.seed^286735282),this.seed),this.path.reset(this.seed),this.highway.dispose(),this.highway=new lr(this.palette,this.seed),this.scene.add(this.highway.root),this.routeSnap=!0,this.configureJourney(t),this.breach=void 0,this.whale.hide(),this.events.force(),this.storm.reset(),this.effects.clearBursts(),this.effects.clearSplashes(),this.addSite(this.route.opening),this.train.update(se,this.nextCity),this.refreshClouds()}}configureJourney(t){this.route.configure(t),t.trackType&&this.path.setMode(t.trackType,this.routeSnap&&!this.route.travel),this.traffic.frequency=t.trafficFrequency,this.crowd=t.crowd}refreshClouds(){this.clouds.refresh()}cancelPreview(){this.preview&&(this.events.force(),this.storm.reset(),this.breach=void 0,this.whale.hide(),this.effects.clearBursts())}trigger(t){if(this.capital)return"锦鲤正在引路，请等待长安画卷结束";if(this.letter){if(t.kind==="train"||t.kind==="encounter")return"画家的来信正在上演";this.studio?.dispose(),this.studio=void 0,this.route.refresh(),this.livery.update(this.collection)}if(t.kind==="train"){if(this.passage==="harbor")return"雾港的幽灵列车按班次运行";if(this.passage==="starry")return"星月夜中对向铁路已驶离视野";if(this.branch.reserved)return"对向铁路正在分流，接回后可发车";this.traffic.request(t.train);return}if(t.kind==="encounter")return this.passage?"沿途偶遇仅在普通航段出现":this.encounters.show(t.scene,this.route.travel,this.clouds,this.weatherKind)?void 0:"客机需要晴天或多云，并有可见的实体积云";if(t.kind==="auto"){this.route.passage.preview&&this.route.refresh(),this.encounters.reset(),this.crossing.reset(),this.cancelPreview();return}if((t.kind==="passage"||t.kind==="letter")&&this.cancelPreview(),t.kind==="preview"){if(this.route.passage.active&&this.route.refresh(),this.events.force(t.event),this.storm.reset(),this.breach=void 0,t.event==="lightning"&&this.storm.requestStrike(),this.effects.clearBursts(),this.whale.hide(),t.event!=="whale")return}else this.events.whaleAge>=0&&(this.events.force(),this.breach=void 0,this.effects.clearBursts(),this.whale.hide());for(const o of this.sites)o.stream&&o.root.visible&&o.weight?this.receding.push({site:o,at:this.seconds,from:o.weight}):Wt(o.root);this.sites.length=0,this.passengers.reset(),this.halts.length=0;const e=this.passage?void 0:this.traffic.selected;this.crossing.reset(),e&&t.kind==="station"&&this.traffic.request(e);let s;if(t.kind==="station"){const o=t.choice;s={kind:"station",city:o==="next"||o==="cat"?this.nextCity:o==="abandoned"||o==="umbrella"?null:o==="random"?q1():o}}else t.kind==="wonder"&&(s={kind:t.site});this.routeSnap=!0;const i=this.route.refresh(s);t.kind==="letter"&&(this.encounters.reset(),this.route.beginLetter()),t.kind==="passage"&&(this.encounters.reset(),this.route.passage.enter(t.scene,t.dream)),i&&this.addSite(i,t.kind==="station"?t.choice:void 0),this.train.update(this.route.travel+se,this.nextCity)}configure(t,e,s){const i=e/s;if(_0(i,this.palette.u.uChart.value,this.palette.u.uMoon.value),this.palette.outlines(t.outline),this.palette.u.uViewport.value.set(Math.max(1,Math.floor(e*t.dpr)),Math.max(1,Math.floor(s*t.dpr))),this.palette.u.uDpr.value=t.dpr,this.palette.u.uPaintDetail.value=t.detail,this.detail=t.detail,this.farDetail=t.farDetail,this.train.setDetail(t.detail),this.whale.setDetail(t.detail),this.far.setDetail(t.detail,t.farDetail),this.trackDetail(t.detail),this.lampDetail(t.detail),this.palette.u.uGlints.value=Number(t.highlights),this.windows.configure(t.windowReflection,t.fullReflection),this.ink.configure(t.outline,t.inkWeight,t.antialias,t.multisample,t.detail===3),this.clouds.configure(t),this.ocean.configure(t.detail,t.fullReflection),this.shadow.resize(t.shadows),this.configureReflection(t.reflection,i),this.density!==t.flora){this.density=t.flora;for(const o of this.marine.values())Wt(o.group);this.marine.clear()}}configureReflection(t,e){const s=(this.passage==="polar"||this.passage==="starry"||Ut(this.passage))&&t===0?320:t;this.lastReflect===s&&this.lastAspect===e||(this.ocean.resize(s,e),this.lastReflect=s,this.lastAspect=e)}stopWorker(){this.worker?.terminate(),this.worker=void 0}addShore(t,e){t.shore=e,t.root.add(e);const s=e.getObjectByName(Vl);s instanceof lt&&(t.facade=s)}receive(t){const e=this.sites.find(n=>n.root.id===t.id);if(!e?.waiting)return;const{slot:s,root:i}=e,o=sr(t.model,this.palette);s.kind==="station"?(t.shore&&s.city&&(this.addShore(e,sr(t.shore,this.palette)),bh(o,s.city,this.palette)),e.station={group:o,city:s.city,supports:t.contacts}):e.wonder={group:o,contacts:t.contacts,update:Lr(s.kind,o,this.palette)},i.add(o),ee(i),e.waiting=!1}buildHere(t){const{root:e,slot:s}=t;if(s.kind==="station"){const i=Na(this.palette,s.city,s.seed);i.city&&this.addShore(t,kh(this.palette,i.city)),e.add(i.group),t.station=i}else t.wonder=Ch(this.palette,s.kind,s.seed),t.wonder.update=Lr(s.kind,t.wonder.group,this.palette),e.add(t.wonder.group);ee(e),t.waiting=!1}addSite(t,e){const s=new W,i={slot:t,root:s,phase:"approach"};if(t.kind==="station"&&(this.halts.push(t),t.city?(i.party=new Br(t.city,t.seed,!0,e==="cat"),i.otherParty=new Br(t.city,t.seed^6242918)):(i.umbrella=e==="umbrella"||!this.lastUmbrella&&tt(t.seed^43783)()<.006,this.lastUmbrella=i.umbrella)),s.position.z=this.route.travel-t.anchor,this.scene.add(s),this.sites.push(i),this.worker&&s.position.z<-45)try{i.waiting=!0,this.worker.postMessage({id:s.id,slot:t});return}catch{this.stopWorker()}this.buildHere(i)}updateSites(t){for(let i=this.receding.length-1;i>=0;i--){const{site:o,at:n,from:r}=this.receding[i],l=S(0,1.49,this.seconds-n);this.path.mount(o.root,this.route.travel-o.slot.anchor),o.stream.coverage(r*(1-l)),l>=1&&(Wt(o.root),this.receding.splice(i,1))}const e=this.route.travel,s=this.palette.u.uPlatform.value;this.palette.u.uBeacon.value.y=999,s.set(1e3,this.route.motion.doors),this.platformProximity=0;for(let i=this.sites.length-1;i>=0;i--){const o=this.sites[i],n=e-o.slot.anchor;if(this.passage||n>Pt+o.slot.radius){o.slot.kind==="station"&&(this.halts=this.halts.filter(u=>u!==o.slot)),Wt(o.root),this.sites.splice(i,1);continue}if(o.waiting&&(!this.worker||n>=-Pt+8)&&this.buildHere(o),this.path.mount(o.root,n),o.station||o.slot.kind==="station"){const u=o.frame??(o.frame=new J),d=o.root.rotation.y;u.makeRotationY(d).setPosition(o.root.position.x-n*Math.sin(d),0,o.root.position.z-n*Math.cos(d))}if(o.waiting)continue;o.firstLight===void 0&&(o.firstLight=this.seconds,o.station&&(o.station.city?(o.card=Ou(o.station.city,this.palette,o.shore),(o.shore??o.root).add(o.card.root),o.party?.cat&&(o.cat=Wu(this.palette,o.party.cat),o.root.add(o.cat.group))):o.umbrella&&o.root.add(Uu(this.palette)),ee(o.root)));const r=this.seconds-o.firstLight,l=Qi(Math.max(-n,n-o.slot.radius))*S(0,.82,r)*S(.12,3.61,this.route.passage.remaining),h=l;if(o.weight=l,o.root.visible=l>.001,!o.root.visible)continue;o.card&&(this.ocean.siteFrame(o.root,n),o.card.update(this.seconds,n,t,this.ocean),this.ocean.siteFrame()),o.cat?.update(this.seconds,n,this.route.motion.phase==="departing"&&n>=_t-.01),o.phase==="approach"&&n>=0&&(o.phase="passing");const c=this.route.arrival;if(o.station?.city&&c?.slot===o.slot&&this.onPass(o.station.city,c.stopped),o.party&&h>.997&&this.passengers.platform(o.party,n,this.route.stopping===o.slot?this.route.motion.dwell:-1,o.frame),o.otherParty&&h>.997&&this.crossing.people.platform(o.otherParty,-n,this.traffic.target===o.slot?this.traffic.motion.dwell:-1,o.frame),o.phase==="passing"&&n>o.slot.radius&&(o.phase="departing"),o.wonder){this.ocean.siteFrame(o.root,n),o.wonder.update?.(this.seconds,n,this.ocean);for(const[u,d,f]of o.wonder.contacts)this.ocean.ring(u,n+d,f,l);this.ocean.siteFrame()}if(!(n>68+o.slot.radius)&&o.station){const u=Mo(o.station.city),d=Math.max(-n,n-u.end+12,0);if(this.platformProximity=Math.max(this.platformProximity,1-S(7,28,d)),!o.otherStation){const f=o.station.group.clone();f.name="对向 · "+o.station.group.name,f.rotation.y=Math.PI,f.position.x=X,f.getObjectByName("进城栈桥")?.removeFromParent(),o.station.city&&f.add(Lu(this.palette)),f.userData.eaves&&(f.userData.eaves=f.userData.eaves.map(([m,p,g,y])=>[X-m,p,-g,y])),o.root.add(f),o.otherStation=f,o.station.city&&(o.otherView=Mr(f))}if(h<.982)continue;this.effects.registerEaves(o.otherStation,n),this.effects.registerEaves(o.station.group,n),o.shore&&this.effects.registerEaves(o.shore,n);for(const[f,,m]of o.station.supports)Math.abs(n+m)<49&&this.ocean.ring(f,n+m,.161,.719),Math.abs(n-m)<49&&this.ocean.ring(X-f,n-m,.161,.719);if(o.station.city){Math.abs(n)<Math.abs(s.x)&&(s.x=n),this.ocean.light(-3.286,n-7.838,2.47),this.ocean.light(-3.41,n+2.081,2.931),this.ocean.light(X+3.286,n+7.838,2.47),this.ocean.light(X+3.41,n-2.081,2.931);for(const f of[14.2,26,38.2,50.3,64.4])Math.abs(n+f)<37&&this.ocean.light(-4.6,n+f,2.234,.63),Math.abs(n-f)<37&&this.ocean.light(X+4.6,n-f,2.234,.63)}}}}onPlatform(t,e=!1){if(this.letter&&!e){const s=t-this.letter.shoreZ;if(s>qs-1.9&&s<Qn+1.9)return!0}if(this.route.harbor){const s=Mo(null);return this.route.harbor.docks.some(i=>{const o=(t-this.route.travel+i.anchor)*(e?-1:1);return o>=s.start-1.58&&o<=s.end+1.58})}for(const s of this.sites){if(!s.station)continue;const i=Mo(s.station.city),o=(t-this.route.travel+s.slot.anchor)*(e?-1:1);if(o>=i.start-1.58&&o<=i.end+1.58)return!0}return!1}marineBand(t,e,s){if(!this.density)return;const i=Math.floor((t-Pt)/Z)+1,o=i+Math.ceil(2*Pt/Z)+1,n=[];for(const[r,l]of this.marine)r>=i&&r<o||(n.push(l),this.marine.delete(r));for(let r=i;r<o;r++){let l=this.marine.get(r);if(!l){const c=r*7717+91;l=n.pop(),l?l.reseed(c):(l=m1(this.palette,c,this.density),this.palette.railway(l.group,!0,!1,!0),this.scene.add(l.group)),this.marine.set(r,l)}const h=t-r*Z;if(l.stream(h,e,this.detail,this.farDetail),!!l.group.visible){l.update(this.seconds),l.curveBounds(this.path,h);for(let c=0;c<l.anchors.length;c++){const[u,d,f]=l.anchors[c];if(u<0||u>X+6&&u<X+7.9){const m=this.onPlatform(h+f,u>0);if(l.setCovered(c,m),m)continue}Math.abs(h+f)<58&&s.push([u,d,h+f])}}}for(const r of n)Wt(r.group)}rail(t){const e=this.route.travel+se,s=Math.floor(e/Z),i=this.palette.u.uPassage.value,o=i.x>.01?6:3,n=i.x>.01?6:4;this.farRail.update(e,s,o,n,this.branch,c=>this.route.hasLamp(c));const r=Math.max(i.y,i.z,this.palette.u.uHarbor.value.x,this.palette.u.uGallery.value),l=(1-this.palette.u.uScroll.value.z)*(1-S(0,.53,r))*(1-S(0,.036,i.x));this.marineBand(e,l,t);const h=[];for(const[c,u]of this.chunks)(c<s-o||c>=s+n)&&(h.push(u),this.chunks.delete(c));for(let c=s-o;c<s+n;c++){let u=this.chunks.get(c);if(!u&&h.length&&(u=h.pop(),this.chunks.set(c,u)),!u){const v=this.track.clone(),b=this.lamp.clone(),w=this.lamp.clone();b.rotation.y=Math.PI,b.position.set(-At,0,ie),w.position.set(At,0,ie);const M=this.track.clone();M.position.x=X;const k=this.lamp.clone(),z=this.lamp.clone();k.rotation.y=Math.PI,k.position.set(-At,0,ie+Z/2),z.position.set(At,0,ie+Z/2),M.add(k,z),v.add(b,w,M),this.scene.add(v),u={root:v,returnLine:M,bounds:i2(v,M),left:b,right:w,inside:k,outside:z,mast:v.getObjectByName("悬臂总成"),otherMast:M.getObjectByName("悬臂总成")},this.chunks.set(c,u)}const d=e-c*Z,f=d+ie;u.root.position.z=d,u.returnLine.visible=this.branch.straight(c);for(const{lane:v,spheres:b}of u.bounds){const w=this.path.sample(d+Z*.5,v,this.boundCenter),M=this.path.height(d+Z*.5);for(const{sphere:k,y:z}of b)k.center.set(w.x-v,z+M,w.z-d)}const m=this.path.capital,p=m!==void 0&&m-d>Eo&&m-d<Do+Z;u.mast.visible=!p,u.root.children[1].visible=!p;const g=m===void 0?-1e3:m-d-Z*.5;u.root.children[3].visible=g<159||g>513,u.mast.scale.x=this.onPlatform(d)?-1:1,u.right.visible=!p&&this.route.hasLamp(f),u.left.visible=u.right.visible&&!this.onPlatform(f);const y=f+Z/2;if(this.path.mount(u.mast,d,0,0,d),this.path.mount(u.otherMast,d,X,0,d,X),this.path.mount(u.left,f,-At,Math.PI,d),this.path.mount(u.right,f,At,0,d),this.path.mount(u.inside,y,X-At,Math.PI,d,X),this.path.mount(u.outside,y,X+At,0,d,X),u.inside.visible=this.route.hasLamp(y),u.outside.visible=u.inside.visible&&!this.onPlatform(y,!0),!(p||d>53||d<-54)){this.ocean.ring(Tt*u.mast.scale.x,d,.23,.57),u.returnLine.visible&&this.ocean.ring(X+Tt,d,.23,.57);for(const v of[-1,1])!u.returnLine.visible||!(v>0?u.outside:u.inside).visible||(this.ocean.ring(X+v*At,y,.236,.781),this.ocean.light(X+v*(At-1),y,2.915,.824),t.push([X+v*(At-.61),2.816,y]));for(const v of[-1,1])(v===-1?u.left:u.right).visible&&(this.ocean.ring(v*At,f,.236,.781),this.ocean.light(v*(At-1),f,2.915,.824),t.push([v*(At-.61),2.816,f]),l>.5&&t.push([v*(At+1.4),.677,f+3.27]))}}for(const c of h)c.root.removeFromParent()}updateWhale(){const t=this.events.whaleAge;if(t<0){this.whale.hide(),this.breach=void 0;return}this.whale.root.visible=!0;const e=this.breach??(this.breach={x:-23-Math.random()*15,z:ra+Math.random()*(Uh-ra),travel:this.route.travel-t*K,turn:(Math.random()-.5)*.315}),s=this.route.travel-e.travel,i=e.x-s*(Po-1)*Math.tan(e.turn),o=e.z+s*Po;this.whale.pose(t/Ko,i,o,Math.PI-e.turn),this.whale.surface(t,this.route.travel,Po,this.effects,this.ocean)}update(t,e,s,i,o,n=null,r=NaN,l=Date.now(),h=1){this.seconds+=t;const c=this.passage,u=this.passage==="starry",d=this.route.passage.preview,f=this.letter,m=K0(e.phase,s.kind),p=this.route.passage;p.diary=this.diary,p.daylight=r0(e.phase,s.kind);const g=e.phase==="day"&&s.kind==="clear"&&this.route.motion.phase==="cruising"&&!p.active&&!p.extra&&!this.letter&&!this.preview&&!p.preview;this.diary.tick(t,g,this.collection.inkUnlocked),g&&this.diary.pending&&!this.collection.inkUnlocked&&!this.traffic.kind&&this.events.whaleAge<0&&!this.branch.reserved&&!this.events.fireworks&&this.route.invite();const y=this.route.advance(t,this.events.whaleAge>=0&&this.events.whaleAge<qh,m,()=>!this.preview&&this.collection.draw(r,e.phase,s.kind));y&&this.addSite(y);const v=this.route.passage,b=Ut(v.active),w=this.capital;c==="ink"&&!b&&!d&&this.diary.complete(),b&&v.serial!==this.scrollSerial&&(this.scrollSerial=v.serial,this.inkLight=e.phase==="day"?e:Ri(Date.UTC(2026,2,20,9,45),0,0),this.inkWeather=w||s.kind!=="cloudy"?"clear":"cloudy",this.wasIssued=this.collection.inkUnlocked,this.effects.clearBursts(),this.effects.clearSplashes(),this.whale.hide(),this.breach=void 0,this.events.force()),w&&v.age>=ye&&!this.collection.inkUnlocked&&(this.collection.receiveKoi(),this.diary.collect());const M=!this.encounters.middle&&this.route.clearForWhale()&&o2(this.route.travel,this.sites.map($=>$.slot)),k=v.active==="starry",z=this.letter;u&&!k&&(f?this.collection.completeLetter():d||this.collection.completeNight()),this.studio&&(this.studio.trip!==z||this.studio.trip.age>1.76)&&(this.studio.dispose(),this.studio=void 0),z&&!this.studio&&z.age<=1.76&&(this.studio=zu(this.scene,this.palette,z),this.events.force(),this.effects.clearBursts(),this.storm.reset(),this.whale.hide(),this.breach=void 0),this.companion.update(t,z?0:k?v.age:v.active?0:-1,u&&!k&&!f);const A=v.predict(m),P=A==="starry"&&v.remaining<=18||Ut(A)&&v.remaining<=Ys;if(s=$l(v.active,s),b){const $=this.inkLight??e,nt=S(0,4.7,v.duration-v.age),at=(kt,Bt)=>wt.lerp(kt,Bt,nt);e={...$,x:at(e.x,$.x),y:at(e.y,$.y),z:at(e.z,$.z),elevation:at(e.elevation,$.elevation),day:at(e.day,$.day),twilight:at(e.twilight,$.twilight)},s=Ie(s,this.inkWeather)}if(z&&!k&&(s=Ie(s,"clear"),(z.replay||e.phase!=="day")&&(e=this.afternoon)),k){const $=z?S(Ye-4.2,Ye-1.77,z.age):0;if($===0)e=this.paintedNight;else if($<1){const nt=this.paintedNight,at=wt.lerp;e={...e,x:at(nt.x,e.x,$),y:at(nt.y,e.y,$),z:at(nt.z,e.z,$),elevation:at(nt.elevation,e.elevation,$),day:at(nt.day,e.day,$),twilight:e.twilight*$}}}v.active&&this.preview&&this.cancelPreview(),k?((this.events.fireworks||this.events.whaleAge>=0||this.events.bow>0)&&this.events.force(),this.effects.clearBursts()):!z&&!b&&this.events.tick(t,e,s.kind,i,M);const T=this.events.preview;T&&(e=T.sun,s=Ie(s,Rs[T.name].sky)),this.weatherKind=s.kind;const R=this.palette.u;this.terrain.prepare(v,m),this.livery.update(this.collection,z,w?v.age:-1,this.wasIssued),this.configureReflection(o.reflection,this.lastAspect);const L=R.uPassage.value;this.bed.position.y=-148*S(0,.22,L.x);const I=1-Math.max(S(0,.86,L.z),S(0,.96,R.uHarbor.value.x)),D=v.inPort;this.branch.update(this.route.travel,v,P,o.detail,z?.nightStart,Ut(A));const B=this.halts.map($=>$.anchor),U=this.route.futureStation;if(U!==void 0&&B.push(U),this.route.harbor)for(const $ of this.route.harbor.docks)B.push($.anchor);const V=v.predict(m),Y=k||b||v.active==="rift"||this.branch.root.visible;this.path.capital=v.invitation?(w?v.age:-v.remaining)*K:void 0,R.uCauseway.value.set(+(this.path.capital!==void 0),this.path.capital??0,Eo,Do);const et=Y||z?0:V==="starry"?S(19,31,v.remaining):V==="rift"?S(4,15,v.remaining):Ut(V)?S(Ys,Ys+10,v.remaining):1;this.path.update(t,this.route.travel,B,et,this.routeSnap||Y),this.routeSnap=!1,R.uBent.value=Number(this.path.bent);const E=35-10*Math.max(s.wet,s.snow);R.uMistRange.value+=(E-R.uMistRange.value)*(this.firstFrame?1:1-Math.exp(-2*t)),this.clouds.group.visible=R.uOil.value.x<.998&&R.uHarbor.value.x<.998&&R.uScroll.value.z<.998,this.encounters.root.visible&&(v.active||z||v.extra)&&this.encounters.reset(),this.encounters.root.visible=!v.active&&!z&&!v.extra;const O=this.route.motion;R.uSpeed.value=O.speed,this.wake.visible=O.speed>.015&&L.x<.037&&this.path.height(0)<.14,this.wake.scale.y=Math.max(.001,O.speed),this.wake.position.y=-.146*(1-O.speed),R.uTime.value=ft(this.seconds,86400),R.uTravel.value=ft(this.route.travel,wa),this.route.glassLamps(R.uLampZ.value),F0(R,this.firstFrame?-1:t,e,s,this.events.ember,this.events.bow,h),this.field.update(this.firstFrame?-1:t,s,n),this.clouds.update(this.seconds,this.firstFrame?-1:t,s);const H=this.branch.coastBend,G=H?1-S(28,118,Math.min(H.x,-H.y)):v.active?+(v.duration-v.age<3.87):+!z;if(this.highway.update(t,this.seconds,this.route.travel,r,G,this.path,o,H),this.firstFrame=!1,k||b?this.traffic.selected&&this.crossing.reset():this.traffic.advance(t,e.phase==="night",this.route.travel,this.halts,this.route.harbor,v.age,!this.branch.reserved&&!z&&!P),this.ocean.resetContacts(this.path),this.crossing.update(t,this.route.travel,se,this.route.nextCity,this.ocean,o,this.path),this.ocean.updateWinter(t,s.kind,this.route.travel),this.terrain.update(v,this.route.travel,s.kind,o,this.ocean,this.effects,t,this.route.harbor,this.traffic.target),this.path.height(0)<.19)for(const $ of[-1,1])this.ocean.light($*1.035,-.394,1.351);this.passengers.startFrame(this.seconds,O,this.crowd),this.crossing.people.startFrame(this.seconds,this.traffic.motion,this.crowd);const it=[];this.updateSites(it),D&&(this.platformProximity=Math.max(0,...this.route.harbor.docks.map($=>1-S(8,37,Math.abs(this.route.travel-$.anchor)))));const ht=O.phase==="cruising"&&!this.sites.some($=>$.slot.kind==="station"&&Math.abs(this.route.travel-$.slot.anchor)<$.slot.radius+28),gt=this.collection.selected==="ink"&&!z&&!b&&L.x<.023&&R.uIce.value<.041&&!D&&!v.invitation;if(gt&&(this.koi??(this.koi=new cu(this.scene,this.palette))),this.koi?.update({dt:t,travel:this.route.travel,ocean:this.ocean,effects:this.effects,quality:o},this.path,gt,ht&&this.traffic.proximity<.04&&v.remaining>7&&!this.sites.some($=>$.slot.kind==="station"&&Math.abs(this.route.travel-$.slot.anchor)<$.slot.radius+72),!ht,O.speed),!v.active&&!z&&!v.extra){const $=this.events.whaleAge<0&&!this.sites.some(nt=>Math.abs(this.route.travel-nt.slot.anchor)<nt.slot.radius+41);this.encounters.update(t,s.kind,this.route.travel,ht&&!T&&v.remaining>16,this.clouds,this.ocean,this.effects,o,{phase:e.phase,utc:l,middle:$,remaining:v.remaining,path:this.path,clearance:(nt,at)=>!this.sites.some(({slot:kt})=>(at||kt.kind==="station")&&Math.abs(nt-kt.anchor)<kt.radius+16),unlocked:this.collection.unlocked,starry:this.collection.selected==="starry"})}if(this.rail(it),this.train.update(this.route.travel+se,this.route.nextCity,t,O.speed,O.acceleration,O.doors,O.bridge,this.path),this.trainEffects.update(t,R,this.train,O,this.ocean,this.collection.selected==="starry"&&!b,w?0:o.particles),this.studio?.update(this.train.shells[0],this.ocean,o.detail),this.updateWhale(),v.active&&!D?this.storm.reset():this.storm.update(t,s.kind,this.route.travel,this.effects),v.active==="rift"&&this.effects.clearSplashes(),this.far.update(this.seconds,Math.max(R.uRain.value,R.uSnow.value),I*(1-R.uScroll.value.z),z?.inPainting?v.edge:R.uStarTime.value),this.path.bent)for(const $ of it){const nt=this.path.sample($[2],$[0]);$[0]=nt.x,$[2]=nt.z}this.effects.update(t,this.route.travel,T?Math.max(1,o.particles):o.particles,it,this.events.fireworks,this.train.shells)}protectCamera(t,e,s){const i=this.obstacles;i.length=0;for(const n of this.sites)!n.root.visible||n.waiting||(n.station&&i.push(n.station.group),n.otherStation&&i.push(n.otherStation),n.shore&&i.push(n.shore),n.wonder&&i.push(n.wonder.group));this.terrain.obstacles(i);const o=this.route.motion.speed*K;this.guard.protect(t,e,s,this.path,i,this.traffic.kind?this.traffic.nose:void 0,o,this.highway.obstacle(e),o+this.traffic.motion.cruise*this.traffic.motion.speed,this.highway.clearanceHeight)}draw(t,e,s=!1){this.studio?.orient(e),this.train.setView(e,s),this.terrain.setView(e,this.livery.classic?this.train.shells:void 0),this.highway.draw(e),this.farRail.draw(e,this.path),this.crossing.draw(e),this.clouds.turn(1),this.passengers.draw(e,this.train.shells,this.route.motion,this.detail,this.crossing.riders,this.route.passage.inPort?i=>this.terrain.visitors(i):void 0);for(const i of this.sites){if(i.waiting||!i.root.visible)continue;i.station?.city&&(i.setView??(i.setView=Mr(i.station.group)),i.setView(e.position.x<-3.4),i.otherView?.(e.position.x>X+3.4));const o=i.root,n=this.route.travel-i.slot.anchor,r=i.wonder?.group.position.x??-4.32,l=Math.hypot(e.position.x-o.position.x-r*Math.cos(o.rotation.y),e.position.z-o.position.z+r*Math.sin(o.rotation.y),e.position.y-3),h=Math.min(Math.max(0,-n,n-i.slot.radius),l);i.stream??(i.stream=new fs(o)),i.stream.coverage(i.weight??1),i.stream.select(h,this.detail,this.farDetail);const c=i.facade;if(!c)continue;const u=c.instanceMatrix.count,d=c.userData.coreCount,f=31+this.farDetail*21;c.count=u-Math.round((u-d)*S(f,f+47,h))}this.sunRays.draw(t,e,this.clouds.group,this.detail),this.shadow.draw(t,this.scene),this.windows.draw(t,this.scene,e),this.terrain.reflect(()=>this.ocean.reflect(t,this.scene,e)),this.ghostPass.draw(t,e,()=>this.ink.draw(t,this.scene,e,this.terrain.nextMaterial())),this.storm.draw(t,e)}dispose(){this.diary.flush(),this.stopWorker(),this.sunRays.dispose(),this.shadow.dispose(),this.windows.dispose(),this.clouds.dispose(),this.companion.dispose(),this.studio?.dispose(),this.koi?.dispose(),this.livery.dispose(),this.branch.dispose(),this.highway.dispose(),this.path.dispose(),this.terrain.dispose(),this.encounters.dispose(),this.trainEffects.dispose(),this.whale.dispose(),this.passengers.rig.dispose(),this.crossing.dispose(),this.ghostPass.dispose(),this.ink.dispose(),this.ocean.dispose(),this.storm.dispose(),this.effects.dispose(),this.sky.material.dispose(),Wt(this.scene),this.palette.dispose()}}const r2=""+new URL("01-high-sQiNuqDG.glb",import.meta.url).href,l2=""+new URL("01-low-xwQhyipY.glb",import.meta.url).href,h2=""+new URL("01-medium-C164MDDx.glb",import.meta.url).href,c2=""+new URL("02-high-CZNlpzVE.glb",import.meta.url).href,u2=""+new URL("02-low-CeQEl3h5.glb",import.meta.url).href,d2=""+new URL("02-medium-CvAVmizk.glb",import.meta.url).href,f2=""+new URL("03-high-DakRADoM.glb",import.meta.url).href,p2=""+new URL("03-low-DX1QZHAD.glb",import.meta.url).href,m2=""+new URL("03-medium-DGobusTy.glb",import.meta.url).href,v2=""+new URL("04-high-K6baT1u8.glb",import.meta.url).href,g2=""+new URL("04-low-B67c-yq5.glb",import.meta.url).href,x2=""+new URL("04-medium-OH21lZ64.glb",import.meta.url).href,y2=""+new URL("05-high-DtGxs_aL.glb",import.meta.url).href,w2=""+new URL("05-low-_GxGODS4.glb",import.meta.url).href,b2=""+new URL("05-medium-B1r-MDVQ.glb",import.meta.url).href,M2=""+new URL("06-high-gEWcxY6C.glb",import.meta.url).href,k2=""+new URL("06-low-BnRLqnqa.glb",import.meta.url).href,S2=""+new URL("06-medium-C4FQ6lya.glb",import.meta.url).href,z2=""+new URL("07-high-BgXYCCkX.glb",import.meta.url).href,A2=""+new URL("07-low-DFO3KA5d.glb",import.meta.url).href,P2=""+new URL("07-medium-DZastAPR.glb",import.meta.url).href,T2=""+new URL("08-high-DJJasAnt.glb",import.meta.url).href,_2=""+new URL("08-low-CR8oDCm7.glb",import.meta.url).href,C2=""+new URL("08-medium-DbwUYc5G.glb",import.meta.url).href,R2=""+new URL("09-high-BGofCKJg.glb",import.meta.url).href,L2=""+new URL("09-low-DKqwIvuz.glb",import.meta.url).href,I2=""+new URL("09-medium-m5C4uKMy.glb",import.meta.url).href,E2=""+new URL("10-high-mPhUyBcA.glb",import.meta.url).href,D2=""+new URL("10-low-DZaJM_uj.glb",import.meta.url).href,N2=""+new URL("10-medium-CnQjQWaE.glb",import.meta.url).href,F2=""+new URL("11-high-DM6hUqqT.glb",import.meta.url).href,O2=""+new URL("11-low-BkTe8ji2.glb",import.meta.url).href,B2=""+new URL("11-medium-DMPl8hgC.glb",import.meta.url).href,W2=""+new URL("12-high-Cn1P2-WF.glb",import.meta.url).href,U2=""+new URL("12-low-C2HF77jj.glb",import.meta.url).href,q2=""+new URL("12-medium-Zc6YXgyY.glb",import.meta.url).href,V2=""+new URL("13-high-D_4Tf-Iu.glb",import.meta.url).href,j2=""+new URL("13-low-kdAVqf_u.glb",import.meta.url).href,H2=""+new URL("13-medium-Zr43qG6Q.glb",import.meta.url).href,$2=""+new URL("14-high-Dc7gB1R5.glb",import.meta.url).href,G2=""+new URL("14-low-xFC2am3F.glb",import.meta.url).href,X2=""+new URL("14-medium-DBfMH-CE.glb",import.meta.url).href,Z2=""+new URL("15-high-EFmHDNwD.glb",import.meta.url).href,Y2=""+new URL("15-low-C-DK_c4B.glb",import.meta.url).href,K2=""+new URL("15-medium-DCNBg2yD.glb",import.meta.url).href,J2=""+new URL("16-high-BeUszg5q.glb",import.meta.url).href,Q2=""+new URL("16-low-BV0vOIqL.glb",import.meta.url).href,tm=""+new URL("16-medium-CT9VwxUf.glb",import.meta.url).href,em=""+new URL("17-high-D34nKJsM.glb",import.meta.url).href,sm=""+new URL("17-low-BwYe1GPu.glb",import.meta.url).href,im=""+new URL("17-medium-Djv315Oh.glb",import.meta.url).href,om=""+new URL("18-high-B8G18Hne.glb",import.meta.url).href,nm=""+new URL("18-low-BoKWDf4k.glb",import.meta.url).href,am=""+new URL("18-medium-Dd1qLgVW.glb",import.meta.url).href;function el(a,t){if(t===ac)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(t===Ln||t===ml){let e=a.getIndex();if(e===null){const n=[],r=a.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)n.push(l);a.setIndex(n),e=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}const s=e.count-2,i=[];if(t===Ln)for(let n=1;n<=s;n++)i.push(e.getX(0)),i.push(e.getX(n)),i.push(e.getX(n+1));else for(let n=0;n<s;n++)n%2===0?(i.push(e.getX(n)),i.push(e.getX(n+1)),i.push(e.getX(n+2))):(i.push(e.getX(n+2)),i.push(e.getX(n+1)),i.push(e.getX(n)));i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=a.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),a}class rm extends rc{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new dm(e)}),this.register(function(e){return new fm(e)}),this.register(function(e){return new Mm(e)}),this.register(function(e){return new km(e)}),this.register(function(e){return new Sm(e)}),this.register(function(e){return new mm(e)}),this.register(function(e){return new vm(e)}),this.register(function(e){return new gm(e)}),this.register(function(e){return new xm(e)}),this.register(function(e){return new um(e)}),this.register(function(e){return new ym(e)}),this.register(function(e){return new pm(e)}),this.register(function(e){return new bm(e)}),this.register(function(e){return new wm(e)}),this.register(function(e){return new hm(e)}),this.register(function(e){return new zm(e)}),this.register(function(e){return new Am(e)})}load(t,e,s,i){const o=this;let n;if(this.resourcePath!=="")n=this.resourcePath;else if(this.path!==""){const h=Ci.extractUrlBase(t);n=Ci.resolveURL(h,this.path)}else n=Ci.extractUrlBase(t);this.manager.itemStart(t);const r=function(h){i?i(h):console.error(h),o.manager.itemError(t),o.manager.itemEnd(t)},l=new vl(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(h){try{o.parse(h,n,function(c){e(c),o.manager.itemEnd(t)},r)}catch(c){r(c)}},s,r)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,s,i){let o;const n={},r={},l=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Vh){try{n[ct.KHR_BINARY_GLTF]=new Pm(t)}catch(u){i&&i(u);return}o=JSON.parse(n[ct.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Wm(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const u=this.pluginCallbacks[c](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[u.name]=u,n[u.name]=!0}if(o.extensionsUsed)for(let c=0;c<o.extensionsUsed.length;++c){const u=o.extensionsUsed[c],d=o.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:n[u]=new cm;break;case ct.KHR_DRACO_MESH_COMPRESSION:n[u]=new Tm(o,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:n[u]=new _m;break;case ct.KHR_MESH_QUANTIZATION:n[u]=new Cm;break;default:d.indexOf(u)>=0&&r[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(n),h.setPlugins(r),h.parse(s,i)}parseAsync(t,e){const s=this;return new Promise(function(i,o){s.parse(t,e,i,o)})}}function lm(){let a={};return{get:function(t){return a[t]},add:function(t,e){a[t]=e},remove:function(t){delete a[t]},removeAll:function(){a={}}}}const ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class hm{constructor(t){this.parser=t,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let s=0,i=e.length;s<i;s++){const o=e[s];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const e=this.parser,s="light:"+t;let i=e.cache.get(s);if(i)return i;const o=e.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let h;const c=new ne(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],be);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new cc(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new hc(c),h.distance=u;break;case"spot":h=new lc(c),h.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),_e(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(h),e.cache.add(s,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,s=this.parser,o=s.json.nodes[t],r=(o.extensions&&o.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return s._getNodeRef(e.cache,r,l)})}}class cm{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return oe}extendParams(t,e,s){const i=[];t.color=new ne(1,1,1),t.opacity=1;const o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const n=o.baseColorFactor;t.color.setRGB(n[0],n[1],n[2],be),t.opacity=n[3]}o.baseColorTexture!==void 0&&i.push(s.assignTexture(t,"map",o.baseColorTexture,Di))}return Promise.all(i)}}class um{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}}class dm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&o.push(s.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&o.push(s.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(o.push(s.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ot(r,r)}return Promise.all(o)}}class fm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class pm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&o.push(s.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&o.push(s.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(o)}}class mm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[];e.sheenColor=new ne(0,0,0),e.sheenRoughness=0,e.sheen=1;const n=i.extensions[this.name];if(n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],be)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&o.push(s.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Di)),n.sheenRoughnessTexture!==void 0&&o.push(s.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(o)}}class vm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&o.push(s.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(o)}}class gm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&o.push(s.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new ne().setRGB(r[0],r[1],r[2],be),Promise.all(o)}}class xm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class ym{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&o.push(s.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new ne().setRGB(r[0],r[1],r[2],be),n.specularColorTexture!==void 0&&o.push(s.assignTexture(e,"specularColorMap",n.specularColorTexture,Di)),Promise.all(o)}}class wm{constructor(t){this.parser=t,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&o.push(s.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(o)}}class bm{constructor(t){this.parser=t,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Ue}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&o.push(s.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(o)}}class Mm{constructor(t){this.parser=t,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,s=e.json,i=s.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],n=e.options.ktx2Loader;if(!n){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,n)}}class km{constructor(t){this.parser=t,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,s=this.parser,i=s.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const n=o.extensions[e],r=i.images[n.source];let l=s.textureLoader;if(r.uri){const h=s.options.manager.getHandler(r.uri);h!==null&&(l=h)}return s.loadTextureImage(t,n.source,l)}}class Sm{constructor(t){this.parser=t,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,s=this.parser,i=s.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const n=o.extensions[e],r=i.images[n.source];let l=s.textureLoader;if(r.uri){const h=s.options.manager.getHandler(r.uri);h!==null&&(l=h)}return s.loadTextureImage(t,n.source,l)}}class zm{constructor(t){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,s=e.bufferViews[t];if(s.extensions&&s.extensions[this.name]){const i=s.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),n=this.parser.options.meshoptDecoder;if(!n||!n.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(r){const l=i.byteOffset||0,h=i.byteLength||0,c=i.count,u=i.byteStride,d=new Uint8Array(r,l,h);return n.decodeGltfBufferAsync?n.decodeGltfBufferAsync(c,u,d,i.mode,i.filter).then(function(f){return f.buffer}):n.ready.then(function(){const f=new ArrayBuffer(c*u);return n.decodeGltfBuffer(new Uint8Array(f),c,u,d,i.mode,i.filter),f})})}else return null}}class Am{constructor(t){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,s=e.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const i=e.meshes[s.mesh];for(const h of i.primitives)if(h.mode!==pe.TRIANGLES&&h.mode!==pe.TRIANGLE_STRIP&&h.mode!==pe.TRIANGLE_FAN&&h.mode!==void 0)return null;const n=s.extensions[this.name].attributes,r=[],l={};for(const h in n)r.push(this.parser.getDependency("accessor",n[h]).then(c=>(l[h]=c,l[h])));return r.length<1?null:(r.push(this.parser.createNodeMesh(t)),Promise.all(r).then(h=>{const c=h.pop(),u=c.isGroup?c.children:[c],d=h[0].count,f=[];for(const m of u){const p=new J,g=new C,y=new qt,v=new C(1,1,1),b=new lt(m.geometry,m.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&y.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),b.setMatrixAt(w,p.compose(g,y,v));for(const w in l)if(w==="_COLOR_0"){const M=l[w];b.instanceColor=new We(M.array,M.itemSize,M.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&m.geometry.setAttribute(w,l[w]);Zt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}}const Vh="glTF",Si=12,sl={JSON:1313821514,BIN:5130562};class Pm{constructor(t){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Si),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Vh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Si,o=new DataView(t,Si);let n=0;for(;n<i;){const r=o.getUint32(n,!0);n+=4;const l=o.getUint32(n,!0);if(n+=4,l===sl.JSON){const h=new Uint8Array(t,Si+n,r);this.content=s.decode(h)}else if(l===sl.BIN){const h=Si+n;this.body=t.slice(h,h+r)}n+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Tm{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const s=this.json,i=this.dracoLoader,o=t.extensions[this.name].bufferView,n=t.extensions[this.name].attributes,r={},l={},h={};for(const c in n){const u=la[c]||c.toLowerCase();r[u]=n[c]}for(const c in t.attributes){const u=la[c]||c.toLowerCase();if(n[c]!==void 0){const d=s.accessors[t.attributes[c]],f=si[d.componentType];h[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",o).then(function(c){return new Promise(function(u,d){i.decodeDracoFile(c,function(f){for(const m in f.attributes){const p=f.attributes[m],g=l[m];g!==void 0&&(p.normalized=g)}u(f)},r,h,be,d)})})}}class _m{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Cm{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}}class jh extends _c{constructor(t,e,s,i){super(t,e,s,i)}copySampleValue_(t){const e=this.resultBuffer,s=this.sampleValues,i=this.valueSize,o=t*i*3+i;for(let n=0;n!==i;n++)e[n]=s[o+n];return e}interpolate_(t,e,s,i){const o=this.resultBuffer,n=this.sampleValues,r=this.valueSize,l=r*2,h=r*3,c=i-e,u=(s-e)/c,d=u*u,f=d*u,m=t*h,p=m-h,g=-2*f+3*d,y=f-d,v=1-g,b=y-d+u;for(let w=0;w!==r;w++){const M=n[p+w+r],k=n[p+w+l]*c,z=n[m+w+r],A=n[m+w]*c;o[w]=v*M+b*k+g*z+y*A}return o}}const Rm=new qt;class Lm extends jh{interpolate_(t,e,s,i){const o=super.interpolate_(t,e,s,i);return Rm.fromArray(o).normalize().toArray(o),o}}const pe={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},si={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},il={9728:xl,9729:Ne,9984:vc,9985:mc,9986:pc,9987:gl},ol={33071:xc,33648:gc,10497:_o},Pn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},la={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Im={CUBICSPLINE:void 0,LINEAR:wl,STEP:Pc},Tn={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Em(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new yl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:je})),a.DefaultMaterial}function bs(a,t,e){for(const s in e.extensions)a[s]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[s]=e.extensions[s])}function _e(a,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(a.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Dm(a,t,e){let s=!1,i=!1,o=!1;for(let h=0,c=t.length;h<c;h++){const u=t[h];if(u.POSITION!==void 0&&(s=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),s&&i&&o)break}if(!s&&!i&&!o)return Promise.resolve(a);const n=[],r=[],l=[];for(let h=0,c=t.length;h<c;h++){const u=t[h];if(s){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):a.attributes.position;n.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):a.attributes.normal;r.push(d)}if(o){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):a.attributes.color;l.push(d)}}return Promise.all([Promise.all(n),Promise.all(r),Promise.all(l)]).then(function(h){const c=h[0],u=h[1],d=h[2];return s&&(a.morphAttributes.position=c),i&&(a.morphAttributes.normal=u),o&&(a.morphAttributes.color=d),a.morphTargetsRelative=!0,a})}function Nm(a,t){if(a.updateMorphTargets(),t.weights!==void 0)for(let e=0,s=t.weights.length;e<s;e++)a.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(a.morphTargetInfluences.length===e.length){a.morphTargetDictionary={};for(let s=0,i=e.length;s<i;s++)a.morphTargetDictionary[e[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fm(a){let t;const e=a.extensions&&a.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+_n(e.attributes):t=a.indices+":"+_n(a.attributes)+":"+a.mode,a.targets!==void 0)for(let s=0,i=a.targets.length;s<i;s++)t+=":"+_n(a.targets[s]);return t}function _n(a){let t="";const e=Object.keys(a).sort();for(let s=0,i=e.length;s<i;s++)t+=e[s]+":"+a[e[s]]+";";return t}function ha(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Om(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Bm=new J;class Wm{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new lm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,i=-1,o=!1,n=-1;if(typeof navigator<"u"){const r=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(r)===!0;const l=r.match(/Version\/(\d+)/);i=s&&l?parseInt(l[1],10):-1,o=r.indexOf("Firefox")>-1,n=o?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||o&&n<98?this.textureLoader=new uc(this.options.manager):this.textureLoader=new dc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const s=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(n){return n._markDefs&&n._markDefs()}),Promise.all(this._invokeAll(function(n){return n.beforeRoot&&n.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(n){const r={scene:n[0][i.scene||0],scenes:n[0],animations:n[1],cameras:n[2],asset:i.asset,parser:s,userData:{}};return bs(o,r,i),_e(r,i),Promise.all(s._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(const l of r.scenes)l.updateMatrixWorld();t(r)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],s=this.json.meshes||[];for(let i=0,o=e.length;i<o;i++){const n=e[i].joints;for(let r=0,l=n.length;r<l;r++)t[n[r]].isBone=!0}for(let i=0,o=t.length;i<o;i++){const n=t[i];n.mesh!==void 0&&(this._addNodeRef(this.meshCache,n.mesh),n.skin!==void 0&&(s[n.mesh].isSkinnedMesh=!0)),n.camera!==void 0&&this._addNodeRef(this.cameraCache,n.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,s){if(t.refs[e]<=1)return s;const i=s.clone(),o=(n,r)=>{const l=this.associations.get(n);l!=null&&this.associations.set(r,l);for(const[h,c]of n.children.entries())o(c,r.children[h])};return o(s,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let s=0;s<e.length;s++){const i=t(e[s]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const s=[];for(let i=0;i<e.length;i++){const o=t(e[i]);o&&s.push(o)}return s}getDependency(t,e){const s=t+":"+e;let i=this.cache.get(s);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(s,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const s=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(o,n){return s.getDependency(t,n)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],s=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,n){s.load(Ci.resolveURL(e.uri,i.path),o,void 0,function(){n(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(s){const i=e.byteLength||0,o=e.byteOffset||0;return s.slice(o,o+i)})}loadAccessor(t){const e=this,s=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const n=Pn[i.type],r=si[i.componentType],l=i.normalized===!0,h=new r(i.count*n);return Promise.resolve(new dt(h,n,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(n){const r=n[0],l=Pn[i.type],h=si[i.componentType],c=h.BYTES_PER_ELEMENT,u=c*l,d=i.byteOffset||0,f=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let p,g;if(f&&f!==u){const y=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+y+":"+i.count;let b=e.cache.get(v);b||(p=new h(r,y*f,i.count*f/c),b=new fc(p,f/c),e.cache.add(v,b)),g=new Tc(b,l,d%f/c,m)}else r===null?p=new h(i.count*l):p=new h(r,d,i.count*l),g=new dt(p,l,m);if(i.sparse!==void 0){const y=Pn.SCALAR,v=si[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,M=new v(n[1],b,i.sparse.count*y),k=new h(n[2],w,i.sparse.count*l);r!==null&&(g=new dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let z=0,A=M.length;z<A;z++){const P=M[z];if(g.setX(P,k[z*l]),l>=2&&g.setY(P,k[z*l+1]),l>=3&&g.setZ(P,k[z*l+2]),l>=4&&g.setW(P,k[z*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,s=this.options,o=e.textures[t].source,n=e.images[o];let r=this.textureLoader;if(n.uri){const l=s.manager.getHandler(n.uri);l!==null&&(r=l)}return this.loadTextureImage(t,o,r)}loadTextureImage(t,e,s){const i=this,o=this.json,n=o.textures[t],r=o.images[e],l=(r.uri||r.bufferView)+":"+n.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(e,s).then(function(c){c.flipY=!1,c.name=n.name||r.name||"",c.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(c.name=r.uri);const d=(o.samplers||{})[n.sampler]||{};return c.magFilter=il[d.magFilter]||Ne,c.minFilter=il[d.minFilter]||gl,c.wrapS=ol[d.wrapS]||_o,c.wrapT=ol[d.wrapT]||_o,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==xl&&c.minFilter!==Ne,i.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(t,e){const s=this,i=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const n=i.images[t],r=self.URL||self.webkitURL;let l=n.uri||"",h=!1;if(n.bufferView!==void 0)l=s.getDependency("bufferView",n.bufferView).then(function(u){h=!0;const d=new Blob([u],{type:n.mimeType});return l=r.createObjectURL(d),l});else if(n.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const c=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(p){const g=new Va(p);g.needsUpdate=!0,d(g)}),e.load(Ci.resolveURL(u,o.path),m,void 0,f)})}).then(function(u){return h===!0&&r.revokeObjectURL(l),_e(u,n),u.userData.mimeType=n.mimeType||Om(n.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=c,c}assignTexture(t,e,s,i){const o=this;return this.getDependency("texture",s.index).then(function(n){if(!n)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(n=n.clone(),n.channel=s.texCoord),o.extensions[ct.KHR_TEXTURE_TRANSFORM]){const r=s.extensions!==void 0?s.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const l=o.associations.get(n);n=o.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(n,r),o.associations.set(n,l)}}return i!==void 0&&(n.colorSpace=i),t[e]=n,n})}assignFinalMaterial(t){const e=t.geometry;let s=t.material;const i=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,n=e.attributes.normal===void 0;if(t.isPoints){const r="PointsMaterial:"+s.uuid;let l=this.cache.get(r);l||(l=new yc,_i.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,l.sizeAttenuation=!1,this.cache.add(r,l)),s=l}else if(t.isLine){const r="LineBasicMaterial:"+s.uuid;let l=this.cache.get(r);l||(l=new wc,_i.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,this.cache.add(r,l)),s=l}if(i||o||n){let r="ClonedMaterial:"+s.uuid+":";i&&(r+="derivative-tangents:"),o&&(r+="vertex-colors:"),n&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=s.clone(),o&&(l.vertexColors=!0),n&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(s))),s=l}t.material=s}getMaterialType(){return yl}loadMaterial(t){const e=this,s=this.json,i=this.extensions,o=s.materials[t];let n;const r={},l=o.extensions||{},h=[];if(l[ct.KHR_MATERIALS_UNLIT]){const u=i[ct.KHR_MATERIALS_UNLIT];n=u.getMaterialType(),h.push(u.extendParams(r,o,e))}else{const u=o.pbrMetallicRoughness||{};if(r.color=new ne(1,1,1),r.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;r.color.setRGB(d[0],d[1],d[2],be),r.opacity=d[3]}u.baseColorTexture!==void 0&&h.push(e.assignTexture(r,"map",u.baseColorTexture,Di)),r.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,r.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(r,"metalnessMap",u.metallicRoughnessTexture)),h.push(e.assignTexture(r,"roughnessMap",u.metallicRoughnessTexture))),n=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,r)})))}o.doubleSided===!0&&(r.side=jt);const c=o.alphaMode||Tn.OPAQUE;if(c===Tn.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,c===Tn.MASK&&(r.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&n!==oe&&(h.push(e.assignTexture(r,"normalMap",o.normalTexture)),r.normalScale=new ot(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;r.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&n!==oe&&(h.push(e.assignTexture(r,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&n!==oe){const u=o.emissiveFactor;r.emissive=new ne().setRGB(u[0],u[1],u[2],be)}return o.emissiveTexture!==void 0&&n!==oe&&h.push(e.assignTexture(r,"emissiveMap",o.emissiveTexture,Di)),Promise.all(h).then(function(){const u=new n(r);return o.name&&(u.name=o.name),_e(u,o),e.associations.set(u,{materials:t}),o.extensions&&bs(i,u,o),u})}createUniqueName(t){const e=bc.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,s=this.extensions,i=this.primitiveCache;function o(r){return s[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,e).then(function(l){return nl(l,r,e)})}const n=[];for(let r=0,l=t.length;r<l;r++){const h=t[r],c=Fm(h),u=i[c];if(u)n.push(u.promise);else{let d;h.extensions&&h.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=o(h):d=nl(new Dt,h,e),i[c]={primitive:h,promise:d},n.push(d)}}return Promise.all(n)}loadMesh(t){const e=this,s=this.json,i=this.extensions,o=s.meshes[t],n=o.primitives,r=[];for(let l=0,h=n.length;l<h;l++){const c=n[l].material===void 0?Em(this.cache):this.getDependency("material",n[l].material);r.push(c)}return r.push(e.loadGeometries(n)),Promise.all(r).then(function(l){const h=l.slice(0,l.length-1),c=l[l.length-1],u=[];for(let f=0,m=c.length;f<m;f++){const p=c[f],g=n[f];let y;const v=h[f];if(g.mode===pe.TRIANGLES||g.mode===pe.TRIANGLE_STRIP||g.mode===pe.TRIANGLE_FAN||g.mode===void 0)y=o.isSkinnedMesh===!0?new ya(p,v):new Q(p,v),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),g.mode===pe.TRIANGLE_STRIP?y.geometry=el(y.geometry,ml):g.mode===pe.TRIANGLE_FAN&&(y.geometry=el(y.geometry,Ln));else if(g.mode===pe.LINES)y=new Mc(p,v);else if(g.mode===pe.LINE_STRIP)y=new kc(p,v);else if(g.mode===pe.LINE_LOOP)y=new Sc(p,v);else if(g.mode===pe.POINTS)y=new zc(p,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(y.geometry.morphAttributes).length>0&&Nm(y,o),y.name=e.createUniqueName(o.name||"mesh_"+t),_e(y,o),g.extensions&&bs(i,y,g),e.assignFinalMaterial(y),u.push(y)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return o.extensions&&bs(i,u[0],o),u[0];const d=new W;o.extensions&&bs(i,d,o),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e;const s=this.json.cameras[t],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?e=new ui(wt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(e=new da(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(e.name=this.createUniqueName(s.name)),_e(e,s),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],s=[];for(let i=0,o=e.joints.length;i<o;i++)s.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",e.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){const o=i.pop(),n=i,r=[],l=[];for(let h=0,c=n.length;h<c;h++){const u=n[h];if(u){r.push(u);const d=new J;o!==null&&d.fromArray(o.array,h*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new xa(r,l)})}loadAnimation(t){const e=this.json,s=this,i=e.animations[t],o=i.name?i.name:"animation_"+t,n=[],r=[],l=[],h=[],c=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],p=f.target,g=p.node,y=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;p.node!==void 0&&(n.push(this.getDependency("node",g)),r.push(this.getDependency("accessor",y)),l.push(this.getDependency("accessor",v)),h.push(m),c.push(p))}return Promise.all([Promise.all(n),Promise.all(r),Promise.all(l),Promise.all(h),Promise.all(c)]).then(function(u){const d=u[0],f=u[1],m=u[2],p=u[3],g=u[4],y=[];for(let b=0,w=d.length;b<w;b++){const M=d[b],k=f[b],z=m[b],A=p[b],P=g[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const T=s._createAnimationTracks(M,k,z,A,P);if(T)for(let R=0;R<T.length;R++)y.push(T[R])}const v=new Ac(o,void 0,y);return _e(v,i),v})}createNodeMesh(t){const e=this.json,s=this,i=e.nodes[t];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(o){const n=s._getNodeRef(s.meshCache,i.mesh,o);return i.weights!==void 0&&n.traverse(function(r){if(r.isMesh)for(let l=0,h=i.weights.length;l<h;l++)r.morphTargetInfluences[l]=i.weights[l]}),n})}loadNode(t){const e=this.json,s=this,i=e.nodes[t],o=s._loadNodeShallow(t),n=[],r=i.children||[];for(let h=0,c=r.length;h<c;h++)n.push(s.getDependency("node",r[h]));const l=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([o,Promise.all(n),l]).then(function(h){const c=h[0],u=h[1],d=h[2];d!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Bm)});for(let f=0,m=u.length;f<m;f++)c.add(u[f]);return c})}_loadNodeShallow(t){const e=this.json,s=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=e.nodes[t],n=o.name?i.createUniqueName(o.name):"",r=[],l=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return l&&r.push(l),o.camera!==void 0&&r.push(i.getDependency("camera",o.camera).then(function(h){return i._getNodeRef(i.cameraCache,o.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){r.push(h)}),this.nodeCache[t]=Promise.all(r).then(function(h){let c;if(o.isBone===!0?c=new ga:h.length>1?c=new W:h.length===1?c=h[0]:c=new Zt,c!==h[0])for(let u=0,d=h.length;u<d;u++)c.add(h[u]);if(o.name&&(c.userData.name=o.name,c.name=n),_e(c,o),o.extensions&&bs(s,c,o),o.matrix!==void 0){const u=new J;u.fromArray(o.matrix),c.applyMatrix4(u)}else o.translation!==void 0&&c.position.fromArray(o.translation),o.rotation!==void 0&&c.quaternion.fromArray(o.rotation),o.scale!==void 0&&c.scale.fromArray(o.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(o.mesh!==void 0&&i.meshCache.refs[o.mesh]>1){const u=i.associations.get(c);i.associations.set(c,{...u})}return i.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){const e=this.extensions,s=this.json.scenes[t],i=this,o=new W;s.name&&(o.name=i.createUniqueName(s.name)),_e(o,s),s.extensions&&bs(e,o,s);const n=s.nodes||[],r=[];for(let l=0,h=n.length;l<h;l++)r.push(i.getDependency("node",n[l]));return Promise.all(r).then(function(l){for(let c=0,u=l.length;c<u;c++)o.add(l[c]);const h=c=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof _i||d instanceof Va)&&u.set(d,f);return c.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=h(o),o})}_createAnimationTracks(t,e,s,i,o){const n=[],r=t.name?t.name:t.uuid,l=[];ss[o.path]===ss.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(r);let h;switch(ss[o.path]){case ss.weights:h=Ha;break;case ss.rotation:h=$a;break;case ss.translation:case ss.scale:h=ja;break;default:switch(s.itemSize){case 1:h=Ha;break;case 2:case 3:default:h=ja;break}break}const c=i.interpolation!==void 0?Im[i.interpolation]:wl,u=this._getArrayFromAccessor(s);for(let d=0,f=l.length;d<f;d++){const m=new h(l[d]+"."+ss[o.path],e.array,u,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),n.push(m)}return n}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const s=ha(e.constructor),i=new Float32Array(e.length);for(let o=0,n=e.length;o<n;o++)i[o]=e[o]*s;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){const i=this instanceof $a?Lm:jh;return new i(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Um(a,t,e){const s=t.attributes,i=new cs;if(s.POSITION!==void 0){const r=e.json.accessors[s.POSITION],l=r.min,h=r.max;if(l!==void 0&&h!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(h[0],h[1],h[2])),r.normalized){const c=ha(si[r.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const r=new C,l=new C;for(let h=0,c=o.length;h<c;h++){const u=o[h];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const p=ha(si[d.componentType]);l.multiplyScalar(p)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}a.boundingBox=i;const n=new ke;i.getCenter(n.center),n.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=n}function nl(a,t,e){const s=t.attributes,i=[];function o(n,r){return e.getDependency("accessor",n).then(function(l){a.setAttribute(r,l)})}for(const n in s){const r=la[n]||n.toLowerCase();r in a.attributes||i.push(o(s[n],r))}if(t.indices!==void 0&&!a.index){const n=e.getDependency("accessor",t.indices).then(function(r){a.setIndex(r)});i.push(n)}return Ga.workingColorSpace!==be&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ga.workingColorSpace}" not supported.`),_e(a,t),Um(a,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Dm(a,t.targets,e):a})}const qm=Object.assign({"../assets/clouds/01-high.glb":r2,"../assets/clouds/01-low.glb":l2,"../assets/clouds/01-medium.glb":h2,"../assets/clouds/02-high.glb":c2,"../assets/clouds/02-low.glb":u2,"../assets/clouds/02-medium.glb":d2,"../assets/clouds/03-high.glb":f2,"../assets/clouds/03-low.glb":p2,"../assets/clouds/03-medium.glb":m2,"../assets/clouds/04-high.glb":v2,"../assets/clouds/04-low.glb":g2,"../assets/clouds/04-medium.glb":x2,"../assets/clouds/05-high.glb":y2,"../assets/clouds/05-low.glb":w2,"../assets/clouds/05-medium.glb":b2,"../assets/clouds/06-high.glb":M2,"../assets/clouds/06-low.glb":k2,"../assets/clouds/06-medium.glb":S2,"../assets/clouds/07-high.glb":z2,"../assets/clouds/07-low.glb":A2,"../assets/clouds/07-medium.glb":P2,"../assets/clouds/08-high.glb":T2,"../assets/clouds/08-low.glb":_2,"../assets/clouds/08-medium.glb":C2,"../assets/clouds/09-high.glb":R2,"../assets/clouds/09-low.glb":L2,"../assets/clouds/09-medium.glb":I2,"../assets/clouds/10-high.glb":E2,"../assets/clouds/10-low.glb":D2,"../assets/clouds/10-medium.glb":N2,"../assets/clouds/11-high.glb":F2,"../assets/clouds/11-low.glb":O2,"../assets/clouds/11-medium.glb":B2,"../assets/clouds/12-high.glb":W2,"../assets/clouds/12-low.glb":U2,"../assets/clouds/12-medium.glb":q2,"../assets/clouds/13-high.glb":V2,"../assets/clouds/13-low.glb":j2,"../assets/clouds/13-medium.glb":H2,"../assets/clouds/14-high.glb":$2,"../assets/clouds/14-low.glb":G2,"../assets/clouds/14-medium.glb":X2,"../assets/clouds/15-high.glb":Z2,"../assets/clouds/15-low.glb":Y2,"../assets/clouds/15-medium.glb":K2,"../assets/clouds/16-high.glb":J2,"../assets/clouds/16-low.glb":Q2,"../assets/clouds/16-medium.glb":tm,"../assets/clouds/17-high.glb":em,"../assets/clouds/17-low.glb":sm,"../assets/clouds/17-medium.glb":im,"../assets/clouds/18-high.glb":om,"../assets/clouds/18-low.glb":nm,"../assets/clouds/18-medium.glb":am}),Vm=new rm;function jm(a){const t=atob(a),e=new Uint8Array(t.length);for(let o=0;o<e.length;o++)e[o]=t.charCodeAt(o);const s=Math.sqrt(e.length),i=new Xo(e,s,s,Cc);return i.minFilter=i.magFilter=Ne,i.wrapS=i.wrapT=_o,i.needsUpdate=!0,i}async function Hm(a,t,e){const s=String(a).padStart(2,"0")+"-"+t+".glb",i=qm["../assets/clouds/"+s];if(!i)throw new Error("缺少云模型 "+s);const o=await fetch(i,{signal:e});if(!o.ok)throw new Error(s+" HTTP "+o.status);const r=(await Vm.parseAsync(await o.arrayBuffer(),"")).scene.children[0];if(!(r instanceof Q))throw new Error("云模型中缺少曲面 "+s);for(const d of[r.material].flat())d.dispose();const l=r.geometry,h=l.getAttribute("_paint");if(!(h instanceof dt)||!(h.array instanceof Uint8Array)||h.itemSize!==4)throw l.dispose(),new Error("云模型中缺少笔触通道 "+s);const c=a>=17?_.Cirrus:a>=15?_.Cloudlet:_.Paint;for(let d=0;d<h.array.length;d+=4)h.array[d+1]=a-1,h.array[d+3]=c;l.deleteAttribute("_paint"),l.setAttribute("tint",h);const u=r.userData.shadow;return{geometry:l,name:r.name,shadow:u?jm(u):void 0}}const Hh=`var ta=Object.defineProperty;var ea=(fe,Vt,Re)=>Vt in fe?ta(fe,Vt,{enumerable:!0,configurable:!0,writable:!0,value:Re}):fe[Vt]=Re;var Fi=(fe,Vt,Re)=>ea(fe,typeof Vt!="symbol"?Vt+"":Vt,Re);(function(){"use strict";const zt="srgb",Ei="srgb-linear",Ii="linear",Is="srgb";class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){const s=this._listeners;if(s===void 0)return;const i=s[t];if(i!==void 0){const n=i.indexOf(e);n!==-1&&i.splice(n,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const s=e[t.type];if(s!==void 0){t.target=this;const i=s.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,t);t.target=null}}}const at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];function de(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(at[a&255]+at[a>>8&255]+at[a>>16&255]+at[a>>24&255]+"-"+at[t&255]+at[t>>8&255]+"-"+at[t>>16&15|64]+at[t>>24&255]+"-"+at[e&63|128]+at[e>>8&255]+"-"+at[e>>16&255]+at[e>>24&255]+at[s&255]+at[s>>8&255]+at[s>>16&255]+at[s>>24&255]).toLowerCase()}function W(a,t,e){return Math.max(t,Math.min(e,a))}function qn(a,t){return(a%t+t)%t}function Rs(a,t,e){return(1-e)*a+e*t}function Be(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function lt(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class F{constructor(t=0,e=0){F.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,s=this.y,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6],this.y=i[1]*e+i[4]*s+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=W(this.x,t.x,e.x),this.y=W(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=W(this.x,t,e),this.y=W(this.y,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(W(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(W(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const s=Math.cos(e),i=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*s-r*i+t.x,this.y=n*i+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t=0,e=0,s=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=i}static slerpFlat(t,e,s,i,n,r,o){let l=s[i+0],h=s[i+1],c=s[i+2],u=s[i+3];const d=n[r+0],f=n[r+1],p=n[r+2],m=n[r+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==d||h!==f||c!==p){let y=1-o;const g=l*d+h*f+c*p+u*m,b=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const S=Math.sqrt(v),M=Math.atan2(S,g*b);y=Math.sin(y*M)/S,o=Math.sin(o*M)/S}const w=o*b;if(l=l*y+d*w,h=h*y+f*w,c=c*y+p*w,u=u*y+m*w,y===1-o){const S=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=S,h*=S,c*=S,u*=S}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,i,n,r){const o=s[i],l=s[i+1],h=s[i+2],c=s[i+3],u=n[r],d=n[r+1],f=n[r+2],p=n[r+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,i){return this._x=t,this._y=e,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,i=t._y,n=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(s/2),c=o(i/2),u=o(n/2),d=l(s/2),f=l(i/2),p=l(n/2);switch(r){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,i=Math.sin(s);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],i=e[4],n=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=s+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(n-h)*f,this._z=(r-i)*f}else if(s>o&&s>u){const f=2*Math.sqrt(1+s-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(n+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-s-u);this._w=(n-h)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-s-o);this._w=(r-i)/f,this._x=(n+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(W(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const i=Math.min(1,e/s);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,i=t._y,n=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=s*c+r*o+i*h-n*l,this._y=i*c+r*l+n*o-s*h,this._z=n*c+r*h+s*l-i*o,this._w=r*c-s*o-i*l-n*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const s=this._x,i=this._y,n=this._z,r=this._w;let o=r*t._w+s*t._x+i*t._y+n*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=s,this._y=i,this._z=n,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*s+e*this._x,this._y=f*i+e*this._y,this._z=f*n+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=r*u+this._w*d,this._x=s*u+this._x*d,this._y=i*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),n=Math.sqrt(s);return this.set(i*Math.sin(t),i*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(t=0,e=0,s=0){x.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ri.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ri.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6]*i,this.y=n[1]*e+n[4]*s+n[7]*i,this.z=n[2]*e+n[5]*s+n[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=t.elements,r=1/(n[3]*e+n[7]*s+n[11]*i+n[15]);return this.x=(n[0]*e+n[4]*s+n[8]*i+n[12])*r,this.y=(n[1]*e+n[5]*s+n[9]*i+n[13])*r,this.z=(n[2]*e+n[6]*s+n[10]*i+n[14])*r,this}applyQuaternion(t){const e=this.x,s=this.y,i=this.z,n=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*i-o*s),c=2*(o*e-n*i),u=2*(n*s-r*e);return this.x=e+l*h+r*u-o*c,this.y=s+l*c+o*h-n*u,this.z=i+l*u+n*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[4]*s+n[8]*i,this.y=n[1]*e+n[5]*s+n[9]*i,this.z=n[2]*e+n[6]*s+n[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=W(this.x,t.x,e.x),this.y=W(this.y,t.y,e.y),this.z=W(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=W(this.x,t,e),this.y=W(this.y,t,e),this.z=W(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(W(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,i=t.y,n=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-n*o,this.y=n*r-s*l,this.z=s*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Bs.copy(this).projectOnVector(t),this.sub(Bs)}reflect(t){return this.sub(Bs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(W(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,i=this.z-t.z;return e*e+s*s+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const i=Math.sin(e)*t;return this.x=i*Math.sin(s),this.y=Math.cos(e)*t,this.z=i*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bs=new x,Ri=new Ut;class Ft{constructor(t,e,s,i,n,r,o,l,h){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,o,l,h)}set(t,e,s,i,n,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=n,c[5]=l,c[6]=s,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],o=s[3],l=s[6],h=s[1],c=s[4],u=s[7],d=s[2],f=s[5],p=s[8],m=i[0],y=i[3],g=i[6],b=i[1],v=i[4],w=i[7],S=i[2],M=i[5],A=i[8];return n[0]=r*m+o*b+l*S,n[3]=r*y+o*v+l*M,n[6]=r*g+o*w+l*A,n[1]=h*m+c*b+u*S,n[4]=h*y+c*v+u*M,n[7]=h*g+c*w+u*A,n[2]=d*m+f*b+p*S,n[5]=d*y+f*v+p*M,n[8]=d*g+f*w+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-s*n*c+s*o*l+i*n*h-i*r*l}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*r-o*h,d=o*l-c*n,f=h*n-r*l,p=e*u+s*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=u*m,t[1]=(i*h-c*s)*m,t[2]=(o*s-i*r)*m,t[3]=d*m,t[4]=(c*e-i*l)*m,t[5]=(i*n-o*e)*m,t[6]=f*m,t[7]=(s*l-h*e)*m,t[8]=(r*e-s*n)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,i,n,r,o){const l=Math.cos(n),h=Math.sin(n);return this.set(s*l,s*h,-s*(l*r+h*o)+r+t,-i*h,i*l,-i*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ns.makeScale(t,e)),this}rotate(t){return this.premultiply(Ns.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ns.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<9;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ns=new Ft;function Vn(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Bi(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}const Ni={};function Di(a){a in Ni||(Ni[a]=!0,console.warn(a))}const Oi=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wi=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Un(){const a={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(i,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===Is&&(i.r=Et(i.r),i.g=Et(i.g),i.b=Et(i.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Is&&(i.r=pe(i.r),i.g=pe(i.g),i.b=pe(i.b))),i},workingToColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},colorSpaceToWorking:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ii:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,r){return i.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,n){return Di("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,n)},toWorkingColorSpace:function(i,n){return Di("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,n)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[Ei]:{primaries:t,whitePoint:s,transfer:Ii,toXYZ:Oi,fromXYZ:Wi,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:t,whitePoint:s,transfer:Is,toXYZ:Oi,fromXYZ:Wi,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),a}const St=Un();function Et(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function pe(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let me;class Hn{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{me===void 0&&(me=Bi("canvas")),me.width=t.width,me.height=t.height;const i=me.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),s=me}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bi("canvas");e.width=t.width,e.height=t.height;const s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const i=s.getImageData(0,0,t.width,t.height),n=i.data;for(let r=0;r<n.length;r++)n[r]=Et(n[r]/255)*255;return s.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Et(e[s]/255)*255):e[s]=Et(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jn=0;class Gn{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jn++}),this.uuid=de(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?n.push(Ds(i[r].image)):n.push(Ds(i[r]))}else n=Ds(i);s.url=n}return e||(t.images[this.uuid]=s),s}}function Ds(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Hn.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zn=0;const Os=new x;class It extends is{constructor(t=It.DEFAULT_IMAGE,e=It.DEFAULT_MAPPING,s=1001,i=1001,n=1006,r=1008,o=1023,l=1009,h=It.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zn++}),this.uuid=de(),this.name="",this.source=new Gn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=n,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Os).x}get height(){return this.source.getSize(Os).y}get depth(){return this.source.getSize(Os).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const s=t[e];if(s===void 0){console.warn(\`THREE.Texture.setValues(): parameter '\${e}' has value of undefined.\`);continue}const i=this[e];if(i===void 0){console.warn(\`THREE.Texture.setValues(): property '\${e}' does not exist.\`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=300,It.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,s=0,i=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,i){return this.x=t,this.y=e,this.z=s,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*i+r[12]*n,this.y=r[1]*e+r[5]*s+r[9]*i+r[13]*n,this.z=r[2]*e+r[6]*s+r[10]*i+r[14]*n,this.w=r[3]*e+r[7]*s+r[11]*i+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,i,n;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],y=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+y)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(h+1)/2,w=(f+1)/2,S=(g+1)/2,M=(c+d)/4,A=(u+m)/4,z=(p+y)/4;return v>w&&v>S?v<.01?(s=0,i=.707106781,n=.707106781):(s=Math.sqrt(v),i=M/s,n=A/s):w>S?w<.01?(s=.707106781,i=0,n=.707106781):(i=Math.sqrt(w),s=M/i,n=z/i):S<.01?(s=.707106781,i=.707106781,n=0):(n=Math.sqrt(S),s=A/n,i=z/n),this.set(s,i,n,e),this}let b=Math.sqrt((y-p)*(y-p)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(y-p)/b,this.y=(u-m)/b,this.z=(d-c)/b,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=W(this.x,t.x,e.x),this.y=W(this.y,t.y,e.y),this.z=W(this.z,t.z,e.z),this.w=W(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=W(this.x,t,e),this.y=W(this.y,t,e),this.z=W(this.z,t,e),this.w=W(this.w,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(W(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ht{constructor(t=new x(1/0,1/0,1/0),e=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(At.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(At.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const s=At.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const n=s.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=n.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,At):At.fromBufferAttribute(n,r),At.applyMatrix4(t.matrixWorld),this.expandByPoint(At);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ns.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ns.copy(s.boundingBox)),ns.applyMatrix4(t.matrixWorld),this.union(ns)}const i=t.children;for(let n=0,r=i.length;n<r;n++)this.expandByObject(i[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,At),At.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ne),rs.subVectors(this.max,Ne),ye.subVectors(t.a,Ne),ge.subVectors(t.b,Ne),ve.subVectors(t.c,Ne),Jt.subVectors(ge,ye),Gt.subVectors(ve,ge),ee.subVectors(ye,ve);let e=[0,-Jt.z,Jt.y,0,-Gt.z,Gt.y,0,-ee.z,ee.y,Jt.z,0,-Jt.x,Gt.z,0,-Gt.x,ee.z,0,-ee.x,-Jt.y,Jt.x,0,-Gt.y,Gt.x,0,-ee.y,ee.x,0];return!Ws(e,ye,ge,ve,rs)||(e=[1,0,0,0,1,0,0,0,1],!Ws(e,ye,ge,ve,rs))?!1:(os.crossVectors(Jt,Gt),e=[os.x,os.y,os.z],Ws(e,ye,ge,ve,rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,At).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(At).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rt=[new x,new x,new x,new x,new x,new x,new x,new x],At=new x,ns=new Ht,ye=new x,ge=new x,ve=new x,Jt=new x,Gt=new x,ee=new x,Ne=new x,rs=new x,os=new x,se=new x;function Ws(a,t,e,s,i){for(let n=0,r=a.length-3;n<=r;n+=3){se.fromArray(a,n);const o=i.x*Math.abs(se.x)+i.y*Math.abs(se.y)+i.z*Math.abs(se.z),l=t.dot(se),h=e.dot(se),c=s.dot(se);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const $n=new Ht,De=new x,qs=new x;class Oe{constructor(t=new x,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const s=this.center;e!==void 0?s.copy(e):$n.setFromPoints(t).getCenter(s);let i=0;for(let n=0,r=t.length;n<r;n++)i=Math.max(i,s.distanceToSquared(t[n]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;De.subVectors(t,this.center);const e=De.lengthSq();if(e>this.radius*this.radius){const s=Math.sqrt(e),i=(s-this.radius)*.5;this.center.addScaledVector(De,i/s),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(De.copy(t.center).add(qs)),this.expandByPoint(De.copy(t.center).sub(qs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Bt=new x,Vs=new x,as=new x,Zt=new x,Us=new x,hs=new x,Hs=new x;class Xn{constructor(t=new x,e=new x(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bt.copy(this.origin).addScaledVector(this.direction,e),Bt.distanceToSquared(t))}distanceSqToSegment(t,e,s,i){Vs.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),Zt.copy(this.origin).sub(Vs);const n=t.distanceTo(e)*.5,r=-this.direction.dot(as),o=Zt.dot(this.direction),l=-Zt.dot(as),h=Zt.lengthSq(),c=Math.abs(1-r*r);let u,d,f,p;if(c>0)if(u=r*l-o,d=r*o-l,p=n*c,u>=0)if(d>=-p)if(d<=p){const m=1/c;u*=m,d*=m,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+h}else d=n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d=-n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-r*n+o)),d=u>0?-n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-n,-l),n),f=d*(d+2*l)+h):(u=Math.max(0,-(r*n+o)),d=u>0?n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h);else d=r>0?-n:n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Vs).addScaledVector(as,d),f}intersectSphere(t,e){Bt.subVectors(t.center,this.origin);const s=Bt.dot(this.direction),i=Bt.dot(Bt)-s*s,n=t.radius*t.radius;if(i>n)return null;const r=Math.sqrt(n-i),o=s-r,l=s+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){const s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,i,n,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(s=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(s=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(n=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(n=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),s>r||n>i||((n>s||isNaN(s))&&(s=n),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),s>l||o>i)||((o>s||s!==s)&&(s=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,e)}intersectsBox(t){return this.intersectBox(t,Bt)!==null}intersectTriangle(t,e,s,i,n){Us.subVectors(e,t),hs.subVectors(s,t),Hs.crossVectors(Us,hs);let r=this.direction.dot(Hs),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Zt.subVectors(this.origin,t);const l=o*this.direction.dot(hs.crossVectors(Zt,hs));if(l<0)return null;const h=o*this.direction.dot(Us.cross(Zt));if(h<0||l+h>r)return null;const c=-o*Zt.dot(Hs);return c<0?null:this.at(c/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Q{constructor(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y){Q.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y)}set(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y){const g=this.elements;return g[0]=t,g[4]=e,g[8]=s,g[12]=i,g[1]=n,g[5]=r,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Q().fromArray(this.elements)}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){const e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,s=t.elements,i=1/be.setFromMatrixColumn(t,0).length(),n=1/be.setFromMatrixColumn(t,1).length(),r=1/be.setFromMatrixColumn(t,2).length();return e[0]=s[0]*i,e[1]=s[1]*i,e[2]=s[2]*i,e[3]=0,e[4]=s[4]*n,e[5]=s[5]*n,e[6]=s[6]*n,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,s=t.x,i=t.y,n=t.z,r=Math.cos(s),o=Math.sin(s),l=Math.cos(i),h=Math.sin(i),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-m*h,e[9]=-o*l,e[2]=m-d*h,e[6]=p+f*h,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d+m*o,e[4]=p*o-f,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=f*o-p,e[6]=m+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d-m*o,e[4]=-r*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+m,e[1]=l*u,e[5]=m*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+m,e[5]=r*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kn,t,Yn)}lookAt(t,e,s){const i=this.elements;return ft.subVectors(t,e),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),$t.crossVectors(s,ft),$t.lengthSq()===0&&(Math.abs(s.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),$t.crossVectors(s,ft)),$t.normalize(),ls.crossVectors(ft,$t),i[0]=$t.x,i[4]=ls.x,i[8]=ft.x,i[1]=$t.y,i[5]=ls.y,i[9]=ft.y,i[2]=$t.z,i[6]=ls.z,i[10]=ft.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],o=s[4],l=s[8],h=s[12],c=s[1],u=s[5],d=s[9],f=s[13],p=s[2],m=s[6],y=s[10],g=s[14],b=s[3],v=s[7],w=s[11],S=s[15],M=i[0],A=i[4],z=i[8],_=i[12],R=i[1],P=i[5],L=i[9],E=i[13],N=i[2],D=i[6],G=i[10],Z=i[14],ot=i[3],U=i[7],K=i[11],H=i[15];return n[0]=r*M+o*R+l*N+h*ot,n[4]=r*A+o*P+l*D+h*U,n[8]=r*z+o*L+l*G+h*K,n[12]=r*_+o*E+l*Z+h*H,n[1]=c*M+u*R+d*N+f*ot,n[5]=c*A+u*P+d*D+f*U,n[9]=c*z+u*L+d*G+f*K,n[13]=c*_+u*E+d*Z+f*H,n[2]=p*M+m*R+y*N+g*ot,n[6]=p*A+m*P+y*D+g*U,n[10]=p*z+m*L+y*G+g*K,n[14]=p*_+m*E+y*Z+g*H,n[3]=b*M+v*R+w*N+S*ot,n[7]=b*A+v*P+w*D+S*U,n[11]=b*z+v*L+w*G+S*K,n[15]=b*_+v*E+w*Z+S*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[4],i=t[8],n=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],y=t[11],g=t[15];return p*(+n*l*u-i*h*u-n*o*d+s*h*d+i*o*f-s*l*f)+m*(+e*l*f-e*h*d+n*r*d-i*r*f+i*h*c-n*l*c)+y*(+e*h*u-e*o*f-n*r*u+s*r*f+n*o*c-s*h*c)+g*(-i*o*c-e*l*u+e*o*d+i*r*u-s*r*d+s*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=s),this}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],y=t[14],g=t[15],b=u*y*h-m*d*h+m*l*f-o*y*f-u*l*g+o*d*g,v=p*d*h-c*y*h-p*l*f+r*y*f+c*l*g-r*d*g,w=c*m*h-p*u*h+p*o*f-r*m*f-c*o*g+r*u*g,S=p*u*l-c*m*l-p*o*d+r*m*d+c*o*y-r*u*y,M=e*b+s*v+i*w+n*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return t[0]=b*A,t[1]=(m*d*n-u*y*n-m*i*f+s*y*f+u*i*g-s*d*g)*A,t[2]=(o*y*n-m*l*n+m*i*h-s*y*h-o*i*g+s*l*g)*A,t[3]=(u*l*n-o*d*n-u*i*h+s*d*h+o*i*f-s*l*f)*A,t[4]=v*A,t[5]=(c*y*n-p*d*n+p*i*f-e*y*f-c*i*g+e*d*g)*A,t[6]=(p*l*n-r*y*n-p*i*h+e*y*h+r*i*g-e*l*g)*A,t[7]=(r*d*n-c*l*n+c*i*h-e*d*h-r*i*f+e*l*f)*A,t[8]=w*A,t[9]=(p*u*n-c*m*n-p*s*f+e*m*f+c*s*g-e*u*g)*A,t[10]=(r*m*n-p*o*n+p*s*h-e*m*h-r*s*g+e*o*g)*A,t[11]=(c*o*n-r*u*n-c*s*h+e*u*h+r*s*f-e*o*f)*A,t[12]=S*A,t[13]=(c*m*i-p*u*i+p*s*d-e*m*d-c*s*y+e*u*y)*A,t[14]=(p*o*i-r*m*i-p*s*l+e*m*l+r*s*y-e*o*y)*A,t[15]=(r*u*i-c*o*i+c*s*l-e*u*l-r*s*d+e*o*d)*A,this}scale(t){const e=this.elements,s=t.x,i=t.y,n=t.z;return e[0]*=s,e[4]*=i,e[8]*=n,e[1]*=s,e[5]*=i,e[9]*=n,e[2]*=s,e[6]*=i,e[10]*=n,e[3]*=s,e[7]*=i,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,i))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const s=Math.cos(e),i=Math.sin(e),n=1-s,r=t.x,o=t.y,l=t.z,h=n*r,c=n*o;return this.set(h*r+s,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+s,c*l-i*r,0,h*l-i*o,c*l+i*r,n*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,i,n,r){return this.set(1,s,n,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,s){const i=this.elements,n=e._x,r=e._y,o=e._z,l=e._w,h=n+n,c=r+r,u=o+o,d=n*h,f=n*c,p=n*u,m=r*c,y=r*u,g=o*u,b=l*h,v=l*c,w=l*u,S=s.x,M=s.y,A=s.z;return i[0]=(1-(m+g))*S,i[1]=(f+w)*S,i[2]=(p-v)*S,i[3]=0,i[4]=(f-w)*M,i[5]=(1-(d+g))*M,i[6]=(y+b)*M,i[7]=0,i[8]=(p+v)*A,i[9]=(y-b)*A,i[10]=(1-(d+m))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,s){const i=this.elements;let n=be.set(i[0],i[1],i[2]).length();const r=be.set(i[4],i[5],i[6]).length(),o=be.set(i[8],i[9],i[10]).length();this.determinant()<0&&(n=-n),t.x=i[12],t.y=i[13],t.z=i[14],Ct.copy(this);const h=1/n,c=1/r,u=1/o;return Ct.elements[0]*=h,Ct.elements[1]*=h,Ct.elements[2]*=h,Ct.elements[4]*=c,Ct.elements[5]*=c,Ct.elements[6]*=c,Ct.elements[8]*=u,Ct.elements[9]*=u,Ct.elements[10]*=u,e.setFromRotationMatrix(Ct),s.x=n,s.y=r,s.z=o,this}makePerspective(t,e,s,i,n,r,o=2e3,l=!1){const h=this.elements,c=2*n/(e-t),u=2*n/(s-i),d=(e+t)/(e-t),f=(s+i)/(s-i);let p,m;if(l)p=n/(r-n),m=r*n/(r-n);else if(o===2e3)p=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(o===2001)p=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,s,i,n,r,o=2e3,l=!1){const h=this.elements,c=2/(e-t),u=2/(s-i),d=-(e+t)/(e-t),f=-(s+i)/(s-i);let p,m;if(l)p=1/(r-n),m=r/(r-n);else if(o===2e3)p=-2/(r-n),m=-(r+n)/(r-n);else if(o===2001)p=-1/(r-n),m=-n/(r-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<16;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}}const be=new x,Ct=new Q,Kn=new x(0,0,0),Yn=new x(1,1,1),$t=new x,ls=new x,ft=new x,qi=new Q,Vi=new Ut;class ie{constructor(t=0,e=0,s=0,i=ie.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,i=this._order){return this._x=t,this._y=e,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){const i=t.elements,n=i[0],r=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-W(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(W(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-W(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return qi.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qi,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vi.setFromEuler(this),this.setFromQuaternion(Vi,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ie.DEFAULT_ORDER="XYZ";class jn{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qn=0;const Ui=new x,we=new Ut,Nt=new Q,cs=new x,We=new x,tr=new x,er=new Ut,Hi=new x(1,0,0),Ji=new x(0,1,0),Gi=new x(0,0,1),Zi={type:"added"},sr={type:"removed"},Me={type:"childadded",child:null},Js={type:"childremoved",child:null};class dt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qn++}),this.uuid=de(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const t=new x,e=new ie,s=new Ut,i=new x(1,1,1);function n(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(n),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Q},normalMatrix:{value:new Ft}}),this.matrix=new Q,this.matrixWorld=new Q,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return we.setFromAxisAngle(t,e),this.quaternion.multiply(we),this}rotateOnWorldAxis(t,e){return we.setFromAxisAngle(t,e),this.quaternion.premultiply(we),this}rotateX(t){return this.rotateOnAxis(Hi,t)}rotateY(t){return this.rotateOnAxis(Ji,t)}rotateZ(t){return this.rotateOnAxis(Gi,t)}translateOnAxis(t,e){return Ui.copy(t).applyQuaternion(this.quaternion),this.position.add(Ui.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hi,t)}translateY(t){return this.translateOnAxis(Ji,t)}translateZ(t){return this.translateOnAxis(Gi,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nt.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?cs.copy(t):cs.set(t,e,s);const i=this.parent;this.updateWorldMatrix(!0,!1),We.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nt.lookAt(We,cs,this.up):Nt.lookAt(cs,We,this.up),this.quaternion.setFromRotationMatrix(Nt),i&&(Nt.extractRotation(i.matrixWorld),we.setFromRotationMatrix(Nt),this.quaternion.premultiply(we.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zi),Me.child=t,this.dispatchEvent(Me),Me.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sr),Js.child=t,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zi),Me.child=t,this.dispatchEvent(Me),Me.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,i=this.children.length;s<i;s++){const r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(We,t,tr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(We,er,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));i.material=o}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(n(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(s.geometries=o),l.length>0&&(s.materials=l),h.length>0&&(s.textures=h),c.length>0&&(s.images=c),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),f.length>0&&(s.animations=f),p.length>0&&(s.nodes=p)}return s.object=i,s;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){const i=t.children[s];this.add(i.clone())}return this}}dt.DEFAULT_UP=new x(0,1,0),dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _t=new x,Dt=new x,Gs=new x,Ot=new x,ze=new x,Se=new x,$i=new x,Zs=new x,$s=new x,Xs=new x,Ks=new xe,Ys=new xe,js=new xe;class kt{constructor(t=new x,e=new x,s=new x){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,i){i.subVectors(s,e),_t.subVectors(t,e),i.cross(_t);const n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,e,s,i,n){_t.subVectors(i,e),Dt.subVectors(s,e),Gs.subVectors(t,e);const r=_t.dot(_t),o=_t.dot(Dt),l=_t.dot(Gs),h=Dt.dot(Dt),c=Dt.dot(Gs),u=r*h-o*o;if(u===0)return n.set(0,0,0),null;const d=1/u,f=(h*l-o*c)*d,p=(r*c-o*l)*d;return n.set(1-f-p,p,f)}static containsPoint(t,e,s,i){return this.getBarycoord(t,e,s,i,Ot)===null?!1:Ot.x>=0&&Ot.y>=0&&Ot.x+Ot.y<=1}static getInterpolation(t,e,s,i,n,r,o,l){return this.getBarycoord(t,e,s,i,Ot)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ot.x),l.addScaledVector(r,Ot.y),l.addScaledVector(o,Ot.z),l)}static getInterpolatedAttribute(t,e,s,i,n,r){return Ks.setScalar(0),Ys.setScalar(0),js.setScalar(0),Ks.fromBufferAttribute(t,e),Ys.fromBufferAttribute(t,s),js.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ks,n.x),r.addScaledVector(Ys,n.y),r.addScaledVector(js,n.z),r}static isFrontFacing(t,e,s,i){return _t.subVectors(s,e),Dt.subVectors(t,e),_t.cross(Dt).dot(i)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,i){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,s,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _t.subVectors(this.c,this.b),Dt.subVectors(this.a,this.b),_t.cross(Dt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kt.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kt.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,i,n){return kt.getInterpolation(t,this.a,this.b,this.c,e,s,i,n)}containsPoint(t){return kt.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kt.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const s=this.a,i=this.b,n=this.c;let r,o;ze.subVectors(i,s),Se.subVectors(n,s),Zs.subVectors(t,s);const l=ze.dot(Zs),h=Se.dot(Zs);if(l<=0&&h<=0)return e.copy(s);$s.subVectors(t,i);const c=ze.dot($s),u=Se.dot($s);if(c>=0&&u<=c)return e.copy(i);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(s).addScaledVector(ze,r);Xs.subVectors(t,n);const f=ze.dot(Xs),p=Se.dot(Xs);if(p>=0&&f<=p)return e.copy(n);const m=f*h-l*p;if(m<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(s).addScaledVector(Se,o);const y=c*p-f*u;if(y<=0&&u-c>=0&&f-p>=0)return $i.subVectors(n,i),o=(u-c)/(u-c+(f-p)),e.copy(i).addScaledVector($i,o);const g=1/(y+m+d);return r=m*g,o=d*g,e.copy(s).addScaledVector(ze,r).addScaledVector(Se,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xt={h:0,s:0,l:0},us={h:0,s:0,l:0};function Qs(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class fs{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,St.colorSpaceToWorking(this,e),this}setRGB(t,e,s,i=St.workingColorSpace){return this.r=t,this.g=e,this.b=s,St.colorSpaceToWorking(this,i),this}setHSL(t,e,s,i=St.workingColorSpace){if(t=qn(t,1),e=W(e,0,1),s=W(s,0,1),e===0)this.r=this.g=this.b=s;else{const n=s<=.5?s*(1+e):s+e-s*e,r=2*s-n;this.r=Qs(r,n,t+1/3),this.g=Qs(r,n,t),this.b=Qs(r,n,t-1/3)}return St.colorSpaceToWorking(this,i),this}setStyle(t,e=zt){function s(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let n;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(n=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\\#([A-Fa-f\\d]+)$/.exec(t)){const n=i[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zt){const s=Xi[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Et(t.r),this.g=Et(t.g),this.b=Et(t.b),this}copyLinearToSRGB(t){return this.r=pe(t.r),this.g=pe(t.g),this.b=pe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zt){return St.workingToColorSpace(ht.copy(this),t),Math.round(W(ht.r*255,0,255))*65536+Math.round(W(ht.g*255,0,255))*256+Math.round(W(ht.b*255,0,255))}getHexString(t=zt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=St.workingColorSpace){St.workingToColorSpace(ht.copy(this),e);const s=ht.r,i=ht.g,n=ht.b,r=Math.max(s,i,n),o=Math.min(s,i,n);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const u=r-o;switch(h=c<=.5?u/(r+o):u/(2-r-o),r){case s:l=(i-n)/u+(i<n?6:0);break;case i:l=(n-s)/u+2;break;case n:l=(s-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=St.workingColorSpace){return St.workingToColorSpace(ht.copy(this),e),t.r=ht.r,t.g=ht.g,t.b=ht.b,t}getStyle(t=zt){St.workingToColorSpace(ht.copy(this),t);const e=ht.r,s=ht.g,i=ht.b;return t!==zt?\`color(\${t} \${e.toFixed(3)} \${s.toFixed(3)} \${i.toFixed(3)})\`:\`rgb(\${Math.round(e*255)},\${Math.round(s*255)},\${Math.round(i*255)})\`}offsetHSL(t,e,s){return this.getHSL(Xt),this.setHSL(Xt.h+t,Xt.s+e,Xt.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Xt),t.getHSL(us);const s=Rs(Xt.h,us.h,e),i=Rs(Xt.s,us.s,e),n=Rs(Xt.l,us.l,e);return this.setHSL(s,i,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,s=this.g,i=this.b,n=t.elements;return this.r=n[0]*e+n[3]*s+n[6]*i,this.g=n[1]*e+n[4]*s+n[7]*i,this.b=n[2]*e+n[5]*s+n[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ht=new fs;fs.NAMES=Xi;let ir=0;class ti extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=de(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fs(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const s=t[e];if(s===void 0){console.warn(\`THREE.Material: parameter '\${e}' has value of undefined.\`);continue}const i=this[e];if(i===void 0){console.warn(\`THREE.Material: '\${e}' is not a property of THREE.\${this.type}.\`);continue}i&&i.isColor?i.set(s):i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(s.blending=this.blending),this.side!==0&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==204&&(s.blendSrc=this.blendSrc),this.blendDst!==205&&(s.blendDst=this.blendDst),this.blendEquation!==100&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(s.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(n){const r=[];for(const o in n){const l=n[o];delete l.metadata,r.push(l)}return r}if(e){const n=i(t.textures),r=i(t.images);n.length>0&&(s.textures=n),r.length>0&&(s.images=r)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let s=null;if(e!==null){const i=e.length;s=new Array(i);for(let n=0;n!==i;++n)s[n]=e[n].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class nr extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fs(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ie,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const j=new x,ds=new F;let rr=0;class tt{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rr++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[t+i]=e.array[s+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)ds.fromBufferAttribute(this,e),ds.applyMatrix3(t),this.setXY(e,ds.x,ds.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)j.fromBufferAttribute(this,e),j.applyMatrix3(t),this.setXYZ(e,j.x,j.y,j.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)j.fromBufferAttribute(this,e),j.applyMatrix4(t),this.setXYZ(e,j.x,j.y,j.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)j.fromBufferAttribute(this,e),j.applyNormalMatrix(t),this.setXYZ(e,j.x,j.y,j.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)j.fromBufferAttribute(this,e),j.transformDirection(t),this.setXYZ(e,j.x,j.y,j.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=Be(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=lt(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Be(e,this.array)),e}setX(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Be(e,this.array)),e}setY(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Be(e,this.array)),e}setZ(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Be(e,this.array)),e}setW(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,i){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array),i=lt(i,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this}setXYZW(t,e,s,i,n){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array),i=lt(i,this.array),n=lt(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class or extends tt{constructor(t,e,s){super(new Uint16Array(t),e,s)}}class ar extends tt{constructor(t,e,s){super(new Uint32Array(t),e,s)}}class J extends tt{constructor(t,e,s){super(new Float32Array(t),e,s)}}let hr=0;const bt=new Q,ei=new dt,Ae=new x,pt=new Ht,qe=new Ht,it=new x;class mt extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=de(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vn(t)?ar:or)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const n=new Ft().getNormalMatrix(t);s.applyNormalMatrix(n),s.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bt.makeRotationFromQuaternion(t),this.applyMatrix4(bt),this}rotateX(t){return bt.makeRotationX(t),this.applyMatrix4(bt),this}rotateY(t){return bt.makeRotationY(t),this.applyMatrix4(bt),this}rotateZ(t){return bt.makeRotationZ(t),this.applyMatrix4(bt),this}translate(t,e,s){return bt.makeTranslation(t,e,s),this.applyMatrix4(bt),this}scale(t,e,s){return bt.makeScale(t,e,s),this.applyMatrix4(bt),this}lookAt(t){return ei.lookAt(t),ei.updateMatrix(),this.applyMatrix4(ei.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ae).negate(),this.translate(Ae.x,Ae.y,Ae.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const s=[];for(let i=0,n=t.length;i<n;i++){const r=t[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new J(s,3))}else{const s=Math.min(t.length,e.count);for(let i=0;i<s;i++){const n=t[i];e.setXYZ(i,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){const n=e[s];pt.setFromBufferAttribute(n),this.morphTargetsRelative?(it.addVectors(this.boundingBox.min,pt.min),this.boundingBox.expandByPoint(it),it.addVectors(this.boundingBox.max,pt.max),this.boundingBox.expandByPoint(it)):(this.boundingBox.expandByPoint(pt.min),this.boundingBox.expandByPoint(pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(t){const s=this.boundingSphere.center;if(pt.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const o=e[n];qe.setFromBufferAttribute(o),this.morphTargetsRelative?(it.addVectors(pt.min,qe.min),pt.expandByPoint(it),it.addVectors(pt.max,qe.max),pt.expandByPoint(it)):(pt.expandByPoint(qe.min),pt.expandByPoint(qe.max))}pt.getCenter(s);let i=0;for(let n=0,r=t.count;n<r;n++)it.fromBufferAttribute(t,n),i=Math.max(i,s.distanceToSquared(it));if(e)for(let n=0,r=e.length;n<r;n++){const o=e[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)it.fromBufferAttribute(o,h),l&&(Ae.fromBufferAttribute(t,h),it.add(Ae)),i=Math.max(i,s.distanceToSquared(it))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.position,i=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*s.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<s.count;z++)o[z]=new x,l[z]=new x;const h=new x,c=new x,u=new x,d=new F,f=new F,p=new F,m=new x,y=new x;function g(z,_,R){h.fromBufferAttribute(s,z),c.fromBufferAttribute(s,_),u.fromBufferAttribute(s,R),d.fromBufferAttribute(n,z),f.fromBufferAttribute(n,_),p.fromBufferAttribute(n,R),c.sub(h),u.sub(h),f.sub(d),p.sub(d);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),y.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(P),o[z].add(m),o[_].add(m),o[R].add(m),l[z].add(y),l[_].add(y),l[R].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let z=0,_=b.length;z<_;++z){const R=b[z],P=R.start,L=R.count;for(let E=P,N=P+L;E<N;E+=3)g(t.getX(E+0),t.getX(E+1),t.getX(E+2))}const v=new x,w=new x,S=new x,M=new x;function A(z){S.fromBufferAttribute(i,z),M.copy(S);const _=o[z];v.copy(_),v.sub(S.multiplyScalar(S.dot(_))).normalize(),w.crossVectors(M,_);const P=w.dot(l[z])<0?-1:1;r.setXYZW(z,v.x,v.y,v.z,P)}for(let z=0,_=b.length;z<_;++z){const R=b[z],P=R.start,L=R.count;for(let E=P,N=P+L;E<N;E+=3)A(t.getX(E+0)),A(t.getX(E+1)),A(t.getX(E+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new tt(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,f=s.count;d<f;d++)s.setXYZ(d,0,0,0);const i=new x,n=new x,r=new x,o=new x,l=new x,h=new x,c=new x,u=new x;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),m=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,p),n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),c.subVectors(r,n),u.subVectors(i,n),c.cross(u),o.fromBufferAttribute(s,p),l.fromBufferAttribute(s,m),h.fromBufferAttribute(s,y),o.add(c),l.add(c),h.add(c),s.setXYZ(p,o.x,o.y,o.z),s.setXYZ(m,l.x,l.y,l.z),s.setXYZ(y,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,n),u.subVectors(i,n),c.cross(u),s.setXYZ(d+0,c.x,c.y,c.z),s.setXYZ(d+1,c.x,c.y,c.z),s.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)it.fromBufferAttribute(t,e),it.normalize(),t.setXYZ(e,it.x,it.y,it.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let f=0,p=0;for(let m=0,y=l.length;m<y;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new tt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new mt,s=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,s);e.setAttribute(o,h)}const n=this.morphAttributes;for(const o in n){const l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,s);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const s=this.attributes;for(const l in s){const h=s[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let n=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const n=t.morphAttributes;for(const h in n){const c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ki=new Q,ne=new Xn,ps=new Oe,Yi=new x,ms=new x,xs=new x,ys=new x,si=new x,gs=new x,ji=new x,vs=new x;class Ce extends dt{constructor(t=new mt,e=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){const s=this.geometry,i=s.attributes.position,n=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(n&&o){gs.set(0,0,0);for(let l=0,h=n.length;l<h;l++){const c=o[l],u=n[l];c!==0&&(si.fromBufferAttribute(u,t),r?gs.addScaledVector(si,c):gs.addScaledVector(si.sub(e),c))}e.add(gs)}return e}raycast(t,e){const s=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ps.copy(s.boundingSphere),ps.applyMatrix4(n),ne.copy(t.ray).recast(t.near),!(ps.containsPoint(ne.origin)===!1&&(ne.intersectSphere(ps,Yi)===null||ne.origin.distanceToSquared(Yi)>(t.far-t.near)**2))&&(Ki.copy(n).invert(),ne.copy(t.ray).applyMatrix4(Ki),!(s.boundingBox!==null&&ne.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,ne)))}_computeIntersections(t,e,s){let i;const n=this.geometry,r=this.material,o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv1,u=n.attributes.normal,d=n.groups,f=n.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],g=r[y.materialIndex],b=Math.max(y.start,f.start),v=Math.min(o.count,Math.min(y.start+y.count,f.start+f.count));for(let w=b,S=v;w<S;w+=3){const M=o.getX(w),A=o.getX(w+1),z=o.getX(w+2);i=bs(this,g,t,s,h,c,u,M,A,z),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let y=p,g=m;y<g;y+=3){const b=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);i=bs(this,r,t,s,h,c,u,b,v,w),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],g=r[y.materialIndex],b=Math.max(y.start,f.start),v=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let w=b,S=v;w<S;w+=3){const M=w,A=w+1,z=w+2;i=bs(this,g,t,s,h,c,u,M,A,z),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let y=p,g=m;y<g;y+=3){const b=y,v=y+1,w=y+2;i=bs(this,r,t,s,h,c,u,b,v,w),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}}function lr(a,t,e,s,i,n,r,o){let l;if(t.side===1?l=s.intersectTriangle(r,n,i,!0,o):l=s.intersectTriangle(i,n,r,t.side===0,o),l===null)return null;vs.copy(o),vs.applyMatrix4(a.matrixWorld);const h=e.ray.origin.distanceTo(vs);return h<e.near||h>e.far?null:{distance:h,point:vs.clone(),object:a}}function bs(a,t,e,s,i,n,r,o,l,h){a.getVertexPosition(o,ms),a.getVertexPosition(l,xs),a.getVertexPosition(h,ys);const c=lr(a,t,e,s,ms,xs,ys,ji);if(c){const u=new x;kt.getBarycoord(ji,ms,xs,ys,u),i&&(c.uv=kt.getInterpolatedAttribute(i,o,l,h,u,new F)),n&&(c.uv1=kt.getInterpolatedAttribute(n,o,l,h,u,new F)),r&&(c.normal=kt.getInterpolatedAttribute(r,o,l,h,u,new x),c.normal.dot(s.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new x,materialIndex:0};kt.getNormal(ms,xs,ys,d.normal),c.face=d,c.barycoord=u}return c}class re extends mt{constructor(t=1,e=1,s=1,i=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:i,heightSegments:n,depthSegments:r};const o=this;i=Math.floor(i),n=Math.floor(n),r=Math.floor(r);const l=[],h=[],c=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,s,e,t,r,n,0),p("z","y","x",1,-1,s,e,-t,r,n,1),p("x","z","y",1,1,t,s,e,i,r,2),p("x","z","y",1,-1,t,s,-e,i,r,3),p("x","y","z",1,-1,t,e,s,i,n,4),p("x","y","z",-1,-1,t,e,-s,i,n,5),this.setIndex(l),this.setAttribute("position",new J(h,3)),this.setAttribute("normal",new J(c,3)),this.setAttribute("uv",new J(u,2));function p(m,y,g,b,v,w,S,M,A,z,_){const R=w/A,P=S/z,L=w/2,E=S/2,N=M/2,D=A+1,G=z+1;let Z=0,ot=0;const U=new x;for(let K=0;K<G;K++){const H=K*P-E;for(let ct=0;ct<D;ct++){const et=ct*R-L;U[m]=et*b,U[y]=H*v,U[g]=N,h.push(U.x,U.y,U.z),U[m]=0,U[y]=0,U[g]=M>0?1:-1,c.push(U.x,U.y,U.z),u.push(ct/A),u.push(1-K/z),Z+=1}}for(let K=0;K<z;K++)for(let H=0;H<A;H++){const ct=d+H+D*K,et=d+H+D*(K+1),Lt=d+(H+1)+D*(K+1),qt=d+(H+1)+D*K;l.push(ct,et,qt),l.push(et,Lt,qt),ot+=6}o.addGroup(f,ot,_),f+=ot,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Kt extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class cr extends It{constructor(t=null,e=1,s=1,i,n,r,o,l,h=1003,c=1003,u,d){super(null,r,o,l,h,c,i,n,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii extends tt{constructor(t,e,s,i=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _e=new Q,Qi=new Q,ws=[],tn=new Ht,ur=new Q,Ve=new Ce,Ue=new Oe;class en extends Ce{constructor(t,e,s){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<s;i++)this.setMatrixAt(i,ur)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ht),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,_e),tn.copy(t.boundingBox).applyMatrix4(_e),this.boundingBox.union(tn)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,_e),Ue.copy(t.boundingSphere).applyMatrix4(_e),this.boundingSphere.union(Ue)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const s=e.morphTargetInfluences,i=this.morphTexture.source.data.data,n=s.length+1,r=t*n+1;for(let o=0;o<s.length;o++)s[o]=i[r+o]}raycast(t,e){const s=this.matrixWorld,i=this.count;if(Ve.geometry=this.geometry,Ve.material=this.material,Ve.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ue.copy(this.boundingSphere),Ue.applyMatrix4(s),t.ray.intersectsSphere(Ue)!==!1))for(let n=0;n<i;n++){this.getMatrixAt(n,_e),Qi.multiplyMatrices(s,_e),Ve.matrixWorld=Qi,Ve.raycast(t,ws);for(let r=0,o=ws.length;r<o;r++){const l=ws[r];l.instanceId=n,l.object=this,e.push(l)}ws.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const s=e.morphTargetInfluences,i=s.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(i*this.count),i,this.count,1028,1015));const n=this.morphTexture.source.data.data;let r=0;for(let h=0;h<s.length;h++)r+=s[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;n[l]=o,n.set(s,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}class fr extends It{constructor(t,e,s,i,n,r,o,l,h){super(t,e,s,i,n,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ms extends mt{constructor(t=1,e=1,s=1,i=32,n=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),n=Math.floor(n);const c=[],u=[],d=[],f=[];let p=0;const m=[],y=s/2;let g=0;b(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new J(u,3)),this.setAttribute("normal",new J(d,3)),this.setAttribute("uv",new J(f,2));function b(){const w=new x,S=new x;let M=0;const A=(e-t)/s;for(let z=0;z<=n;z++){const _=[],R=z/n,P=R*(e-t)+t;for(let L=0;L<=i;L++){const E=L/i,N=E*l+o,D=Math.sin(N),G=Math.cos(N);S.x=P*D,S.y=-R*s+y,S.z=P*G,u.push(S.x,S.y,S.z),w.set(D,A,G).normalize(),d.push(w.x,w.y,w.z),f.push(E,1-R),_.push(p++)}m.push(_)}for(let z=0;z<i;z++)for(let _=0;_<n;_++){const R=m[_][z],P=m[_+1][z],L=m[_+1][z+1],E=m[_][z+1];(t>0||_!==0)&&(c.push(R,P,E),M+=3),(e>0||_!==n-1)&&(c.push(P,L,E),M+=3)}h.addGroup(g,M,0),g+=M}function v(w){const S=p,M=new F,A=new x;let z=0;const _=w===!0?t:e,R=w===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,y*R,0),d.push(0,R,0),f.push(.5,.5),p++;const P=p;for(let L=0;L<=i;L++){const N=L/i*l+o,D=Math.cos(N),G=Math.sin(N);A.x=_*G,A.y=y*R,A.z=_*D,u.push(A.x,A.y,A.z),d.push(0,R,0),M.x=D*.5+.5,M.y=G*.5*R+.5,f.push(M.x,M.y),p++}for(let L=0;L<i;L++){const E=S+L,N=P+L;w===!0?c.push(N,N+1,E):c.push(N+1,N,E),z+=3}h.addGroup(g,z,w===!0?1:2),g+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tt{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let s,i=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),n+=s.distanceTo(i),e.push(n),i=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const s=this.getLengths();let i=0;const n=s.length;let r;e?r=e:r=t*s[n-1];let o=0,l=n-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=s[i]-r,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,s[i]===r)return i/(n-1);const c=s[i],d=s[i+1]-c,f=(r-c)/d;return(i+f)/(n-1)}getTangent(t,e){let i=t-1e-4,n=t+1e-4;i<0&&(i=0),n>1&&(n=1);const r=this.getPoint(i),o=this.getPoint(n),l=e||(r.isVector2?new F:new x);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){const s=new x,i=[],n=[],r=[],o=new x,l=new Q;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new x)}n[0]=new x,r[0]=new x;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,s.set(1,0,0)),u<=h&&(h=u,s.set(0,1,0)),d<=h&&s.set(0,0,1),o.crossVectors(i[0],s).normalize(),n[0].crossVectors(i[0],o),r[0].crossVectors(i[0],n[0]);for(let f=1;f<=t;f++){if(n[f]=n[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(W(i[f-1].dot(i[f]),-1,1));n[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(i[f],n[f])}if(e===!0){let f=Math.acos(W(n[0].dot(n[t]),-1,1));f/=t,i[0].dot(o.crossVectors(n[0],n[t]))>0&&(f=-f);for(let p=1;p<=t;p++)n[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],n[p])}return{tangents:i,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ni extends Tt{constructor(t=0,e=0,s=1,i=1,n=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=i,this.aStartAngle=n,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new F){const s=e,i=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const r=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=i;for(;n>i;)n-=i;n<Number.EPSILON&&(r?n=0:n=i),this.aClockwise===!0&&!r&&(n===i?n=-i:n=n-i);const o=this.aStartAngle+t*n;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return s.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dr extends ni{constructor(t,e,s,i,n,r){super(t,e,s,s,i,n,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ri(){let a=0,t=0,e=0,s=0;function i(n,r,o,l){a=n,t=o,e=-3*n+3*r-2*o-l,s=2*n-2*r+o+l}return{initCatmullRom:function(n,r,o,l,h){i(r,o,h*(o-n),h*(l-r))},initNonuniformCatmullRom:function(n,r,o,l,h,c,u){let d=(r-n)/h-(o-n)/(h+c)+(o-r)/c,f=(o-r)/c-(l-r)/(c+u)+(l-o)/u;d*=c,f*=c,i(r,o,d,f)},calc:function(n){const r=n*n,o=r*n;return a+t*n+e*r+s*o}}}const zs=new x,oi=new ri,ai=new ri,hi=new ri;class ke extends Tt{constructor(t=[],e=!1,s="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=i}getPoint(t,e=new x){const s=e,i=this.points,n=i.length,r=(n-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%n]:(zs.subVectors(i[0],i[1]).add(i[0]),h=zs);const u=i[o%n],d=i[(o+1)%n];if(this.closed||o+2<n?c=i[(o+2)%n]:(zs.subVectors(i[n-1],i[n-2]).add(i[n-1]),c=zs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(c),f);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),oi.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,m,y),ai.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,m,y),hi.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,m,y)}else this.curveType==="catmullrom"&&(oi.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),ai.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),hi.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return s.set(oi.calc(l),ai.calc(l),hi.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new x().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sn(a,t,e,s,i){const n=(s-t)*.5,r=(i-e)*.5,o=a*a,l=a*o;return(2*e-2*s+n+r)*l+(-3*e+3*s-2*n-r)*o+n*a+e}function pr(a,t){const e=1-a;return e*e*t}function mr(a,t){return 2*(1-a)*a*t}function xr(a,t){return a*a*t}function He(a,t,e,s){return pr(a,t)+mr(a,e)+xr(a,s)}function yr(a,t){const e=1-a;return e*e*e*t}function gr(a,t){const e=1-a;return 3*e*e*a*t}function vr(a,t){return 3*(1-a)*a*a*t}function br(a,t){return a*a*a*t}function Je(a,t,e,s,i){return yr(a,t)+gr(a,e)+vr(a,s)+br(a,i)}class nn extends Tt{constructor(t=new F,e=new F,s=new F,i=new F){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new F){const s=e,i=this.v0,n=this.v1,r=this.v2,o=this.v3;return s.set(Je(t,i.x,n.x,r.x,o.x),Je(t,i.y,n.y,r.y,o.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wr extends Tt{constructor(t=new x,e=new x,s=new x,i=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new x){const s=e,i=this.v0,n=this.v1,r=this.v2,o=this.v3;return s.set(Je(t,i.x,n.x,r.x,o.x),Je(t,i.y,n.y,r.y,o.y),Je(t,i.z,n.z,r.z,o.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rn extends Tt{constructor(t=new F,e=new F){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new F){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mr extends Tt{constructor(t=new x,e=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new x){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new x){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class on extends Tt{constructor(t=new F,e=new F,s=new F){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new F){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(He(t,i.x,n.x,r.x),He(t,i.y,n.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class an extends Tt{constructor(t=new x,e=new x,s=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new x){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(He(t,i.x,n.x,r.x),He(t,i.y,n.y,r.y),He(t,i.z,n.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hn extends Tt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new F){const s=e,i=this.points,n=(i.length-1)*t,r=Math.floor(n),o=n-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return s.set(sn(o,l.x,h.x,c.x,u.x),sn(o,l.y,h.y,c.y,u.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new F().fromArray(i))}return this}}var Ss=Object.freeze({__proto__:null,ArcCurve:dr,CatmullRomCurve3:ke,CubicBezierCurve:nn,CubicBezierCurve3:wr,EllipseCurve:ni,LineCurve:rn,LineCurve3:Mr,QuadraticBezierCurve:on,QuadraticBezierCurve3:an,SplineCurve:hn});class zr extends Tt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ss[s](e,t))}return this}getPoint(t,e){const s=t*this.getLength(),i=this.getCurveLengths();let n=0;for(;n<i.length;){if(i[n]>=s){const r=i[n]-s,o=this.curves[n],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,e)}n++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let s=0,i=this.curves.length;s<i;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let s;for(let i=0,n=this.curves;i<n.length;i++){const r=n[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];s&&s.equals(c)||(e.push(c),s=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(new Ss[i.type]().fromJSON(i))}return this}}class ln extends zr{constructor(t){super(),this.type="Path",this.currentPoint=new F,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const s=new rn(this.currentPoint.clone(),new F(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,i){const n=new on(this.currentPoint.clone(),new F(t,e),new F(s,i));return this.curves.push(n),this.currentPoint.set(s,i),this}bezierCurveTo(t,e,s,i,n,r){const o=new nn(this.currentPoint.clone(),new F(t,e),new F(s,i),new F(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),s=new hn(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,i,n,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,s,i,n,r),this}absarc(t,e,s,i,n,r){return this.absellipse(t,e,s,s,i,n,r),this}ellipse(t,e,s,i,n,r,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,s,i,n,r,o,l),this}absellipse(t,e,s,i,n,r,o,l){const h=new ni(t,e,s,i,n,r,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class As extends ln{constructor(t){super(t),this.uuid=de(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let s=0,i=this.holes.length;s<i;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(new ln().fromJSON(i))}return this}}function Sr(a,t,e=2){const s=t&&t.length,i=s?t[0]*e:a.length;let n=cn(a,0,i,e,!0);const r=[];if(!n||n.next===n.prev)return r;let o,l,h;if(s&&(n=Tr(a,t,n,e)),a.length>80*e){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=a[d],p=a[d+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return Ge(n,r,e,o,l,h,0),r}function cn(a,t,e,s,i){let n;if(i===Wr(a,t,e,s)>0)for(let r=t;r<e;r+=s)n=pn(r/s|0,a[r],a[r+1],n);else for(let r=e-s;r>=t;r-=s)n=pn(r/s|0,a[r],a[r+1],n);return n&&Te(n,n.next)&&(Xe(n),n=n.next),n}function oe(a,t){if(!a)return a;t||(t=a);let e=a,s;do if(s=!1,!e.steiner&&(Te(e,e.next)||X(e.prev,e,e.next)===0)){if(Xe(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function Ge(a,t,e,s,i,n,r){if(!a)return;!r&&n&&Ir(a,s,i,n);let o=a;for(;a.prev!==a.next;){const l=a.prev,h=a.next;if(n?Cr(a,s,i,n):Ar(a)){t.push(l.i,a.i,h.i),Xe(a),a=h.next,o=h.next;continue}if(a=h,a===o){r?r===1?(a=_r(oe(a),t),Ge(a,t,e,s,i,n,2)):r===2&&kr(a,t,e,s,i,n):Ge(oe(a),t,e,s,i,n,1);break}}}function Ar(a){const t=a.prev,e=a,s=a.next;if(X(t,e,s)>=0)return!1;const i=t.x,n=e.x,r=s.x,o=t.y,l=e.y,h=s.y,c=Math.min(i,n,r),u=Math.min(o,l,h),d=Math.max(i,n,r),f=Math.max(o,l,h);let p=s.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&Ze(i,o,n,l,r,h,p.x,p.y)&&X(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cr(a,t,e,s){const i=a.prev,n=a,r=a.next;if(X(i,n,r)>=0)return!1;const o=i.x,l=n.x,h=r.x,c=i.y,u=n.y,d=r.y,f=Math.min(o,l,h),p=Math.min(c,u,d),m=Math.max(o,l,h),y=Math.max(c,u,d),g=li(f,p,t,e,s),b=li(m,y,t,e,s);let v=a.prevZ,w=a.nextZ;for(;v&&v.z>=g&&w&&w.z<=b;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==i&&v!==r&&Ze(o,c,l,u,h,d,v.x,v.y)&&X(v.prev,v,v.next)>=0||(v=v.prevZ,w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==i&&w!==r&&Ze(o,c,l,u,h,d,w.x,w.y)&&X(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==i&&v!==r&&Ze(o,c,l,u,h,d,v.x,v.y)&&X(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;w&&w.z<=b;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==i&&w!==r&&Ze(o,c,l,u,h,d,w.x,w.y)&&X(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function _r(a,t){let e=a;do{const s=e.prev,i=e.next.next;!Te(s,i)&&fn(s,e,e.next,i)&&$e(s,i)&&$e(i,s)&&(t.push(s.i,e.i,i.i),Xe(e),Xe(e.next),e=a=i),e=e.next}while(e!==a);return oe(e)}function kr(a,t,e,s,i,n){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Nr(r,o)){let l=dn(r,o);r=oe(r,r.next),l=oe(l,l.next),Ge(r,t,e,s,i,n,0),Ge(l,t,e,s,i,n,0);return}o=o.next}r=r.next}while(r!==a)}function Tr(a,t,e,s){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n]*s,l=n<r-1?t[n+1]*s:a.length,h=cn(a,o,l,s,!1);h===h.next&&(h.steiner=!0),i.push(Br(h))}i.sort(Pr);for(let n=0;n<i.length;n++)e=Lr(i[n],e);return e}function Pr(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){const s=(a.next.y-a.y)/(a.next.x-a.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=s-i}return e}function Lr(a,t){const e=Fr(a,t);if(!e)return t;const s=dn(e,a);return oe(s,s.next),oe(e,e.next)}function Fr(a,t){let e=t;const s=a.x,i=a.y;let n=-1/0,r;if(Te(a,e))return e;do{if(Te(a,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,r=e.x<e.next.x?e:e.next,u===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,h=r.y;let c=1/0;e=r;do{if(s>=e.x&&e.x>=l&&s!==e.x&&un(i<h?s:n,i,l,h,i<h?n:s,i,e.x,e.y)){const u=Math.abs(i-e.y)/(s-e.x);$e(e,a)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&Er(r,e)))&&(r=e,c=u)}e=e.next}while(e!==o);return r}function Er(a,t){return X(a.prev,a,t.prev)<0&&X(t.next,a,a.next)<0}function Ir(a,t,e,s){let i=a;do i.z===0&&(i.z=li(i.x,i.y,t,e,s)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,Rr(i)}function Rr(a){let t,e=1;do{let s=a,i;a=null;let n=null;for(t=0;s;){t++;let r=s,o=0;for(let h=0;h<e&&(o++,r=r.nextZ,!!r);h++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||s.z<=r.z)?(i=s,s=s.nextZ,o--):(i=r,r=r.nextZ,l--),n?n.nextZ=i:a=i,i.prevZ=n,n=i;s=r}n.nextZ=null,e*=2}while(t>1);return a}function li(a,t,e,s,i){return a=(a-e)*i|0,t=(t-s)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Br(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function un(a,t,e,s,i,n,r,o){return(i-r)*(t-o)>=(a-r)*(n-o)&&(a-r)*(s-o)>=(e-r)*(t-o)&&(e-r)*(n-o)>=(i-r)*(s-o)}function Ze(a,t,e,s,i,n,r,o){return!(a===r&&t===o)&&un(a,t,e,s,i,n,r,o)}function Nr(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!Dr(a,t)&&($e(a,t)&&$e(t,a)&&Or(a,t)&&(X(a.prev,a,t.prev)||X(a,t.prev,t))||Te(a,t)&&X(a.prev,a,a.next)>0&&X(t.prev,t,t.next)>0)}function X(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function Te(a,t){return a.x===t.x&&a.y===t.y}function fn(a,t,e,s){const i=_s(X(a,t,e)),n=_s(X(a,t,s)),r=_s(X(e,s,a)),o=_s(X(e,s,t));return!!(i!==n&&r!==o||i===0&&Cs(a,e,t)||n===0&&Cs(a,s,t)||r===0&&Cs(e,a,s)||o===0&&Cs(e,t,s))}function Cs(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function _s(a){return a>0?1:a<0?-1:0}function Dr(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&fn(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function $e(a,t){return X(a.prev,a,a.next)<0?X(a,t,a.next)>=0&&X(a,a.prev,t)>=0:X(a,t,a.prev)<0||X(a,a.next,t)<0}function Or(a,t){let e=a,s=!1;const i=(a.x+t.x)/2,n=(a.y+t.y)/2;do e.y>n!=e.next.y>n&&e.next.y!==e.y&&i<(e.next.x-e.x)*(n-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==a);return s}function dn(a,t){const e=ci(a.i,a.x,a.y),s=ci(t.i,t.x,t.y),i=a.next,n=t.prev;return a.next=t,t.prev=a,e.next=i,i.prev=e,s.next=e,e.prev=s,n.next=s,s.prev=n,s}function pn(a,t,e,s){const i=ci(a,t,e);return s?(i.next=s.next,i.prev=s,s.next.prev=i,s.next=i):(i.prev=i,i.next=i),i}function Xe(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function ci(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wr(a,t,e,s){let i=0;for(let n=t,r=e-s;n<e;n+=s)i+=(a[r]-a[n])*(a[n+1]+a[r+1]),r=n;return i}class qr{static triangulate(t,e,s=2){return Sr(t,e,s)}}class Pe{static area(t){const e=t.length;let s=0;for(let i=e-1,n=0;n<e;i=n++)s+=t[i].x*t[n].y-t[n].x*t[i].y;return s*.5}static isClockWise(t){return Pe.area(t)<0}static triangulateShape(t,e){const s=[],i=[],n=[];mn(t),xn(s,t);let r=t.length;e.forEach(mn);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,xn(s,e[l]);const o=qr.triangulate(s,i);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}}function mn(a){const t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function xn(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}class ui extends mt{constructor(t=new As([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const s=this,i=[],n=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];r(h)}this.setAttribute("position",new J(i,3)),this.setAttribute("uv",new J(n,2)),this.computeVertexNormals();function r(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Vr;let v,w=!1,S,M,A,z;g&&(v=g.getSpacedPoints(c),w=!0,d=!1,S=g.computeFrenetFrames(c,!1),M=new x,A=new x,z=new x),d||(y=0,f=0,p=0,m=0);const _=o.extractPoints(h);let R=_.shape;const P=_.holes;if(!Pe.isClockWise(R)){R=R.reverse();for(let C=0,k=P.length;C<k;C++){const T=P[C];Pe.isClockWise(T)&&(P[C]=T.reverse())}}function E(C){const T=10000000000000001e-36;let B=C[0];for(let I=1;I<=C.length;I++){const q=I%C.length,O=C[q],$=O.x-B.x,Y=O.y-B.y,st=$*$+Y*Y,gt=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(B.x),Math.abs(B.y)),ue=T*gt*gt;if(st<=ue){C.splice(q,1),I--;continue}B=O}}E(R),P.forEach(E);const N=P.length,D=R;for(let C=0;C<N;C++){const k=P[C];R=R.concat(k)}function G(C,k,T){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(k,T)}const Z=R.length;function ot(C,k,T){let B,I,q;const O=C.x-k.x,$=C.y-k.y,Y=T.x-C.x,st=T.y-C.y,gt=O*O+$*$,ue=O*st-$*Y;if(Math.abs(ue)>Number.EPSILON){const vt=Math.sqrt(gt),Bn=Math.sqrt(Y*Y+st*st),Nn=k.x-$/vt,Dn=k.y+O/vt,jo=T.x-st/Bn,Qo=T.y+Y/Bn,On=((jo-Nn)*st-(Qo-Dn)*Y)/(O*st-$*Y);B=Nn+O*On-C.x,I=Dn+$*On-C.y;const Wn=B*B+I*I;if(Wn<=2)return new F(B,I);q=Math.sqrt(Wn/2)}else{let vt=!1;O>Number.EPSILON?Y>Number.EPSILON&&(vt=!0):O<-Number.EPSILON?Y<-Number.EPSILON&&(vt=!0):Math.sign($)===Math.sign(st)&&(vt=!0),vt?(B=-$,I=O,q=Math.sqrt(gt)):(B=O,I=$,q=Math.sqrt(gt/2))}return new F(B/q,I/q)}const U=[];for(let C=0,k=D.length,T=k-1,B=C+1;C<k;C++,T++,B++)T===k&&(T=0),B===k&&(B=0),U[C]=ot(D[C],D[T],D[B]);const K=[];let H,ct=U.concat();for(let C=0,k=N;C<k;C++){const T=P[C];H=[];for(let B=0,I=T.length,q=I-1,O=B+1;B<I;B++,q++,O++)q===I&&(q=0),O===I&&(O=0),H[B]=ot(T[B],T[q],T[O]);K.push(H),ct=ct.concat(H)}let et;if(y===0)et=Pe.triangulateShape(D,P);else{const C=[],k=[];for(let T=0;T<y;T++){const B=T/y,I=f*Math.cos(B*Math.PI/2),q=p*Math.sin(B*Math.PI/2)+m;for(let O=0,$=D.length;O<$;O++){const Y=G(D[O],U[O],q);ut(Y.x,Y.y,-I),B===0&&C.push(Y)}for(let O=0,$=N;O<$;O++){const Y=P[O];H=K[O];const st=[];for(let gt=0,ue=Y.length;gt<ue;gt++){const vt=G(Y[gt],H[gt],q);ut(vt.x,vt.y,-I),B===0&&st.push(vt)}B===0&&k.push(st)}}et=Pe.triangulateShape(C,k)}const Lt=et.length,qt=p+m;for(let C=0;C<Z;C++){const k=d?G(R[C],ct[C],qt):R[C];w?(A.copy(S.normals[0]).multiplyScalar(k.x),M.copy(S.binormals[0]).multiplyScalar(k.y),z.copy(v[0]).add(A).add(M),ut(z.x,z.y,z.z)):ut(k.x,k.y,0)}for(let C=1;C<=c;C++)for(let k=0;k<Z;k++){const T=d?G(R[k],ct[k],qt):R[k];w?(A.copy(S.normals[C]).multiplyScalar(T.x),M.copy(S.binormals[C]).multiplyScalar(T.y),z.copy(v[C]).add(A).add(M),ut(z.x,z.y,z.z)):ut(T.x,T.y,u/c*C)}for(let C=y-1;C>=0;C--){const k=C/y,T=f*Math.cos(k*Math.PI/2),B=p*Math.sin(k*Math.PI/2)+m;for(let I=0,q=D.length;I<q;I++){const O=G(D[I],U[I],B);ut(O.x,O.y,u+T)}for(let I=0,q=P.length;I<q;I++){const O=P[I];H=K[I];for(let $=0,Y=O.length;$<Y;$++){const st=G(O[$],H[$],B);w?ut(st.x,st.y+v[c-1].y,v[c-1].x+T):ut(st.x,st.y,u+T)}}}Es(),ce();function Es(){const C=i.length/3;if(d){let k=0,T=Z*k;for(let B=0;B<Lt;B++){const I=et[B];te(I[2]+T,I[1]+T,I[0]+T)}k=c+y*2,T=Z*k;for(let B=0;B<Lt;B++){const I=et[B];te(I[0]+T,I[1]+T,I[2]+T)}}else{for(let k=0;k<Lt;k++){const T=et[k];te(T[2],T[1],T[0])}for(let k=0;k<Lt;k++){const T=et[k];te(T[0]+Z*c,T[1]+Z*c,T[2]+Z*c)}}s.addGroup(C,i.length/3-C,0)}function ce(){const C=i.length/3;let k=0;Ee(D,k),k+=D.length;for(let T=0,B=P.length;T<B;T++){const I=P[T];Ee(I,k),k+=I.length}s.addGroup(C,i.length/3-C,1)}function Ee(C,k){let T=C.length;for(;--T>=0;){const B=T;let I=T-1;I<0&&(I=C.length-1);for(let q=0,O=c+y*2;q<O;q++){const $=Z*q,Y=Z*(q+1),st=k+B+$,gt=k+I+$,ue=k+I+Y,vt=k+B+Y;Ie(st,gt,ue,vt)}}}function ut(C,k,T){l.push(C),l.push(k),l.push(T)}function te(C,k,T){xt(C),xt(k),xt(T);const B=i.length/3,I=b.generateTopUV(s,i,B-3,B-2,B-1);yt(I[0]),yt(I[1]),yt(I[2])}function Ie(C,k,T,B){xt(C),xt(k),xt(B),xt(k),xt(T),xt(B);const I=i.length/3,q=b.generateSideWallUV(s,i,I-6,I-3,I-2,I-1);yt(q[0]),yt(q[1]),yt(q[3]),yt(q[1]),yt(q[2]),yt(q[3])}function xt(C){i.push(l[C*3+0]),i.push(l[C*3+1]),i.push(l[C*3+2])}function yt(C){n.push(C.x),n.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return Ur(e,s,t)}static fromJSON(t,e){const s=[];for(let n=0,r=t.shapes.length;n<r;n++){const o=e[t.shapes[n]];s.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ss[i.type]().fromJSON(i)),new ui(s,t.options)}}const Vr={generateTopUV:function(a,t,e,s,i){const n=t[e*3],r=t[e*3+1],o=t[s*3],l=t[s*3+1],h=t[i*3],c=t[i*3+1];return[new F(n,r),new F(o,l),new F(h,c)]},generateSideWallUV:function(a,t,e,s,i,n){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[s*3],c=t[s*3+1],u=t[s*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[n*3],y=t[n*3+1],g=t[n*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new F(r,1-l),new F(h,1-u),new F(d,1-p),new F(m,1-g)]:[new F(o,1-l),new F(c,1-u),new F(f,1-p),new F(y,1-g)]}};function Ur(a,t,e){if(e.shapes=[],Array.isArray(a))for(let s=0,i=a.length;s<i;s++){const n=a[s];e.shapes.push(n.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fi extends mt{constructor(t=[new F(0,-.5),new F(.5,0),new F(0,.5)],e=12,s=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:i},e=Math.floor(e),i=W(i,0,Math.PI*2);const n=[],r=[],o=[],l=[],h=[],c=1/e,u=new x,d=new F,f=new x,p=new x,m=new x;let y=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:y=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-y,f.z=g*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:y=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-y,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let b=0;b<=e;b++){const v=s+b*c*i,w=Math.sin(v),S=Math.cos(v);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*w,u.y=t[M].y,u.z=t[M].x*S,r.push(u.x,u.y,u.z),d.x=b/e,d.y=M/(t.length-1),o.push(d.x,d.y);const A=l[3*M+0]*w,z=l[3*M+1],_=l[3*M+0]*S;h.push(A,z,_)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){const w=v+b*t.length,S=w,M=w+t.length,A=w+t.length+1,z=w+1;n.push(S,M,z),n.push(A,z,M)}this.setIndex(n),this.setAttribute("position",new J(r,3)),this.setAttribute("uv",new J(o,2)),this.setAttribute("normal",new J(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.points,t.segments,t.phiStart,t.phiLength)}}class di extends mt{constructor(t=1,e=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:i};const n=t/2,r=e/2,o=Math.floor(s),l=Math.floor(i),h=o+1,c=l+1,u=t/o,d=e/l,f=[],p=[],m=[],y=[];for(let g=0;g<c;g++){const b=g*d-r;for(let v=0;v<h;v++){const w=v*u-n;p.push(w,-b,0),m.push(0,0,1),y.push(v/o),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){const v=b+h*g,w=b+h*(g+1),S=b+1+h*(g+1),M=b+1+h*g;f.push(v,w,M),f.push(w,S,M)}this.setIndex(f),this.setAttribute("position",new J(p,3)),this.setAttribute("normal",new J(m,3)),this.setAttribute("uv",new J(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.width,t.height,t.widthSegments,t.heightSegments)}}class pi extends mt{constructor(t=1,e=32,s=16,i=0,n=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:i,phiLength:n,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));const l=Math.min(r+o,Math.PI);let h=0;const c=[],u=new x,d=new x,f=[],p=[],m=[],y=[];for(let g=0;g<=s;g++){const b=[],v=g/s;let w=0;g===0&&r===0?w=.5/e:g===s&&l===Math.PI&&(w=-.5/e);for(let S=0;S<=e;S++){const M=S/e;u.x=-t*Math.cos(i+M*n)*Math.sin(r+v*o),u.y=t*Math.cos(r+v*o),u.z=t*Math.sin(i+M*n)*Math.sin(r+v*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),y.push(M+w,1-v),b.push(h++)}c.push(b)}for(let g=0;g<s;g++)for(let b=0;b<e;b++){const v=c[g][b+1],w=c[g][b],S=c[g+1][b],M=c[g+1][b+1];(g!==0||r>0)&&f.push(v,w,M),(g!==s-1||l<Math.PI)&&f.push(w,S,M)}this.setIndex(f),this.setAttribute("position",new J(p,3)),this.setAttribute("normal",new J(m,3)),this.setAttribute("uv",new J(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends mt{constructor(t=1,e=.4,s=12,i=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:i,arc:n},s=Math.floor(s),i=Math.floor(i);const r=[],o=[],l=[],h=[],c=new x,u=new x,d=new x;for(let f=0;f<=s;f++)for(let p=0;p<=i;p++){const m=p/i*n,y=f/s*Math.PI*2;u.x=(t+e*Math.cos(y))*Math.cos(m),u.y=(t+e*Math.cos(y))*Math.sin(m),u.z=e*Math.sin(y),o.push(u.x,u.y,u.z),c.x=t*Math.cos(m),c.y=t*Math.sin(m),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(p/i),h.push(f/s)}for(let f=1;f<=s;f++)for(let p=1;p<=i;p++){const m=(i+1)*f+p-1,y=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,b=(i+1)*f+p;r.push(m,y,b),r.push(y,g,b)}this.setIndex(r),this.setAttribute("position",new J(o,3)),this.setAttribute("normal",new J(l,3)),this.setAttribute("uv",new J(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xi extends mt{constructor(t=new an(new x(-1,-1,0),new x(-1,1,0),new x(1,1,0)),e=64,s=1,i=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:i,closed:n};const r=t.computeFrenetFrames(e,n);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new x,l=new x,h=new F;let c=new x;const u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new J(u,3)),this.setAttribute("normal",new J(d,3)),this.setAttribute("uv",new J(f,2));function m(){for(let v=0;v<e;v++)y(v);y(n===!1?e:0),b(),g()}function y(v){c=t.getPointAt(v/e,c);const w=r.normals[v],S=r.binormals[v];for(let M=0;M<=i;M++){const A=M/i*Math.PI*2,z=Math.sin(A),_=-Math.cos(A);l.x=_*w.x+z*S.x,l.y=_*w.y+z*S.y,l.z=_*w.z+z*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+s*l.x,o.y=c.y+s*l.y,o.z=c.z+s*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let w=1;w<=i;w++){const S=(i+1)*(v-1)+(w-1),M=(i+1)*v+(w-1),A=(i+1)*v+w,z=(i+1)*(v-1)+w;p.push(S,M,z),p.push(M,A,z)}}function b(){for(let v=0;v<=e;v++)for(let w=0;w<=i;w++)h.x=v/e,h.y=w/i,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xi(new Ss[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");const yi=10.5,yn=240*yi,gi=7.8,Hr=12.613,Jr=5.6,Gr=[2.696,8.955,15.171],ks=16.4,Ke=ks+.42,Zr={yaw:80},vi=36/2,$r=18,gn=Math.PI*2,Xr=(a,t=0,e=1)=>Math.max(t,Math.min(a,e)),Kr=(a,t,e)=>{const s=Xr((e-a)/(t-a));return s*s*(3-2*s)};function Yt(a){let t=a>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const vn=60.8,Yr=32*yi,jr=147,Qr=12.6,bn=new x(0,3.849,2.196),to=\`
uniform vec4 uCauseway;
float gradeAt(float z){
  return uCauseway.x*\${Qr.toFixed(4)}*(1.-smoothstep(0.,\${jr.toFixed(4)},abs(uCauseway.y-z-\${Yr.toFixed(4)})));
}
\`,bi=[{at:6.74,span:2.66,side:1,z:5.1,high:7.9},{at:10.73,span:2.71,side:-1,z:1.8,high:8.6},{at:14.76,span:3.21,side:1,z:6.7,high:10.41}],wi=new ke([new x(-11.6,-1.021,9.42),new x(-10.2,1.52,8.31),new x(-8.11,4.46,6.08),new x(-6.42,6.45,4.41),new x(-4.37,7.94,2.74),new x(-2.43,7.52,1.68),new x(-.91,5.97,1.51),bn]),eo=vn-4.28;wi.getPoint(.001).sub(wi.getPoint(0)).multiplyScalar(1e3/(vn-eo));const Mi=(a,t)=>new x(-17.2*a.side,(t?-4:4)*(a.high+.86),-6).divideScalar(a.span);bi.map((a,t)=>{const e=bi[t-1];return{start:e?e.at+e.span:a.at-1.48,end:a.at,a:new x(a.side*8.6,e?-.86:-1.033,e?e.z-3:8.09),b:new x(a.side*8.6,-.86,a.z+3),v:e?Mi(e,!0):new x,w:Mi(a,!1)}});const Ye=bi[2];Ye.at+Ye.span,new x(-8.6,-.86,Ye.z-3),new x(-11.6,-3.971,Ye.z-3),Mi(Ye,!0),new x,wi.getPoint(0),new x,new x,new x;const wn=432,Mn=\`
uniform highp sampler2D uRoute;
uniform float uBent;
vec4 trackAt(float z){
  float p=clamp(z+\${wn}.,0.,\${2*wn-1}.999);
  int i=int(p);
  return mix(texelFetch(uRoute,ivec2(i,0),0),texelFetch(uRoute,ivec2(i+1,0),0),fract(p));
}
mat2 railTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,-s,s,c);
}
vec3 railWarp(vec3 p,vec4 path){
  vec2 q=path.xy+railTurn(path.z)*vec2(p.x,0.);
  return vec3(q.x,p.y+path.w*(p.x-step(3.9,p.x)*\${gi.toFixed(3)}),q.y);
}
// 从海面坐标投影回切线的垂足，水痕和冰道随两条钢轨走。
vec2 railUV(vec2 p){
  if(uBent<.5 || abs(p.y)>174.)return p;
  float s=p.y;
  vec4 f=trackAt(s);
  s+=dot(p-f.xy,vec2(sin(f.z),cos(f.z)));
  f=trackAt(s);
  return (p-f.xy)*railTurn(f.z)+vec2(0.,s);
}
\`,so=\`
uniform vec4 uScroll,uWashEvent;
uniform vec4 uKoiTrack;
const vec3 ricePaper=vec3(.976,.967,.917);
const vec3 pineSoot=vec3(.055,.083,.088);
float greyInk(vec3 col){return dot(col,vec3(.251,.647,.102));}
vec3 riceWash(float l){
  return mix(pineSoot,ricePaper,sat(l))+vec3(-.032,.008,.014)*sin(3.14159*sat(l));
}
float riceTooth(vec2 p){
  float a=noise2(p*vec2(.17,.592)),b=noise2(p.yx*vec2(.164,.881));
  return (a+b-1.)*.029+(hash21(floor(p))-.5)*.043;
}
float wetEdge(vec3 p){
  if(uScroll.x<.001 || uScroll.y>.999)return 0.;
  if(uScroll.x>.999 && uScroll.y<.001)return 1.;
  float dz=p.z-31.;
  float field=.5-.382*dz*inversesqrt(690.+dz*dz);
  vec2 q=vec2(p.x+p.y*.531,p.z-p.y*1.53);
  field+=.118*(noise2(q*.139)-.5)+.042*(noise2(q*.77)-.5)+.014*(noise2(q*4.61)-.5);
  float a=smoothstep(field-.081,field+.032,1.16*uScroll.x-.08);
  float b=smoothstep(.926-field,1.093-field,1.16*uScroll.y-.08);
  return a*(1.-b);
}
vec3 shadowInk(vec3 col,vec3 q,vec3 n){
  float dye=greyInk(col);
  vec2 st=vec2(q.x+q.z*.689,q.y+q.z*.139);
  float soot=noise2(st*vec2(5.2,27.1));
  float mist=.184*noise2(st*vec2(.85,2.4))+.064*soot;
  float tone=.054+.2*smoothstep(.068,.242,dye)+.332*smoothstep(.24,.54,dye)
      +.35*smoothstep(.5,.83,dye)+mist-.106;
  tone+=.029*(n.y-.45)+.036*(noise2(st*vec2(21.3,2.7))-.5);
  return riceWash(tone);
}
\`,io=\`
#ifdef PAPER_CAR
#ifndef PLAYER_COAT
 varying vec3 vCoach;
#endif
uniform vec2 uKoiPaint;
float brushEdge(float d,float w){
  float aa=max(.001,fwidth(d)*.638);
  return 1.-smoothstep(w-aa,w+aa,abs(d));
}
// 白描保留体积、车窗透视与机械遮挡。纸面分四级淡墨，腰线只留一道未蘸满的朱砂。
vec3 carriagePaper(vec3 col,vec3 n,vec3 eye,vec3 raw,float kind,vec3 local,float wet){
  bool waist=abs(kind-11.)<.22;
  bool shell=waist || abs(kind-13.)<.22 || abs(kind-18.)<.22;
  float inputTone=greyInk(raw);
  vec2 uv=vec2(vCoach.z+.14*vCoach.x,vCoach.y);
  float granule=noise2(uv*vec2(2.04,11.14))-.5;
  float streak=noise2(uv*vec2(4.8,38.6))-.5;
  float line=1.-smoothstep(.046,.204,abs(dot(n,eye)));
  float l=.071+.24*smoothstep(.156,.28,inputTone)+.39*smoothstep(.479,.612,inputTone)+.21*smoothstep(.72,.83,inputTone);
  if(shell || inputTone>.816){
    l=.998-.056*step(n.y,-.3)-.036*step(.7,abs(n.x))-.019*step(.38,granule);
    if(waist)l=.978;
    float crease=brushEdge(vCoach.y-1.158-.016*granule,.012);
    crease=max(crease,brushEdge(vCoach.y-3.389-.006*granule,.008));
    l-=crease*.418;
  }
  // 夜间与雨中的灯不带彩色光晕。留白提亮上沿，保住下沿的座椅与人物剪影。
  float lanternLight=0.;
  #ifdef CABIN
    lanternLight=uLit*smoothstep(.16,.66,inputTone);
    l=.69*l+.156+.236*lanternLight;
  #endif
  #ifdef GLASS
    float high=smoothstep(2.15,2.95,local.y);
    lanternLight=uLit*(.64+.36*smoothstep(.32,.81,abs(n.x)));
    l=.115+.211*smoothstep(.132,.41,greyInk(col))+.305*smoothstep(.43,.76,greyInk(col))+.088*granule;
    l=mix(l,.912+.086*high+.029*streak,lanternLight);
  #endif
  #ifdef INK
    l=.047+.13*granule;
  #else
    l=mix(l,min(l,.137),line*.58);
  #endif
  vec3 paper=riceWash(l+.019*granule+.013*streak);
  vec3 d=vCoach-vec3(\${bn.toArray().map(a=>a.toFixed(4)).join(",")});
  float radius=length(d*vec3(1.31,1.7,1.));
  float seconds=max(0.,uKoiPaint.x);
  float spread=1.54*seconds+.632*seconds*seconds;
  float dyed=(1.-smoothstep(spread-.71,spread+.19,radius+.37*granule+.172*streak))*uKoiPaint.y;
  float dampEdge=smoothstep(.01,.78,wet)*(1.-smoothstep(.8,1.,wet));
  float opacity=max(wet,dyed);
  if(seconds>15.)dyed*=1.-wet;
  paper*=mix(1.,.79+.21*max(uDay,lanternLight),dyed*(1.-wet));
  // 以实际车顶触点为圆心，三圈冷墨和朱砂沿着车壳传开。
  if(uKoiPaint.x>=0. && seconds<10.){
    float pulse=0.;
    for(int i=0;i<3;i++){
      float t=seconds-float(i)*.38;
      float r=2.85*t+.38*t*t;
      pulse+=step(.0,t)*brushEdge(radius-r+granule*.14,.06+.03*float(i))*(1.-smoothstep(.1,3.3,t));
    }
    paper=mix(paper,pineSoot,sat(pulse*.84+dampEdge*.72));
    float contour=brushEdge(radius-spread+.29*streak,.24+.47*smoothstep(.1,3.,seconds));
    paper=mix(paper,vec3(.79,.139,.078),contour*(1.-smoothstep(5.,9.,seconds))*.64);
  }
  if(shell){
    float z=uv.x;
    float grain=noise2(vec2(z*.825,uv.y*69.));
    float arch=.035*sin(.469*z)+.021*sin(.883*z)-.029*cos(.234*z);
    float v=uv.y-1.79-arch-.019*granule;
    float span=.129+.031*sin(z*.75)+.023*cos(z*1.43)+.021*streak;
    float paint=brushEdge(v,span);
    paint*=.39+.61*smoothstep(.079,.41,grain+.52*(1.-smoothstep(.013,.117,abs(v))));
    float dry=brushEdge(v-.142-.032*sin(1.43*z),.013)*smoothstep(.24,.58,grain);
    dry+=brushEdge(v+.127-.039*sin(.423*z),.021)*smoothstep(.32,.71,streak+.5);
    float a=sat(paint+dry);
    vec3 red=mix(vec3(.634,.069,.046),vec3(.934,.204,.107),sat(.53+granule+.39*streak));
    paper=mix(paper,red,a*dyed);
  }
  return mix(col,paper,opacity);
}
#endif
\`,no=\`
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
\`,ro=\`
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
\`,oo=\`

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
\`,je=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(a=>new xe(...a)),Ts=Zr.yaw*Math.PI/180;new x(-Math.sin(Ts),0,Math.cos(Ts)),new x(-Math.cos(Ts),0,-Math.sin(Ts));const zn=\`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,\${.34},\${1.07});
}
\`,Sn=\`
uniform vec2 uChart;
\${zn}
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
\`;\`\${Sn}\${je.length}\${je.length}\`;const An=\`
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
\`,ao=\`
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
\`,Qe=new x;function wt(a,t,e,s,i,n){const r=2*Math.PI*i/4,o=Math.max(n-2*i,0),l=Math.PI/4;Qe.copy(t),Qe[s]=0,Qe.normalize();const h=.5*r/(r+o),c=1-Qe.angleTo(a)/l;return Math.sign(Qe[e])===1?c*h:o/(r+o)+h+h*(1-c)}class zi extends re{constructor(t=1,e=1,s=1,i=2,n=.1){const r=i*2+1;if(n=Math.min(t/2,e/2,s/2,n),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:n},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new x,h=new x,c=new x(t,e,s).divideScalar(2).subScalar(n),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new x,y=.5/r;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(l.fromArray(u,g),h.copy(l),h.x-=Math.sign(h.x)*y,h.y-=Math.sign(h.y)*y,h.z-=Math.sign(h.z)*y,h.normalize(),u[g+0]=c.x*Math.sign(l.x)+h.x*n,u[g+1]=c.y*Math.sign(l.y)+h.y*n,u[g+2]=c.z*Math.sign(l.z)+h.z*n,d[g+0]=h.x,d[g+1]=h.y,d[g+2]=h.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[b+0]=wt(m,h,"z","y",n,s),f[b+1]=1-wt(m,h,"y","z",n,e);break;case 1:m.set(-1,0,0),f[b+0]=1-wt(m,h,"z","y",n,s),f[b+1]=1-wt(m,h,"y","z",n,e);break;case 2:m.set(0,1,0),f[b+0]=1-wt(m,h,"x","z",n,t),f[b+1]=wt(m,h,"z","x",n,s);break;case 3:m.set(0,-1,0),f[b+0]=1-wt(m,h,"x","z",n,t),f[b+1]=1-wt(m,h,"z","x",n,s);break;case 4:m.set(0,0,1),f[b+0]=1-wt(m,h,"x","y",n,t),f[b+1]=1-wt(m,h,"y","x",n,e);break;case 5:m.set(0,0,-1),f[b+0]=wt(m,h,"x","y",n,t),f[b+1]=1-wt(m,h,"y","x",n,e);break}}static fromJSON(t){return new zi(t.width,t.height,t.depth,t.segments,t.radius)}}const ts=[0,Math.PI/2,0],nt=[0,0,0],jt=a=>new x(...a);var Pt=(a=>(a[a.Paint=0]="Paint",a[a.Metal=1]="Metal",a[a.Lamp=2]="Lamp",a[a.Window=3]="Window",a[a.Grass=4]="Grass",a[a.Foam=5]="Foam",a[a.Signal=6]="Signal",a[a.Pearl=7]="Pearl",a[a.Foliage=8]="Foliage",a[a.Neon=9]="Neon",a[a.Fish=10]="Fish",a[a.Livery=11]="Livery",a[a.SnowCap=12]="SnowCap",a[a.Enamel=13]="Enamel",a[a.DetailInk=14]="DetailInk",a[a.Cirrus=15]="Cirrus",a[a.Cloudlet=16]="Cloudlet",a[a.WindowBead=17]="WindowBead",a[a.Roof=18]="Roof",a[a.Platform=19]="Platform",a[a.Flag=20]="Flag",a[a.Linen=21]="Linen",a[a.Chrome=22]="Chrome",a[a.Timber=23]="Timber",a[a.Plaster=24]="Plaster",a[a.Tile=25]="Tile",a[a.Whale=26]="Whale",a[a.SeaStone=27]="SeaStone",a[a.SteelSkin=28]="SteelSkin",a[a.Eye=29]="Eye",a[a.BlackIron=30]="BlackIron",a[a.Amber=31]="Amber",a))(Pt||{});const Cn=\`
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
\${An}
const float returnX = \${gi.toFixed(3)};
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
\${so}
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
\${Mn}\${to}\${$r}\${Ke.toFixed(4)}\${ks.toFixed(4)}\`,\`\${Cn}\${ao}\${oo}\${no}\${ro}\${io}\${(3*Ke).toFixed(3)}\${(3*Ke+ks).toFixed(3)}\${Ke}\${Gr.join(",")}\`;const _n=2;function ho(a,t,e,s){const i=t.surface??"paint",n=new Ce(a,e);if(n.name=t.name??i,i==="cable"&&(n.renderOrder=4),(t.shadow??i==="paint")&&n.layers.enable(_n),t.outline??i==="paint"){const r=new Ce(a,s);r.name="轮廓",r.renderOrder=1,n.add(r)}return n}function lo(){const a=new ti,t=new ti;return{materials:{paint:a},mesh:(e,s={})=>ho(e,s,a,t)}}const Si=new re,co="门窗与瓦片";function uo(a,t){const e=new re;e.setAttribute("tint",new ii(t.tint,4,!0));const s=new en(e,a.materials.paint,t.tint.length/4);return s.instanceMatrix.array.set(t.matrices),s.userData.coreCount=t.coreCount,s.name=co,s.computeBoundingSphere(),s}const Ai=new Map,Ci=new Map,fo=new x(0,1,0),Le=[1,1,1],kn=a=>a instanceof Ut?a:new Ut().setFromEuler(new ie(...a));function po(a,t,e){const s=a/2,i=t/2,n=Math.min(s,i,e),r=new As;return r.moveTo(-s+n,-i),r.lineTo(s-n,-i),r.quadraticCurveTo(s,-i,s,-i+n),r.lineTo(s,i-n),r.quadraticCurveTo(s,i,s-n,i),r.lineTo(-s+n,i),r.quadraticCurveTo(-s,i,-s,i-n),r.lineTo(-s,-i+n),r.quadraticCurveTo(-s,-i,-s+n,-i),r.closePath(),r}class Wt{constructor(){Fi(this,"pieces",[])}add(t,e,s=nt,i=Le,n=nt,r=0){const o=new Q().compose(jt(s),kn(n),jt(i));return this.pieces.push({geometry:t,transform:o,color:e,fx:r}),this}box(t,e,s,i=0,n=nt,r=0){if(i>0){const o=new zi(...e,1,Math.min(i,...e.map(l=>l/2)));return this.add(o,s,t,Le,n,r)}return this.add(Si,s,t,e,n,r)}snowRoof(t,e,s,i=0,n=nt){this.box(t,e,s,i,n,18);const r=Math.min(e[1]-.012,.149),o=new x(0,(e[1]-r)*.5-.007,0).applyQuaternion(kn(n)).add(jt(t));return this.box([o.x,o.y,o.z],[e[0]-.022,r,e[2]-.022],15332863,.049,n,12)}oval(t,e,s,i=12,n=nt,r=0){return Ai.has(i)||Ai.set(i,new pi(1,i,Math.ceil(i*.65))),this.add(Ai.get(i),s,t,e,n,r)}rod(t,e,s,i,n=10,r=0,o=s){const l=jt(e).sub(jt(t)),h=l.length();if(h<1e-5)return this;Ci.has(n)||Ci.set(n,new Ms(1,1,1,n));const c=o===s?Ci.get(n):new Ms(o/s,1,1,n),u=jt(t).lerp(jt(e),.5);return this.add(c,i,u.toArray(),[s,h,s],new Ut().setFromUnitVectors(fo,l.normalize()),r)}tube(t,e,s,i=20,n=7,r=0,o=!1){const l=new ke(t.map(jt),o,"centripetal");return this.add(new xi(l,i,e,n,o),s,nt,Le,nt,r)}lathe(t,e,s,i=nt,n=0,r=20){const o=new fi(e.map(l=>new F(...l)),r);return this.add(o,s,t,Le,i,n)}extrude(t,e,s,i,n=0,r=nt,o=0){const l=t instanceof As?t:new As(t.map(c=>new F(...c))),h=new ui(l,{depth:e,curveSegments:5,bevelEnabled:n>0,bevelSegments:2,bevelSize:n,bevelThickness:n});return h.translate(0,0,-e/2),this.add(h,i,s,Le,r,o)}plate(t,e,s,i,n=nt,r=0){return this.extrude(po(e[0],e[1],s),e[2],t,i,0,n,r)}ring(t,e,s,i,n=nt,r=0,o=20){return this.add(new mi(e,s,6,o),i,t,Le,n,r)}takeFacade(t){const e=[],s=[],i=new x;this.pieces=this.pieces.filter(l=>{if(l.geometry!==Si)return!0;const{x:h,y:c,z:u}=i.setFromMatrixScale(l.transform),d=h+c+u-Math.min(h,c,u)-Math.max(h,c,u);return d>=.14||l.fx===3?e.push(l):s.push({piece:l,width:d}),!1});const n=e.length;s.sort((l,h)=>h.width-l.width);for(const l of s)e.push(l.piece);const r=new Float32Array(e.length*16),o=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:h,fx:c},u)=>{l.toArray(r,16*u),o[4*u]=h>>16,o[4*u+1]=h>>8&255,o[4*u+2]=h&255,o[4*u+3]=c}),uo(t,{matrices:r,tint:o,coreCount:n})}streamCuts(){const t=Array.from({length:9},()=>[]),e=new x,s=new x;for(const r of this.pieces){const o=r.geometry;o.boundingBox||o.computeBoundingBox(),o.boundingBox.getSize(e).multiply(s.setFromMatrixScale(r.transform));const l=Math.abs(e.x),h=Math.abs(e.y),c=Math.abs(e.z);let u=Math.sqrt(Math.max(l*h,h*c,c*l));u=Math.max(u,.14*Math.max(l,h,c)),(r.fx===6||r.fx===3||r.fx===2||r.fx===31)&&(u=Math.max(.58,u*1.68));const d=Math.min(8,Math.max(0,Math.ceil(Math.log2(1.28/Math.max(.001,u))*2)));t[d].push(r)}const i=[];let n=0;this.pieces.length=0;for(const r of t){for(const o of r)n+=o.geometry.index?.count??o.geometry.getAttribute("position").count,this.pieces.push(o);i.length<8&&i.push(n)}return i}bake(t=!1,e=!1){const s=e?this.streamCuts():void 0;let i=0,n=0;for(const{geometry:v}of this.pieces)i+=v.getAttribute("position").count,n+=v.index?.count??v.getAttribute("position").count;const r=new Float32Array(i*3),o=new Float32Array(i*3),l=new Int8Array(i*3),h=new Uint8Array(i*4),c=i>65535?new Uint32Array(n):new Uint16Array(n),u=t?new Float32Array(i*4):void 0,d=t?new Float32Array(i*3):void 0,f=new x,p=new x,m=new Ft;let y=0,g=0;for(const{geometry:v,transform:w,color:S,fx:M}of this.pieces){const A=v.getAttribute("position");v.hasAttribute("normal")||v.computeVertexNormals();const z=v.getAttribute("normal");m.getNormalMatrix(w);const _=t?new x().setFromMatrixColumn(w,1).normalize():null,R=t?p.setFromMatrixColumn(w,0).length():0;for(let P=0;P<A.count;P++){const L=y+P;f.fromBufferAttribute(A,P),u&&d&&_&&(p.set(0,f.y,0).applyMatrix4(w).toArray(u,4*L),u[4*L+3]=R,_.toArray(d,3*L)),p.fromBufferAttribute(z,P).applyNormalMatrix(m),p.toArray(o,3*L),v===Si&&p.copy(f).applyNormalMatrix(m),l[3*L]=Math.round(p.x*127),l[3*L+1]=Math.round(p.y*127),l[3*L+2]=Math.round(p.z*127),f.applyMatrix4(w).toArray(r,3*L),h[4*L]=S>>16,h[4*L+1]=S>>8&255,h[4*L+2]=S&255,h[4*L+3]=M}if(v.index)for(let P=0;P<v.index.count;P++)c[g++]=y+v.index.getX(P);else for(let P=0;P<A.count;P++)c[g++]=y+P;y+=A.count}this.pieces.length=0;const b=new mt;return b.setAttribute("position",new tt(r,3)),b.setAttribute("normal",new tt(o,3)),u&&d&&(b.setAttribute("aCenter",new tt(u,4)),b.setAttribute("aTangent",new tt(d,3))),b.setAttribute("inkNormal",new tt(l,3,!0)),b.setAttribute("tint",new tt(h,4,!0)),b.setIndex(new tt(c,1)),s&&(b.userData.farCuts=s),b.computeBoundingSphere(),b}build(t,e){return t.mesh(this.bake(e?.surface==="cable",e?.streamed),e)}}function Ps(a,t){a.updateMatrix();const e={name:a.name,transform:a.matrix.toArray()};if(a.userData.eaves&&(e.eaves=a.userData.eaves),a.userData.roofLights&&(e.roofLights=a.userData.roofLights),a.userData.cameraVolumes&&(e.cameraVolumes=a.userData.cameraVolumes),a instanceof en){const s=a.instanceMatrix.array,i=a.geometry.getAttribute("tint").array;t.push(s.buffer,i.buffer),e.facade={matrices:s,tint:i,coreCount:a.userData.coreCount}}else if(a instanceof Ce){const s=a.geometry,i=s.getAttribute("position").array,n=s.getAttribute("normal").array,r=s.getAttribute("inkNormal").array,o=s.getAttribute("tint").array,l=s.index.array;for(const u of[i,n,r,o,l])t.push(u.buffer);s.boundingBox||s.computeBoundingBox(),s.boundingSphere||s.computeBoundingSphere();const h=s.boundingBox,c=s.boundingSphere;e.buffer={bounds:[...h.min.toArray(),...h.max.toArray(),...c.center.toArray(),c.radius],position:i,normal:n,ink:r,tint:o,index:l,cuts:s.userData.cuts,farCuts:s.userData.farCuts,shadow:a.layers.isEnabled(_n),outline:a.children.some(u=>u.name==="轮廓")}}else e.parts=a.children.map(s=>Ps(s,t));return e}const Tn=new Map;function mo(a,t=!1){const e=new DataView(a).getUint32(0,!0),s=new TextDecoder().decode(new Uint8Array(a,4,e)),i=JSON.parse(s);for(const[n,r]of Object.entries(i)){const o=4+e+r.offset,l=new Uint8Array(a,o,r.n*16),h=new Int8Array(a,o,r.n*16),c=new Uint16Array(a,o,r.n*8),u=new Float32Array(r.n*3);for(let m=0;m<r.n;m++)u[3*m]=r.lo[0]+c[8*m]*r.step[0],u[3*m+1]=r.lo[1]+c[8*m+1]*r.step[1],u[3*m+2]=r.lo[2]+c[8*m+2]*r.step[2];const d=r.n<65536?Uint16Array:Uint32Array,f=new d(a,o+l.length,r.cuts[3]),p={...r,bytes:l,vectors:h,pos:u,index:f};if(r.skin){const m=4+e+r.skin.offset;p.joints=new Uint8Array(a,m,r.n*4),p.weights=new Uint8Array(a,m+r.n*4,r.n*4)}Tn.set(n,p)}}function Ls(a){const t=Tn.get(a);if(!t)throw new Error("模型库缺少 "+a);return t}const _i=a=>Ls(a).extra;function xo(a){const{lo:t,step:e}=Ls(a);return new Ht(new x(...t),new x(...e).multiplyScalar(65535).add(new x(...t)))}const yo=[1,1,1],go=[],vo=[255,218,139,200,157,193,145,192];class ae{constructor(){Fi(this,"instances",[])}add(t,e=nt,s=yo,i=0,n=go,r=0){return this.instances.push({asset:Ls(t),center:e,size:s,yaw:i,colors:n,tier:r}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0],s=new Array(8).fill(0);for(const{asset:f,tier:p}of this.instances){if(p===0)for(let m=0;m<s.length;m++)s[m]+=f.farCuts?.[m]??f.cuts[0];t+=f.n;for(let m=p;m<4;m++)e[m]+=f.cuts[m]}const i=new Float32Array(3*t),n=new Float32Array(3*t),r=new Int8Array(3*t),o=new Uint8Array(4*t),l=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),h=[s[7],e[0],e[1],e[2]],c=[0,...s.slice(0,-1)];let u=0;for(const{asset:f,center:[p,m,y],size:[g,b,v],yaw:w,colors:S,tier:M}of this.instances){const A=Math.cos(w),z=Math.sin(w),_=f.pos,R=f.vectors,P=f.bytes;for(let E=0;E<f.n;E++){const N=E*3,D=(E+u)*3,G=(E+u)*4,Z=E*16;i[D]=p+A*g*_[N]+z*v*_[N+2],i[D+1]=m+b*_[N+1],i[D+2]=y+A*v*_[N+2]-z*g*_[N];for(let ce=0;ce<2;ce++){const Ee=Z+6+3*ce,ut=R[Ee]/g,te=R[Ee+1]/b,Ie=R[Ee+2]/v,xt=(ce?127:1)/(Math.sqrt(ut*ut+te*te+Ie*Ie)||1),yt=ce?r:n;yt[D]=(A*ut+z*Ie)*xt,yt[D+1]=te*xt,yt[D+2]=(A*Ie-z*ut)*xt}const ot=P[Z+15]>>5,U=ot?S[ot-1]:void 0,K=P[Z+12],H=P[Z+13],ct=P[Z+14],et=U===void 0?0:ot===3?.88:ot===4?.42:.66,Lt=Math.min(1,(.25*K+.6*H+.15*ct)/vo[ot]),qt=U??0;o[G]=Math.round(K*(1-et)+(qt>>16)*et*Lt),o[G+1]=Math.round(H*(1-et)+(qt>>8&255)*et*Lt),o[G+2]=Math.round(ct*(1-et)+(qt&255)*et*Lt);const Es=P[Z+15]&31;o[G+3]=Es===Pt.Foliage?32+Math.round(223*Math.min(1,Math.max(0,_[N+1]/5.2))):Es}let L=0;if(M===0)for(let E=0;E<s.length;E++){let N=c[E];const D=f.farCuts?.[E]??f.cuts[0];for(;L<D;L++)l[N++]=u+f.index[L];c[E]=N}for(let E=M;E<4;E++){let N=h[E];for(;L<f.cuts[E];L++)l[N++]=u+f.index[L];h[E]=N}u+=f.n}this.instances.length=0;const d=new mt;return d.setAttribute("position",new tt(i,3)),d.setAttribute("normal",new tt(n,3)),d.setAttribute("inkNormal",new tt(r,3,!0)),d.setAttribute("tint",new tt(o,4,!0)),d.setIndex(new tt(l,1)),d.userData.cuts=e,d.userData.farCuts=s,d.computeBoundingSphere(),d}build(t,e={}){return t.mesh(this.bake(),e)}}function he(a,t,e={}){return new ae().add(a).build(t,{name:Ls(a).name,...e})}function V(a,t,e,s,i,n){return Object.freeze({name:a,kind:t,seed:e,wall:s,roof:i,accent:n})}const Pn=Object.freeze([V("苍海市","metro",1061,14479356,4811420,5490906),V("碧湾新都","metro",1171,13366506,3506067,16755544),V("潮鸣中央港","metro",1217,15133431,5400994,15688273),V("星汐都会","metro",1423,15066100,7039143,8906218),V("琉璃海港城","metro",1549,12839167,4026787,15978617),V("汐见町","town",2017,16774101,14111810,3571622),V("白鸥浦","town",2081,16776954,3433898,6140616),V("风铃海岸","town",2137,16181962,4491395,16746342),V("晴岚镇","town",2203,16773085,6651832,14969187),V("琥珀岬","town",2371,16768675,11553846,4822194),V("蓝鲸坡","town",2437,15202047,3429783,15246140),V("珊瑚原","town",2503,16769228,14966350,4306358),V("浅夏湾","town",2621,14940141,2590615,15964510),V("云塔镇","town",2711,16446207,8415133,7641808),V("听涛驿","town",2801,15330528,5072522,15121236),V("蟹壳浜","village",3001,12948584,10172461,16759891),V("鱼灯村","village",3109,11172696,3430777,15817020),V("拾贝里","village",3217,14203017,5273990,6936774),V("盐风澳","village",3313,14730655,7493730,5021872),V("礁石津","village",3407,11436128,4412273,15241302),V("萤火坞","village",3511,11768418,3633268,16504937),V("归帆屿","village",3631,13544316,10897464,4562628),V("浪花渡","village",3727,14924682,3232903,15962452),V("芦苇滩","village",3821,13149048,6386257,16111763),V("浮标岬","village",3911,13144690,6115949,15096379)]),bo=new x(1.495,3.398,1.806),wo=new x(-4.94,2.422,-2.81),Mo=new ie(-.089,-2.219,0,"YXZ"),zo=2.128,So=1.362,Ln=new x(.092*zo,.343*So,.028).clone().applyEuler(Mo).add(wo);Ln.z+=Jr,new ke([Ln,new x(-5.78,3.31,3.48),new x(-5.11,3.86,5.36),new x(-3.73,3.58,1.78),new x(-3.34,2.69,-2.62),new x(-.57,2.97,-4.22),new x(2.95,3.63,-2.58),new x(4.52,4.26,3.52),new x(4.75,5.33,10.83),new x(2.57,7.53,15.41),new x(-2.73,7.51,13.76),new x(-4.18,4.89,7.2),new x(-3.35,3.07,.15),new x(.36,2.48,-2.11),new x(2.61,3.66,-.38),bo],!1,"centripetal");function Fn(a,t,e,s){const i=new Wt,n=new re(.023,e*.514,e,1,7,15),r=n.getAttribute("position");for(let l=0;l<r.count;l++){const h=r.getZ(l)/e+.5,c=r.getY(l),u=s?.22*(1-Math.abs(c)/(e*.257)):0,d=e*(h-u*h**3);r.setXYZ(l,r.getX(l)+.028*h*Math.sin(8*h),c*(s?1:1-h*.961)-e*.254,d)}n.computeVertexNormals(),i.add(n,t,nt,[1,1,1],nt,Pt.Flag);const o=i.build(a,{outline:!1,shadow:!1,name:"海风旗"});return o.frustumCulled=!1,o}function Ao(a,t,e){const s=Yt(t),i=new Wt;for(const r of[-1,1]){const o=r*e*.5;i.rod([-.75,.026,o],[0,.026,o],.036,4413558,7),i.rod([-.75,-.424,o],[-.14,.026,o],.024,5728129,6)}i.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const n=[16775655,4692692,16746840,16765014,5032646];for(let r=0;r<4;r++){const o=e*((r+.5)/4-.5),l=r%2===0,h=e*(.126+.022*s()),c=l?.692:.68+.37*s(),u=new re(.042,c,h,1,12,10),d=u.getAttribute("position");for(let f=0;f<d.count;f++){const p=.5-d.getY(f)/c,m=d.getZ(f)/h,y=l&&p>.03&&p<=.344?.71*Kr(.04,.27,Math.abs(m)):0,g=.043*Math.sin(15.1*m+2.6*p+r)*(.16+.84*p);d.setXYZ(f,d.getX(f)+g,-c*p-.076*y+.026*p*Math.cos(m*9.1),d.getZ(f)*(1+y))}u.computeVertexNormals(),i.add(u,n[(r+Math.floor(3*s()))%n.length],[0,0,o],[1,1,1],nt,Pt.Linen);for(const f of[-1,1])i.box([.013,-.021,o+f*h*.37],[.069,.146,.047],11895888,.012)}return i.build(a,{outline:!1,shadow:!1,name:"晾衣绳"})}const Co=\`
\${Mn}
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
  p=railUV(p);
  float edge = sheet.w;
  float rim = abs(p.x) - (2.24 + .53 * (sheet.z - .5) + .36 * (edge - .5));
  float bow = -p.y - .53 + .15 * abs(p.x) + .19 * (edge - .5);
  float channel = max(rim, bow);
  if(passing > -200.) {
    float cross = abs(p.x - \${gi.toFixed(3)});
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
\`;\`\${yn.toFixed(4)}\${Co}\`,\`\${Ke.toFixed(4)}\${yi.toFixed(4)}\${yn.toFixed(4)}\`;function le(a,t,e,s,i,n,r=!1){var l;((l=a.userData).cameraVolumes??(l.cameraVolumes=[])).push([t,e,s,i,n,Number(r)])}function Qt(a,t,e,s=!1){const i=xo(t);e&&i.applyMatrix4(e),le(a,i.min.x,i.min.z,i.max.x,i.max.z,i.max.y,s)}new dt,new Oe,new x,new x,new x,new x,new x(0,1,0),new x(0,0,1),new x,new x,new x,new x;const _o=\`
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
}\`;new x(-3.9,12.26,2.37);const Fe=1852263,es=7441826,ko=10312004,ki=15068905,To=12218434,Po=16762449,rt=.89,Lo=2.126,Fo=5.35;function Eo(a,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const s=e.getContext("2d"),i=new fr(e);i.anisotropy=8;function n(r){s.fillStyle="#fffef4",s.fillRect(0,0,e.width,e.height),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#142f4d";const o=t?185:161;s.font="bold "+o+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=r.name.length<4?221:t?199:181;Array.from(r.name).forEach((h,c)=>s.fillText(h,512+l*(c-(r.name.length-1)*.5),107)),i.name=r.name,i.needsUpdate=!0}return n(a),{map:i,print:n}}function Io(a,t){const{map:e}=Eo(a),s=new Ce(new di(3.69,.838),t.sign(e));return s.name=a.name,s.rotation.y=Math.PI/2,s}const En=-7.838,In=-3.64,Rn=3.122;function Ro(a,t,e){const s=Io(t,e);s.position.set(In+.118,Rn+.118,En),a.getObjectByName("站名牌框").add(s);const n=new Wt,r=new Kt;r.name="近景站名牌";const o=3.171;for(const h of[-1,1])n.rod([0,rt,h*.924],[0,o+.336,h*.924],.047,Fe,9),n.rod([0,rt,h*.924],[0,rt+.207,h*.924],.087,es),n.tube([[0,o+.256,h*.924],[0,o+.492,h*.924],[.199,o+.515,h*.924]],.018,es,8),n.box([.191,o+.486,h*.924],[.212,.054,.318],16770465,.014,nt,Pt.Lamp);n.plate([0,o,0],[2.163,.741,.136],.055,Fe,ts),n.plate([.074,o,0],[2.079,.655,.032],.031,ki,ts),n.box([.099,o-.24,0],[.022,.108,2.047],Fe),n.box([.112,o-.24,-.618],[.012,.112,.817],t.accent);const l=s.clone();l.position.set(.106,o+.06,0),l.scale.setScalar(.542),r.add(n.build(e,{outline:!1}),l),r.rotation.y=Math.PI,r.position.set(-3.266,0,-9.483),r.visible=!1,a.add(r)}function Bo(a,t,e){const s=In,i=Rn,n=t?Fe:ko;for(const r of[-1,1]){const o=e+r*1.684;a.rod([s,rt,o],[s,3.715,o],.073,n,10),a.rod([s,rt,o],[s,rt+.24,o],.127,es),a.tube([[s,3.562,o],[s,3.955,o],[s+.156,3.978,o],[s+.316,3.904,o]],.029,n,12),t&&a.box([s+.308,3.863,o],[.197,.08,.41],16770465,.026,nt,Pt.Lamp)}if(a.plate([s,i,e],[3.975,1.293,.142],.077,n,ts),a.plate([s+.081,i,e],[3.842,1.171,.058],.063,t?ki:12890770,ts),t)a.box([s+.119,i-.386,e],[.031,.188,3.81],Fe),a.box([s+.138,i-.386,e-1.28],[.025,.19,1.236],t.accent),a.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[s+.162,i-.39,e-1.467],ki,0,ts);else{for(let r=0;r<9;r++){const o=.087+r*13%7*.058;a.box([s+.112,i+.576-o/2,e-1.78+r*.404],[.021,o,.051],9659986)}a.rod([s+.125,i-.437,e-.71],[s+.125,i-.123,e+.487],.014,8414034,5)}}function No(a){return Pn.filter(t=>t.seed<a.seed).length%6}function Do(a,t,e,s=!0){const i=Yt(e),n=new Kt,r=new Wt,o=new Wt,l=[],h=t?No(t):Math.floor(i()*5),c=(t?"station":"old")+h,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];n.name=t?t.name+"站":"旧站";const d=t?0:Fo,f=new ae().add(c,[-4.32,rt,d],[1,1,1],0,u);Qt(n,c,new Q().makeTranslation(-4.32,rt,d)),t&&(Qt(n,"stationExtension",new Q().makeTranslation(-4.32,rt,0)),le(n,-6.65,7.54,-6.17,8.12,5.79));for(let p=-4;p<=(t?33:26);p+=4)l.push([-2.182,0,p*Lo+d]);if(t&&f.add("stationExtension",[-4.32,rt,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,rt,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,rt,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),n.add(f.build(a,{name:c,outline:!1})),Bo(r,t,En+d),n.add(r.build(a,{streamed:!0,name:"站名牌框"})),t&&s&&"sign"in a&&Ro(n,t,a),t){o.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,es,8),o.oval([-6.371,5.685,7.832],[.102,.102,.102],Po,8);const p=Fn(a,t.accent,1.894,!0);p.position.set(-6.371,5.564,7.832),n.add(p);const m=[],y=_i(c);for(let g=0;g<15;g++){const b=(g/14-.5)*(y.length-.125);m.push([-2.589,rt+y.eave-.179,b,rt]),g%3===0&&m.push([-6.89,rt+y.eave-.179-(h===4?.403:0),b,0])}for(const[g,b]of[[32.1,8.1],[57.37,5.34]])for(let v=0;v<=6;v++)m.push([-6.56,rt+2.8,g+b*(v/6-.5),rt]);n.userData.eaves=m;for(let g=0;g<32;g++)o.box([-6.809-g*.37,.793,9.946],[.354,.138,1.96],To);for(const g of[-1,1]){o.rod([-6.88,1.627,9.946+g*.96],[-18.42,1.627,9.946+g*.96],.049,Fe);for(let b=0;b<8;b++)o.rod([-6.902-b*1.599,-.62,9.946+g*.96],[-6.902-b*1.599,1.681,9.946+g*.96],.062,es)}n.add(o.build(a,{streamed:!0,outline:!1,name:"进城栈桥"}))}return{group:n,city:t,supports:l}}new x(0,.836,ks/2);const Ti=16774359,Fs=5653560,Oo=9593924,Pi=Math.PI/2,Wo=[1,1,1],qo={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function Li(a,t){for(let e=a.length-1;e>0;e--){const s=Math.floor(t()*(e+1)),i=a[e];a[e]=a[s],a[s]=i}return a}function Vo(a){const t=Yt(a.seed^10518322),e=Pn.filter(n=>n.kind===a.kind).findIndex(n=>n.seed===a.seed),s=a.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:a.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],i=new Map;return s.map(n=>Li(n,t).map(r=>{const o=qo[r];if(!i.has(r)){const l=Li(Array.from({length:o},(d,f)=>f),Yt(7357+o*197)),h=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[r]%o,c=l.slice(h).concat(l.slice(0,h)),u=r==="house"||r==="hut"||r==="tower"?5:1;i.set(r,[...c.slice(0,u),...Li(c.slice(u),t)])}return{kind:r,index:i.get(r).shift()}}))}function Uo(a,t,e,s,i,n,r,o,l,h,c,u,d){var P;const f=i.seed*337+c*23+u,p=Yt(f),m=n+r,y=_i(m),g=n==="hut",b=.935+.075*p(),v=.929+.119*p(),w=.912+.074*p(),S=[p()<.8?i.wall:g?14588257:Ti,p()<.84?i.roof:i.accent,i.accent,g?i.wall:10777167,i.wall,i.kind==="metro"?i.roof:3307156,i.roof];e.add(m,[o,l,h],[b,v,w],Pi,S),Qt(a,m,new Q().makeRotationY(Pi).scale(new x(b,v,w)).setPosition(o,l,h),!0);const M=o+y.depth*w/2,A=l+y.eave*v,z=y.width*b,_=(L,E,N=1,D=Pi)=>s.add("prop"+L,E,Wo,D,S,N);if(n==="tower"&&i.name==="星汐都会"&&((P=a.userData).roofLights??(P.roofLights=[])).push([o,l+y.ridge*v,h]),n==="landmark"||n==="tower")return;if(c<2)for(const L of[-1,1]){const E=h+L*(z*.5+.212);d.push([M+.216,A-.101,E,l],[M-.82,A-.101,E,l])}if(n==="wharf"){_(8,[M+.595,l,h+1.713]),_(11,[M+.109,l+1.78,h-2.263]),c||_(9,[o+3.64,l,h-1.51]);return}if(n==="flat"){r!==1&&_(2,[o+.731,A+.101,h-1.184],0),r===0||r===2||r===4?_(6,[o-.18,l,h+z*.5+.486],1,0):_(10,[M+.525,l,h+1.713]);for(let L=0;L<2;L++)_(0,[o-.317,l+1.134+2.633*L*v,h-z*.5],2,Math.PI);return}if(n==="shop"){_(5,[M+.648,l,h-2.097]),p()<.58&&_(7,[o+.285,l,h+z*.5+.361],1,0),_(0,[o-.329,l+.491,h-z*.5],2,Math.PI);return}if(p()>.276){const L=l+y.ridge*v;_(3,[o+y.ridgeZ*w,L+.08,h-y.ridgeX*b])}const R=y.entrance;if(g?_(8,[M+.637,l+([0,2,3,9].includes(r)?.238:0),h+R*1.434]):p()<.77&&(_(0,[o+.243,l+.442,h-z*.5],1,Math.PI),_(5,[M+.421,l,h+R*1.983])),!g&&(r===1||r===6||r===13)&&_(4,[o,l+2.272,h+z*.5],1,0),y.eave>4&&c<2&&(u+c+i.seed)%3===0){const L=A-.493,E=Ao(t,f,Math.min(2.32,z*.54)),N=M+(y.balcony?.769:.831);E.position.set(N,L,h),a.add(E),_(1,[N-.715,L-.048,h],2)}else!g&&c===0&&p()<.78&&_(7,[M+.88,l,h+R*.753])}function Ho(a,t,e,s,i){const n=Math.floor(s/.489);for(let r=0;r<n;r++)a.box([-17.935+r*.49,.847,e],[.47,.182,1.684],i()>.5?12420953:10775369);for(let r=0;r<n;r+=5)for(const o of[-1,1]){const l=-17.946+r*.49,h=e+o*.845;t.rod([l,-1.58,h],[l,1.268,h],.102,Fs,7),t.rod([l,1.131,h],[l,1.236,h],.116,Ti,7),r+5<n&&t.tube([[l,1.131,h],[l+1.229,.989,h],[l+2.45,1.131,h]],.025,Ti,7,5)}}function Jo(a,t){const e=new Kt,s=new Wt,i=new Wt,n=Yt(t.seed),r=[],o=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const h=new ae,c=new ae,u=new ae,d=Vo(t),f=d.length;for(let p=0;p<f;p++){const m=-20.766-p*8.418,y=l?1.04:o?1.188:1.16+p*1.908;if(le(e,m-4.27,-21.63,m+4.27,21.63,y),l){for(const g of[-1,1]){s.box([m+g*3.292,y-.218,0],[.371,.319,41.998],Oo);for(let b=-6;b<=6;b++)s.rod([m+g*3.292,-1.491,b*3.311],[m+g*3.292,y+.131,b*3.311],.134,Fs,7)}if(s.box([m,y-.118,0],[7.422,.202,42.111],11305310),!p)for(const g of[-17.92,-8.96,0,17.92])Ho(s,i,g,4.935+n()*4.409,n)}else{s.box([m,y/2-.955,0],[8.526,y+1.909,43.113],o?7770271:8296046),s.box([m,y-.131,0],[8.521,.321,43.26],o?11847112:12172687);for(let g=-7;g<=7;g++){const b=g*2.89;i.box([m+4.283,y/2-.1,b],[.14,y+.461,2.813],o?8558244:7440519),p===0&&i.oval([m+4.405,-.316,b],[.685+n()*.8,.648+n()*.4,1.918],6454148,8,[0,n(),0])}}for(let g=0;g<6;g++){const b=(g-2.5)*6.881+(n()-.5)*.271,v=d[p][g],w=y+(l?-.017:.029);if(Uo(e,a,h,c,t,v.kind,v.index,m-.214+(n()-.5)*.215,w,b,p,g,r),!l&&(!o||p<2)&&(p!==0||g!==3)){const S=.71+n()*.53;u.add("tree"+Math.floor(n()*6),[m+3.54,w,b+3.063],[S,S,S],n()*gn)}}}if(l)for(let p=0;p<6;p++){const m=-17+p*6.328;if(i.rod([-16.933,.625,m],[-16.933,4.594,m],.062,Fs,6),p<5){i.tube([[-16.933,4.511,m],[-16.933,3.913,m+3.164],[-16.933,4.511,m+6.328]],.023,Fs,9,5);for(let y=0;y<5;y++)i.oval([-16.933,4.314-.583*Math.sin((y+.5)*gn/10),m+(y+.5)*1.2656],[.147,.207,.147],y%2?16739652:16768395,9,nt,Pt.Lamp)}}return e.userData.eaves=r,e.add(h.build(a,{name:t.name+" · 建筑群",outline:!1})),c.empty||e.add(c.build(a,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(a,{name:"海岸林",outline:!1})),e.add(s.build(a,{streamed:!0,name:"街廓",outline:!1}),i.takeFacade(a),i.build(a,{streamed:!0,name:"岸线与附属物",outline:!1,shadow:!1})),e}new x(0,1,0);function Go(a){const t=new Kt,e=[];t.add(he("gate",a,{outline:!1})),t.position.set(-31.2,0,0),Qt(t,"gate"),t.rotation.y=2.055;for(const s of[-1,1])for(const i of[-2.029,0,2.029]){const n=new x(4.479*s,0,i).applyQuaternion(t.quaternion).add(t.position);e.push([n.x,n.z,i?.29:.68])}return{group:t,contacts:e}}function Zo(a,t){const e=new Kt,s=[],i=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],n=Math.floor(t()*3);return i.forEach(([r,o,l],h)=>{const c="boat"+(h+n)%3,u=new Kt,d=Fn(a,[16729372,16762706,15614790][h],.923,!1);d.position.set(0,4.529,_i(c).flagZ),u.add(he(c,a,{outline:!1}),d),u.position.set(r,o,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const p of[-1.89,0,1.89])s.push([r+Math.sin(u.rotation.y)*p*f,l+Math.cos(u.rotation.y)*p*f,(p?.947:1.154)*f]);u.updateMatrix(),Qt(e,"boat"+(h+n)%3,u.matrix),e.add(u)}),{group:e,contacts:s,update:$o(e)}}function $o(a){return t=>a.children.forEach((e,s)=>{const i=1.215*t+e.position.x*.374-e.position.z*.283,n=.772*t+s*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(i)+.049*Math.sin(n),e.rotation.z=.047*Math.cos(i-.21)+.015*Math.cos(n+.42),e.rotation.x=.032*Math.sin(i+.834)+.014*Math.sin(n)})}function Xo(a,t){const e=new Kt,s=new Wt,i=new ae,n=[];for(let r=0;r<2;r++){const o=-21.211-r*6.201;s.box([o,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],Pt.SeaStone);const l=r?2:4;le(e,o-.94,-9.28,o+.94,-8.232+l*4.116,7.29),le(e,o-.94,-8.232+l*4.116,o+.94,9.28,3.21);for(let h=0;h<5;h++){const c=(h-2)*4.116,u=h<l,d=u?0:t()<.53?1:2;i.add("column"+d,[o,0,c],[1,u?1:.78+.425*t(),1],Math.PI/2),n.push([o,c,.857]),u&&i.add(h+1<l?"arch1":"arch0",[o,4.321,c+2.058],[1,1,1],Math.PI/2)}}for(let r=0;r<18;r++)s.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],Pt.SeaStone);return e.add(i.build(a,{name:"楔石回廊",outline:!1}),s.build(a,{streamed:!0,outline:!1})),{group:e,contacts:n}}function Ko(a,t,e){const s=new Kt,i=[],n=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(s.position.x=n,t==="mart"){Qt(s,"tideMart"),s.add(he("tideMart",a,{outline:!1}));for(const o of[-1,1]){const l=he("martDoor",a,{outline:!1});l.position.z=o*.572,l.name="入口"+o,s.add(l);for(let h=-2;h<=2;h++)i.push([n+(o>0?5.46:-4.5),h*4.25,.266])}const r=new ae().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);s.add(r.build(a,{outline:!1}))}else if(t==="lighthouse"){le(s,-8,-8.14,7.2,7.22,2.02),le(s,-2.45,-2.45,2.45,2.45,20.56),s.add(he("beacon",a,{outline:!1}));for(let r=0;r<14;r++){const o=r*2*Math.PI/14;i.push([n+6.07*Math.cos(o),6.07*Math.sin(o),1.147])}}else if(t==="wreck"){const r=he("oldBlue",a),o=e()<.5?-1:1;r.position.set(0,-1.91,0),r.rotation.set(o*.132,-.39-e()*.37,o*.283,"YXZ"),r.updateMatrix(),Qt(s,"oldBlue",r.matrix),s.add(r);const l=new Wt;for(const h of[-1,1]){const c=-h*9.6;l.rod([h*3.9,-3.77,c],[h*4.92,1.37,c+1.47],.146,8409146,8,Pt.SteelSkin),l.rod([h*4.92,1.37,c+1.47],[h*4.47,1.23,c-.92],.069,10245691),i.push([n+h*4.57,c+.94,.26])}for(let h=-3;h<=3;h++){const c=new x(1.66,1.57,h*2.32).applyQuaternion(r.quaternion);i.push([n+c.x,c.z,.636])}s.add(l.build(a,{streamed:!0,outline:!1}))}else{const r=he("grandLiner",a,{outline:!1});r.rotation.y=Math.PI,r.updateMatrix(),Qt(s,"grandLiner",r.matrix,!0),s.add(r)}return{group:s,contacts:i}}function Yo(a,t,e){const s=Yt(e),i=t==="gate"?Go(a):t==="boats"?Zo(a,s):t==="ruins"?Xo(a,s):Ko(a,t,s);return i.group.name=t,i}new x(1,0,0),new x(0,0,1),new x(0,1,0);const Mt=(a,t)=>new x(a,0,t);[new ke([Mt(.07,0),Mt(-1.28,0),Mt(-1.925,0),Mt(-2.46,-.17),Mt(-2.73,-.72),Mt(-2.74,-1.36)]),new ke([Mt(-2.782,1.207),Mt(-2.682,.631),Mt(-2.404,.178),Mt(-1.937,0),Mt(-1.28,0),Mt(.07,0)])].map(a=>a.getLength()),\`\${An}\${(-150).toFixed(1)}\`,\`\${\`
\${Cn}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
\`}\${Hr}\${(vi/2).toFixed(1)}\${vi.toFixed(1)}\${(vi/2).toFixed(1)}\`,\`\${Sn}\${je.length}\`,\`\${zn}\${je.length}\${je.length}\${_o}\`,new dt,new dt,new x,new x;const ss=Yt(742832);if(Array.from({length:5120},()=>[ss(),ss(),ss(),ss(),ss()]),new x(1,0,0),typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const a=lo(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const o of e.models)mo(o);return}const{id:s,slot:i}=e,n=[];let r;if(i.kind==="station"){const o=Do(a,i.city,i.seed,!1),l=i.city?Ps(Jo(a,i.city),n):void 0;r={id:s,model:Ps(o.group,n),shore:l,contacts:o.supports}}else{const o=Yo(a,i.kind,i.seed);r={id:s,model:Ps(o.group,n),contacts:o.contacts}}t.postMessage(r,n)}}})();
`,al=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",Hh],{type:"text/javascript;charset=utf-8"});function $m(a){let t;try{if(t=al&&(self.URL||self.webkitURL).createObjectURL(al),!t)throw"";const e=new Worker(t,{name:a?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(Hh),{name:a?.name})}}function Cn(a,t,e,s,i,o){return`<label class="photo-dial"><span>${t}<output></output></span>
    <input type="range" id="lens-${a}" min="${e}" max="${s}" step="${i}" value="${o}"></label>`}function zi(a){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}function $o(a){return Math.max(1,Math.round(a))}function Gm(a,t){return a>=1?{width:t,height:$o(t/a)}:{width:$o(t*a),height:t}}class Xm{constructor(t,e,s,i,o){x(this,"active",!1);x(this,"busy",!1);x(this,"focal",26);x(this,"softness",0);x(this,"exposure",0);x(this,"root",document.createElement("section"));x(this,"get",t=>this.root.querySelector("#"+t));x(this,"ratio",0);x(this,"fixed",!1);x(this,"edge",1920);x(this,"output",{width:1920,height:1080});x(this,"awaken",!1);x(this,"displayRatio",1);x(this,"pointer");x(this,"abort",new AbortController);this.mount=t,this.toggle=e,this.resize=s,this.render=i,this.reset=o;const n=this.root;n.className="photo-studio",n.hidden=!0,n.setAttribute("aria-label","摄影模式"),n.innerHTML=`
      <div class="photo-toolbar">
        <button id="exit-studio" aria-label="结束摄影，继续行驶" title="继续行驶 · Esc">
          ${zi('<path d="M20 12H4m7-7-7 7 7 7"/>')}<span>继续行驶</span></button>
        <button id="hide-studio" title="隐藏界面 · H" aria-label="隐藏界面，轻触画面恢复">
          ${zi('<path d="m3 3 18 18M9 5.5a11 11 0 0 1 13 6.5 17 17 0 0 1-3.2 4.4M5.3 7A15 15 0 0 0 2 12q5 9 14 6M10 10a3 3 0 0 0 4 4"/>')}</button>
      </div>
      <div class="photo-instruments">
        <div id="photo-panel">
          <div class="lens-title"><b>摄影模式</b><span id="focus-distance">车头对焦</span></div>
          ${Cn("length","焦距",12,125,.1,26)}
          ${Cn("depth","景深虚化",0,100,1,0)}
          ${Cn("exposure","曝光补偿",-2,2,.1,0)}
          <div class="photo-select">
            <select id="photo-ratio" aria-label="构图比例"><option value="0">原画幅</option>
              ${[[16,9],[21,9],[3,2],[4,3],[1,1],[4,5],[9,16]].map(([d,f])=>`<option value="${d/f}">${d}∶${f}</option>`).join("")}
            </select>
            <select id="photo-pixels" aria-label="导出尺寸">
              <option value="1920">1080p</option><option value="2560">2K</option><option value="3840">4K</option>
            </select>
          </div>
          <small id="photo-feedback" role="status"></small>
        </div>
        <div class="photo-dock">
          <button id="fold-studio" title="镜头设置" aria-label="镜头设置" aria-expanded="true">
            ${zi('<path d="M4 7h5m5 0h6M4 17h10m5 0h1"/><circle cx="11" cy="7" r="2.4"/><circle cx="16" cy="17" r="2.4"/>')}
          </button>
          <button id="snap" aria-label="保存无界面 PNG" title="保存 PNG · Enter">
            ${zi('<circle cx="12" cy="12" r="9.9"/><circle cx="12" cy="12" r="7.5" fill="currentColor" stroke="none"/>')}
          </button>
          <button id="photo-reset" title="镜头复位 · R" aria-label="镜头复位">
            ${zi('<path d="M4 10a8.1 8.1 0 1 1 1 7M4 4v6h6"/>')}
          </button>
        </div>
      </div>`,t.append(n),this.get("exit-studio").onclick=()=>this.leave(),this.get("snap").onclick=()=>void this.save(),this.get("photo-reset").onclick=()=>this.reset(),this.get("hide-studio").onclick=()=>this.clean();const r=this.get("fold-studio"),l=this.get("photo-panel");r.onclick=()=>{l.hidden=!l.hidden,r.setAttribute("aria-expanded",String(!l.hidden))};const h=this.get("photo-ratio"),c=this.get("photo-pixels");h.onchange=()=>{this.ratio=+h.value,this.resize()},c.onchange=()=>{this.edge=+c.value,this.updateSize()};for(const d of["length","depth","exposure"]){const f=this.get("lens-"+d);f.oninput=()=>this.tune()}const u={signal:this.abort.signal};window.addEventListener("keydown",d=>{if(d.defaultPrevented||!this.active||this.awaken||d.ctrlKey||d.altKey||d.metaKey||d.repeat)return;const f=d.key.toLowerCase();if(f==="escape"||f==="p"){this.leave();return}if(f==="h"){this.clean();return}if(f==="r"){this.reset();return}f==="enter"&&!(d.target instanceof Element&&d.target.closest("button,select,input"))&&(d.preventDefault(),this.save())},u),t.addEventListener("pointerdown",d=>{this.active&&this.root.hidden&&(this.pointer={x:d.clientX,y:d.clientY})},u),t.addEventListener("pointerup",d=>{this.pointer&&this.root.hidden&&Math.hypot(d.clientX-this.pointer.x,d.clientY-this.pointer.y)<6&&this.clean(),this.pointer=void 0},u)}clean(){this.root.hidden=!this.root.hidden,this.mount.classList.toggle("clean",this.root.hidden)}tune(){const t=(e,s)=>{const i=this.get("lens-"+e);return i.parentElement.querySelector("output").value=s(+i.value),+i.value};this.focal=t("length",e=>e.toFixed(1)+" mm"),this.softness=t("depth",e=>e+"%")/100,this.exposure=t("exposure",e=>(e>0?"+":"")+e.toFixed(1)+" EV")}enter(t,e=!1){this.active||(this.fixed=e,this.get("lens-length").disabled=e,this.get("photo-ratio").disabled=e,this.get("photo-ratio").value=String(e?0:this.ratio),this.get("photo-reset").disabled=e,this.root.querySelector(".lens-title b").textContent=e?"分镜定格":"摄影模式",this.active=!0,this.awaken=!0,queueMicrotask(()=>{this.awaken=!1}),this.get("lens-length").value=String(j(t,12,125)),this.tune(),this.root.hidden=!1,this.mount.classList.add("photograph"),this.toggle(!0))}leave(){this.busy||(this.active=!1,this.root.hidden=!0,this.mount.classList.remove("photograph","clean"),this.toggle(!1))}updateSize(){this.output=Gm(!this.fixed&&this.ratio||this.displayRatio,this.edge),this.get("photo-feedback").textContent=`PNG　${this.output.width} × ${this.output.height}　·　无界面`}layout(t,e){this.displayRatio=t/e;const s=this.active&&!this.fixed&&this.ratio?this.ratio:t/e,i=$o(Math.min(t,e*s)),o=$o(Math.min(e,t/s));return this.mount.style.setProperty("--frame-w",i+"px"),this.mount.style.setProperty("--frame-h",o+"px"),this.updateSize(),{width:i,height:o}}distance(t){const e="车头对焦　"+t.toFixed(1)+" m",s=this.get("focus-distance");s.textContent!==e&&(s.textContent=e)}async save(){if(this.busy)return;this.busy=!0;const t=this.get("snap"),e=this.get("photo-feedback");t.disabled=!0,e.textContent="正在冲印…";try{await this.render(this.output.width,this.output.height),e.textContent="已导出　"+this.output.width+" × "+this.output.height+" PNG"}catch{e.textContent="未能保存，请降低输出尺寸后重试",this.get("photo-panel").hidden=!1,this.root.hidden=!1,this.mount.classList.remove("clean")}finally{this.busy=!1,t.disabled=!1}}dispose(){this.abort.abort(),this.root.remove()}}function Zm(a){const t=a==="starry",e=a==="ink",s=t?"#123679":"#fcfcf3",i=t?"#ffd267":"#ed3540",o=t?"#ffe19b":e?"#2d3334":"#3d6682";return`<svg class="livery-car" viewBox="0 0 118 54" fill="none" aria-hidden="true">
    <path d="M14 46h98M25 18h73M44 15l14-8-19-4h21M20 19v-5h16v5M75 19v-5h19v5" stroke="${t?"#97b8e0":"#27475d"}" stroke-width="1.8" stroke-linejoin="round"/>
    <g fill="#193558"><rect x="19" y="39" width="80" height="4" rx="1.5"/>
    <circle cx="29" cy="43" r="3.6"/><circle cx="38" cy="43" r="3.6"/><circle cx="85" cy="43" r="3.6"/><circle cx="94" cy="43" r="3.6"/></g>
    <path d="M12 40V20q0-3 3-3h83q6 0 7 5l2 13v5Z" fill="${s}" stroke="#193558" stroke-width="1.5"/>
    ${e?'<path d="M12 33Q27 29 60 31T106 31L106 34Q87 35 55 33T12 34M23 31Q26 29 45 30L18 31Z" fill="#bd3320"/>':'<path d="M12 32h94" stroke="'+i+'" stroke-width="2.9"/>'}
    ${[17,28,50,61,72,92].map(n=>`<rect x="${n}" y="21" width="9" height="8" rx="1.5" fill="${o}" stroke="#193558" stroke-width=".9"/>`).join("")}
    ${[39,82].map(n=>`<rect x="${n}" y="19.7" width="9" height="19.7" rx="1" stroke="${t?"#8eacd9":"#27475d"}" stroke-width=".8"/><path stroke="${o}" stroke-width="5" d="M${n+4.5} 22v7"/>`).join("")}
    <path fill="${t?"#fff7c0":e?"#555452":"#f0c754"}" d="M102 35h4v2h-4z"/>
    ${t?`<path d="M14 37q11-5 21 0t21 0t21 0t21 0" stroke="#78bce1"/>
      <path d="m23 35 1 2 2 1-2 .7-1 1.3-1-1.3-2-.7 2-1Zm43-1 1.1 2.5 2 .8-2 .7-1.1 2-1-2-2-.7 2-.8Z" fill="#ffda6d"/>`:""}
  </svg>`}function Ym(a,t,e){return`<section class="popup chrome livery-panel" id="livery-panel" aria-label="列车涂装" hidden>
    <header><strong>列车涂装</strong>${a}</header>
    <div class="livery-list">
    ${Object.keys(Bi).map(s=>{const i=Bi[s];return`<button type="button" class="livery-ticket" id="coat-${s}" data-livery="${s}" aria-pressed="false">
        <span class="livery-print">${Zm(s)}<span class="livery-lock" id="mask-${s}" hidden>${e}</span></span>
        <span class="livery-title"><small>SEA RAILWAY　/　${i.number}</small><b id="coat-title-${s}">${i.name}</b>
        <span id="coat-note-${s}">${i.subtitle}</span></span>
        <span class="livery-check">${t}</span>
      </button>`}).join("")}
    </div>
    <div id="livery-note" role="status"></div>
  </section>`}const rl=a=>Number(a.toFixed(1))+"×",$h=Math.log(oi/.5),Km=a=>{const t=.5*Math.exp($h*a/1e4),e=t<10?.1:t<100?1:t<1e3?5:25;return Math.min(oi,Number((e*Math.round(t/e)).toFixed(1)))},Jm={rift:"穿行于两片海之间",reef:"珊瑚与热带鱼群",polar:"浮冰与远方的雪峰",harbor:"浓雾中的旧港",starry:"群星下的海岸小镇",ink:"一川烟水，万里江山",changan:"循朱鲤，过长桥"},go="dogestudios",ll=a=>["北","东北","东","东南","南","西南","西","西北"][Math.round(a/45)%8]+"风",Qm={orbit:'<path d="M4.8 8.5C2.6 9.5 1.5 10.7 1.5 12c0 3 4.7 5.1 10.5 5.1S22.5 15 22.5 12c0-1.4-1.3-2.6-3.4-3.6M5 17l-2-4 4-1"/><circle cx="12" cy="8" r="3.7"/><path d="M12 12v8.3"/>',palette:'<path d="M12 2.6c-5.5 0-9.6 4.2-9.6 9.3 0 5.5 4.5 9.5 9.9 9.5 1.8 0 2.6-1.4 1.9-2.9l-.7-1.6c-.6-1.5.1-2.4 1.7-2.4h2.6c2.2 0 3.8-1.6 3.8-4.1 0-4.6-4.3-7.8-9.6-7.8Z"/><g fill="currentColor" stroke="none"><circle cx="6.7" cy="12.9" r="1.5"/><circle cx="8.7" cy="8" r="1.5"/><circle cx="13.3" cy="6.8" r="1.5"/><circle cx="17" cy="9.4" r="1.45"/></g>',tick:'<path d="m5 12 4.4 4.6L19 7"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',letter:'<rect x="2.5" y="5" width="19" height="14" rx="2.7"/><path d="m3 7 9 6 9-6"/>',camera:'<path d="M3.4 6.5H7l1.6-2.4h6.8L17 6.5h3.6c.8 0 1.4.6 1.4 1.4v10.3c0 .9-.6 1.6-1.5 1.6h-17c-.9 0-1.5-.7-1.5-1.6V8c0-.9.6-1.5 1.4-1.5Z"/><circle cx="12" cy="13" r="4"/><path d="M18.8 9.7h.1"/>',flask:'<path d="M8 3h8m-6 0v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3M8 13h8"/><path d="M10 17h.01M14 16h.01"/>',logo:'<path d="M5 15V7q0-4 7-4t7 4v8q0 2-2 2H7q-2 0-2-2ZM5 11h14M9 6h6M7 17l-3 4m13-4 3 4M7 20h10"/><circle cx="8.3" cy="14" r=".65"/><circle cx="15.7" cy="14" r=".65"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.9 2.4"/>',gear:'<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',compact:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',refresh:'<path d="M4 10a8.1 8.1 0 1 1 1 7M4 4v6h6"/>',marker:'<path d="M12 22c3-4 7-8 7-13A7 7 0 0 0 5 9c0 5 4 9 7 13Z"/><circle cx="12" cy="9" r="2.5"/>'};function Gt(a){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.76"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Qm[a]}</svg>`}const js=(a,t,e)=>`<button class="tool" id="${a}" title="${e}" aria-label="${e}">${Gt(t)}</button>`;function is(a,t,e,s,i){return`<label class="slider"><span>${t}<output id="${a}-value"></output></span>
    <input id="${a}" type="range" min="${e}" max="${s}" step="${i}"></label>`}function ge(a,t,e,s=i=>i===0?"关闭":i+" px"){return`<label class="setting"><span>${t}</span><select id="${a}">
    ${e.map(i=>`<option value="${i}">${s(i)}</option>`).join("")}</select></label>`}function hl(){const a=navigator;return!!a.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(a.userAgent)||a.maxTouchPoints>0&&window.matchMedia?.("(pointer: coarse)").matches}function Pe(a,t){return`<label class="setting"><span>${t}</span><input type="checkbox" id="${a}" role="switch"></label>`}function t3(){const a=Object.entries(oh).map(([t,e])=>`<optgroup label="${e}">${Ee.filter(s=>s.kind===t).map(s=>`<option value="${s.seed}">${s.name}</option>`).join("")}</optgroup>`).join("");return`
    <section class="popup panel chrome debug-panel" id="debug-panel" aria-label="场景调试" hidden>
      <header><strong>场景调试</strong>${js("close-debug","close","关闭调试面板")}</header>
      <label class="setting"><span>车站</span><select id="debug-city">
        <option id="debug-next" value="next">预告站</option>
        <option value="random">随机正常站</option>
        <option value="abandoned">废弃站台</option>
        <option value="cat">预告站 · 戴帽站长猫</option>
        <option value="umbrella">旧站 · 永远等车的人</option>
        ${a}
      </select></label>
      <button class="restore" id="debug-spawn">${Gt("refresh")}刷新车站</button>
      <div class="divider"></div>
      <h2>异境航段</h2>
      <div class="debug-grid">${Object.entries(bo).map(([t,e])=>`<button data-passage="${t}">${e}</button>`).join("")}
        <button type="button" id="debug-letter" aria-pressed="false">${Gt("letter")}画家的来信</button></div>
      <div class="divider"></div>
      <details class="encounter-list"><summary>一川入墨 · 九种画卷</summary>
        <div class="debug-grid landmarks">${Object.entries(ka).map(([t,e])=>`<button data-dream="${t}">${e}</button>`).join("")}</div></details>
      <h2>沿线景观</h2>
      <div class="debug-grid landmarks">${Object.entries(Ph).map(([t,e])=>`<button data-wonder="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      ${["海面与天空","海岸小景","海洋生物","隐秘偶遇"].map((t,e)=>{const s=[0,9,19,29,34];return`<details class="encounter-list" ${e===0?"open":""}><summary>${t}</summary>
          <div class="debug-grid landmarks">${Object.entries(Ud).slice(s[e],s[e+1]).map(([i,o])=>`<button data-encounter="${i}">${o}</button>`).join("")}</div></details>`}).join("")}
      <div class="divider"></div>
      <h2>对向列车</h2>
      <div class="debug-grid landmarks">${Object.entries(Jd).map(([t,e])=>`<button data-train="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      <h2>特殊事件</h2>
      <div class="debug-grid">${Object.entries(Rs).map(([t,e])=>`<button data-scene="${t}">${e.label}</button>`).join("")}</div>
      <p class="caption">近海雷击包含全屏白闪与镜头震动。事件结束后恢复原光照和天气。</p>
      <button class="restore" id="debug-auto">结束事件预览</button>
    </section>`}function e3(){return`
  <div class="branding chrome"><span class="crest">${Gt("logo")}</span>
    <div><h1>海上电车</h1><span>SEA RAILWAY</span></div>
  </div>
  <div class="view-tools chrome">
    <button id="livery" class="view" type="button" aria-label="列车涂装" aria-controls="livery-panel" aria-expanded="false" title="列车涂装">
      ${Gt("palette")}<span>涂装</span>
    </button>
    <button id="view" class="view" type="button">
      ${Gt("orbit")}<span id="view-label">复位</span>
    </button>
    <button id="photo" class="view" type="button" title="摄影模式 · P" aria-label="摄影模式">
      ${Gt("camera")}<span>摄影</span>
    </button>
  </div>
  <div class="controls chrome">
    <button id="clock" class="clock" aria-label="调节时间流速" title="调节时间流速" aria-expanded="false">
      ${Gt("clock")}<span class="clock-body"><b id="clock-time">--:--</b><small id="location"></small></span>
      <span id="multiplier">1×</span>
    </button>
    <div class="actions">
      <button id="debug" class="tool" aria-label="场景调试" aria-expanded="false" aria-controls="debug-panel" title="场景调试" hidden>
        ${Gt("flask")}<span>调试</span>
      </button>
      ${js("settings","gear","场景设置")}${js("fullscreen","full","切换全屏 · F")}
    </div>
  </div>
  <section class="popup speed chrome" id="speed-panel" aria-label="时间流速" hidden>
    <header><strong>时间流速</strong>${js("close-speed","close","关闭调速")}</header>
    <label class="slider"><span>昼夜光照<output id="rate-track-value"></output></span>
      <input type="range" min="0" max="10000" step="1" id="rate-track" aria-label="光照倍率"></label>
    <label class="setting exact-rate">精确倍率<input id="rate" type="number" inputmode="decimal" min=".5" max="${oi}" step=".1"></label>
    <div class="choices speeds">${[.5,1,5,10,50,100,1e3,oi].map(a=>`<button data-rate="${a}">${a}×</button>`).join("")}</div>
    <p class="caption">仅改变昼夜光照的流速。列车、站点和事件照常运行。点击「跟随当地」回到实时时刻。</p>
  </section>
  <section class="popup panel chrome" id="panel" aria-label="场景设置" hidden>
    <header><strong>场景设置</strong>${js("close-panel","close","关闭设置")}</header>
    <div class="tabs"><button data-tab="space" aria-pressed="true">时间与天气</button>
      <button data-tab="journey" aria-pressed="false">列车与车站</button>
      <button data-tab="graphics" aria-pressed="false">画面品质</button></div>
    <div class="pages">
      <div id="space" class="page">
        <label class="setting"><span class="place">${Gt("marker")}观测地点</span>
          <select id="place">${Zs.map((a,t)=>`<option value="${t}">${a.name}</option>`).join("")}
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
        ${is("hour","时刻",0,24,1/60)}
        <div class="ticks"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        <div class="divider"></div>
        <div class="setting"><span>天气</span><button class="live" id="sync-weather">实时同步</button></div>
        <div class="choices" id="modes">${Object.entries(Io).filter(([a])=>a!=="auto").map(([a,t])=>`<button data-mode="${a}">${t}</button>`).join("")}</div>
        <p class="caption" id="weather-hint">大雨可能触发雷击、全屏白闪及短暂震动。</p>
        <p class="caption" id="forecast"></p>
        ${ge("weatherPeriod","天气更新间隔",Al,a=>a<60?a+" 秒":a/60+" 分钟")}
        <div class="divider"></div>
        ${Pe("wind-manual","自定义风场")}
        <p class="caption" id="wind-report"></p>
        <div id="wind-controls" hidden>
          ${is("wind-angle","来风方向",0,359,1)}
          ${is("wind-speed","风速",0,20,.1)}
        </div>
        <button class="restore" id="restore">${Gt("refresh")}恢复真实时间和天气</button>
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
        <section class="rail-ticket" aria-label="世界线路">
          <div class="rail-top"><b>本次旅程</b><span>世界种子 <code id="route-code"></code></span></div>
          <div id="next-stops" aria-label="接下来三座城市"></div>
          <details id="route-map">
            <summary>查看未来 25 站 · 指定种子</summary>
            <ol id="station-sequence"></ol>
            <form id="seed-form">
              <input id="replay-seed" maxlength="8" pattern="[a-fA-F0-9]{8}" required spellcheck="false" autocomplete="off" placeholder="8 位种子" aria-label="八位十六进制世界种子">
              <button class="apply" type="submit">从头出发</button>
            </form>
          </details>
        </section>
        <label class="setting"><span>轨道类型</span><select id="trackType">
          ${Object.entries(_l).map(([a,t])=>`<option value="${a}">${t}</option>`).join("")}
        </select></label>
        <button id="regenerate" class="restore" type="button">${Gt("refresh")}重新生成世界</button>
        <p class="caption">每次启动都会换一条线路。种子决定城市顺序与弯道，换轨道类型会保留站序。车站附近自动留直。</p>
        <div class="divider"></div>
        ${Pe("stopAtStations","正常车站停车")}
        <p class="caption">到站开门，上下客共 10 秒。废弃站台直接通过。开始制动后，设置从下一站生效。</p>
        <div class="divider"></div>
        ${ge("stationFrequency","车站频率",Ro.map((a,t)=>t),a=>{const t=Ro[a];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">正常站和废弃站各占一半。间隔包含停车时间。穿越异境航段时，沿线车站会顺延。</p>
        <div class="divider"></div>
        ${ge("trafficFrequency","对向列车频率",Co.map((a,t)=>t),a=>{const t=Co[a];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">对向电车和高铁独立停靠正常站。夜间偶尔驶来的幽灵列车只在废站停留 5 秒。</p>
        <div class="divider"></div>
        ${ge("crowd","人群密度",[0,.5,1,1.5],a=>["无人","稀疏","适中","热闹"][a*2])}
        <p class="caption">影响站台和车厢。夜间旅客较少，废弃站台始终无人。</p>
        <div class="divider"></div>
        <strong>自由镜头</strong>
        <p class="caption">拖动环绕、上下俯仰，双指或滚轮缩放。方向键也可旋转。双击或按 R 复位，按 P 进入摄影模式。</p>
      </div>
      <div id="graphics" class="page" hidden>
        <div class="setting"><strong>画质预设</strong><output id="preset-name"></output></div>
        <div class="choices" id="presets" role="group" aria-label="画质预设">
          ${Object.keys(Oi).map(a=>`<button data-preset="${a}">${a}</button>`).join("")}
        </div>
        <p id="performance" class="caption"></p>
        ${ge("frameLimit","帧率上限",zl,a=>a?a+" FPS":"不限帧")}
        ${Pe("adaptive","自动调节画质")}
        ${Pe("powerSave","省电模式")}
        <p class="caption">自动调节以当前画质为上限，优先降低反射与阴影。省电模式最高 30 FPS。选择预设会退出这两种模式，保留帧率上限。</p>
        <div class="divider"></div>
        ${is("dpr","渲染分辨率 · DPR",.5,Ma,.1)}
        ${Pe("antialias","边缘抗锯齿")}
        ${Pe("multisample","增强多重采样")}
        <p class="caption">低配设备建议使用 1× 分辨率，打开边缘抗锯齿，关闭增强多重采样。</p>
        ${Pe("outline","手绘轮廓")}
        ${is("inkWeight","手绘线宽",.5,1.8,.1)}
        ${ge("shadows","阴影贴图",kl)}
        ${Pe("cloudShadows","移动云影")}
        ${Pe("highlights","手绘星芒与高光")}
        ${ge("windowReflection","车窗动态倒影",Sl)}
        ${ge("reflection","海面反射",In)}
        ${Pe("fullReflection","每帧更新反射")}
        ${ge("detail","模型与海面细节",[0,1,2,3],a=>["精简","标准","精细","最高"][a])}
        ${ge("farDetail","远景模型精度",[0,1,2,3,4,5],a=>bl[a])}
        <div class="divider"></div>
        ${ge("cloudSegments","云模型精度",Gc,a=>a===6?"精简":a===12?"标准":"精细")}
        ${is("cloudCount","云群数量上限",2,Lo,1)}
        ${is("flora","水草与鱼群密度",0,ni,.1)}
        ${is("particles","天气与特效密度",0,ni,.1)}
      </div>
    </div>
  </section>
  <aside id="ink-signature" aria-hidden="true" hidden><b></b><span></span><i>山河<br>入夢</i></aside>
  ${Ym(js("close-livery","close","关闭涂装面板"),Gt("tick"),Gt("lock"))}
  ${t3()}
  <div id="notice" role="status" aria-live="polite">
    <div><div id="arrival"></div><small id="district"></small></div>
  </div>
  <div id="hint" role="status" hidden></div><div id="impact" aria-hidden="true"></div>`}class s3{constructor(t,e,s,i){x(this,"root",document.createElement("div"));x(this,"abort",new AbortController);x(this,"idle");x(this,"hintTimer");x(this,"active",null);x(this,"lastLivery",-1);x(this,"lastLetter",!1);x(this,"matched",0);x(this,"unlocked",!1);x(this,"lastPreview");x(this,"lastPassage");x(this,"lastPassagePreview");x(this,"lastCity");x(this,"lastMinute",-1);x(this,"lastReport");x(this,"lastMode","");x(this,"lastHour",0);x(this,"announcement");x(this,"get",t=>this.root.querySelector("#"+t));x(this,"buttons",t=>Array.from(this.root.querySelectorAll(t)));x(this,"listen",(t,e,s)=>t.addEventListener(e,s,{signal:this.abort.signal}));x(this,"wake",()=>{this.root.hidden||(this.root.classList.remove("idle"),document.documentElement.classList.remove("no-pointer"),clearTimeout(this.idle),this.active||(this.idle=window.setTimeout(()=>{this.root.classList.add("idle"),document.documentElement.classList.add("no-pointer")},3e3)))});x(this,"routeSignature","");x(this,"lastWhite",0);x(this,"lastPier");this.state=e,this.changed=s,this.debug=i,this.root.className="hud",this.root.innerHTML=e3(),t.append(this.root);const o=(n,r)=>this.listen(this.get(n),"click",r);o("view",()=>this.changed("view")),o("photo",()=>this.changed("photo")),o("livery",()=>{this.syncLivery(),this.open("livery-panel")}),o("close-livery",()=>this.open(null));for(const n of this.buttons("[data-livery]"))this.listen(n,"click",()=>{this.debug.chooseLivery(n.dataset.livery)&&(this.syncLivery(),this.open(null))});o("clock",()=>this.open("speed-panel")),o("settings",()=>this.open("panel")),o("close-panel",()=>this.open(null)),o("close-speed",()=>this.open(null)),o("fullscreen",()=>void this.fullscreen()),this.listen(document,"fullscreenchange",()=>{this.get("fullscreen").innerHTML=Gt(document.fullscreenElement?"compact":"full")}),this.listen(window,"pointermove",this.wake),this.listen(window,"pointerdown",n=>{this.wake(),this.active&&n.target instanceof Element&&!n.target.closest(".popup,#clock,#settings,#debug,#livery")&&this.open(null)}),this.listen(window,"keydown",n=>{this.wake();const r=n;if(!this.root.hidden){if(r.key==="Escape"&&this.open(null),r.target instanceof HTMLElement&&(r.target.isContentEditable||r.target.matches("input,select,textarea"))){this.matched=0;return}this.unlocked||this.unlock(r),!r.repeat&&!r.ctrlKey&&!r.metaKey&&!r.altKey&&!this.active&&(["r","v"].includes(r.key.toLowerCase())&&this.changed("view"),r.key.toLowerCase()==="p"&&(r.preventDefault(),this.changed("photo"))),!r.repeat&&!r.ctrlKey&&!r.metaKey&&!r.altKey&&r.key.toLowerCase()==="f"&&this.fullscreen()}}),this.buttons("[data-tab]").forEach(n=>{this.listen(n,"click",()=>{const r=n.dataset.tab;for(const l of this.buttons("[data-tab]"))l.setAttribute("aria-pressed",String(n===l));this.get("journey").hidden=r!=="journey",this.get("graphics").hidden=r!=="graphics",this.get("space").hidden=r!=="space"})}),this.listen(window,"blur",()=>{this.matched=0}),this.listen(window,"pagehide",()=>{this.matched=0,this.get("debug-code").value="",this.get("code-error").hidden=!0,this.get("debug-entry").hidden=!hl(),this.unlocked&&(this.unlocked=!1,this.debug.trigger({kind:"auto"}),this.get("debug").hidden=!0,this.active==="debug-panel"&&this.open(null),this.get("hint").hidden=!0)}),this.bindDebug(),this.bindTime(),this.bindQuality(),this.bindJourney(),this.syncLivery(),this.sync(),this.wake()}unlock(t){if(t.repeat||t.key==="Shift")return;if(t.isComposing||t.ctrlKey||t.metaKey||t.altKey||t.key.length!==1){this.matched=0;return}const e=go.slice(0,this.matched)+t.key.toLowerCase();for(this.matched=e.length;this.matched>0&&!go.startsWith(e.slice(-this.matched));)this.matched--;this.matched===go.length&&this.enableDebug()}enableDebug(){this.unlocked=!0,this.matched=0,this.get("debug-entry").hidden=!0,this.get("debug").hidden=!1,this.message("已开启场景调试")}bindDebug(){const t=this.get("debug-entry"),e=this.get("debug-code"),s=this.get("code-error");if(t.hidden=!hl(),this.listen(e,"input",()=>{s.hidden=!0,e.removeAttribute("aria-invalid")}),this.listen(t,"submit",o=>{if(o.preventDefault(),e.value.trim().toLowerCase()!==go){s.hidden=!1,e.setAttribute("aria-invalid","true"),e.focus(),e.select();return}e.value="",e.removeAttribute("aria-invalid"),e.blur(),this.enableDebug(),this.syncDebug(),this.open("debug-panel"),this.get("debug-panel").scrollTop=0}),window.visualViewport&&!t.hidden){const o=()=>{const n=window.visualViewport,r=this.get("panel"),l=r.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&["text","number"].includes(document.activeElement.type);r.classList.toggle("editing",l),l&&(r.style.setProperty("--visible-height",n.height+"px"),r.style.setProperty("--visible-top",n.offsetTop+"px"),document.activeElement?.scrollIntoView({block:"nearest"}))};this.listen(window.visualViewport,"resize",o),this.listen(this.get("panel"),"focusin",o),this.listen(this.get("panel"),"focusout",()=>this.get("panel").classList.remove("editing"))}const i=o=>{if(!this.unlocked)return;(o.kind==="station"||o.kind==="wonder"||o.kind==="passage"||o.kind==="letter")&&this.announcement?.cancel();const n=this.debug.trigger(o);if(n){this.message(n);return}this.syncDebug(),this.open(null),o.kind==="passage"&&(this.lastPassage=void 0),o.kind==="preview"&&this.message("预览 · "+Rs[o.event].label),o.kind==="auto"&&this.message("已恢复当前时空设置")};this.listen(this.get("debug"),"click",()=>{this.unlocked&&(this.syncDebug(),this.open("debug-panel"))}),this.listen(this.get("close-debug"),"click",()=>this.open(null)),this.listen(this.get("debug-spawn"),"click",()=>{const o=this.get("debug-city").value,n=o==="random"||o==="abandoned"||o==="cat"||o==="umbrella"?o:Ee.find(r=>r.seed===Number(o))??"next";i({kind:"station",choice:n})});for(const o of this.buttons("[data-passage]"))this.listen(o,"click",()=>i({kind:"passage",scene:o.dataset.passage}));for(const o of this.buttons("[data-wonder]"))this.listen(o,"click",()=>i({kind:"wonder",site:o.dataset.wonder}));for(const o of this.buttons("[data-encounter]"))this.listen(o,"click",()=>i({kind:"encounter",scene:o.dataset.encounter}));for(const o of this.buttons("[data-train]"))this.listen(o,"click",()=>i({kind:"train",train:o.dataset.train}));for(const o of this.buttons("[data-scene]"))this.listen(o,"click",()=>i({kind:"preview",event:o.dataset.scene}));for(const o of this.buttons("[data-dream]"))this.listen(o,"click",()=>i({kind:"passage",scene:"ink",dream:o.dataset.dream}));this.listen(this.get("debug-letter"),"click",()=>i({kind:"letter"})),this.listen(this.get("debug-auto"),"click",()=>i({kind:"auto"}))}syncDebug(){this.lastCity=this.debug.nextCity,this.lastPreview=this.debug.preview,this.get("debug-next").textContent="预告站 · "+this.lastCity.name,this.lastPassagePreview=this.debug.previewPassage,this.get("debug-letter").setAttribute("aria-pressed",String(!!this.debug.letter));const t=this.debug.letter?"画家的来信":this.lastPreview?Rs[this.lastPreview].label:this.lastPassagePreview?bo[this.lastPassagePreview]:"";this.get("debug-auto").hidden=!t;const e=this.get("debug");e.classList.toggle("playing",!!t),e.title=t?"场景调试 · 正在预览"+t:"场景调试";for(const s of this.buttons("[data-passage]"))s.setAttribute("aria-pressed",String(s.dataset.passage===this.lastPassagePreview));e.setAttribute("aria-label",e.title);for(const s of this.buttons("[data-scene]"))s.setAttribute("aria-pressed",String(s.dataset.scene===this.lastPreview))}photo(t){this.open(null),this.root.hidden=t,t?(clearTimeout(this.idle),this.announcement?.cancel(),document.documentElement.classList.remove("no-pointer")):this.wake()}open(t){this.active=this.active===t?null:t,this.active==="panel"&&this.syncRoute(),this.get("panel").hidden=this.active!=="panel",this.get("speed-panel").hidden=this.active!=="speed-panel",this.get("debug-panel").hidden=this.active!=="debug-panel",this.get("livery-panel").hidden=this.active!=="livery-panel",this.get("livery").setAttribute("aria-expanded",String(this.active==="livery-panel")),this.get("debug").setAttribute("aria-expanded",String(this.active==="debug-panel")),this.get("settings").setAttribute("aria-expanded",String(this.active==="panel")),this.get("clock").setAttribute("aria-expanded",String(this.active==="speed-panel")),this.wake()}commit(t){this.lastMinute=-1,this.sync(),Qc(this.state),this.changed(t)}bindTime(){const t=n=>this.get(n),e=this.state,s=this.get("weatherPeriod");s.value=String(e.weatherPeriod),this.listen(s,"change",()=>{e.weatherPeriod=Number(s.value),this.commit("poll")}),this.listen(this.get("place"),"change",()=>{const n=Number(t("place").value);if(n<0){t("latitude").focus();return}e.place={...Zs[n]},this.commit("place")}),this.listen(this.get("coordinates"),"submit",n=>{n.preventDefault();const r=t("latitude").valueAsNumber,l=t("longitude").valueAsNumber,h=Zs.find(c=>c.lat===r&&c.lon===l);e.place=h?{...h}:{name:"自定义",lat:r,lon:l,tz:""},this.commit("place")}),this.listen(t("hour"),"input",()=>{e.manualHour=t("hour").valueAsNumber,this.lastHour=e.manualHour,this.commit("time")});const i=n=>{e.manualHour===null&&(e.rate!==1||n!==1)&&(e.manualHour=this.lastHour),e.rate=n,this.commit("rate")};this.listen(t("rate-track"),"input",()=>i(Km(t("rate-track").valueAsNumber)));const o=t("rate");this.listen(o,"change",()=>{const n=o.valueAsNumber;i(Number.isFinite(n)?Math.min(oi,Math.max(.5,Math.round(n*10)/10)):e.rate)}),this.listen(o,"keydown",n=>{n.key==="Enter"&&o.blur()}),this.listen(t("wind-manual"),"change",()=>{const n=this.lastReport??Dn(e.place),r=Nn(Ie(n,e.weather));e.wind=t("wind-manual").checked?{direction:Math.round(r.direction)%360,speed:Math.min(20,Math.round(r.speed*10)/10)}:null,this.commit("wind")});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"input",()=>{e.wind&&(e.wind.direction=t("wind-angle").valueAsNumber,e.wind.speed=t("wind-speed").valueAsNumber,this.updateBar(n),this.lastMinute=-1)});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"change",()=>this.commit("wind"));this.buttons("[data-rate]").forEach(n=>this.listen(n,"click",()=>{i(Number(n.dataset.rate))})),this.buttons("[data-mode]").forEach(n=>this.listen(n,"click",()=>{e.weather=n.dataset.mode,this.commit("weather")})),this.listen(this.get("sync-time"),"click",()=>{e.rate=1,e.manualHour=null,this.commit("time")}),this.listen(this.get("sync-weather"),"click",()=>{e.weather="auto",this.commit("weather")}),this.listen(this.get("restore"),"click",()=>{e.manualHour=null,e.rate=1,e.weather="auto",e.wind=null,this.commit("restore")})}syncLivery(){const t=this.debug.collection,e=!!this.debug.letter||Ut(this.debug.passage);this.lastLivery=t.revision,this.lastLetter=!!this.debug.letter,this.get("livery").classList.toggle("ink",t.selected==="ink"),this.get("livery").classList.toggle("starry",t.selected==="starry");for(const s of this.buttons("[data-livery]")){const i=s.dataset.livery,o=i==="starry"&&!t.unlocked||i==="ink"&&!t.inkUnlocked;s.disabled=o||e,s.setAttribute("aria-pressed",String(i===t.selected)),s.classList.toggle("sealed",o),this.get("mask-"+i).hidden=!o,this.get("coat-title-"+i).textContent=o?"未发现的涂装":Bi[i].name,this.get("coat-note-"+i).textContent=o?i==="ink"?this.debug.diary.visited?"晴昼江上，且候红鲤":"藏在一卷山水里":t.seen?"一封午后的来信":"藏在一片星空里":Bi[i].subtitle}this.get("livery-note").textContent=e?"演出结束后可更换涂装":t.persistent?`已收藏 ${1+Number(t.unlocked)+Number(t.inkUnlocked)} / 3　·　涂装会自动保存`:"本次选择仅在当前页面保留",this.syncView()}syncView(){const t=this.debug.capital||!!this.debug.letter||this.debug.passage==="starry",e=this.get("view");e.disabled=t,this.get("view-label").textContent=this.debug.capital?"随鲤入城":t?"跟随星光":"复位",e.title=t?"剧情结束后恢复原视角":"镜头复位 · R / 双击",e.setAttribute("aria-label",e.title)}syncRoute(){const t=this.debug.route.itinerary,e=t.seed+"/"+t.next.name;if(this.routeSignature===e)return;this.routeSignature=e;const s=nh(t.seed);this.get("route-code").textContent=s,this.get("replay-seed").placeholder=s;const i=t.order;this.get("next-stops").innerHTML=i.slice(0,3).map(o=>`<span>${o.name}</span>`).join(""),this.get("station-sequence").innerHTML=i.map(o=>`<li>${o.name}</li>`).join("")}bindJourney(){const t=this.get("stopAtStations");t.checked=this.state.stopAtStations,this.listen(t,"change",()=>{this.state.stopAtStations=t.checked,this.commit("journey")});const e=this.get("trackType");e.value=this.state.trackType,this.listen(e,"change",()=>{this.state.trackType=e.value,this.commit("journey")});const s=i=>{if(this.debug.capital)return this.message("长安画卷结束后可更换路线");this.debug.regenerate(this.state,i),this.get("replay-seed").value="",this.get("route-map").open=!1,this.announcement?.cancel(),this.syncRoute(),this.syncView(),this.message("已出发 · 下一站　"+this.debug.nextCity.name)};this.listen(this.get("regenerate"),"click",()=>s()),this.listen(this.get("seed-form"),"submit",i=>{i.preventDefault();const o=this.get("replay-seed").value.trim();/^[a-f0-9]{8}$/i.test(o)&&s(parseInt(o,16))}),this.syncRoute();for(const i of["stationFrequency","trafficFrequency","crowd"]){const o=this.get(i);o.value=String(this.state[i]),this.listen(o,"change",()=>{this.state[i]=Number(o.value),this.commit("journey")})}this.syncView()}bindQuality(){const t=this.state,e=t.quality,s=Object.keys(e),i=["adaptive","powerSave"],o=this.buttons("[data-preset]"),n=this.get("frameLimit"),r=()=>{const l=Yc(e);this.get("preset-name").textContent=l;for(const h of o)h.setAttribute("aria-pressed",String(h.dataset.preset===l));for(const h of s){const c=this.get(h);c.type==="checkbox"?c.checked=!!e[h]:c.value=String(e[h]),this.updateBar(h)}this.get("inkWeight").disabled=!e.outline,this.get("multisample").disabled=!e.antialias,this.get("fullReflection").disabled=!e.reflection&&!e.windowReflection;for(const h of i)this.get(h).checked=t[h];n.value=String(t.frameLimit)};for(const l of o)this.listen(l,"click",()=>{Object.assign(e,Oi[l.dataset.preset]),t.adaptive=t.powerSave=!1,r(),this.commit("quality")});this.listen(n,"change",()=>{t.frameLimit=Number(n.value),this.commit("quality")});for(const l of i){const h=this.get(l);this.listen(h,"change",()=>{t[l]=h.checked,this.commit("quality")})}for(const l of s){const h=this.get(l);h.type==="range"&&this.listen(h,"input",()=>this.updateBar(l)),this.listen(h,"change",()=>{Object.assign(e,{[l]:h.type==="checkbox"?h.checked:Number(h.value)}),r(),this.commit("quality")})}r()}performance(t,e,s,i){const o=Cl(this.state),n=[e.x+" × "+e.y,i===void 0?"测量中":Math.round(i)+" FPS"];o&&n.push("上限 "+o),this.state.powerSave&&n.push("省电"),this.state.adaptive&&n.push(s?"自动降低 "+s+" 级":"自动 · 原画质"),t.dpr<this.state.quality.dpr&&n.push("实际 "+t.dpr.toFixed(2)+"×"),this.get("performance").textContent=n.join(" · ")}updateBar(t){const e=this.get(t);if(e.type!=="range")return;const s=e.valueAsNumber,i=(s-Number(e.min))/(Number(e.max)-Number(e.min));e.style.setProperty("--progress",i*100+"%"),this.get(t+"-value").textContent=t==="hour"?Ya(s):t==="wind-angle"?ll(s)+" · "+s+"°":t==="wind-speed"?s.toFixed(1)+" m/s":t==="dpr"||t==="rate"||t==="inkWeight"?s.toFixed(1)+"×":t==="flora"||t==="particles"?Math.round(s*100)+"%":String(s)}sync(){const t=this.state,e=(s,i)=>{this.get(s).value=String(i)};e("place",Zs.findIndex(s=>s.lat===t.place.lat&&s.lon===t.place.lon)),e("latitude",t.place.lat),e("longitude",t.place.lon),e("rate",t.rate),e("rate-track",Math.round(1e4*Math.log(t.rate/.5)/$h)),this.updateBar("rate-track"),this.get("rate-track").setAttribute("aria-valuetext",rl(t.rate)),this.get("rate-track-value").textContent=this.get("multiplier").textContent=rl(t.rate),this.get("sync-time").setAttribute("aria-pressed",String(t.manualHour===null&&t.rate===1)),this.get("sync-weather").setAttribute("aria-pressed",String(t.weather==="auto")),this.get("wind-manual").checked=!!t.wind,this.get("wind-controls").hidden=!t.wind,t.wind&&(e("wind-angle",t.wind.direction),e("wind-speed",t.wind.speed),this.updateBar("wind-angle"),this.updateBar("wind-speed"));for(const s of this.buttons("[data-rate]"))s.setAttribute("aria-pressed",String(Number(s.dataset.rate)===t.rate));for(const s of this.buttons("[data-mode]"))s.setAttribute("aria-pressed",String(s.dataset.mode===t.weather))}inscription(){const t=this.debug.route.passage,e=t.age,s=this.get("ink-signature");let i=0,o=0,n="",r="";if(t.active==="ink"?e<24?(i=9,o=16,n="一川入墨",r="舟行山色里"):e<66?(i=31,o=38,n=ka[t.dream??"dragon"],r="江上奇观"):(i=76,o=82,n="归舟",r="青山送客来"):t.active==="changan"&&(e<34?(i=20,o=27,n="锦鲤入长安",r="一跃过龙门"):e<55?(i=39,o=45,n="长安",r="万户灯如昼"):(i=63,o=70,n="丹青游鱼",r="涂装已收藏")),!(!!n&&e>i&&e<o)){s.hidden||(s.hidden=!0);return}(s.hidden||s.dataset.text!==n)&&(s.hidden=!1,s.dataset.text=n,s.querySelector("b").textContent=n,s.querySelector("span").textContent=r);const h=S(0,1.46,Math.min(e-i,o-e));s.style.opacity=String(h),s.style.transform=`translateY(${Math.round((1-h)*-12)}px)`}tick(t,e,s=0){this.lastWhite!==s&&(this.get("impact").style.opacity=String(s),this.lastWhite=s),this.active==="panel"&&this.syncRoute(),(Ut(this.debug.passage)||Ut(this.lastPassage))&&this.inscription(),this.lastPassage!==this.debug.passage&&(this.debug.capital&&this.active&&this.open(null),this.syncLivery());const i=this.lastLetter!==!!this.debug.letter;(i||this.lastLivery!==this.debug.collection.revision)&&(i&&this.debug.letter&&(this.announcement?.cancel(),this.active&&this.open(null)),this.syncLivery(),this.lastMinute=-1),this.unlocked&&(i||this.lastCity!==this.debug.nextCity||this.lastPreview!==this.debug.preview||this.lastPassagePreview!==this.debug.previewPassage)&&this.syncDebug();const o=this.debug.passage,n=this.debug.letter;n&&n!==this.lastPier&&n.dwell>=0&&(this.lastPier=n,this.announce("画家的来信","无名站 · 午后停靠")),o&&this.lastPassage!==o&&this.announce("驶入 · "+bo[o],n?"画家的来信 · 星月镜海":Jm[o]),this.lastHour=t;const r=Math.floor(t*60);if(this.lastMinute===r&&this.lastReport===e&&this.lastMode===this.state.weather&&this.lastPassage===this.debug.passage)return;this.lastPassage=this.debug.passage,this.lastReport=e,this.lastMinute=r,this.lastMode=this.state.weather;const l=Ut(this.lastPassage)?Ie(e,this.debug.weatherKind):$l(this.lastPassage,Ie(e,this.debug.letter?"clear":this.state.weather)),h=l.kind,c=Nn(l,this.state.wind),u=this.state.wind?"手动":l.wind?"气象观测":"随天气变化";this.get("wind-report").textContent=u+" · "+(c.speed===0?"静风":ll(c.direction)+" · "+c.speed.toFixed(1)+" m/s"),this.get("weather-hint").textContent=h==="moderateSnow"||h==="heavySnow"?"持续降雪 20 秒后结冰，结冰后"+(h==="heavySnow"?" 20～40 秒":" 30～60 秒")+"逐渐积雪。":"大雨可能触发雷击、全屏白闪及短暂震动。",this.get("location").textContent=(this.lastPassage?bo[this.lastPassage]:this.state.place.name)+" · "+Io[h],this.get("clock-time").textContent=Ya(this.lastHour);const d=this.get("hour");d.matches(":active")||(d.value=String(Math.floor(t*60)/60)),this.updateBar("hour"),this.get("zone").textContent=e.tz||"按经度估算时区";const f=e.sunrise&&e.sunset?"  ·  日出 "+e.sunrise.slice(11,16)+"  日落 "+e.sunset.slice(11,16):"";this.get("forecast").textContent=e.offline?"离线天气 · "+Io[e.kind]+"  /  Open-Meteo":"Open-Meteo  ·  云量 "+Math.round(e.cloud*100)+"%"+f}pass(t,e=!1){this.announce((e?"到站 · ":"正在经过 · ")+t.name,oh[t.kind])}announce(t,e){this.get("arrival").textContent=t,this.get("district").textContent=e,this.announcement?.cancel(),this.announcement=this.get("notice").animate([{opacity:0,transform:"translate(-50%, 10px)",offset:0,easing:"ease-out"},{opacity:1,transform:"translate(-50%, 0)",offset:.34/2.8},{opacity:1,transform:"translate(-50%, 0)",offset:2.34/2.8,easing:"ease-in-out"},{opacity:0,transform:"translate(-50%, -7px)",offset:1}],{duration:2800,easing:"linear"})}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.message("当前宿主由系统控制全屏")}}message(t){const e=this.get("hint");e.textContent=t,e.hidden=!1,clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>e.hidden=!0,3e3)}dispose(){clearTimeout(this.idle),clearTimeout(this.hintTimer),this.announcement?.cancel(),this.abort.abort(),this.root.remove(),document.documentElement.classList.remove("no-pointer")}}class i3{constructor(){x(this,"level",0);x(this,"elapsed",0);x(this,"frames",0);x(this,"slow",0);x(this,"stable",0);x(this,"recoveryWindows",8);x(this,"sinceUpgrade",1/0)}reset(t){this.elapsed=this.frames=this.slow=this.stable=0,t&&(this.level=0,this.recoveryWindows=8,this.sinceUpgrade=1/0)}sample(t,e,s){if(t<=0||(this.elapsed+=t,this.frames++,this.elapsed<2))return;const i=this.frames/this.elapsed;return this.elapsed=this.frames=0,s&&(this.sinceUpgrade++,this.slow=i<e*.84?this.slow+1:0,this.stable=i>=e*.955?this.stable+1:0,this.slow>=2&&this.level<4?(this.sinceUpgrade<=4&&(this.recoveryWindows=Math.min(60,this.recoveryWindows*2)),this.level++,this.sinceUpgrade=1/0,this.reset(!1)):this.stable>=this.recoveryWindows&&this.level>0&&(this.level--,this.sinceUpgrade=0,this.reset(!1))),i}}function o3(a){const t=Jc(),e=new a0(t.place,t.weatherPeriod),s=new i3;let i=Xa(t,0),o,n=-1/0,r=0;const l=new s0,h=new ui(42,1,.11,650),c=new k1(h),u=window.matchMedia?.("(prefers-reduced-motion: reduce)"),d=new AbortController,f=window;let m=!1,p=!1,g=!1,y=!1,v=0,b=0,w=e.report.tz;function M(){o=void 0,w=e.report.tz,l.setHour(t.manualHour,w,e.report.offset)}M();function k(){const E=new Rc({alpha:!1,antialias:!1,powerPreference:"high-performance",stencil:!1});return E.domElement.setAttribute("aria-label","海上电车实时三维场景"),a.prepend(E.domElement),E.domElement.addEventListener("webglcontextlost",O=>{O.preventDefault(),E===z&&(g=!0,V(),R.message("图形上下文已暂停，正在等待恢复"))}),E.domElement.addEventListener("webglcontextrestored",()=>{E===z&&(g=!1,I(),V())}),E}const z=k();c.bind(z.domElement,d.signal);const A=z.getContext(),P=Math.min(z.capabilities.maxTextureSize,A.getParameter(A.MAX_RENDERBUFFER_SIZE)),T=new a2((E,O)=>R.pass(E,O),Hm,()=>new $m({name:"sea-scenery"}));T.configureJourney(t);const R=new s3(a,t,E=>{(E==="place"||E==="time"||E==="weather"||E==="restore")&&T.cancelPreview(),E==="place"&&e.setPlace(t.place),(E==="time"||E==="restore"||E==="place")&&M(),E==="poll"&&e.setPeriod(t.weatherPeriod),E==="journey"&&T.configureJourney(t),E==="view"&&c.reset(),E==="photo"&&L.enter(c.focal,T.capital),E==="quality"&&(s.reset(!0),I())},T),L=new Xm(a,E=>{R.photo(E),c.photo(E),T.palette.u.uLens.value.set(40,0,0,Number(E)),b=r=0,I()},I,B,()=>c.reset());function I(){const{width:E,height:O}=L.layout(Math.max(1,a.clientWidth),Math.max(1,a.clientHeight)),H=E/O;i=Xa(t,s.level);const G=i.antialias&&i.multisample?8388608:16777216;i.dpr=Math.min(i.dpr,P/Math.max(E,O),Math.sqrt(G/(E*O))),i.shadows=Math.min(i.shadows,P),i.reflection=Math.min(i.reflection,P,Math.floor(P*H)),i.windowReflection=Math.min(i.windowReflection,P);const it=T.palette.u.uViewport.value;(z.getPixelRatio()!==i.dpr||it.x!==Math.floor(E*i.dpr)||it.y!==Math.floor(O*i.dpr))&&z.setDrawingBufferSize(E,O,i.dpr),c.resize(E,O),T.configure(i,E,O),R.performance(i,it,s.level),s.reset(!1),r=0}function D(E){const O=c.update(E,T,!!u?.matches,L.focal),H=c.range;T.palette.u.uLens.value.set(H,L.softness,L.exposure,1),T.draw(z,h,O),L.distance(H)}async function B(E,O){if(g||Math.max(E,O)>P)throw new Error("输出超过显卡限制");let H;try{z.setDrawingBufferSize(E,O,1);const gt={...i,dpr:1,antialias:!0,multisample:i.multisample&&E*O<3686401,fullReflection:!0,reflection:Math.min(P,Math.floor(P*E/O),Math.max(i.reflection,960))};if(c.resize(E,O),T.configure(gt,E,O),D(0),A.drawingBufferWidth!==E||A.drawingBufferHeight!==O||A.isContextLost())throw new Error("渲染缓冲不足");H=new Promise(($,nt)=>z.domElement.toBlob(at=>at?$(at):nt(new Error("PNG 编码失败")),"image/png"))}finally{I(),b=0,g||D(0)}const G=await H,it=URL.createObjectURL(G),ht=document.createElement("a");ht.href=it,ht.download="海上电车-"+nh(T.worldSeed)+"-"+new Date().toISOString().replace(/[:-]/g,"").slice(0,15)+".png",document.body.append(ht),ht.click(),ht.remove(),setTimeout(()=>URL.revokeObjectURL(it),6e4)}function U(E){if(!p)return;const O=Cl(t);if(O&&E+.5<r){v=requestAnimationFrame(U);return}if(O){const nt=1e3/O;r=(r&&E-r<nt?r:E)+nt}const H=b===0?0:j((E-b)/1e3,0,1);if(b=E,L.active){D(H),v=requestAnimationFrame(U);return}w!==e.report.tz&&M();const G=l.tick(H,t.rate,w,e.report.offset);(!o||Math.abs(G.utc-n)>=1e3)&&(o=Ri(G.utc,t.place.lat,t.place.lon),n=G.utc);const it=Ie(e.report,t.weather);T.update(H,o,it,G.dateId,i,t.wind,G.hour,G.utc,t.rate);const ht=c.update(H,T,!!u?.matches);T.storm.shake(h),T.draw(z,h,ht),R.tick(G.hour,e.report,T.storm.white);const gt=s.level,$=s.sample(H,Math.min(O||60,60),t.adaptive);gt!==s.level&&I(),$!==void 0&&R.performance(i,T.palette.u.uViewport.value,s.level,$),v=requestAnimationFrame(U)}function V(){const E=!document.hidden&&!m&&!g&&!y;E||T.diary.flush(),E!==p&&(p=E,e.setActive(E),b=r=0,s.reset(!1),o=void 0,E?v=requestAnimationFrame(U):cancelAnimationFrame(v))}const Y=E=>{m=E,V()};f.wallpaperPropertyListener={setPaused:Y},f.livelyWallpaperPlaybackChanged=E=>{try{const O=typeof E=="string"?JSON.parse(E):E;typeof O?.IsPaused=="boolean"&&Y(O.IsPaused)}catch{}};const et={signal:d.signal};return window.addEventListener("resize",I,et),window.addEventListener("storage",E=>{E.key===En&&T.collection.refresh(),E.key===Fn&&T.diary.refresh()},et),document.addEventListener("visibilitychange",V,et),window.addEventListener("pagehide",()=>Y(!0),et),window.addEventListener("pageshow",E=>{E.persisted&&(L.active&&L.leave(),T.regenerate(t)),Y(!1)},et),I(),V(),()=>{y=!0,V(),d.abort(),delete f.wallpaperPropertyListener,delete f.livelyWallpaperPlaybackChanged,L.dispose(),R.dispose(),T.dispose(),z.dispose(),z.domElement.remove()}}const Go=document.querySelector("#app"),n3=Object.assign({"./assets/models/along.srm":Lc,"./assets/models/architecture.srm":Ic,"./assets/models/coast.srm":Ec,"./assets/models/crossing.srm":Dc,"./assets/models/harbor.srm":Nc,"./assets/models/ink.srm":Fc,"./assets/models/landscape.srm":Oc,"./assets/models/motorway.srm":Bc,"./assets/models/passengers.srm":Wc,"./assets/models/polar.srm":Uc,"./assets/models/reef.srm":qc,"./assets/models/starry.srm":Vc,"./assets/models/stations.srm":jc,"./assets/models/train.srm":Hc,"./assets/models/whale.srm":$c});async function a3(){const a=document.createElement("div");return a.className="departure",a.textContent="海上电车　·　准备发车",Go.append(a),await Promise.all(Object.entries(n3).map(async([t,e])=>{const s=await fetch(e);if(!s.ok||!s.body)throw new Error(t+" HTTP "+s.status);const i=await new Response(s.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();Yl(i,/\/(architecture|stations|coast|along)\.srm$/.test(t))})),a.remove(),o3(Go)}a3().then(a=>{}).catch(a=>{console.error(a),Go.classList.add("fatal"),Go.textContent="无法启动海上电车。请确认模型资源可访问，并使用支持 WebGL 2 的新版浏览器。"});
