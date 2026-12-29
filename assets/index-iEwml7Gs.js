var Ol=Object.defineProperty;var Bl=(r,t,e)=>t in r?Ol(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var g=(r,t,e)=>Bl(r,typeof t!="symbol"?t+"":t,e);import{V as R,E as Vs,C as Ye,M as zt,D as lo,R as dn,F as fn,a as Ft,b as J,O as pn,B as Vt,c as Kt,d as es,e as oi,I as ot,f as K,S as qs,g as Fs,Q as It,T as Ul,L as Wl,h as at,i as Hi,j as nr,k as Vl,l as ar,m as ht,n as Ce,o as tt,p as $i,q as De,r as Wt,s as ql,t as rr,U as lr,W as Ke,P as js,u as Te,N as Fo,v as ms,w as Re,G as U,x as ct,y as yi,z as Jt,A as fe,H as ss,J as mn,K as gn,X as pe,Y as wi,Z as vn,_ as hr,$ as Yt,a0 as Vn,a1 as jl,a2 as Hl,a3 as xn,a4 as me,a5 as $l,a6 as cr,a7 as Gl,a8 as yn,a9 as wn,aa as bn,ab as Xl,ac as Zl,ad as Oo,ae as ur,af as Yl,ag as ni,ah as dr,ai as Le,aj as li,ak as Kl,al as Jl,am as Ql,an as th,ao as eh,ap as sh,aq as fr,ar as ih,as as oh,at as nh,au as pr,av as Gi,aw as ah,ax as rh,ay as lh,az as hh,aA as mr,aB as ch,aC as uh,aD as dh,aE as fh,aF as ph,aG as mh,aH as gh,aI as gr,aJ as vh,aK as qn,aL as jn,aM as Hn,aN as $n,aO as Gn,aP as xh,aQ as yh,aR as wh}from"./three-CFQGrTku.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const bh=""+new URL("along-B71QpJ2P.srm",import.meta.url).href,Mh=""+new URL("architecture-DZ7ZMrct.srm",import.meta.url).href,kh=""+new URL("coast-8bZNFMii.srm",import.meta.url).href,Sh=""+new URL("crossing-BXyMYoMS.srm",import.meta.url).href,zh=""+new URL("harbor-CgNFOgOk.srm",import.meta.url).href,Ah=""+new URL("landscape-CerJw5xQ.srm",import.meta.url).href,Th=""+new URL("motorway-KS3ozpeF.srm",import.meta.url).href,Ph=""+new URL("passengers-BDHo7rMG.srm",import.meta.url).href,_h=""+new URL("polar-D_FO1KNl.srm",import.meta.url).href,Ch=""+new URL("reef-DnJUUAVz.srm",import.meta.url).href,Rh=""+new URL("starry-DLJgIksC.srm",import.meta.url).href,Lh=""+new URL("stations-BmatA7BX.srm",import.meta.url).href,Ih=""+new URL("train-B6S2KYFV.srm",import.meta.url).href,Eh=""+new URL("whale-NXKbkCZ1.srm",import.meta.url).href,Q=10.5,Mn=240*Q,kt=200,vr=["极低","低","中","高","极高","终极"],$=7.8,Zt=12.613,Xi=[{label:"高",min:15,max:30},{label:"中",min:30,max:60},{label:"低",min:60,max:120},{label:"极低",min:120,max:240}],Zi=[{label:"高",min:30,max:45},{label:"中",min:30,max:60},{label:"低",min:45,max:75},{label:"极低",min:60,max:120}],Os=1e4,hi=10,Tt=5.6,us=[2.696,8.955,15.171],_t=16.4,xr=.42,gt=_t+xr,Ht={yaw:80,pitch:.119,pivotAhead:1.5,pivotX:.652,pivotY:.581},Se=-24,Y=36,le=Y/2,Yi=8,Dh=[6,12,24],kn=18,Sn=3,Bs=2.5,yr=[0,512,1024,1536,2048,4096],Bo=[0,320,640,960,1280,1600,1920],wr=[0,256,384,512,768,1024,1536],br=[0,24,30,45,60,90,120],Mr=[10,30,60,300,900],Fi=5.58,Nh=.024,Fh=.085,kr="sea-railway.1",H=Math.PI*2,X=(r,t=0,e=1)=>Math.max(t,Math.min(r,e)),lt=(r,t)=>(r%t+t)%t,Lt=(r,t,e,s)=>r+(t-r)*(1-Math.exp(-e*s)),S=(r,t,e)=>{const s=X((e-r)/(t-r));return s*s*(3-2*s)};function ci(r){const{yaw:t,pitch:e,pivotAhead:s,pivotX:i,pivotY:o}=Ht,n=t*Math.PI/180,a=1/Math.hypot(1,e),l=2*gt+_t/2,c=1.515,h=c*Math.cos(n)+l*Math.sin(n),u=(l*Math.cos(n)-c*Math.sin(n))*a,d=Math.min(78,2*Math.atan(Math.tan(21*Math.PI/180)*(16/9)/r)*180/Math.PI),f=Math.tan(d*Math.PI/360),m=r*f,p=s*Math.sin(n),x=s*Math.cos(n)*a,y=2*i*m,v=h/y-u,b=(v+Math.sqrt(v*v-4*p*u/y))/2,w=(b-x)*a,M=.5-i-p/(2*m*b),k=.5-o-x*e/(2*f*b);return{distance:w,fov:d,offsetX:M,offsetY:k}}function Oh(r,t=0,e=1){const s=Math.PI/180,i=(Ht.yaw+t)*s,o=(59-t*.41)*s,n=i-(i+o)*e,a=Math.sin(Math.PI*e)**2,l=Math.max(14.7+4.8*(1-e),6.1/r),c=l+11.2*a,h=.166-.054*e,u=l*h+.84*a;function d(b,w){const M=Math.sin(b),k=Math.cos(b),z=Math.hypot(1,w),A=Math.min(-1.47*k,-.635*M)/(l*z+(1.47*M-.066)/z),P=((1.52*k+_t*.5*M)/(l*z+(_t*.5*k-1.52*M)/z)-A)/.655;return{width:P,offset:.155+A/P}}const f=d(i,.166),m=d(o,.112),p=(f.width+(m.width-f.width)*e)*l/c,x=2*Math.atan(p/(2*r))/s,y=-n*(n>=0?f.offset/i:m.offset/o),v=-.046+.043*e+X((r-1.78)*.18,0,.153);return{x:c*Math.sin(n),y:2.05+u,z:-c*Math.cos(n),fov:x,offsetX:y,offsetY:v}}function et(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const _s=24;function rs(r){const t=lt(r,Y)*_s/Y,e=Math.floor(t),s=i=>Fi-4*Fh*i*(_s-i)/_s**2;return s(e)+(s(e+1)-s(e))*(t-e)}const Cs=[{name:"丰沙尔",lat:32.65,lon:-16.91,tz:"Atlantic/Madeira"},{name:"镰仓",lat:35.319,lon:139.547,tz:"Asia/Tokyo"},{name:"青岛",lat:36.067,lon:120.383,tz:"Asia/Shanghai"},{name:"厦门",lat:24.479,lon:118.09,tz:"Asia/Shanghai"},{name:"大连",lat:38.914,lon:121.615,tz:"Asia/Shanghai"},{name:"香港",lat:22.3,lon:114.17,tz:"Asia/Hong_Kong"},{name:"花莲",lat:23.99,lon:121.612,tz:"Asia/Taipei"},{name:"新加坡",lat:1.29,lon:103.85,tz:"Asia/Singapore"},{name:"悉尼",lat:-33.86,lon:151.21,tz:"Australia/Sydney"},{name:"旧金山",lat:37.8,lon:-122.42,tz:"America/Los_Angeles"},{name:"雷克雅未克",lat:64.147,lon:-21.94,tz:"Atlantic/Reykjavik"}],Ki={auto:"实时",clear:"晴",cloudy:"多云",overcast:"阴",lightRain:"小雨",moderateRain:"中雨",heavyRain:"大雨",lightSnow:"小雪",moderateSnow:"中雪",heavySnow:"大雪"},gs={whale:{label:"蓝鲸跃水",seconds:5.2,hour:10,sky:"clear"},fireworks:{label:"夜空烟花",seconds:20,hour:22,sky:"clear"},rainbow:{label:"雨后彩虹",seconds:42,hour:10,sky:"clear"},fireflies:{label:"萤火虫",seconds:20,hour:21,sky:"clear"},sunrise:{label:"日出火烧云",seconds:18,hour:6,sky:"cloudy"},sunset:{label:"日落火烧云",seconds:18,hour:18,sky:"cloudy"},lightning:{label:"近海雷击",seconds:6,hour:16,sky:"heavyRain"}},ui={极低:{farDetail:0,windowReflection:0,cloudShadows:!1,highlights:!1,dpr:.5,antialias:!1,multisample:!1,outline:!1,inkWeight:.5,shadows:0,reflection:0,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:2,flora:0,particles:0},低:{farDetail:1,windowReflection:256,cloudShadows:!0,highlights:!1,dpr:.8,antialias:!0,multisample:!1,outline:!0,inkWeight:.8,shadows:512,reflection:320,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:3,flora:.5,particles:.5},中:{farDetail:2,windowReflection:512,cloudShadows:!0,highlights:!0,dpr:1,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:1536,reflection:640,fullReflection:!0,detail:1,cloudSegments:12,cloudCount:5,flora:1,particles:1},高:{farDetail:3,windowReflection:768,cloudShadows:!0,highlights:!0,dpr:1.5,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:2048,reflection:960,fullReflection:!0,detail:2,cloudSegments:12,cloudCount:6,flora:1.5,particles:1.5},极高:{farDetail:4,windowReflection:1024,cloudShadows:!0,highlights:!0,dpr:2.5,antialias:!0,multisample:!0,outline:!0,inkWeight:1.2,shadows:4096,reflection:1280,fullReflection:!0,detail:2,cloudSegments:24,cloudCount:7,flora:2,particles:2},终极:{farDetail:5,windowReflection:1536,cloudShadows:!0,highlights:!0,dpr:Sn,antialias:!0,multisample:!0,outline:!0,inkWeight:1.8,shadows:4096,reflection:1920,fullReflection:!0,detail:3,cloudSegments:24,cloudCount:Yi,flora:Bs,particles:Bs}};function Bh(r){return Object.keys(ui).find(t=>Object.keys(r).every(e=>ui[t][e]===r[e]))??"自定义"}const Sr={natural:"自然线路",straight:"全程直线",gentle:"舒缓微弯",sweeping:"大弯道",serpentine:"连续 S 弯"};function Uh(){return{place:{...Cs[0]},manualHour:null,weather:"auto",wind:null,rate:1,stopAtStations:!0,stationFrequency:1,trafficFrequency:1,crowd:1,closeView:!1,trackType:"natural",frameLimit:0,adaptive:!1,powerSave:!1,weatherPeriod:10,quality:{...ui.中,dpr:Math.round(X(globalThis.devicePixelRatio||1,1,1.5)*10)/10}}}function te(r,t,e,s){return typeof r=="number"&&Number.isFinite(r)?X(r,e,s):t}function Wh(){const r=Uh();try{const t=JSON.parse(localStorage.getItem(kr)||"{}"),e=t.place;if(e&&Number.isFinite(e.lat)&&Number.isFinite(e.lon)){const n=X(e.lat,-90,90),a=X(e.lon,-180,180);r.place=Cs.find(l=>l.lat===n&&l.lon===a)??{lat:n,lon:a,name:"自定义",tz:""}}t.manualHour!=null&&(r.manualHour=te(t.manualHour,12,0,24));const s=String(t.weather??"");s==="rain"?r.weather="moderateRain":s==="snow"?r.weather="moderateSnow":t.weather&&Object.hasOwn(Ki,t.weather)&&(r.weather=t.weather),t.wind&&Number.isFinite(t.wind.speed)&&Number.isFinite(t.wind.direction)&&(r.wind={speed:X(t.wind.speed,0,20),direction:lt(t.wind.direction,360)}),r.rate=te(t.rate,1,.5,Os),r.stopAtStations=t.stopAtStations!==!1,r.closeView=t.closeView===!0,t.trackType&&Object.hasOwn(Sr,t.trackType)&&(r.trackType=t.trackType),r.stationFrequency=Math.round(te(t.stationFrequency,1,0,Zi.length-1)),r.trafficFrequency=Math.round(te(t.trafficFrequency,1,0,Xi.length-1)),t.crowd!==void 0&&[0,.5,1,1.5].includes(t.crowd)&&(r.crowd=t.crowd),t.frameLimit!=null&&br.includes(t.frameLimit)&&(r.frameLimit=t.frameLimit),t.weatherPeriod!=null&&Mr.includes(t.weatherPeriod)&&(r.weatherPeriod=t.weatherPeriod),r.adaptive=t.adaptive===!0,r.powerSave=t.powerSave===!0;const i=t.quality,o=r.quality;if(i){o.dpr=te(i.dpr,o.dpr,.5,Sn),o.antialias=typeof i.antialias=="boolean"?i.antialias:o.antialias,o.multisample=typeof i.multisample=="boolean"?i.multisample:o.multisample,o.outline=typeof i.outline=="boolean"?i.outline:o.outline,o.inkWeight=te(i.inkWeight,1,.5,1.8),o.shadows=yr.includes(i.shadows)?i.shadows:o.shadows,o.reflection=Bo.includes(i.reflection)?i.reflection:o.reflection,o.fullReflection=i.fullReflection!==!1,o.windowReflection=wr.includes(i.windowReflection)?i.windowReflection:[0,256,512,768,1024,1024,1536][Bo.indexOf(o.reflection)],o.cloudShadows=typeof i.cloudShadows=="boolean"?i.cloudShadows:o.shadows>0,o.highlights=typeof i.highlights=="boolean"?i.highlights:o.reflection>=640,o.detail=Math.round(te(i.detail,o.detail,0,3));const n=o.detail===3?5:o.detail===2?o.shadows>=4096?4:3:o.detail===1?2:o.shadows?1:0;o.farDetail=Math.round(te(i.farDetail,n,0,vr.length-1));const a=te(i.cloudSegments,o.cloudSegments,6,28),l=Math.round(te(i.cloudCount,o.cloudCount,2,22));o.cloudSegments=a<10?6:a<20?12:24,o.cloudCount=a===8&&l===5?3:l<=Yi?l:Math.min(Yi,Math.round(2.5+l/4)),o.flora=te(i.flora,1,0,Bs),o.particles=te(i.particles,1,0,Bs)}}catch{}return r}function Vh(r){try{localStorage.setItem(kr,JSON.stringify(r))}catch{}}function zr(r){return r.powerSave?Math.min(30,r.frameLimit||30):r.frameLimit}function Xn(r,t){const e={...r.quality};return r.powerSave&&(e.dpr=Math.min(1,e.dpr),e.multisample=!1,e.fullReflection=!1,e.shadows=Math.min(512,e.shadows),e.reflection=Math.min(320,e.reflection),e.windowReflection=0,e.highlights=!1,e.detail=0,e.farDetail=0,e.cloudCount=Math.min(3,e.cloudCount),e.cloudSegments=6,e.flora=Math.min(.6,e.flora),e.particles=Math.min(.6,e.particles)),!r.adaptive||!t||(t>=1&&(e.fullReflection=!1,e.reflection=Math.min(e.reflection,640),e.windowReflection=Math.min(e.windowReflection,384),e.shadows=Math.min(e.shadows,1536),e.detail=Math.min(e.detail,1),e.farDetail=Math.min(e.farDetail,2)),t>=2&&(e.multisample=!1,e.reflection=Math.min(e.reflection,320),e.windowReflection=0,e.shadows=Math.min(e.shadows,512),e.particles*=.7,e.detail=0,e.farDetail=Math.min(e.farDetail,1)),t>=3&&(e.dpr=Math.min(e.dpr,Math.max(.7,Math.min(1.5,e.dpr*.75)))),t>=4&&(e.farDetail=0,e.reflection=e.shadows=0,e.cloudShadows=e.highlights=!1,e.dpr=Math.min(e.dpr,.8),e.cloudSegments=6,e.cloudCount=Math.min(e.cloudCount,3))),e}const di={classic:{name:"经典红白",number:"01",subtitle:"白瓷车身 · 朱红腰线"},starry:{name:"星月夜",number:"02",subtitle:"群青厚涂 · 金箔星轨"}},Uo="sea-railway.liveries.1";class qh{constructor(t=Math.random){g(this,"data",{seen:!1,misses:0,unlocked:!1,selected:"classic"});g(this,"revision",0);g(this,"persistent",!0);this.random=t,this.refresh()}refresh(){let t;try{t=localStorage.getItem(Uo)}catch{this.persistent=!1;return}if(!t)return;let e;try{e=JSON.parse(t)}catch{return}if(!e||typeof e!="object")return;const s=this.data,i=s.seen||e.seen===!0,o=s.unlocked||e.unlocked===!0,n=e.unlocked===!0&&(e.selected==="starry"||e.selected==="classic")?e.selected:s.selected,a=o?0:e.seen===!0&&typeof e.misses=="number"&&Number.isInteger(e.misses)?Math.min(19,Math.max(s.misses,e.misses)):s.misses;(s.seen!==i||s.unlocked!==o||s.selected!==n||s.misses!==a)&&(this.data={seen:i,unlocked:o,selected:n,misses:a},this.revision++)}save(){this.revision++;try{localStorage.setItem(Uo,JSON.stringify(this.data)),this.persistent=!0}catch{this.persistent=!1}}get selected(){return this.data.selected}get unlocked(){return this.data.unlocked}get seen(){return this.data.seen}get chance(){return this.data.seen&&!this.data.unlocked?(1+this.data.misses)*5:0}select(t){return!Object.hasOwn(di,t)||t==="starry"&&!this.unlocked?!1:(t!==this.selected&&(this.data.selected=t,this.save()),!0)}completeNight(){this.seen||(this.refresh(),!this.seen&&(this.data.seen=!0,this.save()))}draw(t,e,s){return this.unlocked||e!=="day"||s!=="clear"||!(t>=14&&t<18)||(this.refresh(),!this.chance)?!1:this.random()*100<this.chance?!0:(this.data.misses=Math.min(19,this.data.misses+1),this.save(),!1)}completeLetter(){this.unlocked||(this.refresh(),!this.unlocked&&(this.data.unlocked=!0,this.data.selected="starry",this.data.misses=0,this.save()))}}const as=Math.PI/180,Et=r=>Math.sin(r*as),Ee=r=>Math.cos(r*as);function Ji(r,t,e){const s=(r/864e5-10957.5)/36525,i=lt(280.46646+s*(36000.76983+3032e-7*s),360),o=357.52911+s*(35999.05029-1537e-7*s),n=.016708634-s*(42037e-9+1267e-10*s),a=Et(o)*(1.914602-s*(.004817+14e-6*s))+Et(2*o)*(.019993-101e-6*s)+Et(3*o)*289e-6,l=125.04-1934.136*s,c=i+a-.00569-.00478*Et(l),h=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Ee(l),u=Math.asin(Et(h)*Et(c))/as,d=Math.tan(h*as/2)**2,f=4/as*(d*Et(2*i)-2*n*Et(o)+4*n*d*Et(o)*Ee(2*i)-.5*d*d*Et(4*i)-1.25*n*n*Et(2*o)),m=lt(r/6e4+f+4*e,1440)/4-180,p=X(Et(t)*Et(u)+Ee(t)*Ee(u)*Ee(m),-1,1),x=-Ee(u)*Et(m),y=Ee(t)*Et(u)-Et(t)*Ee(u)*Ee(m),v=Math.asin(p)/as,b=lt(Math.atan2(x,y)/as,360),w=v<-6?"night":v>8?"day":m<0?"sunrise":"sunset";return{elevation:v,azimuth:b,phase:w,day:S(-7,9,v),twilight:S(-9,-1,v)*(1-S(2,13,v)),x,y:p,z:-y}}const Zn=new Map;function Ti(r,t,e){if(!t)return e;try{let s=Zn.get(t);s||(s=new Intl.DateTimeFormat("en-GB",{timeZone:t,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),Zn.set(t,s));const i=Object.fromEntries(s.formatToParts(r).map(n=>[n.type,Number(n.value)])),o=Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second);return Math.round(o/1e3-Math.floor(r/1e3))}catch{return e}}function jh(r,t){return lt(r/1e3+t,86400)/3600}function Yn(r){const t=lt(Math.floor(r*60+1e-7),1440);return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,"0")).join(":")}class Hh{constructor(){g(this,"virtualUTC",null);g(this,"minute",-1);g(this,"lastZone","");g(this,"offset",0)}setHour(t,e,s,i=Date.now()){if(this.minute=-1,t===null){this.virtualUTC=null;return}const n=Math.floor((i+Ti(i,e,s)*1e3)/864e5)*864e5+t*36e5,a=n-Ti(n,e,s)*1e3;this.virtualUTC=n-Ti(a,e,s)*1e3}tick(t,e,s,i,o=Date.now()){this.virtualUTC===null&&e!==1&&(this.virtualUTC=o),this.virtualUTC!==null&&(this.virtualUTC+=t*e*1e3);const n=this.virtualUTC??o,a=Math.floor(n/6e4);return(a!==this.minute||this.lastZone!==s||!s)&&(this.minute=a,this.lastZone=s,this.offset=Ti(n,s,i)),{utc:n,hour:jh(n,this.offset),dateId:Math.floor((n+this.offset*1e3)/864e5)}}}const Ar={lightRain:[.25,0],moderateRain:[.6,0],heavyRain:[1,0],lightSnow:[0,.25],moderateSnow:[0,.6],heavySnow:[0,1]};function $h(r,t){const s=Math.max(r.precipitation,r.rain+r.showers,0)*3600/(r.interval&&r.interval>0?r.interval:3600),i=r.weather_code,o=s>0?+(s>=(t?.5:2.5))+ +(s>=(t?1.5:7.5)):[55,65,67,75,82,86,95,96,99].includes(i)?2:[53,57,63,73,81].includes(i)?1:0;return t?["lightSnow","moderateSnow","heavySnow"][o]:["lightRain","moderateRain","heavyRain"][o]}function Gh(r){const t=r.current;if(![t?.weather_code,t?.cloud_cover,t?.precipitation,t?.rain,t?.showers,t?.is_day,r.utc_offset_seconds].every(Number.isFinite)||!r.timezone)throw new Error("气象数据不完整");const s=t.weather_code,i=s>=71&&s<=77||s===85||s===86,n=s>=51||Math.max(t.rain,t.showers,t.precipitation)>0||i?$h(t,i):null,[a,l]=n?Ar[n]:[0,0],c=X(t.cloud_cover/100);return{kind:n||(s>=3||c>=.83?"overcast":s===2||c>.32?"cloudy":"clear"),cloud:c,code:s,wet:a,snow:l,wind:typeof t.wind_speed_10m=="number"&&Number.isFinite(t.wind_speed_10m)&&typeof t.wind_direction_10m=="number"&&Number.isFinite(t.wind_direction_10m)?{speed:X(t.wind_speed_10m,0,32),direction:lt(t.wind_direction_10m,360)}:void 0,isDay:t.is_day===1,sunrise:r.daily?.sunrise?.[0]??"",sunset:r.daily?.sunset?.[0]??"",tz:r.timezone,offset:r.utc_offset_seconds,offline:!1}}function Wo(r){return{kind:"cloudy",cloud:.48,wet:0,snow:0,code:2,sunrise:"",sunset:"",isDay:null,tz:r.tz,offset:Math.round(r.lon/15)*3600,offline:!0}}function Ze(r,t){if(t==="auto")return r;const[e,s]=t==="clear"||t==="cloudy"||t==="overcast"?[0,0]:Ar[t],i=t==="clear"?.21:t==="cloudy"?.56:t==="overcast"?.93:.8+.2*(e+s);return{...r,kind:t,cloud:i,wet:e,snow:s,wind:void 0}}const Xh={clear:{speed:2.9,direction:58},cloudy:{speed:4.8,direction:47},overcast:{speed:6.2,direction:35},lightRain:{speed:4.4,direction:67},moderateRain:{speed:7.6,direction:55},heavyRain:{speed:12.6,direction:42},lightSnow:{speed:2.4,direction:332},moderateSnow:{speed:4.8,direction:348},heavySnow:{speed:8.2,direction:18}};function Vo(r,t=null){return t??r.wind??Xh[r.kind]}class Zh{constructor(t,e=10){g(this,"timer");g(this,"request");g(this,"active",!1);g(this,"report");this.place=t,this.period=e,this.report=Wo(t)}setPeriod(t){this.period!==t&&(this.period=t,this.active&&(clearInterval(this.timer),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}setPlace(t){this.place=t,this.report=Wo(t),this.setActive(this.active,!0)}setActive(t,e=!1){t===this.active&&!e||(this.active=t,clearInterval(this.timer),this.request?.abort(),this.request=void 0,t&&(this.poll(),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}async poll(){if(!this.active||this.request)return;const t=new AbortController;this.request=t;const e=new URLSearchParams({latitude:String(this.place.lat),longitude:String(this.place.lon),current:"weather_code,cloud_cover,precipitation,rain,showers,is_day,wind_speed_10m,wind_direction_10m",wind_speed_unit:"ms",daily:"sunrise,sunset",timezone:"auto",forecast_days:"1"}),s=window.setTimeout(()=>t.abort(),8e3);try{const i=await fetch("https://api.open-meteo.com/v1/forecast?"+e,{signal:t.signal,cache:"no-store",credentials:"omit"});if(!i.ok)throw new Error(String(i.status));const o=Gh(await i.json());this.request===t&&!t.signal.aborted&&(this.report=o)}catch{this.request===t&&(this.report={...this.report,offline:!0})}finally{clearTimeout(s),this.request===t&&(this.request=void 0)}}}const Xe=6,Kn=Q*Xe*.5;class qo{constructor(t=Q,e=Xe,s=hi,i=!0){g(this,"rampDistance");g(this,"travel",0);g(this,"runningSeconds",0);g(this,"speed",1);g(this,"acceleration",0);g(this,"phase","cruising");g(this,"elapsed",0);g(this,"target",1/0);g(this,"start",0);g(this,"booked",!1);g(this,"hold",0);this.cruise=t,this.ramp=e,this.dwellTime=s,this.service=i,this.rampDistance=t*e*.5}get occupied(){return this.target<1/0}get phaseSeconds(){return this.elapsed}get stopping(){return this.booked&&this.occupied}get dwell(){return this.phase==="dwell"?this.elapsed:-1}get regularStop(){return this.service&&this.hold===this.dwellTime}get doors(){return this.regularStop?S(.48,1.61,this.dwell)*(1-S(8.26,9.42,this.dwell)):0}get bridge(){return this.regularStop?S(.12,.63,this.dwell)*(1-S(9.4,9.9,this.dwell)):0}reset(){this.target=1/0,this.phase="cruising",this.speed=1,this.elapsed=this.acceleration=0,this.booked=!1}book(t,e,s=this.dwellTime){this.hold=s,this.target=t+(e?Tt:0),this.booked=e}revise(t,e){this.phase==="cruising"&&this.occupied&&(!e||t+Tt-this.travel>=this.rampDistance)&&this.book(t,e)}advance(t){let e,s=t;for(;t>1e-9;){if(this.phase==="cruising"){const n=this.target-(this.booked?this.rampDistance:0),a=Math.max(0,(n-this.travel)/this.cruise);if(a>t){this.travel+=t*this.cruise;break}if(t-=a,this.travel=n,!this.booked){e={at:n,stopped:!1},this.target=1/0;continue}this.start=n,this.phase="braking",this.elapsed=0;continue}const i=this.phase==="dwell"?this.hold:this.ramp,o=Math.min(t,i-this.elapsed);if(this.phase==="dwell"&&(s-=o),this.elapsed+=o,t-=o,this.phase!=="dwell"){const n=this.elapsed/this.ramp,a=this.phase==="braking"?1:-1;this.speed=.5+.5*a*Math.cos(Math.PI*n),this.acceleration=-a*Math.sin(Math.PI*n),this.travel=this.start+this.rampDistance*(n+a*Math.sin(Math.PI*n)/Math.PI)}if(this.elapsed<i-1e-9)break;this.elapsed=this.acceleration=0,this.phase==="braking"?(this.start=this.travel=this.target,this.target=1/0,this.phase="dwell",this.speed=0,e={at:this.travel,stopped:!0}):this.phase==="dwell"?this.phase="departing":(this.speed=1,this.phase="cruising")}return this.runningSeconds+=s,e}}const Pt=15,Be=30,fi=new R(1.495,3.398,1.806),Me=new R(-4.94,2.422,-2.81),zn=new Vs(-.089,-2.219,0,"YXZ"),ls=2.128,hs=1.362,jo=new R(.092*ls,.343*hs,.028),Tr=jo.clone().applyEuler(zn).add(Me);Tr.z+=Tt;const Yh=new Ye([Tr,new R(-5.78,3.31,3.48),new R(-5.11,3.86,5.36),new R(-3.73,3.58,1.78),new R(-3.34,2.69,-2.62),new R(-.57,2.97,-4.22),new R(2.95,3.63,-2.58),new R(4.52,4.26,3.52),new R(4.75,5.33,10.83),new R(2.57,7.53,15.41),new R(-2.73,7.51,13.76),new R(-4.18,4.89,7.2),new R(-3.35,3.07,.15),new R(.36,2.48,-2.11),new R(2.61,3.66,-.38),fi],!1,"centripetal");function Rs(r,t){const e=X(r,0,Pt),s=e<1?e*e*(2-e):e>14?15-(15-e)**2*(2-(15-e)):e;return Yh.getPoint(s/Pt,t)}class Kh{constructor(t,e,s){g(this,"star",new R);g(this,"anchor");g(this,"shoreZ");g(this,"approach",0);g(this,"dwell",-1);g(this,"flight",-1);g(this,"age",-1);this.motion=t,this.replay=s,this.anchor=e,this.shoreZ=t.travel-e}get inPainting(){return this.age>=0}get nightStart(){return this.anchor+Tt+(Pt-Xe*.5)*Q}get timeToNight(){return(this.anchor+Tt-this.motion.travel)/Q+Xe*.5+Pt}update(t,e,s){const i=this.motion;this.shoreZ=i.travel-this.anchor,this.age=s?e:-1,this.dwell=i.dwell,this.approach=i.phase==="braking"?S(3.45,5.99,i.phaseSeconds):i.phase==="dwell"||t<=Pt+1e-5?1:0,this.flight=s?Pt+e:i.phase==="departing"||i.phase==="cruising"&&t<Pt?Math.max(0,Pt-t):-1,Rs(this.flight,this.star),this.flight<0&&(this.star.z+=this.shoreZ-Tt)}}const Jh=new Ye([[-10.2,3.67,-1.87],[-10.78,3.83,-1.62],[-11.64,4.47,-.34],[-11.21,4.03,-3.91],[-8.77,3.81,-8.84],[-2.47,3.68,-12.64],[4.81,3.93,-11.14],[10.89,5.72,-5.2],[14.58,9.45,6.02],[10.86,14.28,20.34],[-3.49,15.72,23.62],[-13.34,11.4,11.84],[-10.21,6.17,-5.67],[-.83,3.77,-12.26],[7.93,4.55,-7.59],[10.34,4.07,-2.71]].map(([r,t,e])=>new R(r,t,e)),!1,"centripetal"),ee=zt.lerp;class Qh{constructor(){g(this,"eye",new R);g(this,"aim",new R);g(this,"sight",new R);g(this,"station",new R);g(this,"from",new R);g(this,"width",0);g(this,"dx",0);g(this,"dy",0)}arrive(t,e,s,i,o){if(t.flight>=0||t.dwell>=0||o<=0||t.approach>=1)return s;const n=S(.006,.306,o),a=Math.atan2(e.x,-e.z),l=ee(17.64,13.23,S(.12,.55,o));this.from.set(l*Math.sin(a),4.22+.233*Math.cos(Math.PI*o),-l*Math.cos(a)),e.lerp(this.from,n);const c=Math.max(11.93,5.21*i);return ee(s,Math.min(77,Math.atan(c/(2*l*i))*360/Math.PI),n)}stationView(t,e){const s=Math.max(0,t.dwell),i=S(.24,5.62,s)*(1-S(7.16,10,s))*(e?.44:1);this.eye.set(-10.2+2.18*i,3.67-.606*i,-1.87+2.11*i),this.aim.set(Me.x+.93-.831*i,Me.y-.131+.109*i,Me.z+t.shoreZ-.714+.69*i),this.width=8.75-4.79*i}flightView(t,e){const s=t.flight;Jh.getPoint(s/Pt,this.eye);const i=S(0,1.42,s)*(1-S(13.23,15,s)),o=S(12.96,15,s);if(this.aim.set(t.star.x*.664,.638+t.star.y*.685,t.star.z*.88+.564),this.station.set(Me.x+.93,Me.y-.131,Me.z+Tt-.714),this.aim.lerp(this.station,1-S(0,1.42,s)),this.aim.lerp(this.sight.set(1.34,3.14,1.862),o),this.width=8.75+4.34*i+6.82*S(6.2,9.55,s)*(1-S(10.1,12.8,s)),e){const n=ee(-1.26,1.26,S(.25,14.38,s));this.eye.lerp(this.from.set(17.77*Math.sin(n),5.09,-17.77*Math.cos(n)+2),i),this.aim.lerp(this.sight.set(0,3.19,5.46),.57*i),this.width+=11*i}}nightView(t,e){const s=S(.27,18.75,t),i=S(.18,8.76,t),o=S(12.31,21.89,t),n=i*(1-o),a=56.9+3.2*S(18.75,27.4,t),l=ee(10.34,a,s)+n*3.67;this.eye.set(l,ee(4.07,8.29,s)+n*.62,ee(-2.71,-11.46,s)+10.05*n),this.aim.set(1.34*(1-i),ee(3.14,2.07,i),ee(1.862,-1.5,o)+10.56*n),this.dx=-.207*o,this.dy=-ee(.112,.166,o)*i*Math.min(1,.68*e+.27),this.width=ee(8.75,1.48*a,s)+5.82*n}frame(t,e,s,i,o){const n=t.approach*(1-S(Be-6,Be,t.age));this.dx=this.dy=0,t.inPainting?this.nightView(t.age,i):t.flight>=0?this.flightView(t,o):this.stationView(t,o),t.flight<0&&(this.width=Math.max(2.031*i,this.width));const a=this.eye.distanceTo(this.aim),l=this.width/(2*i*Math.tan(38.5*Math.PI/180));if(a<l){const h=ee(.48,1,S(6,18,t.age));this.eye.sub(this.aim).multiplyScalar(ee(1,l/a,h)).add(this.aim)}const c=X(Math.atan(this.width/(2*i*this.eye.distanceTo(this.aim)))*360/Math.PI,16,77);return e.lerp(this.eye,n),s.lerp(this.aim,n),{k:n,fov:c,dx:this.dx,dy:this.dy}}}const Ho=252,Ne=432,uo=2*Ne+1,Pr=Math.PI/180,Jn=2*Pr;function cs(){return{x:0,z:0,yaw:0,bank:0}}function tc(r,t,e){const s=et(r^Math.imul(t,2654435761)^1361172137),i=s(),o=e==="natural"?i<.6?"straight":i<.92?"gentle":i<.99?"sweeping":"serpentine":e,n=s()<.5?-1:1,a=o==="straight"?0:o==="gentle"?4+s()*10:o==="sweeping"?30+s()*25:14+s()*11;return{shape:o,turn:a*Pr*n,ramp:.17+.1*s()}}function ec(r,t){if(!r.turn)return 0;const e=r.shape==="serpentine",s=e?t<.5?2:-2:1;e&&(t=t*2%1);const i=S(0,r.ramp,Math.min(t,1-t));return s*r.turn*i/((1-r.ramp)*Ho)}class fo{constructor(t,e){g(this,"cache",new Map);this.seed=t,this.type=e}sample(t){const e=(t+Ho*.5)/Ho,s=Math.floor(e);let i=this.cache.get(s);return i||(i=tc(this.seed,s,this.type),this.cache.size>=12&&this.cache.delete(this.cache.keys().next().value),this.cache.set(s,i)),ec(i,e-s)}}const An=`
uniform highp sampler2D uRoute;
uniform float uBent;
vec4 trackAt(float z){
  float p=clamp(z+${Ne}.,0.,${2*Ne-1}.999);
  int i=int(p);
  return mix(texelFetch(uRoute,ivec2(i,0),0),texelFetch(uRoute,ivec2(i+1,0),0),fract(p));
}
mat2 railTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,-s,s,c);
}
vec3 railWarp(vec3 p,vec4 path){
  vec2 q=path.xy+railTurn(path.z)*vec2(p.x,0.);
  return vec3(q.x,p.y+path.w*(p.x-step(3.9,p.x)*${$.toFixed(3)}),q.y);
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
`;class sc{constructor(t,e="natural"){g(this,"data",new Float32Array(uo*4));g(this,"texture",new lo(this.data,uo,1,dn,fn));g(this,"field");g(this,"previous");g(this,"blend",1);g(this,"strength",1);g(this,"held",new Map);g(this,"point",cs());g(this,"front",cs());g(this,"rear",cs());g(this,"lastTravel",NaN);g(this,"changed",!0);g(this,"bent",!1);this.seed=t,this.field=new fo(t,e),this.texture.name="双线弧长 · 横移 / 纵移 / 切线角 / 超高",this.texture.needsUpdate=!0,this.update(0,0,[],1)}get mode(){return this.field.type}setMode(t,e=!1){t!==this.field.type&&(this.previous=e?void 0:this.field,this.field=new fo(this.seed,t),this.blend=Number(e),this.changed=!0)}reset(t){this.seed=t,this.field=new fo(t,this.mode),this.held.clear(),this.previous=void 0,this.strength=this.blend=1,this.changed=!0,this.lastTravel=NaN}update(t,e,s,i,o=!1){let n=!1;for(const f of s)Math.abs(f-e)>Ne+130||this.held.has(f)||(this.held.set(f,o||Math.abs(f-e)<95?1:0),n=!0);for(const[f,m]of this.held)e-f>Ne+130||f-e>117&&!s.includes(f)?(this.held.delete(f),n=!0):m<1&&(this.held.set(f,Math.min(1,m+t/1.8)),n=!0);if(this.previous&&(this.blend=Math.min(1,this.blend+t/3.2),this.blend===1&&(this.previous=void 0),n=!0),this.strength!==i&&(this.strength=o?i:Lt(this.strength,i,2.4,t),Math.abs(this.strength-i)<5e-4&&(this.strength=i),n=!0),!this.changed&&!n&&this.lastTravel===e)return;this.lastTravel=e,this.changed=!1;const a=this.data,l=S(0,1,this.blend),c=this.bent;this.bent=!1;const h=f=>{if(!this.strength)return 0;const m=e-f;let p=this.field.sample(m);if(this.previous&&(p=zt.lerp(this.previous.sample(m),p,l)),!p)return 0;for(const[x,y]of this.held)p*=1-S(0,1,y)*(1-S(75,100,Math.abs(m-x)));return p*this.strength},u=f=>X(-f*Q*Q/9.81,-Jn,Jn),d=h(0);a[Ne*4+3]=u(d);for(const f of[-1,1]){let m=0,p=0,x=0,y=d;for(let v=1;v<=Ne;v++){const b=(Ne+f*v)*4,w=h(f*v);let M=f*.5*(y+w);x*M>0&&(M*=1-S(1.08,1.35,Math.abs(x))),m+=f*Math.sin(x+M*.5),p+=f*Math.cos(x+M*.5),x+=M,a[b]=m,a[b+1]=p,a[b+2]=x,a[b+3]=u(w),w!==0&&(this.bent=!0),y=w}}(this.bent||c||this.texture.version===1)&&(this.texture.needsUpdate=!0)}sample(t,e=0,s=cs()){const i=X(t+Ne,0,uo-1.00001),o=Math.floor(i)*4,n=i%1,a=this.data,l=s.yaw=a[o+2]+(a[o+6]-a[o+2])*n;return s.bank=a[o+3]+(a[o+7]-a[o+3])*n,s.x=a[o]+(a[o+4]-a[o])*n+e*Math.cos(l),s.z=a[o+1]+(a[o+5]-a[o+1])*n-e*Math.sin(l),s}mount(t,e,s=0,i=0,o=0,n=0){const a=this.sample(e,s,this.point);t.position.x=a.x-n,t.position.z=a.z-o,t.rotation.y=a.yaw+i}offsetZ(t,e,s){if(!s||!this.bent)return t+e;const i=t+e-s*this.sample(t,0,this.point).yaw;let o=t+e;for(let n=0;n<3;n++)o=i+s*this.sample(o,0,this.point).yaw;return o}alignCar(t,e,s,i){const o=i?$:0,n=i?-1:1,a=e*gt+_t*.5,l=this.offsetZ(s,n*(a-5.3875),o),c=this.offsetZ(s,n*(a+5.3875),o),h=this.sample(l,o,this.front),u=this.sample(c,o,this.rear),d=Math.atan2(n*(u.x-h.x),n*(u.z-h.z)),f=n*(h.bank+u.bank)*.5,m=_t*.5*t.scale.z;return t.position.set(n*((h.x+u.x)*.5-o)-Math.sin(d)*m,0,n*((h.z+u.z)*.5-s)-Math.cos(d)*m),t.rotation.set(0,d,f,"YXZ"),t.updateMatrix(),f}alignLink(t,e,s,i){const o=i?$:0,n=i?-1:1,a=this.offsetZ(s,n*e*gt,o),l=this.sample(a,o,this.point);t.position.set(n*(l.x-o),0,n*(l.z-s)),t.rotation.set(0,l.yaw,n*l.bank,"YXZ")}dispose(){this.texture.dispose()}}const ic=`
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
`,oc=`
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
`,bi=`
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
`,nc=`
${bi}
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
`,Pe=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(r=>new Ft(...r)),Qi=Ht.yaw*Math.PI/180,$o=new R(-Math.sin(Qi),0,Math.cos(Qi)),ac=new R(-Math.cos(Qi),0,-Math.sin(Qi));function Go(r,t,e,s=new R){return s.copy($o).addScaledVector(ac,(t-.622)*r.x),s.y=(.544-e)*r.y,s.normalize()}function _r(r){const t=Math.min(68,Math.max(37,ci(r.x/r.y).distance*1.105));return new R(-$o.x*t,2.059+.111*t,-1.5-$o.z*t)}function rc(r,t,e){const s=Math.min(Math.tan(77*Math.PI/360),.724/r);t.set(s*2*r,s*2),Go(t,Pe[0].x,Pe[0].y,e)}const lc=.34,hc=1.07,Cr=`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,${lc},${hc});
}
`,Rr=`
uniform vec2 uChart;
${Cr}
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
`,Lr=`
${Rr}
uniform vec4 uOrbs[${Pe.length}];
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
  for(int i=0;i<${Pe.length};i++){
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
}`,Tn=`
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
`,cc=`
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
`,uc=new pn(-1,1,1,-1,0,1);class dc extends Vt{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const fc=new dc;class pi{constructor(t){this._mesh=new J(fc,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uc)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const Gs=new R;function se(r,t,e,s,i,o){const n=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;Gs.copy(t),Gs[s]=0,Gs.normalize();const c=.5*n/(n+a),h=1-Gs.angleTo(r)/l;return Math.sign(Gs[e])===1?h*c:a/(n+a)+c+c*(1-h)}class Pn extends es{constructor(t=1,e=1,s=1,i=2,o=.1){const n=i*2+1;if(o=Math.min(t/2,e/2,s/2,o),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:o},n===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new R,c=new R,h=new R(t,e,s).divideScalar(2).subScalar(o),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,p=new R,x=.5/n;for(let y=0,v=0;y<u.length;y+=3,v+=2)switch(l.fromArray(u,y),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[y+0]=h.x*Math.sign(l.x)+c.x*o,u[y+1]=h.y*Math.sign(l.y)+c.y*o,u[y+2]=h.z*Math.sign(l.z)+c.z*o,d[y+0]=c.x,d[y+1]=c.y,d[y+2]=c.z,Math.floor(y/m)){case 0:p.set(1,0,0),f[v+0]=se(p,c,"z","y",o,s),f[v+1]=1-se(p,c,"y","z",o,e);break;case 1:p.set(-1,0,0),f[v+0]=1-se(p,c,"z","y",o,s),f[v+1]=1-se(p,c,"y","z",o,e);break;case 2:p.set(0,1,0),f[v+0]=1-se(p,c,"x","z",o,t),f[v+1]=se(p,c,"z","x",o,s);break;case 3:p.set(0,-1,0),f[v+0]=1-se(p,c,"x","z",o,t),f[v+1]=1-se(p,c,"z","x",o,s);break;case 4:p.set(0,0,1),f[v+0]=1-se(p,c,"x","y",o,t),f[v+1]=1-se(p,c,"y","x",o,e);break;case 5:p.set(0,0,-1),f[v+0]=se(p,c,"x","y",o,t),f[v+1]=1-se(p,c,"y","x",o,e);break}}static fromJSON(t){return new Pn(t.width,t.height,t.depth,t.segments,t.radius)}}const $t=[Math.PI/2,0,0],ut=[0,Math.PI/2,0],N=[0,0,0],Ve=r=>new R(...r);var _=(r=>(r[r.Paint=0]="Paint",r[r.Metal=1]="Metal",r[r.Lamp=2]="Lamp",r[r.Window=3]="Window",r[r.Grass=4]="Grass",r[r.Foam=5]="Foam",r[r.Signal=6]="Signal",r[r.Pearl=7]="Pearl",r[r.Foliage=8]="Foliage",r[r.Neon=9]="Neon",r[r.Fish=10]="Fish",r[r.Livery=11]="Livery",r[r.SnowCap=12]="SnowCap",r[r.Enamel=13]="Enamel",r[r.DetailInk=14]="DetailInk",r[r.Cirrus=15]="Cirrus",r[r.Cloudlet=16]="Cloudlet",r[r.WindowBead=17]="WindowBead",r[r.Roof=18]="Roof",r[r.Platform=19]="Platform",r[r.Flag=20]="Flag",r[r.Linen=21]="Linen",r[r.Chrome=22]="Chrome",r[r.Timber=23]="Timber",r[r.Plaster=24]="Plaster",r[r.Tile=25]="Tile",r[r.Whale=26]="Whale",r[r.SeaStone=27]="SeaStone",r[r.SteelSkin=28]="SteelSkin",r[r.Eye=29]="Eye",r[r.BlackIron=30]="BlackIron",r[r.Amber=31]="Amber",r))(_||{});const mi=3,Xt=r=>r.traverse(t=>{t instanceof J&&t.name!=="轮廓"&&t.layers.enable(mi)});function pc(){return{uStreamMask:{value:new at},uLens:{value:new Ft(40,0,0,0)},uViaduct:{value:null},uRoute:{value:null},uBent:{value:0},uPassing:{value:new at(-1e3,0)},uBeacon:{value:new Ft(0,999,0,0)},uTraffic:{value:new Ft(-1e3,0,0,0)},uWipe:{value:new R(0,1,1)},uPlankton:{value:0},uShoal:{value:new Ft},uLunarRail:{value:new at},uRailArc:{value:new Ft},uSpeed:{value:1},uRiders:{value:null},uTime:{value:0},uTravel:{value:0},uSun:{value:new R},uLight:{value:new R},uDay:{value:1},uDusk:{value:0},uDeck:{value:0},uCloudFade:{value:new Float32Array(kn)},uWind:{value:new at},uFlow:{value:new at},uWet:{value:new at},uDrip:{value:0},uShade:{value:null},uCloudShade:{value:0},uGlints:{value:1},uWindow:{value:null},uWindowView:{value:new R},uLampZ:{value:new R(0,1,0)},uPlatform:{value:new at(1e3,0)},uIce:{value:0},uPack:{value:0},uPassage:{value:new Ft(0,0,0,0)},uSectionZ:{value:0},uHarbor:{value:new at},uMistRange:{value:35},uHarborDoor:{value:new Ft},uOil:{value:new Ft},uGallery:{value:0},uStarTime:{value:0},uPaintDetail:{value:1},uFall:{value:new Ft(0,0,-1,0)},uBreach:{value:new Ft(0,0,-1,0)},uMoon:{value:new R(-1,.3,-.25).normalize()},uChart:{value:new at(1.448,.8145)},uOrbs:{value:Pe},uDive:{value:new at(0,900)},uCalving:{value:new R(0,0,-1)},uCloudFlash:{value:new Ft},uStrike:{value:new R(0,0,10)},uCover:{value:.48},uRain:{value:0},uSnow:{value:0},uLit:{value:0},uEmber:{value:0},uBow:{value:0},uMirror:{value:0},uShadow:{value:null},uShadowVP:{value:new K},uInkWeight:{value:1},uShadowStep:{value:0},uDpr:{value:1},uViewport:{value:new at}}}function mc(r,t,e,s,i,o,n=1){const a=t<0?1:1-Math.exp(-t*1.05),l=Math.min(20,1+n/580),c=t<0?1:1-Math.exp(-t*1.05*l);r.uSun.value.lerp(new R(e.x,e.y,e.z),c).normalize(),r.uDay.value+=(e.day-r.uDay.value)*c,r.uDusk.value+=(e.twilight-r.uDusk.value)*c,r.uCover.value+=(s.cloud-r.uCover.value)*a,r.uRain.value+=(s.wet-r.uRain.value)*a,r.uSnow.value+=(s.snow-r.uSnow.value)*a;const h=s.kind==="overcast"||s.wet>0||s.snow>0;r.uDeck.value=t<0?Number(h):Lt(r.uDeck.value,Number(h),.58,t);const u=e.elevation<-.833||s.wet>0||s.snow>0;r.uLit.value=t<0?Number(u):Lt(r.uLit.value,Number(u),2*l,t),r.uEmber.value+=(Number(i)*e.twilight-r.uEmber.value)*c,r.uBow.value=o;const d=new R(-e.x,Math.max(.32,-e.y),-e.z).normalize(),f=new R(e.x,Math.max(.14,e.y),e.z).normalize();f.lerp(d,1-S(-7,-1,e.elevation)).normalize(),r.uLight.value.lerp(f,c).normalize()}const ge=`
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
${Tn}
const float returnX = ${$.toFixed(3)};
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
`,Ir=`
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
`,po=`
#ifdef RIDER
  ${Ir}
  varying float vIndoor;
#endif
#include <skinning_pars_vertex>
attribute vec4 tint;
#ifdef PLAYER_COAT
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
  ${An}
#endif
uniform float uTime, uPack, uIce;
uniform vec2 uWind;
#ifdef CLOUD
  uniform float uCloudFade[${kn}];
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
    float pitch=${gt.toFixed(4)};
    float base=floor(modelMatrix[3].z/pitch+.5)*pitch;
    float z=modelMatrix[2].z<0.?base-(pitch-${_t.toFixed(4)})-position.z:base+position.z;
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
`,mo=`
#ifdef MOTOR
  varying vec3 vTail;
#endif
${ge}
${cc}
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
${nc}
${ic}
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
${oc}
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
        float carZ = along>=${(3*gt).toFixed(3)} ? ${(3*gt+_t).toFixed(3)}-along : mod(max(along,0.),${gt});
        vec3 openings = abs(vec3(carZ)-vec3(${us.join(",")}));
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
  #ifdef TRACK_WARP
    result=mix(result,fog,smoothstep(134.,288.,length(vP.xz)));
  #endif
  gl_FragColor = vec4(harborMist(result,vP),alpha);
}
`,Je=2,Er=4;function Dr(r,t,e,s){const i=t.surface??"paint",o=new J(r,e);if(o.name=t.name??i,i==="cable"&&(o.renderOrder=4),(t.shadow??i==="paint")&&o.layers.enable(Je),t.outline??i==="paint"){const n=new J(r,s);n.name="轮廓",n.renderOrder=1,o.add(n)}return o}function gc(){const r=new oi,t=new oi;return{materials:{paint:r},mesh:(e,s={})=>Dr(e,s,r,t)}}class vc{constructor(){g(this,"u",pc());g(this,"railMaterials",new Map);g(this,"materials");const t=(e,s=De,i=!1)=>new tt({uniforms:this.u,defines:{[e]:1},vertexShader:po,fragmentShader:mo,side:s,transparent:i,depthWrite:!i,name:"Sea/"+e});this.materials={paint:t("PAINT"),cabin:t("CABIN"),glass:t("GLASS",De,!0),cloud:t("CLOUD",De,!0),ceiling:t("CEILING",De,!0),distant:t("DISTANT",Wt),cable:t("CABLE",De,!0),leaves:t("PLANTS",Wt),ink:t("INK",$i)},this.materials.glass.depthWrite=!0,this.materials.cloud.depthWrite=this.materials.ceiling.depthWrite=!0}railway(t,e,s=!1,i=!1){t.traverse(o=>{if(!(o instanceof J))return;const n=o.material,a=n.name+"-"+Number(e)+Number(s)+Number(i);let l=this.railMaterials.get(a);l||(l=new tt({name:"Rail/"+a,uniforms:this.u,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,defines:{...n.defines,...e?{TRACK_WARP:1}:{},...s?{SLENDER:1}:{},...i?{MARINE:1}:{}},side:n.side,transparent:s||n.transparent,depthWrite:n.depthWrite}),l.defines.INK&&(l.visible=this.materials.ink.visible),this.railMaterials.set(a,l)),o.material=l,s&&(o.renderOrder=o.name==="轮廓"?6:5),e&&(o.frustumCulled=!1)})}outlines(t){this.materials.ink.visible=t;for(const e of this.railMaterials.values())e.defines.INK&&(e.visible=t)}rider(t=!1){return new tt({uniforms:this.u,defines:t?{RIDER:1,INK:1}:{RIDER:1,PAINT:1},vertexShader:po,fragmentShader:mo,side:t?$i:De,name:t?"Sea/RiderInk":"Sea/Rider"})}sign(t,e=!1){return new tt({uniforms:{...this.u,uLettering:{value:t}},defines:e?{SIGNS:1,DESTINATION:1}:{SIGNS:1},vertexShader:po,fragmentShader:mo,name:"Sea/Station",polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}mesh(t,e={}){return Dr(t,e,this.materials[e.surface??"paint"],this.materials.ink)}dispose(){Object.values(this.materials).forEach(t=>t.dispose()),this.railMaterials.forEach(t=>t.dispose())}}function Bt(r){const t=new Set,e=new Set;r.traverse(s=>{s instanceof J&&(t.add(s.geometry),s instanceof ot&&s.dispose(),s.material.name==="Sea/Station"&&!e.has(s.material)&&(e.add(s.material),s.material.uniforms.uLettering.value.dispose(),s.material.dispose()))}),t.forEach(s=>s.dispose()),r.removeFromParent()}const go=new es,Nr="门窗与瓦片";function Fr(r,t){const e=new es;e.setAttribute("tint",new Ce(t.tint,4,!0));const s=new ot(e,r.materials.paint,t.tint.length/4);return s.instanceMatrix.array.set(t.matrices),s.userData.coreCount=t.coreCount,s.name=Nr,s.computeBoundingSphere(),s}const vo=new Map,xo=new Map,xc=new R(0,1,0),xs=[1,1,1],Qn=r=>r instanceof It?r:new It().setFromEuler(new Vs(...r));function yc(r,t,e){const s=r/2,i=t/2,o=Math.min(s,i,e),n=new Hi;return n.moveTo(-s+o,-i),n.lineTo(s-o,-i),n.quadraticCurveTo(s,-i,s,-i+o),n.lineTo(s,i-o),n.quadraticCurveTo(s,i,s-o,i),n.lineTo(-s+o,i),n.quadraticCurveTo(-s,i,-s,i-o),n.lineTo(-s,-i+o),n.quadraticCurveTo(-s,-i,-s+o,-i),n.closePath(),n}class B{constructor(){g(this,"pieces",[])}add(t,e,s=N,i=xs,o=N,n=0){const a=new K().compose(Ve(s),Qn(o),Ve(i));return this.pieces.push({geometry:t,transform:a,color:e,fx:n}),this}box(t,e,s,i=0,o=N,n=0){if(i>0){const a=new Pn(...e,1,Math.min(i,...e.map(l=>l/2)));return this.add(a,s,t,xs,o,n)}return this.add(go,s,t,e,o,n)}snowRoof(t,e,s,i=0,o=N){this.box(t,e,s,i,o,18);const n=Math.min(e[1]-.012,.149),a=new R(0,(e[1]-n)*.5-.007,0).applyQuaternion(Qn(o)).add(Ve(t));return this.box([a.x,a.y,a.z],[e[0]-.022,n,e[2]-.022],15332863,.049,o,12)}oval(t,e,s,i=12,o=N,n=0){return vo.has(i)||vo.set(i,new qs(1,i,Math.ceil(i*.65))),this.add(vo.get(i),s,t,e,o,n)}rod(t,e,s,i,o=10,n=0,a=s){const l=Ve(e).sub(Ve(t)),c=l.length();if(c<1e-5)return this;xo.has(o)||xo.set(o,new Fs(1,1,1,o));const h=a===s?xo.get(o):new Fs(a/s,1,1,o),u=Ve(t).lerp(Ve(e),.5);return this.add(h,i,u.toArray(),[s,c,s],new It().setFromUnitVectors(xc,l.normalize()),n)}tube(t,e,s,i=20,o=7,n=0,a=!1){const l=new Ye(t.map(Ve),a,"centripetal");return this.add(new Ul(l,i,e,o,a),s,N,xs,N,n)}lathe(t,e,s,i=N,o=0,n=20){const a=new Wl(e.map(l=>new at(...l)),n);return this.add(a,s,t,xs,i,o)}extrude(t,e,s,i,o=0,n=N,a=0){const l=t instanceof Hi?t:new Hi(t.map(h=>new at(...h))),c=new nr(l,{depth:e,curveSegments:5,bevelEnabled:o>0,bevelSegments:2,bevelSize:o,bevelThickness:o});return c.translate(0,0,-e/2),this.add(c,i,s,xs,n,a)}plate(t,e,s,i,o=N,n=0){return this.extrude(yc(e[0],e[1],s),e[2],t,i,0,o,n)}ring(t,e,s,i,o=N,n=0,a=20){return this.add(new Vl(e,s,6,a),i,t,xs,o,n)}takeFacade(t){const e=[],s=[],i=new R;this.pieces=this.pieces.filter(l=>{if(l.geometry!==go)return!0;const{x:c,y:h,z:u}=i.setFromMatrixScale(l.transform),d=c+h+u-Math.min(c,h,u)-Math.max(c,h,u);return d>=.14||l.fx===3?e.push(l):s.push({piece:l,width:d}),!1});const o=e.length;s.sort((l,c)=>c.width-l.width);for(const l of s)e.push(l.piece);const n=new Float32Array(e.length*16),a=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:c,fx:h},u)=>{l.toArray(n,16*u),a[4*u]=c>>16,a[4*u+1]=c>>8&255,a[4*u+2]=c&255,a[4*u+3]=h}),Fr(t,{matrices:n,tint:a,coreCount:o})}streamCuts(){const t=Array.from({length:9},()=>[]),e=new R,s=new R;for(const n of this.pieces){const a=n.geometry;a.boundingBox||a.computeBoundingBox(),a.boundingBox.getSize(e).multiply(s.setFromMatrixScale(n.transform));const l=Math.abs(e.x),c=Math.abs(e.y),h=Math.abs(e.z);let u=Math.sqrt(Math.max(l*c,c*h,h*l));u=Math.max(u,.14*Math.max(l,c,h)),(n.fx===6||n.fx===3||n.fx===2||n.fx===31)&&(u=Math.max(.58,u*1.68));const d=Math.min(8,Math.max(0,Math.ceil(Math.log2(1.28/Math.max(.001,u))*2)));t[d].push(n)}const i=[];let o=0;this.pieces.length=0;for(const n of t){for(const a of n)o+=a.geometry.index?.count??a.geometry.getAttribute("position").count,this.pieces.push(a);i.length<8&&i.push(o)}return i}bake(t=!1,e=!1){const s=e?this.streamCuts():void 0;let i=0,o=0;for(const{geometry:b}of this.pieces)i+=b.getAttribute("position").count,o+=b.index?.count??b.getAttribute("position").count;const n=new Float32Array(i*3),a=new Float32Array(i*3),l=new Int8Array(i*3),c=new Uint8Array(i*4),h=i>65535?new Uint32Array(o):new Uint16Array(o),u=t?new Float32Array(i*4):void 0,d=t?new Float32Array(i*3):void 0,f=new R,m=new R,p=new ar;let x=0,y=0;for(const{geometry:b,transform:w,color:M,fx:k}of this.pieces){const z=b.getAttribute("position");b.hasAttribute("normal")||b.computeVertexNormals();const A=b.getAttribute("normal");p.getNormalMatrix(w);const T=t?new R().setFromMatrixColumn(w,1).normalize():null,P=t?m.setFromMatrixColumn(w,0).length():0;for(let C=0;C<z.count;C++){const E=x+C;f.fromBufferAttribute(z,C),u&&d&&T&&(m.set(0,f.y,0).applyMatrix4(w).toArray(u,4*E),u[4*E+3]=P,T.toArray(d,3*E)),m.fromBufferAttribute(A,C).applyNormalMatrix(p),m.toArray(a,3*E),b===go&&m.copy(f).applyNormalMatrix(p),l[3*E]=Math.round(m.x*127),l[3*E+1]=Math.round(m.y*127),l[3*E+2]=Math.round(m.z*127),f.applyMatrix4(w).toArray(n,3*E),c[4*E]=M>>16,c[4*E+1]=M>>8&255,c[4*E+2]=M&255,c[4*E+3]=k}if(b.index)for(let C=0;C<b.index.count;C++)h[y++]=x+b.index.getX(C);else for(let C=0;C<z.count;C++)h[y++]=x+C;x+=z.count}this.pieces.length=0;const v=new Vt;return v.setAttribute("position",new ht(n,3)),v.setAttribute("normal",new ht(a,3)),u&&d&&(v.setAttribute("aCenter",new ht(u,4)),v.setAttribute("aTangent",new ht(d,3))),v.setAttribute("inkNormal",new ht(l,3,!0)),v.setAttribute("tint",new ht(c,4,!0)),v.setIndex(new ht(h,1)),s&&(v.userData.farCuts=s),v.computeBoundingSphere(),v}build(t,e){return t.mesh(this.bake(e?.surface==="cable",e?.streamed),e)}}const wc=`
uniform mat4 uInverseProjection, uCameraWorld;
varying vec2 vSheet;
varying float vRayY;
void main() {
  vSheet = uv;
  vec4 view = uInverseProjection*vec4(position.xy,1.,1.);
  vRayY = (mat3(uCameraWorld)*(view.xyz/max(.00001,-view.z))).y;
  gl_Position = vec4(position.xy,0.,1.);
}
`,bc=`
${ge}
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
  gl_FragColor = vec4(color,1.);
}
`,Mc=`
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
`;class kc{constructor(t){g(this,"target");g(this,"inked");g(this,"previous","");g(this,"outline",!1);g(this,"smooth",!1);g(this,"inputs",{uSceneColor:{value:null},uSceneDepth:{value:null},uInverseProjection:{value:new K},uCameraWorld:{value:new K},uClip:{value:new at},uCameraY:{value:0},uEyeDistance:{value:0}});g(this,"image",{value:null});g(this,"material");g(this,"quad");g(this,"edgeMaterial");g(this,"edgeQuad");this.u=t,this.material=new tt({uniforms:{...t,...this.inputs},vertexShader:wc,fragmentShader:bc,blending:Fo,depthTest:!1,depthWrite:!1,name:"Sea/Ink"}),this.quad=new pi(this.material),this.edgeMaterial=new tt({uniforms:{uImage:this.image,uViewport:t.uViewport},vertexShader:"varying vec2 vSheet; void main(){vSheet=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Mc,blending:Fo,depthTest:!1,depthWrite:!1,name:"Sea/EdgeAA"}),this.edgeQuad=new pi(this.edgeMaterial)}configure(t,e,s,i,o=!1){this.u.uInkWeight.value=t?e:0;const n=this.u.uViewport.value,a=s&&i?!o&&n.x*n.y>36e5?2:4:0;t=t||this.u.uLens.value.w>.5;const l=[n.x,n.y,t,s,a].join("/");if(l===this.previous||(this.dropTarget(),this.previous=l,this.outline=t,this.smooth=s,!t&&!s))return;const c=t?new rr(n.x,n.y,lr):null,h={stencilBuffer:!1,minFilter:Te,magFilter:Te,generateMipmaps:!1};this.target=new Ke(n.x,n.y,{...h,depthTexture:c,depthBuffer:!0,samples:a}),this.inputs.uSceneColor.value=this.target.texture,this.inputs.uSceneDepth.value=c,s&&t&&(this.inked=new Ke(n.x,n.y,{...h,depthBuffer:!1})),this.image.value=this.inked?.texture??this.target.texture}draw(t,e,s,i){const o=t.getRenderTarget();if(this.target&&t.setRenderTarget(this.target),i&&t.compile(i,s,e),t.render(e,s),!!this.target){if(this.outline){const n=this.inputs;n.uCameraWorld.value.copy(s.matrixWorld),n.uInverseProjection.value.copy(s.projectionMatrixInverse),n.uClip.value.set(s.near,s.far),n.uCameraY.value=s.position.y,n.uEyeDistance.value=Math.hypot(s.position.x,s.position.z),t.setRenderTarget(this.inked??o),this.quad.render(t)}this.smooth&&(t.setRenderTarget(o),this.edgeQuad.render(t))}}dropTarget(){this.target?.dispose(),this.inked?.dispose(),this.target=this.inked=void 0,this.image.value=this.inputs.uSceneDepth.value=this.inputs.uSceneColor.value=null}dispose(){this.dropTarget(),this.quad.dispose(),this.material.dispose(),this.edgeQuad.dispose(),this.edgeMaterial.dispose()}}class Sc{constructor(t){g(this,"camera",new js);g(this,"buffer");g(this,"skip",!1);g(this,"full",!0);this.u=t,this.camera.layers.set(mi);const e=.18;this.camera.near=e,this.camera.far=680,this.camera.projectionMatrix.makePerspective(-2.32*e,.72*e,.432*e,-.05*e,e,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),this.camera.rotation.y=Math.PI/2}configure(t,e){this.full=e,this.skip=!1,(this.buffer?.width??0)!==t&&(this.dispose(),t&&(this.buffer=new Ke(t,Math.round(t*.482/3.04),{generateMipmaps:!1,minFilter:Te,magFilter:Te}),this.u.uWindow.value=this.buffer.texture))}draw(t,e,s){if(!this.buffer)return;const i=s.position,o=this.u.uWindowView.value,n=Math.abs(i.x-o.x)+Math.abs(i.z-o.y)>.008,a=this.full||n||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!a&&this.skip){this.skip=!1;return}this.skip=!a,this.camera.position.set(i.x,1.425,i.z);const l=i.x<0?-1:1;if(this.camera.rotation.y!==l*Math.PI/2){const h=this.camera.near;this.camera.rotation.y=l*Math.PI/2,this.camera.projectionMatrix.makePerspective((l>0?-2.32:-.72)*h,(l>0?.72:2.32)*h,.432*h,-.05*h,h,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()}this.camera.updateMatrixWorld(),o.set(i.x,i.z,1);const c=t.getRenderTarget();t.setRenderTarget(this.buffer),t.render(e,this.camera),t.setRenderTarget(c)}dispose(){this.buffer?.dispose(),this.buffer=void 0,this.u.uWindowView.value.z=0,this.u.uWindow.value=null}}class zc{constructor(t){g(this,"camera",new pn(-35,35,31,-31,.2,130));g(this,"depth",new ql({side:Wt}));g(this,"target");g(this,"focus",new R(-1,1.5,14));g(this,"people");this.u=t,this.camera.layers.set(Je),this.people=new tt({uniforms:{uRiders:t.uRiders},side:Wt,colorWrite:!1,vertexShader:Ir+`
        void main() {
          gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*skinRider()*vec4(position,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"})}resize(t){if(this.target?.width===t||(this.target?.dispose(),this.target=void 0,this.u.uShadowStep.value=0,this.u.uShadow.value=null,t===0))return;const e=new rr(t,t,lr);this.target=new Ke(t,t,{depthTexture:e}),this.u.uShadow.value=e,this.u.uShadowStep.value=1/t}draw(t,e){if(!this.target)return;this.camera.position.copy(this.u.uLight.value).multiplyScalar(63).add(this.focus),this.camera.lookAt(this.focus),this.camera.updateMatrixWorld(),this.u.uShadowVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);const s=e.overrideMaterial,i=t.getRenderTarget();if(e.overrideMaterial=this.depth,t.setRenderTarget(this.target),t.render(e,this.camera),this.u.uRiders.value){const o=t.autoClear;t.autoClear=!1,this.camera.layers.set(Er),e.overrideMaterial=this.people,t.render(e,this.camera),this.camera.layers.set(Je),t.autoClear=o}t.setRenderTarget(i),e.overrideMaterial=s}dispose(){this.resize(0),this.depth.dispose(),this.people.dispose()}}function Ac(r,t=18,e=r.length*3,s=1){const i=new Ye(r.map(([h,u,d])=>new R(u,d,h)),!1,"catmullrom",.4),o=new Ye(r.map(([h,,,u])=>new R(0,u,h)),!1,"catmullrom",.4),n=[],a=[],l=h=>Math.sign(h)*Math.abs(h)**s;for(let h=0;h<=e;h++){const u=i.getPoint(h/e),d=o.getPoint(h/e).y;for(let f=0;f<t;f++){const m=f*H/t;n.push(Math.max(.001,u.x)*l(Math.cos(m)),d+Math.max(.001,u.y)*l(Math.sin(m)),u.z);const p=h*t+f,x=h*t+(f+1)%t;h<e&&a.push(p,x,p+t,p+t,x,x+t)}}const c=new Vt;return c.setAttribute("position",new Kt(n,3)),c.setIndex(a),c.computeVertexNormals(),c}function Oi(r,t){r.updateMatrix();const e={name:r.name,transform:r.matrix.toArray()};if(r.userData.eaves&&(e.eaves=r.userData.eaves),r.userData.roofLights&&(e.roofLights=r.userData.roofLights),r.userData.cameraVolumes&&(e.cameraVolumes=r.userData.cameraVolumes),r instanceof ot){const s=r.instanceMatrix.array,i=r.geometry.getAttribute("tint").array;t.push(s.buffer,i.buffer),e.facade={matrices:s,tint:i,coreCount:r.userData.coreCount}}else if(r instanceof J){const s=r.geometry,i=s.getAttribute("position").array,o=s.getAttribute("normal").array,n=s.getAttribute("inkNormal").array,a=s.getAttribute("tint").array,l=s.index.array;for(const u of[i,o,n,a,l])t.push(u.buffer);s.boundingBox||s.computeBoundingBox(),s.boundingSphere||s.computeBoundingSphere();const c=s.boundingBox,h=s.boundingSphere;e.buffer={bounds:[...c.min.toArray(),...c.max.toArray(),...h.center.toArray(),h.radius],position:i,normal:o,ink:n,tint:a,index:l,cuts:s.userData.cuts,farCuts:s.userData.farCuts,shadow:r.layers.isEnabled(Je),outline:r.children.some(u=>u.name==="轮廓")}}else e.parts=r.children.map(s=>Oi(s,t));return e}function ta(r,t){function e(s){let i;const o=s.buffer;if(s.facade)i=Fr(t,s.facade);else if(o){const n=new Vt;n.setAttribute("position",new ht(o.position,3)),n.setAttribute("normal",new ht(o.normal,3)),n.setAttribute("inkNormal",new ht(o.ink,3,!0)),n.setAttribute("tint",new ht(o.tint,4,!0)),n.setIndex(new ht(o.index,1)),o.cuts&&(n.userData.cuts=o.cuts),o.farCuts&&(n.userData.farCuts=o.farCuts),n.boundingBox=new ms(new R().fromArray(o.bounds),new R().fromArray(o.bounds,3)),n.boundingSphere=new Re(new R().fromArray(o.bounds,6),o.bounds[9]),i=t.mesh(n,{outline:o.outline,shadow:o.shadow})}else{i=new U;for(const n of s.parts??[])i.add(e(n))}return i.name=s.name,s.eaves&&(i.userData.eaves=s.eaves),s.roofLights&&(i.userData.roofLights=s.roofLights),s.cameraVolumes&&(i.userData.cameraVolumes=s.cameraVolumes),i.name==="海风旗"&&(i.frustumCulled=!1),i.matrix.fromArray(s.transform).decompose(i.position,i.quaternion,i.scale),i}if(r.buffer||r.facade)throw new Error("景物根节点必须是组合模型");return e(r)}const Bi={rift:"海之裂隙",reef:"翡翠珊瑚海",polar:"镜海冰原",harbor:"雾隐亡港",starry:"星月夜"},yo=120,Tc=30,Us=90,Pc=5,As=5;function Or(r){const t=S(0,9.5,Math.min(r,Us-r)),e=.445;return(t-e)/(t<e?e:1-e)}const _c=["rift","reef","polar"],Xo=r=>r==="harbor"||r==="starry"?Us:Tc;function Cc(r,t){return r==="night"?t==="clear"?"clearNight":"mist":r==="day"&&t==="heavyRain"?"mist":"ordinary"}function Rc(r,t){const e=r==="ordinary"?0:Math.min(100,(r==="clearNight"?15:10)+5*t),s=r==="clearNight"?e/3:0;return{starry:s,harbor:e-s,ordinary:100-e}}function Br(r,t){return r==="starry"?Ze(t,"clear"):r==="harbor"?t.wet>0||t.snow>0?t:Ze(t,"overcast"):r&&t.kind!=="clear"&&t.kind!=="cloudy"?Ze(t,"cloudy"):t}class Lc{constructor(t,e){g(this,"docks",[]);g(this,"misses",0);g(this,"next",0);this.origin=t;const s=et(e^691747306),i=Us-7;for(let o=0;o+15<=i;){const n=o<Us-25?Math.min(25,i-o):25,a=o+15+(n-15)*s();if(a>i)break;this.docks.push({at:a,anchor:t+a*Q,city:null,served:!1,boarding:-1}),o=a}}get due(){return this.docks[this.next]}account(t){for(;this.due&&t>=this.due.at+3.45;)this.misses=this.due.served?0:this.misses+1,this.next++}}class Ic{constructor(t=Math.random){g(this,"chance",1);g(this,"now",0);g(this,"start",yo);g(this,"last");g(this,"natural");g(this,"naturalSeed",0);g(this,"streak",0);g(this,"next");g(this,"seed",0);g(this,"serial",0);g(this,"preview",!1);g(this,"letter",!1);this.random=t,this.next=this.pick()}pick(){this.chance=this.random();const t=_c.filter(e=>e!==this.last);return this.seed=this.naturalSeed=Math.floor(this.random()*2147483647),this.natural=t[Math.floor(this.random()*t.length)]}get active(){return this.now>=this.start?this.next:void 0}get remaining(){return Math.max(0,this.start-this.now)}get age(){return Math.max(0,this.now-this.start)}get duration(){return this.letter?Be:Xo(this.next)}get edge(){return Math.min(this.age,this.duration-this.age)}get inPort(){return this.active==="harbor"}get amount(){return S(0,Pc,this.edge)}get ordinaryStreak(){return this.streak}predict(t){if(this.letter||this.active||t==="ordinary")return this.next;const e=Rc(t,this.streak);return this.chance*100<e.starry?"starry":this.chance*100<100-e.ordinary?"harbor":this.next}update(t,e="ordinary"){for(!this.letter&&!this.active&&t>=this.start&&(this.next=this.predict(e),this.streak=Xo(this.next)===Us?0:Math.min(18,this.streak+1)),this.now=t;this.now>=this.start+this.duration;)this.start+=yo+this.duration,this.letter||this.preview?this.restore():(this.last=this.next,this.next=this.pick()),this.serial++}scheduleLetter(t){this.letter=!0,this.preview=!1,this.next="starry",this.start=this.now+t,this.seed=Math.floor(this.random()*2147483647),this.serial++}restore(){this.letter=!1,this.preview=!1,this.next=this.natural,this.seed=this.naturalSeed}enter(t){this.letter=!1,this.start=this.now,this.next=t,this.seed=Math.floor(this.random()*2147483647),this.preview=!0,this.serial++}restart(){(this.letter||this.active)&&(this.letter||this.preview?this.restore():(this.last=this.active,this.next=this.pick()),this.serial++),this.start=this.now+yo}}const Ur=[{floor:0,full:24,train:62},{floor:1,full:31,train:77},{floor:2,full:40,train:93},{floor:3,full:53,train:111},{floor:4,full:65,train:133},{floor:5,full:79,train:155}];function Mi(r){return 1-S(kt-36,kt,r)}function Ec(r,t){const e=Ur[t].train;return 1-S(e-14,e+14,r)}function Dc(r){const t=new Vt;for(const e in r.attributes)t.setAttribute(e,r.attributes[e]);return t.setIndex(r.index),t.boundingBox=r.boundingBox,t.boundingSphere=r.boundingSphere,t.userData=r.userData,t}class Qe{constructor(t,e=!1){g(this,"layers",[]);g(this,"level",-1);g(this,"lastDetail",-1);g(this,"lastQuality",-1);g(this,"mask",new at);const s=new Map,i=this.mask,o=(a,l,c,h,u)=>{if(!i.x&&!i.y||!(u instanceof tt))return;const d=u.uniforms.uStreamMask;d&&(d.value.copy(i),u.uniformsNeedUpdate=!0)},n=(a,l,c,h,u)=>{if(!i.x&&!i.y||!(u instanceof tt))return;const d=u.uniforms.uStreamMask;d&&(d.value.set(0,0),u.uniformsNeedUpdate=!0)};t.traverse(a=>{if(!(a instanceof J))return;a.onBeforeRender=o,a.onAfterRender=n;const l=a.geometry,{cuts:c,farCuts:h}=l.userData;if(!c&&!h)return;let u=s.get(l);if(!u){u=e?Dc(l):l,s.set(l,u);const d=l.index?.count??l.getAttribute("position").count,f=c??[d,d,d,d];this.layers.push({geometry:u,counts:[...h??new Array(8).fill(f[0]),...f]})}a.geometry=u})}coverage(t,e=0){this.mask.set(e,1-t)}select(t,e,s){const{floor:i,full:o}=Ur[s],n=8+e,a=X((t-o)/(kt-o)),l=n-(n-i)*a;if(!(this.lastDetail===e&&this.lastQuality===s&&Math.abs(l-this.level)<.6)){this.lastDetail=e,this.lastQuality=s,this.level=Math.round(l);for(const{geometry:c,counts:h}of this.layers)c.setDrawRange(0,h[this.level])}}}const Wr=new Map,Vr=[],Nc=()=>Vr;function qr(r,t=!1){t&&Vr.push(r);const e=new DataView(r).getUint32(0,!0),s=new TextDecoder().decode(new Uint8Array(r,4,e)),i=JSON.parse(s);for(const[o,n]of Object.entries(i)){const a=4+e+n.offset,l=new Uint8Array(r,a,n.n*16),c=new Int8Array(r,a,n.n*16),h=new Uint16Array(r,a,n.n*8),u=new Float32Array(n.n*3);for(let p=0;p<n.n;p++)u[3*p]=n.lo[0]+h[8*p]*n.step[0],u[3*p+1]=n.lo[1]+h[8*p+1]*n.step[1],u[3*p+2]=n.lo[2]+h[8*p+2]*n.step[2];const d=n.n<65536?Uint16Array:Uint32Array,f=new d(r,a+l.length,n.cuts[3]),m={...n,bytes:l,vectors:c,pos:u,index:f};if(n.skin){const p=4+e+n.skin.offset;m.joints=new Uint8Array(r,p,n.n*4),m.weights=new Uint8Array(r,p+n.n*4,n.n*4)}Wr.set(o,m)}}function ki(r){const t=Wr.get(r);if(!t)throw new Error("模型库缺少 "+r);return t}const Hs=r=>ki(r).extra;function Fc(r){const{lo:t,step:e}=ki(r);return new ms(new R(...t),new R(...e).multiplyScalar(65535).add(new R(...t)))}function Zo(r){const t=ki(r);if(!t.skin||!t.joints||!t.weights)throw new Error("模型缺少骨架 "+r);const e=new vt().add(r).bake();return e.setAttribute("skinIndex",new ht(t.joints,4)),e.setAttribute("skinWeight",new ht(t.weights,4,!0)),{geometry:e,skin:t.skin}}const Oc=[1,1,1],Bc=[],Uc=[255,218,139,200,157,193,145,192];class vt{constructor(){g(this,"instances",[])}add(t,e=N,s=Oc,i=0,o=Bc,n=0){return this.instances.push({asset:ki(t),center:e,size:s,yaw:i,colors:o,tier:n}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0],s=new Array(8).fill(0);for(const{asset:f,tier:m}of this.instances){if(m===0)for(let p=0;p<s.length;p++)s[p]+=f.farCuts?.[p]??f.cuts[0];t+=f.n;for(let p=m;p<4;p++)e[p]+=f.cuts[p]}const i=new Float32Array(3*t),o=new Float32Array(3*t),n=new Int8Array(3*t),a=new Uint8Array(4*t),l=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),c=[s[7],e[0],e[1],e[2]],h=[0,...s.slice(0,-1)];let u=0;for(const{asset:f,center:[m,p,x],size:[y,v,b],yaw:w,colors:M,tier:k}of this.instances){const z=Math.cos(w),A=Math.sin(w),T=f.pos,P=f.vectors,C=f.bytes;for(let I=0;I<f.n;I++){const D=I*3,O=(I+u)*3,W=(I+u)*4,V=I*16;i[O]=m+z*y*T[D]+A*b*T[D+2],i[O+1]=p+v*T[D+1],i[O+2]=x+z*b*T[D+2]-A*y*T[D];for(let mt=0;mt<2;mt++){const bt=V+6+3*mt,xt=P[bt]/y,Ct=P[bt+1]/v,Nt=P[bt+2]/b,Ue=(mt?127:1)/(Math.sqrt(xt*xt+Ct*Ct+Nt*Nt)||1),ve=mt?n:o;ve[O]=(z*xt+A*Nt)*Ue,ve[O+1]=Ct*Ue,ve[O+2]=(z*Nt-A*xt)*Ue}const Z=C[V+15]>>5,q=Z?M[Z-1]:void 0,L=C[V+12],F=C[V+13],j=C[V+14],G=q===void 0?0:Z===3?.88:Z===4?.42:.66,st=Math.min(1,(.25*L+.6*F+.15*j)/Uc[Z]),rt=q??0;a[W]=Math.round(L*(1-G)+(rt>>16)*G*st),a[W+1]=Math.round(F*(1-G)+(rt>>8&255)*G*st),a[W+2]=Math.round(j*(1-G)+(rt&255)*G*st);const pt=C[V+15]&31;a[W+3]=pt===_.Foliage?32+Math.round(223*Math.min(1,Math.max(0,T[D+1]/5.2))):pt}let E=0;if(k===0)for(let I=0;I<s.length;I++){let D=h[I];const O=f.farCuts?.[I]??f.cuts[0];for(;E<O;E++)l[D++]=u+f.index[E];h[I]=D}for(let I=k;I<4;I++){let D=c[I];for(;E<f.cuts[I];E++)l[D++]=u+f.index[E];c[I]=D}u+=f.n}this.instances.length=0;const d=new Vt;return d.setAttribute("position",new ht(i,3)),d.setAttribute("normal",new ht(o,3)),d.setAttribute("inkNormal",new ht(n,3,!0)),d.setAttribute("tint",new ht(a,4,!0)),d.setIndex(new ht(l,1)),d.userData.cuts=e,d.userData.farCuts=s,d.computeBoundingSphere(),d}build(t,e={}){return t.mesh(this.bake(),e)}}function nt(r,t,e={}){return new vt().add(r).build(t,{name:ki(r).name,...e})}function _e(r){const t=new Set;r.traverse(s=>{s instanceof J&&s.geometry.userData.cuts&&t.add(s.geometry)});let e=-1;return s=>{if(e!==s){e=s;for(const i of t)i.setDrawRange(0,i.userData.cuts[s])}}}function Wc(r,t){const e=new qs(1,r,Math.max(6,Math.floor(r*.75))),s=e.getAttribute("position");for(let o=0;o<s.count;o++){let n=s.getX(o),a=s.getY(o),l=s.getZ(o);const c=Math.sin(n*4.161+t)*Math.cos(a*4.346+l*2.217),h=Math.cos(n*8.43+a*5.137+t)*Math.sin(l*7.631+a*2.849),d=1+(.073*c+.021*h+.006*Math.cos(n*15.41+l*11.25+t))*1.48;n*=d,l*=d,a*=d,s.setXYZ(o,n,a,l)}e.computeVertexNormals();const i=e.getAttribute("normal");for(let o=0;o<s.count;o+=r+1){const n=o+r,a=new R().fromBufferAttribute(i,o).add(new R().fromBufferAttribute(i,n)).normalize();i.setXYZ(o,a.x,a.y,a.z),i.setXYZ(n,a.x,a.y,a.z)}return e}function Vc(r,t,e){const s=new ot(t,r.materials.ceiling,e.length),i=new Uint8Array(e.length*4),o=new K,n=new It,a=new Vs,l=new R,c=new R;return e.forEach(({center:h,radii:u,rotation:d,tone:f},m)=>{n.setFromEuler(a.set(...d)),s.setMatrixAt(m,o.compose(l.set(...h),n,c.set(...u))),i.set([Math.min(255,f),0,0,_.Paint],m*4)}),t.setAttribute("tint",new Ce(i,4,!0)),s.computeBoundingSphere(),s.name="层云 · 褶皱",s}function qc(r,t){const e=new B,s=et(1405719),i=new es(990,52,1260,34,1,42),o=i.getAttribute("position");for(let f=0;f<o.count;f++){const m=o.getX(f),p=o.getZ(f);o.setY(f,o.getY(f)+4*Math.sin(.036*m+.025*p)+2.5*Math.cos(.058*p-.015*m))}i.computeVertexNormals(),e.add(i,8781958,[-238,88,42]);const n=[],a=Math.min(20,t.cloudSegments),l=Wc(a,s()*240),c=[31,76,124,170,223,288,362,449,535];for(let f=0;f<c.length;f++){const m=c[f],p=35+m*.099,x=Math.ceil(2.72*m/p)+1;for(let y=0;y<x;y++){const v=-.13+2.72*(y+.48*s())/x,b=m+(s()-.5)*p*.53,w=36-Math.sin(v)*b,M=-5+Math.cos(v)*b,k=Math.sin(w*.031-M*.018)+.65*Math.cos(w*.011+M*.048),z=62+k*4.24+s()*5,A=18+s()*13,T=Math.floor(94+131*s()),P=.41+.64*s()+.23*k;n.push({center:[w,z,M],radii:[p*(.72+s()*.52),A,p*(.58+s()*.31)],rotation:[.054*k,P,.04*k],tone:T}),s()<.36+.021*t.cloudCount&&n.push({center:[w+p*.41,z-A*.5,M+p*(.5-s())],radii:[p*(.31+s()*.34),A*(.3+s()*.39),p*.36],rotation:[0,P+s(),0],tone:T+14})}}const h=new U,u=e.build(r,{surface:"ceiling",name:"层云 · 云盖"}),d=Vc(r,l,n);return u.renderOrder=-8,d.renderOrder=-7,h.name="层云 · 云底",h.add(u,d),i.dispose(),h}function jr(r,t,e,s){const i=new B,o=new es(.023,e*.514,e,1,7,15),n=o.getAttribute("position");for(let l=0;l<n.count;l++){const c=n.getZ(l)/e+.5,h=n.getY(l),u=s?.22*(1-Math.abs(h)/(e*.257)):0,d=e*(c-u*c**3);n.setXYZ(l,n.getX(l)+.028*c*Math.sin(8*c),h*(s?1:1-c*.961)-e*.254,d)}o.computeVertexNormals(),i.add(o,t,N,[1,1,1],N,_.Flag);const a=i.build(r,{outline:!1,shadow:!1,name:"海风旗"});return a.frustumCulled=!1,a}function jc(r,t,e){const s=et(t),i=new B;for(const n of[-1,1]){const a=n*e*.5;i.rod([-.75,.026,a],[0,.026,a],.036,4413558,7),i.rod([-.75,-.424,a],[-.14,.026,a],.024,5728129,6)}i.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const o=[16775655,4692692,16746840,16765014,5032646];for(let n=0;n<4;n++){const a=e*((n+.5)/4-.5),l=n%2===0,c=e*(.126+.022*s()),h=l?.692:.68+.37*s(),u=new es(.042,h,c,1,12,10),d=u.getAttribute("position");for(let f=0;f<d.count;f++){const m=.5-d.getY(f)/h,p=d.getZ(f)/c,x=l&&m>.03&&m<=.344?.71*S(.04,.27,Math.abs(p)):0,y=.043*Math.sin(15.1*p+2.6*m+n)*(.16+.84*m);d.setXYZ(f,d.getX(f)+y,-h*m-.076*x+.026*m*Math.cos(p*9.1),d.getZ(f)*(1+x))}u.computeVertexNormals(),i.add(u,o[(n+Math.floor(3*s()))%o.length],[0,0,a],[1,1,1],N,_.Linen);for(const f of[-1,1])i.box([.013,-.021,a+f*c*.37],[.069,.146,.047],11895888,.012)}return i.build(r,{outline:!1,shadow:!1,name:"晾衣绳"})}function Hc(r){const t=new U,e={surface:"distant",outline:!1,shadow:!1},s=nt("liner",r,e);t.add(s);const i=new Qe(s),o=Array.from({length:3},(d,f)=>{const m=nt("ridge"+f,r,e),p=m.geometry.getAttribute("position");for(let y=0;y<p.count;y++){const v=p.getX(y),b=p.getZ(y),w=Math.atan2(-v,b),M=Math.hypot(v,b),k=1-S(.41,1.18,w);p.setX(y,v+(-M*.828-v)*k),p.setZ(y,b+(1.18-w)*k*(168+36*f)-124*S(2,2.52,w))}m.geometry.computeBoundingSphere(),m.geometry.computeBoundingBox();const x=new ms().setFromObject(m).max.y+.36;return t.add(m),{ridge:m,drop:x,view:new Qe(m)}}),n=nt("gullWing",r,{outline:!1,shadow:!1}),a=nt("gull",r,{outline:!1,shadow:!1}),l=Array.from({length:8},()=>{const d=new U,f=n.clone(),m=n.clone();return m.scale.x=-1,d.add(a.clone(),f,m),t.add(d),{bird:d,a:f,b:m}}),c=_e(t);let h=2,u=1;return{group:t,setDetail(d,f=2){c(d),h=f,u=d},update(d,f,m=1,p=r.u.uStarTime.value){const x=1+Math.min(0,Or(p)),y=Math.max(x,1-m),v=m*(1-S(0,.938,r.u.uOil.value.x)),b=1-v;t.visible=y<1||v>.001;for(const[k,{ridge:z,drop:A,view:T}]of o.entries()){const P=S(k*.33,k*.33+3.65,d);z.position.y=-A*y,z.visible=y<1&&P>.001,T.coverage(P)}const w=v*S(.39,3.17,d);s.visible=w>.001,s.position.set(-105-15*b,.143*Math.sin(d*.725),32.8+22*Math.sin(d*.0122)+29*b),i.coverage(w),i.select(s.position.length(),u,h),s.scale.setScalar(.574),s.rotation.y=.274,s.rotation.x=.008*Math.sin(d*.575);const M=S(.015,.55,f);l.forEach(({bird:k,a:z,b:A},T)=>{k.visible=v>.001;const P=d*.064+T*.238;k.position.set(-53-14*Math.sin(P+T*.426)-M*(87+T*3.5),8.541+T*.536+Math.sin(d*.679+T)*.507+M*(6+T*.38)+(42+T*1.11)*Math.max(b,1-S(.43+T*.139,3.74+T*.19,d)),19+28*Math.cos(P)+T*2.51-56*M-58*b),k.rotation.set(.046*Math.cos(P)+M*.08,P-.49,.162*Math.sin(P));const C=d*4.42+T*2.148,E=S(-.12,.82,Math.sin(d*.934+T*2.697)),I=(1-E)*(.367*Math.sin(C)+.051*Math.sin(C*2));z.rotation.z=.138+I,A.rotation.z=-.138-I,z.rotation.x=A.rotation.x=.088*(1-E)*Math.cos(C-.187)})}}}const qe=4676468,ys=1978440,ea=12769500,re=Y*.174,Mt=3.342,St=-2.429;function Hr(r){const t=new B;for(const e of[-1,1]){const s=(i,o,n)=>{const a=Ac(i,10,32,.88),l=a.getAttribute("position"),c=i[0][0],h=i[i.length-1][0]-c;for(let u=0;u<l.count;u++){const d=X((l.getZ(u)-c)/h);l.setX(u,l.getX(u)+e*(o+n*Math.sqrt(d)))}a.computeVertexNormals(),t.add(a,15006463,N,[1,1,1],N,_.Foam)};s([[-.48,.003,.002,.025],[.01,.144,.152,.129],[.58,.229,.184,.168],[1.09,.218,.135,.125],[1.61,.147,.092,.108],[2.74,.124,.051,.094],[4.68,.044,.034,.061],[5.51,.002,.002,.016]],1.16,1.14),s([[.04,.002,.002,.077],[.51,.107,.111,.224],[.86,.085,.099,.324],[1.34,.048,.043,.428],[1.83,.002,.002,.461]],1.41,.55),s([[.76,.005,.005,.052],[1.28,.103,.071,.128],[1.84,.072,.075,.196],[2.48,.028,.032,.286],[2.94,.002,.002,.309]],1.66,.62),s([[1.82,.002,.002,.046],[2.22,.122,.142,.125],[2.81,.167,.141,.163],[3.47,.168,.098,.131],[4.38,.096,.048,.102],[6.34,.002,.002,.024]],1.19,.71)}return t.build(r,{outline:!1,shadow:!1,name:"车头 · 卷浪与飞白"})}function $c(r,t){const e=new B,s=4547451,i=9940662,o=10662580;for(let n=0;n<Y;n+=le){const a=n+le*.5;for(const l of[-1,1]){const c=l*.806,h=le/t;for(let u=0;u<t;u++){const d=a+(u+.5-t/2)*h;e.box([c,-.522,d],[1.07,.135,h-.023/t],i),e.box([c,-.896,d],[.51,.63,h-.07/t],s),e.box([c,-1.257,d],[.82,.105,h-.035/t],6786464)}for(const u of[-.39,.39])e.box([c,-1.389,n+u],[.739,.16,.5],3231329);for(let u=0;u<6;u++)e.box([c,-.9,n+1.5+3*u],[.78,.625,.126],8165532)}for(let l=0;l<6;l++)e.box([0,-.791,n+3*l],[2.854,.405,.197],s);e.extrude([[-1.9,0],[1.9,0],[1.9,-.42],[.85,-1.19],[-.85,-1.19],[-1.9,-.42]],1.564,[0,-1.466,n],o,.033),e.box([0,-1.536,n],[3.94,.159,1.69],i),e.rod([0,Se+.61,n],[0,-2.323,n],1.14,7178129,12,_.Paint,.789);for(const l of[-2.58,-6,-11,-16,-21]){const c=.85+(-l-2)*.017;e.rod([0,l-.125,n],[0,l+.125,n],c,s,12),e.rod([0,l+.125,n],[0,l+.174,n],c+.027,i,12)}e.box([0,Se+.379,n],[3.94,1.23,3.37],5533565,.131),e.rod([0,Se+.929,n],[0,Se+1.512,n],1.58,o,12,_.Paint,1.23);for(const l of[-1,1]){const c=n+re;e.box([l*2.13,-.694,c],[2.77,.205,.457],s),e.rod([l*1.04,-1.218,c],[l*3.229,-.729,c],.111,i,8),e.rod([l*Mt,-.867,c],[l*Mt,-.412,c],.329,o,10),e.box([l*2.116,-1.737,n],[1.13,.331,.762],s)}}return e.build(r,{name:"海上高架 · 箱梁与深水墩",outline:!1,shadow:!1})}function $r(r,t=1){const e=new U,s=new B,i=new B;for(let c=0;c<48;c++){const h=(c+.5)*Y/48;s.box([0,-.354,h],[2.913,.207,.276],c%3===0?6310718:7888195);for(const u of[-1,1])s.box([u*.781,-.226,h],[.341,.053,.247],qe),s.rod([u*.956,-.219,h],[u*.956,-.156,h],.036,ea,6)}for(const c of[-1,1]){const h=c*.781;for(let u=0;u<t;u++){const d=Y/t,f=(u+.5)*d;s.extrude([[-.12,-.214],[.12,-.214],[.12,-.174],[.045,-.151],[.043,-.119],[.086,-.098],[.086,-.031],[-.086,-.031],[-.086,-.098],[-.043,-.119],[-.045,-.151],[-.12,-.174]],d,[h,0,f],9944775,.006,N,_.Metal),s.box([h,-.027,f],[.102,.009,d],12839150,0,N,_.Metal)}for(let u=0;u<Y;u+=le){s.box([h,-.021,u],[.103,.006,.029],ys);for(const d of[-1,1]){s.box([h+d*.065,-.127,u],[.048,.091,.651],qe,.009);for(const f of[-.21,-.087,.087,.21])s.rod([h+d*.086,-.124,u+f],[h+d*.107,-.124,u+f],.024,ea,6)}}}const o=c=>6.745-4*.739*(c/Y)*(1-c/Y);for(let c=0;c<_s;c++){const h=c*Y/_s,u=(c+1)*Y/_s;i.rod([0,rs(h),h],[0,rs(u),u],Nh,ys,8,_.Metal),i.rod([0,o(h),h],[0,o(u),u],.025,qe,8),i.rod([St-.29,o(h)-.094,h],[St-.29,o(u)-.094,u],.024,qe,8),c%3===0&&i.rod([0,o(h),h],[0,rs(h),h],.018,ys,6)}const n=new B;n.rod([St,-1.606,0],[St,7.253,0],.126,6322567,12,_.Metal,.079),n.rod([St,-1.051,0],[St,.557,0],.218,3755102,10);for(let c=0;c<4;c++)n.rod([St,.337+c*.236,0],[St,.46+c*.236,0],.144,c%2===0?16759352:ys,8);for(const c of[4.886,5.757,6.848])n.rod([St,c-.057,0],[St,c+.053,0],.147,ys,8);n.rod([St,6.803,0],[.356,6.803,0],.055,qe,8),n.rod([St,4.875,0],[-.253,6.806,0],.045,qe,8),n.rod([St,5.758,0],[-.892,5.709,0],.039,ys,7),n.rod([-.892,5.709,0],[0,rs(0)+.027,0],.021,qe,7),n.rod([St-.497,6.649,0],[St,6.649,0],.048,qe,8);const a=nt("bracket",r,{outline:!1,shadow:!1});a.position.x=St;const l=new U;return l.name="悬臂总成",l.add(n.build(r,{name:"斜撑立柱"}),a),e.add(s.build(r,{outline:!1,shadow:!1,name:"水下路基"}),i.build(r,{surface:"cable",name:"接触网"}),l,$c(r,t)),e}function Gr(r){const t=new U;return t.add(nt("lantern",r,{outline:!1})),t}function Gc(r){const t=new B;return t.box([0,Se-.6,0],[698,1.2,698],408161),t.build(r,{outline:!1,shadow:!1,name:"深水海床"})}function Xc(r,t,e){const s=new U,i=[],o=Math.round(6*e),n=Math.round(9*e),a=new K,l=new R,c=[];for(let v=0;v<Math.min(3,o);v++){const b=new ot(new vt().add("reed"+v).bake(),r.materials.leaves,Math.ceil((o-v)/3));b.name=["海菖蒲","长叶草","宽叶藻"][v],b.instanceMatrix.setUsage(ct),c.push(b),s.add(b)}for(let v=0;v<o;v++)i.push([0,.429,0]);const h=n?new vt().add("fish").bake():void 0,u=[];if(h)for(let v=0;v<2;v++){const b=new ot(h,r.materials.paint,n);b.name="浅海鱼群",u.push(b),s.add(b)}const d=[...c,...u].map(v=>({mesh:v,local:new Re})),f={x:0,z:0,yaw:0,bank:0};let m=0,p=0;function x(v){const b=et(v^73244475);t=b()*1e3,m=2.6+b()*3.5,p=14.8+b()*6.5;const w=b()*Y;for(let M=0;M<o;M++){const k=M%3===1?14.75+b()*8.93:(M%6===2?-1:1)*(2.67+b()*2.53),z=.96+lt(w+(M+b()*.8)*(Y-2)/o,Y-2);i[M][0]=k,i[M][2]=z,a.makeRotationY(b()*H).scale(l.set(.85+.38*b(),.81+.36*b(),.84+.28*b())),a.setPosition(k,0,z),c[M%3].setMatrixAt(Math.floor(M/3),a)}for(const M of c)M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere();for(const M of u){M.count=n;for(let k=0;k<n;k++)a.makeRotationY((b()-.5)*.493).scale(l.setScalar(.626+.44*b())),a.setPosition(b()*1.678,-.203-b()*.489,b()*3.916),M.setMatrixAt(k,a);M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere()}for(const{mesh:M,local:k}of d)k.copy(M.boundingSphere)}x(t);const y=new Qe(s);return{group:s,anchors:i,reseed:x,stream(v,b,w,M){const k=Math.max(0,-v-Y,v),z=b*Mi(k);if(s.position.z=v,s.visible=z>.001,!s.visible)return;y.coverage(z),y.select(k,w,M);const A=40+M*19,T=1-S(A,A+57,k);for(const P of u)P.count=Math.round(n*T),P.visible=P.count>0},curveBounds(v,b){for(const{mesh:w,local:M}of d){const k=w.boundingSphere;if(w.frustumCulled=!0,k.copy(M),k.radius=k.radius*1.16+(w.name==="浅海鱼群"?.29:2.7),!v.bent)continue;w.updateMatrix();const z=k.center.applyMatrix4(w.matrix);v.sample(b+z.z,z.x,f),z.set(f.x,z.y,f.z-b).applyMatrix4(a.copy(w.matrix).invert())}},setCovered(v,b){const w=c[v%3],M=Math.floor(v/3),k=b?-2.4:0;w.getMatrixAt(M,a),a.elements[13]!==k&&(a.elements[13]=k,w.setMatrixAt(M,a),w.instanceMatrix.needsUpdate=!0)},update(v){if(!u.length||!u[0].visible)return;const b=v*.347+t;u[0].position.set(m+1.039*Math.sin(b),.032*Math.cos(v*2.44),9+lt(t*3.708,12)+4.716*Math.cos(b)),u[0].rotation.y=Math.atan2(-1.039*Math.cos(b),4.716*Math.sin(b));const w=v*.362+t;u[1].position.set(p+1.733*Math.cos(w),.057*Math.sin(v*1.56),17+Math.sin(t)*8.263+4.571*Math.sin(w)),u[1].rotation.y=Math.atan2(1.733*Math.sin(w),-4.571*Math.cos(w))}}}const Ts=109;function Zc(r,t){r.updateMatrixWorld(!0);const e=new R,s=new R,i=new Map,o=new U;return r.traverse(n=>{if(!(n instanceof J))return;let a=i.get(n.geometry);if(!a){let c=function(f){const m=Ts-f.x,p=(f.z-t)/Ts;return f.set(Ts-m*Math.cos(p),f.y,m*Math.sin(p))};a=n.geometry.clone(),i.set(n.geometry,a);const h=a.getAttribute("position"),u=["normal","inkNormal","aTangent"].map(f=>a.getAttribute(f)).filter(Boolean),d=a.getAttribute("aCenter");for(let f=0;f<h.count;f++){e.fromBufferAttribute(h,f).applyMatrix4(n.matrixWorld);const m=(e.z-t)/Ts,p=Math.cos(m),x=Math.sin(m);c(e),h.setXYZ(f,e.x,e.y,e.z);for(const y of u)s.fromBufferAttribute(y,f).transformDirection(n.matrixWorld),y.setXYZ(f,s.x*p+s.z*x,s.y,s.z*p-s.x*x);d&&(c(e.fromBufferAttribute(d,f).applyMatrix4(n.matrixWorld)),d.setXYZ(f,e.x,e.y,e.z))}a.computeBoundingSphere()}const l=new J(a,n.material);l.name=n.name,l.layers.mask=n.layers.mask,l.renderOrder=n.renderOrder,o.add(l)}),o}class Yc{constructor(t,e){g(this,"root",new U);g(this,"origin");g(this,"level");g(this,"serial",-1);g(this,"entry",0);g(this,"exit",0);g(this,"split",!1);g(this,"recovery");g(this,"rejoin",0);g(this,"coasting",!1);g(this,"guide",new at);this.scene=t,this.palette=e,this.root.name="星月夜 · 临海弯道",this.root.visible=!1,t.add(this.root)}get reserved(){return this.split&&this.rejoin<52}prepare(t){if(!this.level){if(!this.origin){const e=this.origin=$r(this.palette,18);for(const s of[-1,1]){const i=Gr(this.palette);i.position.set(s*Mt,0,re+Y/2),i.rotation.y=s<0?Math.PI:0,e.add(i)}if(!t)return}do this.root.add(Zc(this.origin,Y*(this.root.children.length+1)));while(t&&this.root.children.length<5);this.root.children.length===5&&(Bt(this.origin),this.origin=void 0,this.level=_e(this.root))}}update(t,e,s,i,o){const n=e.active==="starry",a=n||s,l=t+Zt,c=this.split&&this.serial===e.serial;if(this.root.visible=!1,this.recovery&&(this.recovery.visible=!1),this.guide.set(0,0),this.guide.returnZ=void 0,this.coasting&&!a&&!e.active&&this.serial+1===e.serial&&l-this.exit*Y<5*Y){this.rejoin=l-this.exit*Y,this.root.position.set($,0,this.rejoin),this.root.scale.z=-1,this.root.visible=!0,this.guide.set(this.rejoin,-1);return}if(this.coasting=e.letter&&n&&e.age>e.duration-1.15,a){const m=o===void 0?l+(n?-e.age:e.remaining)*Q:o+Zt;if(!c){this.serial=e.serial;const p=Math.floor((m-(e.preview?-68:72))/Y);this.entry=e.preview?p:Math.max(p,Math.ceil((l+37)/Y))}this.exit=Math.ceil((m+e.duration*Q-(e.letter?2:91))/Y)}else{const m=l-this.entry*Y;if(!c||!this.level||e.remaining>18||m<-48||m>6*Y+76){this.split=!1;return}this.exit=this.entry+6}this.split=!0,this.prepare(n||e.remaining<14),this.level?.(i);const h=l-this.entry*Y,u=l-this.exit*Y;this.rejoin=u;const d=!a||h<-u,f=d?h:u;this.root.position.set($,0,f),this.root.scale.z=d?1:-1,this.root.visible=!!this.level&&Math.abs(f)<248,this.guide.set(f,this.root.visible?this.root.scale.z:0),a||(this.recovery||(this.recovery=this.root.clone(),this.recovery.name="临海弯道 · 回接",this.scene.add(this.recovery)),this.recovery.visible=Math.abs(u)<248,this.recovery.position.z=u,this.recovery.scale.z=-1,this.guide.returnZ=u)}straight(t){return!this.split||!this.level||t<=this.entry||t>this.exit}dispose(){this.origin&&Bt(this.origin),this.recovery?.removeFromParent(),Bt(this.root)}}function sa(r,t,e,s){if(!t||(r-s)*t<0)return 0;const i=Math.hypot(e-$-Ts,s-r);return(1-S(6,31,Math.abs(i-Ts)))*S(0,20,(r-s)*t)}function Xr(r,t,e){const s=sa(r.x,r.y,t,e);return r.returnZ===void 0?s:Math.max(s,sa(r.returnZ,-1,t,e))}class Kc{constructor(t,e){g(this,"pivot",new R);g(this,"letter",new Qh);g(this,"wide",ci(1));g(this,"width",1);g(this,"height",1);g(this,"orbit",0);g(this,"yaw",0);g(this,"zoom");g(this,"lift",0);g(this,"approach",0);g(this,"passing",0);g(this,"previous",[NaN,NaN,NaN,NaN]);this.camera=t,this.zoom=Number(e)}resize(t,e){this.width=t,this.height=e,this.wide=ci(t/e),this.previous[0]=NaN}update(t,e,s,i,o,n,a=!1,l=0,c=0,h=0,u=0,d=0,f=!1,m,p){const x=this.camera,y=this.wide,v=zt.lerp;p&&p.age<19&&(e=!0,s=0),this.zoom=a?Number(e):X(this.zoom+t*(e?1:-1)/(1.34+1.04*this.orbit)),this.yaw=Math.abs(this.yaw-s)<1e-4?s:Lt(this.yaw,s,3.57,t),this.orbit=X(i,this.orbit-t*.58,this.orbit+t*.58),this.lift=Lt(this.lift,n,3.6,t),this.approach=Lt(this.approach,o,4.2,t),this.passing=Lt(this.passing,l,5.3,t);const b=f&&!p?S(0,10,d)*(1-S(80,90,d)):0,w=S(0,1,this.zoom)*(1-c),M=this.width/this.height,k=(Ht.yaw+this.yaw*(1-.668*b*(1-S(.39,1.04,M))))*Math.PI/180,z=w?Oh(this.width/this.height,this.yaw,this.orbit):void 0,A=z?v(k,Math.atan2(z.x,-z.z),w*(1-b)):k,T=this.passing*w*(1-S(.06,.43,this.orbit)),P=(z?v(y.distance,Math.hypot(z.x,z.z),w):y.distance)+3.75*T,C=v(23.1,19.8,w)+1.7*T,E=S(0,.59,u),I=b*S(39,50,d)*(1-S(54,65,d)),D=w*(1-I),O=Math.min(68,Math.max(37,y.distance*v(1.105,.85,D))),W=v(v(v(P,68,c),C,E),O,b);this.pivot.set(0,v(v(2.059,2.05,w)-h*.65,-12,c),-1.5*(1-w));const V=u*this.lift;this.pivot.x+=V*8.54,this.pivot.z+=V*2.26-I*w*Ht.pivotAhead;const Z=W*Math.sin(A),q=S(-12,-3,Z)*(1-S(11,18,Z)),L=(3.3+9.8*this.lift)*this.approach,F=v(this.pivot.y+y.distance*Ht.pitch,z?.y??0,w)+L*(1-w)+w*this.approach*S(0,13,Z)*2.1,j=v(6.74,4.61,w)+.72*this.lift,G=v(.111,.073,D),st=v(v(v(F-h*.46*(1-w),47,c),j,E),this.pivot.y+G*W,b),rt=this.pivot.z-W*Math.cos(A),pt=m?Xr(m,Z,rt):0,mt=Math.max(st,v(2.05,8.65,q)),bt=Math.max(0,9.92-mt)*pt;x.position.set(Z,mt+bt,rt);let xt=v(y.fov,z?.fov??y.fov,w)+T*3.35;p&&(xt=this.letter.arrive(p,x.position,xt,M,this.orbit));const Ct=p?this.letter.frame(p,x.position,this.pivot,M,a):void 0;x.lookAt(this.pivot);const Nt=Math.min(77,Math.atan(v(.744,.683,D)/M)*360/Math.PI),Ue=v(Math.max(49,y.fov),Math.max(34,xt),w);let ve=v(v(v(xt,Math.min(80,Math.max(56,y.fov)),c),Ue,E),Nt,b),We=v(v(v(v(y.offsetX,z?.offsetX??y.offsetX,w),-.09,c),.022,V),-.122,b);const Ai=-.044-(G+bt/W)/(2*Math.tan(Nt*Math.PI/360)),dt=v(v(y.offsetY,z?.offsetY??y.offsetY,w)+.108*T+h*.069,.004,c);let Qt=v(v(dt,-.028,V),Ai,b);Ct&&(ve=v(ve,Ct.fov,Ct.k),We=v(We,Ct.dx,Ct.k),Qt=v(Qt,Ct.dy,Ct.k));const Ie=.11+1.3*q*(1-(Ct?.k??0)),he=this.previous;return(he[0]!==ve||he[1]!==We||he[2]!==Qt||he[3]!==Ie)&&(x.fov=he[0]=ve,he[1]=We,he[2]=Qt,x.near=he[3]=Ie,x.setViewOffset(this.width,this.height,this.width*We,this.height*Qt,this.width,this.height)),x.updateMatrixWorld(),w>.01}}const Ls=Math.PI/180,Xs=Ht.yaw*Ls,wo=Math.atan(Ht.pitch),bo=(r,t)=>r+Math.atan2(Math.sin(t-r),Math.cos(t-r)),qt=zt.lerp;function Jc(r,t){return 2*Math.atan(18/(Math.max(1,t)*r))/Ls}function Qc(r,t){return 18/(Math.max(1,t)*Math.tan(r*Ls*.5))}class t0{constructor(t){g(this,"filmCamera",new js(42,1,.11,650));g(this,"film",new Kc(this.filmCamera,!1));g(this,"focus",new R);g(this,"eye",new R);g(this,"savedEye",new R);g(this,"savedRotation",new It);g(this,"home",ci(1));g(this,"width",1);g(this,"height",1);g(this,"yaw",Xs);g(this,"pitch",wo);g(this,"radius",40);g(this,"goal",Xs);g(this,"targetPitch",wo);g(this,"distance",40);g(this,"defaultDistance",!0);g(this,"drift",0);g(this,"parallax",0);g(this,"ready",!1);g(this,"keys",new Set);g(this,"movie",0);g(this,"entered",!1);g(this,"shutter");g(this,"previousFilm",{fov:42,x:0,y:0});g(this,"startY",Xs);g(this,"dragging",!1);g(this,"coastX",0);g(this,"coastY",0);g(this,"holdTime",0);this.camera=t}get locked(){return this.entered||this.movie>.001}get focal(){return Qc(this.camera.fov,this.width/this.height)}get range(){return this.camera.position.distanceTo(this.focus)}get isPhoto(){return!!this.shutter}resize(t,e){this.width=t,this.height=e,this.home=ci(t/e),this.film.resize(t,e),this.defaultDistance&&(this.distance=this.homeDistance()),this.ready||(this.radius=this.distance)}homeDistance(){return X(this.home.distance*Math.hypot(1,Ht.pitch),6,100)}reset(){this.locked&&!this.isPhoto||(this.goal=bo(this.yaw,Xs),this.targetPitch=wo,this.defaultDistance=!0,this.distance=this.homeDistance(),this.coastX=this.coastY=this.drift=this.parallax=0,this.keys.clear())}photo(t){if(t&&!this.shutter){if(this.shutter={yaw:this.goal,pitch:this.targetPitch,radius:this.distance,home:this.defaultDistance},this.defaultDistance=!1,this.locked){const e=this.camera.position;this.yaw=this.goal=Math.atan2(e.x,-e.z-Ht.pivotAhead),this.pitch=this.targetPitch=Math.atan2(e.y-2.059,Math.hypot(e.x,e.z+Ht.pivotAhead)),this.radius=this.distance=X(e.distanceTo(this.focus),6,100),this.defaultDistance=!1}}else!t&&this.shutter&&(this.goal=bo(this.yaw,this.shutter.yaw),this.targetPitch=this.shutter.pitch,this.distance=this.shutter.radius,this.defaultDistance=this.shutter.home,this.shutter=void 0,this.locked&&(this.yaw=this.goal,this.pitch=this.targetPitch,this.radius=this.distance));this.drift=this.coastX=this.coastY=0,this.keys.clear()}orbit(t,e){this.goal+=t,this.targetPitch=X(this.targetPitch+e,-12*Ls,84*Ls),this.parallax=0}zoom(t){this.distance=X(this.distance*t,6,100),this.defaultDistance=!1}bind(t,e){const s=new Map;let i=0,o=0,n=0,a=0,l=0,c=0;const h=()=>{const[p,x]=Array.from(s.values());return Math.max(4,Math.hypot(p.x-x.x,p.y-x.y))},u=()=>!this.locked||this.isPhoto,d={signal:e},f=()=>{s.clear(),this.keys.clear(),this.dragging=!1,this.coastX=this.coastY=this.parallax=0};window.addEventListener("blur",f,d),document.addEventListener("visibilitychange",f,d),window.addEventListener("keydown",p=>{!u()||p.ctrlKey||p.altKey||p.metaKey||p.isComposing||p.target instanceof Element&&p.target.closest("input,select,textarea,[contenteditable]")||["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(p.key)&&(p.preventDefault(),!p.repeat&&!this.keys.has(p.key)&&this.orbit(p.key==="ArrowLeft"?-.012:p.key==="ArrowRight"?.012:0,p.key==="ArrowUp"?.009:p.key==="ArrowDown"?-.009:0),this.keys.add(p.key))},d),window.addEventListener("keyup",p=>this.keys.delete(p.key),d),t.addEventListener("contextmenu",p=>p.preventDefault(),d),t.addEventListener("pointerdown",p=>{!u()||p.button!==0||s.size>=2||(t.setPointerCapture(p.pointerId),s.set(p.pointerId,{x:p.clientX,y:p.clientY,time:p.timeStamp}),this.dragging=!0,this.parallax=this.coastX=this.coastY=0,s.size===1?(l=p.timeStamp,a=0):(c=h(),a=999,i=0))},d),t.addEventListener("pointermove",p=>{if(!u())return;const x=s.get(p.pointerId);if(!x){if(!s.size&&p.pointerType==="mouse"&&!this.isPhoto&&!p.buttons){const w=t.getBoundingClientRect();this.parallax=X(2*(p.clientX-w.left)/Math.max(1,w.width)-1,-1,1)*3*Ls}return}const y=p.clientX-x.x,v=p.clientY-x.y,b=X((p.timeStamp-x.time)/1e3,.008,.09);if(x.x=p.clientX,x.y=p.clientY,x.time=p.timeStamp,a+=Math.hypot(y,v),s.size===2){const w=h();this.zoom(c/w),c=w}else{const w=-y*Math.PI/Math.max(330,t.clientWidth),M=v*1.57/Math.max(335,t.clientHeight);this.orbit(w,M),this.coastX=qt(this.coastX,X(w/b,-4.6,4.6),.36),this.coastY=qt(this.coastY,X(M/b,-1.48,1.48),.36),this.holdTime=performance.now()}},d);const m=p=>{s.delete(p.pointerId)&&(this.dragging=!!s.size,(performance.now()-this.holdTime>90||p.type!=="pointerup")&&(this.coastX=this.coastY=0),p.type==="pointerup"&&!s.size&&a<9&&p.timeStamp-l<280&&(i&&p.timeStamp-i<330&&Math.hypot(o-p.clientX,n-p.clientY)<42?(this.reset(),i=0):(i=p.timeStamp,o=p.clientX,n=p.clientY)))};for(const p of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(p,m,d);t.addEventListener("pointerleave",()=>{this.parallax=0},d),t.addEventListener("wheel",p=>{if(!u())return;p.preventDefault();const x=p.deltaY*(p.deltaMode===1?16:p.deltaMode===2?t.clientHeight:1);this.zoom(Math.exp(X(x*.00131,-.61,.61)))},{passive:!1,signal:e})}advance(t,e){if(!this.locked||this.isPhoto){const s=a=>Number(this.keys.has("Arrow"+a)),i=s("Right")-s("Left"),o=s("Up")-s("Down");if((i||o)&&this.orbit(i*t*H/12,o*t*.56),!this.dragging&&Math.abs(this.coastX)+Math.abs(this.coastY)>.001){const a=e?84:10.5,l=Math.exp(-t*a);this.orbit(this.coastX*(1-l)/a,this.coastY*(1-l)/a),this.coastX*=l,this.coastY*=l}const n=e?32:this.dragging?22:9.5;this.drift=Lt(this.drift,e?0:this.parallax,3.9,t),this.yaw=Lt(this.yaw,this.goal,n,t),this.pitch=Lt(this.pitch,this.targetPitch,n,t),this.radius=Lt(this.radius,this.distance,9.5,t)}else this.keys.clear()}update(t,e,s=!1,i){const{route:o,passage:n,letter:a,traffic:l}=e,c=e.palette.u,h=this.camera,u=this.filmCamera,d=this.home,f=this.width/this.height,m=c.uPassage.value.x;if(!this.isPhoto){const T=!!a||n==="starry",P=T&&o.passage.active?S(0,a?5:7,o.passage.duration-o.passage.age):1;T&&!this.entered&&(this.startY=this.yaw+this.drift,this.coastX=this.coastY=0),this.entered=T,this.movie=T?Math.min(P,this.movie+t/(a?1.86:4.8)):Math.max(0,this.movie-t/1.53),(T||this.movie===0)&&(this.film.update(t,!1,0,o.platformOrbit,e.platformProximity,e.doubleStop,s,l.proximity,0,0,0,o.passage.age,n==="starry",e.branch.guide,a),this.savedEye.copy(u.position),this.savedRotation.copy(u.quaternion),this.previousFilm={fov:u.fov,x:(u.view?.offsetX??0)/this.width,y:(u.view?.offsetY??0)/this.height})}this.advance(t,s);const p=this.isPhoto?0:S(0,1,this.movie),x=this.yaw+this.drift,y=this.radius*Math.cos(this.pitch),v=qt(2.059,-12,m)-.61*c.uPassage.value.y,b=y*qt(1,1.67,m);this.focus.set(0,v,-1.5),this.eye.set(b*Math.sin(x),Math.max(.96,v+this.radius*Math.sin(this.pitch)+m*(54*this.radius/41)),this.focus.z-b*Math.cos(x)),m>0&&this.eye.sub(this.focus).clampLength(6,100).add(this.focus);const w=Xr(e.branch.guide,this.eye.x,this.eye.z);this.eye.y+=Math.max(0,9.92-this.eye.y)*w,(!p||p<.999)&&e.protectCamera(this.focus,this.eye,t);let M=i?Jc(i,f):qt(d.fov,Math.min(80,Math.max(56,d.fov)),m);const k=Math.sin(x)/Math.sin(Xs);let z=qt(d.offsetX,-.09,m)*k,A=qt(d.offsetY+c.uPassage.value.y*.057,.004,m);if(h.position.copy(this.eye),h.lookAt(this.focus),p>0){const T=this.savedEye,P=Math.atan2(T.x,-T.z-Ht.pivotAhead),C=qt(this.startY,bo(this.startY,P),p),E=qt(Math.hypot(this.eye.x,this.eye.z+Ht.pivotAhead),Math.hypot(T.x,T.z+Ht.pivotAhead),p);h.position.set(E*Math.sin(C),qt(this.eye.y,T.y,p),-1.5-E*Math.cos(C)),h.lookAt(this.focus),h.quaternion.slerp(this.savedRotation,p),M=qt(M,this.previousFilm.fov,p),z=qt(z,this.previousFilm.x,p),A=qt(A,this.previousFilm.y,p)}return h.fov=M,h.near=qt(.105,u.near,p),h.setViewOffset(this.width,this.height,this.width*z,this.height*A,this.width,this.height),h.updateMatrixWorld(),this.ready=!0,h.position.length()<25}}class e0{constructor(t){g(this,"group",new U);g(this,"lamplight");g(this,"pools");g(this,"transform",new K);g(this,"color",new Jt);g(this,"glow");g(this,"contact");this.u=t,this.group.name="海堤车灯 · 桥面投光";const e=s=>new tt({name:s?"Sea/LampGlass":"Sea/RoadShade",uniforms:t,transparent:!0,depthWrite:!1,blending:s?ss:mn,vertexShader:`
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
        }`});this.glow=e(!0),this.contact=e(!1),this.lamplight=new ot(new yi(1,1),this.glow,820),this.pools=new ot(new Fs(1,1,.014,12),this.contact,384);for(const s of[this.lamplight,this.pools])s.setColorAt(0,this.color),s.instanceColor.setUsage(ct),s.instanceMatrix.setUsage(ct),s.count=0,s.frustumCulled=!1,s.renderOrder=s===this.pools?2:4,this.group.add(s)}begin(){this.lamplight.count=this.pools.count=0}put(t,e,s,i,o,n,a,l,c,h){h<=.008||t.count>=t.instanceMatrix.count||(this.transform.makeScale(n,a,l).setPosition(s,i,o).premultiply(e),t.setMatrixAt(t.count,this.transform),t.setColorAt(t.count++,this.color.setHex(c,fe).multiplyScalar(h)))}bridge(t){const e=this.u.uLit.value;if(!(e<.02))for(const s of[-1,1])this.put(this.lamplight,t,s*2.94,27.04,4,1.56,.656,.752,16771507,.83*e),this.put(this.lamplight,t,s*10.11,16.779,.14,.676,.467,.521,16760424,.88*e),this.put(this.pools,t,s*4.8,20.061,4,5.34,1,12.71,16764033,e)}vehicle(t,e,s){const i=this.u.uLit.value,o=t.width,n=t.length*.5,a=n>3.4?1.055:.736,l=t.age*1.58%1<.52?t.indicator:0;s&&this.put(this.pools,e,0,.067,0,o*.747,1,n*1.06,727093,1),i>.03&&s&&this.put(this.pools,e,0,.06,-n-2.65,o*1.14,1,4.243,16772536,i);for(const c of[-1,1])this.put(this.lamplight,e,c*o*.429,a,-n-.071,.446,.371,.496,16774874,i*1.47),this.put(this.lamplight,e,c*o*.429,a+.107,n+.022,.401,.336,.458,16724507,i*.877+.883*t.brake),c===l&&this.put(this.lamplight,e,c*o*.506,a+.112,n-.113,.396,.341,.447,16746252,1.19);if(t.model>=28){const c=Math.cos(t.age*12.54)>0?1:-1;this.put(this.lamplight,e,c*.42,[1.65,2.56,3.04][t.model-28],1.09-n,1.078,.604,.622,c===1?16720662:2589695,1.22)}}finish(){for(const t of[this.lamplight,this.pools])t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0)}dispose(){this.glow.dispose(),this.contact.dispose()}}const to=42,s0=20,we=6520726,Ge=12702937,Oe=15331565,bs=10268347,i0=2718616,Ms=3756914,o0=5267575,Yo=16771772;function ia(r){const t=new B,e=r?14:6,s=to/e;for(let i=0;i<e;i++){const o=(i+.5)*s;t.box([0,19.764,o],[24.69,.357,s+.006],Ge),t.box([0,19.968,o],[24.04,.064,s+.003],o0,0,N,_.Platform),t.box([0,20.32,o],[.624,.66,s+.01],bs),t.box([0,20.69,o],[.696,.09,s+.01],Oe);for(const n of[-1,1]){t.box([n*6.01,18.57,o],[8.19,1.893,s+.006],we),t.box([n*6.01,17.59,o],[8.84,.194,s+.03],Ge),t.box([n*11.04,19.436,o],[2.488,.339,s],i0),t.box([n*12.109,20.074,o],[.411,.289,s],bs),t.box([n*12.135,20.517,o],[.095,.119,s],Ge,0,N,_.Metal);for(const a of[.667,10.901])t.box([n*a,20.016,o],[.159,.027,s],Oe);r&&(t.box([n*12.14,20.824,o],[.111,.074,s],Oe,0,N,_.Metal),t.box([n*12.107,20.477,o],[.129,.765,.119],we),t.box([n*12.198,20.557,o],[.08,.117,.27],i%2?Yo:16741685,0,N,_.Neon),t.rod([n*10.11,18.281,o],[n*11.897,19.438,o],.112,bs,6),i%3===0&&(t.rod([n*.405,20.49,o],[n*.405,21.02,o],.044,Ms,5),t.box([n*.404,21.042,o],[.142,.156,.069],16757576,0,N,_.Neon)))}}for(const i of[-1,1]){for(const a of[4.145,7.638])for(let l=0;l<6;l++)t.box([i*a,20.019,1.741+7*l],[.15,.03,3.502],Oe);for(const a of[2.14,9.55])t.box([i*a,17.416,0],[1.33,.314,1.482],Ms),t.box([i*a,17.215,0],[1.558,.158,1.777],we);const o=i*5.379;t.rod([o,Se-.6,0],[o,12.964,0],1.645,bs,r?12:7,_.Paint,1.242),t.rod([o,-1.49,0],[o,.798,0],1.872,we,10);for(const a of[1.41,10.653,12.07])t.rod([o,a,0],[o,a+.156,0],a<2?1.55:1.326,we,10);const n=[[-5.128,0],[5.128,0],[5.128,-.742],[3.91,-1.298],[1.076,-4.702],[-1.076,-4.702],[-3.91,-1.298],[-5.128,-.742]];if(t.extrude(n,2.362,[o,17.128,0],Ge,0),t.box([o,17.069,0],[10.776,.214,2.618],bs),r)for(const a of[-1,1])t.rod([o+a*.6,11.514,0],[o+a*4.199,16.421,0],.408,we,6),t.box([o+a*4.706,16.741,-1.242],[.468,.214,.148],Yo,0,N,_.Lamp)}t.box([0,20.028,0],[23.88,.039,.12],Ms),t.box([0,12.759,0],[10.732,1.046,1.803],we),t.box([0,13.264,0],[10.732,.162,1.993],Ge),t.rod([0,20.47,4],[0,27.04,4],.121,Ms,8,_.Metal,.078);for(const i of[-1,1])t.tube([[0,26.141,4],[i*.62,26.964,4],[i*1.618,27.226,4],[i*2.879,27.22,4]],.069,we,r?8:3,5),t.box([i*2.92,27.213,4],[1.074,.206,.464],Ms),t.box([i*2.92,27.087,4],[.991,.084,.422],16769705,0,N,_.Lamp);return t.bake()}function n0(){const r=new B;for(const t of[-1,1]){const e=12.247*t;r.rod([e,19.467,0],[e,28.211,0],.168,we,9),r.rod([e,24.521,0],[e-2.5*t,28.274,0],.087,Ge,6),r.box([e,20.547,0],[.434,1.073,.54],bs);for(const i of[-1,1])r.rod([e,28.164,0],[e-.02,28.164,.377*i],.12,Ge,7);const s=t*6.12;r.box([s,27.728,.404],[8.833,3.561,.189],1533789),r.box([s,27.728,-.404],[8.833,3.561,.189],1465740);for(const i of[-1,1]){const o=.517*i;for(const a of[-1,1])r.box([s+a*4.258,27.72,o],[.094,3.226,.043],Oe),r.box([s,27.72+a*1.574,o],[8.557,.108,.043],Oe);const n=s-2.662*i;r.box([n,27.739,o],[.276,2.216,.061],Oe);for(const a of[-1,1])r.box([n+a*.322,28.397,o],[.263,1.226,.065],Oe,0,[0,0,a*.763]);for(let a=0;a<3;a++)r.box([s+.901*i,28.509-a*.369,o],[4.375-a*.546,.139,.056],Oe);for(let a=0;a<6;a++)r.box([s+i*(-.94+a*.716),26.968,o],[.814,.146,.058],16772508,0,[0,0,a%2?.499:-.499]);r.box([s,29.61,o],[1.533,.316,.304],Ms),r.box([s,29.427,o],[1.446,.074,.27],Yo,0,N,_.Lamp)}}for(const t of[-.302,.302])r.rod([-12.231,28.227,t],[12.231,28.227,t],.104,Ge,8);for(let t=-12;t<12;t++)r.rod([t,28.227,-.302],[t+1,28.227,.302],.059,we,5);return r.bake()}function a0(r){const t=new B;t.box([0,.31,0],[1,.411,1],15791613,0,N,_.Enamel),r?(t.box([0,.74,.107],[1,.52,.786],11914974),t.box([0,.632,-.396],[.962,.28,.201],2176339),t.box([0,.806,-.396],[.988,.088,.201],15660543,0,N,_.Enamel)):(t.box([0,.721,.04],[.87,.393,.635],2639715),t.box([0,.953,.04],[.848,.1,.59],15660543,0,N,_.Enamel));for(const e of[-1,1]){for(const s of[-.318,.318])t.box([e*.445,.147,s],[.136,.301,.113],1385529);t.box([e*.353,.386,-.505],[.282,.14,.046],16777179,0,N,_.Lamp),t.box([e*.353,.39,.505],[.257,.15,.044],15807033,0,N,_.Signal)}return t.bake()}function r0(r,t){const i=[],o=[],n=[],a=t%939*.163;for(let h=0;h<19;h++)for(let u=0;u<=222;u++){const d=(u/222-.5)*922,f=(h-8)/8,m=z=>.5+.5*Math.sin(z),x=80+(11*Math.sin(d*.021+a)+6*Math.cos(d*.052+.8))+f*41+2.2*Math.sin(1.993*h+u*.069),y=m(d*.0461+a*.16),v=22+37*Math.pow(y,1.52)+10*m(d*.104+1.73)+5*m(d*.252+a),b=5.3*m(.078*d+h*.46)+3.11*Math.sin(1.69*u+h*.352)*Math.cos(h*.67),w=(7+15*m(d*.079+a))*Math.exp(-((f+.704)**2)*56),M=-3.8+Math.max(w+b*.63,(v+b)*Math.max(0,1-Math.abs(f)**1.33))*(1-S(322,464,Math.abs(d)));i.push(x,M,d);const k=.62+.26*S(0,67,M)+.046*Math.cos(d*.17+h*.73);if(n.push(49*k,115*k,163*k,0),u<222&&h<18){const z=h*223+u,A=z+222+1;o.push(z,z+1,A,A,z+1,A+1)}}const l=new Vt;l.setAttribute("position",new Kt(i,3)),l.setAttribute("tint",new gn(n,4,!0)),l.setIndex(o),l.computeVertexNormals();const c=r.mesh(l.toNonIndexed(),{surface:"distant",shadow:!1,outline:!1,name:"海堤背岸 · 七十米山脊"});return c.geometry.computeVertexNormals(),l.dispose(),c}const Ko=31,Mo=393,Jo=3.38,l0=.72;function h0(r,t){return r*(-9.14+3.49*t)}const Zr=r=>S(l0,Jo,r.phase),c0=r=>h0(r.direction,r.lane+(r.target-r.lane)*Zr(r));function u0(r,t,e){const s=Number.isFinite(r)?r:t>.5?13:1,i=a=>1-S(.79,2.37,Math.abs(s-a)),o=Math.max(i(8.21),i(18.07));return{spacing:126-53*(S(4.7,7,s)*(1-S(20.5,24,s)))-31*o+e*8,pace:(1-.12*o)*(1-.32*e)}}const oa=[16776695,16777215,16185851,8492976,3490140,12991811,938877,7388608,15443783,11977160,2568520,16575180];function d0(r,t){const e=r(),s=(i,o)=>i+Math.floor(r()*o);return e<.013?s(28,3):t===0&&e<.241?s(19,6):t!==2&&e<(t===0?.327:.107)?s(16,3):t===2&&e<.22?s(25,3):s(0,16)}function Pi(r,t){return r.lane===t||r.target===t}class f0{constructor(t){g(this,"vehicles",[]);g(this,"rand");g(this,"budget",0);g(this,"id",0);g(this,"initialized",!1);g(this,"gaps",Array(6).fill(0));g(this,"lastTravel",0);g(this,"headway",80);g(this,"pace",1);this.rand=et(t^653040749)}add(t,e,s){const i=this.rand,o=d0(i,e),n=Hs("road"+o),l=o>=16&&o<=24||o===30?19.8+4.1*i():o>=25?30.7+i()*5:21.6+3.7*e+i()*5.6,c=o===30?14757933:o===28||o===29?16317695:oa[Math.floor(i()*oa.length)],h={id:this.id++,model:o,color:c,length:n.length,width:n.width,direction:t,lane:e,target:e,speed:l*this.pace,desired:l,mile:s,age:i()*3,phase:0,indicator:0,wait:1.6+i()*9,spacing:1.05+.63*i(),brake:0};this.vehicles.push(h)}supply(t){const e=!this.initialized;for(const s of[-1,1])for(let i=0;i<3;i++){const o=t-s*Mo,n=i+(s>0?3:0),a=()=>this.headway*(.74+.53*this.rand())*(i===2?1.19:1);if(e){for(let l=this.rand()*a();l<Mo*2;l+=a())this.add(s,i,o+s*l);this.gaps[n]=a()}else{let l=1/0;for(const c of this.vehicles)c.direction===s&&Pi(c,i)&&(l=Math.min(l,s*(c.mile-o)));l>this.gaps[n]&&(this.add(s,i,o),this.gaps[n]=a())}}this.initialized=!0}clear(t,e){for(const s of this.vehicles){if(s===t||s.direction!==t.direction||!Pi(s,e))continue;const i=t.direction*(s.mile-t.mile),o=(t.length+s.length)*.5+5.2,n=(s.speed-t.speed)*Jo;if((i>0?i+Math.min(0,n):-i-Math.max(0,n))<o+(i>0?t.speed:s.speed)*.94)return!1}return!0}move(t,e){const s=this.vehicles;this.supply(e);for(let i=s.length-1;i>=0;i--){const o=s[i];if(Math.abs(o.mile-e)>Mo+8){s[i]=s[s.length-1],s.pop();continue}o.age+=t,o.wait-=t;const n=o.direction;let a,l=1/0;for(const m of s){if(m===o||m.direction!==n||!Pi(m,o.lane)&&!Pi(m,o.target))continue;const p=n*(m.mile-o.mile);if(p<=0)continue;const x=p-(o.length+m.length)*.5;x<l&&(l=x,a=m)}const c=o.desired*this.pace,h=3.98+o.speed*o.spacing,u=a&&l<h*2&&c>a.speed+1.21;if(o.lane===o.target&&o.wait<0){const m=u&&o.lane<2&&!(o.lane===1&&o.model>=16&&o.model<25),p=!u&&o.lane>0&&this.rand()<.36,x=m?o.lane+1:p?o.lane-1:o.lane;o.lane!==x&&this.clear(o,x)?(o.target=x,o.indicator=x-o.lane,o.phase=0):o.wait=.88+1.18*this.rand()}o.lane!==o.target&&(o.phase+=t,o.phase>Jo&&(o.lane=o.target,o.wait=4+this.rand()*11,o.phase=o.indicator=0));const d=a?X(a.speed+(l-h)*.48,0,c):c,f=X((d-o.speed)*1.67,-5.8,2.04);o.speed=X(o.speed+f*t,0,Math.max(0,(l-2.7)/t)),o.brake=Lt(o.brake,+(f<-.61||o.speed<7),6,t),o.mile+=n*o.speed*t}}update(t,e,s,i,o,n){if(this.budget+=t,!n&&this.budget<.19&&this.initialized)return;const a=u0(s,i,o);this.headway=a.spacing,this.pace=a.pace,this.initialized||(this.lastTravel=e);const l=Math.max(1,Math.ceil(this.budget/.085)),c=this.budget/l;if(c>0)for(let h=1;h<=l;h++)this.move(c,this.lastTravel+(e-this.lastTravel)*h/l);else this.supply(e);this.lastTravel=e,this.budget=0}}const is=449,p0=to*.5;class m0{constructor(t){g(this,"data",new Float32Array(is*4));g(this,"point",cs());g(this,"phase",0);g(this,"phase2",0);g(this,"texture",new lo(this.data,is,1,dn,fn));const e=et(t^2090724051);this.phase=e()*6.283,this.phase2=e()*6.283,this.texture.name="海堤高速 · 桥面里程"}separation(t){return 88+7.86*Math.sin(this.phase+t*.0057)+4.12*Math.cos(this.phase2-t*.0082)}update(t,e){const s=this.data;for(let i=0;i<is;i++){const o=(i-224)*2,n=this.separation(t-o),a=e.sample(o,0,this.point),l=Math.cos(a.yaw),c=a.x+l*n,h=76+(n-76)*S(47,142,Math.abs(o)),u=Math.max(0,1-Math.abs(c-h)/4);s[i*4]=Math.max(h,c)+u*u;const d=a.z-n*Math.sin(a.yaw),f=i>0?s[(i-1)*4+1]:0;s[i*4+1]=i>224?Math.max(d,f+.38):d}for(let i=224;i>0;i--){const o=s[(i-1)*4+1];s[(i-1)*4+1]=Math.min(o,s[i*4+1]-.38)}for(let i=0;i<is;i++){const o=Math.max(0,i-1)*4,n=Math.min(is-1,i+1)*4,a=s[n]-s[o],l=Math.max(.18,s[n+1]-s[o+1]),c=1/Math.hypot(a,l);s[i*4+2]=l*c,s[i*4+3]=a*c}this.texture.needsUpdate=!0}clearanceAt(t){const e=this.data;let s=0,i=is-1;for(;i-s>1;){const c=s+i>>1;e[4*c+1]<=t?s=c:i=c}const o=4*s,n=X((t-e[o+1])/(e[o+5]-e[o+1])),a=e[o]+(e[o+4]-e[o])*n,l=e[o+2]+(e[o+6]-e[o+2])*n;return a-14.3*(1/Math.max(.48,l)-1)}pointAt(t,e,s,i){const o=X(t*.5+224,0,is-1.00001),n=Math.floor(o)*4,a=this.data,l=o%1,c=a[n+2]+(a[n+6]-a[n+2])*l,h=a[n+3]+(a[n+7]-a[n+3])*l;return i.set(a[n]+(a[n+4]-a[n])*l+e*c,s,a[n+1]+(a[n+5]-a[n+1])*l-e*h),Math.atan2(h,c)}}function na(r,t){const e=r.materials.paint;return new tt({uniforms:r.u,defines:{PAINT:1,[t]:1},vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,name:"Sea/"+t})}function ei(r,t,e,s,i){const o=new ot(t,e,s);return o.instanceMatrix.setUsage(ct),o.frustumCulled=!1,o.name=i,o.count=0,r.add(o),o}class g0{constructor(t,e,s){g(this,"mesh");g(this,"tail");g(this,"color",new Jt);const i=e>=Ko,o=i?a0(e===Ko+1):new vt().add("road"+e).bake(),n=i?180:42;this.tail=new Ce(new Float32Array(n*3),3).setUsage(ct),o.setAttribute("aTail",this.tail),this.mesh=ei(t,o,s,n,i?"远方车流":"海堤车辆 "+(1+e)),this.mesh.setColorAt(0,this.color),this.mesh.instanceColor.setUsage(ct)}push(t,e){const s=this.mesh.count;if(s>=this.mesh.instanceMatrix.count)return;this.mesh.setMatrixAt(s,e),this.mesh.setColorAt(s,this.color.setHex(t.color,fe));const i=t.age*1.58%1<.52;this.tail.setXYZ(s,t.brake,i?t.indicator:0,Math.sin(t.age*12.54)),this.mesh.count++}commit(t){const e=this.mesh;if(e.visible=e.count>0,!e.visible)return;const s=e.geometry.userData.cuts;s&&e.geometry.setDrawRange(0,s[t]),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=this.tail.needsUpdate=!0}}function v0(r){return new tt({name:"Sea/TyreSpray",uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      varying float light;
      void main(){
        light=.6+.38*normal.y;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float light;
      uniform float uRain,uDay;
      void main(){
        gl_FragColor=vec4(mix(vec3(.32,.43,.55),vec3(.83,.92,.98),uDay),.28*light*uRain);
      }`})}class aa{constructor(t,e){g(this,"root",new U);g(this,"span");g(this,"far");g(this,"sign");g(this,"spray");g(this,"material");g(this,"road");g(this,"traffic");g(this,"spine");g(this,"fleets",new Map);g(this,"matrix",new K);g(this,"basis",new pe);g(this,"frustum",new wi);g(this,"vp",new K);g(this,"sphere",new Re);g(this,"roadLights");g(this,"ridge");g(this,"travel",0);g(this,"detail",1);g(this,"density",1);g(this,"drop",0);g(this,"shown",!1);g(this,"reveal",0);g(this,"visibility",0);g(this,"full",!1);this.palette=t,this.root.name="海堤高速 · 双向六车道",this.roadLights=new e0(t.u),this.root.add(this.roadLights.group),this.material=na(t,"MOTOR"),this.road=na(t,"HIGHWAY"),this.spine=new m0(e),t.u.uViaduct.value=this.spine.texture,this.traffic=new f0(e),this.span=ei(this.root,ia(!0),this.road,24,"箱梁、分岔支墩及防撞栏"),this.far=ei(this.root,ia(!1),this.road,24,"远端桥面"),this.sign=ei(this.root,n0(),this.road,8,"跨线门架 · 立体导向标"),this.spray=ei(this.root,new yi(1,0),v0(t.u),320,"轮胎水雾"),this.spray.renderOrder=4,this.root.add(this.ridge=r0(t,e))}update(t,e,s,i,o,n,a){this.travel=s,this.detail=a.detail,this.density=a.particles,this.full=a.reflection>0,this.reveal=X(o,this.reveal-t/3.87,this.reveal+t/3.87),this.visibility=S(0,1,Math.min(this.reveal,e/3.87)),this.drop=-(1-this.visibility)*32,this.root.visible=this.visibility>0,this.ridge.position.set(this.spine.separation(s),-84*(1-this.visibility),0);const l=this.palette.u;this.traffic.update(t,s,i,l.uDay.value,Math.max(l.uRain.value,l.uSnow.value),this.shown&&this.root.visible),this.root.visible&&this.spine.update(s,n)}get clearanceHeight(){return 29.2+this.drop}obstacle(t){if(!(this.visibility<=0||t.y>this.clearanceHeight+17||t.x<48))return this.spine.clearanceAt(t.z)}within(t){const e=this.sphere;if(e.radius=t,this.frustum.intersectsSphere(e))return!0;if(!this.full)return!1;const s=e.center.y;e.center.y=-s;const i=this.frustum.intersectsSphere(e);return e.center.y=s,i}drawVehicle(t,e){const s=this.sphere.center,i=this.travel-t.mile,o=this.spine.pointAt(i,c0(t),s0+this.drop,s),n=s.distanceTo(e.position);if(n>385||!this.within(t.length*.56+3.5))return;const a=n>[139,188,242,289][this.detail],l=a?Ko+ +(t.length>7):t.model;let c=this.fleets.get(l);c||this.fleets.set(l,c=new g0(this.root,l,this.material));const h=this.basis;h.position.copy(s);const u=Zr(t),d=(t.target-t.lane)*4*u*(1-u);h.rotation.set(0,o+(t.direction<0?Math.PI:0)-d*.082,d*.017,"YXZ"),h.scale.set(1,1,1),h.updateMatrix(),this.roadLights.vehicle(t,h.matrix,n<184),a&&h.scale.set(t.width,Hs("road"+t.model).height,t.length),h.updateMatrix(),c.push(t,h.matrix);const f=this.palette.u.uRain.value;if(f<.05||this.density<.05||t.speed<4||n>186)return;const m=Math.min(5,Math.ceil(2.3*this.density*f));for(const p of[-1,1])for(let x=0;x<m&&this.spray.count<320;x++){const y=lt(t.age*2.46+x/m+p*.34,1),v=.183+.73*y;this.matrix.makeScale(.44*v,.53*v,1.86*v),this.matrix.setPosition((p*.36+p*.16*y)*t.width,.134+.29*y,t.length*.34+y*2.54),this.spray.setMatrixAt(this.spray.count++,this.matrix.premultiply(h.matrix))}}draw(t){if(this.shown=!1,!this.visibility)return;this.root.visible=!0,this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));const{span:e,far:s,sign:i,spray:o}=this,n=this.sphere.center;e.count=s.count=i.count=o.count=0,this.roadLights.begin();const a=Math.floor(this.travel/to);for(let l=a-9;l<=a+10;l++){const c=this.travel-l*to;this.spine.pointAt(c+p0,0,10+this.drop,n);const h=n.distanceTo(t.position);if(h>414||!this.within(39))continue;const u=h<[126,172,217,275][this.detail]?e:s;if(this.matrix.makeTranslation(0,this.drop,c),u.setMatrixAt(u.count++,this.matrix),lt(l,5)===0&&i.setMatrixAt(i.count++,this.matrix),h<238&&this.visibility>.9){const d=this.spine.pointAt(c,0,this.drop,n);this.matrix.makeRotationY(d).setPosition(n),this.roadLights.bridge(this.matrix)}}if(this.shown=e.count+s.count>0,!this.shown){let l=!1;for(let c=-360;c<=360;c+=60)if(this.spine.pointAt(c,0,32+this.ridge.position.y,n),n.x+=80,this.within(83)){l=!0;break}if(this.root.visible=l,l){e.visible=s.visible=i.visible=o.visible=!1,this.roadLights.group.visible=!1;for(const c of this.fleets.values())c.mesh.visible=!1}return}this.roadLights.group.visible=!0;for(const l of this.fleets.values())l.mesh.count=0;if(this.visibility>.286)for(const l of this.traffic.vehicles)this.drawVehicle(l,t);this.roadLights.finish();for(const l of this.fleets.values())l.commit(this.detail);for(const l of[e,s,i,o])l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=!0)}get visibleCount(){if(!this.shown||!this.root.visible)return 0;let t=0;for(const e of this.fleets.values())t+=e.mesh.count;return t}dispose(){this.roadLights.dispose(),this.material.dispose(),this.road.dispose(),this.spray.material.dispose(),this.spine.texture.dispose(),Bt(this.root)}}class ra{constructor(t,e){g(this,"value",0);g(this,"velocity",0);g(this,"hold",0);this.speed=t,this.acceleration=e}rebase(t,e){t>0?this.value+=Math.min(t,Math.max(0,e-this.value)):t<0&&(this.value=Math.max(0,this.value+t))}advance(t,e){if(e<=0)return this.value;t>this.value+.001?this.hold=.19:this.hold=Math.max(0,this.hold-e);const s=t>=this.value;!s&&this.hold>0&&(t=this.value);const i=s?10.6:5.1,o=Math.max(1,Math.ceil(e*120)),n=e/o;for(let a=0;a<o;a++){const l=t-this.value,c=i*i*l-2*i*this.velocity;this.velocity=X(this.velocity+n*X(c,-this.acceleration,this.acceleration),-.73*this.speed,this.speed),this.value=Math.max(0,this.value+n*this.velocity)}return Math.abs(this.value-t)<3e-5&&Math.abs(this.velocity)<4e-4&&(this.value=t,this.velocity=0),this.value}}function _i(r,t,e,s,i,o){return Math.max((r-s-.63)/(o+Math.max(0,-i)),(e-t-.63)/(o+Math.max(0,i)))}class x0{constructor(){g(this,"zoom",new ra(.73,2.12));g(this,"rise",new ra(6.8,21));g(this,"slip",new R);g(this,"free",new R);g(this,"limit",0);g(this,"height",0);g(this,"p",cs());g(this,"requested",new R);g(this,"velocity",new R);g(this,"sight",new R);g(this,"inputRate",0);g(this,"lastRadius",0);g(this,"solids",[]);g(this,"count",0);g(this,"trainAlert",0);g(this,"clearAge",0)}collect(t){var l,c;if(!t.visible)return;const e=t.userData.cameraVolumes;if(!e?.length)return;t.updateWorldMatrix(!0,!1);const s=t.matrixWorld.elements,i=Math.hypot(s[0],s[2])||1,o=s[0]/i,n=s[2]/i,a=Math.abs(s[10]*o-s[8]*n);for(const[h,u,d,f,m,p]of e){const x=s[13]+s[5]*m+Math.max(s[1]*h,s[1]*d)+Math.max(s[9]*u,s[9]*f);if(x<.1)continue;const y=(h+d)*.5,v=(u+f)*.5,b=(l=this.solids)[c=this.count++]??(l[c]={x:0,z:0,cos:1,sin:0,halfX:0,halfZ:0,top:0,wide:!1});b.x=s[12]+s[0]*y+s[8]*v+s[4]*m*.5,b.z=s[14]+s[2]*y+s[10]*v+s[6]*m*.5,b.cos=o,b.sin=n,b.halfX=(d-h)*.5*i+Math.abs(s[4])*m*.5,b.halfZ=(f-u)*.5*a+Math.abs(s[6])*m*.5,b.top=x,b.wide=!!p}}plan(t,e,s,i){const{cos:o,sin:n,halfX:a,halfZ:l}=t,c=t.x-e.x,h=t.z-e.z,u=o*c+n*h,d=o*h-n*c,f=o*this.sight.x+n*this.sight.z,m=o*this.sight.z-n*this.sight.x,p=Math.abs(o)*a+Math.abs(n)*l,x=Math.hypot(Math.max(0,Math.abs(u)-a),Math.max(0,Math.abs(d)-l));if(x>s+4.5+i*4.9)return;const y=X(-h,0,i*1.65),v=Math.hypot(Math.max(0,Math.abs(u+n*y)-a),Math.max(0,Math.abs(d+o*y)-l)),b=X(Math.max(5.65,Math.min(v,x)-2.55)/s,.05,1),w=t.wide,M=w?b:1,k=t.top+.92-e.y-this.sight.y*M;if(k<=0)return;const z=-Math.log(b),A=Math.min(5.3,1.47+2.19*z),T=w?.34+.25*Math.min(1.6,z):.31,C=Math.abs(c)>p&&c*this.sight.x<0?T*(1-S(.24,.82,Math.abs(this.sight.x)/s)):T,E=-this.velocity.x*C,I=i*A-this.velocity.z*C,D=E*o+I*n,O=I*o-E*n,W=1.42+Math.min(2.5,.038*s);let V=Math.max(_i(u-a,u+a,Math.min(f*M,f),Math.max(f*M,f),D,W),_i(d-l,d+l,Math.min(m*M,m),Math.max(m*M,m),O,W));if(V>=1)return;if(V=Math.max(V,_i(c-p,c+p,Math.min(this.sight.x*M,this.sight.x),Math.max(this.sight.x*M,this.sight.x),E,w?W:1.08)),w){const pt=(u*m-d*f)/s,mt=(a*Math.abs(m)+l*Math.abs(f))/s;V=Math.max(V,_i(pt-mt,pt+mt,0,0,(D*m-O*f)/s,W))}const Z=(u*f+d*m)/s,q=(a*Math.abs(f)+l*Math.abs(m))/s,L=Z-q-s;V=Math.max(V,(-Z-q)/Math.max(4,s*.21));const F=Math.max(0,-(E*this.sight.x+I*this.sight.z)/s);V=Math.max(V,(L-.47)/(.65+F));const j=1-S(.18,1,V);if(j<=0)return;const G=!w&&t.top<7.55,st=G?0:S(.61,2.34,k);this.limit=Math.max(this.limit,z*j*st);const rt=Math.min(6.45,k/Math.max(.55,M))*(1-S(2.34,3.62,k));this.height=Math.max(this.height,(G?Math.min(6.45,k):rt)*j)}roofs(t,e){if(this.inputRate<.6)return;const s=Math.min(11,3.2+.24*e);let i=0;for(let o=0;o<this.count;o++){const n=this.solids[o];if(n.top>=9.4||n.top+.58<=t.y)continue;const a=t.x-n.x,l=t.z-n.z,c=Math.max(0,Math.abs(a*n.cos+l*n.sin)-n.halfX),h=Math.max(0,Math.abs(l*n.cos-a*n.sin)-n.halfZ);if(c>=s||h>=s)continue;const u=(1-S(.53,s,Math.hypot(c,h)))*(1-S(7.55,9.4,n.top));i=Math.max(i,(n.top+.58-t.y)*u)}t.y+=i*S(.6,1.76,this.inputRate)}slide(t,e){this.free.copy(t),t.addScaledVector(this.slip,Math.exp(-e*5.3));for(let s=0;s<this.count;s++){const i=this.solids[s],o=i.top+.37-t.y;if(o<=0)continue;const n=t.x-i.x,a=t.z-i.z,l=n*i.cos+a*i.sin,c=a*i.cos-n*i.sin,h=i.halfX+.4-Math.abs(l),u=i.halfZ+.4-Math.abs(c);if(!(h<=0||u<=0))if(o<Math.min(h,u))t.y+=o;else if(h<u){const d=l<0?-h:h;t.x+=d*i.cos,t.z+=d*i.sin}else{const d=c<0?-u:u;t.x-=d*i.sin,t.z+=d*i.cos}}this.slip.subVectors(t,this.free)}bridge(t,e,s,i){const o=e.x-s+14.36,n=7.2;if(o<=-n||e.x<=t.x)return;const a=S(-2.8,6.7,i)*(1-S(0,16,e.y-i)),l=o>=n?o:(o+n)**2/(4*n),c=a*l;e.z-=(e.z-t.z)*c/(e.x-t.x),e.x-=c}tracks(t,e,s,i,o,n){const a=t.z,l=t.x,c=t.y,h=e.sample(a,0,this.p),u=Math.abs(l-h.x),f=S(-4.7,-.62,a)*(1-S(4*gt+.65,4*gt+9.6,a))*(1-S(2.4,6.16+.28*s,u)),m=e.sample(a,$,this.p),p=1-S(2.15,4.37+.159*s,Math.abs(l-m.x));if(i!==void 0){const v=i-a,b=Math.max(5.8,4+1.34*o);this.trainAlert=S(-b,-2.88,v)*(1-S(83,114,v)),this.clearAge=0}else this.clearAge=Math.min(.8,this.clearAge+n);const x=this.trainAlert*(1-S(0,.8,this.clearAge)),y=Math.max(0,8.56-c)*f+Math.max(0,7.53-c)*p*x*(1-f);t.y=Math.max(.91,c+y)}protect(t,e,s,i,o,n,a,l,c=Q*2,h=29.2){const u=this.sight.copy(e).sub(t),d=Math.max(.01,Math.hypot(u.x,u.z));if(this.lastRadius>0&&s>0){const p=this.velocity,x=1-Math.exp(-13*s),y=this.requested.x-t.x,v=this.requested.z-t.z,b=Math.abs(Math.atan2(y*u.z-v*u.x,y*u.x+v*u.z))/s;this.inputRate+=x*(Math.min(3,b)-this.inputRate),p.x+=x*(X((e.x-this.requested.x)/s,-103,103)-p.x),p.z+=x*(X((e.z-this.requested.z)/s,-103,103)-p.z)}this.requested.copy(e),this.limit=this.height=this.count=0;for(const p of o)this.collect(p);for(let p=0;p<this.count;p++)this.plan(this.solids[p],t,d,a);const f=1+Math.min(2.7,this.inputRate)*S(.22,1.16,this.inputRate)*1.11;this.lastRadius>0?this.zoom.rebase(Math.log(d/this.lastRadius),this.limit):(this.zoom.value=this.limit,this.rise.value=this.height),this.lastRadius=d;const m=Math.max(Math.min(1,5.5/d),Math.exp(-this.zoom.advance(this.limit,s*f)));return e.copy(t).addScaledVector(u,m),e.y+=Math.min(5,Math.max(0,u.y)*.72)*(1-m),e.y+=this.rise.advance(this.height,s*f),this.roofs(e,d*m),l!==void 0&&this.bridge(t,e,l,h),this.tracks(e,i,d*m,n,c,s),this.slide(e,s),e}}const Yr={metro:"滨海都会 · 海港高楼群",town:"海岸小镇 · 坡屋顶街区",village:"潮间渔村 · 木屋与栈桥"};function yt(r,t,e,s,i,o){return Object.freeze({name:r,kind:t,seed:e,wall:s,roof:i,accent:o})}const ze=Object.freeze([yt("苍海市","metro",1061,14479356,4811420,5490906),yt("碧湾新都","metro",1171,13366506,3506067,16755544),yt("潮鸣中央港","metro",1217,15133431,5400994,15688273),yt("星汐都会","metro",1423,15066100,7039143,8906218),yt("琉璃海港城","metro",1549,12839167,4026787,15978617),yt("汐见町","town",2017,16774101,14111810,3571622),yt("白鸥浦","town",2081,16776954,3433898,6140616),yt("风铃海岸","town",2137,16181962,4491395,16746342),yt("晴岚镇","town",2203,16773085,6651832,14969187),yt("琥珀岬","town",2371,16768675,11553846,4822194),yt("蓝鲸坡","town",2437,15202047,3429783,15246140),yt("珊瑚原","town",2503,16769228,14966350,4306358),yt("浅夏湾","town",2621,14940141,2590615,15964510),yt("云塔镇","town",2711,16446207,8415133,7641808),yt("听涛驿","town",2801,15330528,5072522,15121236),yt("蟹壳浜","village",3001,12948584,10172461,16759891),yt("鱼灯村","village",3109,11172696,3430777,15817020),yt("拾贝里","village",3217,14203017,5273990,6936774),yt("盐风澳","village",3313,14730655,7493730,5021872),yt("礁石津","village",3407,11436128,4412273,15241302),yt("萤火坞","village",3511,11768418,3633268,16504937),yt("归帆屿","village",3631,13544316,10897464,4562628),yt("浪花渡","village",3727,14924682,3232903,15962452),yt("芦苇滩","village",3821,13149048,6386257,16111763),yt("浮标岬","village",3911,13144690,6115949,15096379)]);function y0(r=Math.random,t){const e=ze[Math.floor(r()*ze.length)];if(e!==t)return e;const s=ze.filter(i=>i.kind===e.kind&&i!==e);return s[Math.floor(r()*s.length)]}function la(){return(globalThis.crypto?.getRandomValues(new Uint32Array(1))[0]??Math.floor(Math.random()*4294967296))>>>0}const Kr=r=>(r>>>0).toString(16).toUpperCase().padStart(8,"0");class w0{constructor(t){g(this,"deck",[]);g(this,"draw");this.seed=t,this.draw=et(t^1962606909),this.refill()}refill(){const t=[...ze];for(let e=t.length-1;e>0;e--){const s=Math.floor(this.draw()*(e+1));[t[e],t[s]]=[t[s],t[e]]}if(this.deck.at(-1)===t[0]){const e=1+Math.floor(this.draw()*(t.length-1));[t[0],t[e]]=[t[e],t[0]]}this.deck.push(...t)}get next(){return this.deck[0]}get order(){return this.deck.slice(0,ze.length)}pass(t){return t===this.next&&(this.deck.shift(),this.deck.length<ze.length&&this.refill()),this.next}}class b0{constructor(t){g(this,"group",new U);g(this,"track");g(this,"lamps");g(this,"mat",new K);g(this,"frustum",new wi);g(this,"sphere",new Re(new R,29));g(this,"point",{x:0,z:0,yaw:0,bank:0});g(this,"blocks",new Float64Array(144));g(this,"size",0);this.group.name="远处轨道 · 海天线";const e=new B,s=new B;for(let o=0;o<9;o++){const n=(o+.5)*4,a=o/9,l=(o+1)/9;for(const c of[-1,1])e.box([c*.781,-.088,n],[.178,.127,4.02],11981017),e.box([c*.781,-.766,n],[.718,.983,4.03],5532286);e.box([0,-.334,n],[2.82,.17,.27],7033936),e.rod([0,Fi,4*o],[0,Fi,4*o+4],.036,2372688,5),e.rod([0,6.75-2.96*a*(1-a),4*o],[0,6.75-2.96*l*(1-l),4*o+4],.037,3557984,5)}for(const o of[0,Y/2])e.rod([0,-24,o],[0,-.74,o],.95,5401471,8);e.rod([St,-1,0],[St,7.15,0],.129,6586258,7),e.rod([St,6.75,0],[.26,6.75,0],.072,6586258,6),e.rod([St,4.96,0],[0,6.75,0],.063,6586258,5),e.rod([0,6.75,0],[0,Fi,0],.04,6586258,5);for(const o of[-1,1])s.rod([o*Mt,-.51,0],[o*Mt,3.09,0],.075,2701397,6),s.rod([o*Mt,3.09,0],[o*(Mt-.77),3.37,0],.061,2505552,5),s.box([o*(Mt-.82),3.29,0],[.49,.204,.359],16109977,0,N,_.Lamp);const i=o=>{const n=o.build(t,{outline:!1,shadow:!1}),a=new ot(n.geometry,n.material,48);return a.instanceMatrix.setUsage(ct),t.railway(a,!0),this.group.add(a),a};this.track=i(e),this.lamps=i(s)}update(t,e,s,i,o,n){this.size=0;for(let a=e-9;a<=e+11;a++){if(a>=e-s&&a<e+i)continue;const l=t-a*Y;for(const c of[0,$]){if(c&&!o.straight(a))continue;const h=l+re+(c?Y*.5:0);this.blocks[this.size++]=c,this.blocks[this.size++]=l,this.blocks[this.size++]=n(h)?h:NaN}}}draw(t,e){const{track:s,lamps:i,mat:o,frustum:n,blocks:a,sphere:l}=this;s.count=i.count=0,n.setFromProjectionMatrix(o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(let c=0;c<this.size;c+=3){const h=a[c],u=a[c+1],d=a[c+2],f=e.sample(u+Y*.5,h,this.point);l.center.set(f.x,-8,f.z),!(!n.intersectsSphere(l)&&(l.center.y=8,!n.intersectsSphere(l)))&&(s.setMatrixAt(s.count++,o.makeTranslation(h,0,u)),Number.isFinite(d)&&i.setMatrixAt(i.count++,o.makeTranslation(h,0,d)))}for(const c of[s,i])c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=!0)}}const _n=`
${An}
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
    float cross = abs(p.x - ${$.toFixed(3)});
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
`,M0=`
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
`,k0=`
uniform float uIce, uTravel;
const float repeatLength = ${Mn.toFixed(4)};
${_n}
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
`,S0=`
${ge}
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
`,Jr=16,Qr=6,ha=.814,ca=Jr*Qr*2;class ua{constructor(t,e){g(this,"mesh");g(this,"source",new Ce(new Float32Array(ca*4),4));g(this,"matrix",new K);g(this,"angle",new Vs(0,0,0,"YXZ"));g(this,"rotation",new It);g(this,"center",new R);g(this,"scale",new R);const s=new Hi([new at(-.453,-.218),new at(-.124,-.453),new at(.331,-.369),new at(.471,-.043),new at(.224,.371),new at(-.249,.429),new at(-.438,.156)]),i=new nr(s,{depth:.72,bevelEnabled:!0,bevelThickness:.134,bevelSize:.043,bevelSegments:1});i.translate(0,0,-.854),i.rotateX(-Math.PI/2),this.source.setUsage(ct),i.setAttribute("aFloe",this.source);const o=new tt({uniforms:t,vertexShader:k0,fragmentShader:S0});this.mesh=new ot(i,o,ca),this.mesh.name="车头 · 裂冰与薄片",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ct),this.mesh.visible=!1,e.add(this.mesh)}seed(t,e,s){const i=Math.sin(t*93.27+e*67.135+s*31.174)*4739.812;return i-Math.floor(i)}update(t,e,s,i,o){if(this.mesh.visible=e>.001,!this.mesh.visible)return;const n=Math.floor(t/ha);let a=0;for(let l=n-Jr+4;l<=n+3;l++)for(let c=0;c<Qr;c++){const h=(c-2.5)*.713+(this.seed(c,l,1)-.5)*.306,u=t-l*ha+(this.seed(c,l,2)-.5)*.426,d=Math.sign(h),f=-.52+.15*Math.abs(h),m=u-f;if(m<-1.52||m>8.91)continue;const p=this.seed(c,l,3),x=this.seed(c,l,4),y=this.seed(c,l,5),v=this.seed(c,l,6),b=Math.max(0,m/Q),w=S(-1.49,-.036,m);for(let M=0;M<2;M++){const k=M===1;if(k&&(p<.32||b<=0||i<.12))continue;const z=i*(.78+x*.89+.66*M)*(1-Math.exp(-10.9*b)),A=b===0?u:f-z+Q*b*b/(b+.46),P=Math.max(0,1.79-Math.abs(h))*S(.012,.31,b)+b*(.64+1.59*v+.67*M),C=b*(i*(1.44+1.21*p+1.12*M)-4.905*b),E=.094+s*.074+.061*w*y-.298*(1-w),I=.037*Math.sin(9*b+y*5)-.48*S(.485,.82,b),D=E+(k?C:Math.max(C,I-.091));if(D<-.34)continue;const O=i*b*(1-S(.32,.8,b))*(1+2*M);this.angle.set(O*(5.37*v-2.61)+.089*w*(x-.5),6.28*x+O*(4.32*p-1.9),-d*(O*(2.46+3.41*x)+.098*w)),this.rotation.setFromEuler(this.angle),this.center.set(h+d*P,D,A);const W=k?.133+.146*v:(.58+.335*y)*(1-.31*S(.14,.63,b));if(this.scale.set(W,k?.067:.122+.089*x+.049*s,W*(.67+.48*p)),this.matrix.compose(this.center,this.rotation,this.scale),o!==void 0){const V=this.matrix.elements;for(let Z=0;Z<12;Z+=4)V[Z]*=-1,V[Z+2]*=-1;V[12]=$-V[12],V[14]=o-V[14],this.source.setXYZW(a,$-h,o-u,p,x)}else this.source.setXYZW(a,h,u,p,x);this.mesh.setMatrixAt(a++,this.matrix)}}if(this.mesh.count=a,!!a)for(const l of[this.mesh.instanceMatrix,this.source])l.clearUpdateRanges(),l.addUpdateRange(0,a*l.itemSize),l.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const tl=`
uniform vec4 uFall,uBreach;
float impactRing(vec2 p,vec4 hit,float speed){
  if(hit.z<0.)return 0.;
  float d=length(p-hit.xy)-hit.z*speed;
  float osc=1.54+speed*.22;
  float a=sin(d*osc)*exp(-abs(d)*.716);
  float b=sin((d+1.82)*osc)*exp(-abs(d+1.82)*.95);
  return (a+.55*b)*hit.w*smoothstep(.0,.24,hit.z);
}
`,z0=`
${bi}
${tl}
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
`,da=20,fa=20,pa=20,ko=30;class A0{constructor(){g(this,"cold",0);g(this,"phase",0);g(this,"clearSeconds",0);g(this,"heldPhase",0);g(this,"heldIce",0);g(this,"ice",0)}get pack(){return S(1,2,this.phase)}update(t,e){if(t<=0)return;if(e==="lightSnow"||e==="moderateSnow"||e==="heavySnow"){if(this.clearSeconds=0,e==="lightSnow")return;const o=Math.min(t,da-this.cold);if(this.cold+=o,this.cold<da)return;const n=t-o;o>0&&(this.ice=.055),this.ice=Math.min(1,this.ice+n/2.8),this.phase=Math.min(2,this.phase+n/(e==="heavySnow"?20:30));return}this.clearSeconds===0&&(this.heldPhase=this.phase,this.heldIce=this.ice,this.ice===0&&(this.cold=0)),this.clearSeconds=Math.min(fa+ko,this.clearSeconds+t);const s=this.clearSeconds-fa;if(s<=0)return;const i=X(s/pa);this.phase=Math.min(1,this.heldPhase)*(1-S(pa,ko,s))+Math.max(0,this.heldPhase-1)*(1-i),this.ice=this.heldIce*(1-s/ko),this.ice<=0&&(this.cold=this.phase=this.ice=0)}}const el=`
uniform float uSpeed;
const float carPitch = ${gt.toFixed(4)};
const float trackSpeed = ${Q.toFixed(4)};
const float repeatLength = ${Mn.toFixed(4)};
float rollover(float d) {
  return smoothstep(repeatLength - 4. * trackSpeed, repeatLength, d);
}
`,ai=48,eo=24,Cn=`
${el}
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
`,T0=`
${Cn}
${Tn}
${_n}
${tl}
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
  vec2 trackUV=railUV(p.xz);
  float forward = clamp(trackUV.y+.55,0.,51.);
  float gap = abs(trackUV.x)-1.21-.235*sqrt(forward);
  float bow = uSpeed*exp(-gap*gap*2.6)*smoothstep(-.57,1.04,trackUV.y)*(1.-smoothstep(12.,48.,trackUV.y));
  float wave = w.x*mix(.45,1.,smoothstep(1.,3.2,abs(trackUV.x)))+.079*bow;
  float crossX = trackUV.x - ${$.toFixed(3)};
  float behind = uPassing.x-trackUV.y;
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
  vSlope = (w.yz + vec2(-.35*(gap*bow*sign(trackUV.x)+railGap*bow2*sign(crossX)),0.))*(1.-ice);
  vP = p;
  vRef = uReflectVP*vec4(p,1.);
  vShadow = (uShadowVP*vec4(p,1.)).xyz*.5+.5;
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}
`,P0=`
${ge}
${z0}
uniform vec4 uShoal;
uniform vec2 uLunarRail;
${el}
uniform sampler2D uRefMap, uShadow;
uniform float uHasRef, uShadowStep, uGallery;
uniform vec2 uPassing;
uniform vec4 uBeacon;
uniform vec3 uCalving;
uniform vec4 uRings[${ai}];
uniform vec4 uLights[${eo}];
uniform int uRingCount, uLightCount;
varying vec3 vP, vShadow;
varying vec2 vSlope;
varying vec4 vRef;

float inkLine(float d, float radius) {
  float px = max(.002,min(.13,fwidth(d)))*.67;
  return 1.-smoothstep(radius-px,radius+px,abs(d));
}

${_n}
${M0}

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
  float run = uSpeed*smoothstep(-.38,.72,trackUV.y)*(1.-smoothstep(44.,69.,trackUV.y));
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
  for(int i=0;i<${ai};i++) {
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
  float wake = uSpeed*smoothstep(.06,1.2,z)*(1.-smoothstep(9.,28.,z));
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
  for(int i=0;i<${eo};i++) {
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
  gl_FragColor = vec4(water,clamp(alpha,mix(.32,.17,uPassage.y),1.));
}
`;function ma(r){const t=[128,256,320,384][r],e=new vn(2,2,t-4,t);e.rotateX(-Math.PI/2);const s=e.getAttribute("position");for(let i=0;i<s.count;i++){const o=s.getX(i),n=s.getZ(i);s.setXYZ(i,o*(34+458*o**6),0,n*(51+445*n**6))}return e.computeBoundingSphere(),e}class _0{constructor(t,e){g(this,"winter",new A0);g(this,"breaker");g(this,"reverseBreaker");g(this,"mirror",new js);g(this,"detail",1);g(this,"skipNext",!1);g(this,"lastRotation",new It);g(this,"lastPosition",new R);g(this,"direction",new R);g(this,"buffer");g(this,"water");g(this,"data",{uIceAxis:{value:new at(.37,.929)},uIceDetail:{value:1},uReflectVP:{value:new K},uRefMap:{value:null},uHasRef:{value:0},uRings:{value:Array.from({length:ai},()=>new Ft)},uLights:{value:Array.from({length:eo},()=>new Ft)},uRingCount:{value:0},uLightCount:{value:0}});g(this,"fullReflection",!0);g(this,"path");g(this,"anchor",cs());g(this,"site");g(this,"referenceZ",0);this.u=t,this.breaker=new ua(t,e),this.reverseBreaker=new ua(t,e);const s=ma(this.detail),i=new tt({uniforms:{...t,...this.data},vertexShader:T0,fragmentShader:P0,transparent:!0,depthWrite:!0});this.water=new J(s,i),this.water.name="潮面",this.water.renderOrder=3,e.add(this.water)}configure(t,e){this.skipNext=!1,this.fullReflection=e,this.data.uIceDetail.value=t>0?1:0,t!==this.detail&&(this.detail=t,this.water.geometry.dispose(),this.water.geometry=ma(t))}get snowPack(){return this.winter.pack}updateWinter(t,e,s){const i=this.winter.pack;this.winter.update(t,e);const o=this.u.uPassage.value,n=Math.max(o.z,this.winter.ice*(1-o.y)*(1-this.u.uOil.value.y));if(o.w=o.x>0&&this.winter.ice>0?Math.min(1,this.winter.ice/.055):0,n>0&&this.u.uIce.value===0){const f=this.u.uWind.value;f.lengthSq()>.01&&this.data.uIceAxis.value.copy(f).normalize()}this.u.uIce.value=n;const a=zt.smoothstep(o.x,0,.055);this.u.uPack.value=this.snowPack*(1-o.y)*(1-o.z)*(1-a)*(1-this.u.uOil.value.y);const l=i-this.winter.pack;if(l>0){const f=this.u.uWet.value;f.x=Math.min(1,f.x+.74*l),f.y=Math.min(1,f.y+.91*l),this.u.uDrip.value=Math.min(1,this.u.uDrip.value+.86*l)}const c=n*(1-a);this.breaker.update(s,c,this.u.uPack.value,this.u.uSpeed.value);const{x:h,y:u}=this.u.uPassing.value,d=h>-72&&h<96?c:0;this.reverseBreaker.update(h-s,d,this.u.uPack.value,u,h)}trackPoint(t,e){return this.path?.bent?this.path.sample(e,t,this.anchor):void 0}siteFrame(t,e=0){this.site=t,this.referenceZ=e}contactPoint(t,e){if(this.path?.bent){if(this.site){const s=this.site.rotation.y,i=Math.cos(s),o=Math.sin(s);return this.anchor.x=this.site.position.x+i*t+o*(e-this.referenceZ),this.anchor.z=this.site.position.z+i*(e-this.referenceZ)-o*t,this.anchor}return t>-8&&t<17?this.trackPoint(t,e):void 0}}resetContacts(t){this.site=void 0,this.path=t,this.data.uRingCount.value=this.data.uLightCount.value=0}ringOnRail(t,e,s,i=1){const o=this.data.uRingCount.value;if(o>=ai)return;const n=this.trackPoint(t,e);this.data.uRings.value[o].set(n?.x??t,n?.z??e,s,i),this.data.uRingCount.value++}ring(t,e,s,i=1){const o=this.data.uRingCount.value;if(o>=ai||Math.abs(e)>=120)return;i*=1-S(74,120,Math.abs(e));const n=this.contactPoint(t,e);this.data.uRings.value[o].set(n?.x??t,n?.z??e,s,i),this.data.uRingCount.value++}light(t,e,s,i=1){const o=this.data.uLightCount.value;if(o>=eo||Math.abs(e)>=120)return;i*=1-S(74,120,Math.abs(e));const n=this.contactPoint(t,e);this.data.uLights.value[o].set(n?.x??t,n?.z??e,s,i),this.data.uLightCount.value++}resize(t,e){this.skipNext=!1,this.buffer?.dispose(),this.buffer=void 0,this.data.uHasRef.value=t>0?1:0,this.data.uRefMap.value=null,t&&(this.buffer=new Ke(t,Math.max(96,Math.round(t/e)),{minFilter:Te,magFilter:Te}),this.data.uRefMap.value=this.buffer.texture)}reflect(t,e,s){if(!this.buffer)return;const i=this.lastPosition.distanceToSquared(s.position)>25e-6||1-Math.abs(this.lastRotation.dot(s.quaternion))>1e-8,o=this.fullReflection||i||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!o&&this.skipNext){this.skipNext=!1;return}this.skipNext=!o,this.lastRotation.copy(s.quaternion),this.lastPosition.copy(s.position);const n=s.getWorldDirection(this.direction);this.mirror.position.copy(s.position),this.mirror.position.y=.162*this.u.uPassage.value.z-s.position.y,n.y*=-1,this.mirror.up.set(0,-1,0),this.mirror.lookAt(n.add(this.mirror.position)),this.mirror.projectionMatrix.copy(s.projectionMatrix),this.mirror.projectionMatrix.elements[8]*=-1,this.mirror.projectionMatrixInverse.copy(this.mirror.projectionMatrix).invert(),this.mirror.updateMatrixWorld(),this.data.uReflectVP.value.multiplyMatrices(this.mirror.projectionMatrix,this.mirror.matrixWorldInverse);const a=t.getRenderTarget();this.water.visible=!1,this.u.uMirror.value=1,t.setRenderTarget(this.buffer),t.render(e,this.mirror),t.setRenderTarget(a),this.u.uMirror.value=0,this.water.visible=!0}dispose(){this.buffer?.dispose(),this.breaker.dispose(),this.reverseBreaker.dispose(),this.water.geometry.dispose(),this.water.material.dispose(),this.water.removeFromParent()}}const C0=`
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
}`,R0=`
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
}`;class L0{constructor(t){g(this,"camera",new js(90,1,1,620));g(this,"silhouette",new hr);g(this,"proxies",[]);g(this,"mask",new Ke(144,144,{depthBuffer:!1}));g(this,"rays",new Ke(144,144,{depthBuffer:!1}));g(this,"power",{value:0});g(this,"basis",{value:new ar});g(this,"direction",new R);g(this,"focus",new R);g(this,"shade");g(this,"quad");g(this,"shell");this.palette=t;const e=t.u;this.silhouette.background=new Jt(0),this.shade=new tt({name:"Sea/CloudTransmission",depthTest:!1,depthWrite:!1,uniforms:{uCloud:{value:this.mask.texture},uQuality:e.uPaintDetail},vertexShader:"varying vec2 vUv;void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:C0}),this.quad=new pi(this.shade),this.shell=new J(new qs(107,36,22),new tt({name:"Sea/Crepuscular",transparent:!0,depthWrite:!1,side:$i,blending:ss,uniforms:{uPower:this.power,uBeams:{value:this.rays.texture},uBasis:this.basis,uDusk:e.uDusk,uMirror:e.uMirror},vertexShader:"varying vec3 vSky;void main(){vSky=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}",fragmentShader:R0})),this.shell.name="云隙光 · 向阳散射",this.shell.visible=this.shell.frustumCulled=!1,this.shell.renderOrder=-8}draw(t,e,s,i){const o=this.palette.u,n=o.uSun.value;this.shell.visible=!1;const a=e.getWorldDirection(this.direction).dot(n),l=S(.19,.88,a)*S(-.043,.093,n.y)*(1-S(.58,.86,n.y))*(1-o.uDeck.value)*(1-o.uOil.value.x)*(1-o.uHarbor.value.x)*(.41+.59*o.uDay.value);if(l<.004||!s.visible)return;const c=this.camera;c.position.copy(e.position),c.lookAt(this.focus.copy(c.position).add(n)),c.updateMatrixWorld(),this.basis.value.setFromMatrix4(c.matrixWorldInverse);let h=0;s.updateMatrixWorld(),s.traverseVisible(f=>{if(!(f instanceof J)||f.material!==this.palette.materials.cloud)return;const m=f.userData.skySlot,p=o.uCloudFade.value[m];if(!(p>.008))return;let x=this.proxies[h++];if(!x){const y=new Yt({depthTest:!1,depthWrite:!1,transparent:!0,blending:Hl,blendEquation:jl,blendSrc:Vn,blendDst:Vn});x=new J(f.geometry,y),x.matrixAutoUpdate=!1,this.silhouette.add(x),this.proxies.push(x)}x.geometry=f.geometry,x.material.color.setScalar(p*(m>=14?.49:1)),x.matrix.copy(f.matrixWorld),x.matrixWorldNeedsUpdate=!0,x.visible=!0});for(let f=h;f<this.proxies.length;f++)this.proxies[f].visible=!1;if(!h)return;const u=[112,184,264,392][i];this.mask.width!==u&&(this.mask.setSize(u,u),this.rays.setSize(u,u));const d=t.getRenderTarget();try{t.setRenderTarget(this.mask),t.render(this.silhouette,c),t.setRenderTarget(this.rays),this.quad.render(t)}finally{t.setRenderTarget(d)}this.power.value=l,this.shell.visible=!0}dispose(){this.mask.dispose(),this.rays.dispose(),this.quad.dispose(),this.shade.dispose(),this.shell.material.dispose(),this.shell.geometry.dispose(),this.shell.removeFromParent();for(const t of this.proxies)t.material.dispose();this.proxies.length=0}}const I0=`
varying vec3 vDirection;
void main() {
  vDirection = position;
  vec4 clip = projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position = clip.xyww;
}
`,E0=`
${ge}
${Lr}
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
`;function D0(r){const t=new qs(1,48,24),e=new tt({uniforms:r,vertexShader:I0,fragmentShader:E0,side:$i,depthWrite:!1,depthTest:!1}),s=new J(t,e);return s.frustumCulled=!1,s.renderOrder=-1e3,s.name="天球",s}class N0{constructor(t,e){g(this,"oil",{value:new Ft});g(this,"timer",{value:-1});g(this,"weight",{value:1});g(this,"variants",new Map);g(this,"ink");g(this,"classic",!0);this.palette=e;const s=e.materials;for(const i of[s.paint,s.cabin,s.glass,s.ink]){const o=i===s.paint,n=new tt({name:o?"Sea/Coach":i.name+"/Coach",vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,uniforms:{...e.u,uOil:this.oil,uPaintOrigin:{value:fi},uPaintAge:this.timer,uCoatWeight:this.weight},defines:o?{...i.defines,PLAYER_COAT:1}:{...i.defines},side:i.side,transparent:i.transparent,depthWrite:i.depthWrite});this.variants.set(i,n)}this.ink=this.variants.get(s.ink),t.traverse(i=>{i instanceof J&&(i.material=this.variants.get(i.material)??i.material)})}update(t,e){this.ink.visible=this.palette.materials.ink.visible;const s=!!e?.inPainting;this.classic=!s&&(t.selected==="classic"||!!e),this.classic?this.oil.value.copy(this.palette.u.uOil.value):this.oil.value.set(0,0,0,0),this.timer.value=s?e.age:this.classic?-1:Be,this.weight.value=s&&t.unlocked&&t.selected==="classic"?1-S(Be-3,Be,e.age):1}dispose(){for(const t of this.variants.values())t.dispose();this.variants.clear()}}function Si(r=5,t=4){const e=new xn,s=[],i=[];for(let o=0;o<=r;o++)for(let n=0;n<=t;n++){const a=o/r*2-1,l=n/t*2-1,c=Math.max(0,(1-a*a)*(1-l*l));if(s.push(a,l,Math.sqrt(c)),o===r||n===t)continue;const h=o*(t+1)+n,u=h+t+1;i.push(h,u,u+1,u+1,h+1,h)}return e.setAttribute("position",new Kt(s,3)),e.setIndex(i),e}function Ut(r,t,e,s=4){r.setAttribute(t,new Ce(new Float32Array(e),s))}const ho=`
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
}`,ga=`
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
  vCanvas=vec2(.5+p.x/${ls},.5-p.y/${hs});
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,va=`
${ge}
${bi}
${Lr}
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
}`;function F0(r){const t=new U;t.name="尚未画完的星月夜";const e={value:0},s={...r.u,uLift:e,uStarTime:{value:17.6},uChart:{value:new at(1.49,1.49*hs/ls)}},i=new tt({uniforms:s,vertexShader:ga,fragmentShader:va,name:"Sea/Underpainting"}),o=new es(ls,hs,.037);t.add(new J(o,i));const n=Si(4,3),a=[],l=[],c=et(1512217);function h(f,m,p,x,y){const v=(f-.5)*ls,b=(.5-m)*hs;Math.abs(v)+Math.hypot(p,x)>ls/2||Math.abs(b)+Math.hypot(p,x)>hs/2||Math.hypot(v-jo.x,b-jo.y)<.048||(a.push(p,x,v,b),l.push(y,.002+.0031*c(),c(),0))}for(let f=0;f<2450;f++){const m=c(),p=c(),x=.012+.039*c();let y=.14*Math.sin(m*22+p*7)+.077*Math.sin(p*58);p<.391&&Math.hypot((m-.378)*1.56,p-.243)<.242&&(y=Math.atan2(.243-p,(m-.378)*1.56)+1.33),h(m,p,Math.cos(y)*x,Math.sin(y)*x,.118+.182*c())}Pe.forEach(({x:f,y:m,z:p},x)=>{for(let y=0;y<(x?35:201);y++){const v=H*c(),b=p*(.49+c()*1.34),w=b*(.12+.27*c());h(f+Math.cos(v)*b/1.49,m-Math.sin(v)*b/.953,-w*Math.sin(v),w*Math.cos(v),.31)}}),Ut(n,"aAxis",a),Ut(n,"aTip",l),n.instanceCount=a.length/4;const u=new tt({uniforms:s,vertexShader:`attribute vec4 aAxis,aTip;
`+ga,fragmentShader:va,name:"Sea/EaselRelief",defines:{DAB:1},side:Wt}),d=new J(n,u);return d.frustumCulled=!1,t.add(d),{group:t,release:e,dispose(){u.dispose(),i.dispose()}}}const de=10705968,ue=13534531,Rn=15052391,Ws=6766897,ri=15711318,sl=3163221,ds=16313540,Qo=2255494,Is=[1256293,2444451,2654131,6930122,14925110,16769902,13054758,16774349],ks=-10,tn=63.6,il=.89;function O0(r){const t=new B,e=new B,s=et(8391),i=tn-ks,o=(ks+tn)/2,n=[];for(let u=0;u<=12;u++){const d=ks+.48+(i-.96)*u/12;n.push(d);for(const f of[-2.216,-5.014,-7.16])t.rod([f,-9,d],[f,.39,d],.172,Ws,9),t.rod([f,.063,d],[f,.223,d],.19,sl,9,_.Metal),t.rod([f,-.27,d],[f,.41,d+.68],.106,de,7);t.box([-4.734,.415,d],[5.91,.217,.34],de)}for(const u of[-1.875,-3.78,-5.82,-7.446])t.box([u,.598,o],[.24,.194,i],Ws);const a=208,l=i/a,c=[11830877,12554338,13739382,12224859,13014887,13146479];for(let u=0;u<a;u++){const d=ks+l*(u+.5);if(e.box([-4.641,.788,d],[5.912,.204,l-.007],c[Math.floor(s()*c.length)],0,N,_.Platform),!(d>10)){for(const f of[-2.48,-5.784,-7.361])e.rod([f,.886,d],[f,.894,d],.018,7036237,7);for(let f=0;f<4;f++){const m=-2.93-s()*3.959;e.box([m,.891,d+s()*.25-.129],[.12+s()*.721,.002,.006+s()*.007],9856067)}}}e.box([-1.814,.899,o],[.246,.029,i],ds),e.box([-2.219,.897,o],[.094,.022,i],16759101);for(let u=0;u<=23;u++){const d=ks+u*i/23;if(!(d>-7.5&&d<1)&&(t.box([-7.46,1.41,d],[.127,1.221,.127],10446916,.012),t.box([-7.46,2.003,d],[.154,.091,.154],ds,.013),!(u!==0&&d>1&&d<4)&&!(u===23||d<-7.5&&d+i/23>-7.5)))for(const f of[1.32,1.85])t.tube([[-7.46,f,d],[-7.42,f-.17,d+i/46],[-7.46,f,d+i/23]],.022,15060116,10,6)}const h=new U;return h.add(t.build(r,{name:"无名站 · 随潮木栈桥",outline:!1}),e.build(r,{name:"无名站 · 蜂蜜色旧木板",outline:!1})),{group:h,supports:n}}function B0(r){const t=new B,e=et(9489),s=ls/2,i=hs/2;for(const l of[-1,1])t.box([l*.389,1.124,-.101],[.089,2.27,.105],ue,.013,[0,0,l*.226],_.Timber),t.box([l*.635,.054,-.102],[.117,.095,.147],Ws,.013),t.rod([l*.49,.697,-.074],[l*.49,.697,.046],.036,ri,13,_.Metal);t.box([0,1.265,-.118],[.116,2.518,.119],de,.014,N,_.Timber),t.rod([0,.035,-.986],[0,2.078,-.157],.061,de,6),t.box([0,.604,-.125],[1.094,.088,.101],Rn,.009),t.plate([0,2.274,-.056],[.38,.121,.186],.023,ue),t.rod([0,2.283,.03],[0,2.283,.109],.043,ri,12,_.Chrome),t.box([0,.795,.018],[2.29,.083,.368],ue,.018,N,_.Timber),t.box([0,.844,.187],[2.309,.107,.047],de,.009);for(let l=0;l<28;l++){const c=(e()-.5)*2.138,h=Is[Math.floor(e()*Is.length)];t.oval([c,.841,.082+.06*e()],[.009+.045*e(),.009,.011+.009*e()],h,7),l%4===0&&t.oval([c,.861,.211],[.013,.041,.003],h,7)}for(const l of[0,1]){const c=l?.4:-.87,h=.881+.009*l,u=.121+.023*l;t.rod([c,h,u],[c+.41,h,u],.011,l?Qo:de,9,_.Paint,.006),t.rod([c-.065,h,u],[c,h,u],.014,ri,9,_.Metal),t.rod([c-.147,h,u],[c-.065,h,u],.004,Is[4+l],9,_.Paint,.014)}const o=new B;o.box([0,0,-.048],[2*s+.028,2*i+.028,.058],Ws,.015);for(const l of[-1,1])o.box([l*(s+.009),0,-.009],[.021,2*i+.02,.058],ds,.006),o.box([0,l*(i+.009),-.009],[2*s,.017,.058],ds),o.box([l*(s-.044),0,-.088],[.059,2*i,.044],ue);const n=new U;n.name="画家的来信 · 旅行画架",n.add(t.build(r,{name:"山毛榉画架",outline:!1}));const a=F0(r);return a.group.add(o.build(r,{name:"绷框与亚麻包边",outline:!1})),a.group.rotation.x=zn.x,a.group.position.y=Me.y-il,n.add(a.group),{group:n,picture:a}}function U0(r){const t=new B;for(const o of[-1,1])t.box([o*.241,.379,0],[.058,.087,.568],Ws,.009,[0,0,o*.028],_.Timber),t.box([o*.241,.428,0],[.094,.119,.663],ue,.01),t.rod([o*.241,.026,-.247],[o*.241,1.068,-.349],.044,de,7),t.rod([o*.252,.026,.263],[o*.238,.489,.228],.039,de,7),t.rod([o*.241,.21,-.26],[o*.241,.21,.26],.026,ue,8);for(let o=0;o<6;o++)t.box([0,.49,-.224+.092*o],[.637,.049,.084],Rn,.01),o<4&&t.rod([-.15+.1*o,.527,-.294],[-.15+.1*o,.929,-.332],.018,ue,8);t.box([0,.961,-.339],[.651,.158,.059],ue,.023,[-.12,0,0]),t.rod([-.22,.198,.26],[.22,.198,.26],.027,ue,8);const e=t.build(r,{name:"海风中的空木椅",outline:!1}),s=new B;s.lathe(N,[[0,.022],[.254,.014],[.336,.001],[.36,.013],[.357,.033],[.221,.052],[.191,.063],[.18,.176],[.163,.211],[.152,.225],[.131,.232],[.066,.215],[0,.209]],16040555,N,_.Paint,42);for(let o=0;o<12;o++)s.ring([0,.028+o*.0038,0],.353-o*.014,.0037,14326079,[Math.PI/2,0,0],_.Paint,38);s.rod([0,.065,0],[0,.123,0],.197,10563878,38,_.Paint,.192);for(const o of[-1,1])s.oval([.096*o,.094,.174],[.083,.036,.022],11614249,9,[0,o*.346,o*.34]);s.box([0,.097,.202],[.038,.06,.04],13977138,.01);const i=s.build(r,{name:"草帽与朱红绸带",outline:!1});return i.position.set(.028,.532,.061),i.rotation.y=.397,e.add(i),e}function W0(r){const t=new B;for(const e of[-1,1]){for(const s of[-1,1])t.rod([e*.448,.024,s*.265],[e*.421,.781,-s*.218],.03,de,8);t.box([0,.772,e*.256],[1.008,.143,.037],de,.009),t.box([e*.496,.772,0],[.032,.143,.525],de,.008),t.box([e*.327,.782,.274],[.039,.079,.019],ri,.003,N,_.Metal)}t.box([0,.74,0],[1.013,.065,.53],ue,.008),t.box([0,.991,-.333],[1.01,.492,.048],Ws,.014,[-.316,0,0]),t.box([0,1,-.309],[.922,.398,.021],Rn,.005,[-.316,0,0]);for(let e=0;e<5;e++){const s=-.421+.081*e;t.rod([s,.818,-.147],[s,.818,.086],.038,ds,12,_.Paint,.024),t.rod([s,.818,-.082],[s,.818,.011],.0385,Is[e],12,_.Paint,.034),t.rod([s,.818,.086],[s,.818,.126],.021,sl,12)}t.lathe([.312,.781,-.115],[[0,0],[.079,.009],[.085,.218],[.086,.237],[.077,.242],[.071,.236],[.069,.021],[0,.018]],ds),t.ring([.312,1.004,-.115],.084,.01,Qo,[Math.PI*.5,0,0]);for(let e=0;e<7;e++){const s=H*e/7,i=[.31+.142*Math.cos(s),1.167+.142*Math.abs(Math.sin(e*1.94)),-.127+.082*Math.sin(s)];t.rod([.312,.884,-.115],i,.009,e%2?Qo:ue,7,_.Paint,.013),t.rod(i,[i[0],i[1]+.061,i[2]],.016,ri,7,_.Metal),t.rod([i[0],i[1]+.061,i[2]],[i[0],i[1]+.127,i[2]],.014,Is[e],8,_.Paint,.004)}t.oval([.129,.837,.127],[.325,.024,.192],15387032,22);for(let e=0;e<8;e++){const s=H*(e+.5)/8;t.oval([.129+.237*Math.cos(s),.861,.127+.121*Math.sin(s)],[.043,.019,.032],Is[e],10)}return t.plate([-.073,1.051,-.296],[.429,.233,.017],.012,ds,[-.316,0,.065]),t.extrude([[-.275,.115],[.129,.139],[-.072,.015]],.006,[0,1,-.279],14928269,0,[-.316,0,0]),t.rod([-.072,1.031,-.274],[-.072,1.031,-.259],.037,12203559,14),t.build(r,{name:"打开的颜料箱与一封信",outline:!1})}function V0(r){const{group:t,supports:e}=O0(r);let s;t.name="无名站 · 画家的来信";const{group:i,picture:o}=B0(r),n=U0(r);n.position.set(-1.497,0,.068),n.rotation.y=.438;const a=W0(r);return a.position.set(1.647,0,.07),a.rotation.y=-.465,i.add(n,a),i.position.set(Me.x,il,Me.z),i.rotation.y=zn.y,t.add(i),{group:t,update(l,c){s??(s=l.shoreZ);const h=S(0,Math.min(21,Math.max(6,-s-4)),l.shoreZ-s),u=S(72,105,l.shoreZ);if(t.position.set(0,-5.7*(1-h+u),l.shoreZ),t.visible=u<1,o.release.value=S(0,.7,l.flight),!!t.visible)for(const d of e){const f=d+l.shoreZ;if(Math.abs(f)<39)for(const m of[-2.216,-7.16])c.ring(m,f,.219,.65)}},dispose(){o.dispose()}}}function q0(){const i=new ht(new Float32Array(3807),3);i.setUsage(ct);const o=[],n=[];for(let v=0;v<3;v++)for(let b=0;b<=46;b++)for(let w=0;w<=8;w++){if(n.push(b/46,w/8,v),b===46||w===8)continue;const M=(47*v+b)*9+w;o.push(M,M+1,M+9,M+9,M+1,M+9+1)}const a=new Vt;a.setIndex(o),a.setAttribute("position",i),a.setAttribute("strand",new Kt(n,3));const l={value:0},c=new tt({name:"Sea/GoldFilament",transparent:!0,depthWrite:!1,uniforms:{uPower:l},vertexShader:`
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
      }`}),h=new J(a,c);h.name="画笔 · 三缕流金",h.renderOrder=6,h.visible=h.frustumCulled=!1;const u=new R,d=new R,f=new R,m=new R,p=new R,x=new R(0,1,0),y=Array.from({length:9},(v,b)=>[Math.cos(H*b/8),Math.sin(H*b/8)]);return{mesh:h,update(v,b){const w=1-S(Pt-.28,Pt+.83,v);if(l.value=S(0,.92,v)*w,h.visible=l.value>1e-4,!h.visible)return;const M=Math.min(Pt,v),k=Math.min(M,1.16)*w;for(let z=0;z<=46;z++){const A=z/46,T=M-k*A;Rs(T,u),Rs(T-.009,d),f.subVectors(u,d),f.lengthSq()<1e-12&&(Rs(T+.009,d),f.subVectors(d,u)),f.normalize(),z||m.crossVectors(x,f).normalize(),p.crossVectors(f,m).normalize(),m.crossVectors(p,f).normalize(),u.addScaledVector(b,S(Pt-1.11,Pt,T));const P=l.value*(1-A**1.47);for(let C=0;C<3;C++){const E=3.1*C+5.36*T,D=(C?.017:.062)*P*(1+.135*Math.sin(16*T+C)),O=C?P*(.084+.187*A):0,W=O*Math.cos(E),V=O*Math.sin(E);let Z=(C*47+z)*9;for(const[q,L]of y){const F=W+q*D,j=V+L*D;i.setXYZ(Z++,u.x+F*m.x+j*p.x,u.y+F*m.y+j*p.y,u.z+F*m.z+j*p.z)}}}i.needsUpdate=!0},dispose(){c.dispose()}}}const j0=`
varying vec3 vNormal,vDir;
varying float vPhase;
void main(){
  vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  vNormal=normal;
  vDir=cameraPosition-p;
  vPhase=instanceMatrix[3].x*9.;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,H0=`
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
}`;function $s(r){const t=new tt({name:"Sea/LampRings",uniforms:{uTime:{value:0}},vertexShader:j0,fragmentShader:H0,transparent:!0,depthWrite:!1,blending:ss}),e=new ot(new qs(1,22,15),t,r);e.name="金色灯晕",e.instanceMatrix.setUsage(ct),e.frustumCulled=!1,e.renderOrder=9;const s=new K;return{mesh:e,begin(i){e.count=0,t.uniforms.uTime.value=i},add(i,o,n,a){a<.004||e.setMatrixAt(e.count++,s.makeScale(a,a,a).setPosition(i,o,n))},end(){e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0},dispose(){t.dispose()}}}const xa=new R(-3.9,12.26,2.37),$0=`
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
}`;function G0(r,t){const e=new U,s=et(t^62575001),i=[15.6,29.5,41.6,73.3,79.92].map((x,y)=>({at:x+s()*.75,x:[.213,.816,.656,.287,.483][y],endX:[.779,.622,.87,.716,.858][y],dist:19+s()*16,duration:1.72+s()*.92})).reverse(),o=$s(18),n=new R,a=new R,l=new R,c=new R,h=Si(8,3),u=[],d=[];for(let x=-5;x<=5;x++)for(let y=0;y<58;y++){const v=Math.abs(x)>2;if(v&&s()<.39)continue;const b=(y+s()*.76)/58;u.push(b,.0045+s()*(v?.019:.032),x*.188,(.041+.091*s())*(v?.65:1.15)),v&&s()<.48?d.push(.32+.28*s(),.67+.26*s(),.92,s()):d.push(1,.682+.312*s(),.087+.38*s()+(x===0?.32:0),s())}Ut(h,"aStroke",u),Ut(h,"aColor",d),h.instanceCount=u.length/4;const f=new tt({name:"Sea/Meteor",vertexShader:$0,fragmentShader:ho,side:Wt,uniforms:{uStart:{value:n},uEnd:{value:a},uPhase:{value:0},uArch:{value:xa}}}),m=new J(h,f);m.name="流星 · 鎏金轨迹",m.frustumCulled=!1;const p=new J(new me(1),new Yt({color:16773549}));return p.name="流星 · 星核",e.add(m,p,o.mesh),{root:e,update({age:x,travel:y,ocean:v}){o.begin(x),p.visible=m.visible=!1;const b=lt(y+Zt+re,Y);for(let M=-3;M<4;M++){const k=b+M*Y;for(const z of[-1,1]){const A=r.uOil.value.z*(1.48+.088*Math.sin(x+4.71*M));o.add(z*(Mt-1.017),3.642,k,A)}}const w=i.find(M=>x>=M.at&&x<=M.at+M.duration+4.786);if(w){const{x:M,endX:k,dist:z,at:A,duration:T}=w,P=(x-A)/T,C=x-(A+T);if(c.copy(_r(r.uChart.value)),Go(r.uChart.value,M,.094,n),n.multiplyScalar(109).add(c),Go(r.uChart.value,k,.5,a),a.multiplyScalar((c.x+z)/-a.x).add(c),a.y=.033,f.uniforms.uPhase.value=P,m.visible=P<1.47,P<=1){l.lerpVectors(n,a,P);const E=P*(1-P)*4;l.addScaledVector(xa,E),p.position.copy(l),p.visible=!0,p.scale.setScalar(.519*S(0,.106,P)),o.add(l.x,l.y,l.z,p.scale.x*5.74)}else{const E=a.z+C*Q,I=1-S(1.4,4.78,C);r.uFall.value.set(a.x,E,C,I),v.ring(a.x,E,.33+C*2.7,I),v.light(a.x,E,2.47,I),o.add(a.x,.23,E,2.1*(1-S(.02,1.121,C)))}}o.end()},dispose(){o.dispose(),f.dispose(),p.material.dispose()}}}function Ln(){const r=[],t=[],e=[];for(const i of[.62,-.62])r.push(i,0,0),t.push(1,1,.775);for(let i=0;i<8;i++){const o=H*i/8,n=i%2?.46:1;r.push(0,Math.cos(o)*n,Math.sin(o)*n),t.push(1,.66+.24*(i%2),.045+.126*(i%2));const a=i+2,l=2+(i+1)%8;e.push(0,a,l,1,l,a)}const s=new Vt;return s.setAttribute("position",new Kt(r,3)),s.setAttribute("color",new Kt(t,3)),s.setIndex(e),new J(s,new Yt({vertexColors:!0}))}class X0{constructor(t){g(this,"halo",$s(1));g(this,"time",-1);g(this,"group",new U);g(this,"bead",Ln());g(this,"sparks",new ot(new me(1),new Yt({color:16772486}),9));g(this,"transform",new K);this.group.name="随车星",this.group.visible=!1,this.sparks.frustumCulled=!1,this.group.add(this.halo.mesh,this.bead,this.sparks),t.add(this.group)}update(t,e,s){if(e>82?this.time=e-82:s?this.time=8:this.time>=8&&e<0?this.time+=t:this.time=-1,this.group.visible=this.time>=0&&this.time<13.56,!this.group.visible)return;const i=this.time,o=X(i/4),n=S(9.47,13.56,i),a=S(0,.49,i)*(1-n);this.group.position.set(2.67+.31*Math.sin(i*1.6),3.46+.296*Math.cos(i*1.845)+n*4.2+(1-o)*5.5,-1.613-7.4*(1-o)+Math.sin(i*.963)-n*2.3);const l=a*(.338+.04*Math.cos(3.38*i));this.bead.scale.set(.82*l,1.37*l,.86*l),this.bead.rotation.set(.19*Math.sin(1.66*i),.21*Math.cos(i*1.41),-.08);for(let c=0;c<this.sparks.count;c++){const h=lt(i*.87+c*.309,1),u=a*(.023+.03*(c%2))*Math.sin(Math.PI*h),d=c*5.31+2.16*h;this.transform.makeScale(u,u*1.36,u).setPosition(.46*h*Math.sin(d),.46*h*Math.cos(d)-h*(.28+1.21*n),.19+1.21*h),this.sparks.setMatrixAt(c,this.transform)}this.sparks.instanceMatrix.needsUpdate=!0,this.halo.begin(i),this.halo.add(0,0,0,3.04*l),this.halo.end()}dispose(){this.halo.dispose(),this.halo.mesh.dispose(),this.halo.mesh.geometry.dispose(),this.sparks.dispose(),this.sparks.geometry.dispose(),this.sparks.material.dispose(),this.bead.geometry.dispose(),this.bead.material.dispose(),this.group.removeFromParent()}}function Z0(){const r=new U,t=Ln();r.name="星星 · 归来的信使";const e=$s(3),s=q0(),i=new J(new me(1,1),new Yt({color:16776152})),o=et(71356),n=Array.from({length:226},()=>({phase:H*o(),drift:.4+o(),size:.35+.65*o()})),a=new ot(new me(1),new Yt({transparent:!0,depthWrite:!1}),n.length),l=new Jt;a.frustumCulled=!1,a.renderOrder=7,a.instanceMatrix.setUsage(ct);for(let M=0;M<n.length;M++){const k=n[M];a.setColorAt(M,l.setRGB(1,.53+.45*k.size,.056+.72*k.size*k.size))}r.add(t,i,e.mesh,a,s.mesh);const c=new R,h=new R,u=new R,d=new R,f=new R,m=new R,p=new R(0,1,0),x=new It,y=new K,v=new Jt,b=new It().setFromAxisAngle(p,-Math.PI*.5),w=Array.from({length:19},(M,k)=>({r:(k+1)/19*H,t:o(),h:o()}));return{root:r,update(M,k,z,A){const T=M.flight,P=M.dwell,C=T>=0?1:S(5.23,8.82,P);if(r.visible=C>0&&T<Pt+1.68,!r.visible)return;const E=T<0?P-10:T,I=S(Pt-1.11,Pt,T);m.copy(fi).applyMatrix4(k.matrix).sub(fi),s.update(T,m),c.copy(M.star).addScaledVector(m,I);const D=S(Pt-.56,Pt+.058,T),W=(.92+.08*Math.sin(E*4.14))*C*(1-D)*(.042+.278*S(0,1.49,T));if(t.position.copy(c),t.scale.set(W*.87,W*1.34,W),i.position.copy(c),i.scale.setScalar(W*.39),e.begin(E),e.add(c.x,c.y,c.z,W*3.45),e.add(c.x,c.y,c.z,W*1.21),I>0){const L=S(14.45,15,T)*(1-S(15,15.92,T));e.add(c.x,c.y,c.z,L*.956)}e.end(),z.light(c.x,c.z,Math.max(1,c.y),W*3);const V=[66,112,161,207][A];let Z=0;for(let L=0;L<V;L++){const F=n[L],j=(L+.5)/V,G=j*(L%3?1.02:1.53),st=T-G;if(st<0||st>Pt)continue;Rs(st,d),Rs(st-.052,h),u.subVectors(d,h);const rt=F.phase+st*2.63,pt=j*(L%3?.071:.426)*F.drift;d.x+=Math.cos(rt)*pt,d.y+=Math.sin(rt)*pt-.245*G*G,d.z+=Math.cos(rt*.7)*pt+.104*G;const mt=(1-S(.44,1,j))*(1-S(14.92,16.54,T)),bt=(.014+.027*F.size)*mt*S(0,.81,st);if(bt<.001)continue;const xt=Math.min(.22,.337*u.length())*mt;x.setFromUnitVectors(p,u.normalize()),f.set(bt*.72,bt+(L%3?xt:bt),bt*.72),a.setMatrixAt(Z++,y.compose(d,x,f))}if(T>14.72)for(const L of w){const F=X((T-14.75-.104*L.t)/1.28),j=.086*L.h*Math.sin(F*Math.PI);j<.001||(d.copy(c),d.x+=Math.sin(F*Math.PI)*L.t*.621,d.y+=F*Math.sin(L.r)*1.29,d.z+=F*Math.cos(L.r)*1.68,a.setMatrixAt(Z++,y.makeScale(.56*j,j,.56*j).setPosition(d)))}a.count=Z,a.instanceMatrix.needsUpdate=!0;const q=S(0,1.12,T);t.material.color.copy(v.setRGB(1,.858+.142*q,.535+.465*q))},orient(M,k){if(!r.visible)return;const z=k.flight<0?k.dwell-10:k.flight;t.quaternion.copy(M.quaternion).multiply(b),t.rotateX(.22*Math.sin(2.16*z)),t.rotateY(.27*Math.cos(1.93*z))},dispose(){t.material.dispose(),i.material.dispose(),e.dispose(),a.material.dispose(),s.dispose()}}}function Y0(r,t,e){const s=new U,i=V0(t),o=Z0();return s.name="画家的来信",s.add(i.group,o.root),Xt(s),r.add(s),{trip:e,update(n,a,l){i.update(e,a),o.update(e,n,a,l)},orient(n){o.orient(n,e)},dispose(){i.dispose(),o.dispose(),Bt(s)}}}class In{constructor(t,e){g(this,"root",new U);g(this,"motion",new U);g(this,"cycles",[]);g(this,"releases",[]);this.palette=t,this.root.name=e,this.root.add(this.motion)}add(t,e=!1,s=this.motion){const i=t.build(this.palette,{streamed:!0,outline:e,name:this.root.name});return s.add(i),i}animate(t){this.cycles.push(t)}step(t){for(const e of this.cycles)e(t)}release(t){this.releases.push(t)}dispose(){for(const t of this.releases)t()}}function En(r){const t=nt("gullWing",r,{outline:!1,shadow:!1}),e=t.clone();e.scale.x=-1;const s=new U;return s.add(nt("gull",r,{outline:!1}),t,e),{root:s,flap(i,o){const n=8.7*i,a=.15+(.74*Math.sin(n)+.094*Math.sin(2*n))*o;t.rotation.z=a,e.rotation.z=-a,t.rotation.x=e.rotation.x=.118*o*Math.cos(n),t.rotation.y=1.36*(1-o),e.rotation.y=-t.rotation.y,t.scale.x=.74+.26*o,e.scale.x=-t.scale.x,t.rotation.z-=.36*(1-o),e.rotation.z=-t.rotation.z}}}function ol(r,t,e,s,i,o=!1){r.rod([t-.08,e-i*3,s+.04],[t,e,s],i*.059,5343043,6),r.oval([t-.05,e-1.31*i,s+.35*i],[.17*i,.22*i,.68*i],7183936,7,[-.5,0,0]);for(let n=0;n<11;n++){const a=n*H/11;r.oval([t,e+Math.cos(a)*.67*i,s+Math.sin(a)*.67*i],[.087*i,.46*i,.173*i],o?16775921:n%2?16758563:16768045,6,[a,0,0],_.Pearl)}r.oval([t+.034*i,e,s],[.24*i,.49*i,.49*i],o?16763198:7880227,9)}function Dn(r,t,e=2.8){for(let s=0;s<13;s++){const i=s*2.4,o=e*Math.sqrt(s/13),n=1-.57*o/e;r.oval([Math.sin(i)*o*.65,-.21,Math.cos(i)*o],[e*(.36+t()*.21),n*(.72+t()*.72),e*.39],[5859193,6845319,4674406,9343640][s%4],6,[.27*t(),i,.24*t()],_.SeaStone)}}function nl(r,t=15876400){r.lathe(N,[[0,-.77],[.39,-.57],[.514,-.08],[.52,.137],[.38,.24],[.26,.33],[.25,.49],[0,.49]],t,N,_.Enamel),r.ring([0,.088,0],.498,.055,3162189,$t),r.lathe(N,[[.32,.31],[.26,.43],[.132,1.07],[.132,1.14],[0,1.14]],16773590);for(const e of[.51,.91,1.178])r.ring([0,e,0],.302-.145*e,.042,t,$t);r.rod([0,1.13,0],[0,1.35,0],.122,6173736,10);for(const e of[-1,1])r.tube([[e*.38,.21,0],[e*.274,.9,0],[e*.16,1.38,0],[0,1.41,0]],.022,t,8,6)}function K0(r,t){const[e,s,i]=t;r.box([e,s,i],[.21,.52,.39],2510164,.033),r.box([e+.112,s+.129,i],[.025,.116,.249],10143406);for(let o=0;o<4;o++)for(let n=-1;n<2;n++)r.box([e+.116,s+.016-o*.062,i+n*.063],[.017,.045,.046],10793131);r.tube([[e,s-.236,i-.24],[e+.12,s-.5,i-.19],[e+.16,s-.47,i-.03],[e+.16,s-.24,i-.04]],.014,1581867,14,5),r.rod([e+.079,s-.17,i-.238],[e+.07,s+.23,i-.233],.051,1713464,7);for(const o of[-1,1])r.oval([e+.083,s+o*.204,i-.231],[.092,.073,.069],1384500,8)}function J0(r,t){const e=Math.min(2.18,.18*t);return S(0,e,r)*(1-S(t-e,t,r))}function Q0(r,t,e,s,i,o){r.extrude([[-2,.33],[-1.33,-.32],[1.21,-.32],[2.1,.38],[.1,.16]],1,[t,e,s],o,.036,ut),r.rod([t,e+.17,s],[t,e+4.65*i,s],.051,7817787),r.extrude([[.09,.73],[1.82*i,.76],[.09,i*4.61]],.059,[t,e,s],16776691,.011,ut),r.extrude([[-.094,.74],[-1.59*i,.89],[-.1,i*3.99]],.057,[t,e,s],16772554,.012,ut)}function vs(r,t,e,s,i,o,n=!1){var l;((l=r.userData).cameraVolumes??(l.cameraVolumes=[])).push([t,e,s,i,o,Number(n)])}function Ae(r,t,e,s=!1){const i=Fc(t);e&&i.applyMatrix4(e),vs(r,i.min.x,i.min.z,i.max.x,i.max.z,i.max.y,s)}const fs=1852263,gi=7441826,tu=10312004,en=15068905,eu=12218434,su=16762449,Rt=.89,si=2.126,sn=5.35,ya={active:{start:-6.5*si,end:33.5*si},old:{start:sn-5.5*si,end:sn+26.5*si}};function Ui(r){return r?ya.active:ya.old}function iu(r){const t=new B;for(const e of[.68,1.017])t.rod([-6.596,Rt+e,8.504],[-6.596,Rt+e,11.154],.043,fs,7);return t.build(r,{streamed:!0,outline:!1})}function al(r,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const s=e.getContext("2d"),i=new $l(e);i.anisotropy=8;function o(n){s.fillStyle="#fffef4",s.fillRect(0,0,e.width,e.height),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#142f4d";const a=t?185:161;s.font="bold "+a+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=n.name.length<4?221:t?199:181;Array.from(n.name).forEach((c,h)=>s.fillText(c,512+l*(h-(n.name.length-1)*.5),107)),i.name=n.name,i.needsUpdate=!0}return o(r),{map:i,print:o}}function ou(r,t){const{map:e}=al(r),s=new J(new vn(3.69,.838),t.sign(e));return s.name=r.name,s.rotation.y=Math.PI/2,s}const rl=-7.838,ll=-3.64,hl=3.122;function cl(r,t,e){const s=ou(t,e);s.position.set(ll+.118,hl+.118,rl),r.getObjectByName("站名牌框").add(s);const o=new B,n=new U;n.name="近景站名牌";const a=3.171;for(const c of[-1,1])o.rod([0,Rt,c*.924],[0,a+.336,c*.924],.047,fs,9),o.rod([0,Rt,c*.924],[0,Rt+.207,c*.924],.087,gi),o.tube([[0,a+.256,c*.924],[0,a+.492,c*.924],[.199,a+.515,c*.924]],.018,gi,8),o.box([.191,a+.486,c*.924],[.212,.054,.318],16770465,.014,N,_.Lamp);o.plate([0,a,0],[2.163,.741,.136],.055,fs,ut),o.plate([.074,a,0],[2.079,.655,.032],.031,en,ut),o.box([.099,a-.24,0],[.022,.108,2.047],fs),o.box([.112,a-.24,-.618],[.012,.112,.817],t.accent);const l=s.clone();l.position.set(.106,a+.06,0),l.scale.setScalar(.542),n.add(o.build(e,{outline:!1}),l),n.rotation.y=Math.PI,n.position.set(-3.266,0,-9.483),n.visible=!1,r.add(n)}function wa(r){const t=r.getObjectByName("站名牌框"),e=r.getObjectByName("近景站名牌");return s=>{t&&e&&(t.visible=!s,e.visible=s)}}function nu(r,t,e){const s=ll,i=hl,o=t?fs:tu;for(const n of[-1,1]){const a=e+n*1.684;r.rod([s,Rt,a],[s,3.715,a],.073,o,10),r.rod([s,Rt,a],[s,Rt+.24,a],.127,gi),r.tube([[s,3.562,a],[s,3.955,a],[s+.156,3.978,a],[s+.316,3.904,a]],.029,o,12),t&&r.box([s+.308,3.863,a],[.197,.08,.41],16770465,.026,N,_.Lamp)}if(r.plate([s,i,e],[3.975,1.293,.142],.077,o,ut),r.plate([s+.081,i,e],[3.842,1.171,.058],.063,t?en:12890770,ut),t)r.box([s+.119,i-.386,e],[.031,.188,3.81],fs),r.box([s+.138,i-.386,e-1.28],[.025,.19,1.236],t.accent),r.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[s+.162,i-.39,e-1.467],en,0,ut);else{for(let n=0;n<9;n++){const a=.087+n*13%7*.058;r.box([s+.112,i+.576-a/2,e-1.78+n*.404],[.021,a,.051],9659986)}r.rod([s+.125,i-.437,e-.71],[s+.125,i-.123,e+.487],.014,8414034,5)}}function so(r){return ze.filter(t=>t.seed<r.seed).length%6}function Nn(r,t,e,s=!0){const i=et(e),o=new U,n=new B,a=new B,l=[],c=t?so(t):Math.floor(i()*5),h=(t?"station":"old")+c,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];o.name=t?t.name+"站":"旧站";const d=t?0:sn,f=new vt().add(h,[-4.32,Rt,d],[1,1,1],0,u);Ae(o,h,new K().makeTranslation(-4.32,Rt,d)),t&&(Ae(o,"stationExtension",new K().makeTranslation(-4.32,Rt,0)),vs(o,-6.65,7.54,-6.17,8.12,5.79));for(let m=-4;m<=(t?33:26);m+=4)l.push([-2.182,0,m*si+d]);if(t&&f.add("stationExtension",[-4.32,Rt,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,Rt,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,Rt,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),o.add(f.build(r,{name:h,outline:!1})),nu(n,t,rl+d),o.add(n.build(r,{streamed:!0,name:"站名牌框"})),t&&s&&"sign"in r&&cl(o,t,r),t){a.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,gi,8),a.oval([-6.371,5.685,7.832],[.102,.102,.102],su,8);const m=jr(r,t.accent,1.894,!0);m.position.set(-6.371,5.564,7.832),o.add(m);const p=[],x=Hs(h);for(let y=0;y<15;y++){const v=(y/14-.5)*(x.length-.125);p.push([-2.589,Rt+x.eave-.179,v,Rt]),y%3===0&&p.push([-6.89,Rt+x.eave-.179-(c===4?.403:0),v,0])}for(const[y,v]of[[32.1,8.1],[57.37,5.34]])for(let b=0;b<=6;b++)p.push([-6.56,Rt+2.8,y+v*(b/6-.5),Rt]);o.userData.eaves=p;for(let y=0;y<32;y++)a.box([-6.809-y*.37,.793,9.946],[.354,.138,1.96],eu);for(const y of[-1,1]){a.rod([-6.88,1.627,9.946+y*.96],[-18.42,1.627,9.946+y*.96],.049,fs);for(let v=0;v<8;v++)a.rod([-6.902-v*1.599,-.62,9.946+y*.96],[-6.902-v*1.599,1.681,9.946+y*.96],.062,gi)}o.add(a.build(r,{streamed:!0,outline:!1,name:"进城栈桥"}))}return{group:o,city:t,supports:l}}const At=16774107,oe=15288122,jt=4809601,ne=10578750,Ss=15117629,Gt=[-1,1];function au(r,t,e,s,i,o){r.rod([t,.871,s],[t,e+.567,s],.037,ne);const n=Array.from({length:12},(a,l)=>{const c=l*H/12;return[t+o*Math.cos(c),e,s+o*Math.sin(c)]});for(let a=0;a<12;a++){const l=n[a],c=n[(a+1)%12],h=new cr(1,.59,12,1,!1,a*H/12,H/12);r.add(h,a%2?i:At,[t,e+.295,s],[o,1,o],N),r.rod(l,c,.034,a%2?i:At),r.rod([t,e+.56,s],l,.019,14269057,5)}}function ru(r,t,e){for(const o of Gt)r.rod([-8.21,-1,o*2.72],[-8.21,3.89,o*2.72],.08,jt),r.oval([-8.21,3.91,o*2.72],[.108,.09,.108],Ss,7);r.rod([-8.21,3.7,-2.72],[-8.21,3.7,2.72],.029,jt);const s=new B;for(const o of Gt)for(let n=0;n<12;n++){const a=o*1.31+(n-5.5)*.191;s.box([.047*Math.sin(n*1.247),-.849,a],[.043,1.698,.207],n%3?16776954:15529471,0,N,_.Linen),(n===0||n===11)&&s.box([.032,-.026,a],[.051,.187,.062],oe)}const i=s.build(e,{outline:!1});i.position.set(-8.21,3.7,0),t.add(i);for(const o of Gt)au(r,-9.07,3.134,-9.5+o*1.72,o>0?3315136:oe,1.66);r.box([-9.1,.659,-9.5],[3.243,.46,7.45],ne,.033),r.box([-8.2,1.371,-9.5],[1.314,.97,4.98],10180147),r.box([-8.2,1.847,-9.5],[1.49,.112,5.149],At,.025);for(let o=0;o<9;o++){const n=-9.5+.532*(o-4);if(o%3){r.oval([-8.18,2.153,n],[.276,.25,.251],3970649,10);for(let a=-1;a<=1;a++)r.ring([-8.18,2.153,n+.099*a],a?.232:.257,.021,2118969,N,_.Paint,10)}else{r.extrude([[-.278,.16],[0,-.183],[.278,.16]],.247,[-8.08,2.109,n],15025221,.032,ut);for(let a=-1;a<=1;a++)r.oval([-7.919,2.13,n+a*.082],[.012,.026,.012],5124141,5)}}}function lu(r,t,e,s,i=!1){const[o,n,a]=t;for(let l=0;l<(i?4:3);l++){const c=l*H/(i?4:3),h=i?[16756044,15881319,5152718,5224094][l]:At;r.oval([o,n+.522*e*Math.cos(c),a+.522*e*Math.sin(c)],[.039*e,.533*e,(i?.184:.074)*e],h,7,[c,.28,0],_.Pearl)}r.oval(t,[.15*e,.13*e,.13*e],s,9)}function hu(r,t,e){const s=new U,i=new B,o=[],n=et(r.seed^439329),{accent:a,roof:l}=r;s.name=r.name+" · 站边风物";const c=(h,u=0,d=0,f=0)=>{const m=h.build(t,{outline:!1});return m.position.set(u,d,f),s.add(m),m};i.rod([-6.5,.84,8.51],[-6.5,2.76,8.51],.047,jt),i.rod([-6.57,2.67,8.51],[-6.44,2.67,8.51],.361,a,15,_.Enamel),i.ring([-6.44,2.67,8.51],.304,.029,At,ut);for(let h=0;h<3;h++)i.box([-6.423,2.753-.082*h,8.51],[.02,.051,.438-.056*h],At);switch(r.name){case"苍海市":{i.lathe([-11.4,0,-6],[[1.86,-1],[1.84,.86],[1.56,1.06],[.84,1.24],[0,1.24]],jt);for(let h=0;h<3;h++){const u=-6+(h-1)*.793,d=3.7+h*1.448;i.extrude([[-.493,0],[.04,d],[.558,1.14],[.46,0]],.181,[-11.35,1.244,u],h===1?a:At,.047,[0,1.7+h*.27,.019])}break}case"碧湾新都":case"晴岚镇":{const h=r.name==="晴岚镇",u=h?13:3;for(let d=0;d<u;d++){const f=h?-6.376:-41.66-d*4.2,m=h?2.34+n()*.32:12.1+n()*7,p=h?-12.98+d*.651:-42+d*8.9,x=h?.293:5.97;i.rod([f,h?.9:-2,p],[f,m,p],h?.021:.487,h?ne:At,9,_.Paint,h?.021:.229);const y=new B;lu(y,N,x,a,h);const v=c(y,f+(h?.053:.54),m,p),b=n()*H;o.push(w=>{v.rotation.x=b+w*(h?2.63+.11*d:.527)+t.u.uFlow.value.x*(h?.13:.02)})}break}case"潮鸣中央港":{for(const h of Gt){for(const u of Gt)i.rod([-24+u*1.34,-2,-28.5+h*3.21],[-24+u*1.21,10,-28.5+h*2.09],.266,oe,7);i.box([-24,10.19+h*.61,-27],[3.269,.316,21.661],h>0?oe:At),i.rod([-24,10,-34],[-24,15.36,-29],.13,oe),i.rod([-24,15.36,-29],[-24,10.62,-17.13],.048,jt),i.rod([-24+h*.49,10.6,-23.61],[-24+h*.49,4.7,-23.61],.04,jt)}for(let h=0;h<10;h++)i.rod([-22.45,9.68,-37+h*2],[-22.45,10.8,-35+h*2],.086,oe,6);i.box([-24,4.63,-23.61],[2.17,1.97,3.7],l,.083),i.box([-22.82,9.02,-28.74],[1.93,1.82,2.23],Ss);break}case"星汐都会":{(e?.userData.roofLights??[]).sort((u,d)=>u[2]-d[2]).forEach(([u,d,f],m)=>{const p=new B;p.oval(N,[.219,.241,.219],16728373,9,N,_.Signal);const x=c(p,u,d+.42,f);i.rod([u,d-1.23,f],[u,d+.39,f],.084,jt,7),o.push(y=>{const v=lt(y-m*.191,3.13);x.scale.setScalar(.17+(1-S(.071,.396,v))*1.71)})});break}case"琉璃海港城":case"拾贝里":case"风铃海岸":{const h=r.name==="拾贝里",u=r.name==="风铃海岸",d=.89+[2.969,2.974,3.441,2.969,3.342,2.979][so(r)]-.096,f=-2.45;for(let m=0;m<15;m++){const p=-4.16+m*.593,x=.169+.197*n(),y=new B,v=[a,l,4567765,15293780,16304998][m%5];if(y.rod(N,[0,-x,0],.01,ne,5),h)for(let w=0;w<3;w++)for(let M=-2;M<=2;M++)y.oval([0,-x-w*.24,.04*M],[.043,.111,.049],w%2?At:15643793,7,[-M*.26,0,0],_.Pearl);else u?(y.lathe([0,-x,0],[[.126,-.149],[.15,-.081],[.138,.021],[.092,.079],[0,.106]],v,N,_.Pearl,11),y.ring([0,-x-.147,0],.129,.014,At,$t,_.Pearl,12),y.oval([.109,-x+.016,.04],[.031,.057,.029],15073279,6,N,_.Signal),y.rod([0,-x,0],[0,-x-.298,0],.012,Ss,6),y.box([0,-x-.446,0],[.019,.323,.108],m%2?At:v),y.box([.011,-x-.428,0],[.01,.174,.02],m%2?v:At)):(y.lathe([0,-x,0],[[0,-.48],[.168,-.16],[0,.079]],v,N,_.Neon,5),y.rod([.094,-x-.27,0],[0,-x+.06,0],.022,At));const b=c(y,f,d,p);o.push(w=>{const M=.163*Math.sin(w*2.227+p*.83)+.09*Math.sin(w*3.36+m);b.rotation.set(.139*Math.cos(w*1.41+m*.31),.314*Math.cos(w*1.624+m),M+.024*t.u.uWind.value.x)})}break}case"汐见町":{for(let h=0;h<3;h++){const u=-9.47-h*.781,d=-6.18+h*2;i.rod([u,-1,d],[u,3.21,d],.105,ne,8),i.box([u+.091,1.317,d],[.091,3.629,.354],At);for(let f=0;f<19;f++)i.box([u+.149,.021+f*.153,d],[.043,.051,f%3?.174:.342],f%6?l:oe);i.oval([u,3.21,d],[.164,.124,.17],Ss,8)}break}case"白鸥浦":{for(let h=0;h<11;h++){const u=En(t),d=h<6?-12.5+h*1.28:12.5+h*1.303;s.add(u.root),u.root.scale.setScalar(.563+n()*.104),o.push((f,m)=>{const p=S(-6,3,m+d),x=h%3===1?p*Math.max(0,m+d+4):0;u.root.position.set(-6.596-.317*x,2.036+.24*x,d-.186*x),u.root.rotation.y=1.67+.594*Math.cos(f*.817+h),u.flap(f+h,x>0?p:0)})}break}case"琥珀岬":for(const h of Gt)for(let u=0;u<3;u++){const f=h*(5.91+2.17*u);i.box([-6.251,1.127,f],[.496,.491,1.918],10572083,.061);for(let m=0;m<5;m++)ol(i,-6.251,1.934+n()*.36,f+(m-2)*.374,.171+.081*n())}break;case"浅夏湾":ru(i,s,t);break;case"蓝鲸坡":{i.lathe([-5.34,.89,-11.71],[[.744,0],[.77,.14],[.476,.227],[.383,.597],[.627,.694],[0,.745]],l),i.oval([-5.34,2.133,-11.71],[.634,.586,1.397],4356524,17,[-.27,0,0],_.Enamel),i.oval([-5.34,1.81,-11.71-.151],[.518,.34,1.087],At,12,[-.23,0,0]),i.tube([[-5.34,2.264,-11.71+.81],[-5.34,2.61,-11.71+1.36],[-5.34,3.054,-11.71+1.611]],.188,4619960,13,8);for(const d of Gt)i.oval([-5.34+.426*d,3.03,-11.71+1.628],[.634,.119,.369],4356524,10,[0,d*.37,d*.183]),i.oval([-5.34+.615*d,2.02,-11.71+.09],[.381,.106,.207],3367566,10,[0,-d*.81,d*.06]),i.oval([-5.34+.492*d,2.109,-11.71-.69],[.069,.071,.062],2372168,8),i.tube([[-5.34,2.62,-11.71-.169],[-5.34,3.234,-11.71-.19],[-5.34,3.36,-11.71-.17+.314*d]],.048,8640759,11,6,_.Pearl);break}case"珊瑚原":{for(let h=0;h<3;h++){const u=-11.51+h*3.875;i.rod([-8.73,-1,u],[-8.73,.43,u],.727,6847373,7,_.SeaStone);for(let d=-3;d<=3;d++){const f=1.59+n()*1.84,m=[-8.73+n()*.314,f,u+.35*d],p=[oe,a,15830376][h];i.tube([[-8.73,.34,u],[-8.7,.86,u+d*.221],m],.093,p,11,6);for(const x of Gt)i.tube([[-8.66,.83,u+d*.195],[-8.443,f*.617,u+.329*d+x*.279],[-8.416,f*.783,u+.321*d+x*.292]],.051,p,7,5)}}break}case"云塔镇":{for(let h=0;h<3;h++){const u=-6.64+h*3.81,d=7.24+n()*4.63,f=new B;f.rod(N,[0,d,u*.023],.016,ne,5),f.box([0,d-.19,u*.023],[.441,.361,.458],ne,.04);for(const p of Gt)f.rod([0,d,.219*p],[0,d+.76,.613*p],.017,ne,5);for(let p=0;p<10;p++){const x=p*H/10;f.oval([.721*Math.sin(x),d+1.769,.721*Math.cos(x)],[.403,1.443,.537],p%2?At:[l,a,oe][h],8,[0,x,0])}const m=c(f,-13.51,.94,u);i.rod([-13.51,-2,u],[-13.51,.94,u],.133,ne),o.push(p=>m.rotation.set(.14*Math.sin(p*.527+h),0,.116*Math.cos(p*.62+h)+t.u.uWind.value.x*.007))}break}case"听涛驿":{for(const h of[-11.916,11.693]){i.rod([-6.241,.89,h],[-6.241,4.208,h],.06,jt,9);for(const u of Gt)i.lathe([-6.241,3.806,h+u*.351],[[0,-.31],[.139,-.21],[.09,.07],[.147,.222],[.348,.486],[.397,.53],[.386,.559],[.292,.47],[.04,.09]],Ss,[u*1.75,0,0],_.Metal,13),i.ring([-6.241,3.701,h+u*.882],.385,.029,At)}break}case"蟹壳浜":{for(let h=0;h<5;h++){const d=h>2?1.814:1.184,f=-11.367+(h>2?h-3.5:h-1)*1.158;for(const m of[-1,0,1])i.ring([-5.813,d+m*.286,f],.529,.036,ne,$t);for(let m=0;m<12;m++){const p=m*H/12,x=-5.813+.515*Math.cos(p),y=f+.515*Math.sin(p);i.rod([x,d-.284,y],[x,d+.285,y],.017,l,5)}i.oval([-5.813,d-.168,f],[.146,.106,.267],13586736,8);for(const m of Gt){i.oval([-5.813+.229,d-.119,f+m*.204],[.101,.105,.069],oe,7);for(let p=0;p<3;p++)i.rod([-5.813-.054*p,d-.16,f],[-5.813+.121-.124*p,d-.256,f+m*.367],.017,oe,5)}}break}case"鱼灯村":{for(const h of[-7.11,-10.683,-14.54]){for(const u of[-15,0,15])i.rod([h,-1,u],[h,4.34,u],.067,ne,8);i.tube([[-15,4.3],[-7.5,3.412],[0,4.3],[7.5,3.412],[15,4.3]].map(([u,d])=>[h,d,u]),.023,jt,43,6);for(let u=0;u<16;u++){const d=(u-7.5)*1.875,f=4.29-.912*Math.sin(Math.abs(d)*Math.PI/15);i.rod([h,f+.073,d],[h,f-.781,d],.087,ne,6),i.oval([h,f-.388,d],[.233,.341,.237],u%3?16757324:16741947,9,N,_.Lamp)}}o.push((h,u,d,f)=>{for(let m=-2;m<=2;m++)f.light(-7.11,u+m*3.75,2.831,.62)});break}case"盐风澳":{for(let h=0;h<4;h++){const u=-13.62+h*3.64;i.box([-11.661,.421,u],[5.42,.686,3.369],11371106),i.box([-11.661,.801,u],[5.181,.094,3.112],10146769,0,N,_.Pearl);for(let d=0;d<3;d++)i.rod([-12.98+d*1.51,.756,u],[-12.98+d*1.51,1.613+n(),u],.891,16775399,8,_.Pearl,.117)}break}case"礁石津":{i.box([-5.45,1.17,-11.163],[1.38,.57,2.91],7504012,.12),i.ring([-5.45,3.551,-11.156],.26,.092,jt,ut),i.rod([-5.45,1.591,-11.156],[-5.45,3.358,-11.156],.126,jt),i.rod([-5.45,2.887,-11.981],[-5.45,2.887,-10.335],.096,jt),i.tube([[-5.45,2.478,-12.338],[-5.45,1.863,-11.921],[-5.45,1.631,-11.156],[-5.45,1.863,-10.384],[-5.45,2.478,-9.974]],.101,jt);for(const u of Gt)i.extrude([[0,.357],[-.261,-.176],[.244,-.19]],.134,[-5.45,2.348,-11.16+u*1.164],jt,.025,ut);break}case"萤火坞":{for(let h=0;h<22;h++){const u=(h-11)*1.466,d=-7.36-n()*3;i.oval([d,.053,u],[.773,.048,.71],4490073,8),i.oval([d,.15,u],[.261,.105,.264],h%2?At:15904443,8)}o.push((h,u,d)=>{for(let f=0;f<14;f++)d.push([f%2?-7.39:-3.98,.216+1.14*(f%3),u+(f-7)*2.116])});break}case"归帆屿":{const h=new B;for(let d=0;d<17;d++)Q0(h,-47-n()*27,0,(d-8)*5.36,1.05+n()*.823,d%2?l:a);const u=c(h);o.push(d=>u.position.set(0,.159*Math.cos(d*.835),4.231*Math.sin(d*.142)));break}case"浪花渡":{for(let h=0;h<6;h++){const u=-11.38+(h-2.5)*.494,d=[-.269,.317,-.266];i.oval([-5.839,1.996,u],[.093,1.139,.294],[3974333,15960140,At][h%3],12,d,_.Enamel),i.oval([-5.752,1.996,u],[.021,1.074,.052],h%3===2?oe:At,9,d)}break}case"芦苇滩":{for(const h of Gt)for(let u=0;u<89;u++){const d=(h===1?$+7.79:-8.74)+n()*1.698,f=(n()-.5)*45,m=.64+n()*1.37,p=[d+.14,m,f+.146];i.rod([d,-.25,f],p,.022,10065238,5,_.Grass),i.rod(p,[d+.185,m+.367,f+.21],.045,14925689,5,_.Grass,.019),i.oval([d,m*.48,f],[.082,m*.51,.034],7837272,6,[.281,0,.197],_.Grass)}break}case"浮标岬":{for(let h=0;h<12;h++){const u=new B;nl(u,[14371627,Ss,4230046][h%3]);const d=c(u,-11.256+1.51*Math.sin(h),0,(h-6)*2.641);o.push(f=>{d.position.y=.137*Math.sin(f*2.16+h),d.rotation.z=.179*Math.cos(f*1.93+h*.69)})}break}}return s.add(i.build(t,{outline:!1,name:r.name+"的风物"})),{root:s,update(h,u,d,f){for(const m of o)m(h,u,d,f)}}}function cu(r,t=!1){const e=et(r^4530604);if(!(e()>.38&&!t))return{fur:Math.floor(e()*6),hat:t||e()<.027,nap:e()<.39,phase:H*e(),shelter:-1,run:0,chaseAt:-1}}function uu(r,t){const e=new U,s=new U;e.name=t.hat?"小站长":"候车的猫",e.add(s);const i=[14259522,5002854,15656923,3486784,12102305,15656921][t.fur],o=[10442541,3160395,13202488,2566453,6906976,3618628][t.fur],n=16773852,a=2301738,l=new B;l.oval([-.053,0,0],[.283,.163,.153],i,14),l.oval([.123,.041,0],[.16,.159,.136],n,10),l.oval([-.237,.008,0],[.129,.145,.148],o,9);for(let b=-1;b<=1;b++)l.oval([-.084+b*.073,.113,0],[.028,.052,.134],o,7,[0,0,.11*b]);l.ring([.181,.113,0],.131,.021,13055526,ut),l.oval([.262,.011,0],[.038,.036,.036],16759358,8,N,_.Metal);const c=l.build(r,{outline:!1});s.add(c);const h=new B;h.oval(N,[.154,.157,.181],i,14),h.oval([.086,-.033,0],[.087,.091,.114],n,11);for(const b of[-1,1]){h.extrude([[-.079,-.013],[-.049,.152],[.073,.011]],.07,[0,.098,b*.108],i,.017,[b*.38,0,0]),h.extrude([[-.052,-.015],[0,.089],[.043,0]],.014,[.042,.133,b*.125],13863806,.004,[b*.28,1.57,0]),h.oval([.116,.04,.081*b],[.044,.073,.069],b<0&&t.fur===2?5654077:o,9);for(let w=-1;w<=1;w++)h.rod([.151,-.052,b*.058],[.173,-.061+.028*w,b*.212],.004,n,4)}h.oval([.174,-.031,0],[.017,.014,.024],10444121,7),t.hat&&(h.lathe([0,.153,0],[[0,0],[.174,0],[.176,.042],[.197,.082],[.17,.119],[0,.127]],1387342),h.oval([.13,.155,0],[.151,.016,.166],1450036,10),h.oval([.197,.227,0],[.011,.032,.028],16760119,9,N,_.Metal));const u=h.build(r,{outline:!1}),d=new B;for(const b of[-1,1])d.oval([.151,0,b*.086],[.018,.032,.021],a,9),d.oval([.166,.009,b*.083],[.007,.008,.006],16776922,6,N,_.Signal);const f=d.build(r,{outline:!1});f.position.y=.033,u.add(f),e.add(u);const m=Array.from({length:4},()=>{const b=new B;b.oval([0,-.083,0],[.056,.134,.056],i,8),b.oval([.021,-.202,0],[.071,.049,.053],n,8);const w=b.build(r,{outline:!1});return e.add(w),w}),p=new B;p.tube([[0,0,0],[-.17,.019,.057],[-.301,.176,.091],[-.396,.331,.024],[-.367,.39,-.018]],.045,i,14,7),p.oval([-.366,.394,-.018],[.054,.066,.052],o,8);const x=p.build(r,{outline:!1});e.add(x);let y=-1;function v(b,w,M){const k=y<0?0:Math.min(.08,b-y);y=b;const z=+(r.u.uRain.value>.081);t.shelter<0&&(t.shelter=z),t.chaseAt<0&&(M||w>6.3)&&(t.chaseAt=b),t.chaseAt<0&&(t.shelter+=(z-t.shelter)*(1-Math.exp(-k*1.18)));const A=t.shelter,T=t.chaseAt<0?0:b-t.chaseAt,P=S(.12,.72,T)*(1-S(2.014,2.56,T));t.run=S(0,1.19,T);const C=b+t.phase,E=S(-17,-4,w)*(1-S(8,19,w)),I=S(.073,.697,T),D=Number(t.nap)*(1-A),O=D*(1-S(-13,-2,w)),W=Ci(t.nap?-5.358:-3.221,-4.699,A),V=Ci(t.nap?1.409:-7.583,3.383,A),Z=P*.058*Math.abs(Math.sin(T*12)),q=Ci(W,-2.855,S(0,1.076,T));e.position.set(q,.895+D*(.493*(1-I)+.197*Math.sin(I*Math.PI))+Z,V-4.668*S(.284,2.61,T)),e.rotation.y=Ci(.035*Math.sin(C*.78),1.58,S(.147,.811,T))-O*1.09;const L=(1-E)*(1-O)*(1-t.run)*S(.28,.74,Math.sin(.879*C)),F=.009*Math.sin(C*3.19);s.position.y=.245+F-.086*O,s.rotation.z=.123*(1-P)-.086*O,u.position.set(.189-.084*O,.478-.253*O-.139*L+F+.024*P,.113*O),u.rotation.set(.079*Math.sin(C*1.613),.13*Math.sin(C*.861)+E*.469-.96*O,.286*E-.652*L-.21*O),f.scale.y=.046+.954*(1-O)*S(.015,.128,Math.abs(C%3.96-.21)),m.forEach((j,G)=>{const st=G<2,rt=G%2?1:-1,pt=Math.sin(T*12+(G===1||G===2?Math.PI:0));j.position.set((st?.16:-.171)*(1-.56*O),.247-.079*O+Math.max(0,pt)*.078*P,rt*.079),j.scale.y=1-.669*O,j.rotation.z=pt*.794*P+(G===0?L*(1.624+.31*Math.cos(C*7.78)):0)}),x.position.set(-.271,.27-.131*O,0),x.rotation.set(.226*Math.cos(2*C),.613*Math.sin(C*1.7)-1.97*O,.67*O+.439*P-.233)}return{group:e,update:v}}const Ci=zt.lerp;function du(r){const t=new B,e=3291461,s=9459257;t.lathe(N,[[0,.128],[.294,.141],[.182,.958],[.233,1.31],[.098,1.427],[0,1.441]],e),t.oval([0,1.51,0],[.146,.214,.147],13872522,10),t.oval([-.062,1.581,0],[.163,.186,.167],2893353,11);for(const o of[-1,1])t.oval([.049,.074,o*.109],[.161,.081,.082],3747378,8),t.rod([0,1.299,o*.189],[.197,.92,o*.213],.096,e,8),t.rod([.197,.92,o*.213],[.29,1.15,o*.079],.082,e,8),t.oval([.285,1.149,o*.079],[.064,.071,.055],13211513,7);t.rod([.319,.901,.036],[.319,2.263,.036],.024,4602935,7);for(let o=0;o<12;o++){const n=H*o/12;t.add(new cr(.767,.397,3,1,!0,n,H/12),o%2?13179687:14624563,[.319,1.977,.036]),t.rod([.319,2.17,.036],[.319+.767*Math.sin(n),1.78,.036+.767*Math.cos(n)],.011,6368296,5)}t.box([.059,.279,-.631],[.34,.529,.766],s,.047,N,_.Timber),t.tube([[.038,.46,-.747],[.038,.627,-.707],[.038,.627,-.548],[.038,.46,-.524]],.027,4600621,9,5);for(const o of[-.884,-.392])t.box([.056,.28,o],[.357,.536,.066],5323062,.012);const i=t.build(r,{name:"永远等车的人"});return i.position.set(-3.093,.897,2.492),i.rotation.y=.31,i}const ba=new WeakMap;function wt(r,t,e){let s=ba.get(t);s||ba.set(t,s=new Map);let i=s.get(r);return i||(i=nt(r,t,e),r==="straps"&&i.geometry.translate(0,-3.031,0),s.set(r,i)),i.clone()}const on=4.35,fu=4.085;function pu(r){const t=new U;t.name="单臂受电弓";const e=1.267,s=wt("panLower",r,{outline:!1}),i=wt("panUpper",r,{outline:!1}),o=wt("panShoe",r,{outline:!1});t.add(s,i,o);const n=new R;function a(l,c,h=0){n.set(0,fu,on),c&&n.applyMatrix4(c);const u=n.z-l,d=rs(u)+h,f=(d-.155-n.y)/2,m=Math.sqrt(Math.max(0,e*e-f*f)),p=Math.atan2(m,f);s.position.copy(n),s.rotation.x=p,i.position.set(n.x,n.y+f,n.z+m),i.rotation.x=-p,o.position.set(n.x,d,n.z),o.rotation.x=-Math.atan2(rs(u+.111)-rs(u-.111),.222)}return a(0),{root:t,update:a,shoe:o}}function mu(r,t){const{map:e,print:s}=al(t,!0),i=new J(new vn(2.175,.659),r.sign(e,!0));i.position.set(0,3.546,-.178),i.rotation.y=Math.PI;let o=t;return i.name="下一站 · "+t.name,{root:i,show(n){n!==o&&(o=n,s(n),i.name="下一站 · "+n.name)}}}function Ps(r,t,e,s){const i=lt(r-t-e*Q,le)/Q;return Math.exp(-3.94*i)*Math.sin(i*s)*(1-S(1.02,1.65,i))}const Ma=new R(0,.836,_t/2);function gu(r,t,e,s,i){const o=.045+.012*e,n=10.31-e*.319,a=Ps(t,1.869,o,n)+.79*Ps(t,3.769,o,n),l=Ps(t,12.644,o,n)+.79*Ps(t,14.544,o,n),c=.0147*(a+l)+.0033*Math.sin(t*.435+e*.34),h=.00254*(a-l),u=.00352*(a-.76*l)+.00142*Math.sin(t*.31+.41*e);r.rotation.set(h*s-i*.0038,0,u*s),r.position.copy(Ma).applyQuaternion(r.quaternion).negate().add(Ma),r.position.y+=c*s,r.updateMatrix()}function ul(r,t,e="main"){const s=e==="express",i=e==="main",o=new U,n=new U,a=new U;o.name=s?"蓝梭号 · 四辆编组":i?"海上电车 · 702":"返程电车 · 702",a.name="车身悬挂";const l={outline:!1,shadow:!1},c={...l,surface:"cabin"},h={...l,surface:"glass"},u=wt("straps",r,c);u.name="客室吊环",u.position.y=3.031,a.add(wt("cabin",r,c),u),s?a.add(wt("fastShell",r),wt("fastPanes",r,h)):a.add(wt("shell",r),wt("trim",r,l),wt("panes",r,h),wt("hvac",r),wt("wiring",r,l));const d=["Fore","Aft"];for(const L of d){const F=new U;F.name="滑门 · "+L,F.add(wt((s?"fastDoor":"door")+L,r,{outline:!1}),wt((s?"fastPane":"pane")+L,r,h)),a.add(F)}n.add(a,wt("gear",r,{outline:!1}));const f=wt("axle",r,{outline:!1}),m=[1.869,3.769,12.644,14.544];for(let L=0;L<m.length;L++){const F=f.clone();F.name="轮对"+L,F.position.set(0,.329,m[L]),n.add(F)}const p=wt("bridge",r,{outline:!1});p.name="伸缩渡板",a.add(p);const x=n.clone(),y=[n,n.clone(),n.clone(),x],v=y.map(L=>L.getObjectByName("车身悬挂")),b=v.map(L=>({leaves:d.map(F=>L.getObjectByName("滑门 · "+F)),bridge:L.getObjectByName("伸缩渡板")})),w=y.map(L=>L.getObjectByName("客室吊环")),M=y.flatMap(L=>L.children.filter(F=>F.name.startsWith("轮对"))),k=wt("gangway",r,{outline:!1}),z=[],A=y.map((L,F)=>{const j=pu(r);if(L.position.z=F*gt,L===x&&(L.position.z+=_t,L.scale.z=-1),L.updateMatrix(),L.add(j.root),F){const G=k.clone();z.push(G),G.position.z=F*gt,o.add(G)}return o.add(L),j}),T=s?void 0:mu(r,t);if(s)for(const L of[v[0],v[3]])L.add(wt("fastNose",r));else if(T){const L=new U;L.add(wt("controls",r,c),wt("cab",r),wt("windshield",r,h),wt("noseTrim",r,{outline:!1}),T.root),a.add(L);const F=L.clone();F.scale.x=-1,v[3].add(F)}const P=wt("wiper",r,l),C=(s?[]:[-1,1]).map(L=>{const F=P.clone();return F.position.set(L*.91,2.016,-.204),F.rotation.order="YXZ",F.rotation.x=.085,F.rotation.y=-.069*L,a.add(F),F}),E=i?wt("farCoach",r,{outline:!1,shadow:!1}):void 0,I=E?y.slice(1).map((L,F)=>{const j=(F+1)*gt,G=E.clone();G.visible=!1,G.position.z=j,o.add(G);const st=new ms(new R(-1.81,-5.91,j-xr-.22),new R(1.81,5.91,j+_t+.4));return st.translate(new R(0,0,-j)),{car:L,proxy:G,bounds:st}}):[];let D=0;const O=new wi,W=new K,V=new ms,Z=new R,q=new R(0,0,1);return{root:o,shells:v,cars:y,shoes:A.map(L=>L.shoe),setDetail:_e(o),setView(L,F){O.setFromProjectionMatrix(W.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));for(const{car:j,proxy:G,bounds:st}of I){Z.copy(q).applyQuaternion(j.quaternion),G.position.copy(j.position).addScaledVector(Z,j===x?-_t:0),G.quaternion.copy(j.quaternion),G.updateMatrix();const rt=!O.intersectsBox(V.copy(st).applyMatrix4(G.matrix));G.visible=F&&rt,j.visible=!rt||!F&&j!==x}},update(L,F,j=0,G=1,st=0,rt=0,pt=0,mt,bt=0){T?.show(F);const xt=-.134*S(0,.19,rt),Ct=.746*S(.14,1,rt);for(const{leaves:dt,bridge:Qt}of b)dt[0].position.set(xt,0,-Ct),dt[1].position.set(xt,0,Ct),Qt.visible=pt>.002,Qt.position.set(.53*(1-pt),-.12*(1-pt),0);const Nt=r.u.uRain.value;(Nt>.065||D>0)&&(D+=j*(.56+.84*Nt),D>=1&&(D=Nt>.065?D%1:0));const Ue=.5+.5*S(.15,.6,Nt);i&&r.u.uWipe.value.set(D,Ue,.56+.84*Nt);const ve=Math.min(1,D/Ue),We=.427-.389*(1-Math.cos(2*Math.PI*ve));s||(C[0].rotation.z=-We,C[1].rotation.z=We);const Ai=-(L/.368)%(Math.PI*2);for(const dt of M)dt.rotation.x=dt.parent===x?-Ai:Ai;for(let dt=0;dt<y.length;dt++){const Qt=mt?.alignCar(y[dt],dt,bt,!i)??0;dt>0&&mt?.alignLink(z[dt-1],dt,bt,!i);const Ie=L-dt*gt,he=dt===3?-st:st;gu(v[dt],Ie,dt,G,he);const Nl=Ps(Ie,1.869,.12,6.51)+Ps(Ie,12.644,.12,6.51);w[dt].rotation.z=G*(.049*Nl+.017*Math.sin(.486*Ie+.47*dt)),w[dt].rotation.z+=Qt*(.69*G*G-1),w[dt].rotation.x=-.123*he;const Fl=dt===3?_t-Ie:Ie,Un=dt*gt+(dt===3?_t-on:on),Wn=!i&&mt?mt.offsetZ(bt,-Un,$)-bt+Un:0;A[dt].update(Fl+(dt===3?-Wn:Wn),v[dt].matrix,2.79*Qt*Qt)}}}}const nn=16774359,Wi=5653560,vu=9593924,So=Math.PI/2,xu=[1,1,1],yu={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function zo(r,t){for(let e=r.length-1;e>0;e--){const s=Math.floor(t()*(e+1)),i=r[e];r[e]=r[s],r[s]=i}return r}function wu(r){const t=et(r.seed^10518322),e=ze.filter(o=>o.kind===r.kind).findIndex(o=>o.seed===r.seed),s=r.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:r.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],i=new Map;return s.map(o=>zo(o,t).map(n=>{const a=yu[n];if(!i.has(n)){const l=zo(Array.from({length:a},(d,f)=>f),et(7357+a*197)),c=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[n]%a,h=l.slice(c).concat(l.slice(0,c)),u=n==="house"||n==="hut"||n==="tower"?5:1;i.set(n,[...h.slice(0,u),...zo(h.slice(u),t)])}return{kind:n,index:i.get(n).shift()}}))}function bu(r,t,e,s,i,o,n,a,l,c,h,u,d){var C;const f=i.seed*337+h*23+u,m=et(f),p=o+n,x=Hs(p),y=o==="hut",v=.935+.075*m(),b=.929+.119*m(),w=.912+.074*m(),M=[m()<.8?i.wall:y?14588257:nn,m()<.84?i.roof:i.accent,i.accent,y?i.wall:10777167,i.wall,i.kind==="metro"?i.roof:3307156,i.roof];e.add(p,[a,l,c],[v,b,w],So,M),Ae(r,p,new K().makeRotationY(So).scale(new R(v,b,w)).setPosition(a,l,c),!0);const k=a+x.depth*w/2,z=l+x.eave*b,A=x.width*v,T=(E,I,D=1,O=So)=>s.add("prop"+E,I,xu,O,M,D);if(o==="tower"&&i.name==="星汐都会"&&((C=r.userData).roofLights??(C.roofLights=[])).push([a,l+x.ridge*b,c]),o==="landmark"||o==="tower")return;if(h<2)for(const E of[-1,1]){const I=c+E*(A*.5+.212);d.push([k+.216,z-.101,I,l],[k-.82,z-.101,I,l])}if(o==="wharf"){T(8,[k+.595,l,c+1.713]),T(11,[k+.109,l+1.78,c-2.263]),h||T(9,[a+3.64,l,c-1.51]);return}if(o==="flat"){n!==1&&T(2,[a+.731,z+.101,c-1.184],0),n===0||n===2||n===4?T(6,[a-.18,l,c+A*.5+.486],1,0):T(10,[k+.525,l,c+1.713]);for(let E=0;E<2;E++)T(0,[a-.317,l+1.134+2.633*E*b,c-A*.5],2,Math.PI);return}if(o==="shop"){T(5,[k+.648,l,c-2.097]),m()<.58&&T(7,[a+.285,l,c+A*.5+.361],1,0),T(0,[a-.329,l+.491,c-A*.5],2,Math.PI);return}if(m()>.276){const E=l+x.ridge*b;T(3,[a+x.ridgeZ*w,E+.08,c-x.ridgeX*v])}const P=x.entrance;if(y?T(8,[k+.637,l+([0,2,3,9].includes(n)?.238:0),c+P*1.434]):m()<.77&&(T(0,[a+.243,l+.442,c-A*.5],1,Math.PI),T(5,[k+.421,l,c+P*1.983])),!y&&(n===1||n===6||n===13)&&T(4,[a,l+2.272,c+A*.5],1,0),x.eave>4&&h<2&&(u+h+i.seed)%3===0){const E=z-.493,I=jc(t,f,Math.min(2.32,A*.54)),D=k+(x.balcony?.769:.831);I.position.set(D,E,c),r.add(I),T(1,[D-.715,E-.048,c],2)}else!y&&h===0&&m()<.78&&T(7,[k+.88,l,c+P*.753])}function Mu(r,t,e,s,i){const o=Math.floor(s/.489);for(let n=0;n<o;n++)r.box([-17.935+n*.49,.847,e],[.47,.182,1.684],i()>.5?12420953:10775369);for(let n=0;n<o;n+=5)for(const a of[-1,1]){const l=-17.946+n*.49,c=e+a*.845;t.rod([l,-1.58,c],[l,1.268,c],.102,Wi,7),t.rod([l,1.131,c],[l,1.236,c],.116,nn,7),n+5<o&&t.tube([[l,1.131,c],[l+1.229,.989,c],[l+2.45,1.131,c]],.025,nn,7,5)}}function dl(r,t){const e=new U,s=new B,i=new B,o=et(t.seed),n=[],a=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const c=new vt,h=new vt,u=new vt,d=wu(t),f=d.length;for(let m=0;m<f;m++){const p=-20.766-m*8.418,x=l?1.04:a?1.188:1.16+m*1.908;if(vs(e,p-4.27,-21.63,p+4.27,21.63,x),l){for(const y of[-1,1]){s.box([p+y*3.292,x-.218,0],[.371,.319,41.998],vu);for(let v=-6;v<=6;v++)s.rod([p+y*3.292,-1.491,v*3.311],[p+y*3.292,x+.131,v*3.311],.134,Wi,7)}if(s.box([p,x-.118,0],[7.422,.202,42.111],11305310),!m)for(const y of[-17.92,-8.96,0,17.92])Mu(s,i,y,4.935+o()*4.409,o)}else{s.box([p,x/2-.955,0],[8.526,x+1.909,43.113],a?7770271:8296046),s.box([p,x-.131,0],[8.521,.321,43.26],a?11847112:12172687);for(let y=-7;y<=7;y++){const v=y*2.89;i.box([p+4.283,x/2-.1,v],[.14,x+.461,2.813],a?8558244:7440519),m===0&&i.oval([p+4.405,-.316,v],[.685+o()*.8,.648+o()*.4,1.918],6454148,8,[0,o(),0])}}for(let y=0;y<6;y++){const v=(y-2.5)*6.881+(o()-.5)*.271,b=d[m][y],w=x+(l?-.017:.029);if(bu(e,r,c,h,t,b.kind,b.index,p-.214+(o()-.5)*.215,w,v,m,y,n),!l&&(!a||m<2)&&(m!==0||y!==3)){const M=.71+o()*.53;u.add("tree"+Math.floor(o()*6),[p+3.54,w,v+3.063],[M,M,M],o()*H)}}}if(l)for(let m=0;m<6;m++){const p=-17+m*6.328;if(i.rod([-16.933,.625,p],[-16.933,4.594,p],.062,Wi,6),m<5){i.tube([[-16.933,4.511,p],[-16.933,3.913,p+3.164],[-16.933,4.511,p+6.328]],.023,Wi,9,5);for(let x=0;x<5;x++)i.oval([-16.933,4.314-.583*Math.sin((x+.5)*H/10),p+(x+.5)*1.2656],[.147,.207,.147],x%2?16739652:16768395,9,N,_.Lamp)}}return e.userData.eaves=n,e.add(c.build(r,{name:t.name+" · 建筑群",outline:!1})),h.empty||e.add(h.build(r,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(r,{name:"海岸林",outline:!1})),e.add(s.build(r,{streamed:!0,name:"街廓",outline:!1}),i.takeFacade(r),i.build(r,{streamed:!0,name:"岸线与附属物",outline:!1,shadow:!1})),e}const ku={high:["high","medium","low"],medium:["medium","low"],low:["low"]},Ri=[[1.409,.762,1.007,1.771,1.106,1.641,.561,1.492],[1.022,1.542,1.371,.638,1.289,.851,1.829,1.695],[1.253,1.776,.823,.746,1.527,1.592,1.952,1.087],[1.531,.963,1.147,1.226,.642,1.816,.829,1.734]],Su=[253,229,374,303,206,424,343,278],zu=[1,.95,1.21,.96,.77,1.04,.9,.88];function Zs(r,t){const e=r.filter(s=>!t.includes(s));for(let s=e.length-1;s>0;s--){const i=Math.floor(Math.random()*(s+1)),o=e[s];e[s]=e[i],e[i]=o}return e}function Au(r,t){const e=Zs([1,2,3,4,5,6],r),s=Zs([7,8,9,10,11,12],r),i=Zs([13,14],r)[0],o=Zs([15,16],r)[0],n=Zs([17,18],r)[0],a=Math.random()<(t?.73:.43)?n:o;return[...t&&Math.random()<.58?[e[0],i,a,s[0]]:[s[0],e[0],a,i],e[1],a===n?o:n,s[1],e[2]]}function Ao(r){r?.geometry.dispose(),r?.shadow?.dispose()}class Tu{constructor(t,e){g(this,"group",new U);g(this,"opposite",new U);g(this,"slots",Array.from({length:kn},(t,e)=>({id:e+1,opacity:0,retryAt:0,lastSeen:0})));g(this,"order",[]);g(this,"arrangement",-1);g(this,"quality");g(this,"detail","medium");g(this,"ceiling");g(this,"farCeiling");g(this,"deckOrigin",new at);g(this,"entering",!0);g(this,"pending",0);g(this,"time",0);g(this,"casting");this.palette=t,this.acquire=e,this.group.name="海上云层",this.opposite.rotation.y=2.86,this.opposite.visible=!1,this.group.add(this.opposite)}releaseCeiling(){this.ceiling&&(this.farCeiling&&this.ceiling.add(this.farCeiling),Bt(this.ceiling),this.ceiling=this.farCeiling=void 0)}configure(t){this.ceiling&&(this.quality.cloudSegments!==t.cloudSegments||this.quality.cloudCount!==t.cloudCount)&&this.releaseCeiling(),this.quality=t,this.detail=t.cloudSegments===6?"low":t.cloudSegments===12?"medium":"high"}refresh(){this.entering=!0}choose(t){this.order=Au(this.order,t),this.arrangement=(this.arrangement+1+Math.floor(Math.random()*(this.arrangement<0?Ri.length:Ri.length-1)))%Ri.length;const e=Ri[this.arrangement],s=this.palette.u.uFlow.value.clone(),i=t?16:13;for(let o=0;o<this.order.length;o++){const n=this.order[o],a=this.slots[n-1],l=Su[o],c=n>=17?l*.203:n>=15?l*.154:i,h=zu[o]*(o===0&&n<=6?1.22:1);a.pose={rank:o,angle:e[o],radius:l,base:c,scale:h,origin:s}}this.entering=!1}async request(t){const e={detail:this.detail,controller:new AbortController},{signal:s}=e.controller;t.job=e,this.pending++;try{for(const i of ku[e.detail]){if(s.aborted)return;if(i===t.detail)break;let o;try{o=await this.acquire(t.id,i,s)}catch{continue}if(s.aborted){Ao(o);return}if(t.mesh)t.mesh.geometry=o.geometry,t.twin&&(t.twin.geometry=o.geometry),Ao(t.model);else{const n=new J(o.geometry,this.palette.materials.cloud);n.name=o.name,n.userData.skySlot=t.id-1,n.visible=!1,n.renderOrder=-9,Xt(n),this.group.add(n),t.mesh=n,t.twin=n.clone(),this.opposite.add(t.twin)}t.model=o,t.detail=i,t.retryAt=i===e.detail?0:this.time+45;return}s.aborted||(t.retryAt=this.time+25)}finally{this.pending--,t.job===e&&(t.job=void 0)}}remove(t){t.job?.controller.abort(),t.mesh?.removeFromParent(),t.twin?.removeFromParent(),Ao(t.model),t.mesh=t.twin=t.model=t.detail=void 0,t.opacity=t.retryAt=0}place(t,e,s){const i=t.mesh,o=this.palette.u.uFlow.value,n=o.x-e.origin.x,a=o.y-e.origin.y,l=(.34*n+.94*a)*(t.id>=15?34e-5:26e-5),c=.14+lt(e.angle-l-.14,2.15),h=S(.14,.38,c)*(1-S(2.05,2.29,c)),u=t.opacity*s*h;if(this.palette.u.uCloudFade.value[t.id-1]=u,i.visible=t.twin.visible=u>.003,!i.visible)return;const d=e.radius+17*Math.tanh((-.94*n+.34*a)/470),f=1-S(0,.94,t.opacity*h);i.position.set(38-Math.sin(c)*d-6*f,e.base+f*4.37,-7+Math.cos(c)*d+f*11),i.rotation.y=-c,i.scale.setScalar(e.scale);const m=t.twin;m.position.copy(i.position),m.rotation.y=-c+.46,m.scale.setScalar(e.scale*.89)}turn(t){this.opposite.visible=t>.001,this.opposite.position.y=99*(1-t)}storm(t){const e=this.palette.u,s=e.uDeck.value;if(s<=.012){this.ceiling&&(this.ceiling.visible=!1),this.farCeiling&&(this.farCeiling.visible=!1);return}this.ceiling||(this.ceiling=qc(this.palette,this.quality),Xt(this.ceiling),this.group.add(this.ceiling),this.farCeiling=this.ceiling.clone(),this.opposite.add(this.farCeiling),this.deckOrigin.copy(e.uFlow.value));const i=e.uFlow.value.x-this.deckOrigin.x,o=e.uFlow.value.y-this.deckOrigin.y,n=1-S(.015,.98,s),a=.15/Math.hypot(1,i/338,o/338);this.ceiling.visible=!0,this.ceiling.position.set(i*a-32*n,1.4*Math.sin(.043*t)+47*n,o*a-23*n),this.farCeiling.visible=!0,this.farCeiling.position.copy(this.ceiling.position),this.farCeiling.position.y+=4.6}update(t,e,s){this.time=t;const i=this.palette.u,o=s.kind==="clear"||s.kind==="cloudy";o?this.entering&&this.choose(s.kind==="clear"):this.entering=!0;const n=this.quality.cloudCount,a=!o||s.cloud<=0?0:Math.min(n,Math.max(s.cloud>=.14?2:1,1+Math.round((n-1)*s.cloud/.8)));for(let m=0;m<a&&this.pending<3;m++){const p=this.slots[this.order[m]-1];!p.job&&p.detail!==this.detail&&t>=p.retryAt&&this.request(p)}const l=1-S(.03,.87,i.uDeck.value),c=S(0,.055,s.cloud);let h;for(const m of this.slots){const p=m.pose;if(!p)continue;const x=p.rank<a&&this.order[p.rank]===m.id;if(x&&(m.lastSeen=t),m.job&&(!x||m.job.detail!==this.detail)&&m.job.controller.abort(),!!m.mesh){if(m.opacity=Lt(m.opacity,x?c:0,x?2.4:2,Math.max(0,e)),!x&&(l<.002||m.opacity<.003)){m.opacity=0,m.mesh.visible=m.twin.visible=!1,i.uCloudFade.value[m.id-1]=0,(t-m.lastSeen>24||this.order[p.rank]!==m.id)&&this.remove(m);continue}this.place(m,p,l),m.model?.shadow&&(!h||p.rank<h.pose.rank)&&(h=m)}}const u=i.uCloudShade,d=this.quality.cloudShadows?h:void 0;(!this.casting?.model?.shadow||e<0||u.value<.004)&&(this.casting=d,u.value=0);const f=d&&d===this.casting?d.opacity:0;u.value=e<0?f:Lt(u.value,f,f>0?5:12,e),i.uShade.value=this.casting?.model?.shadow??null,this.storm(t)}launchPoint(t){const e=.24+Math.random()*.24,s=[];for(const{mesh:n,id:a}of this.slots){if(!n?.visible||a>14||this.palette.u.uCloudFade.value[a-1]<.68)continue;n.updateWorldMatrix(!0,!1),n.geometry.boundingBox||n.geometry.computeBoundingBox();const l=n.geometry.boundingBox;for(const c of[0,-.14,.14]){const h=new R(.5+c,c===0?.46:.34,.5);h.multiply(l.getSize(new R)).add(l.min).applyMatrix4(n.matrixWorld);const u=39-h.x,d=(h.z+8)/u,f=(h.y-6)/u;u<134||d<.016||d>.85||f<.032||f>.232||s.push({mesh:n,point:h,score:Math.abs(d-e)+Math.abs(c)+1.7*Math.abs(f-.13)+u*.0012})}}if(!s.length)return!1;const i=new R(39,6,-8),o=new Yt({side:Wt});try{for(const{mesh:n,point:a}of s.sort((l,c)=>l.score-c.score)){const l=a.sub(i).normalize(),c=new Gl(i,l),h=l.clone().transformDirection(new K().copy(n.matrixWorld).invert()),u=new J(n.geometry,o);u.matrixWorld.copy(n.matrixWorld);const d=c.intersectObject(u,!1);let f=-1;for(const m of d)if(m.face){if(m.face.normal.dot(h)<0)f<0&&(f=m.distance);else if(f>=0){const p=m.distance-f;if(p>8)return c.ray.at(f+Math.min(24,p*.53),t),!0;f=-1}}}return!1}finally{o.dispose()}}dispose(){this.casting=void 0;for(const t of this.slots)this.remove(t);this.releaseCeiling(),this.palette.u.uShade.value=null,this.palette.u.uCloudShade.value=0}}const Pu=[[[0,-.06,-8.155],.684,.853,.16],[[0,-1.093,-4.23],.492,.844,.37],[[0,-1.244,-1.7],.566,1.257,.49],[[0,-.115,5.814],.548,.434,.22],[[-3.783,-1.284,-1.316],.297,.553,.82],[[3.783,-1.284,-1.316],.297,.553,.82],[[-3.174,.222,7.637],.492,.676,1],[[3.174,.222,7.637],.492,.676,1],[[0,1.269,-2.567],.358,.573,.53]];function fl(r){const t=new U;t.name="蓝鲸 · 跃水";const{geometry:e,skin:s}=Zo("whale"),i=s.bones.map(k=>new R(...k.at)),o=s.bones.map((k,z)=>{const A=new yn;return A.name=k.name,A.position.copy(i[z]),k.parent>=0&&A.position.sub(i[k.parent]),A});s.bones.forEach(({parent:k},z)=>(k<0?t:o[k]).add(o[z])),t.updateMatrixWorld(!0);const n=new wn(o),a=(k,z)=>{const A=new bn(e,k);return A.name=z,A.bind(n,new K),A.frustumCulled=!1,t.add(A),A},l=a(r.materials.paint,"蓝鲸 · 体表");l.layers.enable(Je);const c=a(r.materials.ink,"轮廓");c.renderOrder=1;const h=e.getAttribute("position"),u=new R,d=Pu.map(([k,z,A,T])=>{const P=new R(...k);let C=0,E=1/0;for(let I=0;I<h.count;I++){const D=u.fromBufferAttribute(h,I).distanceToSquared(P);D<E&&(C=I,E=D)}return{vertex:C,exit:z,entry:A,wet:T,previous:new R,lifted:-1,submerged:!1,emit:0}}),f=1+4*(o.length+1),m=new It,p=new It,x=new R(0,1,0),y=new R,{keys:v}=s;let b=-1;t.visible=!1;function w(k,z,A,T){const P=X(k)*(s.frames-1),C=Math.min(s.frames-2,Math.floor(P)),E=P-C,I=C*f;t.position.set(z,zt.lerp(v[I],v[I+f],E),A);for(let D=0;D<=o.length;D++){const O=I+1+4*D;(D?o[D-1].quaternion:p).fromArray(v,O).slerp(m.fromArray(v,O+f),E).normalize()}t.quaternion.setFromAxisAngle(x,T).multiply(p),t.updateMatrixWorld(!0)}function M(k,z,A,T,P){if(b===k)return;const C=b<0||k<b,E=C?0:k-b;b=k;for(const I of d){l.getVertexPosition(I.vertex,y).applyMatrix4(l.matrixWorld);const D=I.previous;C&&(I.lifted=-1,I.submerged=!1,I.emit=0,D.copy(y),D.y=Math.min(D.y,-.22));const O=E>0?(y.y-D.y)/E:0,W=y.y>=0&&D.y<0&&I.lifted<0,V=y.y<0&&D.y>=0&&!I.submerged&&I.lifted>=0;if(W||V){const q=X(D.y/(D.y-y.y)),L=zt.lerp(D.x,y.x,q),F=zt.lerp(D.z,y.z,q)+Q*A*E*(1-q),j=X(Math.abs(O)/10,.42,1.185),G=(W?I.exit:I.entry)*(.61+.39*j);T.splash(L,F,z,G,A,W?1:-1,E*q),W?I.lifted=k-(1-q)*E:I.submerged=!0}Math.abs(y.y)<.83&&P.ring(y.x,y.z,.743+I.entry,.85*(1-S(.17,.83,Math.abs(y.y))));const Z=k-I.lifted;if(I.lifted>=0&&!I.submerged&&y.y>.085&&Z<1.21){I.emit+=E*31*I.wet*(1-S(.19,1.21,Z));const q=Math.min(9,Math.floor(I.emit));I.emit-=Math.floor(I.emit);for(let L=0;L<q;L++){const F=(L+.5)/q;T.shed(zt.lerp(D.x,y.x,F),zt.lerp(D.y,y.y,F),zt.lerp(D.z,y.z,F)+Q*A*E*(1-F),z,A,O)}}D.copy(y)}}return{root:t,pose:w,surface:M,setDetail:_e(t),hide(){t.visible=!1,b=-1},dispose(){n.dispose()}}}const ka=228,_u=new R(0,1,0),Cu=3*gt+_t;class Ru{constructor(){g(this,"material",new tt({vertexShader:`
      varying vec3 pigment;
      void main(){
        pigment=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 pigment;
      void main(){gl_FragColor=vec4(pigment,1.);}
    `}));g(this,"mesh",new ot(new me(1),this.material,ka));g(this,"temp",new pe);g(this,"col",new Jt);g(this,"direction",new R);g(this,"contact",new R);g(this,"arcTime",8+Math.random()*16);g(this,"arcCar",0);g(this,"goldTime",21+Math.random()*35);g(this,"powder",0);g(this,"brakes",0);g(this,"index",0);g(this,"motes",Array.from({length:ka-24},()=>({kind:"brake",life:0,time:0,r:.02,x:0,y:0,z:0,dx:0,dy:0,dz:0})));this.mesh.name="轮缘火屑 · 弓网弧光 · 雪雾与金箔",this.mesh.setColorAt(0,this.col),this.mesh.instanceMatrix.setUsage(ct),this.mesh.instanceColor.setUsage(ct),this.mesh.frustumCulled=!1,this.mesh.visible=!1}emit(t,e,s,i,o,n,a,l,c){const h=this.motes[this.index++%this.motes.length];h.kind=t,h.time=0,h.life=e,h.r=s,h.x=i,h.y=o,h.z=n,h.dx=a,h.dy=l,h.dz=c}stroke(t,e,s,i,o,n,a){const l=this.temp,c=this.direction.set(i,o,n);l.position.set(t+i*.5,e+o*.5,s+n*.5),l.scale.set(a,c.length()*.57+a,a),l.quaternion.setFromUnitVectors(_u,c.normalize()),l.updateMatrix(),this.mesh.setColorAt(this.mesh.count,this.col),this.mesh.setMatrixAt(this.mesh.count++,l.matrix)}update(t,e,s,i,o,n,a){const l=i.speed,c=Math.min(1.5,a);if(this.mesh.count=0,e.uRailArc.value.w=0,this.arcTime-=t*l,this.arcTime<=0&&this.arcTime>-.153&&l>.4&&c>0){const h=this.arcCar,u=this.contact.copy(s.shoes[h].position).applyMatrix4(s.cars[h].matrix),d=(.55+.45*Math.random())*(1-.68*e.uDay.value)*(1+this.arcTime/.153);e.uRailArc.value.set(u.x,u.y,u.z,2.7*d);let f=u.x,m=u.y,p=u.z-.075;for(let x=1;x<=7;x++){const y=Math.sin(x*Math.PI/7),v=u.x+(Math.random()-.5)*.19*y,b=u.y-.017-.21*(.61+Math.random()*.7)*y,w=u.z-.075+x*.069;this.col.setRGB(.43,.34,1.08).multiplyScalar(.73+d),this.stroke(f,m,p,v-f,b-m,w-p,.04),this.col.setRGB(.88,1,1.65),this.stroke(f,m+.013,p,v-f,b-m,w-p,.022),f=v,m=b,p=w}Math.random()<t*48*c&&this.emit("arc",.26,.022,u.x,u.y,u.z,Math.random()*3-1.5,Math.random()*2-.7,2.7+Math.random()*4)}else this.arcTime<=0&&(this.arcTime=16+Math.random()*26,this.arcCar=Math.floor(Math.random()**1.9*4));for(this.brakes+=t*c*Math.max(0,-i.acceleration)*S(.09,.61,l)*22;this.brakes>=1;){this.brakes--;const h=Math.random()>.5?1:-1,u=[1.869,3.769,12.644,14.544][Math.floor(Math.random()*4)],d=gt*Math.floor(Math.random()**1.5*4)+u;this.emit("brake",.18+Math.random()*.2,.014+Math.random()*.016,h*.923,.081,d,h*(.58+Math.random()*1.5),.3+Math.random()*1.26,1+l*3)}for(this.powder+=t*c*e.uPack.value*S(.69,1,l)*97;this.powder>=1;){this.powder--;const h=Math.random()<.5?-1:1;this.emit("powder",.64+Math.random()*.78,.021+Math.random()*.038,h*1.25,3.805,1.13+Math.random()*62,h*(.5+Math.random()*1.17)+e.uWind.value.x*.11,.46+Math.random()*.83,2+Math.random()*3)}if(n&&l>.66&&c>0&&e.uIce.value<.15&&(this.goldTime-=t)<=0){this.goldTime=44+Math.random()*60;for(let h=0;h<Math.ceil(9*c);h++){const u=Math.random()<.7?1:-1;this.emit("gold",2.51,.037+Math.random()*.033,u*1.39,1.32+Math.random()*2,Cu-.19-Math.random()*4,u*(.42+Math.random()*1.28),Math.random()*.67,-.86+Math.random()*1.74)}}for(const h of this.motes){if(h.time>=h.life)continue;h.time+=t;const u=h.time/h.life,d=h.kind==="powder",f=h.kind==="gold";if(h.x+=t*(h.dx+(d||f?.53*Math.sin(7*h.time+h.z):0)),h.y+=(h.dy-=t*(f?2.86:d?3.2:8.9))*t,h.z+=t*(h.dz+Q*l*(d?.49:f?.18:.12)),h.y<.027){f&&o.ring(h.x,h.z,.197,.71),h.time=h.life;continue}d?this.col.setRGB(.89,.96,1).multiplyScalar(.51+.49*e.uDay.value):f?this.col.setRGB(1.4,1,.31).multiplyScalar(.89+.22*Math.cos(15*h.time)):h.kind==="arc"?this.col.setRGB(.49,.63,1.4):this.col.setRGB(.94,.263,.076).multiplyScalar(.81-.43*u);const m=f?.016:d?.006:.031,p=h.kind==="arc"?void 0:o.trackPoint(h.x,h.z);this.stroke(p?.x??h.x,h.y,p?.z??h.z,h.dx*m,h.dy*m,h.dz*m,h.r*(1-S(.48,1,u)))}this.mesh.visible=!!this.mesh.count,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.material.dispose()}}const Fn={flyingFish:"飞鱼滑翔",jellies:"月光水母",mantaRay:"桥下蝠鲼",otter:"抱贝壳的海獭",seaLions:"礁石上的海豹",oceanTurtle:"巡游海龟",whaleShark:"斑点鲸鲨",sardines:"沙丁鱼风暴",whaleSpout:"座头鲸喷水",plankton:"夜光藻"};function Lu(r){const t=et(77221),e=new B;e.oval(N,[.052,.061,.231],6798036,8,N,_.Pearl),e.oval([0,-.026,-.016],[.047,.046,.204],15006719,7),e.extrude([[-.177,0],[-.332,.112],[-.291,.002],[-.37,-.135]],.02,N,3702711,0,ut);for(const o of[-1,1])e.oval([o*.034,.012,-.14],[.015,.02,.022],1254717,6),e.oval([o*.122,.008,.047],[.184,.009,.091],10673396,7,[0,-o*.69,o*.23],_.Pearl);const s=r.add(e),i=Array.from({length:13},(o,n)=>{const a=n?s.clone():s;return r.motion.add(a),a.scale.setScalar(1.21+t()*.58),{body:a,lag:t()*1.78,x:t()*2.2-1.1,h:t()*1.04+1.31,last:-1}});r.animate(({age:o,length:n,q:a,x:l,z:c,travel:h,ocean:u,effects:d})=>{const f=o-n*.39;i.forEach((m,p)=>{m.body.visible=p<6+a.detail*3;const x=(f-m.lag)/2.16;if(x<-.34||x>1.38){m.body.visible=!1,m.last=-1;return}const y=m.h*4*x*(1-x),v=m.body.position.set(m.x+3.91*x,y,2.51*Math.sin(3.17*p)-13.84*x);m.body.rotation.set(Math.atan2(4*m.h*(1-2*x),13.84),-.28,.22*Math.sin(x*16.7+p),"YXZ"),y*m.last<0&&m.body.visible&&(a.particles>0&&p%2===0&&d.splash(l+v.x,c+v.z,h,.091,1,x>.5?-1:1),u.ring(l+v.x,c+v.z,.46,.91)),m.last=y})})}function Iu(r){const t=new B;t.lathe(N,[[.345,.011],[.36,.078],[.33,.196],[.261,.284],[.173,.338],[.052,.371],[0,.37]],9956863,N,_.Signal,16);const e=r.add(t),s=new tt({transparent:!0,depthWrite:!1,side:Wt,uniforms:{clock:r.palette.u.uTime},vertexShader:`varying vec3 N,V;void main(){
      vec4 w=modelViewMatrix*vec4(position,1.);
      N=normalMatrix*normal;V=-w.xyz;gl_Position=projectionMatrix*w;}`,fragmentShader:`uniform float clock;varying vec3 N,V;void main(){
      vec3 n=normalize(N);float edge=pow(1.-abs(dot(n,normalize(V))),1.62);
      float rib=pow(abs(cos(6.*atan(n.z,n.x))),14.);
      gl_FragColor=vec4(vec3(.08,.83,1.)+edge*vec3(.52,.25,.23),.38+.44*edge+.11*rib+.033*sin(3.*clock));}`});e.material=s,e.renderOrder=0,r.release(()=>s.dispose());const i=new B;i.ring([0,.047,0],.337,.019,8519679,$t,_.Signal);for(let a=0;a<8;a++){const l=a*H/8,c=Math.cos(l),h=Math.sin(l);a%2===0&&i.ring([.105*c,.153,.105*h],.081,.022,7667706,$t,_.Signal,9);const u=Array.from({length:6},(d,f)=>[.21*c+.053*Math.cos(f*2+a),.069-f*(.115+.027*Math.sin(a*8.2)),.21*h+.053*Math.sin(f*1.7+a)]);i.tube(u,a%2?.014:.023,a%2?5686779:9173247,9,5,_.Signal)}const o=r.add(i),n=Array.from({length:11},(a,l)=>{const c=l?e.clone():e,h=l?o.clone():o,u=new U;return u.add(c,h),r.motion.add(u),u.scale.setScalar(.66+.52*Math.cos(l*2.47)**2),{rig:u,bell:c,arms:h}});r.animate(({t:a,q:l,ocean:c,x:h,z:u,weight:d})=>n.forEach(({rig:f,bell:m,arms:p},x)=>{f.visible=x<5+l.detail*3;const y=a*(1.97+.2*Math.sin(x))+2.657*x,v=.5+.5*Math.cos(y);f.position.set(1.65*Math.cos(x*3.67+a*.31),-.69-.29*Math.sin(y)+.061*Math.cos(x*4),.913*(x-5)+.37*Math.sin(a+x)),f.rotation.set(.17*Math.sin(y),.39*a+x,.12*Math.cos(y*.83)),m.scale.set(1.04-.24*v,.89+.34*v,1.04-.24*v),p.scale.set(m.scale.x,.91+.17*Math.sin(y-.53),m.scale.z),p.rotation.z=.19*Math.sin(y-.74),x%4===0&&c.ring(h+f.position.x,u+f.position.z,.29,.29*d*v)}))}function Sa(r,t){const e=nt(t?"manta":"turtle",r.palette,{outline:!1,shadow:!1}),s=nt(t?"mantaWing":"flipper",r.palette,{outline:!1,shadow:!1}),i=s.clone();t||(s.position.set(.368,-.029,-.365),i.position.set(-.368,-.029,-.365)),i.scale.x=-1,e.add(s,i),r.motion.add(e),e.scale.setScalar(t?1.28:1.47),r.animate(({age:o,length:n,t:a,weight:l})=>{const c=a*(t?1.91:2.73),h=o/n;e.rotation.set(.115*Math.cos(c),t?-1.18:-.387,.13*Math.sin(c*.66),"YXZ"),e.position.set(t?24*(h-.58):.94*Math.sin(c*.22),(t?-1.31:-.8)+.23*Math.sin(c)-2*(1-l),-1.23*o);for(const[u,d]of[s,i].entries()){const f=u===0?1:-1;t?d.rotation.z=f*(.347*Math.cos(c)+.099*Math.sin(c*2)-.037):d.rotation.set(.12*Math.sin(c),f*(.293+.39*Math.sin(c)),f*.51*Math.cos(c))}})}function Eu(r){const e=new B;e.oval(N,[.347,.306,.779],7096631,13),e.oval([0,.196,0],[.276,.153,.586],9925721,11),e.tube([[0,-.09,.55],[.04,-.15,.92],[.132,-.23,1.317]],.108,5716268,12,7);for(const a of[-1,1])e.oval([a*.192,.017,.669],[.136,.096,.257],4666673,10,[.23,a*.25,0]),e.oval([a*.206,.274,-.123],[.129,.142,.25],7096631,10,[.07,a*.24,-a*.46]);r.add(e,!0);const s=new B;s.oval([0,0,0],[.297,.285,.264],11834997,12);for(const a of[-1,1]){s.oval([.225*a,.083,-.128],[.087,.097,.074],7096631,8),s.oval([a*.095,.095,-.216],[.035,.047,.038],2368569,9),s.oval([a*.072,.018,-.241],[.103,.087,.072],14929837,8);for(let l=0;l<3;l++)s.rod([a*.084,-.027,-.289],[a*.298,-.081+.062*l,-.36],.006,pl,4)}s.oval([0,.065,-.3],[.069,.05,.046],2235680,8);const i=r.add(s,!0);i.position.set(0,.126,-.627);const o=new B;for(let a=-3;a<=3;a++)o.oval([a*.032,.34,-.199],[.047,.129,.051],a%2?15251345:16767151,8,[0,0,-a*.224],_.Pearl);const n=r.add(o);r.animate(({t:a,variant:l})=>{r.motion.position.y=.056*Math.sin(a*2),r.motion.rotation.set(.082*Math.cos(a*2),-1.35+.18*Math.cos(.78*a),.17*Math.sin(1.65*a)),i.rotation.set(.49+.106*Math.cos(1.7*a),.326*Math.sin(a),.17*Math.cos(2*a)),n.rotation.x=.156*Math.sin(a*3.6+l)})}const pl=16772556;function Du(r){const t=new B;Dn(t,et(779),3.26),r.add(t,!0);const e=Array.from({length:4},(s,i)=>{const o=[7832726,6715275,11712444,8819100][i],n=new B;n.oval([0,0,.12],[.384,.374,.934],o,11),n.oval([0,-.178,.024],[.316,.238,.751],12172218,10);for(const h of[-1,1])n.oval([h*.346,-.16,-.12],[.151,.063,.443],o,8,[.24,h*.57,.21]),n.oval([h*.133,.063,1.053],[.147,.076,.38],o,8,[-.25,h*.31,0]);const a=r.add(n,!0);a.position.set(i%2?-.64:.65,.968-i%2*.23,i<2?-1:1.056),a.rotation.set(.16,i%2?1.11:-1.33,.06),a.scale.setScalar(i===2?.698:.93);const l=new B;l.oval([0,.157,-.123],[.269,.269,.334],o,12),l.oval([0,.139,-.377],[.189,.139,.153],13815230,9),l.oval([0,.177,-.515],[.064,.037,.047],2630960,8);for(const h of[-1,1]){l.oval([h*.143,.233,-.378],[.027,.034,.026],1186084,7);for(let u=-1;u<=1;u++)l.rod([h*.096,.104,-.474],[h*.288,.088+u*.044,-.521],.006,pl,4)}const c=r.add(l,!1,a);return c.position.z=-.569,c});r.animate(({t:s,z:i})=>e.forEach((o,n)=>{o.rotation.y=.376*Math.cos(s*.821+n)+.346*Math.tanh((i-n)/3),o.rotation.x=.17+.28*Math.sin(s*1.52+n)}))}function Nu(r){const t=new B,e=3562871,s=[[0,-3.81],[.724,-3.71],[1.088,-3.29],[1.16,-2.49],[1.138,-1.17],[.982,.17],[.763,1.226],[.508,2.366],[.22,3.68],[0,3.85]];t.lathe(N,s,e,$t,_.Whale,22),t.oval([0,-.425,-1.067],[.925,.728,2.661],11982809,16),t.oval([0,-.153,-3.728],[.681,.137,.046],2504260,11),t.extrude([[-.94,.839],[-.47,1.547],[.09,2.03],[-.14,1.097],[.27,.92]],.168,N,e,.034,ut);for(const a of[-1,1]){t.oval([a*.881,.03,-3.478],[.069,.084,.079],1515565,8),t.oval([a*1.312,-.127,-.68],[1.272,.121,.453],e,12,[0,-a*.707,-a*.128]);for(let l=0;l<5;l++)t.oval([a*1.147,-.04,-2.34+l*.217],[.029,.32,.048],2506074,6,[.21,0,0])}for(let a=1;a<8;a++){const[l,c]=s[a],[h,u]=s[a+1],d=Math.round(4.6*(u-c));for(let f=0;f<d;f++)for(let m=-6;m<=6;m++){const p=(f+.35)/d,x=l+(h-l)*p,y=c+(u-c)*p,v=m*.23+.055*Math.sin(13*m+17*y),b=.036+.027*Math.sin(4*m+12*y)**2;t.oval([x*Math.sin(v),x*Math.cos(v),y],[b,b,b],14216935,5,N,_.Pearl)}}const i=r.add(t);i.scale.y=.688;const o=new B;o.extrude([[.24,0],[-.193,.344],[-.61,1.207],[-1.509,1.911],[-.886,.434],[-.96,-.546],[-1.234,-1.348],[-.382,-.744]],.156,N,e,.048,ut);const n=r.add(o,!1,i);n.position.z=3.514,r.animate(({t:a,age:l})=>{i.position.set(.618*Math.sin(a*.87),-1.046+.155*Math.sin(a*.794),-1.81*l),i.rotation.set(.041*Math.sin(a),.103*Math.sin(a*1.78),.093*Math.cos(a*.93)),n.rotation.y=.491*Math.sin(1.78*a-.63)})}function Fu(r){const t=new B;t.oval(N,[.049,.069,.221],11656938,6,N,_.Pearl),t.oval([0,.03,-.031],[.048,.041,.186],3434630,6),t.extrude([[-.127,0],[-.293,.081],[-.249,0],[-.293,-.068]],.014,N,7580609,0,ut);const e=396,s=new ot(t.bake(),r.palette.materials.paint,e);s.instanceMatrix.setUsage(ct),s.frustumCulled=!1,r.motion.add(s);const i=new pe,o=et(96722),n=Array.from({length:e},()=>[o(),o(),o(),o()]);r.animate(({t:a,age:l,q:c,z:h})=>{s.count=Math.min(e,Math.round(164+c.detail*69+c.flora*22));const u=1-S(1.7,9,Math.abs(h));for(let d=0;d<s.count;d++){const[f,m,p,x]=n[d],y=H*f+a*(.994+.261*p)+p*4,v=.684+2.69*Math.sqrt(m)+u*.71*p+.31*Math.sin(3*y+l),b=-.469-p*1.142-.27*Math.sin(2.23*y+d*.042);i.position.set(Math.cos(y)*v,b,Math.sin(y)*v*1.35-.63*l),i.rotation.set(.132*Math.cos(2*y),Math.PI-y+.073*Math.sin(a*14+p*23),.58*Math.cos(a*3.1+d),"YXZ"),i.scale.setScalar(.71+.51*x),i.updateMatrix(),s.setMatrixAt(d,i.matrix)}s.instanceMatrix.needsUpdate=!0})}function Ou(r){const t=new B;t.oval(N,[1.583,1.487,5.84],3887201,18,N,_.Whale),t.extrude([[-1.56,.987],[-2.01,1.722],[-2.624,1.91],[-2.479,1.3],[-3.16,.97]],.211,N,3162964,.062,ut);for(const a of[-1,1])t.ring([a*.145,1.512,-2.07],.117,.047,2636364,$t);const e=r.add(t),s=et(1865),i=new ot(new me(1),new Yt({color:14939903,transparent:!0,opacity:.73,depthWrite:!1}),156);i.frustumCulled=!1,r.motion.add(i),r.release(()=>i.material.dispose());const o=new pe,n=Array.from({length:156},()=>[s(),s(),s(),s()]);r.animate(({age:a,length:l,ocean:c,x:h,z:u,q:d,u:f,weight:m,dt:p,effects:x,travel:y})=>{const v=a/l,b=S(.159,.35,v)*(1-S(.58,.839,v)),w=a-l*.356;e.position.set(0,-2.02+b*1.601,-a*1.13),e.rotation.x=.111*Math.cos(v*H),w>=0&&w<p&&d.particles>0&&x.splash(h,u+e.position.z-2.07,y,.764),i.count=Math.min(156,Math.round(62+d.particles*73));for(let M=0;M<i.count;M++){const[k,z,A,T]=n[M],P=X((w-k*1.73)/2.27),C=P*P*4.68,E=4*P*(1-P)*(5.7+4.3*A),I=(.046+.194*T)*Math.sin(Math.PI*P)**.45;o.position.set((z-.5)*C+f.uWind.value.x*P*.53,1.09+E,e.position.z-2.07+(T-.471)*C),o.scale.set(I,I*(1.94+3.27*(1-P)),I),o.rotation.z=(.5-z)*P,o.updateMatrix(),i.setMatrixAt(M,o.matrix)}i.instanceMatrix.needsUpdate=!0,i.material.color.setRGB(.77,.923,1).multiplyScalar(.41+.59*f.uDay.value),b>.08&&c.ring(h,u+e.position.z,2.167+1.537*b,m*b)})}function Bu(r,t){const e=new In(r,Fn[t]);return{flyingFish:Lu,jellies:Iu,mantaRay:i=>Sa(i,!0),otter:Eu,seaLions:Du,oceanTurtle:i=>Sa(i,!1),whaleShark:Nu,sardines:Fu,whaleSpout:Ou,plankton:i=>i.animate(({u:o,weight:n})=>{o.uPlankton.value=n})}[t](e),["whaleShark","oceanTurtle","mantaRay","sardines","jellies"].includes(t)&&e.animate(({x:i,z:o,age:n,u:a,weight:l})=>{const c=e.motion.children[0]?.position,h=t==="sardines"?-.63*n:t==="jellies"?0:c.z;a.uShoal.value.set(i+(t==="jellies"?0:c.x),o+h,l,t==="whaleShark"?7.41:5.65)}),e}const vi={beaconBuoy:"红白航标",gullBuoy:"浮标上的海鸥",lifebuoy:"旧救生圈",origami:"纸船队",bouquet:"漂流花束"},zi={pineIsland:"一松一社",swing:"海上秋千",phoneBox:"海上电话亭",rustCar:"沉入水中的汽车",semaphore:"废弃信号灯",postbox:"海上邮筒",castaway:"搁浅帆船",wirePole:"孤独的电线杆",soda:"水上贩卖机",tideGate:"潮汐小鸟居"},xi=8409141,ts=3684675,io=15116358,To=15090220,ps=16774106;function za(r,t){const e=new B;nl(e),t&&e.rod([0,1.362,0],[0,1.446,0],.23,ts),r.add(e,!0);const s=r.add(new B().oval([0,1.276,0],[.156,.136,.156],16733998,12,N,_.Signal)),i=t?En(r.palette):null;i&&(i.root.scale.setScalar(.73),r.root.add(i.root)),r.animate(({z:o,t:n,ocean:a,x:l,weight:c,u:h,age:u})=>{const d=(1-S(.19,.48,n%2.26))*h.uLit.value;s.scale.x=s.scale.z=.034+1.44*d,d>.08&&a.light(l,o,1.41,d*c);const f=S(-1.4,2.6,o)*(1-S(4,19,o));if(r.motion.rotation.x+=.246*f,r.motion.rotation.z-=.262*f,i){const m=S(-10,-4,o),p=Math.max(0,o+8);i.flap(u,m),i.root.position.set(-.39*p,1.605+.163*p+.167*m*Math.sin(4*n),-.44*p),i.root.rotation.set(.32*m,1.59-m*.8,.24*m)}})}function Uu(r){const t=new B;t.ring(N,.489,.137,14448466,$t);for(let e=0;e<4;e++){const s=e*H/4;t.box([.483*Math.sin(s),0,.483*Math.cos(s)],[.19,.252,.294],15981249,.058,[0,s,0])}t.tube(Array.from({length:16},(e,s)=>{const i=s*H/16,o=.681+.067*Math.sin(4*i);return[Math.sin(i)*o,.076*Math.cos(4*i),Math.cos(i)*o]}),.021,11373925,48,6,_.Timber,!0);for(let e=0;e<22;e++){const s=e*1.92,i=.462+.079*Math.sin(e*5),o=i*Math.sin(s),n=i*Math.cos(s);t.rod([o,.074,n],[o,.152,n],.038,12564122,6,_.SeaStone,.021),t.ring([o,.15,n],.018,.008,ps,$t,_.Paint,7)}r.add(t,!0),r.animate(({age:e})=>{r.motion.rotation.y=e*.39})}function Wu(r){const t=et(6328);for(let e=0;e<5;e++){const s=[16776952,16536658,4099044,16773858,14043185][e],i=new B;for(const a of[-1,1])i.extrude([[-.56,.235],[-.28,-.057],[.28,-.057],[.56,.235],[0,.117]],.019,[a*.093,0,0],s,.004,[0,Math.PI/2,-a*.39]),i.extrude([[-.24,.094],[.24,.094],[.017,.448]],.012,[a*.068,0,0],e%2?16772578:s,.002,[0,Math.PI/2,a*.18]);const o=r.add(i,!0),n=t()*1.35+e*.78;o.scale.setScalar(.78+t()*.45),r.animate(({t:a,variant:l,x:c,z:h,ocean:u,weight:d})=>{o.visible=e<3+Math.floor(l*3),o.position.set(Math.sin(e*4.257)*.87,.065*Math.sin(2.7*a+n),(e-2)*1.113),o.rotation.set(.154*Math.sin(2.4*a+e),n*.48+.32*Math.cos(a+n),.12*Math.sin(3*a+n)),(e===1||e===2)&&u.ring(c+o.position.x,h+o.position.z,.38,d*.41)})}}function Vu(r){const t=new B;for(let s=0;s<7;s++){const i=.27*Math.sin(s*2.4),o=.33*Math.cos(s*2.4);t.rod([0,-.737,0],[o,.23,i],.016,3965509,6),ol(t,o,.24+.15*Math.cos(s*4.3),i,s%2?.145:.193,s%2===1)}t.ring([0,-.394,0],.108,.044,13448244,$t);for(const s of[-1,1])t.tube([[0,-.396,0],[s*.14,-.473,.1],[s*.28,-.648,.16]],.039,16077904,6,4);const e=r.add(t);e.rotation.set(1.37,.2,1.1),e.position.y=.098,r.animate(({t:s})=>{r.motion.rotation.y=.35*Math.sin(s*.61)+s*.18})}function qu(r){const t=new B,e=et(1817);Dn(t,e,3.83),t.tube([[0,.33,.51],[-.2,1.53,.7],[.04,2.05,.53],[.2,2.56,1.46],[.04,3.18,1.93]],.153,xi,17,9,_.Timber);for(let s=0;s<5;s++){const i=[-.37,1.76,.54,2.79,1.96][s],o=2.16+s*.38;t.tube([[0,1.44+.28*s,.69+.19*s],[-.07,o-.34,i*.71],[0,o,i]],.088,6044720,9,7,_.Timber);for(let n=0;n<5;n++)t.oval([.34*Math.sin(n*3.7),o+.23*Math.cos(n*4),i+.56*Math.sin(n*4)],[.79,.297,.72],[2189146,3243612,5408339,7117650,4094289][n],8,[0,e()*3,.09],_.Foliage)}t.box([.56,.872,-1.13],[1.18,.29,1.46],8488855,.06),t.box([.56,1.536,-1.13],[.945,1.15,1.23],12596520,.027),t.box([1.045,1.438,-1.13],[.05,.8,.91],5717560);for(let s=-2;s<=2;s++)t.box([1.079,1.47,-1.13+s*.155],[.045,.75,.05],io);t.extrude([[-.96,0],[-.87,.16],[0,.65],[.9,.16],[.96,0],[0,.34]],1.49,[.52,2.02,-1.13],3426902,.035,ut),t.rod([1.26,2.11,-1.13],[1.26,1.42,-1.13],.042,ps),t.oval([1.26,1.96,-1.13],[.104,.097,.1],io),r.add(t,!0)}function ju(r){const t=new B;for(const i of[-1,1]){t.rod([0,-2,i*1.84],[0,3.73,i*1.84],.123,xi,9,_.Timber),t.rod([0,2.66,i*1.84],[0,3.57,i*1.09],.083,7815990,8,_.Timber);for(let o=0;o<4;o++)t.ring([0,.23+o*.061,i*1.84],.143,.028,11836275,$t)}t.rod([0,3.58,-2.06],[0,3.58,2.06],.135,9459512,10,_.Timber),r.add(t,!0);const e=new B;for(const i of[-1,1]){for(const o of[-1,1])e.rod([0,0,i*.65],[o*.238,-2.916,i*.65],.021,13413234,6,_.Timber);e.ring([0,0,i*.65],.157,.038,ts,ut)}e.box([0,-2.884,0],[.55,.116,1.529],12350019,.023,N,_.Timber);const s=r.add(e,!0);s.position.y=3.58,r.animate(({t:i,u:o})=>{s.rotation.z=.22*Math.sin(i*1.72)+.032*o.uWind.value.x+.061*Math.cos(i*.57)})}function Hu(r){for(const t of[13185581,3377514]){const e=new B;e.box([0,2.662,0],[1.53,.17,1.48],t,.069),e.box([0,2.462,0],[1.334,.26,1.294],15984831,.021,N,_.Lamp),e.box([0,.08,0],[1.31,.55,1.31],t,.028),e.box([-.53,1.43,0],[.113,2.05,1.27],3169377);for(const i of[-1,1]){for(const o of[-1,1])e.box([.62*i,1.36,.62*o],[.117,2.54,.117],t,.017);for(let o=0;o<5;o++)e.box([0,.35+o*.497,.62*i],[1.24,.065,.075],t),e.box([.62*i,.35+o*.497,0],[.066,.061,1.23],t);e.box([0,1.4,.62*i],[.055,2.1,.059],t),e.box([.622,1.4,.31*i],[.063,2.1,.06],t)}K0(e,[-.28,1.27,0]),e.tube([[.681,.9,-.49],[.77,.93,-.49],[.77,1.32,-.49],[.681,1.35,-.49]],.023,io,9,6,_.Metal),e.tube([[.677,2.45,-.192],[.691,2.53,-.105],[.691,2.53,.103],[.677,2.45,.19]],.041,t,10,7);const s=r.add(e,!0);r.animate(({variant:i})=>{s.visible=i<.5==(t===13185581)})}r.animate(({t})=>{r.motion.rotation.y=.34+.016*Math.sin(t)})}function $u(r){const t=new B;t.box([0,-.52,0],[1.82,1.01,4.21],11163706,.183,N,_.Enamel),t.extrude([[-1.64,-.22],[-.824,.68],[.78,.67],[1.53,-.21]],1.578,[0,0,0],3490903,.083,ut),t.box([0,.68,0],[1.725,.171,2.11],12218697,.081);for(const s of[-1,1]){for(const i of[-1,1])t.rod([s*.83,-.1,i*1.593],[s*.804,.687,i*.84],.063,9913130,7),t.ring([s*.88,-.887,1.249*i],.26,.124,2107194,ut);t.box([s*.844,.274,0],[.091,.758,.124],8732464),t.oval([s*.987,.034,-1.266],[.194,.12,.079],8014137,8),t.rod([s*.737,.81,-.966],[s*.737,.81,.966],.04,6701366)}for(let s=0;s<25;s++)t.oval([Math.sin(7*s)*.682,.763,.763*Math.cos(11*s)],[.047+.054*Math.cos(s)**2,.008,.098],s%2?8602671:10309163,6);r.add(t,!0).rotation.set(.146,-.58,-.063)}function Gu(r){const t=new B;t.rod([0,-2,0],[0,3.8,0],.127,10050362);for(let s=0;s<6;s++)t.rod([0,s*.34,0],[0,s*.34+.174,0],.136,s%2?14265405:ts);t.plate([0,3.5,0],[.93,2.25,.32],.44,3883591,ut);const e=[];for(let s=0;s<3;s++){const i=2.844+s*.65;if(t.ring([.21,i,0],.21,.05,1252907,ut),t.oval([.214,i,0],[.081,.195,.195],2896188,10),t.box([.265,i+.26,0],[.398,.058,.568],4539460,.028),s!==1){const o=r.add(new B().oval(N,[.115,.195,.195],s===0?16329766:4325271,12,N,_.Signal));o.position.set(.257,i,0),e.push(o)}}r.add(t,!0),r.motion.rotation.z=-.119,r.animate(({z:s,weight:i,ocean:o,x:n})=>{const a=S(-3,-1.55,s);e[0].scale.setScalar(1.001-a),e[1].scale.setScalar(.001+a),o.light(n,s,3.68,.27*i)})}function Xu(r){const t=new B;t.lathe(N,[[0,-1],[.28,-.73],[.29,.43],[.401,.46],[.44,.55],[.422,1.63],[.46,1.69],[.525,1.71],[.52,1.83],[.25,1.95],[0,1.985]],15149082,N,_.Enamel,22),t.plate([.417,1.42,0],[.56,.119,.043],.028,3284512,ut),t.box([.477,1.51,0],[.19,.067,.554],13770266,.023),t.box([.431,.714,0],[.042,.317,.325],ps);for(const e of[1.14,1.232])t.box([.436,e,0],[.031,.051,.315],ps);t.box([.437,1.06,0],[.034,.164,.052],ps);for(const e of[.47,1.65])t.ring([0,e,0],.417,.027,11609882,$t);r.add(t,!0)}function Zu(r){const t=new B;Dn(t,et(619),2.74),r.add(t);const e=new B;e.extrude([[-2.72,.17],[-1.4,-.56],[1.47,-.49],[2.21,.046],[2.46,.34],[.28,.16]],1.61,N,3434893,.085,ut),e.box([0,.23,0],[1.68,.14,4.43],12943698,.057),e.rod([0,.09,0],[0,5.23,0],.078,xi,8,_.Timber,.043),e.rod([0,.91,0],[0,.93,1.96],.045,xi,9,_.Timber),e.tube([[0,5,0],[.08,3.53,1.03],[0,.33,2.19]],.017,ts,12,5);const s=r.add(e,!0);s.position.y=.765,s.rotation.set(.161,.361,-.41);const i=new B;i.extrude([[0,4.97],[0,.891],[.51,1.12],[.25,1.83],[.66,1.23],[.86,1.33],[.531,2.056],[1.17,1.418],[1.73,1.34]],.037,N,16772553,.008,[0,-Math.PI/2,0]),i.extrude([[-.15,4.244],[-1.16,1.089],[-.64,1.51],[-.345,1.2],[-.118,1.63]],.031,N,15708789,.009,[0,-Math.PI/2,0]);const o=r.add(i,!1,s);r.animate(({t:n,u:a})=>{o.rotation.y=.14*Math.sin(2*n)+.051*Math.sin(4.3*n)+.065*a.uWind.value.x,o.rotation.z=.037*Math.cos(2.45*n)})}function Yu(r){const t=new B;t.rod([0,-2.54,0],[0,6.39,0],.187,8867891,9,_.Timber,.11);for(let e=0;e<13;e++)t.rod([0,e*.327+.78,0],[0,e*.327+.83,(e%2?1:-1)*.361],.023,6702647,6,_.Metal);for(const e of[5.33,6.01]){t.box([0,e,0],[.152,.147,2.515],xi,.014);for(const s of[-1,1]){for(const i of[.66,1.06])t.lathe([0,e,s*i],[[.043,0],[.047,.11],[.116,.152],[.067,.215],[.075,.27],[0,.27]],13228751,N,_.Pearl,8);t.rod([0,e-.56,0],[0,e,s*.84],.043,4601908,6)}}t.tube([[0,6.241,-1.076],[.34,5.84,-2.316],[.48,5.388,-3.921],[.71,5.238,-5.017],[.77,5.44,-6.22],[.512,3.21,-6.43]],.03,ts,20,6),t.tube([[0,5.53,1.07],[.03,5.22,2.34],[.13,4.665,3.38],[.124,3.195,3.93]],.03,ts,14,6),r.add(t,!0),r.motion.rotation.x=.191;for(let e=0;e<4;e++){const s=En(r.palette);s.root.scale.setScalar(.387),s.root.position.set(.412+.087*e,5.779-.227*e+.04*e*e,-2.79-e*.831),s.root.rotation.y=1.55+e*.349,s.flap(0,0),r.motion.add(s.root),r.animate(({t:i})=>{s.root.rotation.x=.15*Math.sin(i*2+e)})}}function Ku(r){const t=new B;t.box([-.14,-.07,0],[1.83,.32,2.37],6383734,.043),t.box([0,1.194,0],[1.049,2.207,1.476],12986919,.075,N,_.Enamel),t.box([.52,1.67,0],[.051,1.014,1.34],16772044,.019,N,_.Lamp);for(let e=0;e<3;e++){const s=1.292+e*.332;for(let i=0;i<7;i++){const o=(i-3)*.172;t.rod([.599,s,o],[.599,s+.187,o],.067,[15354148,4680083,16756273,9222730][(i+e)%4],8,_.Enamel),t.rod([.599,s+.082,o],[.599,s+.124,o],.069,ps,8),t.oval([.639,s-.029,o],[.031,.022,.041],6212603,7,N,_.Signal)}t.box([.578,s-.06,0],[.148,.051,1.264],10724776)}t.box([.556,.484,0],[.074,.315,1.085],2173748,.024),t.box([.563,.895,-.38],[.087,.33,.43],ts,.021),t.box([.609,.958,-.38],[.027,.083,.271],6158251,0,N,_.Signal),r.add(t,!0),r.animate(({x:e,z:s,u:i,ocean:o,weight:n})=>{o.light(e,s,1.92,i.uLit.value*n)})}function Ju(r){const t=new B;for(const e of[-1,1])t.rod([0,-1.54,1.4*e],[0,3.291,e*1.24],.16,To,12,_.Enamel,.118),t.rod([0,-.4,1.377*e],[0,.494,e*1.344],.187,ts),t.rod([.8,-.8,e*1.953],[.8,1.05,e*1.953],.113,7965076,7,_.SeaStone),t.lathe([.8,1,e*1.953],[[.31,0],[.21,.16],[.15,.184],[.15,.45],[.32,.46],[.12,.61],[.06,.72],[0,.75]],6582910,N,_.SeaStone,6),t.oval([.924,1.314,e*1.953],[.08,.119,.11],16764266,8,N,_.Lamp);t.box([0,2.495,0],[.19,.152,3.718],To),t.box([0,3.148,0],[.356,.223,3.742],To),t.box([0,2.826,0],[.213,.783,.395],io,.021),t.extrude([[-2.23,.13],[-1.214,0],[1.214,0],[2.23,.13],[2.33,.38],[1.08,.244],[-1.08,.244],[-2.33,.38]],.53,[0,3.19,0],2567744,.026,ut),t.tube([[.15,2.293,-1.31],[.15,2.037,-.64],[.15,1.948,0],[.15,2.037,.64],[.15,2.293,1.31]],.061,14069603,22,7);for(let e=-2;e<=2;e++)t.extrude([[0,0],[.135,0],[.064,-.156],[.163,-.157],[.054,-.341],[-.049,-.324],[.017,-.208],[-.077,-.202]],.026,[.14,1.969+.047*e*e,e*.463],ps,0,ut);r.add(t,!0)}function Qu(r,t){const e=new In(r,{...vi,...zi}[t]),s=t in vi;return e.animate(({t:o,variant:n,ocean:a,x:l,z:c,weight:h})=>{const u=o*1.83+n*6;e.motion.position.y=s?.087*Math.sin(u):0,s?e.motion.rotation.set(.104*Math.cos(u),n*2.62,.093*Math.sin(u*.74)):e.motion.rotation.y=n*.68-.34,a.ring(l,c,s?.63:t==="pineIsland"||t==="castaway"?2.71:.87,h*.68)}),{beaconBuoy:o=>za(o,!1),gullBuoy:o=>za(o,!0),lifebuoy:Uu,origami:Wu,bouquet:Vu,pineIsland:qu,swing:ju,phoneBox:Hu,rustCar:$u,semaphore:Gu,postbox:Xu,castaway:Zu,wirePole:Yu,soda:Ku,tideGate:Ju}[t](e),e}const On={artistBottle:"画家的漂流瓶",whaleCloud:"天空之鲸",lunarRail:"月亮列车",openFrame:"海上的绘画",stowaway:"偷偷跟来的星星"},t1=1652357,ml=16763475;function e1(r){const t=new B;t.lathe(N,[[0,-.48],[.208,-.443],[.228,-.398],[.23,.163],[.217,.227],[.105,.311],[.104,.491],[.124,.512],[.117,.568],[.084,.576]],16772234,$t,_.Pearl,22);const e=r.add(t),s=new tt({transparent:!0,depthWrite:!1,uniforms:{fade:{value:0}},vertexShader:`varying vec3 vN,vEye;void main(){
      vec4 pos=modelViewMatrix*vec4(position,1.);
      vN=normalMatrix*normal;vEye=-pos.xyz;gl_Position=projectionMatrix*pos;}`,fragmentShader:`uniform float fade;varying vec3 vN,vEye;void main(){
      vec3 n=normalize(vN);
      float edge=1.-clamp(dot(n,normalize(vEye)),0.,1.);
      float band=smoothstep(.84,.97,dot(n,normalize(vec3(.24,.86,.43))));
      gl_FragColor=vec4(vec3(1.,.824,.362)+.42*band,fade*(.135+.56*edge+.34*band));}`});e.material=s,e.renderOrder=4,r.release(()=>s.dispose());const i=new B;i.rod([0,0,.462],[0,0,.68],.095,11497274,11,_.Timber,.116),i.rod([0,0,-.364],[0,0,.191],.149,t1,19,_.Signal);for(const n of[-.352,.173,.416,.461])i.ring([0,0,n],n>.21?.112:.147,.013,ml,N,_.Signal);i.tube(Array.from({length:32},(n,a)=>{const l=a*.43;return[.151*Math.cos(l),.151*Math.sin(l),-.257+.011*a+.052*Math.sin(a*.741)]}),.011,8829950,40,5,_.Signal);for(let n=0;n<11;n++){const a=2.39*n;i.oval([.151*Math.cos(a),.151*Math.sin(a),-.288+.04*n],[.02,.02,.022],16767831,7,N,_.Signal)}r.add(i),r.motion.scale.setScalar(1.68);const o=$s(1);r.motion.add(o.mesh),r.release(()=>o.dispose()),r.animate(({t:n,ocean:a,x:l,z:c,weight:h})=>{r.motion.position.y=.179+.081*Math.sin(2*n),r.motion.rotation.set(-.32+.173*Math.sin(2.79*n),.46+.21*Math.cos(n),.26*n),s.uniforms.fade.value=h,o.begin(n),o.add(0,0,-.041,h*(.58+.064*Math.sin(n*3))),o.end(),a.ring(l,c,.496,.73*h),a.light(l,c,.47,.65*h)})}function s1(r){const t=new B,e=et(10292),s=(n,a,l,c)=>{t.oval([n,a,l],[c*.934,c*.846,c*1.17],16777215,9,[e()*.46,e()*.46,e()*.46])};for(let n=0;n<21;n++){const a=-26+n*2.58,l=2.51+6.3*Math.exp(-((a+10)**2)/219);s(0,Math.sin(a*.13)*2.5,a,l);for(let c=0;c<5;c++){const h=c*1.257+e()*.58;s(Math.cos(h)*l*.63,Math.sin(a*.13)*2.5+Math.sin(h)*l*.63,a,l*(.26+.28*e()))}}for(const n of[-1,1])for(let a=0;a<11;a++)s(.69*a*n,1.55+a*.95,22.1+a*.71,3.66-.223*a),s(.83*a*n,-4.43-a*.95,-6.7+a*.69,3.07-.193*a);for(let n=0;n<7;n++)s(0,5.93+1.43*n,-15+.39*n,1.21+.062*n);for(let n=0;n<12;n++)s(e()*3,15+e()*2.56,-12+e()*8,1.34+e());const i=r.add(t),o=new tt({transparent:!0,uniforms:{amount:{value:0},day:r.palette.u.uDay,sun:r.palette.u.uLight},vertexShader:`varying vec3 N,P;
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
    }`});i.material=o,i.layers.set(0),r.release(()=>o.dispose()),r.animate(({t:n,age:a,length:l,weight:c,u:h})=>{const u=a/l;o.uniforms.amount.value=c,i.position.set(-169+h.uWind.value.x*a*.47,27+4.2*Math.sin(Math.PI*u),-44+99*u),i.rotation.set(-.112+.078*Math.sin(1.34*u),.087,.055*Math.sin(.51*n))})}function i1(r){const t=new B;for(let s=0;s<4;s++){const i=(s-1.5)*8.12;t.box([0,1.711,i],[1.742,2.4,7.91],11128315,.269,N,_.Signal),t.box([0,2.997,i],[1.663,.192,7.66],13891071,.057,N,_.Signal);for(const o of[-1,1]){t.box([o*.88,1.374,i],[.04,.14,7.683],5276106,0,N,_.Signal);for(let n=-3;n<=3;n++)t.plate([o*.892,2.146,i+n*1.038],[.813,.798,.085],.079,16772500,ut,_.Signal);t.rod([-.573,.409,i+o*2.759],[.543,.409,i+o*2.759],.346,7637684,10,_.Signal),t.box([0,1.632,i+o*3.98],[1.509,1.86,.17],6847394)}}t.oval([0,1.923,-16.158],[.638,.39,.29],16772756,9,N,_.Signal),r.add(t);const e=$s(5);r.motion.add(e.mesh),r.release(()=>e.dispose()),r.animate(({t:s,age:i,length:o,weight:n,u:a,ocean:l})=>{const c=X(-a.uSun.value.z*54,-29,29),h=c+(i/o-.5)*188;r.motion.position.set(-132,1.22+.29*Math.cos(s*1.16)-9*(1-n),h),r.motion.rotation.y=Math.PI,e.begin(s);for(let u=-2;u<=2;u++)e.add(0,2,u*6.112,5.14*n);e.end(),a.uLunarRail.value.set(c,n),l.light(-132,h,6,.73*n)})}function o1(r){const t=new B;for(const[e,s,i]of[[0,.59,6832680],[.16,.415,12684085],[.37,.173,15910495],[-.33,.16,9261863]])for(const o of[-1,1])t.box([e,6.17+o*(5.32-e),0],[.63,s,17.84-2*e],i,.059,N,_.Metal),t.box([e,6.17,o*(8.76-e)],[.64,10.65-2*e,s],i,.064,N,_.Metal);for(const e of[-1,1]){t.box([-.073,-.27,e*7.61],[.61,3.59,.641],5257524,.041);for(const s of[-1,1]){const i=6.17+s*5.27,o=e*8.62;t.ring([.731,i,o],.369,.11,ml,ut,_.Pearl);for(let n=0;n<6;n++)t.oval([.56,i-s*.092*n,o-e*(.52+n*.212)],[.11,.278,.11],14989400,8,[e*s*.76,0,0])}}r.add(t,!0),r.animate(({t:e})=>{r.motion.rotation.set(.03,-.172,.017*Math.cos(e*.71))})}function n1(r){const t=Ln(),e=$s(9);r.motion.add(t,e.mesh),r.release(()=>{t.material.dispose(),e.dispose()});const s=new R,i=(o,n)=>{const a=S(0,2.91,o)*(1-S(n-3.13,n,o));return s.set(3.53+.47*Math.sin(2.13*o),3.83+.61*Math.sin(o*1.86),-1.43+1.863*Math.cos(o*.87)).lerp(fi,1-a)};r.animate(({age:o,length:n,t:a,weight:l,ocean:c})=>{t.position.copy(i(o,n));const h=(.27+.052*Math.sin(4.017*a))*l;t.scale.set(.84*h,1.46*h,.92*h),t.rotation.set(.173*Math.sin(o),.33*Math.cos(a*1.14),.16*Math.sin(o*2)),e.begin(a),e.add(t.position.x,t.position.y,t.position.z,h*3.8);for(let u=1;u<=8;u++)i(o-u*.061,n),e.add(s.x,s.y-.037*u,s.z+.11*u,h*(1-u/10));e.end(),c.light(t.position.x,t.position.z,2.26,.566*l)})}function a1(r,t){const e=new In(r,On[t]);return{artistBottle:e1,whaleCloud:s1,lunarRail:i1,openFrame:o1,stowaway:n1}[t](e),e}function r1(r){const t=29.530588853,s=((r-Date.UTC(2e3,0,6,18,14))/864e5%t+t)%t;return Math.abs(s-t*.5)<1.08}const l1={...vi,...zi,...Fn,...On},Vi={float:[8,18],swim:[20,45],shore:[35,75],rare:[180,480],secret:[900,2400]},Aa=r=>Object.keys(r),h1=r=>r[Math.floor(Math.random()*r.length)],ws=r=>Vi[r][0]+Math.random()*(Vi[r][1]-Vi[r][0]),Ta=r=>r==="whaleCloud"||r==="stowaway"||r==="lunarRail"?"sky":r in zi||r==="openFrame"||r==="whaleSpout"||r==="seaLions"?"shore":"near",Pa=r=>r in vi||r in zi||r==="openFrame"||r==="artistBottle"||r==="seaLions",_a=r=>!r.anchored||Math.abs(r.mount.position.z)<56,c1={wirePole:8,castaway:6,pineIsland:6,openFrame:14,whaleSpout:16,jellies:3,whaleShark:6,mantaRay:4,seaLions:4};class u1{constructor(t){g(this,"root",new U);g(this,"pool",new Map);g(this,"runs",[]);g(this,"due",{float:ws("float"),swim:ws("swim"),shore:ws("shore"),rare:ws("rare"),secret:ws("secret")});g(this,"previous",{});g(this,"gap",0);this.palette=t,this.root.name="海岸小景"}get near(){return this.runs.some(t=>t.lane==="near"&&_a(t))}get shore(){return this.runs.some(t=>t.lane==="shore"&&_a(t))}get sky(){return this.runs.some(t=>t.lane==="sky")}get playing(){return this.runs.some(t=>t.debug)}acquire(t){let e=this.pool.get(t);if(!e){const s=t in On?a1(this.palette,t):t in Fn?Bu(this.palette,t):Qu(this.palette,t);Xt(s.root);const i=new U;i.add(s.root),e={sketch:s,mount:i,kind:t,lane:Ta(t),view:new Qe(s.root),anchored:Pa(t)},this.root.add(i),this.pool.set(t,e)}return e}start(t,e,s=!0){const i=this.acquire(t),o=Math.random(),n=i.lane==="shore",a=t==="whaleSpout"?-62:t==="mantaRay"?11.8:t==="flyingFish"?11.74:i.lane==="sky"?0:n?-14.6-o*9.4:13.18+o*2.14,l=i.lane==="sky"?15.6:t==="whaleSpout"?15.3:t==="plankton"?12:n?11.68:8.43,c=i.anchored?kt:n?49:31.5;this.runs.push({...i,origin:e+c,age:0,length:l,x:a,variant:o,debug:s,exit:0}),this.root.visible=i.sketch.root.visible=!0,this.gap=3.66}options(t,e,s){const i=e.phase==="night",o=[];return t==="secret"?(o.push("openFrame"),e.unlocked&&o.push("artistBottle"),s==="clear"&&(e.phase==="sunset"&&o.push("whaleCloud"),i&&r1(e.utc)&&o.push("lunarRail"),i&&e.starry&&e.unlocked&&o.push("stowaway"))):t==="rare"?(o.push("whaleSpout","sardines"),s==="clear"&&!i&&Math.random()<.28&&o.push("whaleShark")):t==="swim"?(o.push("mantaRay","oceanTurtle","flyingFish","otter"),i?o.push("jellies","plankton"):(s==="clear"||s==="cloudy")&&o.push("seaLions")):o.push(...Aa(t==="float"?vi:zi)),o.filter(n=>n!==this.previous[t]||o.length===1)}tick(t,e,s,i,o,n,a,l,c,h){const u=this.palette.u;u.uPlankton.value=u.uShoal.value.z=u.uLunarRail.value.y=0,this.gap-=t;for(const d of Aa(Vi))this.due[d]-=t;if(o&&u.uIce.value<.11&&this.gap<=0&&!this.playing)for(const d of["secret","rare","swim","shore","float"]){if(this.due[d]>0)continue;const f=this.options(d,i,s).filter(p=>{const x=Ta(p);if(this.runs.some(y=>y.kind===p))return!1;if(Pa(p)){const y=e+kt;return i.remaining<kt/Q+4||i.clearance?.(y,x==="shore")===!1?!1:!this.runs.some(v=>v.anchored&&v.lane===x&&Math.abs(v.origin-y)<62)}return x==="near"?!n&&!this.near:x==="sky"?!a&&!this.sky:i.middle&&!this.shore});if(!f.length)continue;const m=h1(f);this.start(m,e,!1),this.previous[d]=m,this.due[d]=ws(d);break}for(let d=this.runs.length-1;d>=0;d--){const f=this.runs[d],{sketch:m,lane:p,kind:x,length:y,x:v,variant:b}=f,w=f.age+=t,M=p==="shore"?49:31.5,k=p==="sky"?0:f.debug&&!f.anchored?w*Q-M:e-f.origin,z=k+M,A=f.anchored?i.clearance?.(f.origin,p==="shore")===!1:p==="shore"&&!i.middle;if((f.exit>0||!f.debug&&(i.remaining<1.9||u.uIce.value>.29||A))&&(f.exit+=t),(f.anchored?k>=kt:w>=y)||f.exit>=1.77){m.root.visible=!1,this.runs.splice(d,1);continue}const T=(f.anchored?Mi(Math.abs(k)):J0(w,y))*(1-S(0,1.77,f.exit));if(f.view.select(f.anchored?Math.abs(k):0,h.detail,h.farDetail),f.anchored)f.view.coverage(T),m.root.visible=T>.001,i.path?i.path.mount(f.mount,k):f.mount.position.z=k,m.root.position.set(v,0,0),l.siteFrame(f.mount,k);else{const P=p==="sky"?0:c1[x]??(p==="shore"?5.58:2.94);m.root.position.set(v,-(1-T)*P,k)}m.step({age:w,length:y,t:u.uTime.value,dt:t,distance:z,travel:e,x:v,z:k,variant:b,weight:T,u,ocean:l,effects:c,q:h}),f.anchored&&l.siteFrame()}}reset(){for(const e of this.runs)e.sketch.root.visible=!1;this.runs.length=0,this.gap=2.82;const t=this.palette.u;t.uPlankton.value=t.uShoal.value.z=t.uLunarRail.value.y=0}dispose(){for(const t of this.pool.values())t.sketch.dispose()}}const d1={bottle:"漂流瓶",timber:"漂木与树桩",dolphins:"海豚追车",jet:"穿云客机",...l1},Dt=(r,t)=>r+Math.random()*(t-r);function f1(r){const t=new tt({uniforms:{uDay:r.u.uDay,fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),e=nt("bottle",r,{outline:!1,shadow:!1});e.material=t,e.renderOrder=4;const s=nt("letter",r,{outline:!1});e.add(s),e.scale.setScalar(1.32);const i=nt("driftwood",r),o=nt("stump",r),n=new U,a=new U;a.add(e,i,o),n.add(a);const l=new Qe(a);n.visible=!1;let c=0,h=0,u=0,d=0,f=0,m=!1;return{group:n,glass:t,get near(){return n.visible&&Math.abs(n.position.z)<56},start(p,x,y){c=x+kt,m=y,h=f=0,u=Dt(-.8,.8),d=Dt(16.3,19.4),e.visible=p,i.visible=o.visible=!p,n.visible=!0},tick(p,x,y,v,b){h+=p;const w=x-c;if((f>0||!m&&(b.remaining<1.9||r.u.uIce.value>.29||b.clearance?.(c,!1)===!1))&&(f+=p),w>=kt||f>=1.77){n.visible=!1;return}const M=Mi(Math.abs(w))*(1-S(0,1.77,f));l.coverage(M),l.select(Math.abs(w),v.detail,v.farDetail),a.visible=M>.001,t.uniforms.fade.value=M,b.path?b.path.mount(n,w):n.position.z=w;const k=d+.31*Math.sin(h+u);a.position.set(k,.071*Math.sin(2.44*h+u),0),y.siteFrame(n,w),e.visible?(e.position.y=.085,e.rotation.set(-.22+.16*Math.sin(3.1*h),u+.18*Math.cos(.94*h),.22*Math.cos(2*h)),y.ring(k,w,.32,.64*M)):(i.position.set(-.82,-.018,2.6),i.rotation.set(.094*Math.cos(2*h),u-.35,.08*Math.sin(2.37*h)),o.position.set(1.21,-.124-.083*Math.cos(2*h),-2.4),o.rotation.set(.093*Math.sin(h),-u,.132+.09*Math.cos(1.4*h)),y.ring(k-.82,w+2.6,.54,.61*M),y.ring(k+1.21,w-2.4,.81,.78*M)),y.siteFrame()}}}function p1(r){const t=nt("porpoise",r,{outline:!1}).geometry,e=t.getAttribute("position"),s=new Uint16Array(e.count*4),i=new Float32Array(e.count*4),o=[-1.1,-.4,.29,.96,1.49];for(let c=0;c<e.count;c++){const h=e.getZ(c);let u=0;for(;u<o.length-2&&h>o[u+1];)u++;const d=S(o[u],o[u+1],h);s[c*4]=u,s[c*4+1]=u+1,i[c*4]=1-d,i[c*4+1]=d}t.setAttribute("skinIndex",new ht(s,4)),t.setAttribute("skinWeight",new ht(i,4));const n=new U;n.visible=!1;const a=Array.from({length:5},(c,h)=>{const u=new U,d=o.map((m,p)=>{const x=new yn;return x.position.z=m-(p?o[p-1]:0),x});d.forEach((m,p)=>(p?d[p-1]:u).add(m)),u.updateMatrixWorld(!0);const f=new wn(d);for(const m of[!1,!0]){const p=new bn(t,m?r.materials.ink:r.materials.paint);p.name=m?"轮廓":"海豚",p.frustumCulled=!1,p.bind(f,new K),m?p.renderOrder=1:p.layers.enable(Je),u.add(p)}return n.add(u),u.scale.setScalar([1,.89,.73,.95,.84][h]),{root:u,skeleton:f,bones:d,phase:0,period:0,lastY:-1,crest:0}});let l=0;return{group:n,start(c){n.visible=!0,l=c?2.75:0;for(const[h,u]of a.entries())u.phase=h*.97+Dt(-.31,.31),u.period=Dt(2.35,3.04),u.crest=Dt(1.52,2.27)*u.root.scale.x,u.lastY=NaN},tick(c,h,u,d,f){if(l+=c,l>13){n.visible=!1;return}const m=S(0,1.81,l)*(1-S(10.14,12.8,l));for(let p=0;p<a.length;p++){const x=a[p],y=x.root;if(y.visible=p<3+Math.min(f.detail,2),!y.visible)continue;const v=H*l/x.period-x.phase,b=15.86+1.35*p+.49*Math.sin(.93*l+x.phase),w=26-5.21*l+p%3*4.85+Math.sin(v*.5)*.24,M=-1.85+m*((x.crest+.64)*Math.cos(v)+1.21),k=-m*(x.crest+.64)*Math.sin(v)*H/x.period;y.position.set(b,M,w),y.rotation.set(Math.atan2(k,Q+5.21),-.036*Math.cos(.93*l+x.phase),.135*Math.sin(v+.7),"YXZ"),x.bones.forEach((z,A)=>{const T=(1-S(-.48,.7,M))*.78+.22;z.rotation.x=.041*A*Math.sin(v-.46*A)+T*.093*A*Math.sin(v*3-.92*A)}),x.lastY*M<0&&f.particles>0&&d.splash(b,w+(k>0?.82:-.86),h,k>0?.22:.36,1,k>0?1:-1),x.lastY=M,Math.abs(M)<.77&&u.ring(b,w,.63+.23*Math.sin(v),.89)}},dispose(){for(const c of a)c.skeleton.dispose()}}}function m1(r){const t=new U,e=nt("egretJet",r,{outline:!1,shadow:!1});t.visible=!1,e.scale.setScalar(.5),t.add(e);const s=new R,i=new R,o=new tt({transparent:!0,depthWrite:!1,uniforms:{day:r.u.uDay,age:{value:0}},vertexShader:`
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
      }`}),n=new Fs(.94,.15,69,9,1,!0);for(const c of[-1,1]){const h=new J(n,o);h.position.set(c*5.931,-2.246,33.33),h.rotation.x=Math.PI/2,e.add(h)}let a=0,l=0;return{group:t,start(c,h){return h!=="clear"&&h!=="cloudy"||!c.launchPoint(s)?!1:(t.visible=!0,a=l=0,e.position.copy(s),o.uniforms.age.value=0,i.set(X((-s.x-57)*.092,11,23),1.23,-Dt(34,40)),!0)},tick(c,h){a+=c,(h||l>0)&&(l+=c);const u=S(0,2.28,l);if(e.position.copy(s).addScaledVector(i,a),e.position.y+=117*u,e.position.z-=154*u,e.position.z<-313||e.position.x>-32||l>2.33){t.visible=!1;return}e.rotation.set(Math.atan2(i.y,Math.hypot(i.x,i.z)),-Math.atan2(i.x,-i.z),.17*Math.sin(.62*a-.57),"YXZ"),e.rotation.x+=.39*u,o.uniforms.age.value=(a+.12)*(1-S(.3,1.69,l))},dispose(){o.dispose()}}}class g1{constructor(t){g(this,"root",new U);g(this,"life");g(this,"floats");g(this,"pod");g(this,"jet");g(this,"selectDetail");g(this,"floatIn",Dt(6,11));g(this,"podIn",Dt(20,40));g(this,"jetIn",Dt(34,62));g(this,"nextBottle",Math.random()<.5);this.palette=t,this.life=new u1(t),this.floats=f1(t),this.pod=p1(t),this.jet=m1(t),this.root.name="沿途偶遇",this.root.add(this.floats.group,this.pod.group,this.jet.group,this.life.root),Xt(this.root);const e=_e(this.pod.group),s=_e(this.jet.group);this.selectDetail=i=>{e(i),s(i)}}get middle(){return this.life.shore}reset(){for(const t of this.root.children)t.visible=!1;this.life.reset(),this.life.root.visible=!0,this.floatIn=Dt(13,28),this.podIn=Dt(20,40),this.jetIn=Dt(34,62)}show(t,e,s,i){if(t==="jet"){if(!this.jet.start(s,i))return!1;this.life.reset(),this.floats.group.visible=this.pod.group.visible=!1,this.jetIn=Dt(80,149)}else this.reset(),t==="dolphins"?this.pod.start(!0):t==="bottle"||t==="timber"?this.floats.start(t==="bottle",e,!0):this.life.start(t,e);return!0}update(t,e,s,i,o,n,a,l,c){this.selectDetail(l.detail);const h=this.palette.u,u=h.uIce.value<.15,d=e==="clear"||e==="cloudy";this.life.tick(t,s,e,c,i,this.floats.near||this.pod.group.visible,this.jet.group.visible,n,a,l),this.floatIn-=t,this.podIn-=t,this.jetIn-=t,i&&!this.life.playing&&!this.life.near&&!this.life.sky&&!this.floats.near&&!this.pod.group.visible&&!this.jet.group.visible&&(this.podIn<=0&&u&&h.uRain.value+h.uSnow.value<.32?(this.pod.start(!1),this.podIn=Dt(59,104)):this.jetIn<=0&&d&&h.uDeck.value<.18?this.jetIn=this.jet.start(o,e)?Dt(80,149):8:this.floatIn<=0&&u&&!this.floats.group.visible&&c.remaining>kt/Q+4&&c.clearance?.(s+kt,!1)!==!1&&(this.floats.start(this.nextBottle,s,!1),this.nextBottle=!this.nextBottle,this.floatIn=Dt(27,51))),this.floats.group.visible&&this.floats.tick(t,s,n,l,c),this.pod.group.visible&&this.pod.tick(t,s,n,a,l),this.jet.group.visible&&this.jet.tick(t,!d||c.remaining<2.55)}dispose(){this.life.dispose(),this.floats.glass.dispose(),this.jet.dispose(),this.pod.dispose()}}const gl={gate:"海上鸟居",boats:"渔船群",ruins:"半沉遗迹",lighthouse:"白岬灯塔",mart:"海上便利店",cruise:"白浪号邮轮",wreck:"废弃旧电车"},vl={gate:12,boats:12,ruins:12,lighthouse:11,mart:12,cruise:42,wreck:16};function v1(r){const t=new U,e=[];t.add(nt("gate",r,{outline:!1})),t.position.set(-31.2,0,0),Ae(t,"gate"),t.rotation.y=2.055;for(const s of[-1,1])for(const i of[-2.029,0,2.029]){const o=new R(4.479*s,0,i).applyQuaternion(t.quaternion).add(t.position);e.push([o.x,o.z,i?.29:.68])}return{group:t,contacts:e}}function x1(r,t){const e=new U,s=[],i=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],o=Math.floor(t()*3);return i.forEach(([n,a,l],c)=>{const h="boat"+(c+o)%3,u=new U,d=jr(r,[16729372,16762706,15614790][c],.923,!1);d.position.set(0,4.529,Hs(h).flagZ),u.add(nt(h,r,{outline:!1}),d),u.position.set(n,a,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const m of[-1.89,0,1.89])s.push([n+Math.sin(u.rotation.y)*m*f,l+Math.cos(u.rotation.y)*m*f,(m?.947:1.154)*f]);u.updateMatrix(),Ae(e,"boat"+(c+o)%3,u.matrix),e.add(u)}),{group:e,contacts:s,update:xl(e)}}function xl(r){return t=>r.children.forEach((e,s)=>{const i=1.215*t+e.position.x*.374-e.position.z*.283,o=.772*t+s*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(i)+.049*Math.sin(o),e.rotation.z=.047*Math.cos(i-.21)+.015*Math.cos(o+.42),e.rotation.x=.032*Math.sin(i+.834)+.014*Math.sin(o)})}function y1(r,t){const e=new U,s=new B,i=new vt,o=[];for(let n=0;n<2;n++){const a=-21.211-n*6.201;s.box([a,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],_.SeaStone);const l=n?2:4;vs(e,a-.94,-9.28,a+.94,-8.232+l*4.116,7.29),vs(e,a-.94,-8.232+l*4.116,a+.94,9.28,3.21);for(let c=0;c<5;c++){const h=(c-2)*4.116,u=c<l,d=u?0:t()<.53?1:2;i.add("column"+d,[a,0,h],[1,u?1:.78+.425*t(),1],Math.PI/2),o.push([a,h,.857]),u&&i.add(c+1<l?"arch1":"arch0",[a,4.321,h+2.058],[1,1,1],Math.PI/2)}}for(let n=0;n<18;n++)s.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],_.SeaStone);return e.add(i.build(r,{name:"楔石回廊",outline:!1}),s.build(r,{streamed:!0,outline:!1})),{group:e,contacts:o}}function w1(r,t,e){const s=new U,i=[],o=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(s.position.x=o,t==="mart"){Ae(s,"tideMart"),s.add(nt("tideMart",r,{outline:!1}));for(const a of[-1,1]){const l=nt("martDoor",r,{outline:!1});l.position.z=a*.572,l.name="入口"+a,s.add(l);for(let c=-2;c<=2;c++)i.push([o+(a>0?5.46:-4.5),c*4.25,.266])}const n=new vt().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);s.add(n.build(r,{outline:!1}))}else if(t==="lighthouse"){vs(s,-8,-8.14,7.2,7.22,2.02),vs(s,-2.45,-2.45,2.45,2.45,20.56),s.add(nt("beacon",r,{outline:!1}));for(let n=0;n<14;n++){const a=n*2*Math.PI/14;i.push([o+6.07*Math.cos(a),6.07*Math.sin(a),1.147])}}else if(t==="wreck"){const n=nt("oldBlue",r),a=e()<.5?-1:1;n.position.set(0,-1.91,0),n.rotation.set(a*.132,-.39-e()*.37,a*.283,"YXZ"),n.updateMatrix(),Ae(s,"oldBlue",n.matrix),s.add(n);const l=new B;for(const c of[-1,1]){const h=-c*9.6;l.rod([c*3.9,-3.77,h],[c*4.92,1.37,h+1.47],.146,8409146,8,_.SteelSkin),l.rod([c*4.92,1.37,h+1.47],[c*4.47,1.23,h-.92],.069,10245691),i.push([o+c*4.57,h+.94,.26])}for(let c=-3;c<=3;c++){const h=new R(1.66,1.57,c*2.32).applyQuaternion(n.quaternion);i.push([o+h.x,h.z,.636])}s.add(l.build(r,{streamed:!0,outline:!1}))}else{const n=nt("grandLiner",r,{outline:!1});n.rotation.y=Math.PI,n.updateMatrix(),Ae(s,"grandLiner",n.matrix,!0),s.add(n)}return{group:s,contacts:i}}function yl(r,t,e){const s=et(e),i=t==="gate"?v1(r):t==="boats"?x1(r,s):t==="ruins"?y1(r,s):w1(r,t,s);return i.group.name=t,i}function Ca(r,t,e){const s=t.position.x;if(r==="boats")return xl(t);if(r==="mart"){const u=t.getObjectByName("入口1"),d=t.getObjectByName("入口-1");return(f,m,p)=>{const x=(f+7.8)%9,y=zt.smoothstep(x,1,1.74)*(1-zt.smoothstep(x,3.38,4.17));u.position.z=.572+y*1.069,d.position.z=-u.position.z;for(const v of[-1,0,1])p.light(s+5.47,m+v*4.98,4.94,1.064)}}if(r==="cruise")return(u,d,f)=>{t.position.z=8.3*Math.tanh((d+3.1)/43),t.position.y=.162*Math.sin(u*.862),t.rotation.z=.018*Math.sin(u*.724),t.rotation.x=.007*Math.cos(u*.961);const m=d+t.position.z;for(const p of[-1,1])for(let x=0;x<9;x++){const y=30-6.72*x;f.ring(s+p*(x===0?1.393:x===1?3.716:4.72),m+y,1.58,x<2?1.55:.72)}for(let p=-3;p<=3;p++)f.light(s+5.31,m+p*6.44,7.82,1.16)};if(r!=="lighthouse")return;const i=48,o=16.67,n=new tt({uniforms:{uLit:e.u.uLit,rangeFade:{value:0}},transparent:!0,depthWrite:!1,side:De,blending:ss,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uLit,rangeFade;varying vec2 v;
      void main(){float light=pow(v.y,1.28)*(.056+.211*uLit);
        gl_FragColor=vec4(1.,.89,.61,rangeFade*light*smoothstep(.0,.24,uLit));}`}),a=new Fs(.43,4.96,Math.hypot(i,o),32,1,!0);a.addEventListener("dispose",()=>n.dispose());const l=new J(a,n);l.renderOrder=5,t.add(l);const c=new R(0,1,0),h=new R;return(u,d,f)=>{const m=u*.83+.147,p=Math.cos(m),x=Math.sin(m);if(l.position.set(p*i*.5,o*.5,x*i*.5),l.quaternion.setFromUnitVectors(c,h.set(-p*i,o,-x*i).normalize()),n.uniforms.rangeFade.value=1-zt.smoothstep(Math.abs(d),123,171),l.visible=e.u.uLit.value>.005&&n.uniforms.rangeFade.value>.001,l.visible){const y=t.parent,v=y?.rotation.y??0,b=Math.cos(v),w=Math.sin(v);e.u.uBeacon.value.set((y?.position.x??0)+b*s,(y?.position.z??d)-w*s,b*p+w*x,b*x-w*p)}f.light(s,d,9.25,.84)}}const b1=`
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
`;class M1{constructor(t){g(this,"target");g(this,"frame",{value:null});g(this,"motion",new at);g(this,"center",new at);g(this,"fade",{value:1});g(this,"a",new R);g(this,"b",new R);g(this,"material");g(this,"quad");this.u=t,this.material=new tt({name:"Sea/NightExpress",depthTest:!1,depthWrite:!1,blending:Fo,uniforms:{uFrame:this.frame,uHarbor:t.uHarbor,uDay:t.uDay,uTime:t.uTime,uTraffic:t.uTraffic,uTrail:{value:this.motion},uCenter:{value:this.center},uFalloff:this.fade},vertexShader:"varying vec2 vUV;void main(){vUV=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:b1}),this.quad=new pi(this.material)}draw(t,e,s){const i=this.u.uTraffic.value;if(i.z<.002&&this.u.uHarbor.value.y<.001){this.target&&(this.target.dispose(),this.target=void 0,this.frame.value=null),s();return}const o=this.u.uViewport.value;this.target||(this.target=new Ke(o.x,o.y,{stencilBuffer:!1}),this.frame.value=this.target.texture),this.target.setSize(o.x,o.y);const n=zt.clamp(0,i.x-64,i.x);this.a.set($,2.15,n).project(e),this.b.set($,2.15,n+.324).project(e),this.motion.set(this.b.x-this.a.x,this.b.y-this.a.y).multiplyScalar(.5).clampLength(0,.018),this.center.set(this.a.x*.5+.5,this.a.y*.5+.5),this.fade.value=zt.clamp(106*this.motion.length(),.51,1.98);const a=t.getRenderTarget();t.setRenderTarget(this.target),s(),t.setRenderTarget(a),this.quad.render(t)}dispose(){this.target?.dispose(),this.material.dispose(),this.quad.dispose()}}const k1={local:"绿色电车",express:"高速列车",phantom:"幽灵列车"},wl={local:1,express:3,phantom:2.5},qi=7.48,S1=3*gt+_t,bl=3.4,Ra=Q*wl.phantom,Po=(kt+Tt+Ra*(bl/2+1.07))/(Q+Ra),z1=(r,t)=>r?t<.45?"local":t<.9?"express":"phantom":t<.6?"local":"express";class A1{constructor(t=Math.random){g(this,"kind");g(this,"motion",new qo);g(this,"target");g(this,"head",-1e3);g(this,"port");g(this,"caller");g(this,"elapsed",0);g(this,"fraction");g(this,"requested");g(this,"frequency",1);g(this,"serial",0);this.random=t,this.fraction=t()}get selected(){return this.requested??this.kind}get nose(){return this.head+(this.kind==="express"?qi:0)}get tail(){return this.head-S1-(this.kind==="express"?qi:0)}get distance(){return Math.max(0,-this.nose,this.tail)}get portExit(){return this.port?1-S(94,112,this.head):1}request(t){this.requested=t}clear(){this.port=void 0,this.caller=void 0,this.kind=this.target=this.requested=void 0,this.motion.reset(),this.head=-1e3}get interval(){const t=Xi[this.frequency];return t.min+this.fraction*(t.max-t.min)}get proximity(){return this.kind?S(-34,-6,this.head)*(1-S(67,104,this.head)):0}get nearStation(){return this.target&&this.kind!=="phantom"?1-this.motion.speed:0}get ghost(){return this.kind==="phantom"?S(-32,-4,this.head)*(1-S(67,104,this.head)):0}dispatch(t,e,s){this.serial++,this.kind=t,this.elapsed=0,this.fraction=this.random();const i=t==="phantom",o=this.motion=new qo(Q*wl[t],i?bl:4,i?5:hi,!i);this.target=void 0;for(const a of s){const l=e-a.anchor;l<-kt||l>29||i!==!a.city||(!this.target||a.anchor>this.target.anchor)&&(this.target=a)}const n=kt+(t==="express"?qi:0);if(o.travel=-e-n,this.target){const a=-this.target.anchor;o.travel=Math.min(o.travel,a+Tt-o.rampDistance-1),o.book(a,!0)}this.head=o.travel+e}summon(t,e,s){const i=t.due;this.dispatch("phantom",s,[]),this.port=t;const o=i?i.at-e:1/0;if(!i||i.served||o>(t.misses>=2?Po+6.45:Po+1.45)||o<4.9)return;const n=this.motion,a=Math.max(n.ramp+.08,o-1.07);n.travel=Math.min(-s-kt,-i.anchor+Tt-(a-n.ramp/2)*n.cruise),n.book(-i.anchor,!0,As),this.caller=this.target=i,this.head=s+n.travel}get portFocus(){return this.caller?S(-29,1,this.head)*(1-S(43,77,this.head)):0}advance(t,e,s,i,o,n=0,a=!0){if(this.port!==o&&(this.port=o,this.caller=void 0,o&&this.kind&&this.kind!=="phantom")){const l=this.elapsed,c=this.fraction,h=this.head;this.dispatch("phantom",s,[]),this.head=h,this.motion.travel=h-s,this.elapsed=l,this.fraction=c}if((a||this.kind||o)&&(this.elapsed+=t),this.kind){this.motion.advance(t),this.head=s+this.motion.travel;const l=this.caller;l&&this.motion.phase==="dwell"?(l.served=!0,l.boarding=this.motion.dwell):l?.served&&(l.boarding=As),(o?this.head>=112:this.tail>=kt)&&this.motion.phase==="cruising"&&(this.clear(),this.port=o)}if(o){o.account(n);const l=o.misses>=2&&o.due&&o.due.at-n<=Po+.12;a&&!this.kind&&(l||this.elapsed>=this.interval)&&this.summon(o,n,s),this.requested=void 0;return}a&&(this.requested||!this.kind&&this.elapsed>=this.interval)&&(this.dispatch(this.requested??z1(e,this.random()),s,i),this.requested=void 0)}}const Ml=16120318,Ys=2242640,$e=1513769,kl=1587086;function T1(r){const t=[[-qi,.07,.93,1.06],[-7.19,.63,.76,1.29],[-6.2,1.02,.56,1.51],[-4.2,1.29,.45,2.07],[-3.47,1.34,.42,2.5],[-2.25,1.4,.39,3.22],[-1.33,1.45,.37,3.58],[-.37,1.47,.34,3.75],[.14,1.48,.34,3.81]],e=[],s=[],i=12;for(const[n,[a,l,c,h]]of t.entries()){const u=d=>Math.sign(d)*Math.pow(Math.abs(d),.84-n*.064);for(let d=0;d<i;d++){const f=d*H/i;if(e.push(l*u(Math.cos(f)),(c+h+(h-c)*u(Math.sin(f)))/2,a),n){const m=(n-1)*i+d,p=(n-1)*i+(d+1)%i;s.push(m,p,m+i,p,p+i,m+i)}}}const o=new Vt;o.setAttribute("position",new Kt(e,3)),o.setIndex(s),r.add(o,Ml),r.oval([0,3.04,-2.55],[1.15,.215,1.47],2115430,9,[-.535,0,0],_.Pearl);for(const n of[-1,1])r.rod([n*.83,1.32,-6.62],[n*1.45,1.77,.18],.081,kl,5),r.oval([n*.82,1.32,-5.87],[.206,.098,.423],14678783,6,[-.17,0,0],_.Lamp)}function P1(r){r.rod([0,2.46,.65],[0,2.46,11.3],1.13,$e,12,_.BlackIron);for(const t of[.73,2.14,6.28,9.43])r.rod([0,2.46,t],[0,2.46,t+.15],1.193,3421767,10,_.BlackIron);r.box([0,2.24,13.66],[2.97,3.12,5.39],$e,.11,N,_.BlackIron),r.box([0,3.87,13.64],[3.13,.32,5.52],2631478,.12,N,_.BlackIron),r.rod([0,3.28,2.176],[0,4.69,2.176],.387,$e,9,_.BlackIron),r.rod([0,4.47,2.176],[0,4.77,2.176],.535,$e,9,_.BlackIron),r.rod([0,3.21,7.28],[0,3.98,7.28],.514,$e,8,_.BlackIron);for(const t of[4.351,6.441,8.531,10.621])r.rod([-1.23,.955,t],[1.23,.955,t],.946,2237236,10,_.BlackIron);for(const t of[11.98,13.48])r.box([0,2.91,t],[3.015,1.04,.87],16756804,0,N,_.Amber);r.box([0,1.02,8.2],[2.64,.35,16.3],$e,0,N,_.BlackIron)}function La(r,t,e){const s=new B,i=t==="phantom",o=t==="express";if(i&&e)P1(s);else{const n=i?$e:Ml;if(s.box([0,o?2.06:2.24,8.2],[2.95,o?3.44:2.86,16.4],n,.19,N,i?_.BlackIron:_.Enamel),i){s.box([0,3.69,8.2],[3.03,.45,16.35],2106165,.157,N,_.BlackIron);for(let a=0;a<11;a++)s.box([0,2.6,1.394+a*1.363],[2.998,.951,.617],16757573,0,N,_.Amber)}else{s.box([0,1.79,8.2],[2.995,o?.236:.32,16.4],o?kl:1424245,0,N,o?_.Paint:_.Livery),o&&s.box([0,1.58,8.2],[2.999,.066,16.4],3524073);for(let a=0;a<10;a++)s.box([0,2.6,.99+a*1.603],[2.99,1.01,a%4===1?.82:1.32],2442076,0,N,_.Window);for(const a of[2.55,7.68,13.46])s.box([0,3.84,a],[1.85,.364,1.98],12833243,0,N,_.Roof);if(s.rod([0,3.83,4.35],[0,4.89,5.19],.068,Ys,6),s.rod([0,4.89,5.19],[0,5.73,4.35],.063,Ys,6),s.rod([-1,5.73,4.35],[1,5.73,4.35],.055,Ys,6),e&&o&&T1(s),e&&!o){s.box([0,2.72,-.012],[2.77,1.63,.21],Ys),s.box([0,1.77,-.041],[2.91,.32,.15],1424245,0,N,_.Livery);for(const a of[-1,1])s.box([a*.99,1.329,-.07],[.437,.222,.143],16447178,0,N,_.Lamp)}}}s.box([0,.578,8.2],[2.41,.418,15.89],Ys);for(const n of[2.82,13.58])s.box([0,.349,n],[2.45,.623,3.1],$e);return(!e||!i)&&s.box([0,2.063,16.61],[2.63,2.53,.46],3685963),s.build(r,{name:"远车剪影",streamed:!0,outline:!1,shadow:!1})}function _1(r,t){const e=new U,s=La(r,t,!0),i=La(r,t,!1),o=[s,i,i.clone(),t==="phantom"?i.clone():s.clone()];return e.name="远处对向列车",o.forEach((n,a)=>{const l=a===3&&t!=="phantom";n.position.z=a*gt+(l?_t:0),l&&(n.scale.z=-1),e.add(n)}),{root:e,align(n,a){for(let l=0;l<o.length;l++)n.alignCar(o[l],l,a,!0)}}}function C1(r){const t=new U;t.name="钟楼号 · 夜行列车";const e=nt("nightEngine",r),s=nt("nightCoach",r),i=new U;i.add(e),t.add(i);const o=[i];for(let d=1;d<4;d++){const f=s.clone();f.position.z=d*gt,o.push(f),t.add(f)}const n=nt("nightWheel",r,{outline:!1}),a=Array.from({length:4},(d,f)=>{const m=n.clone();return m.position.set(0,.955,4.351+f*2.09),i.add(m),m}),l=new B,c=new B;for(const d of[-1,1]){l.box([d*1.237,0,3.135],[.097,.139,6.337],5595507,.018,N,_.BlackIron),l.box([d*1.288,0,3.135],[.012,.045,6.119],1909548,0,N,_.BlackIron);for(let f=0;f<4;f++){const m=f*2.09;l.rod([d*1.186,0,m],[d*1.319,0,m],.136,3883855,12,_.BlackIron),l.rod([d*1.32,0,m],[d*1.349,0,m],.064,7570581,6,_.BlackIron)}c.box([d*1.367,0,-1.481],[.062,.124,2.962],6977154,.014,N,_.BlackIron),c.rod([d*1.308,0,0],[d*1.436,0,0],.169,5464955,12,_.BlackIron),c.rod([d*1.356,0,-2.96],[d*1.414,0,-2.96],.114,3423045,10,_.BlackIron)}const h=l.build(r,{outline:!1,name:"偏心销联动杆"}),u=c.build(r,{outline:!1,name:"十字头主连杆"});return i.add(h,u),{root:t,setDetail:_e(t),update(d,f,m=0){f&&o.forEach((v,b)=>f.alignCar(v,b,m,!0));const p=-(d/.955)%H;for(const v of a)v.rotation.x=p;const x=.955+.372*Math.cos(p),y=4.351+.372*Math.sin(p);h.position.set(0,x,y),u.position.set(0,x,y+2.09),u.rotation.x=Math.asin((.785-x)/2.962)}}}const R1=`
${An}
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
`,L1=`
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
`;class I1{constructor(t){g(this,"material");g(this,"opacity",new Ce(new Float32Array(272),1));g(this,"mesh");g(this,"pose",new pe);g(this,"time",0);g(this,"id",0);g(this,"pulses",Array.from({length:80},()=>({age:100,z:0,flowX:0,flowZ:0,seed:0,speed:0})));this.u=t;const e=new yi(1,2),s=e.getAttribute("position");for(let i=0;i<s.count;i++){const o=s.getX(i),n=s.getY(i),a=s.getZ(i),l=1+.115*Math.sin(o*4.7+a*3.6)*Math.sin(n*5.43+o*2.61)+.066*Math.cos(n*6-a*5);s.setXYZ(i,o*l,n*l,a*l)}e.setAttribute("aOpacity",this.opacity.setUsage(ct)),this.material=new tt({vertexShader:R1,fragmentShader:L1,uniforms:{...t,uSmokeAlpha:{value:1}},transparent:!0,depthWrite:!1}),this.mesh=new ot(e,this.material,272),this.mesh.name="钟楼号 · 烟囱排烟",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ct),this.mesh.visible=!1,this.mesh.renderOrder=5}reset(){for(const t of this.pulses)t.age=100;this.time=0,this.mesh.visible=!1}update(t,e,s,i,o,n,a=!1,l=1){this.material.uniforms.uSmokeAlpha.value=l;const c=a?0:$,h=a?-1:1,u=this.u.uFlow.value,d=(.133-.076*i)/Math.min(1.14,.86+.14*n);this.time+=t;for(const p of this.pulses)p.age+=t;for(;this.time>=d;){this.time-=d;const p=this.pulses[this.id++%this.pulses.length];p.age=this.time,p.seed=this.id*2.39996,p.z=s-e-h*(2.176+p.age*o*i),p.flowX=u.x,p.flowZ=u.y,p.speed=i}const f=this.pose;let m=0;for(const p of this.pulses){const x=p.age;if(x>=3.96)continue;const y=1-Math.exp(-x*1.76),v=4.69+1.83*x+.89*y,b=c+(u.x-p.flowX)*.27+.42*y*Math.sin(p.seed+x),w=e+p.z+(u.y-p.flowZ)*.27+h*p.speed*1.62*y,M=(.316+1.07*y+.364*x)*(.95+.117*Math.sin(p.seed));for(let k=0;k<(n<.5?1:n<1?2:3);k++){const z=p.seed+k*2.113+x*.64,A=M*(k?.661:1);f.position.set(b+.74*A*k*Math.cos(z),v+.24*A*k*Math.sin(z),w+.65*A*k*Math.sin(z)),f.rotation.set(.56*x,z,.26*z),f.scale.set(A,.91*A,1.24*A),f.updateMatrix(),this.opacity.setX(m,.86*(1-S(.92,3.96,x))),this.mesh.setMatrixAt(m++,f.matrix)}}if(i>.02&&n>0)for(let p=0;p<32;p++){const x=(this.u.uTime.value*.717+p*.618034)%1,y=p%2?1:-1,v=.24+.57*x;f.position.set(c+y*(1.35+x*.92),.26+.49*x,s-h*(2.14+17*x)),f.scale.set(v,.365*v,v*1.97),f.rotation.set(.06*Math.cos(p),.12*Math.sin(p),.034*Math.cos(p*.16)),f.updateMatrix(),this.opacity.setX(m,-.231*i*Math.sin(Math.PI*x)),this.mesh.setMatrixAt(m++,f.matrix)}this.mesh.count=m,this.mesh.visible=m>0,this.mesh.instanceMatrix.needsUpdate=this.opacity.needsUpdate=!0}dispose(){this.material.dispose()}}const os=144,E1={wait:5.74,sit:6.41,read:6.82,phone:5.07,driver:6.07,wave:3.81,chat:4.62,rain:4.32,doze:7.31,look:5.64,strap:4.7,watch:6.85,shade:8.4,point:6.2,stretch:9.8,bow:5.8,relax:10.4,adjust:7.32},xe=new R(1,0,0),Ia=new R(0,0,1),an=new R(0,1,0);class D1{constructor(t){g(this,"clips");g(this,"chain");g(this,"q",new It);g(this,"next",new It);g(this,"target",new It);g(this,"poseAngle",new Vs);g(this,"pivot",new R);g(this,"inverse",new K);g(this,"stride");this.skin=t,this.clips=Object.fromEntries(t.clips.map((e,s)=>[e,s*t.frames])),this.stride=1+4*t.bones.length,this.chain=t.bones.map(({at:e,parent:s})=>{const i=new R(...e),o=i.clone();return s>=0&&o.sub(new R(...t.bones[s].at)),{parent:s,local:o,rest:i,absolute:new K}})}sample(t,e,s,i){const o=this.skin.keys;return i.fromArray(o,t).slerp(this.next.fromArray(o,e),s).normalize()}pose(t,e,s,i,o,n,a,l,c,h,u){const{frames:d,keys:f}=this.skin,m=.86+e.seed*.28,p=lt(i*m/E1[s]+e.seed,1)*d,x=(this.clips[s]+Math.floor(p))*this.stride,y=(this.clips[s]+(Math.floor(p)+1)%d)*this.stride,v=p%1,b=(this.clips.wait+Math.floor(p))*this.stride,w=(this.clips.wait+(Math.floor(p)+1)%d)*this.stride,M=lt(o/(1.04*e.scale),1)*d,k=(this.clips.walk+Math.floor(M))*this.stride,z=(this.clips.walk+(Math.floor(M)+1)%d)*this.stride,A=M%1,T=(f[x]*(1-v)+f[y]*v)*(1-n)+(f[k]*(1-A)+f[z]*A)*n;for(let P=0;P<this.chain.length;P++){const C=this.chain[P],E=1+P*4,I=this.sample(x+E,y+E,v,this.q);if(c<1&&I.slerp(this.sample(b+E,w+E,v,this.target),1-c),n>0&&I.slerp(this.sample(k+E,z+E,A,this.target),n),(P===1||P===2)&&l){const W=l*(.84+.29*e.seed)*(P===1?.107:-.026);I.multiply(this.target.setFromAxisAngle(xe,W*Math.cos(u))),I.multiply(this.target.setFromAxisAngle(Ia,W*Math.sin(u)))}if(P===1&&h>0&&I.multiply(this.target.setFromAxisAngle(an,-.423*h)),P===2&&h>0&&(I.multiply(this.target.setFromAxisAngle(an,-1.057*h)),I.multiply(this.target.setFromAxisAngle(xe,-.316*h))),e.role==="photograph"&&s==="phone"){const W=.5+.5*Math.sin(i*1.467+e.seed*H),V=S(.06,.76,W);P===2&&I.multiply(this.target.setFromAxisAngle(xe,-.48*V)),(P===3||P===6)&&(this.target.setFromEuler(this.poseAngle.set(-1.162,0,(P===3?-1:1)*.156)),I.slerp(this.target,V)),(P===4||P===7)&&(this.target.setFromEuler(this.poseAngle.set(-1.108,0,(P===4?1:-1)*.753)),I.slerp(this.target,V))}if(e.role==="pet"&&s!=="rain"){const W=(e.attention??1)*(.79+.145*Math.sin(i*2.325));(P===1||P===2)&&I.multiply(this.target.setFromAxisAngle(xe,W*(P===1?.803:.359))),P===3&&I.multiply(this.target.setFromAxisAngle(xe,(-.424+.217*Math.sin(i*4))*W)),P===4&&I.multiply(this.target.setFromAxisAngle(xe,-.341*W)),(P===9||P===12)&&I.multiply(this.target.setFromAxisAngle(xe,-.399*W)),(P===10||P===13)&&I.multiply(this.target.setFromAxisAngle(xe,.819*W)),(P===11||P===14)&&I.multiply(this.target.setFromAxisAngle(xe,-.421*W))}if(e.role==="child"&&P===2&&I.multiply(this.target.setFromAxisAngle(xe,-.226)),P>=15){const W=Math.sin(i*3.23+P*.94+e.seed*H);I.multiply(this.target.setFromAxisAngle(Ia,a*(.39+.15*W)))}this.pivot.copy(C.local),P===0&&(this.pivot.y+=T-(e.role==="pet"&&s!=="rain"?.051*(e.attention??1):0));const D=C.absolute.makeRotationFromQuaternion(I).setPosition(this.pivot);C.parent>=0&&D.premultiply(this.chain[C.parent].absolute);const O=C.rest;this.inverse.makeTranslation(-O.x,-O.y,-O.z).premultiply(D).toArray(t,P*16)}}}class N1{constructor(t){g(this,"group",new U);g(this,"frame");g(this,"library");g(this,"boneFloats");g(this,"matrices");g(this,"map");g(this,"actors",new WeakMap);g(this,"used",0);g(this,"batches",new Map);g(this,"props",new Map);g(this,"shapes",new Map);g(this,"body");g(this,"outline");g(this,"spirit");g(this,"spiritInk");g(this,"frustum",new wi);g(this,"probe",new Re);g(this,"vp",new K);g(this,"camera",new R);g(this,"propAngle",new Vs);g(this,"hand",new K);g(this,"arm",new K);g(this,"rotation",new It);g(this,"scale",new R);g(this,"palm",new R);g(this,"other",new R);g(this,"point",new R);g(this,"transform",new K);g(this,"time",0);g(this,"quality",0);g(this,"inkEnabled",!0);this.palette=t,this.group.name="同乘者";const{geometry:e,skin:s}=Zo("guest0");this.shapes.set("guest0",e),this.library=new D1(s),this.boneFloats=s.bones.length*16,this.matrices=new Float32Array(os*this.boneFloats),this.map=new lo(this.matrices,this.boneFloats/4,os,dn,fn),this.map.internalFormat="RGBA32F",this.body=t.rider(),this.spirit=t.rider(),this.spirit.defines.SPIRIT=1,this.spirit.transparent=!0,this.spirit.name="Sea/HarborRider",this.outline=t.rider(!0),this.spiritInk=t.rider(!0),this.spiritInk.defines.SPIRIT_INK=1,this.spiritInk.transparent=!0,this.spiritInk.depthWrite=!1,this.spiritInk.name="Sea/HarborRiderInk"}batch(t,e){const s=t>=12,i=s&&t<16,o=s?"spirit"+(t-12):(e<1?"far":"guest")+t,n=o+":"+e,a=this.batches.get(n);if(a)return a;const l=this.shapes.get(o)??Zo(o).geometry;this.shapes.set(o,l);const c=new Vt;for(const f of["position","normal","inkNormal","tint"])c.setAttribute(f,l.getAttribute(f));if(!l.hasAttribute("aRig")){const f=l.getAttribute("skinIndex"),m=l.getAttribute("skinWeight"),p=new ht(new Float32Array(4*f.count),4);for(let x=0;x<f.count;x++)p.setXYZW(x,f.getX(x),f.getY(x),m.getY(x),0);l.setAttribute("aRig",p)}c.setAttribute("aRig",l.getAttribute("aRig")),c.setIndex(l.index),c.setDrawRange(0,l.userData.cuts[e===2?3:0]);const h=new Ce(new Float32Array(4*os),4).setUsage(ct);c.setAttribute("aRider",h);const u=new ot(c,i?this.spirit:this.body,os);i&&(u.renderOrder=5),u.name=n,u.instanceMatrix.setUsage(ct),u.count=0,u.frustumCulled=!1,u.layers.enable(mi),e>0&&!i&&u.layers.enable(Er),this.group.add(u);const d={mesh:u,data:h};if(e===2){const f=new ot(c,i?this.spiritInk:this.outline,os);f.instanceMatrix=u.instanceMatrix,f.frustumCulled=!1,f.renderOrder=i?6:1,f.name="人物线稿",d.ink=f,this.group.add(f)}return this.batches.set(n,d),d}begin(t,e,s,i){this.used=0,this.time=e,this.quality=s,this.inkEnabled=i,this.camera.copy(t.position),this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const o of this.batches.values())o.mesh.count=0;for(const o of this.props.values())o.count=0}accessory(t,e,s,i){const o=t==="rain",n=o?"umbrella"+Math.floor(e.seed*3):t==="read"?"book":"phone";let a=this.props.get(n);if(!a){const l=nt(n,this.palette,{outline:!1});a=new ot(l.geometry,l.material,os),a.layers.mask=l.layers.mask,a.layers.enable(mi),a.frustumCulled=!1,a.name=n,a.count=0,a.instanceMatrix.setUsage(ct),this.props.set(n,a),this.group.add(a)}if(this.palm.set(-.222,.729,.006).applyMatrix4(this.arm.fromArray(s,80)),this.other.set(.222,.729,.006).applyMatrix4(this.arm.fromArray(s,128)),o?this.palm.copy(this.other):t==="read"&&this.palm.lerp(this.other,.5),this.hand.makeRotationX(o?-.128:-.413),e.role==="photograph"&&t==="phone"){const l=S(.06,.76,.5+.5*Math.sin(this.time*1.467+e.seed*H));this.palm.lerp(this.other,.5*l),this.hand.makeRotationFromEuler(this.propAngle.set(-.412+.334*l,0,l*1.57))}if(o){const l=S(.42,.94,i),c=this.palette.u.uWind.value;this.hand.multiply(this.arm.makeRotationZ(.037*Math.sin(this.time*1.58+e.seed*H)+c.x*.009)),this.hand.scale(this.scale.set(.035+.965*l,.32+.68*i,.035+.965*l))}this.hand.setPosition(this.palm).premultiply(this.transform),a.setMatrixAt(a.count++,this.hand)}draw(t,e,s,i,o,n,a=t.activity,l=0,c=0,h,u=0,d=0){if(this.used>=os||(this.probe.center.set(e,s+.86,i),h&&this.probe.center.applyMatrix4(h),this.frame&&this.probe.center.applyMatrix4(this.frame),this.probe.radius=a==="rain"?1.68:1.23,!this.frustum.intersectsSphere(this.probe)))return;const f=this.camera.distanceTo(this.probe.center);if(f>(t.style>=12?52:105))return;const m=f>(this.quality===0?25:48+this.quality*6)?0:f<(this.quality===0?10:19+this.quality*5)?2:1,p=lt(this.time+t.seed*6,8.26),x=a==="wave"?t.role==="child"?t.attention??1:S(.17,.92,p)*(1-S(3.62,4.44,p)):a==="rain"?S(.018,.143,this.palette.u.uRain.value):1,y=this.batch(t.style,m);let v=this.actors.get(t);if(v||(v={bones:new Float32Array(this.boneFloats),last:-1/0,action:a,inertia:0},this.actors.set(t,v)),m===2||c>0||v.action!==a||this.time-v.last>=(m===1?1/30:1/12)-1e-4){const M=this.palette.u.uWind.value,k=(M.x*Math.cos(o)-M.y*Math.sin(o))*.055*(1-n);v.inertia+=(u-v.inertia)*(1-Math.exp(-(this.time-v.last)*(4+5*t.seed))),this.library.pose(v.bones,t,a,this.time,l,c,k,v.inertia,x,d,o),v.last=this.time,v.action=a}const b=this.used++;this.matrices.set(v.bones,b*this.boneFloats);const w=y.mesh.count++;y.data.setXYZW(w,b,n,(t.seed-.5)*.211,Math.sin(t.seed*H)*.065),this.transform.compose(this.point.set(e,s,i),this.rotation.setFromAxisAngle(an,o),this.scale.setScalar(t.scale)),h&&this.transform.premultiply(h),this.frame&&this.transform.premultiply(this.frame),y.mesh.setMatrixAt(w,this.transform),(a==="rain"||m&&(a==="phone"||a==="read"))&&this.accessory(a,t,v.bones,x)}end(){this.palette.u.uRiders.value=this.used?this.map:null,this.used&&(this.map.needsUpdate=!0);for(const{mesh:t,ink:e,data:s}of this.batches.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0,s.needsUpdate=!0),e&&(e.visible=t.visible&&this.inkEnabled,e.count=t.count);for(const t of this.props.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0)}dispose(){this.map.dispose(),this.palette.u.uRiders.value=null,this.outline.dispose(),this.spirit.dispose(),this.spiritInk.dispose(),this.body.dispose(),this.shapes.forEach(t=>t.dispose())}}const Fe=Math.PI,ke=Fe/2,Li=.893,Ea=1.074,F1=[1,5,6,9,11],Sl=[0,1,3,4,5,6,7,8,9,10,11],Es=(r,t="wait",e)=>{const s=["sit","read","doze","relax"].includes(t)?F1:Sl;return{activity:t,seed:r(),style:e??s[Math.floor(r()*s.length)],scale:.922+.092*r()}},_o=(r,t)=>r-.506*t.scale,Da=(r,t,e)=>r+Math.atan2(Math.sin(t-r),Math.cos(t-r))*e,ie=(r,t)=>new R(r,0,t),zl=[new Ye([ie(.07,0),ie(-1.28,0),ie(-1.925,0),ie(-2.46,-.17),ie(-2.73,-.72),ie(-2.74,-1.36)]),new Ye([ie(-2.782,1.207),ie(-2.682,.631),ie(-2.404,.178),ie(-1.937,0),ie(-1.28,0),ie(.07,0)])],O1=zl.map(r=>r.getLength()),B1=["wait","look","phone","wave","watch","adjust","shade","stretch","point","bow"],Na=["read","sit","relax","doze"],Ii=(r,t)=>{for(let e=r.length-1;e>0;e--){const s=Math.floor(t()*(e+1));[r[e],r[s]]=[r[s],r[e]]}return r};function Fa(r,t,e,s,i=!1){const o=[],n=[],a=[],l=w=>e?Math.abs(w-32.1)<3.86||Math.abs(w-57.37)<2.44:Math.abs(w)<4.95,c=(w,M)=>{if(o.some(k=>Math.hypot(w-k.x,M-k.z)<(k.seated?1.04:1.22)))return!1;if(e){if(w<-4.59&&[14.2,18.44,21.4,26,28.61,32.64,38.2,42.1,43.6,50.3,53.5,57.26,62.626,64.4,67.34].some(A=>Math.abs(M-A)<1.49))return!1;const k=(M+Tt)%gt,z=M+Tt>=3*gt?_t-k:k;if(w>-3.35&&us.some(A=>Math.abs(z-A)<1.26))return!1}else if(s&&(w<-4.43&&Math.abs(M-1.406)<.94||w>-4.26&&M<-6.28||w<-4.18&&Math.abs(M-3.38)<.85)||w>-3.44&&us.some(k=>Math.abs(M-k+Tt)<1.69)||Math.abs(M)<5&&Math.abs(w+3.99)<.77||w>-4.55&&M<-5.25&&M>-10.88||w<-4.45&&Math.abs(M)<4.86||M>4.08&&M<8.63&&w<-4.17||Math.abs(w+3.324)<.59&&[-3.25,0,4.155].some(k=>Math.abs(M-k)<.64)||w<-5.63&&Math.abs(M+6.42)<1.2)return!1;return!0};function h(w,M,k,z,A=!1){n.length||n.push(...Ii([...Sl],r));const T=Es(r,z,A?void 0:n.pop());return o.push({x:w,z:M,yaw:k,actor:T,seated:A,roof:l(M)}),T}const d=Ii((e?[18.44,32.64,43.6,57.26,67.34]:t===3?[1.406]:[1.406,-1.53]).flatMap(w=>[-.65,0,.65].map(M=>w+M)),r);if(s?.nap)for(let w=d.length-1;w>=0;w--)Math.abs(d[w]-1.406)<.73&&d.splice(w,1);const f=e?12:18,m=1+Math.floor(r()*(e?5:Math.min(d.length,4)));for(const w of d.slice(0,m))h(-5.435,w,ke,Na[Math.floor(r()*Na.length)],!0);if(!e){if(s&&r()<.74){const w=s.nap?h(-4.631,1.417,-ke,"wait"):h(-4.051,-7.18,2.03,"wait");w.role="pet",w.scale=.792}if(i||r()<.27){const w=h(-5.109,-10.182,-1.38,"phone");w.role="photograph"}if(r()<.58){const w=h(-3.342,.973,ke,"wave");w.role="child",w.scale=.639+.089*r()}}if(r()<.58){const w=e?-4.16:-3.87,M=e?23.5+r():9.22+r()*1.04;c(w,M)&&c(w,M+1.32)&&(h(w,M,.149,"chat").role="conversation",h(w,M+1.32,Fe-.167,r()<.5?"bow":"chat").role="conversation")}for(let w=0;w<240&&o.length<f;w++){const M=e?12.5+r()*56.6:-12.86+r()*23.96,k=-2.74-r()*(e?2.58:3.18);if(!c(k,M))continue;a.length||a.push(...Ii([...B1],r));const z=a.pop(),A=(z==="shade"||z==="point"?-ke:r()<.68?ke:r()<.5?0:Fe)+(r()-.5)*1.55;h(k,M,A,z)}const p=Ii(o,r),x=p.filter(w=>w.actor.role==="conversation"),y=p.filter(w=>w.actor.role&&w.actor.role!=="conversation"),v=p.filter(w=>!w.actor.role);return(r()<.5?[...x,...y]:[...y,...x]).concat(v)}class Oa{constructor(t,e,s=!1,i=!1){g(this,"cat");g(this,"waiting");g(this,"boarders");g(this,"size");g(this,"phase");g(this,"wing");g(this,"foot");g(this,"stride");g(this,"pace");g(this,"age",-1);g(this,"leaving");const o=et(t.seed^e);this.phase=o()*H,this.stride=2.58+o()*1.32,this.pace=(.89+o()*.52)/this.stride,this.size={village:5,town:8,metro:11}[t.kind]+Math.floor(o()*3),this.boarders=us.map(()=>Es(o)),s&&(this.cat=cu(e,i)),this.waiting=Fa(o,so(t),!1,this.cat,s&&t.name==="白鸥浦"),this.wing=Fa(o,so(t),!0),this.foot=Es(o,"look")}}const U1=[[-1,4.645],[1,5.463],[-1,10.917],[1,13.264],[-1,6.171],[1,7.702],[-1,12.445],[1,10.209],[1,3.937],[-1,7.702],[-1,13.972],[1,11.737]];class Al{constructor(t,e){g(this,"rig");g(this,"cabin",[]);g(this,"driver");g(this,"moving");g(this,"curvePos",new R);g(this,"tangent",new R);g(this,"rock",new K);g(this,"cabFrame",new K);g(this,"deckFrame",new K);g(this,"platforms",[]);g(this,"exchange");g(this,"time",0);g(this,"density",1);g(this,"opposite",new K().makeRotationY(Math.PI));this.palette=t,this.rig=e??new N1(t);const s=et(Math.floor(Math.random()*2147483646));this.driver=Es(s,"driver",2),this.moving=us.map(()=>Es(s));for(let i=0;i<4;i++)this.cabin.push(U1.map(([o,n],a)=>{const l=["read","sit","doze","sit","read","doze"][(a+i)%6];return{actor:Es(s,l),x:o*.995,z:n,facing:-o*ke}}))}reset(){this.exchange=void 0,this.platforms.length=0}startFrame(t,e,s){this.time=t,this.density=s,this.platforms.length=0;const i=this.exchange;i&&(i.age=e.dwell,e.dwell<0&&(i.age=hi,this.moving=i.boarders,this.exchange=void 0))}platform(t,e,s,i){s>=0&&!t.leaving&&(this.exchange=t,t.leaving=this.moving,t.age=s),e>-147&&e<95&&this.platforms.push({people:t,z:e,frame:i})}carriage(t,e){const s=this.driver;this.cabFrame.multiplyMatrices(t[0].parent.matrix,t[0].matrix),this.rig.draw(s,-.825,_o(1.616,s),1.234,Fe,1,"driver",0,0,this.cabFrame,.28*e.acceleration);const i=1-this.palette.u.uDay.value,o=Math.max(this.palette.u.uHarbor.value.x,this.palette.u.uOil.value.z);for(let n=0;n<t.length;n++){const a=t[n].parent;this.rock.multiplyMatrices(a.matrix,t[n].matrix);const l=a.matrix.elements[10]*e.acceleration,c=Math.min(this.cabin[n].length,Math.max(1,Math.round((6+n%3-3*i)*this.density)));for(let h=0;h<c;h++){const{actor:u,x:d,z:f,facing:m}=this.cabin[n][h],p=o*S(.095,.791,Math.cos(this.time*(.36+.133*u.seed)+u.seed*H))*(h%3===0?1:0);this.rig.draw(u,d,_o(1.615,u),f,m-.46*p,1,u.activity,0,0,this.rock,l*.43,p)}}this.exchange||this.moving.forEach((n,a)=>{const l=e.phase==="braking"?1-e.speed:0;this.rig.draw(n,.07,Ea,us[a],ke-Fe*l,1,o>.04&&a===1?"look":"wait",0,0,this.cabFrame,e.acceleration)})}passage(t,e,s,i,o){const n=Number(i),a=zl[n],l=(i?4.973:1.62)+.082*e,c=i?2.982:3.085,h=X((s-l)/c),u=.129,d=(h<u?h*h/(2*u):h>1-u?1-u-(1-h)**2/(2*u):h-.5*u)/(1-u),f=S(0,u,h)*(1-S(1-u,1,h)),m=a.getPointAt(d,this.curvePos),p=a.getTangentAt(d,this.tangent);let x=Math.atan2(p.x,p.z);x=Da(i?ke:-ke,x,S(l-.53,l+.31,s)),x=Da(x,i?ke:-Fe*1.46,S(.87,1,h));const y=S(-1.87,-1.41,m.x);this.rig.draw(t,m.x,Li+(Ea-Li)*y,o+us[e]-Tt+m.z,x,y,"wait",d*O1[n],f)}platformScene(t,e){t.age<hi&&t.boarders.forEach((a,l)=>this.passage(a,l,t.age,!0,e)),t.leaving?.forEach((a,l)=>this.passage(a,l,t.age,!1,e));const s=this.palette.u.uRain.value>.02,i=1-this.palette.u.uDay.value,o=Math.min(18,Math.max(2,Math.round(t.size*this.density*(1-.43*i)))),n=this.time+t.phase;for(const a of[t.waiting,t.wing]){const l=Math.min(a.length,a===t.wing?Math.ceil(o*.7):o);for(let c=0;c<l;c++){const{x:h,z:u,yaw:d,actor:f,seated:m,roof:p}=a[c];if(f.role==="conversation"&&a.slice(0,l).filter(y=>y.actor.role==="conversation").length<2)continue;let x=f.activity;f.role==="child"&&(f.attention=S(-21,-2,e)*(1-S(13,35,e))),f.role==="pet"&&(f.attention=(1-(t.cat?.run??1))*Math.max(0,1-(t.cat?.shelter??0))),!m&&!p&&s?x="rain":x==="shade"&&(i>.37||p)&&(x="look"),this.rig.draw(f,h,m?_o(1.383,f):Li,e+u,d+(m?0:.085*Math.sin(n*.53+f.seed*H)),0,x)}}if(o>3){const a=n*t.pace,l=Math.sin(a);this.rig.draw(t.foot,-3.98,Li,e-t.stride*Math.cos(a),Fe*(1-S(-.173,.173,l)),0,"look",t.stride*(2*Math.floor(a/Fe)+1-Math.cos(a%Fe)),S(.025,.24,Math.abs(l)))}}oppositeScene(t,e,s){if(!(this.density<=0)){this.opposite.setPosition($,0,0);for(const{people:i,z:o,frame:n}of this.platforms)this.rig.frame=n?this.deckFrame.multiplyMatrices(n,this.opposite):this.opposite,this.platformScene(i,o);t&&(this.rig.frame=this.opposite.setPosition($,0,s),this.carriage(t,e)),this.rig.frame=void 0}}draw(t,e,s,i,o,n){if(this.rig.begin(t,this.time,i,this.palette.materials.ink.visible),this.density>0){this.carriage(e,s);for(const{people:a,z:l,frame:c}of this.platforms)this.rig.frame=c,this.platformScene(a,l);this.rig.frame=void 0}o&&o.people.oppositeScene(o.shells,o.motion,o.head),n?.(this.rig),this.rig.end()}}class W1{constructor(t,e){g(this,"traffic",new A1);g(this,"people");g(this,"group",new U);g(this,"electric",{});g(this,"steam");g(this,"smoke");g(this,"layers",{});g(this,"active");g(this,"quality");g(this,"visibility",0);g(this,"ridersVisible",!1);g(this,"center",new R);g(this,"serial",0);g(this,"destination");g(this,"wave");g(this,"consist",new U);this.palette=t,this.people=new Al(t,e.rig),this.smoke=new I1(t.u),this.wave=Hr(t),this.consist.rotation.y=Math.PI,this.consist.add(this.wave),this.group.add(this.consist,this.smoke.mesh)}reset(){this.traffic.clear(),this.people.reset(),this.smoke.reset(),this.consist.visible=this.ridersVisible=!1}update(t,e,s,i,o,n,a){var v;const l=this.traffic,{kind:c,head:h,motion:u}=l,d=this.palette.u;this.quality=n;const{nose:f,distance:m}=l,p=this.visibility=c?Mi(m)*l.portExit:0;if(this.ridersVisible=!1,d.uTraffic.value.set(h,u.speed*p,l.ghost,u.doors),d.uPassing.value.set(f,u.speed*p),this.consist.visible=p>.001,!c){this.smoke.mesh.visible&&this.smoke.reset();return}if(this.serial!==l.serial){if(this.serial=l.serial,this.destination=l.target?.city??i,this.smoke.reset(),this.active&&(this.active.root.visible=this.active.far.root.visible=!1),!this.layers[c]){const b=c==="phantom"?this.steam??(this.steam=C1(this.palette)):(v=this.electric)[c]??(v[c]=ul(this.palette,this.destination,c));b.root.traverse(M=>{M instanceof J&&M.material===this.palette.materials.paint&&M.layers.enable(mi)});const w=_1(this.palette,c);Xt(w.root),this.consist.add(b.root,w.root),this.layers[c]={root:b.root,body:new Qe(b.root,!0),far:w,silhouette:new Qe(w.root)}}this.active=this.layers[c]}if(!this.consist.visible){this.smoke.mesh.visible=!1;return}if(this.consist.position.set($,0,h),this.wave.position.set(0,-.146*(1-u.speed),h-f),a){this.active.far.align(a,h);const b=a.sample(f,$);this.wave.position.x=$-b.x,this.wave.position.z=h-b.z,this.wave.rotation.y=b.yaw}const x=1-S(65,110,Math.abs(f));this.wave.visible=x>.001&&u.speed>.015&&d.uPassage.value.x<.037,this.wave.scale.y=Math.max(.001,u.speed*x)*(c==="local"?1:1.29);const y=u.travel-s;if(c==="phantom"){this.steam.update(y,a,h);const b=n.particles*(1-.8*S(60+10*n.farDetail,170,m));this.smoke.update(t,e,h,u.speed,u.cruise,b,!1,p);for(let w=0;w<4;w++)o.light($+1.37,h-14-16.8*w,1.47,.74)}else{this.electric[c].update(y,this.destination,t,u.speed,u.acceleration,u.doors,u.bridge,a,h);for(const w of[-1,1])o.light($+w*.99,f-.3,1.52)}}draw(t){const e=this.active,s=this.quality;if(!e||!s||!this.consist.visible)return;const{root:i,body:o,far:n,silhouette:a}=e;let l=this.traffic.distance;if(l>0){n.root.updateWorldMatrix(!0,!0);for(const u of n.root.children)this.center.set(0,2,_t/2).applyMatrix4(u.matrixWorld),l=Math.min(l,Math.max(0,this.center.distanceTo(t.position)-_t/2))}const c=Ec(l,s.farDetail),h=c*this.visibility;this.ridersVisible=c>.66,i.visible=h>.001,n.root.visible=this.visibility-h>.001,i.visible&&(o.coverage(h),o.select(l,s.detail,s.farDetail)),n.root.visible&&(a.coverage(this.visibility,h),a.select(l,s.detail,s.farDetail))}get riders(){const{kind:t,motion:e,head:s}=this.traffic,i=this.ridersVisible&&t&&t!=="phantom"?this.electric[t]?.shells:void 0;return{people:this.people,shells:i,motion:e,head:s}}dispose(){this.smoke.dispose()}}const Ds=-150,Tl=`
${Tn}
uniform float uCascade;
uniform float uSide;
const float bottom = ${Ds.toFixed(1)};
float mouth(float z,float t) {
  float span=riftWidth(z,uSide);
  float a=z-uSectionZ+uSide*103.;
  float fold=.62*sin(a*1.45+t*3.2)+.42*cos(.76*a+t*2.3)+.33*sin(a*2.95-t*5.);
  float ridge=(1.65+fold)*smoothstep(.0,.23,t);
  float lip=1.31*exp(-44.*t);
  float overhang=1.72*t+ridge+1.25*sin(t*2.3)+.24*sin(uCascade*4.-11.*t+2.45*a);
  return gapCenter+uSide*(span+lip-min(span*.22,overhang));
}
`,Ba=`
${Tl}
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
`,Bn=`
${ge}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
`,V1=`
${Bn}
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
`,q1=`
uniform float uTime,uSectionZ;
varying vec3 vP;
void main(){
  vP=position;
  float z=vP.z-uSectionZ;
  vP.y+=.291*sin(vP.x*.872+z*.26+uTime*1.8)+.217*sin(z*.62-uTime*.88);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,j1=`
${Bn}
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
  float pier=abs(mod(vP.z-uTravel-${Zt}+${(le/2).toFixed(1)},${le.toFixed(1)})-${(le/2).toFixed(1)});
  float eddy=length(vec2(min(abs(p.x),abs(p.x-returnX)),pier));
  float collar=(1.-smoothstep(.1,.76,abs(eddy-3.14-1.22*rolling)));
  c=mix(c,vec3(.823,1.,1.),sat(surge*(.59+.36*wash+.27*rip)+.62*crest+.55*collar));
  gl_FragColor=vec4(riftLight(c,vP),1.);
}
`,Ua=`
${Tl}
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
`,H1=`
${Bn}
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
`;function*rn(r,t,e,s,i,o,n){const a=r+1,l=a*(t+1),c=new Float32Array(l*3),h=new Float32Array(l*2),u=n?new Uint8Array(l*4):void 0,d=n?new Float32Array(l*3):void 0,f=l<=65535?new Uint16Array(6*r*t):new Uint32Array(6*r*t);let m=0;for(let x=0;x<=t;x++){x%16===15&&(yield);const y=x/t,v=(y-.5)*s+o;for(let b=0;b<=r;b++){const w=x*a+b,M=b/r,k=(M-.5)*e;if(c[3*w]=k,c[3*w+1]=i,c[3*w+2]=v,h[2*w]=M,h[2*w+1]=1-y,n&&d&&u){const z=n(k,v),A=(z+5.4)*.31+.058*Math.sin(3.71*v+1.47*k+Math.cos(k));c[3*w+1]=z,d[3*w]=(z-n(k+.42,v))/.42,d[3*w+1]=1,d[3*w+2]=(z-n(k,v+.42))/.42,u[w*4]=121+128*A,u[w*4+1]=179+71*A,u[w*4+2]=149+84*A}x===t||b===r||(f[m++]=w,f[m++]=w+a,f[m++]=w+1,f[m++]=w+a,f[m++]=w+a+1,f[m++]=w+1)}}const p=new Vt;return p.setIndex(new ht(f,1)),p.setAttribute("position",new ht(c,3)),p.setAttribute("uv",new ht(h,2)),d&&u&&(p.setAttribute("normal",new ht(d,3)),p.setAttribute("tint",new ht(u,4,!0))),p.boundingSphere=new Re(new R(0,i,o),Math.hypot(e*.5,s*.5,7)),p}function $1(r){const t=new B,e=new B,s=new Fs(.5,.5,1,9).rotateX(Math.PI/2),i=8690859,o=4811136,n=12043980;for(const c of[0,$]){t.rod([c,Ds-4,0],[c,Se+.46,0],2.33,i,12,_.Paint,1.39);for(let h=0;h<10;h++){const u=Se-h*12-6,d=1.53+.09*h;t.rod([c,u-.2,0],[c,u+.2,0],d,o,12),t.rod([c,u+.2,0],[c,u+.33,0],d+.064,n,12),h%2!==0&&(t.rod([c,u-1.09,0],[c,u+.83,0],d+.33,i,12),t.rod([c,u+.83,0],[c,u+1.081,0],d+.48,n,12))}t.rod([c,Ds-3,0],[c,Ds+2.13,0],3.36,o,12,_.Paint,2.67);for(let h=0;h<12;h++){const u=h*1.5+.75;for(const d of[-1,0,1]){const f=d===0?1.116:.453;e.add(s,d===0?14479101:15923967,[c+1.212*d,.017*Math.sin(h*2.63+d),u],[f,.18,1.539])}}}for(let c=0;c<6;c++){const h=Se-24*c;t.box([$*.5,h,0],[$+.3,1.39,1.94],o),t.box([$*.5,h+.767,0],[$+.56,.171,2.04],n);for(const u of[-1,1])t.rod([$*.5+u*3.65,h-4.45,0],[$*.5,h,0],.46,o,7),t.rod([$*.5+u*3.65,h-4.45,0],[$*.5,h-1,0],.334,i,7)}const a=new ot(t.bake(),r.materials.paint,49),l=new ot(e.bake(),r.materials.paint,23);for(const c of[a,l]){for(let h=0;h<c.count;h++)c.setMatrixAt(h,new K().makeTranslation(0,0,(h-(c.count>>1))*le));c.instanceMatrix.setUsage(ct)}return a.name="双线高架 · 深海墩柱",l.name="高架 · 轨间积雪",{piers:a,snow:l}}function*G1(r,t){const e=new U,s=et(t),i=r.u;e.name="海之裂隙";const o=[],n={value:0},a={value:0};let l=0;const c=s()<.54,h=(M,k,z=0,A=!1)=>{const T=new tt({vertexShader:M,fragmentShader:k,uniforms:{...i,uSide:{value:z},uPrism:n,uCascade:a},defines:A?{MIST:1}:{},side:M===Ba?Wt:De,transparent:!!z,depthWrite:M!==Ua});return T.forceSinglePass=!0,o.push(T),T},u=yield*rn(86,248,166,1030,Ds,0),d=new J(u,h(q1,j1));d.name="下层海洋 · 150 米",yield;const{piers:f,snow:m}=$1(r);yield,e.add(d,f,m);const p=yield*rn(576,46,1,1,0,0);yield;const x=[],y=[],v=new vt().add("fish").bake();for(const M of[-1,1]){const k=new J(p,h(Ba,V1,M));k.name=M<0?"外海水幕":"近海水幕",k.frustumCulled=!1,k.renderOrder=2,e.add(k);const z=new ot(v,r.materials.paint,97),A=new K,T=new R;for(let P=0;P<z.count;P++){const C=Math.floor(P/12)*38-174;A.makeRotationY((P%2?.24:-.24)+Math.floor(P/12)%2*Math.PI),A.scale(T.setScalar(2+s()*3.5)),A.setPosition(M*s()*2,-5-12*Math.sin(C)**2-s()*6,C+s()*21),z.setMatrixAt(P,A)}z.computeBoundingSphere(),z.position.x=3.9+M*62,e.add(z),y.push(z);for(const P of[!1,!0]){const C=P?new yi(1,1):new me(1),E=new ot(C,h(Ua,H1,M,P),P?173:1142);E.name=P?"瀑脚 · 潮雾":"瀑布 · 水束",E.frustumCulled=!1,E.renderOrder=4;const I=new K;for(let D=0;D<E.count;D++)I.setPosition(D*.61803398875%1,s(),s()),I.elements[15]=s(),E.setMatrixAt(D,I);E.userData.mist=P,x.push(E),e.add(E)}}const b=new ms,w=new K;return{root:e,update({age:M,amount:k,travel:z,weather:A,quality:T,ocean:P}){const C=i.uPassage.value.w;a.value+=(M-l)*(1-C),l=M;const E=lt(z+Zt,le);f.position.z=m.position.z=E;const I=P.snowPack*S(0,.055,k);m.visible=I>.005,m.position.y=-.342+.19*I,n.value=Number(A==="clear"&&c);for(const D of x){const O=D.userData.mist?.51+.25*T.particles:.4*T.particles;D.count=Math.floor(D.instanceMatrix.count*Math.min(1,O)),D.visible=D.count>0&&C<.999&&k>(D.userData.mist?.14:.075)}for(let D=0;D<y.length;D++){const O=y[D];O.visible=C<.99&&k>.62,O.position.z=(M-15)*(6.2+1.3*D),O.position.y=-21*(1-S(.62,.95,k))}},setView(M){for(const k of[f,m]){if(!k.visible)continue;const z=k.instanceMatrix.count;k.count=0,k.frustumCulled=!1;for(let A=0;A<z;A++){const T=(A-(z>>1))*le;b.min.set(-3.7,k===m?-.55:Ds-5,k.position.z+T-4),b.max.set($+3.7,k===m?.1:Se+2,k.position.z+T+le),M.intersectsBox(b)&&k.setMatrixAt(k.count++,w.makeTranslation(0,0,T))}k.instanceMatrix.needsUpdate=!0}},dispose(){o.forEach(M=>M.dispose())}}}function Pl(r,t){return-4.24+.37*Math.cos(r*.57+t*.31)+.42*Math.sin(t*.19-.41*r)+.28*Math.sin(r*.31+.061*t)}function*X1(r){const t=yield*rn(87,293,150,584,-4,-151,Pl);return r.mesh(t,{name:"白沙 · 潮汐脊",outline:!1,shadow:!1})}function Z1(){const r=new Xl(1,1),t=r.getAttribute("position");for(let e=0;e<t.count;e++){const s=t.getX(e),i=t.getY(e),o=t.getZ(e),n=1+.079*Math.cos(4*s+7*i+3*o)+.034*Math.sin(13*s-7*o);t.setXYZ(e,s*n,i>.7?.7+(i-.7)*.36:i,o*n)}return r.computeVertexNormals(),new B().add(r,10860950).bake()}function Y1(r){const t=nt("turtle",r,{outline:!1,shadow:!1}),e=nt("manta",r,{outline:!1,shadow:!1}),s=[t,e].map((i,o)=>{const n=nt(o?"mantaWing":"flipper",r,{outline:!1,shadow:!1}),a=n.clone();return a.scale.x=-1,o||(n.position.set(.368,-.029,-.365),a.position.set(-.368,-.029,-.365)),i.add(n,a),[n,a]});return t.scale.setScalar(1.24),{turtle:t,manta:e,move(i){const o=2.74*i,n=1.93*i;for(const[a,l]of[t,e].entries()){const h=i-(a?19.7:9.6),u=(a?16.8:13.86)+1.34*Math.sin(.78*h),d=(a?-1.32:-.84)+.24*Math.sin(1.86*h);l.visible=Math.abs(h)<6.8,l.position.set(u,d,6.92*h),l.rotation.set(.113*Math.cos(1.86*h),-.286*Math.cos(.78*h),.095*Math.sin(h),"YXZ")}for(let a=0;a<2;a++){const l=a===0?1:-1;s[0][a].rotation.set(.1*Math.sin(o),l*(.293+.39*Math.sin(o)),l*.51*Math.cos(o)),s[1][a].rotation.z=l*(.31*Math.cos(n)+.096*Math.sin(n*2)-.043)}}}}function K1(r,t){const e=Array.from({length:84},(a,l)=>{const c=l%6;return{species:l%3,x:[4,12.9,18.3,-4.2,14.6,20.8][c]+t()*1.68-1,z:-382+l*6+t()*3.1,phase:H*t(),pace:.43+.34*t(),fish:Array.from({length:45},(h,u)=>{const d=u*2.4;return{x:Math.sin(d)*(.22+t()*.84),y:-.21-t()*.71,z:u*.077+Math.cos(d)*.85,scale:.58+t()*.66,angle:t()-.5}})}}),s=Array.from({length:3},(a,l)=>{const c=new ot(new vt().add("reefFish"+l).bake(),r.materials.paint,405);return c.name=["双带小丑鱼群","蓝吊鱼群","月斑蝶鱼群"][l],c.instanceMatrix.setUsage(ct),c.frustumCulled=!1,c}),i=new K,o=new R,n=new Re;return n.radius=4.91,{group:s,move(a,l,c,h,u,d){const f=Math.min(45,2*Math.round(9*c));for(const m of s)m.count=0;for(const m of e){const p=m.z+l;if(p<-52||p>73)continue;const x=m.phase+a*m.pace,y=m.x+1.24*Math.sin(x),v=p+3.15*Math.cos(x),b=d.trackPoint(y,v);if(n.center.set(b?.x??y,h-.6,b?.z??v),!u.intersectsSphere(n))continue;const w=Math.atan2(-1.24*Math.cos(x),3.15*Math.sin(x)),M=Math.cos(w),k=Math.sin(w),z=s[m.species];for(let A=0;A<f;A++){const T=m.fish[A],P=.26*Math.sin(x*2.14+A);i.makeRotationY(w+.43*T.angle+P*.38).scale(o.setScalar(T.scale)),i.setPosition(y+M*(T.x+P)+k*T.z,T.y+.071*Math.cos(2.6*a+A*2.3),p+3.15*Math.cos(x)-k*(T.x+P)+M*T.z),z.setMatrixAt(z.count++,i)}}for(const m of s)m.visible=m.count>0,m.visible&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,m.count*16),m.instanceMatrix.needsUpdate=!0)}}}function*J1(r,t){const e=new U;e.name="翡翠珊瑚海";const s=et(t),i=yield*X1(r);yield;const o=new U,n=[],a=new Uint16Array(14);for(let y=0;y<a.length;y++){const v=new vt().add("coral"+y).bake();v.computeBoundingBox(),n.push(v),yield}const l=[],c=[-4.21,3.92,11.46,15.84,20.16,-9.34,24.96];for(let y=0;y<113;y++){y%20===0&&(yield);const v=-392+y*4.26+s()*.63;for(let b=0;b<c.length;b++){const w=c[b]+(s()-.5)*(b<2?1.24:3.13),M=v+s()*2.36,k=(y*3+b*5+Math.floor(s()*4))%14,z=Pl(w,M),A=.67+.81*s();a[k]++;const T=n[k].boundingBox.max.y,P=k===2||k===3?(s()-.5)*1.56:H*s(),C=s()*1.37-1.11,E=Math.min(-.63,C-T*A),I=(E-z+.91)/1.79,D=new K().makeRotationY(P+.54).scale(new R(1.22*A,I,1.52*A)).setPosition(w,E-I*.78,M),O=new K().makeRotationY(P).scale(new R(A,A,A)).setPosition(w,E-.043,M);l.push({type:k,z:M,rock:D,coral:O,rank:s()*.71+(b>4?.29:0)})}}const h=n.map((y,v)=>{const b=new ot(y,r.materials.paint,a[v]);return b.name="礁坪 · "+(v+1),b}),u=new ot(Z1(),r.materials.paint,l.length);u.name="石灰岩礁";const d=[...h,u];for(const y of d)y.frustumCulled=!1,y.instanceMatrix.setUsage(ct),o.add(y);const f=K1(r,s),m=Y1(r);e.add(i,o,...f.group,m.turtle,m.manta),r.railway(e,!0,!1,!0);const p=new Re;let x;return{root:e,update(y){var k,z;x=y;const{age:v,amount:b,distance:w,quality:M}=x;e.position.y=-7.58*(1-b)-11*(1-S(0,.77,b)),i.position.z=o.position.z=w,m.move(v),(k=m.turtle).visible&&(k.visible=M.flora>0),(z=m.manta).visible&&(z.visible=M.flora>0),o.visible=b>.058},setView(y){const{age:v,amount:b,distance:w,quality:M}=x,k=M.flora;for(const A of d)A.count=0;const z=.238+.294*k;p.radius=3.85;for(const A of l){if(A.rank>z)continue;p.center.setFromMatrixPosition(A.rock),p.center.y+=e.position.y,p.center.z+=w;const T=x.ocean.trackPoint(p.center.x,p.center.z);if(T&&p.center.set(T.x,p.center.y,T.z),!y.intersectsSphere(p))continue;const P=h[A.type];P.setMatrixAt(P.count++,A.coral),u.setMatrixAt(u.count++,A.rock)}for(const A of d)A.visible=A.count>0,A.visible&&(A.instanceMatrix.clearUpdateRanges(),A.instanceMatrix.addUpdateRange(0,A.count*16),A.instanceMatrix.needsUpdate=!0);f.move(v,w,k,e.position.y,y,x.ocean);for(const A of f.group)A.visible&&(A.visible=b>.2)}}}const Q1=`
${Rr}
uniform float uStarTime,uPaintDetail;
uniform vec4 uOil;
uniform vec4 uOrbs[${Pe.length}];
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
`,td=`
#define VAULT_DAB
uniform vec2 uChart;
${Cr}
uniform vec4 uOrbs[${Pe.length}];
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
  for(int i=0;i<${Pe.length};i++){
    vec4 orb=uOrbs[i];
    vec2 r=(p.xy-orb.xy)*uChart;
    float radius=orb.z*size*grain*(i==0?1.61:2.48);
    if(dot(r,r)<radius*radius)return true;
  }
  return false;
}
${ho}
`,ed=[1456503,2637445,3301795,2316689,2451881,2376580,1126001,3697573],Co=[1130113,2843042,5344698,7251399,10209230,13228472,9681615,5675706,2708892,1193075],Wa=[3171217,4489133,9283733,11256721,14730060,15842070,16768582,16773010],sd=[3565973,5278897,7514035,11652781,14608519,16311665,16772729,16774573],id=[2310023,4681369,9019805,12367737,15642188,15835414,16760902,16767858],od=[15110422,15904267,16762383,16768544,16769099,16774049],nd=[1260649,2116474,3173763,2185859,3372952,5933716],Ro=[5668525,7844034,10865094,13554325,11190452,7910591,8628930,3375273];function*_l(r,t){const e=et(t^125951731),s=[],i=(p,x)=>p+(x-p)*e(),o=p=>p[Math.floor(e()*p.length)];function n(p,x,y,v,b,w,M,k,z){const A=i(.869,1.082)/255;s.push([p,x,y,v,b,w,M,k,(z>>16)*A,(z>>8&255)*A,(z&255)*A,e()])}for(let p=0;p<4930;p++){const x=i(-.253,1.252),y=i(-.136,.558),v=.34*Math.cos(10*x+5*y)+.39*Math.sin(7*y+4*x)+i(-.212,.211),b=i(.006,.0195);n(x,y,b,v*b,i(.00135,.004),i(-9e-4,.0013),.04,0,y>.422&&e()<.43?o(Ro):o(ed))}yield;function a(p,x,y,v,b,w=0){const M=new Ye(p.map(([P,C])=>new R(P*1.61,C,0)));M.arcLengthDivisions=320;const k=M.getLength(),z=new R,A=new R,T=new R;for(let P=0;P<y;P++){const C=(P+.5)/y,E=i(-.015,.015);for(let I=e()*.023;I<k;){const D=I/k,O=i(.0097,.035),W=x/y*i(.73,1.67);I+=O*i(1.46,2.56),M.getPointAt(D,z),M.getTangentAt(D,A),M.getTangentAt(Math.min(.999,D+O/k),T);const V=(A.x*T.y-A.y*T.x)*O*.49,Z=.16+.84*Math.pow(Math.sin(Math.PI*D),.47),q=((C-.5)*2*x+.002*Math.sin(36*D+P*.4)+E*.14)*Z,L=v[Math.min(v.length-1,Math.max(0,Math.floor((C+i(-.085,.085))*v.length)))];n((z.x-A.y*q)/1.61,z.y+A.x*q,A.x*O/1.61,A.y*O,W*(.4+.6*Z),V,b+.09*e(),w,L)}}}a([[-.32,.373],[-.021,.331],[.104,.271],[.217,.218],[.325,.116],[.426,.151],[.481,.267],[.515,.308],[.635,.245],[.826,.345],[1.29,.21]],.059,31,Co,.22),a([[-.3,.209],[.01,.204],[.078,.273],[.199,.319],[.293,.292],[.386,.338],[.52,.321],[.58,.22],[.698,.177],[.859,.309],[1.31,.319]],.036,18,Co,.16),a([[-.29,.453],[.148,.437],[.241,.393],[.369,.419],[.485,.401],[.61,.443],[.809,.368],[.94,.41],[1.22,.379]],.045,19,Ro,.33),a([[-.21,.498],[.129,.481],[.38,.455],[.59,.495],[.75,.446],[.989,.423],[1.19,.47]],.025,14,Ro,.34),yield;for(const p of[!0,!1]){const x=[];for(let y=0;y<60;y++){const v=y/59,b=(p?3.02:-.33)+(p?1:-1)*v*9.87,w=(p?.182:.136)*Math.pow(1-v,1.23)+.004;x.push([(p?.378:.567)+Math.cos(b)*w/1.61,(p?.243:.277)+Math.sin(b)*w*.83])}a(x,p?.041:.029,p?24:17,Co,.54,p?1:2)}yield,Pe.forEach((p,x)=>{const y=x===0?17:10,v=x===0?1.916:i(2.5,3.68),b=x===0?Wa:x%4===0||x%4===1?sd:x%4===2?id:Wa;for(let w=0;w<y;w++){const M=w/y,k=v*(1-M)+(x===0?.936:.43)*M,z=b[Math.floor(M*b.length)],A=Math.round((x===0?38:9)*k+3);for(let T=0;T<A;T++){if(e()<.198+.248*(1-M))continue;const P=(T+e()*.56)*H/A;n(p.x,p.y,P,k+i(-.024,.024),i(.34,.84)*(v-.62)/y,i(3.98,8.2)/A,.766+.198*M,x+10,z)}}});for(const p of[!0,!1]){const x=p?nd:od,y=p?31:30;for(let v=0;v<13;v++){const b=.052+.072*v,w=Math.max(13,Math.round(b*64));for(let M=0;M<w;M++){const k=(M+.61*e())*H/w;if(!p&&b<.294)continue;const z=Math.floor(i(0,.79)*x.length+v*.085);n(0,0,k,b+i(-.023,.023),i(.026,.053),i(3.57,7.4)/w,.951+e()*.07,y,x[z])}}}for(let p=s.length-1;p>0;p--){const x=Math.floor(e()*(p+1)),y=s[p];s[p]=s[x],s[x]=y}const l=Si(5,3),c=[],h=[],u=[];for(const p of s)c.push(p[0],p[1],p[2],p[3]),h.push(p[4],p[5],p[6],p[7]),u.push(p[8],p[9],p[10],p[11]);Ut(l,"aFoot",c),Ut(l,"aStroke",h),Ut(l,"aTint",u);const d=new tt({name:"Sea/ImpastoSky",vertexShader:Q1,fragmentShader:td,uniforms:r,side:Wt}),f=new J(l,d);f.frustumCulled=!1,f.renderOrder=-700,f.name="夜空 · 流动的厚涂笔触";const m=s.length;return{sky:f,update(p){l.instanceCount=Math.round(m*[.187,.373,.68,1][p])},dispose(){d.dispose()}}}const ad=`
${Cn}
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
}`;function rd(r,t){const e=et(t^75680),s=[],i=[],o=Si(4,3);for(let l=0;l<3460;l++){const c=(e()>.38?1:-1)*(1.982+31*e());s.push(c,137*e(),.281+e()*.96,.029+e()*.144),i.push(e(),.28*(e()-.5),.046+.096*e(),e())}Ut(o,"aField",s),Ut(o,"aShape",i);const n=new tt({name:"Sea/ThickWater",uniforms:r,vertexShader:ad,fragmentShader:ho,side:Wt}),a=new J(o,n);return a.name="海面 · 蓝金色刀痕",a.frustumCulled=!1,{mesh:a,update(l){a.visible=r.uOil.value.y>.04,o.instanceCount=[396,946,2018,3460][l]},dispose(){n.dispose()}}}const ld=`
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
}`;function Va(r,t){const e=new vt().add(t?"cab":"shell").bake(),s=e.getAttribute("position"),i=e.getAttribute("tint"),o=e.index,n=et(r),a=new R,l=new R,c=new R,h=new R,u=new R,d=new R,f=new R,m=new R,p=new R,x=[],y=[],v=[];for(let w=0;w<o.count;w+=3){const M=o.getX(w),k=Math.round(i.getW(M)*255);if(k!==_.Enamel&&k!==_.Livery&&k!==_.Roof)continue;a.fromBufferAttribute(s,M),l.fromBufferAttribute(s,o.getX(w+1)),c.fromBufferAttribute(s,o.getX(w+2)),u.subVectors(l,a),d.subVectors(c,a),f.crossVectors(u,d);const z=.5*f.length();if(z<.0017||(f.normalize(),f.y<-.47||f.x<-.2))continue;const A=u.lengthSq(),T=d.lengthSq(),P=u.dot(d),C=4*z*z,E=Math.floor(z*48+n());for(let I=0;I<E;I++){let D=function(F){const j=F.dot(u),G=F.dot(d),st=(T*j-P*G)/C,rt=(A*G-P*j)/C;return .762*Math.min(V/(Math.abs(st)+1e-7),W/(Math.abs(rt)+1e-7),(1-V-W)/(Math.abs(st+rt)+1e-7))};const O=Math.sqrt(n()),W=O*n(),V=O-W;if(h.copy(a).addScaledVector(u,V).addScaledVector(d,W),h.y<.791||h.z<-.254||h.y<3.54&&h.x<1.41&&!t)continue;const Z=f.y>.64?.34:.087;if(m.set(t?1:0,(n()-.5)*Z,t?0:1).projectOnPlane(f),m.lengthSq()<.01)continue;m.normalize(),p.crossVectors(f,m);const q=Math.min(D(m),.084+n()*.236),L=Math.min(D(p),.018+n()*.044);L<.009||q<.034||(x.push(h.x,h.y,h.z,L),y.push(m.x,m.y,m.z,q),v.push(f.x,f.y,f.z,n()))}}e.dispose();const b=Si(4,3);return Ut(b,"aCenter",x),Ut(b,"aTangent",y),Ut(b,"aNormal",v),b.instanceCount=x.length/4,b}function hd(r,t){const e=new tt({name:"Sea/Vermilion",uniforms:r,vertexShader:ld,fragmentShader:ho,side:Wt}),s=new U;s.name="白瓷与朱红 · 车漆肌理";const i=Va(t,!1),o=Va(t+1,!0),n=Array.from({length:5},(a,l)=>{const c=new J(l===4?o:i,e);return c.name=l===4?"车头笔迹":"侧壁笔迹",c.frustumCulled=!1,c.matrixAutoUpdate=!1,s.add(c),c});return{group:s,sync(a){if(s.visible=!!a&&r.uOil.value.z>.04,!!a)for(let l=0;l<n.length;l++){const c=n[l],h=a[l===4?0:l];c.visible=l===4||l<=r.uPaintDetail.value,c.matrix.multiplyMatrices(h.parent.matrix,h.matrix),c.matrixWorldNeedsUpdate=!0}},dispose(){e.dispose()}}}const qa=`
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
}`,ja=`
${ge}
${bi}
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
}`;function cd(r,t){const i=[],o=[],n=[],a=[],l=[1389665,2513038,1917822,2641295,3437470];for(let u=0;u<=18;u++){const d=u/18;for(let f=0;f<=156;f++){const m=(f/156-.5)*623,p=Math.sin(m*.076+.48*r+d*4.3),y=-3+(16.2+7.84*Math.cos(m*.044-r*2)+6.08*p+2.34*Math.sin(m*.23)+4.2*r)*Math.pow(Math.sin(Math.PI*d),.67);i.push(-118-r*61-92*d+4.28*p,y,m),a.push(118.39+39.827*r+42.134*d);const v=l[(Math.floor(8.23*d+.81*p)+r+5)%5];o.push(v>>16,v>>8&255,v&255,0);const b=u*157+f;f<156&&u<18&&n.push(b,b+156+1,b+1,b+1,b+156+1,b+156+2)}}const c=new Vt;c.setAttribute("position",new Kt(i,3)),c.setAttribute("tint",new gn(o,4,!0)),c.setAttribute("aCoastRadius",new Kt(a,1)),c.setIndex(n),c.computeVertexNormals();const h=new J(c,t);return h.name="群青远山 "+(r+1),h.renderOrder=-17-r,c.computeBoundingBox(),{mesh:h,drop:c.boundingBox.max.y+.36}}function*ud(r,t){const e=et(t^9534094),s=new tt({uniforms:r.u,vertexShader:qa,fragmentShader:ja,name:"Sea/Provence",transparent:!0,side:Wt});s.forceSinglePass=!0;const i=new U;i.name="圣雷米 · 入夜";const o={value:1},n=new tt({name:"Sea/ProvenceRidge",vertexShader:qa,fragmentShader:ja,defines:{RIDGE:1},uniforms:{...r.u,uCoastAnchor:o},transparent:!0,side:Wt});n.forceSinglePass=!0;const a=[0,1,2].map(y=>cd(y,n)),l=new U;l.name="暖窗与钟楼",i.add(l,...a.map(y=>y.mesh));for(let y=0;y<3;y++){const v=new vt,b=-84-y*10.1;for(let M=-11;M<=12;M++){if(y>=1&&Math.abs(M)<=1)continue;const k=M*8.14+1.74*e(),z=.831+.195*e();v.add("eveningHome"+Math.floor(8*e()),[b+1.4*e(),1.51*y+.47*e(),k],[z,.793+.38*e(),z],Math.PI/2+(e()-.5)*1.38)}const w=new J(v.bake(),s);w.name="暮色石屋 · "+(y+1),w.renderOrder=-9-y,l.add(w),yield}const c=nt("eveningAbbey",r,{outline:!1,shadow:!1});c.material=s,c.position.set(-98,1.6,0),c.rotation.y=1.284,c.renderOrder=-10,l.add(c);const h=new es(34,4.7,202,7,2,56),u=h.getAttribute("position"),d=[];for(let y=0;y<u.count;y++){const v=u.getX(y),b=u.getY(y),w=u.getZ(y);u.setXYZ(y,v+.814*Math.sin(w*.21),b-.121*v+.281*Math.cos(w*.18),w),d.push(29,58,83,0)}h.setAttribute("tint",new gn(d,4,!0)),h.computeVertexNormals();const f=new J(h,s);f.position.set(-94,-1.85,2),f.renderOrder=-12,l.add(f);const m=new vt;for(let y=0;y<17;y++){const v=.19+e()*.53;m.add("eveningCypress"+y%5,[-79+e()*2,-1,-91+y*11.15+e()*3],[v,v,v],e()*6)}const p=new J(m.bake(),s);p.renderOrder=-8,l.add(p),yield;const x=Array.from({length:5},(y,v)=>{const b=nt("eveningCypress"+v,r,{outline:!1,shadow:!1}),w=[.66,1.26,.87,.47,.86][v];return b.scale.set(w*1.16,w,w),b.rotation.y=e()*6,b.material=s,b.renderOrder=-3,i.add(b),b});return{shore:i,update(y){const v=S(46,61,y);i.visible=y>3&&y<87&&!(y>44&&y<64),l.position.z=(y-21)*3.42-9-v*181;const b=Math.max(0,Or(y));o.value=1-S(0,1,b),a.forEach(({mesh:M,drop:k},z)=>{M.position.set(0,-k*(1-b),(y-24)*(.51+.41*(2-z))),M.visible=b>0});const w=(y-17-v*57)*5.39;x.forEach((M,k)=>{M.position.set(-38-k%2*6,-.98,[33,41.5,49.6,-55,-61.8][k]+w),M.rotation.z=.023*Math.sin(.44*y+k)-.047})},dispose(){s.dispose(),n.dispose()}}}const dd=`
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
`,fd=`
varying vec3 vColor;
void main(){gl_FragColor=vec4(vColor,1.);}
`;function pd(r,t){const e=et(t^1066146236),s=new xn,i=new me(1);for(const c of["position","normal"])s.setAttribute(c,i.getAttribute(c));const o=[],n=[];for(let c=0;c<664;c++){const h=c%4!==0,u=e()*H,d=.36+.54*e()+.12*Math.sin(7*u),f=(h?11.7:7.92)*d;o.push(Math.cos(u),Math.sin(u),f,(h?3.89:2.7)*(.46+.74*e())),n.push(.26*e()+(h?.19:0)*Math.abs(Math.sin(u)),(.049+.068*e())*(h?1.34:1),e(),+h)}Ut(s,"aSpray",o),Ut(s,"aFlow",n);const a=new tt({name:"Sea/StarSpray",uniforms:r,vertexShader:dd,fragmentShader:fd}),l=new J(s,a);return l.name="星屑 · 溅起的金色水冠",l.frustumCulled=!1,{mist:l,update(c){const h=r.uBreach.value.z,u=r.uFall.value.z;l.visible=h>=0&&h<2.91||u>=0&&u<1.98,s.instanceCount=[171,272,458,664][c]},dispose(){a.dispose(),i.dispose()}}}const md=`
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
}`,gd=`
${ge}
${bi}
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
}`,vd=`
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
}`,xd=`
varying vec3 vLight;
void main(){gl_FragColor=vec4(vLight,1.);}
`;function yd(r,t){const e=r.u,s=fl(r);s.root.name="星鲸 · 月前一跃";const i=s.root.getObjectByName("蓝鲸 · 体表"),o=s.root.getObjectByName("轮廓");o.visible=!1,i.layers.disable(Je);const n=new tt({name:"Sea/Cetus",vertexShader:md,fragmentShader:gd,uniforms:e});i.material=n;const a=new U;a.name="星鲸与归天的金砂";const l=new xn,c=new me(1);for(const T of["position","normal"])l.setAttribute(T,c.getAttribute(T));const h=new tt({name:"Sea/WhaleStardust",uniforms:e,vertexShader:vd,fragmentShader:xd}),u=new J(l,h);u.frustumCulled=!1,u.name="星鲸 · 金砂",a.add(s.root,u);const d=et(t^14600633),f=i.geometry.getAttribute("position"),m=2380,p=Array.from({length:m},()=>Math.floor(d()*f.count)),x=[];for(let T=0;T<m;T++)x.push(18*Math.cos(d()*H),27+32*d(),d(),6.9+5.93*d());Ut(l,"aDrift",x);const y=new Ce(new Float32Array(m*4),4);l.setAttribute("aBirth",y);const v=new R,b=new at,w=new R;let M=4.47;const k=T=>v.z-M*T*(1-.236*Math.tanh(T*.38)),z=T=>{const P=T-52,C=v.x-1.82*Math.sin(P*.36),E=k(P),I=v.y*(1-(P/6.48)**2);s.pose(X(.477+P*.047),C,E,.089),s.root.position.y=I,s.root.updateMatrixWorld(!0)};function A(){b.copy(e.uChart.value);const T=_r(b),P=e.uMoon.value,C=(T.x+35.9)/-P.x;v.copy(T).addScaledVector(P,C);const E=Math.max(.53,b.x)*C/Math.hypot(1,.362*b.y),I=X(E*.0203,1.28,2.31);v.z+=E*.153,v.y-=1.26*I,M=E*.0388,s.root.scale.setScalar(I);const D=Array.from({length:55},()=>[]);p.forEach((O,W)=>{const V=X(Math.round(27+f.getZ(O)*3.09),0,54);D[V].push(W)}),D.forEach((O,W)=>{if(!O.length)return;const V=57.25+(W-27)*.235/3.09;z(V);for(const Z of O)i.getVertexPosition(p[Z],w).applyMatrix4(i.matrixWorld),y.setXYZW(Z,w.x,Math.max(.018,w.y),w.z,V)}),y.needsUpdate=!0}return A(),{group:a,update({age:T,quality:P,ocean:C}){if(a.visible=T>=42.8&&T<72,!a.visible)return;b.equals(e.uChart.value)||A(),s.root.visible=T<=59.91,s.root.visible&&z(T),u.visible=T>=55,l.instanceCount=[413,907,1630,m][P.detail];const E=T>52,I=E?57.81:45.94,D=T-I;if(D>=0&&D<6.3){const O=k(I-52),W=v.x+(E?-1.29:1.29);e.uBreach.value.set(W,O,D,1-S(2,6.3,D)),C.ring(W,O,.92+D*2.2,.79*(1-D/6.3))}},dispose(){s.dispose(),h.dispose(),n.dispose(),c.dispose()}}}function*wd(r,t){const e=yield*_l(r.u,t),s=new U;return s.name="画家的来信 · 星月镜海",s.add(e.sky),{root:s,update({quality:i}){e.update(i.detail)},dispose(){e.dispose()}}}function*bd(r,t){const e=new U,s=r.u;e.name="星月夜";const i=yield*_l(s,t);yield;const o=yield*ud(r,t);yield;const n=hd(s,t);yield;const a=rd(s,t),l=G0(s,t);yield;const c=yd(r,t),h=pd(s,t);return e.add(i.sky,o.shore,n.group,a.mesh,l.root,c.group,h.mist),{root:e,update(u){const{age:d,quality:f}=u;i.update(f.detail),o.update(d),a.update(f.detail),l.update(u),c.update(u),h.update(f.detail)},setView(u,d,f){n.sync(f)},dispose(){for(const u of[i,o,n,a,l,c,h])u.dispose()}}}const ii=[1,2,3].map(r=>gt*r+1.394),ln=6379084,oo=2831680,Ei=12292450,Md=.966;function kd(r,t){const e=new B;for(const s of[-3.91,-2.12]){e.box([s,.745,29.2],[.144,.244,46.5],oo);for(let i=0;i<12;i++)e.rod([s,-1.83,7+4*i],[s,.826,7+4*i],.104,ln,7,_.Timber)}for(let s=0;s<114;s++){const i=6.21+s*.405;if(e.box([-2.959,.925,i],[2.12+.13*t(),.082,.393],s%3?ln:7956306,0,N,_.Timber),s%3===0)for(const o of[-2.12,-3.91])e.rod([o,.965,i],[o,.973,i],.022,oo,5)}return e.build(r,{name:"潮汐便道",outline:!1})}function Sd(r){const t=new U,e=new B,s=new B,i=new B;for(const a of ii){e.box([-1.528,2.038,a],[.087,2.219,1.304],oo),e.box([-1.58,2.04,a],[.025,2.047,1.09],11961416,0,N,_.Amber),e.box([-1.604,1.248,a],[.027,.438,1.09],9529158);for(const l of[-1,1])e.rod([-1.619,1.186,a+.606*l],[-1.619,2.347,a+.606*l],.021,Ei,7,_.Metal);s.box([-1.616,2.048,a],[.049,2.12,1.14],1909551,.016,N,_.BlackIron),s.box([-1.644,2.39,a],[.023,.819,.647],Ei),s.box([-1.658,2.39,a],[.014,.749,.591],16768904,0,N,_.Amber),s.box([-1.672,2.39,a],[.014,.76,.044],oo),s.box([-1.666,1.856,a-.397],[.04,.05,.149],Ei),i.box([-.281,0,a],[.571,.096,1.17],ln,0,N,_.Timber),i.box([-.529,.051,a],[.059,.014,1.17],Ei)}const o=s.build(r,{name:"钟楼号 · 活动门扇",outline:!1}),n=i.build(r,{name:"钟楼号 · 踏板",outline:!1});return n.position.set(-1.467,.934,0),t.add(e.build(r,{name:"钟楼号 · 门框",outline:!1}),o,n),{group:t,panels:o,ramp:n}}function Ha(r,t,e){const s=Nn(r,null,Math.floor(t()*2147483647)).group,i=e?Sd(r):void 0;s.add(kd(r,t)),s.name=(e?"对向":"本线")+" · 雾港废站";const o=e?-1:1,n=e?$:0,a=e?Math.PI:0;for(const v of i?[s,i.group]:[s])v.position.x=n,v.rotation.y=a;const l=v=>({style:v,seed:t(),scale:.884+.119*t(),activity:t()<.36?"look":t()<.46?"bow":"wait"}),c=(v,b)=>{const w=[];return()=>{if(!w.length)for(let M=0;M<b;M++)w.push(v+M);return w.splice(Math.floor(t()*w.length),1)[0]}},h=c(12,4),u=c(16,2),d=ii.flatMap((v,b)=>[0,1].map(w=>({guest:l((b+w)%2?u():h()),z:v-Tt,x:-2.72-.78*w,offset:(w?1:-1)*(.39+.23*t()),delay:.79+w*.91+t()*.27}))),f=Array.from({length:9},(v,b)=>({guest:l(b%3===1?u():h()),center:[-3.75,.62,4.4,8.72,19.14,24.2,35.33,40.61,49.92][b],x:-2.48-(b<3?.41:.88)*t(),radius:1.04+t()*.63,speed:.37+.34*t(),phase:H*t()}));let m=0,p=-1,x=0;const y=new K;return{station:s,car:i?.group,update(v,b,w,M,k,z){m=v,x=b,s.position.z=b,z?.mount(s,b,n,a);const A=z?.sample(b);if(A&&y.makeRotationY(A.yaw).setPosition(A.x-b*Math.sin(A.yaw),0,A.z-b*Math.cos(A.yaw)),!i)return;p=M,i.group.visible=k&&w>-90&&w<128,i.group.position.z=w,z?.mount(i.group,w,n,a);const T=S(.21,.84,M)*(1-S(As-.94,As-.28,M));k&&T>0&&r.u.uHarborDoor.value.set(w-ii[0],w-ii[1],w-ii[2],T),i.panels.position.z=1.139*T,i.ramp.scale.x=.004+.996*S(.03,.4,M)*(1-S(As-.38,As-.04,M))},visitors(v){const b=v.frame;v.frame=y;function w(M,k,z,A,T,P,C=0){const E=M.style<16?.061+.043*Math.sin(m*1.63+H*M.seed):0,I=.899+(Md-.899)*S(5.79,6.16,z);v.draw(M,n+o*k,I+E+C,x+o*z,A+a,0,M.activity,P,T)}for(const M of f){const k=M.phase+M.speed*m,z=Math.cos(k),A=M.center+M.radius*Math.sin(k),T=Math.PI*(1-S(-.236,.236,z))+.13*Math.sin(k*.73),P=M.radius*(2*Math.floor((k+Math.PI/2)/Math.PI)+1+Math.sin(k)*Math.sign(z));w(M.guest,M.x+.095*Math.sin(k),A,T,S(0,.51,Math.abs(z)),P)}for(const M of d){const k=p-M.delay;if(k>=2.19)continue;const z=S(0,2.19,k),A=-.86-M.x,T=Math.PI/2+Math.atan2(M.offset,A)+.27*Math.sin(m*.86+M.guest.seed*H)*(1-z);w(M.guest,M.x+A*z,M.z+M.offset*(1-z),T,S(0,.31,k)*(1-S(1.9,2.19,k)),z*Math.hypot(A,M.offset),.056*S(.38,.82,z))}v.frame=b}}}const $a=[{name:"沉桩渔港",lots:["hut","hut","wharf","hut","wharf","hut"],wall:9733497,roof:4282724},{name:"旧盐街",lots:["house","shop","flat","house","shop","house"],wall:11905433,roof:5392727},{name:"荒潮船坞",lots:["wharf","hut","wharf","shop","wharf","house"],wall:9405828,roof:3560807},{name:"退潮里",lots:["flat","shop","house","house","flat","shop"],wall:10399408,roof:6771034}],zd={house:16,hut:12,shop:8,flat:8,wharf:6};function Ad(r){const t=r.getAttribute("tint").array,e=r.getAttribute("position");for(let s=0;s<e.count;s++){const i=s*4,o=t[i+3];if(o===_.Window||o===_.Lamp||o===_.Neon||o===_.Signal){t.set([39,53,65,_.Paint],i);continue}const a=.25*t[i]+.61*t[i+1]+.14*t[i+2],l=.52+.27*Math.min(1,Math.max(0,e.getY(s)*.63));for(let c=0;c<3;c++)t[i+c]=(.54*t[i+c]+.46*a)*l}}function Td(r,t){const e=[...$a];return()=>{e.length||e.push(...$a);const[s]=e.splice(Math.floor(t()*e.length),1);return Pd(r,t,s)}}function*Pd(r,t,e){const s=new U;s.name=e.name;const i=[e.wall,e.roof,9136481,7625812,7829122,3230034,5399139],o=new B;for(let n=0;n<e.lots.length;n++){const a=e.lots[n],l=a+Math.floor(t()*zd[a]),c=Hs(l),h=Math.min(8.84,c.width),u=Math.min(7.92,c.depth),d=-.27+n*10.53+t()*.97,f=-18.1-t()*1.86,m=n===2||n===5||t()<.22,p=[h/c.width,.83+t()*.23,u/c.depth],x=new vt().add(l,[0,0,0],p,Math.PI/2,i).build(r,{name:e.name+" · "+l,shadow:!1,outline:!1});Ad(x.geometry),x.rotation.set((t()-.5)*(m?.65:.106),t()*.217-.11,(m?.48+t()*.4:t()*.156)*(n%2?1:-1)),x.position.set(f,m?-2.24-t()*1.53:.56-t()*.53,d),x.updateMatrix();const y=new K().makeRotationY(Math.PI/2).scale(new R(...p));Ae(s,l,y.premultiply(x.matrix),!0),s.add(x);for(const b of[-1,1])for(const w of[-1,1]){const M=f+b*u*.42,k=d+w*h*.42;o.rod([M,-2.3,k],[M+.12*b,m?.74+t()*1.5:.54,k],.17,5785144,8,_.Timber)}if(m)for(let b=0;b<9;b++)o.box([f+u*.45+t()*2.9,.31+t()*.73,d+(t()-.5)*6],[.144,.167,1.6+t()*3],6967622,0,[t()-.65,t()*2.86,.33],_.Timber);else{o.box([f,.188,d],[u+.47,.41,h+.32],5392196,0,[0,0,0],_.Timber);for(let b=0;b<3;b++){const w=t()*.86-.43;o.box([f+u*.5+.02,1.27+.274*b,d-.34],[.097,.177,2.378],7033158,0,[w,0,0],_.Timber)}}for(let b=0;b<9;b++)t()<.17||o.box([-11.96,.34+t()*.14,d+b*.388],[2.144,.116,.364],7692628,0,[.041,.072,t()*.13],_.Timber);const v=.96+t();o.rod([-10.87,-1.72,d],[-10.71,v,d+.26],.141,5719351,7,_.Timber),n<5&&o.tube([[-10.71,v-.14,d+.26],[-10.9,.21,d+3],[-11.4,-.16,d+6]],.034,5326142,12,5),yield}return s.add(o.build(r,{name:"倾覆桩基和旧系缆",outline:!1,shadow:!1})),s}function _d(r,t){const e=new U;e.name="没水林";const s=Array.from({length:6},(i,o)=>new vt().add("saltTree"+o).bake());for(let i=0;i<49;i++){const o=-121+i*4.96+t()*1.88,n=i%3===1,a=r.mesh(s[i%6],{name:"盐蚀枯木",outline:!1,shadow:!1});a.position.set(n?-28-t()*9:-8.88-t()*1.04,-.12-t()*.44,o),a.userData.mile=o+121,a.rotation.set((t()-.5)*.29,t()*6.28,(t()-.5)*.42);const l=.48+.58*t();a.scale.set(l,l*(.88+.46*t()),l),e.add(a)}return e}const Cd=`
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
}`,Rd=`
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
}`;function Ld(r,t){const e=new U;e.name="引路鬼火";const s=Array.from({length:Math.ceil((Us*Q+120)/3.83)},(a,l)=>({z:53-l*3.83+t()*1.49,x:[-4.1,3.9,11.44,14.77,-6.08][Math.floor(t()*5)],phase:H*t(),speed:1.47+1.8*t(),size:.079+.108*t(),lift:.64+1.27*t()})),i=new qs(1,11,9),o=[!1,!0].map(a=>{const l=new tt({uniforms:r.u,vertexShader:Cd,fragmentShader:Rd,defines:a?{HALO:1}:{},transparent:!0,depthWrite:!1,blending:a?ss:mn}),c=new ot(i,l,s.length);return c.frustumCulled=!1,c.renderOrder=a?8:7,c.instanceMatrix.setUsage(ct),e.add(c),c}),n=new K;return{group:e,update({age:a,distance:l,quality:c,amount:h}){let u=0;for(const d of s){const f=d.z+l+.46*Math.cos(a+d.phase);if(f<-48)break;if(f>49)continue;const m=d.phase+a*d.speed,p=d.x+.56*Math.sin(.72*a+d.phase),x=.5+.5*Math.cos(m),y=d.lift+.68*x*x+.27*Math.sin(.56*m),v=d.size*h*(.73+.27*Math.sin(1.73*m))*(.19+.81*S(-.88,.08,Math.sin(m*.41)));n.makeScale(v,v*1.58,v).setPosition(p,y,f);for(const b of o)b.setMatrixAt(u,n);u++}for(const[d,f]of o.entries())f.visible=u>0&&(!d||c.particles>0),f.count=u,f.instanceMatrix.needsUpdate=!0},dispose(){for(const a of o)a.material.dispose()}}}function Id(r,t){const e=nt("corsair",r,{outline:!1,shadow:!1}),s=nt("corsairFlag",r,{outline:!1,shadow:!1});s.position.set(0,15.19,-.216),e.add(s);const i=new B,o=new B;for(const u of[-1,1])i.rod([0,.149,0],[.086*u,.119,0],.031,4207409),i.rod([.104*u,.115,0],[.097*u,-.125,0],.017,4667704);for(const u of[-.145,.147])i.rod([0,u-.022,0],[0,u+.022,0],.172,4273718,8);o.rod([0,-.122,0],[0,.131,0],.131,16700533,9,_.Amber);const n=i.build(r,{outline:!1}),a=o.build(r,{outline:!1}),l=new B().box(N,[.093,.544,.319],16760683,0,N,_.Amber).build(r,{outline:!1}),c=[0,1,2,3,4].map(u=>{const d=u<2,f=(d?a:l).clone();if(d){f.position.set(u?2.37:-2.37,5.213,8.8);const m=n.clone();m.position.copy(f.position),e.add(m)}else f.position.set(2.006,3.531,5.84+1.22*(u-2));return e.add(f),{m:f,phase:t()*H}}),h=1.15*t();return{ship:e,update({age:u,travel:d,port:f,ocean:m,amount:p}){const x=-2+12.38*Math.sin(u*.169-1.14)+3.92*Math.cos(u*.084);let y=0;for(const M of f.docks){const k=x-(d-M.anchor);y=Math.max(y,S(-45,-17,k)*(1-S(73,102,k)))}const v=.5+.5*Math.cos(u*.271+.34),b=1-S(.02,.997,p);e.position.set(-13.4-18.9*y-7.45*v-58*b,.124*Math.sin(u*1.23)-7*b,x-24*b),e.rotation.set(.018*Math.cos(.81*u),-.22+.046*Math.sin(u*.29),.044*Math.sin(u*1.16),"YXZ");const w=S(.084,.71,Math.sin((u-4.71)*.88+h));for(const{m:M,phase:k}of c){const z=w*(.51+.49*Math.sin((u-21)*1.96+k));M.visible=z>.036,M.scale.setScalar(.17+.83*S(.03,.5,z))}Math.abs(e.position.z)<38&&p>.79&&(m.ring(e.position.x,e.position.z-8.35,1.6,.64),w>.04&&m.light(e.position.x+2.7,e.position.z+7.41,3.71,w))}}}function Ed(r,t){const e=nt("greyShark",r,{outline:!1,shadow:!1}),{vertexShader:s,fragmentShader:i}=r.materials.paint,o=new tt({uniforms:r.u,vertexShader:s,fragmentShader:i,defines:{PAINT:1,SHARK:1}});o.name="Sea/Mako",e.material=o;const n=new U;n.name="薄雾下的鲭鲨";const a=h=>S(-16,-6,h)*(1-S(62,72,h)),l=(h,u)=>{const d=lt(u-Zt+Y/2,Y)-Y/2,f=Math.abs(d-re),m=Math.abs(d+Y/2-re);return h=zt.lerp(h,3.27,1-S(1.28,3.81,Math.abs(d))),h=zt.lerp(h,4.91,1-S(1.51,5.1,f)),zt.lerp(h,2.74,1-S(1.42,5.78,m))},c=Array.from({length:16},(h,u)=>{const d=3.6+5.39*u+t()*2.91,f=e.clone(),m=.87+.33*t(),p=u%2===0?1:-1;f.scale.setScalar(m),n.add(f);const x=1.38+t()*.86,y=d*Q,v=u%3!==2;return{m:f,size:m,at:d,sign:p,position:y,cruise:x,phase:H*t(),inside:v,lane:v?3.47+t()*.46:10.22+t()*1.56}});return{group:n,update({age:h,distance:u,travel:d,port:f,ocean:m}){for(const p of c){const x=h-p.at,y=u-p.position-x*p.cruise*p.sign,v=.67*x+p.phase;if(p.m.visible=Math.abs(y)<48&&r.u.uIce.value<.64,!p.m.visible)continue;const b=p.cruise*p.sign;let w,M;if(p.inside){const A=T=>l(p.lane+.397*Math.sin(v+.67*T),y-d-b*T);w=A(0),M=(A(.039)-A(-.039))/.078}else{let A=-1/0;for(const P of f.docks){const C=d-P.anchor-y;if(C>=-16&&C<=72){A=C;break}}const T=16.91-p.lane;w=p.lane+T*a(A)+.72*Math.sin(v),M=.4824*Math.cos(v)+T*(a(A+.05)-a(A-.05))*10*b}p.m.position.set(w,-.688*p.size+.026*Math.sin(x*2.85),y),p.m.rotation.y=Math.atan2(-M,b);const k=Math.sin(p.m.rotation.y),z=Math.cos(p.m.rotation.y);m.ring(w-.21*k,y-.21*z,.184*p.size,.77);for(let A=0;A<3;A++){const T=(h*1.62+A/3)%1;m.ring(w+k*T*1.71,y+z*T*1.71,.156+T*.53,.53*(1-T))}}},dispose(){o.dispose()}}}function*Dd(r,t){const e=new U;e.name="雾隐亡港";const s=et(t),i=Td(r,s),o=[];for(let h=0;h<2;h++){const u=new U,d=Ha(r,s,!1);yield;const f=Ha(r,s,!0);e.add(d.station,f.station,f.car,u),yield,u.name="潮退旧岸";const m=yield*i(),p=yield*i();p.rotation.y=Math.PI,p.position.x=$+7.7,u.add(m,p),o.push({coast:u,main:d,other:f})}const n=_d(r,s);e.add(n);for(const h of n.children)Object.assign(h.userData,{waterline:h.position.y,side:h.position.x,turn:h.rotation.y});const a=Id(r,s),l=Ed(r,s),c=Ld(r,s);return e.add(a.ship,l.group,c.group),{root:e,update(h){const{age:u,travel:d,otherHead:f,port:m,ocean:p,distance:x}=h;if(!m)return;const y=S(0,.976,h.amount);for(const v of o)v.coast.visible=v.main.station.visible=v.other.station.visible=v.other.car.visible=!1;for(const[v,b]of m.docks.entries()){const w=d-b.anchor;if(Math.abs(w)>122)continue;const{coast:M,main:k,other:z}=o[v%2];M.visible=k.station.visible=z.station.visible=!0;const A=v===2||v===3;M.rotation.y=A?Math.PI:0;const T=y*(1-S(73,121,Math.abs(w)));M.position.set(A?$+7.7:0,-37*(1-T),w),k.station.position.y=z.station.position.y=-8*(1-T);for(const P of M.children)P.scale.z=v===4?-1:1,P.position.z=v===4?P.position.x?-53:53:0;p.path?.mount(M,w,A?$+7.7:0,A?Math.PI:0),k.update(u,w,0,-1,!1,p.path),z.update(u,w,f,b.boarding,h.calling===b,p.path);for(const P of[0,$])for(let C=-1;C<=6;C++){const E=w+(P?-1:1)*(5.35+C*8.504);Math.abs(E)<24&&p.ring(P+(P?2.182:-2.182),E,.24,.39)}}for(const v of n.children){const b=(x+v.userData.mile+242)%242-121;p.path?p.path.mount(v,b,v.userData.side,v.userData.turn):v.position.z=b;const M=(v.userData.side<-23?1:m.docks.reduce((k,z)=>Math.min(k,S(17,26,Math.abs(d-z.anchor-b+13))),1))*y*(1-S(34,56,Math.abs(b)));v.position.y=v.userData.waterline-13*(1-M),v.visible=M>.003}a.update(h),l.update(h),c.update(h)},visitors(h){for(const{main:u,other:d}of o)u.station.visible&&u.station.position.y>-.02&&(u.visitors(h),d.visitors(h))},dispose(){c.dispose(),l.dispose()}}}const Nd=`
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
`,Fd=`
${ge}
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
`;function Od(r){return new tt({uniforms:r,vertexShader:Nd,fragmentShader:Fd,name:"冰山 · 融蚀与透光"})}function Bd(r,t){const e=new U;e.name="帝企鹅 · 冰缘群落";const s=[],i=(x,y=!1)=>{const v=new vt().add(x).bake();if(y){v.scale(-1,1,1);const w=v.index.array;for(let M=0;M<w.length;M+=3){const k=w[M];w[M]=w[M+1],w[M+1]=k}}const b=new ot(v,r.materials.paint,x==="penguinFoot"?156:78);return b.frustumCulled=!1,b.instanceMatrix.setUsage(ct),b.name=x,b.layers.enable(Je),s.push(b),e.add(b),b},o=[i("penguin"),i("penguinYoung")],n=[i("penguinHead"),i("penguinHeadYoung")],a=[i("penguinWing",!0),i("penguinWing")],l=i("penguinFoot"),c=new pe,h=new pe,u=new K;function d(x,y,v,b,w,M,k){h.position.set(y,v,b),h.rotation.set(w,M,k,"YXZ"),h.updateMatrix(),x.setMatrixAt(x.count++,u.multiplyMatrices(c.matrix,h.matrix))}const f=8.6+t()*1.26,m=[{at:f,x:-8.7,z:-9.81,splashed:!1},{at:f+9.58,x:16.74,z:-5.57,splashed:!1}],p=Array.from({length:11},(x,y)=>{const v=y===3?m[0]:y===6?m[1]:void 0,b=v?v.z-v.at*Q:-6-(f+(y-3)*3.18)*Q,w=y%2===0,M=w?13.34+2.1*t():-9.14-4.4*t(),k=6+Math.floor(5*t()),z=w?-.44:1.22;return Array.from({length:k},(A,T)=>{const P=!!v&&T===0,C=!P&&T>1&&t()<.29,E=!v&&!C&&T===1,I=!P&&!E&&(t()<.53||!!v),D=v?w?11.26:-14.6:M;return{child:C,dive:P,water:v,slide:E,walk:I,z:b+(P?3.48:T%4*1.77-3.18+.37*t()),x:P&&v?v.x:D+Math.floor(T/4)*1.16+.31*t(),yaw:P?0:E?.19:z+t()*1.42-.71,phase:H*t(),speed:1.7+t()*.77,scale:(.96+.19*t())*(C?.594:1)}})});return{group:e,update({age:x,amount:y,distance:v,travel:b,quality:w,effects:M,ocean:k}){const z=w.flora;if(e.visible=y>.49&&z>0,!e.visible)return;const A=x<f+5.9?m[0]:m[1],T=A.z+(x-A.at)*Q;r.u.uDive.value.set(A.x,T);const P=x-A.at;!A.splashed&&P>=.78&&(w.particles>0&&P<1.61&&M.splash(A.x,T+.36,b,.41,1,-1,0,!0),A.splashed=!0),Math.abs(T)<31&&k.ringOnRail(A.x,T,1.59,.72);for(const C of s)C.count=0;for(const C of p){const E=Math.min(C.length,Math.ceil(C.length*(.46+.46*z)));for(let I=0;I<E;I++){const D=C[I],O=D.z+v;if(O<-46||O>68||D.dive&&(D.water!==A||P>1.5))continue;const W=x*D.speed*Math.PI+D.phase,V=Math.sin(W),Z=D.walk?1:D.slide?.14:.04,q=Math.max(0,P),L=D.dive?X(q):0,F=D.dive?S(-.26,.06,P):0,j=D.dive?4.08*q:D.slide?2.71*Math.tanh(O*.095):D.walk?1.24*Math.tanh(O*.057):0,G=D.dive?3.97*q-4.905*q*q-.13*(F-S(.02,.17,P)):0,st=D.yaw+.067*V*Z,rt=D.slide?-1.41+.035*V:-.064*Math.sin(.49*W)-2.66*S(0,1,L)-.3*F;c.rotation.set(rt,st,Z*.144*V+.033*Math.sin(.42*W),"YXZ"),c.scale.setScalar(D.scale),c.position.set(D.x-Math.sin(st)*j,.091+G+D.scale*(D.slide?.307:.029*Math.abs(V)*Z),O-Math.cos(st)*j),k.path?.bent&&k.path.mount(c,c.position.z,c.position.x,st),c.updateMatrix();const pt=Number(D.child);o[pt].setMatrixAt(o[pt].count++,c.matrix);const mt=.73*Math.sin(.272*W)+.26*Math.sin(.85*W),bt=.163*Math.cos(.41*W)+.27*Math.max(0,Math.cos(.72*W))**8;d(n[pt],0,.814,-.02,D.slide?1.12:bt,mt*(1-F),-.044*V);for(const xt of[-1,1]){const Ct=xt*V*Z,Nt=.136+.104*Math.cos(W*.61)+.49*F+.58*Number(D.slide);d(a[xt>0?1:0],xt*(D.child?.196:.161),.708,0,.19*Ct,.07*V,xt*Nt),d(l,.084*xt,.081+.083*Math.max(0,Ct),-.014-.128*xt*Math.cos(W)*Z,.23*Ct,-xt*.23,0)}}}for(const C of s)C.visible=C.count>0,C.visible&&(C.instanceMatrix.clearUpdateRanges(),C.instanceMatrix.addUpdateRange(0,16*C.count),C.instanceMatrix.needsUpdate=!0)}}}const no=-142,Ud=1.82;function Wd(r,t,e,s){const i=new U;i.name="冰架 · 活动断层";const o=s||e()<.46,n=8.6+e()*10.18,a=-35-n*Q;i.position.set(no,0,a);const l=Array.from({length:3},(f,m)=>{const p=new J(new vt().add("serac"+m).bake(),t);return p.name="冰柱 "+(m+1),i.add(p),p}),c=new ot(new vt().add("calf0").bake(),t,54),h=new ot(new vt().add("calf1").bake(),t,136);for(const f of[c,h])f.frustumCulled=!1,f.instanceMatrix.setUsage(ct);i.add(c,h);const u=Array.from({length:c.count+h.count},()=>({x:e(),y:e(),z:e(),dir:e()*H,delay:e()*.63})),d=new pe;return{group:i,origin:a,update(f,m,p){const x=o?f-n:-1,y=x-Ud;for(let v=0;v<3;v++){const b=Math.max(0,x-.158*v),w=S(0,.85,b),M=Math.max(0,b-.31),k=l[v];k.visible=b<3.47,k.position.set(9.38+.38*v+1.47*w+3.42*M,9.7-4.905*M*M,(v-1)*(4.038+.68*b)),k.rotation.set((v-1)*.1*b,.062*b,-.089*w-(.35+.069*v)*M*M)}y>=0&&y<5&&r.u.uCalving.value.set(no+24,a+m,y),c.count=h.count=0,x>0&&x<6.8&&u.forEach((v,b)=>{const w=b>=54,M=(w?y:x)-v.delay;if(M<0||M>4.32||w&&v.y>.49*p)return;const k=w?5.24+13*v.y:4.61*v.y,z=w?0:11.17+v.y*17.41,A=w?5.32:4.98,T=w?24:11,C=(w?.67+v.x*1.51:.63+1.44*v.x)*S(0,.17,M)*(1-S(1.68,3.74,M));if(d.position.set(T+A*M*(1.39+Math.cos(v.dir)),z+k*M-4.905*M*M,(v.z-.5)*15.86+Math.sin(v.dir)*M*7.26),d.position.y<-2.7)return;d.rotation.set(M*(1.94+v.x),v.dir+1.12*M,w?.1:v.z*5.52*M),d.scale.set(C,C*(w?1.82:.93),C),d.updateMatrix();const E=w?h:c;E.setMatrixAt(E.count++,d.matrix)});for(const v of[c,h])v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0)}}}function*Vd(r,t,e){const s=et(t),i=new U,o=new U;i.name="镜海冰原",o.name="冰蚀海岸";const n=Od(r.u),a=Wd(r,n,s,e);o.add(a.group),yield;const l=[],c=[];for(let w=0;w<4;w++)l.push(new vt().add("shelf"+w).bake()),yield;for(let w=0;w<12;w++)c.push(new vt().add("berg"+w).bake()),yield;for(let w=-9;w<=10;w++){const M=new J(l[Math.floor(s()*4)],n);if(M.position.set(no-(w===0?0:7.41*s()),0,a.origin+73*w),M.scale.set(1,w===0?1.13:.59+s()*.71,1.09),o.add(M),w%2===0){const k=new J(l[(w+12)%4],n);k.position.set(no-77,0,a.origin+79*w+27),k.scale.set(1.68,.94+s()*1.14,2.25),o.add(k)}}const h=[],u=Array.from({length:12},(w,M)=>M);for(let w=11;w>0;w--){const M=Math.floor(s()*(w+1));[u[w],u[M]]=[u[M],u[w]]}for(let w=0;w<27;w++){const M=-497+w*24+s()*9.5,k=w%3===1,z=u[w%12],A=new J(c[z],n),T=k?-19-14*s():-49-49*s(),P=k?.27+.45*s():.69+.93*s();A.position.set(T,0,M),A.rotation.y=z===4||z===5?-.44+.44*s():s()*H;const C=Math.abs(M-a.origin)<39;A.scale.set(P,P*(C?.28:.62+.68*s()),P),A.name="航道冰山",Ae(A,"berg"+z,void 0,!0),h.push({rock:A,lane:T,z:M,yaw:A.rotation.y}),o.add(A)}const d=new ot(new vt().add("calf1").bake(),n,141),f=new pe;for(let w=0;w<d.count;w++){const M=.24+1.37*s();f.rotation.set(s()*.35,s()*H,s()*.35),f.position.set(-17.8-78*s(),-.156*M,-431+s()*537),f.scale.set(M*1.32,M*.58,M*1.52),f.updateMatrix(),d.setMatrixAt(w,f.matrix)}const m=d.instanceMatrix.array.slice(),p={x:0,z:0,yaw:0,bank:0},x=new K,y=new K;let v=!1;d.frustumCulled=!1,d.instanceMatrix.setUsage(ct),o.add(d),yield;const b=Bd(r,s);return i.add(o,b.group),Xt(i),{root:i,update(w){const{distance:M,amount:k,age:z,quality:A}=w;o.position.set(0,-94*(1-S(.058,.949,k)),M),o.visible=k>.058;const T=w.ocean.path;for(const{rock:P,lane:C,z:E,yaw:I}of h){const D=E+M;P.visible=Math.abs(D)<422,P.visible&&T&&T.mount(P,D,C,I,M)}if(T?.bent){for(let P=0;P<d.count;P++){y.fromArray(m,16*P);const C=y.elements[14]+M;Math.abs(C)<431&&(T.sample(C,y.elements[12],p),y.premultiply(x.makeRotationY(p.yaw)),y.elements[12]=p.x,y.elements[14]=p.z-M),d.setMatrixAt(P,y)}d.instanceMatrix.needsUpdate=v=!0}else v&&(d.instanceMatrix.array.set(m),d.instanceMatrix.needsUpdate=!0,v=!1);a.update(z,M,A.particles),b.group.position.y=-1.65*(1-S(.53,.951,k)),b.update(w)},dispose(){n.dispose()}}}const qd={rift:G1,reef:J1,polar:Vd,harbor:Dd,starry:bd};class jd{constructor(t,e){g(this,"asset");g(this,"assembling");g(this,"frustum",new wi);g(this,"vp",new K);g(this,"warmup",[]);g(this,"mirrored",!1);g(this,"serial",-1);g(this,"kind");g(this,"detail");this.scene=t,this.palette=e}prepare(t,e="ordinary"){const s=t.predict(e),i=this.palette.u,o=t.amount,n=t.active==="harbor"?t.edge:0;i.uHarbor.value.set(S(0,3.7,n),.28*S(.05,1.58,n)*(1-S(1.58,3.92,n)));const a=t.active==="starry"?t.age:0;if(i.uHarborDoor.value.w=0,i.uStarTime.value=a,i.uFall.value.z=i.uBreach.value.z=-1,i.uGallery.value=t.letter&&t.active?S(.3,4.5,t.edge):0,t.letter){const l=t.active?t.edge:0;i.uOil.value.set(S(0,4.5,l),S(.65,5,l),S(2.1,5.7,l),S(1.1,4.8,l))}else i.uOil.value.set(S(0,4.5,a)*(1-S(86,90,a)),S(2.2,7.1,a)*(1-S(83,88,a)),S(5.25,10,a)*(1-S(80,85,a)),S(32,45,a)*(1-S(64,76,a)));if(i.uPassage.value.set(t.active==="rift"?o:0,t.active==="reef"?o:0,t.active==="polar"?o:0,0),i.uSectionZ.value=t.age*Q,i.uCalving.value.z=-1,i.uDive.value.y=900,(this.asset||this.assembling)&&(this.serial!==t.serial||t.remaining>8||s!==this.kind)&&this.dispose(),!this.asset&&t.remaining<=8){this.kind=s,this.assembling??(this.assembling=t.letter?wd(this.palette,t.seed):qd[s](this.palette,t.seed,t.preview)),this.serial=t.serial;const l=performance.now()+1.35;let c=this.assembling.next();for(;!c.done&&(t.remaining<.25||performance.now()<l);)c=this.assembling.next();if(!c.done)return;if(this.asset=c.value,this.assembling=void 0,this.detail=_e(this.asset.root),this.asset.root.visible=!1,!t.active){const h=new Set(Object.values(this.palette.materials));this.asset.root.traverse(u=>{!(u instanceof J)||Array.isArray(u.material)||h.has(u.material)||(h.add(u.material),this.warmup.push(u))})}this.scene.add(this.asset.root)}}update(t,e,s,i,o,n,a,l,c){this.asset&&(this.mirrored=t.active==="polar"||t.inPort||t.active==="starry",this.asset.root.visible=t.active==="harbor"?t.inPort:t.amount>0,this.asset.root.visible&&(this.detail?.(i.detail),this.asset.update({age:t.age,amount:t.amount,dt:a,speed:this.palette.u.uSpeed.value,otherHead:this.palette.u.uPassing.value.x,distance:this.palette.u.uSectionZ.value,travel:e,port:l,calling:c,weather:s,quality:i,ocean:o,effects:n})))}obstacles(t){const e=this.asset?.root;if(e?.visible){if(this.kind==="polar"){const s=e.getObjectByName("冰蚀海岸");if(s?.visible)for(const i of s.children)i.visible&&i.name==="航道冰山"&&Math.abs(i.position.z+s.position.z)<134&&Math.abs(i.position.x)<127&&t.push(i)}else if(this.kind==="harbor")for(const s of e.children)!s.visible||!(s instanceof U)||(s.name==="潮退旧岸"?t.push(...s.children):s.name.includes("站")&&t.push(s))}}nextMaterial(){return this.warmup.shift()}visitors(t){this.asset?.root.visible&&this.asset.visitors?.(t)}setView(t,e){!this.asset?.root.visible||!this.asset.setView||(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.asset.setView(this.frustum.setFromProjectionMatrix(this.vp),t,e))}reflect(t){if(this.mirrored||!this.asset?.root.visible)return t();const e=this.asset.root;e.visible=!1;try{t()}finally{e.visible=!0}}dispose(){this.warmup.length=0,this.assembling=void 0,this.asset&&(this.asset.dispose?.(),Bt(this.asset.root),this.asset=void 0,this.detail=void 0)}}class Hd{constructor(t){g(this,"air",new at);g(this,"target",new at);this.u=t}update(t,e,s){const i=this.u,o=i.uTime.value,n=Vo(e,s),a=n.direction*H/360,l=Math.min(22,n.speed);this.target.set(-Math.sin(a)*l,Math.cos(a)*l);const c=1+.119*Math.sin(o*.71)+.061*Math.sin(1.793*o+1.83);this.air.lerp(this.target,t<0?1:1-Math.exp(-1.17*t)),i.uWind.value.copy(this.air).multiplyScalar(c),i.uFlow.value.addScaledVector(i.uWind.value,Math.max(0,t));const h=i.uWet.value;if(e.wet>0){const u=.52+.48*e.wet,d=.39+.61*e.wet;h.x=t<0?u:Lt(h.x,u,.97,t),h.y=t<0?d:Lt(h.y,d,.44,t),i.uDrip.value=t<0?e.wet:Lt(i.uDrip.value,.24+.76*e.wet,1.3,t)}else{const u=i.uDay.value*(1-.79*i.uDeck.value),d=Math.max(0,t)*(.47+.59*u+.038*this.air.length()+1.6*e.snow);h.x=Math.max(0,h.x-d/59),h.y=Math.max(0,h.y-d/103),i.uDrip.value=Math.max(0,i.uDrip.value-d/31)}}}const $d=`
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
`,Gd=`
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
`;class Ga{constructor(t,e,s){g(this,"mesh");g(this,"matrix",new K);g(this,"tint");g(this,"index",0);this.max=e;const i=s?new yi(1,0):new me(1,0);this.tint=new Ce(new Float32Array(e*4),4),this.tint.setUsage(ct),i.setAttribute("aTint",this.tint);const o=new tt({uniforms:{uMirror:t.uMirror,uViewport:t.uViewport},vertexShader:$d,fragmentShader:Gd,transparent:!0,depthWrite:!1,defines:s?{GLOW:1}:{},blending:s?ss:mn});this.mesh=new ot(i,o,e),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ct),this.mesh.renderOrder=s?7:6,this.mesh.count=0}put(t,e,s,i,o,n,a,l,c=0,h=0){this.index>=this.max||l<.004||(this.matrix.set(i,c,0,t,0,o,0,e,0,h,n,s,0,0,0,1),this.mesh.setMatrixAt(this.index,this.matrix),this.tint.setXYZW(this.index,(a>>16)/255,(a>>8&255)/255,(a&255)/255,l),this.index++)}finish(){this.mesh.count=this.index,this.mesh.visible=this.index>0,this.index&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,16*this.index),this.mesh.instanceMatrix.needsUpdate=!0,this.tint.clearUpdateRanges(),this.tint.addUpdateRange(0,4*this.index),this.tint.needsUpdate=!0),this.index=0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Ks=[16735616,16762962,7072767,9018111,16417788,8454081,16749141],Js=et(742832),ft=Array.from({length:5120},()=>[Js(),Js(),Js(),Js(),Js()]);class Xd{constructor(t,e){g(this,"mesh");g(this,"matrix",new K);g(this,"center",new R);g(this,"anchors",[1.231,4.291,5.817,7.348,10.563,12.091,13.618]);g(this,"fans",[1.323,7.675,11.479,14.613]);g(this,"scale",new R);this.u=e;const s=new Vt,i=[],o=[],n=new me(1,0),a=n.getAttribute("position"),l=new R;for(const[h,u,d]of[[.104,1.46,.17],[1.675,1.08,.156],[-.64,.475,.123],[.935,.38,.109]])for(let f=0;f<a.count;f++)l.fromBufferAttribute(a,f),o.push(Math.abs(l.z)),l.set(l.x*.17,l.y*d,l.z*u).applyAxisAngle(Zd,h),i.push(l.x,l.y,l.z);n.dispose(),s.setAttribute("position",new Kt(i,3)),s.setAttribute("aTip",new Kt(o,1));const c=new tt({name:"Sea/SunGlints",uniforms:e,depthWrite:!1,transparent:!0,blending:ss,vertexShader:`
        ${Cn}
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
        ${ge}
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
      `});this.mesh=new ot(s,c,48),this.mesh.name="日光星芒",this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ct),this.mesh.count=0,t.add(this.mesh)}flash(t,e,s){const i=t*Math.sin(Math.PI*e)**2;i<=.007||(this.matrix.makeRotationX(s+.13*e),this.matrix.scale(this.scale.setScalar(i)),this.matrix.setPosition(this.center),this.mesh.setMatrixAt(this.mesh.count++,this.matrix))}update(t,e){const s=this.u;if(this.mesh.count=0,this.mesh.visible=s.uGlints.value>.5&&s.uSun.value.y>.03&&s.uDeck.value<.85,!!this.mesh.visible){for(let i=0;i<e.length;i++)for(let o=0;o<3;o++){const n=t+3.719*i+1.375*o,a=2.55+.346*i+.71*o,l=Math.floor(n/a),c=(n-l*a)/(.52+o*.163);if(c>=1)continue;const[h,u,d]=ft[(l*73+119*i+59*o)%ft.length];if(o===0){const f=this.anchors[Math.floor(h*this.anchors.length)];this.center.set(u<.43?1.55:1.528,u<.43?2.007:3.084,f+(d-.5)*.793)}else if(o===1)this.center.set(1.534,3.615,.45+15.2*h+c*.41);else{const f=this.fans[Math.floor(h*this.fans.length)];this.center.set(.417+.081*(Math.floor(d*7)-3),4.21,f+(c-.5)*.36)}this.center.applyMatrix4(e[i].matrix).applyMatrix4(e[i].parent.matrix),this.flash((.26+.204*u)*(1-.74*s.uPack.value),c,.41*d-.18)}if(s.uIce.value<.95&&s.uPassage.value.x<.03)for(let i=0;i<29;i++){const[o,n,a]=ft[214+i],l=t+o*4.9,c=2.1+1.51*a,h=Math.floor(l/c),u=l-h*c,d=u/(.54+n*.46);if(d>=1)continue;const[f,m,p]=ft[(h*97+i*29)%ft.length],x=i%3===0?-4.1-33*f:3.43+19*f;this.center.set(x,.056,-19.5+m*44+u*Q*s.uSpeed.value),this.flash((.137+p*.285)*(1-s.uIce.value),d,.29*o-.21)}this.mesh.visible=this.mesh.count>0,this.mesh.instanceMatrix.needsUpdate=!0}}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const Zd=new R(1,0,0);class Yd{constructor(t,e,s){g(this,"solids");g(this,"lights");g(this,"glints");g(this,"gutters",[]);g(this,"sprays",[]);g(this,"runoffDrops",[]);g(this,"bursts",[]);g(this,"launchIn",0);g(this,"time",0);g(this,"dropPoint",new R);this.u=e,this.ocean=s,this.solids=new Ga(e,9600,!1),this.lights=new Ga(e,14400,!0),this.glints=new Xd(t,e),t.add(this.solids.mesh,this.lights.mesh)}clearBursts(){this.launchIn=0,this.bursts.length=0,this.clearSplashes(),this.gutters.length=0}clearSplashes(){this.sprays.length=0,this.runoffDrops.length=0}registerEaves(t,e){this.u.uDrip.value>.003&&t.userData.eaves?.length&&e>-56&&e<68&&this.gutters.push({eaves:t.userData.eaves,z:e})}runoff(t,e){const s=this.u.uDrip.value*(1-this.u.uPack.value);if(s*t<.004)return;const i=this.u.uWind.value,o=(l,c,h,u,d,f)=>{const[m,p,x,y]=ft[d%ft.length],v=1.38+.97*p,b=this.time+m*v,w=ft[(d+Math.floor(b/v)*11)%ft.length][1],M=S(w-.16,w+.13,s*(1.36+t*.48));if(M<.015)return;const k=lt(b,v),z=Math.sqrt(Math.max(0,c-u)/4.905);if(k>z+.21)return;const A=Math.min(k,z),T=i.x*.055,P=i.y*.055+(f?2.15*this.u.uSpeed.value:0),C=l+T*A*A,E=h+P*A*A,I=.023+.017*x;if(k<z)this.solids.put(C,c-4.905*A*A,E,I,I*(1.4+3.5*A),I,14153727,.83*M,-.009*T,-.009*P);else{const D=k-z;for(const O of[-1,1])this.solids.put(C+O*D*.635,u+.023+D*(1.04-4.91*D),E+D*(y-.5),I*.83,I,I*.86,15399679,M*(1-D/.21))}},n=Math.ceil(t);for(const{eaves:l,z:c}of this.gutters)for(let h=0;h<l.length;h++){const[u,d,f,m]=l[h];for(let p=0;p<n;p++)ft[h*7+p][2]>=t-p||o(u,d,c+f+p*.071,m,h*13+p*97,!1)}const a=this.dropPoint;for(let l=0;l<e.length;l++){const c=Math.round(8*t);for(let h=0;h<c;h++){const u=118+53*l+7*h;a.set(1.536,3.574,.51+ft[u][4]*15.5).applyMatrix4(e[l].matrix).applyMatrix4(e[l].parent.matrix),o(a.x,a.y,a.z,.025,u,!0)}}}splash(t,e,s,i,o=1,n=0,a=0,l=!1){this.sprays.push({x:t,y:0,z:e,origin:s,drift:o,age:-a,direction:n,onTrack:l,color:13040383,seed:Math.floor(Math.random()*550),size:i})}shed(t,e,s,i,o,n){this.runoffDrops.push({x:t,y:e,z:s,travel:i,drift:o,age:0,vy:X(n*.29,-4,4),vx:Math.random()*1.21-.605,vz:Math.random()*1.43-.951,radius:.029+.057*Math.random()})}spray(t,e,s){if(this.runoffDrops.length){let i=0;for(const o of this.runoffDrops){const n=o.age+=t,a=o.y+o.vy*n-4.905*n*n,l=o.x+o.vx*n,c=o.z+n*o.vz+(e-o.travel)*o.drift;if(a<=.012){o.radius>.075&&s>.6&&this.ocean.ring(l,c,.18,.59);continue}if(this.runoffDrops[i++]=o,s<=0)continue;const h=o.radius;this.solids.put(l,a,c,h,h*(1+Math.abs(o.vy-9.81*n)*.29),h,15334655,.84)}this.runoffDrops.length=i}for(const i of this.sprays){i.age+=t;const o=i.age;if(o<0)continue;const n=i.z+(e-i.origin)*i.drift,a=i.onTrack?this.ocean.trackPoint(i.x,n):void 0,l=a?.x??i.x,c=a?.z??n,h=i.direction<0,u=i.direction>0,d=i.size,f=(.45+3.91*o)*d,m=(1-S(.41,2.87,o))*Math.min(1,.41+d);if(i.onTrack?this.ocean.ringOnRail(i.x,n,f,m):this.ocean.ring(l,c,f,m),h&&d>.81&&o>.118&&this.ocean.ring(l,c,f*.693,m*.69),!s)continue;if(i.direction&&o<.89){const x=Math.ceil(25*Math.min(1.5,s));for(let y=0;y<x;y++){const v=H*y/x,b=Math.cos(v),w=Math.sin(v),M=d*(h?1.95:2.51)*Math.max(0,4.71*o-5.68*o*o)*(.71+.174*Math.sin(5*v+i.seed)+.14*Math.cos(9*v)),k=(.531+(h?3.1:1.3)*o)*d,z=(.165+k*.129)*Math.min(1,d+.236);this.solids.put(l+b*k,M*.434,c+w*k,z,M*.72,z,15793151,.923*(1-S(.26,.831,o)),b*k*.361,w*k*.361)}}const p=(i.direction?143:312)*s*Math.min(1.5,d);for(let x=0;x<p;x++){const[y,v,b,w,M]=ft[x+i.seed],k=y*H,z=o-M*(h?.19:.283);if(z<0)continue;const A=.203+z*(.471+v*(h?5.341:u?3.315:4.369))*d,T=(2.741+b*8.62)*d,P=T*z-4.905*z*z;if(P<0)continue;const C=(.035+w*.124)*Math.min(1,d+.264),E=Math.cos(k),I=Math.sin(k),D=(T-9.81*z)*.051;this.solids.put(l+E*A,P,c+I*A,C,C*(1.101+Math.abs(T-9.81*z)*.241),C,w>.58?16055807:i.color,.93-z*.263,E*C*D,I*C*D)}}this.sprays=this.sprays.filter(i=>i.age<3.12)}wheelWake(t){const e=this.u.uIce.value,s=this.u.uDay.value;for(let i=0;i<492*t;i++){const[o,n,a,l,c]=ft[i+621],h=i%2?1:-1,u=i%6<2,d=Math.floor(i/6)%16,m=Math.floor(d/4)*gt+(d%4<2?1.869:12.644)+1.9*(d%2),p=(u?.48+.35*e:.33)+c*.21,x=lt(this.time/p+o,1),y=x*p,v=u?-.42+y*(3.29+n*3.17)-e*(1.3+n)*Math.sin(Math.PI*x):m+y*(4.68+n*4.2),b=h*((u?1.14:.848)+.236*a+y*(1.15+1.74*c)),w=.028+4.94*this.u.uSpeed.value*y*(p-y)*(.51+.73*l),M=u?e*(.46+.54*this.u.uPack.value):0,k=(.015+.047*a)*(u?1.23:1)*(1-.46*M),z=(1-S(.33,1,x))*(.51+.42*s),A=o<this.u.uOil.value.y,T=A?l<.49?16766284:9362175:l<M?16580095:l>.38?15138047:9234687;if(A&&x>.65&&i%3===0){const C=Math.sin(Math.PI*(x-.65)/.35);this.lights.put(b,w+.009,v,k*2.6,k*2.6,k*2.6,T,.64*C)}const P=this.ocean.trackPoint(b,v);this.solids.put((P?.x??b)+h*M*y*.48,w+M*.12,P?.z??v,k,k*(1.21+l-.62*M),k*1.51,T,z,h*k*.76,k*(1-2*x))}}passingSpray(t){const{x:e,y:s}=this.u.uPassing.value;if(s<=.012||t<=0)return;const i=this.u.uTraffic.value.x,o=this.u.uIce.value,n=e-i>3;for(let a=0;a<t*s*304;a++){const[l,c,h,u,d]=ft[1281+a],f=a%5<2,m=a%2?1:-1,p=Math.floor(a/5)%8,x=f?e:i-Math.floor(p/2)*gt-(p%2?12.64:1.87);if(x<-44||x>68)continue;const y=(f?.51+o*.21:.29)+.18*c,v=lt(this.time/y+l,1),b=v*y,w=$+m*((f?1.24:.86)+b*(1.35+1.66*u)+.16*c),M=x-b*(4.41+3.16*d)+(f?1.76*o*Math.sin(Math.PI*v):0),k=.031+s*(4.51+1.97*h)*(n?1.38:1)*b*(y-b),z=.018+.039*u,A=this.ocean.trackPoint(w,M);this.solids.put(A?.x??w,k,A?.z??M,z,z*(1.11+h),z*1.38,h>.35?16121855:9758975,(.57+.36*this.u.uDay.value)*(1-S(.27,1,v)),m*z*.67,z*(2*v-1))}}surfaceSpray(t){const e=this.u.uIce.value;if(t<=0||e>.997)return;const s=.348,i=Math.floor(this.time/s),o=this.u.uRain.value;for(let n=0;n<5;n++){const a=i-n;if(a<0)break;const l=this.time-a*s,[c,h,u,d]=ft[a*239%ft.length],f=3.25+c*17.16,m=-10.15+20.19*h+l*Q*this.u.uSpeed.value,p=.62+u*.66,x=(1-e)*(.67+.22*o)*Math.min(1,t),y=(.12+l*1.41)*p;if(this.ocean.ring(f,m,y,x*(1-S(.19,1.69,l))),l>.29&&this.ocean.ring(f,m,y-.36*p,.44*x*(1-S(.27,1.37,l))),!(l>.58))for(let v=0;v<16*t;v++){const[b,w,M,k,z]=ft[(a*61+v)%ft.length],A=l-k*.104,T=A*((1.15+1.44*w)*p-5.09*A);if(A<0||T<0)continue;const P=(.06+A*(1.1+z*.61))*p,C=.016+.038*M;this.solids.put(f+Math.cos(b*H)*P,T+.034,m+Math.sin(b*H)*P,C,C*(1.6+d),C,14023167,x*.97)}}}precipitation(t,e,s){const i=this.u.uSnow.value,o=this.u.uRain.value,n=Math.min(ft.length,Math.round((o*1944+i*968)*e)),a=this.time,l=this.u.uWind.value,c=this.u.uFlow.value,h=this.u.uPassage.value.x,u=s?133:52,d=s?207:53,f=s?111:15;for(let m=0;m<n;m++){const p=h>0&&h<1?S(0,.12,h-.88*ft[(m+241)%ft.length][0]):h,x=s?p:1-p;if(x<=0)continue;const[y,v,b,w,M]=ft[m],k=v*i>o*(1-v),z=k?.37:.73,A=lt(y*u+c.x*z,u)-(s?57:17),T=lt(b*d+t+c.y*z,d)-(s?87:15),P=lt(M*f-a*(k?1.01+w:12.915+w*5.731),f)-(s?49:0);if(k){const C=(.019+.034*w)*(s?2.64:1);this.solids.put(A+.427*Math.sin(a*1.486+v*78),P,T,C,C*.864,C,15792639,.941*x)}else{const C=S(4,25,A)*S(.819,.949,v),E=(.112+.158*w)*(1+1.28*C)*(s?2.26:1),I=(.009+.009*C)*(s?2.13:1),D=12.915+w*5.731;this.solids.put(A,P,T,I,E,I,C>.38?15990015:12051711,(.257+.274*v+.32*C)*x,-l.x*z*E/D,-(Q*this.u.uSpeed.value+l.y*z)*E/D)}}}fireflies(t,e,s){const i=(1-this.u.uDay.value)*(1-Math.max(this.u.uRain.value,this.u.uSnow.value));if(!(i<.022))for(const[o,n,a]of t){if(a<-25||a>56)continue;const l=lt(Math.round((a-s)*23)+Math.round(o*163),ft.length),c=S(-25,-13,a)*(1-S(44,56,a));for(let h=0;h<24*e;h++){const u=l+h*53,d=ft[u%ft.length],f=this.time/(1.46+d[2]*1.48)+d[0],m=f-Math.floor(f),[p,x,y,v,b]=ft[(u+193*Math.floor(f))%ft.length],w=this.time*(.87+b*.88)+24.417*y,M=.68+.32*Math.cos(4.21*w+b),k=i*c*M*S(0,.16,m)*(1-S(.79,1,m)),z=o+(p-.5)*2.68+Math.sin(w)*.594,A=n+x*1.19+.247*Math.cos(w*1.417)+.26*m,T=a+(v-.5)*2.63+.516*Math.sin(w*1.343),P=.023+.018*b,C=3.94*P;this.lights.put(z,A,T,P,P,P,b>.33?16776852:13369225,k),this.lights.put(z,A,T,C,C,C,13172578,.24*k)}}}fireworks(t,e,s){if(!e){this.launchIn=0,this.bursts.length=0;return}if(this.launchIn-=t,this.launchIn<=0){const i=1.035+Math.random()*.828,o=110+Math.random()*51;this.bursts.push({x:-Math.sin(i)*o,y:16.067+Math.random()*16.13,z:Math.cos(i)*o,age:-1.093,color:Ks[Math.floor(Math.random()*Ks.length)],seed:Math.floor(Math.random()*1100),size:6.83+Math.random()*6.616}),this.launchIn=.664+Math.random()*.942}for(const i of this.bursts){if(i.age+=t,i.age<0){const n=i.y*(1-i.age*i.age/1.2);for(let a=0;a<21;a++){const l=n-a*.276;l>0&&this.lights.put(i.x,l,i.z,.09,.17,.09,16761958,1-a/21)}continue}const o=Ks[(Ks.indexOf(i.color)+3)%Ks.length];for(let n=0;n<169*s;n++){const[a,l,c,h,u]=ft[i.seed+n],d=2*l-1,f=Math.sqrt(1-d*d),m=Math.cos(a*H)*f,p=Math.sin(a*H)*f,x=h<.237;for(let y=0;y<5;y++){const v=i.age-.055*y;if(v<0)continue;const b=i.size*(1-Math.exp(-2.14*v))*(.847+.317*c)*(x?.501:1),w=(1-S(1.023,2.041+u*.84,v))*(1-y*.191),M=(.132+.12*c)*(1.147-.105*y),k=i.x+m*b,z=i.y+d*b-1.777*v*v,A=i.z+p*b,T=x?o:i.color;this.lights.put(k,z,A,M,M,M,y===0&&u>.793?16773825:T,w),y===0&&this.lights.put(k,z,A,M*2.83,M*2.83,M*2.83,T,.396*w)}}}this.bursts=this.bursts.filter(i=>i.age<3.15)}update(t,e,s,i,o,n=[]){this.time+=t,this.glints.update(this.time,n),this.runoff(s,n),this.gutters.length=0,this.u.uPassage.value.x<1&&this.precipitation(e,s,!1),this.u.uPassage.value.x>0&&this.precipitation(e,s,!0);const a=s*(1-S(0,.04,this.u.uPassage.value.x));this.wheelWake(a*this.u.uSpeed.value),this.passingSpray(a),this.spray(t,e,s),this.surfaceSpray(a),this.u.uHarbor.value.x<.01&&this.u.uOil.value.x<.02&&this.fireflies(i,s,e),this.fireworks(t,o&&s>0,s);const l=this.u.uLit.value;if(n.length)for(const h of[-1,1])for(let u=1;u<=4;u++){const d=.084+u*.093;this.lights.put(h*1.026,1.395,-.321,d,d,d,16759892,l*.273/u)}const c=this.u.uTraffic.value;if(c.z>0)for(const h of[-1,1])for(let u=0;u<4;u++){const d=u===0?3:11;for(let f=0;f<d;f++){const m=c.x-(u===0?[12.126,13.328,14.905][f]:gt*u+1.394+f*1.363),p=$+h*(u===0?1.5:1.582),x=this.ocean.trackPoint(p,m);this.lights.put(x?.x??p,u===0?2.836:2.61,x?.z??m,.3,.81,.644,16758068,.128*c.z)}}this.solids.finish(),this.lights.finish()}dispose(){this.glints.dispose(),this.solids.dispose(),this.lights.dispose()}}const Kd=`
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
`;class Jd{constructor(t){g(this,"weather");g(this,"nextGlow",0);g(this,"glowAge",1/0);g(this,"strikeClock",0);g(this,"strikeAge",1/0);g(this,"forced",!1);g(this,"anchor",0);g(this,"point",new R);g(this,"screen",new R);g(this,"material",new tt({transparent:!0,blending:ss,depthTest:!1,depthWrite:!1,uniforms:{uHit:{value:new at},uAge:{value:0},uAspect:{value:1},uSeed:{value:0}},vertexShader:"varying vec2 vScreen; void main(){vScreen=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Kd}));g(this,"pass",new pi(this.material));this.u=t}get white(){return 1-S(.05,.158,this.strikeAge)}requestStrike(){this.forced=!0}reset(){this.forced=!1,this.weather=void 0,this.strikeClock=0,this.glowAge=this.strikeAge=1/0,this.u.uCloudFlash.value.w=0,this.u.uStrike.value.z=10}update(t,e,s,i){const o=e==="heavyRain",n=()=>o?2.2+Math.random()*4.2:8+Math.random()*13;e!==this.weather&&(this.weather=e,this.strikeClock=0,this.nextGlow=n(),this.glowAge=1/0),this.strikeAge+=t,this.glowAge+=t;const a=this.u.uCloudFlash.value;if((o||e==="moderateRain")&&(this.nextGlow-=t,this.nextGlow<=0)){this.nextGlow=n();const c=1.02+Math.random()*.73;a.set(-Math.sin(c),.13+Math.random()*.175,Math.cos(c),0),this.glowAge=0}o&&(this.strikeClock+=t,this.strikeClock>=10&&(this.strikeClock%=10,Math.random()<.2&&(this.forced=!0))),this.forced&&o&&(this.forced=!1,this.strikeAge=this.glowAge=0,this.anchor=s,this.point.set(6.5+Math.random()*5,.04,-10.5+Math.random()*6),this.material.uniforms.uSeed.value=Math.random()*533,a.set(-.98,.23,-.14,1),i.splash(this.point.x,this.point.z,s,.86)),a.w=(o?1:.7)*(1-S(.024,.31,this.glowAge)),this.u.uStrike.value.set(this.point.x,this.point.z+s-this.anchor,Math.min(this.strikeAge,10))}shake(t){const e=this.strikeAge;if(e>=.51)return;const s=(1-e/.51)**2;t.rotateX(.049*s*Math.cos(e*133)),t.rotateY(.034*s*Math.sin(e*179)),t.rotateZ(.054*s*Math.sin(e*103+.62)),t.updateMatrixWorld()}draw(t,e){if(this.strikeAge>=.45)return;const s=this.u.uStrike.value,i=this.screen.set(s.x,.04,s.y).project(e),o=this.material.uniforms;o.uHit.value.set(i.x*.5+.5,i.y*.5+.5),o.uAspect.value=e.aspect,o.uAge.value=this.strikeAge;const n=t.autoClear;t.autoClear=!1,this.pass.render(t),t.autoClear=n}dispose(){this.pass.dispose(),this.material.dispose()}}function Qd(r,t){const e=[];for(const[s,i]of[[r,0],[t,$]]){const o=[];for(const n of s.children){if(!(n instanceof J))continue;const a=n.geometry;a.boundingBox||a.computeBoundingBox();const l=a.boundingBox,c=.5*(l.min.y+l.max.y),h=Math.hypot(Y*.5*1.07+Math.max(0,-l.min.z,l.max.z-Y),4,l.max.y-c+.36)+.5,u=new Re(new R(0,c,Y*.5),h);Object.assign(n,{boundingSphere:u,frustumCulled:!0}),o.push(u)}e.push({lane:i,spheres:o})}return e}const Lo=kt+16,Xa=8,co=gs.whale.seconds,hn=-28,Cl=-17,Rl=3.7,ji=1.14,Di=r=>r.kind==="station"?Math.ceil(Ui(r.city).end):vl[r.kind];class Za{constructor(t=Math.random,e=Math.floor(t()*4294967296)){g(this,"motion",new qo);g(this,"passage");g(this,"harbor");g(this,"letter");g(this,"quietSpan");g(this,"lastStationAt",0);g(this,"lastPass",-1/0);g(this,"previousStop",!1);g(this,"destination");g(this,"scheduled");g(this,"stop",!0);g(this,"frequency",1);g(this,"fraction");g(this,"normal");g(this,"opening");g(this,"last");g(this,"nextWonder");g(this,"remaining",[]);g(this,"previousWonder","gate");g(this,"arrival");g(this,"stopping");g(this,"itinerary");this.random=t,this.itinerary=new w0(e),this.passage=new Ic(et(Math.floor(this.random()*2147483647))),this.destination=this.itinerary.next,this.fraction=t(),this.normal=t()>=.5,this.opening=this.reserve({kind:"gate"},kt),this.last=this.opening,this.nextWonder=this.last.anchor+119}get travel(){return this.motion.travel}get nextCity(){return this.destination}configure(t){this.frequency=t.stationFrequency,this.stop=t.stopAtStations,this.scheduled?.kind==="station"&&this.scheduled.city&&(this.motion.revise(this.scheduled.anchor,this.stop),this.stopping=this.motion.stopping?this.scheduled:void 0)}get platformOrbit(){const{phase:t,phaseSeconds:e}=this.motion,s=this.travel-this.lastPass,i=S(-29,2.8,s)*(1-S(9.2,39,s));if(t==="braking")return Math.max(i,S(.88,Xe-.62,e));if(t==="dwell")return 1;if(t==="departing")return 1-S(.53,Xe-.87,e);const o=this.scheduled&&!this.stopping?S(-29,2.8,this.travel-this.scheduled.anchor):0;return Math.max(o,i)}reserve(t,e){return{...t,anchor:e,radius:Di(t),seed:Math.floor(this.random()*2147483647)}}book(t){this.scheduled=t;const e=this.stop&&t.kind==="station"&&!!t.city;this.motion.book(t.anchor,e),this.stopping=e?t:void 0}clearForWhale(){const t=this.scheduled?.anchor??this.nextAnchor();return this.passage.remaining>co+2&&this.motion.phase==="cruising"&&t-this.travel>110+Q*(Rl+.2)}get futureStation(){if(this.letter||this.passage.active||this.scheduled)return;const t=this.nextAnchor();if(!(t-this.travel>355||t<this.travel||this.passage.remaining*Q<t-this.travel+215))return t}nextAnchor(){const{min:t,max:e}=Zi[this.frequency],s=t+(e-t)*this.fraction,i=this.previousStop?hi+Xe/2:0,o=this.stop&&this.normal?Kn+Tt:0;return this.lastStationAt+(s-i)*Q-o}beginLetter(t=this.travel+Kn-Tt+8.5,e=!0){t+=lt(21.5-Zt-Tt-t,Y),this.motion.book(t,!0),this.letter=new Kh(this.motion,t,e),this.passage.scheduleLetter(this.letter.timeToNight),this.quietSpan={start:t+Tt-6,end:this.letter.nightStart+(Be-4.3)*Q},this.letter.update(this.passage.remaining,0,!1)}hasLamp(t){if(!this.quietSpan)return!0;const e=this.travel-t;return e<this.quietSpan.start||e>this.quietSpan.end}glassLamps(t){const e=this.quietSpan;t.set(lt(this.travel+Zt+re,Y),e?this.travel-e.end:1,e?this.travel-e.start:0)}refresh(t){if(this.quietSpan=void 0,this.letter=void 0,this.passage.restart(),this.harbor=void 0,this.motion.reset(),this.lastPass=-1/0,this.stopping=this.scheduled=this.last=void 0,this.arrival=void 0,this.lastStationAt=this.travel,this.previousStop=!1,this.fraction=this.random(),this.normal=this.random()>=.5,this.nextWonder=this.travel+Lo+76,!!t)return this.last=this.reserve(t,this.travel+kt),t.kind==="station"?(t.city&&(this.destination=t.city),this.book(this.last)):(this.previousWonder=t.kind,this.remaining=this.remaining.filter(e=>e!==t.kind)),this.last}advance(t,e,s="ordinary",i){const o=this.motion.advance(t);this.quietSpan&&this.travel>this.quietSpan.end+6*Y&&(this.quietSpan=void 0);const n=this.passage.active;if(this.passage.update(this.motion.runningSeconds,s),this.arrival=void 0,this.letter){if(this.passage.letter){this.letter.update(this.passage.remaining,this.passage.age,!!this.passage.active);return}const y=!this.letter.replay;return this.letter=void 0,this.last=this.scheduled=this.stopping=void 0,this.lastPass=-1/0,this.previousStop=!1,this.lastStationAt=this.travel,this.nextWonder=this.travel+Lo+76,y?(this.last=this.reserve({kind:"station",city:this.destination},this.travel+kt),this.book(this.last),this.nextWonder=this.last.anchor+139,this.last):void 0}if(this.passage.inPort&&!this.harbor&&(this.harbor=new Lc(this.travel-this.passage.age*Q,this.passage.seed)),this.passage.active)return;if(n){const y=Xo(n)*Q;this.lastStationAt+=y,this.nextWonder+=y,this.harbor=void 0}if(o&&this.scheduled&&(this.arrival={slot:this.scheduled,stopped:o.stopped},this.scheduled.kind==="station"&&this.scheduled.city&&(this.destination=this.itinerary.pass(this.scheduled.city)),this.scheduled=void 0,this.lastStationAt=o.at,this.lastPass=o.stopped?-1/0:o.at,this.previousStop=o.stopped,this.fraction=this.random(),this.normal=this.random()>=.5),(this.motion.phase==="departing"||this.motion.phase==="cruising"&&!this.scheduled)&&(this.stopping=void 0),this.scheduled||e||this.motion.phase!=="cruising")return;const a=this.travel+Lo,l=this.last?this.last.anchor+this.last.radius+Xa:-1/0,c=this.nextAnchor(),h={kind:"station",city:this.normal?this.destination:null},u=this.travel+this.passage.remaining*Q,d=u-Di(h)-82-Tt-Xe*Q,f=a;if(c<=f&&f<=d){const y=Math.max(c,l+Di(h),f-t*Q);if(y>f)return;if(this.normal&&i?.()){this.beginLetter(y,!1);return}return this.last=this.reserve(h,y),this.book(this.last),this.nextWonder=y+72+this.random()*34,this.last}if(a<this.nextWonder)return;this.remaining.length||(this.remaining=Object.keys(gl));const m=c<=d?c-Xa-Di(h):1/0,p=Math.min(a-l,Math.min(u-85,m)-a),x=this.remaining.filter(y=>y!==this.previousWonder&&vl[y]<=p);if(x.length)return this.previousWonder=x[Math.floor(this.random()*x.length)],this.remaining.splice(this.remaining.indexOf(this.previousWonder),1),this.last=this.reserve({kind:this.previousWonder},a),this.nextWonder=a+117+this.random()*34,this.last}}function tf(r,t){return!t.some(e=>{if(e.kind==="station"&&!e.city)return!1;const s=r-e.anchor,i=hn-8,o=Cl+(ji-1)*Q*co+8;return s>i-e.radius&&s<o+e.radius})}class ef{constructor(t=Math.random){g(this,"demo");g(this,"previous");g(this,"whaleIn");g(this,"fireworkIn",90);g(this,"fireworkLeft",0);g(this,"rainbowLeft",0);g(this,"decisions",new Map);g(this,"ember",!1);g(this,"bow",0);g(this,"whaleAge",-1);this.random=t,this.whaleIn=30+t()*60}get preview(){return this.demo}get fireworks(){return this.fireworkLeft>0}force(t){if(this.fireworks&&(this.fireworkIn=90),this.whaleAge=-1,this.previous=void 0,this.fireworkLeft=this.rainbowLeft=this.bow=0,this.ember=!1,this.demo=void 0,!t)return;const e=gs[t],s=Ji(Date.UTC(2025,2,20,e.hour,7),0,0);this.demo={name:t,age:0,sun:s},t==="whale"&&(this.whaleIn=30+this.random()*60),t==="fireworks"&&(this.fireworkIn=90),this.stepDemo(0)}stepDemo(t){const e=this.demo;e.age+=t;const{name:s,age:i}=e,o=gs[s].seconds-i;if(o<=0){this.force();return}s==="whale"&&(this.whaleAge=i),s==="fireworks"&&(this.fireworkLeft=o),s==="rainbow"&&(this.bow=S(0,36,o)*S(0,1.25,i)),this.ember=s==="sunrise"||s==="sunset"}tick(t,e,s,i,o){if(this.demo){this.stepDemo(t);return}const n=s==="clear",a=e.phase==="night";if(this.whaleAge>=0&&(this.whaleAge+=t,this.whaleAge>co&&(this.whaleAge=-1)),this.whaleIn-=t,this.whaleIn<=0&&(this.whaleIn=30+this.random()*60,n&&o&&this.whaleAge<0&&(this.whaleAge=0)),this.fireworks?(this.fireworkLeft=n&&a?Math.max(0,this.fireworkLeft-t):0,this.fireworks||(this.fireworkIn=90)):n&&a&&(this.fireworkIn-=t,this.fireworkIn<=0&&(this.random()<.5&&(this.fireworkLeft=20),this.fireworkIn=90)),n&&e.phase==="day"&&(this.previous==="cloudy"||this.previous==="overcast"||this.previous?.endsWith("Rain"))&&(this.rainbowLeft=42),(!n||e.phase!=="day")&&(this.rainbowLeft=0),this.rainbowLeft=Math.max(0,this.rainbowLeft-t),this.bow=S(0,36,this.rainbowLeft)*S(0,2.4,42-this.rainbowLeft),this.previous=s,this.ember=!1,(e.phase==="sunset"||e.phase==="sunrise")&&s==="cloudy"){const l=i+"-"+e.phase;this.decisions.has(l)||this.decisions.set(l,this.random()<.5),this.decisions.size>16&&this.decisions.delete(this.decisions.keys().next().value),this.ember=this.decisions.get(l)}}}if(typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const r=gc(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const a of e.models)qr(a);return}const{id:s,slot:i}=e,o=[];let n;if(i.kind==="station"){const a=Nn(r,i.city,i.seed,!1),l=i.city?Oi(dl(r,i.city),o):void 0;n={id:s,model:Oi(a.group,o),shore:l,contacts:a.supports}}else{const a=yl(r,i.kind,i.seed);n={id:s,model:Oi(a.group,o),contacts:a.contacts}}t.postMessage(n,o)}}class sf{constructor(t,e,s){g(this,"scene",new hr);g(this,"palette",new vc);g(this,"guard",new x0);g(this,"obstacles",[]);g(this,"seed",la());g(this,"route",new Za(et(this.seed^286735282),this.seed));g(this,"path",new sc(this.seed));g(this,"farRail",new b0(this.palette));g(this,"highway",new aa(this.palette,this.seed));g(this,"routeSnap",!0);g(this,"weatherKind","cloudy");g(this,"events",new ef);g(this,"terrain",new jd(this.scene,this.palette));g(this,"bed",Gc(this.palette));g(this,"sky",D0(this.palette.u));g(this,"sunRays",new L0(this.palette));g(this,"shadow",new zc(this.palette.u));g(this,"windows",new Sc(this.palette.u));g(this,"field",new Hd(this.palette.u));g(this,"ink",new kc(this.palette.u));g(this,"ocean",new _0(this.palette.u,this.scene));g(this,"train",ul(this.palette,this.route.nextCity));g(this,"collection",new qh);g(this,"livery",new N0(this.train.root,this.palette));g(this,"studio");g(this,"afternoon",Ji(Date.UTC(2026,2,20,16,21),0,0));g(this,"passengers",new Al(this.palette));g(this,"crossing",new W1(this.palette,this.passengers));g(this,"traffic",this.crossing.traffic);g(this,"ghostPass",new M1(this.palette.u));g(this,"halts",[]);g(this,"platformProximity",0);g(this,"crowd",1);g(this,"wake",Hr(this.palette));g(this,"trainEffects",new Ru);g(this,"encounters",new g1(this.palette));g(this,"lastUmbrella",!1);g(this,"receding",[]);g(this,"whale",fl(this.palette));g(this,"effects",new Yd(this.scene,this.palette.u,this.ocean));g(this,"clouds");g(this,"far",Hc(this.palette));g(this,"companion",new X0(this.scene));g(this,"branch",new Yc(this.scene,this.palette));g(this,"track",$r(this.palette,12));g(this,"lamp",Gr(this.palette));g(this,"trackDetail",_e(this.track));g(this,"lampDetail",_e(this.lamp));g(this,"chunks",new Map);g(this,"marine",new Map);g(this,"sites",[]);g(this,"paintedNight",Ji(Date.UTC(2026,2,20,0,23),0,0));g(this,"density",-1);g(this,"detail",1);g(this,"farDetail",2);g(this,"seconds",0);g(this,"firstFrame",!0);g(this,"breach");g(this,"storm",new Jd(this.palette.u));g(this,"lastReflect",-1);g(this,"lastAspect",0);g(this,"worker");g(this,"boundCenter",{x:0,z:0,yaw:0,bank:0});this.onPass=t,this.clouds=new Tu(this.palette,e),this.palette.u.uRoute.value=this.path.texture;for(const i of this.track.children){const o=i.name==="悬臂总成";this.palette.railway(i,!o,o)}if(this.palette.railway(this.lamp,!1,!0),this.palette.railway(this.wake,!0,!1,!0),this.scene.add(this.farRail.group,this.highway.root),s&&typeof Worker<"u")try{this.worker=s(),this.worker.postMessage({models:Nc()}),this.worker.onmessage=i=>this.receive(i.data),this.worker.onerror=i=>{i.preventDefault(),this.stopWorker()},this.worker.onmessageerror=()=>this.stopWorker()}catch{this.stopWorker()}this.scene.add(this.sky,this.sunRays.shell,this.clouds.group,this.far.group,this.train.root,this.whale.root,this.encounters.root,this.bed,this.wake,this.trainEffects.mesh,this.passengers.rig.group,this.crossing.group),Xt(this.sky),Xt(this.far.group),Xt(this.lamp),this.addSite(this.route.opening)}get worldSeed(){return this.seed}get doubleStop(){return this.route.passage.inPort?this.traffic.portFocus:this.traffic.target!==this.route.stopping&&this.route.motion.phase!=="departing"?0:this.traffic.nearStation*(1-this.route.motion.speed)}get nextCity(){return this.route.nextCity}get passage(){return this.route.passage.active}get letter(){return this.route.letter}chooseLivery(t){return this.letter?!1:this.collection.select(t)}get previewPassage(){return this.route.passage.preview?this.passage:void 0}get preview(){return this.events.preview?.name}regenerate(t,e=la()){this.cancelPreview(),this.encounters.reset(),this.crossing.reset(),this.passengers.reset(),this.studio?.dispose(),this.studio=void 0,this.terrain.dispose(),this.halts.length=0;for(const s of this.sites)Bt(s.root);for(const{site:s}of this.receding)Bt(s.root);this.sites.length=this.receding.length=0,this.seed=e>>>0,this.route=new Za(et(this.seed^286735282),this.seed),this.path.reset(this.seed),this.highway.dispose(),this.highway=new aa(this.palette,this.seed),this.scene.add(this.highway.root),this.routeSnap=!0,this.configureJourney(t),this.breach=void 0,this.whale.hide(),this.events.force(),this.storm.reset(),this.effects.clearBursts(),this.effects.clearSplashes(),this.addSite(this.route.opening),this.train.update(Zt,this.nextCity),this.refreshClouds()}configureJourney(t){this.route.configure(t),t.trackType&&this.path.setMode(t.trackType,this.routeSnap&&!this.route.travel),this.traffic.frequency=t.trafficFrequency,this.crowd=t.crowd}refreshClouds(){this.clouds.refresh()}cancelPreview(){this.preview&&(this.events.force(),this.storm.reset(),this.breach=void 0,this.whale.hide(),this.effects.clearBursts())}trigger(t){if(this.letter){if(t.kind==="train"||t.kind==="encounter")return"画家的来信正在上演";this.studio?.dispose(),this.studio=void 0,this.route.refresh(),this.livery.update(this.collection)}if(t.kind==="train"){if(this.passage==="harbor")return"雾港的幽灵列车按班次运行";if(this.passage==="starry")return"星月夜中对向铁路已驶离视野";if(this.branch.reserved)return"对向铁路正在分流，接回后可发车";this.traffic.request(t.train);return}if(t.kind==="encounter")return this.passage?"沿途偶遇仅在普通航段出现":this.encounters.show(t.scene,this.route.travel,this.clouds,this.weatherKind)?void 0:"客机需要晴天或多云，并有可见的实体积云";if(t.kind==="auto"){this.route.passage.preview&&this.route.refresh(),this.encounters.reset(),this.crossing.reset(),this.cancelPreview();return}if((t.kind==="passage"||t.kind==="letter")&&this.cancelPreview(),t.kind==="preview"){if(this.route.passage.active&&this.route.refresh(),this.events.force(t.event),this.storm.reset(),this.breach=void 0,t.event==="lightning"&&this.storm.requestStrike(),this.effects.clearBursts(),this.whale.hide(),t.event!=="whale")return}else this.events.whaleAge>=0&&(this.events.force(),this.breach=void 0,this.effects.clearBursts(),this.whale.hide());for(const o of this.sites)o.stream&&o.root.visible&&o.weight?this.receding.push({site:o,at:this.seconds,from:o.weight}):Bt(o.root);this.sites.length=0,this.passengers.reset(),this.halts.length=0;const e=this.passage?void 0:this.traffic.selected;this.crossing.reset(),e&&t.kind==="station"&&this.traffic.request(e);let s;if(t.kind==="station"){const o=t.choice;s={kind:"station",city:o==="next"||o==="cat"?this.nextCity:o==="abandoned"||o==="umbrella"?null:o==="random"?y0():o}}else t.kind==="wonder"&&(s={kind:t.site});this.routeSnap=!0;const i=this.route.refresh(s);t.kind==="letter"&&(this.encounters.reset(),this.route.beginLetter()),t.kind==="passage"&&(this.encounters.reset(),this.route.passage.enter(t.scene)),i&&this.addSite(i,t.kind==="station"?t.choice:void 0),this.train.update(this.route.travel+Zt,this.nextCity)}configure(t,e,s){const i=e/s;if(rc(i,this.palette.u.uChart.value,this.palette.u.uMoon.value),this.palette.outlines(t.outline),this.palette.u.uViewport.value.set(Math.max(1,Math.floor(e*t.dpr)),Math.max(1,Math.floor(s*t.dpr))),this.palette.u.uDpr.value=t.dpr,this.palette.u.uPaintDetail.value=t.detail,this.detail=t.detail,this.farDetail=t.farDetail,this.train.setDetail(t.detail),this.whale.setDetail(t.detail),this.far.setDetail(t.detail,t.farDetail),this.trackDetail(t.detail),this.lampDetail(t.detail),this.palette.u.uGlints.value=Number(t.highlights),this.windows.configure(t.windowReflection,t.fullReflection),this.ink.configure(t.outline,t.inkWeight,t.antialias,t.multisample,t.detail===3),this.clouds.configure(t),this.ocean.configure(t.detail,t.fullReflection),this.shadow.resize(t.shadows),this.configureReflection(t.reflection,i),this.density!==t.flora){this.density=t.flora;for(const o of this.marine.values())Bt(o.group);this.marine.clear()}}configureReflection(t,e){const s=(this.passage==="polar"||this.passage==="starry")&&t===0?320:t;this.lastReflect===s&&this.lastAspect===e||(this.ocean.resize(s,e),this.lastReflect=s,this.lastAspect=e)}stopWorker(){this.worker?.terminate(),this.worker=void 0}addShore(t,e){t.shore=e,t.root.add(e);const s=e.getObjectByName(Nr);s instanceof ot&&(t.facade=s)}receive(t){const e=this.sites.find(n=>n.root.id===t.id);if(!e?.waiting)return;const{slot:s,root:i}=e,o=ta(t.model,this.palette);s.kind==="station"?(t.shore&&s.city&&(this.addShore(e,ta(t.shore,this.palette)),cl(o,s.city,this.palette)),e.station={group:o,city:s.city,supports:t.contacts}):e.wonder={group:o,contacts:t.contacts,update:Ca(s.kind,o,this.palette)},i.add(o),Xt(i),e.waiting=!1}buildHere(t){const{root:e,slot:s}=t;if(s.kind==="station"){const i=Nn(this.palette,s.city,s.seed);i.city&&this.addShore(t,dl(this.palette,i.city)),e.add(i.group),t.station=i}else t.wonder=yl(this.palette,s.kind,s.seed),t.wonder.update=Ca(s.kind,t.wonder.group,this.palette),e.add(t.wonder.group);Xt(e),t.waiting=!1}addSite(t,e){const s=new U,i={slot:t,root:s,phase:"approach"};if(t.kind==="station"&&(this.halts.push(t),t.city?(i.party=new Oa(t.city,t.seed,!0,e==="cat"),i.otherParty=new Oa(t.city,t.seed^6242918)):(i.umbrella=e==="umbrella"||!this.lastUmbrella&&et(t.seed^43783)()<.006,this.lastUmbrella=i.umbrella)),s.position.z=this.route.travel-t.anchor,this.scene.add(s),this.sites.push(i),this.worker&&s.position.z<-45)try{i.waiting=!0,this.worker.postMessage({id:s.id,slot:t});return}catch{this.stopWorker()}this.buildHere(i)}updateSites(t){for(let i=this.receding.length-1;i>=0;i--){const{site:o,at:n,from:a}=this.receding[i],l=S(0,1.49,this.seconds-n);this.path.mount(o.root,this.route.travel-o.slot.anchor),o.stream.coverage(a*(1-l)),l>=1&&(Bt(o.root),this.receding.splice(i,1))}const e=this.route.travel,s=this.palette.u.uPlatform.value;this.palette.u.uBeacon.value.y=999,s.set(1e3,this.route.motion.doors),this.platformProximity=0;for(let i=this.sites.length-1;i>=0;i--){const o=this.sites[i],n=e-o.slot.anchor;if(this.passage||n>kt+o.slot.radius){o.slot.kind==="station"&&(this.halts=this.halts.filter(u=>u!==o.slot)),Bt(o.root),this.sites.splice(i,1);continue}if(o.waiting&&(!this.worker||n>=-kt+8)&&this.buildHere(o),this.path.mount(o.root,n),o.station||o.slot.kind==="station"){const u=o.frame??(o.frame=new K),d=o.root.rotation.y;u.makeRotationY(d).setPosition(o.root.position.x-n*Math.sin(d),0,o.root.position.z-n*Math.cos(d))}if(o.waiting)continue;o.firstLight===void 0&&(o.firstLight=this.seconds,o.station&&(o.station.city?(o.card=hu(o.station.city,this.palette,o.shore),(o.shore??o.root).add(o.card.root),o.party?.cat&&(o.cat=uu(this.palette,o.party.cat),o.root.add(o.cat.group))):o.umbrella&&o.root.add(du(this.palette)),Xt(o.root)));const a=this.seconds-o.firstLight,l=Mi(Math.max(-n,n-o.slot.radius))*S(0,.82,a)*S(.12,3.61,this.route.passage.remaining),c=l;if(o.weight=l,o.root.visible=l>.001,!o.root.visible)continue;o.card&&(this.ocean.siteFrame(o.root,n),o.card.update(this.seconds,n,t,this.ocean),this.ocean.siteFrame()),o.cat?.update(this.seconds,n,this.route.motion.phase==="departing"&&n>=Tt-.01),o.phase==="approach"&&n>=0&&(o.phase="passing");const h=this.route.arrival;if(o.station?.city&&h?.slot===o.slot&&this.onPass(o.station.city,h.stopped),o.party&&c>.997&&this.passengers.platform(o.party,n,this.route.stopping===o.slot?this.route.motion.dwell:-1,o.frame),o.otherParty&&c>.997&&this.crossing.people.platform(o.otherParty,-n,this.traffic.target===o.slot?this.traffic.motion.dwell:-1,o.frame),o.phase==="passing"&&n>o.slot.radius&&(o.phase="departing"),o.wonder){this.ocean.siteFrame(o.root,n),o.wonder.update?.(this.seconds,n,this.ocean);for(const[u,d,f]of o.wonder.contacts)this.ocean.ring(u,n+d,f,l);this.ocean.siteFrame()}if(!(n>68+o.slot.radius)&&o.station){const u=Ui(o.station.city),d=Math.max(-n,n-u.end+12,0);if(this.platformProximity=Math.max(this.platformProximity,1-S(7,28,d)),!o.otherStation){const f=o.station.group.clone();f.name="对向 · "+o.station.group.name,f.rotation.y=Math.PI,f.position.x=$,f.getObjectByName("进城栈桥")?.removeFromParent(),o.station.city&&f.add(iu(this.palette)),f.userData.eaves&&(f.userData.eaves=f.userData.eaves.map(([m,p,x,y])=>[$-m,p,-x,y])),o.root.add(f),o.otherStation=f,o.station.city&&(o.otherView=wa(f))}if(c<.982)continue;this.effects.registerEaves(o.otherStation,n),this.effects.registerEaves(o.station.group,n),o.shore&&this.effects.registerEaves(o.shore,n);for(const[f,,m]of o.station.supports)Math.abs(n+m)<49&&this.ocean.ring(f,n+m,.161,.719),Math.abs(n-m)<49&&this.ocean.ring($-f,n-m,.161,.719);if(o.station.city){Math.abs(n)<Math.abs(s.x)&&(s.x=n),this.ocean.light(-3.286,n-7.838,2.47),this.ocean.light(-3.41,n+2.081,2.931),this.ocean.light($+3.286,n+7.838,2.47),this.ocean.light($+3.41,n-2.081,2.931);for(const f of[14.2,26,38.2,50.3,64.4])Math.abs(n+f)<37&&this.ocean.light(-4.6,n+f,2.234,.63),Math.abs(n-f)<37&&this.ocean.light($+4.6,n-f,2.234,.63)}}}}onPlatform(t,e=!1){if(this.letter&&!e){const s=t-this.letter.shoreZ;if(s>ks-1.9&&s<tn+1.9)return!0}if(this.route.harbor){const s=Ui(null);return this.route.harbor.docks.some(i=>{const o=(t-this.route.travel+i.anchor)*(e?-1:1);return o>=s.start-1.58&&o<=s.end+1.58})}for(const s of this.sites){if(!s.station)continue;const i=Ui(s.station.city),o=(t-this.route.travel+s.slot.anchor)*(e?-1:1);if(o>=i.start-1.58&&o<=i.end+1.58)return!0}return!1}marineBand(t,e,s){if(!this.density)return;const i=Math.floor((t-kt)/Y)+1,o=i+Math.ceil(2*kt/Y)+1,n=[];for(const[a,l]of this.marine)a>=i&&a<o||(n.push(l),this.marine.delete(a));for(let a=i;a<o;a++){let l=this.marine.get(a);if(!l){const h=a*7717+91;l=n.pop(),l?l.reseed(h):(l=Xc(this.palette,h,this.density),this.palette.railway(l.group,!0,!1,!0),this.scene.add(l.group)),this.marine.set(a,l)}const c=t-a*Y;if(l.stream(c,e,this.detail,this.farDetail),!!l.group.visible){l.update(this.seconds),l.curveBounds(this.path,c);for(let h=0;h<l.anchors.length;h++){const[u,d,f]=l.anchors[h];if(u<0||u>$+6&&u<$+7.9){const m=this.onPlatform(c+f,u>0);if(l.setCovered(h,m),m)continue}Math.abs(c+f)<58&&s.push([u,d,c+f])}}}for(const a of n)Bt(a.group)}rail(t){const e=this.route.travel+Zt,s=Math.floor(e/Y),i=this.palette.u.uPassage.value,o=i.x>.01?6:3,n=i.x>.01?6:4;this.farRail.update(e,s,o,n,this.branch,h=>this.route.hasLamp(h));const a=Math.max(i.y,i.z,this.palette.u.uHarbor.value.x,this.palette.u.uGallery.value),l=(1-S(0,.53,a))*(1-S(0,.036,i.x));this.marineBand(e,l,t);const c=[];for(const[h,u]of this.chunks)(h<s-o||h>=s+n)&&(c.push(u),this.chunks.delete(h));for(let h=s-o;h<s+n;h++){let u=this.chunks.get(h);if(!u&&c.length&&(u=c.pop(),this.chunks.set(h,u)),!u){const p=this.track.clone(),x=this.lamp.clone(),y=this.lamp.clone();x.rotation.y=Math.PI,x.position.set(-Mt,0,re),y.position.set(Mt,0,re);const v=this.track.clone();v.position.x=$;const b=this.lamp.clone(),w=this.lamp.clone();b.rotation.y=Math.PI,b.position.set(-Mt,0,re+Y/2),w.position.set(Mt,0,re+Y/2),v.add(b,w),p.add(x,y,v),this.scene.add(p),u={root:p,returnLine:v,bounds:Qd(p,v),left:x,right:y,inside:b,outside:w,mast:p.getObjectByName("悬臂总成"),otherMast:v.getObjectByName("悬臂总成")},this.chunks.set(h,u)}const d=e-h*Y,f=d+re;u.root.position.z=d,u.returnLine.visible=this.branch.straight(h);for(const{lane:p,spheres:x}of u.bounds){const y=this.path.sample(d+Y*.5,p,this.boundCenter);for(const v of x)v.center.set(y.x-p,v.center.y,y.z-d)}u.mast.scale.x=this.onPlatform(d)?-1:1,u.right.visible=this.route.hasLamp(f),u.left.visible=u.right.visible&&!this.onPlatform(f);const m=f+Y/2;if(this.path.mount(u.mast,d,0,0,d),this.path.mount(u.otherMast,d,$,0,d,$),this.path.mount(u.left,f,-Mt,Math.PI,d),this.path.mount(u.right,f,Mt,0,d),this.path.mount(u.inside,m,$-Mt,Math.PI,d,$),this.path.mount(u.outside,m,$+Mt,0,d,$),u.inside.visible=this.route.hasLamp(m),u.outside.visible=u.inside.visible&&!this.onPlatform(m,!0),!(d>53||d<-54)){this.ocean.ring(St*u.mast.scale.x,d,.23,.57),u.returnLine.visible&&this.ocean.ring($+St,d,.23,.57);for(const p of[-1,1])!u.returnLine.visible||!(p>0?u.outside:u.inside).visible||(this.ocean.ring($+p*Mt,m,.236,.781),this.ocean.light($+p*(Mt-1),m,2.915,.824),t.push([$+p*(Mt-.61),2.816,m]));for(const p of[-1,1])(p===-1?u.left:u.right).visible&&(this.ocean.ring(p*Mt,f,.236,.781),this.ocean.light(p*(Mt-1),f,2.915,.824),t.push([p*(Mt-.61),2.816,f]),l>.5&&t.push([p*(Mt+1.4),.677,f+3.27]))}}for(const h of c)h.root.removeFromParent()}updateWhale(){const t=this.events.whaleAge;if(t<0){this.whale.hide(),this.breach=void 0;return}this.whale.root.visible=!0;const e=this.breach??(this.breach={x:-23-Math.random()*15,z:hn+Math.random()*(Cl-hn),travel:this.route.travel-t*Q,turn:(Math.random()-.5)*.315}),s=this.route.travel-e.travel,i=e.x-s*(ji-1)*Math.tan(e.turn),o=e.z+s*ji;this.whale.pose(t/co,i,o,Math.PI-e.turn),this.whale.surface(t,this.route.travel,ji,this.effects,this.ocean)}update(t,e,s,i,o,n=null,a=NaN,l=Date.now(),c=1){this.seconds+=t;const h=this.passage==="starry",u=this.route.passage.preview,d=this.letter,f=Cc(e.phase,s.kind),m=this.route.advance(t,this.events.whaleAge>=0&&this.events.whaleAge<Rl,f,()=>!this.preview&&this.collection.draw(a,e.phase,s.kind));m&&this.addSite(m);const p=this.route.passage,x=!this.encounters.middle&&this.route.clearForWhale()&&tf(this.route.travel,this.sites.map(q=>q.slot)),y=p.active==="starry",v=this.letter;h&&!y&&(d?this.collection.completeLetter():u||this.collection.completeNight()),this.studio&&(this.studio.trip!==v||this.studio.trip.age>1.76)&&(this.studio.dispose(),this.studio=void 0),v&&!this.studio&&v.age<=1.76&&(this.studio=Y0(this.scene,this.palette,v),this.events.force(),this.effects.clearBursts(),this.storm.reset(),this.whale.hide(),this.breach=void 0),this.companion.update(t,v?0:y?p.age:p.active?0:-1,h&&!y&&!d);const b=p.predict(f)==="starry"&&p.remaining<=18;if(s=Br(p.active,s),v&&!y&&(s=Ze(s,"clear"),(v.replay||e.phase!=="day")&&(e=this.afternoon)),y){const q=v?S(Be-4.2,Be-1.77,v.age):0;if(q===0)e=this.paintedNight;else if(q<1){const L=this.paintedNight,F=zt.lerp;e={...e,x:F(L.x,e.x,q),y:F(L.y,e.y,q),z:F(L.z,e.z,q),elevation:F(L.elevation,e.elevation,q),day:F(L.day,e.day,q),twilight:e.twilight*q}}}p.active&&this.preview&&this.cancelPreview(),y?((this.events.fireworks||this.events.whaleAge>=0||this.events.bow>0)&&this.events.force(),this.effects.clearBursts()):v||this.events.tick(t,e,s.kind,i,x);const w=this.events.preview;w&&(e=w.sun,s=Ze(s,gs[w.name].sky)),this.weatherKind=s.kind;const M=this.palette.u;this.terrain.prepare(p,f),this.livery.update(this.collection,v),this.configureReflection(o.reflection,this.lastAspect);const k=M.uPassage.value;this.bed.position.y=-148*S(0,.22,k.x);const z=1-Math.max(S(0,.86,k.z),S(0,.96,M.uHarbor.value.x)),A=p.inPort;this.branch.update(this.route.travel,p,b,o.detail,v?.nightStart);const T=this.halts.map(q=>q.anchor),P=this.route.futureStation;if(P!==void 0&&T.push(P),this.route.harbor)for(const q of this.route.harbor.docks)T.push(q.anchor);const C=p.predict(f),E=y||p.active==="rift"||this.branch.root.visible,I=E||v?0:C==="starry"?S(19,31,p.remaining):C==="rift"?S(4,15,p.remaining):1;this.path.update(t,this.route.travel,T,I,this.routeSnap||E),this.routeSnap=!1,M.uBent.value=Number(this.path.bent);const D=35-10*Math.max(s.wet,s.snow);M.uMistRange.value+=(D-M.uMistRange.value)*(this.firstFrame?1:1-Math.exp(-2*t)),this.clouds.group.visible=M.uOil.value.x<.998&&M.uHarbor.value.x<.998,this.encounters.root.visible&&(p.active||v)&&this.encounters.reset(),this.encounters.root.visible=!p.active&&!v;const O=this.route.motion;M.uSpeed.value=O.speed,this.wake.visible=O.speed>.015&&k.x<.037,this.wake.scale.y=Math.max(.001,O.speed),this.wake.position.y=-.146*(1-O.speed),M.uTime.value=lt(this.seconds,86400),M.uTravel.value=lt(this.route.travel,Mn),this.route.glassLamps(M.uLampZ.value),mc(M,this.firstFrame?-1:t,e,s,this.events.ember,this.events.bow,c),this.field.update(this.firstFrame?-1:t,s,n),this.clouds.update(this.seconds,this.firstFrame?-1:t,s);const W=p.active?+(p.duration-p.age<3.87):+!v;this.highway.update(t,this.seconds,this.route.travel,a,W,this.path,o),this.firstFrame=!1,y?this.traffic.selected&&this.crossing.reset():this.traffic.advance(t,e.phase==="night",this.route.travel,this.halts,this.route.harbor,p.age,!this.branch.reserved&&!v),this.ocean.resetContacts(this.path),this.crossing.update(t,this.route.travel,Zt,this.route.nextCity,this.ocean,o,this.path),this.ocean.updateWinter(t,s.kind,this.route.travel),this.terrain.update(p,this.route.travel,s.kind,o,this.ocean,this.effects,t,this.route.harbor,this.traffic.target);for(const q of[-1,1])this.ocean.light(q*1.035,-.394,1.351);this.passengers.startFrame(this.seconds,O,this.crowd),this.crossing.people.startFrame(this.seconds,this.traffic.motion,this.crowd);const V=[];this.updateSites(V),A&&(this.platformProximity=Math.max(0,...this.route.harbor.docks.map(q=>1-S(8,37,Math.abs(this.route.travel-q.anchor)))));const Z=O.phase==="cruising"&&!this.sites.some(q=>q.slot.kind==="station"&&Math.abs(this.route.travel-q.slot.anchor)<q.slot.radius+28);if(!p.active&&!v){const q=this.events.whaleAge<0&&!this.sites.some(L=>Math.abs(this.route.travel-L.slot.anchor)<L.slot.radius+41);this.encounters.update(t,s.kind,this.route.travel,Z&&!w&&p.remaining>16,this.clouds,this.ocean,this.effects,o,{phase:e.phase,utc:l,middle:q,remaining:p.remaining,path:this.path,clearance:(L,F)=>!this.sites.some(({slot:j})=>(F||j.kind==="station")&&Math.abs(L-j.anchor)<j.radius+16),unlocked:this.collection.unlocked,starry:this.collection.selected==="starry"})}if(this.rail(V),this.train.update(this.route.travel+Zt,this.route.nextCity,t,O.speed,O.acceleration,O.doors,O.bridge,this.path),this.trainEffects.update(t,M,this.train,O,this.ocean,this.collection.selected==="starry",o.particles),this.studio?.update(this.train.shells[0],this.ocean,o.detail),this.updateWhale(),p.active&&!A?this.storm.reset():this.storm.update(t,s.kind,this.route.travel,this.effects),p.active==="rift"&&this.effects.clearSplashes(),this.far.update(this.seconds,Math.max(M.uRain.value,M.uSnow.value),z,v?.inPainting?p.edge:M.uStarTime.value),this.path.bent)for(const q of V){const L=this.path.sample(q[2],q[0]);q[0]=L.x,q[2]=L.z}this.effects.update(t,this.route.travel,w?Math.max(1,o.particles):o.particles,V,this.events.fireworks,this.train.shells)}protectCamera(t,e,s){const i=this.obstacles;i.length=0;for(const n of this.sites)!n.root.visible||n.waiting||(n.station&&i.push(n.station.group),n.otherStation&&i.push(n.otherStation),n.shore&&i.push(n.shore),n.wonder&&i.push(n.wonder.group));this.terrain.obstacles(i);const o=this.route.motion.speed*Q;this.guard.protect(t,e,s,this.path,i,this.traffic.kind?this.traffic.nose:void 0,o,this.highway.obstacle(e),o+this.traffic.motion.cruise*this.traffic.motion.speed,this.highway.clearanceHeight)}draw(t,e,s=!1){this.studio?.orient(e),this.train.setView(e,s),this.terrain.setView(e,this.livery.classic?this.train.shells:void 0),this.highway.draw(e),this.farRail.draw(e,this.path),this.crossing.draw(e),this.clouds.turn(1),this.passengers.draw(e,this.train.shells,this.route.motion,this.detail,this.crossing.riders,this.route.passage.inPort?i=>this.terrain.visitors(i):void 0);for(const i of this.sites){if(i.waiting||!i.root.visible)continue;i.station?.city&&(i.setView??(i.setView=wa(i.station.group)),i.setView(e.position.x<-3.4),i.otherView?.(e.position.x>$+3.4));const o=i.root,n=this.route.travel-i.slot.anchor,a=i.wonder?.group.position.x??-4.32,l=Math.hypot(e.position.x-o.position.x-a*Math.cos(o.rotation.y),e.position.z-o.position.z+a*Math.sin(o.rotation.y),e.position.y-3),c=Math.min(Math.max(0,-n,n-i.slot.radius),l);i.stream??(i.stream=new Qe(o)),i.stream.coverage(i.weight??1),i.stream.select(c,this.detail,this.farDetail);const h=i.facade;if(!h)continue;const u=h.instanceMatrix.count,d=h.userData.coreCount,f=31+this.farDetail*21;h.count=u-Math.round((u-d)*S(f,f+47,c))}this.sunRays.draw(t,e,this.clouds.group,this.detail),this.shadow.draw(t,this.scene),this.windows.draw(t,this.scene,e),this.terrain.reflect(()=>this.ocean.reflect(t,this.scene,e)),this.ghostPass.draw(t,e,()=>this.ink.draw(t,this.scene,e,this.terrain.nextMaterial())),this.storm.draw(t,e)}dispose(){this.stopWorker(),this.sunRays.dispose(),this.shadow.dispose(),this.windows.dispose(),this.clouds.dispose(),this.companion.dispose(),this.studio?.dispose(),this.livery.dispose(),this.branch.dispose(),this.highway.dispose(),this.path.dispose(),this.terrain.dispose(),this.encounters.dispose(),this.trainEffects.dispose(),this.whale.dispose(),this.passengers.rig.dispose(),this.crossing.dispose(),this.ghostPass.dispose(),this.ink.dispose(),this.ocean.dispose(),this.storm.dispose(),this.effects.dispose(),this.sky.material.dispose(),Bt(this.scene),this.palette.dispose()}}const of=""+new URL("01-high-sQiNuqDG.glb",import.meta.url).href,nf=""+new URL("01-low-xwQhyipY.glb",import.meta.url).href,af=""+new URL("01-medium-C164MDDx.glb",import.meta.url).href,rf=""+new URL("02-high-CZNlpzVE.glb",import.meta.url).href,lf=""+new URL("02-low-CeQEl3h5.glb",import.meta.url).href,hf=""+new URL("02-medium-CvAVmizk.glb",import.meta.url).href,cf=""+new URL("03-high-DakRADoM.glb",import.meta.url).href,uf=""+new URL("03-low-DX1QZHAD.glb",import.meta.url).href,df=""+new URL("03-medium-DGobusTy.glb",import.meta.url).href,ff=""+new URL("04-high-K6baT1u8.glb",import.meta.url).href,pf=""+new URL("04-low-B67c-yq5.glb",import.meta.url).href,mf=""+new URL("04-medium-OH21lZ64.glb",import.meta.url).href,gf=""+new URL("05-high-DtGxs_aL.glb",import.meta.url).href,vf=""+new URL("05-low-_GxGODS4.glb",import.meta.url).href,xf=""+new URL("05-medium-B1r-MDVQ.glb",import.meta.url).href,yf=""+new URL("06-high-gEWcxY6C.glb",import.meta.url).href,wf=""+new URL("06-low-BnRLqnqa.glb",import.meta.url).href,bf=""+new URL("06-medium-C4FQ6lya.glb",import.meta.url).href,Mf=""+new URL("07-high-BgXYCCkX.glb",import.meta.url).href,kf=""+new URL("07-low-DFO3KA5d.glb",import.meta.url).href,Sf=""+new URL("07-medium-DZastAPR.glb",import.meta.url).href,zf=""+new URL("08-high-DJJasAnt.glb",import.meta.url).href,Af=""+new URL("08-low-CR8oDCm7.glb",import.meta.url).href,Tf=""+new URL("08-medium-DbwUYc5G.glb",import.meta.url).href,Pf=""+new URL("09-high-BGofCKJg.glb",import.meta.url).href,_f=""+new URL("09-low-DKqwIvuz.glb",import.meta.url).href,Cf=""+new URL("09-medium-m5C4uKMy.glb",import.meta.url).href,Rf=""+new URL("10-high-mPhUyBcA.glb",import.meta.url).href,Lf=""+new URL("10-low-DZaJM_uj.glb",import.meta.url).href,If=""+new URL("10-medium-CnQjQWaE.glb",import.meta.url).href,Ef=""+new URL("11-high-DM6hUqqT.glb",import.meta.url).href,Df=""+new URL("11-low-BkTe8ji2.glb",import.meta.url).href,Nf=""+new URL("11-medium-DMPl8hgC.glb",import.meta.url).href,Ff=""+new URL("12-high-Cn1P2-WF.glb",import.meta.url).href,Of=""+new URL("12-low-C2HF77jj.glb",import.meta.url).href,Bf=""+new URL("12-medium-Zc6YXgyY.glb",import.meta.url).href,Uf=""+new URL("13-high-D_4Tf-Iu.glb",import.meta.url).href,Wf=""+new URL("13-low-kdAVqf_u.glb",import.meta.url).href,Vf=""+new URL("13-medium-Zr43qG6Q.glb",import.meta.url).href,qf=""+new URL("14-high-Dc7gB1R5.glb",import.meta.url).href,jf=""+new URL("14-low-xFC2am3F.glb",import.meta.url).href,Hf=""+new URL("14-medium-DBfMH-CE.glb",import.meta.url).href,$f=""+new URL("15-high-EFmHDNwD.glb",import.meta.url).href,Gf=""+new URL("15-low-C-DK_c4B.glb",import.meta.url).href,Xf=""+new URL("15-medium-DCNBg2yD.glb",import.meta.url).href,Zf=""+new URL("16-high-BeUszg5q.glb",import.meta.url).href,Yf=""+new URL("16-low-BV0vOIqL.glb",import.meta.url).href,Kf=""+new URL("16-medium-CT9VwxUf.glb",import.meta.url).href,Jf=""+new URL("17-high-D34nKJsM.glb",import.meta.url).href,Qf=""+new URL("17-low-BwYe1GPu.glb",import.meta.url).href,tp=""+new URL("17-medium-Djv315Oh.glb",import.meta.url).href,ep=""+new URL("18-high-B8G18Hne.glb",import.meta.url).href,sp=""+new URL("18-low-BoKWDf4k.glb",import.meta.url).href,ip=""+new URL("18-medium-Dd1qLgVW.glb",import.meta.url).href;function Ya(r,t){if(t===Zl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Oo||t===ur){let e=r.getIndex();if(e===null){const n=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)n.push(l);r.setIndex(n),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const s=e.count-2,i=[];if(t===Oo)for(let n=1;n<=s;n++)i.push(e.getX(0)),i.push(e.getX(n)),i.push(e.getX(n+1));else for(let n=0;n<s;n++)n%2===0?(i.push(e.getX(n)),i.push(e.getX(n+1)),i.push(e.getX(n+2))):(i.push(e.getX(n+2)),i.push(e.getX(n+1)),i.push(e.getX(n)));i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=r.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class op extends Yl{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hp(e)}),this.register(function(e){return new cp(e)}),this.register(function(e){return new yp(e)}),this.register(function(e){return new wp(e)}),this.register(function(e){return new bp(e)}),this.register(function(e){return new dp(e)}),this.register(function(e){return new fp(e)}),this.register(function(e){return new pp(e)}),this.register(function(e){return new mp(e)}),this.register(function(e){return new lp(e)}),this.register(function(e){return new gp(e)}),this.register(function(e){return new up(e)}),this.register(function(e){return new xp(e)}),this.register(function(e){return new vp(e)}),this.register(function(e){return new ap(e)}),this.register(function(e){return new Mp(e)}),this.register(function(e){return new kp(e)})}load(t,e,s,i){const o=this;let n;if(this.resourcePath!=="")n=this.resourcePath;else if(this.path!==""){const c=ni.extractUrlBase(t);n=ni.resolveURL(c,this.path)}else n=ni.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),o.manager.itemError(t),o.manager.itemEnd(t)},l=new dr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{o.parse(c,n,function(h){e(h),o.manager.itemEnd(t)},a)}catch(h){a(h)}},s,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,s,i){let o;const n={},a={},l=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ll){try{n[it.KHR_BINARY_GLTF]=new Sp(t)}catch(u){i&&i(u);return}o=JSON.parse(n[it.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Fp(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,n[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:n[u]=new rp;break;case it.KHR_DRACO_MESH_COMPRESSION:n[u]=new zp(o,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:n[u]=new Ap;break;case it.KHR_MESH_QUANTIZATION:n[u]=new Tp;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(n),c.setPlugins(a),c.parse(s,i)}parseAsync(t,e){const s=this;return new Promise(function(i,o){s.parse(t,e,i,o)})}}function np(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ap{constructor(t){this.parser=t,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let s=0,i=e.length;s<i;s++){const o=e[s];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const e=this.parser,s="light:"+t;let i=e.cache.get(s);if(i)return i;const o=e.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let c;const h=new Jt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fe);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ql(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Jl(h),c.distance=u;break;case"spot":c=new Kl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),be(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(s,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,s=this.parser,o=s.json.nodes[t],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return s._getNodeRef(e.cache,a,l)})}}class rp{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(t,e,s){const i=[];t.color=new Jt(1,1,1),t.opacity=1;const o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const n=o.baseColorFactor;t.color.setRGB(n[0],n[1],n[2],fe),t.opacity=n[3]}o.baseColorTexture!==void 0&&i.push(s.assignTexture(t,"map",o.baseColorTexture,li))}return Promise.all(i)}}class lp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}}class hp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&o.push(s.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&o.push(s.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(o.push(s.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const a=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new at(a,a)}return Promise.all(o)}}class cp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class up{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&o.push(s.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&o.push(s.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(o)}}class dp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[];e.sheenColor=new Jt(0,0,0),e.sheenRoughness=0,e.sheen=1;const n=i.extensions[this.name];if(n.sheenColorFactor!==void 0){const a=n.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],fe)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&o.push(s.assignTexture(e,"sheenColorMap",n.sheenColorTexture,li)),n.sheenRoughnessTexture!==void 0&&o.push(s.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(o)}}class fp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&o.push(s.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(o)}}class pp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&o.push(s.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const a=n.attenuationColor||[1,1,1];return e.attenuationColor=new Jt().setRGB(a[0],a[1],a[2],fe),Promise.all(o)}}class mp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_IOR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class gp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&o.push(s.assignTexture(e,"specularIntensityMap",n.specularTexture));const a=n.specularColorFactor||[1,1,1];return e.specularColor=new Jt().setRGB(a[0],a[1],a[2],fe),n.specularColorTexture!==void 0&&o.push(s.assignTexture(e,"specularColorMap",n.specularColorTexture,li)),Promise.all(o)}}class vp{constructor(t){this.parser=t,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&o.push(s.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(o)}}class xp{constructor(t){this.parser=t,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Le}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],n=i.extensions[this.name];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&o.push(s.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(o)}}class yp{constructor(t){this.parser=t,this.name=it.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,s=e.json,i=s.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],n=e.options.ktx2Loader;if(!n){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,n)}}class wp{constructor(t){this.parser=t,this.name=it.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,s=this.parser,i=s.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const n=o.extensions[e],a=i.images[n.source];let l=s.textureLoader;if(a.uri){const c=s.options.manager.getHandler(a.uri);c!==null&&(l=c)}return s.loadTextureImage(t,n.source,l)}}class bp{constructor(t){this.parser=t,this.name=it.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,s=this.parser,i=s.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const n=o.extensions[e],a=i.images[n.source];let l=s.textureLoader;if(a.uri){const c=s.options.manager.getHandler(a.uri);c!==null&&(l=c)}return s.loadTextureImage(t,n.source,l)}}class Mp{constructor(t){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,s=e.bufferViews[t];if(s.extensions&&s.extensions[this.name]){const i=s.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),n=this.parser.options.meshoptDecoder;if(!n||!n.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return n.decodeGltfBufferAsync?n.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):n.ready.then(function(){const f=new ArrayBuffer(h*u);return n.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class kp{constructor(t){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,s=e.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const i=e.meshes[s.mesh];for(const c of i.primitives)if(c.mode!==ae.TRIANGLES&&c.mode!==ae.TRIANGLE_STRIP&&c.mode!==ae.TRIANGLE_FAN&&c.mode!==void 0)return null;const n=s.extensions[this.name].attributes,a=[],l={};for(const c in n)a.push(this.parser.getDependency("accessor",n[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const p=new K,x=new R,y=new It,v=new R(1,1,1),b=new ot(m.geometry,m.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&y.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),b.setMatrixAt(w,p.compose(x,y,v));for(const w in l)if(w==="_COLOR_0"){const M=l[w];b.instanceColor=new Ce(M.array,M.itemSize,M.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&m.geometry.setAttribute(w,l[w]);pe.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Ll="glTF",Qs=12,Ka={JSON:1313821514,BIN:5130562};class Sp{constructor(t){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Qs),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ll)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qs,o=new DataView(t,Qs);let n=0;for(;n<i;){const a=o.getUint32(n,!0);n+=4;const l=o.getUint32(n,!0);if(n+=4,l===Ka.JSON){const c=new Uint8Array(t,Qs+n,a);this.content=s.decode(c)}else if(l===Ka.BIN){const c=Qs+n;this.body=t.slice(c,c+a)}n+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class zp{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const s=this.json,i=this.dracoLoader,o=t.extensions[this.name].bufferView,n=t.extensions[this.name].attributes,a={},l={},c={};for(const h in n){const u=cn[h]||h.toLowerCase();a[u]=n[h]}for(const h in t.attributes){const u=cn[h]||h.toLowerCase();if(n[h]!==void 0){const d=s.accessors[t.attributes[h]],f=Ns[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const p=f.attributes[m],x=l[m];x!==void 0&&(p.normalized=x)}u(f)},a,c,fe,d)})})}}class Ap{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Tp{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Il extends xh{constructor(t,e,s,i){super(t,e,s,i)}copySampleValue_(t){const e=this.resultBuffer,s=this.sampleValues,i=this.valueSize,o=t*i*3+i;for(let n=0;n!==i;n++)e[n]=s[o+n];return e}interpolate_(t,e,s,i){const o=this.resultBuffer,n=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(s-e)/h,d=u*u,f=d*u,m=t*c,p=m-c,x=-2*f+3*d,y=f-d,v=1-x,b=y-d+u;for(let w=0;w!==a;w++){const M=n[p+w+a],k=n[p+w+l]*h,z=n[m+w+a],A=n[m+w]*h;o[w]=v*M+b*k+x*z+y*A}return o}}const Pp=new It;class _p extends Il{interpolate_(t,e,s,i){const o=super.interpolate_(t,e,s,i);return Pp.fromArray(o).normalize().toArray(o),o}}const ae={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ja={9728:pr,9729:Te,9984:nh,9985:oh,9986:ih,9987:fr},Qa={33071:rh,33648:ah,10497:Gi},Io={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cn={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},je={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cp={CUBICSPLINE:void 0,LINEAR:gr,STEP:gh},Eo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Rp(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new mr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:De})),r.DefaultMaterial}function ns(r,t,e){for(const s in e.extensions)r[s]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[s]=e.extensions[s])}function be(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Lp(r,t,e){let s=!1,i=!1,o=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(s=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),s&&i&&o)break}if(!s&&!i&&!o)return Promise.resolve(r);const n=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(s){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;n.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(o){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(n),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return s&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),o&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Ip(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,s=t.weights.length;e<s;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let s=0,i=e.length;s<i;s++)r.morphTargetDictionary[e[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ep(r){let t;const e=r.extensions&&r.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Do(e.attributes):t=r.indices+":"+Do(r.attributes)+":"+r.mode,r.targets!==void 0)for(let s=0,i=r.targets.length;s<i;s++)t+=":"+Do(r.targets[s]);return t}function Do(r){let t="";const e=Object.keys(r).sort();for(let s=0,i=e.length;s<i;s++)t+=e[s]+":"+r[e[s]]+";";return t}function un(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dp(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Np=new K;class Fp{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new np,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,i=-1,o=!1,n=-1;if(typeof navigator<"u"){const a=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=s&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,n=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||o&&n<98?this.textureLoader=new th(this.options.manager):this.textureLoader=new eh(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const s=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(n){return n._markDefs&&n._markDefs()}),Promise.all(this._invokeAll(function(n){return n.beforeRoot&&n.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(n){const a={scene:n[0][i.scene||0],scenes:n[0],animations:n[1],cameras:n[2],asset:i.asset,parser:s,userData:{}};return ns(o,a,i),be(a,i),Promise.all(s._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],s=this.json.meshes||[];for(let i=0,o=e.length;i<o;i++){const n=e[i].joints;for(let a=0,l=n.length;a<l;a++)t[n[a]].isBone=!0}for(let i=0,o=t.length;i<o;i++){const n=t[i];n.mesh!==void 0&&(this._addNodeRef(this.meshCache,n.mesh),n.skin!==void 0&&(s[n.mesh].isSkinnedMesh=!0)),n.camera!==void 0&&this._addNodeRef(this.cameraCache,n.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,s){if(t.refs[e]<=1)return s;const i=s.clone(),o=(n,a)=>{const l=this.associations.get(n);l!=null&&this.associations.set(a,l);for(const[c,h]of n.children.entries())o(h,a.children[c])};return o(s,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let s=0;s<e.length;s++){const i=t(e[s]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const s=[];for(let i=0;i<e.length;i++){const o=t(e[i]);o&&s.push(o)}return s}getDependency(t,e){const s=t+":"+e;let i=this.cache.get(s);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(s,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const s=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(o,n){return s.getDependency(t,n)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],s=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,n){s.load(ni.resolveURL(e.uri,i.path),o,void 0,function(){n(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(s){const i=e.byteLength||0,o=e.byteOffset||0;return s.slice(o,o+i)})}loadAccessor(t){const e=this,s=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const n=Io[i.type],a=Ns[i.componentType],l=i.normalized===!0,c=new a(i.count*n);return Promise.resolve(new ht(c,n,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(n){const a=n[0],l=Io[i.type],c=Ns[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let p,x;if(f&&f!==u){const y=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+y+":"+i.count;let b=e.cache.get(v);b||(p=new c(a,y*f,i.count*f/h),b=new sh(p,f/h),e.cache.add(v,b)),x=new vh(b,l,d%f/h,m)}else a===null?p=new c(i.count*l):p=new c(a,d,i.count*l),x=new ht(p,l,m);if(i.sparse!==void 0){const y=Io.SCALAR,v=Ns[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,M=new v(n[1],b,i.sparse.count*y),k=new c(n[2],w,i.sparse.count*l);a!==null&&(x=new ht(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let z=0,A=M.length;z<A;z++){const T=M[z];if(x.setX(T,k[z*l]),l>=2&&x.setY(T,k[z*l+1]),l>=3&&x.setZ(T,k[z*l+2]),l>=4&&x.setW(T,k[z*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(t){const e=this.json,s=this.options,o=e.textures[t].source,n=e.images[o];let a=this.textureLoader;if(n.uri){const l=s.manager.getHandler(n.uri);l!==null&&(a=l)}return this.loadTextureImage(t,o,a)}loadTextureImage(t,e,s){const i=this,o=this.json,n=o.textures[t],a=o.images[e],l=(a.uri||a.bufferView)+":"+n.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,s).then(function(h){h.flipY=!1,h.name=n.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(o.samplers||{})[n.sampler]||{};return h.magFilter=Ja[d.magFilter]||Te,h.minFilter=Ja[d.minFilter]||fr,h.wrapS=Qa[d.wrapS]||Gi,h.wrapT=Qa[d.wrapT]||Gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pr&&h.minFilter!==Te,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const s=this,i=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const n=i.images[t],a=self.URL||self.webkitURL;let l=n.uri||"",c=!1;if(n.bufferView!==void 0)l=s.getDependency("bufferView",n.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:n.mimeType});return l=a.createObjectURL(d),l});else if(n.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(p){const x=new qn(p);x.needsUpdate=!0,d(x)}),e.load(ni.resolveURL(u,o.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),be(u,n),u.userData.mimeType=n.mimeType||Dp(n.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,s,i){const o=this;return this.getDependency("texture",s.index).then(function(n){if(!n)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(n=n.clone(),n.channel=s.texCoord),o.extensions[it.KHR_TEXTURE_TRANSFORM]){const a=s.extensions!==void 0?s.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(n);n=o.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(n,a),o.associations.set(n,l)}}return i!==void 0&&(n.colorSpace=i),t[e]=n,n})}assignFinalMaterial(t){const e=t.geometry;let s=t.material;const i=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,n=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+s.uuid;let l=this.cache.get(a);l||(l=new lh,oi.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,l.sizeAttenuation=!1,this.cache.add(a,l)),s=l}else if(t.isLine){const a="LineBasicMaterial:"+s.uuid;let l=this.cache.get(a);l||(l=new hh,oi.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,this.cache.add(a,l)),s=l}if(i||o||n){let a="ClonedMaterial:"+s.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),n&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=s.clone(),o&&(l.vertexColors=!0),n&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(s))),s=l}t.material=s}getMaterialType(){return mr}loadMaterial(t){const e=this,s=this.json,i=this.extensions,o=s.materials[t];let n;const a={},l=o.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const u=i[it.KHR_MATERIALS_UNLIT];n=u.getMaterialType(),c.push(u.extendParams(a,o,e))}else{const u=o.pbrMetallicRoughness||{};if(a.color=new Jt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],fe),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,li)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),n=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}o.doubleSided===!0&&(a.side=Wt);const h=o.alphaMode||Eo.OPAQUE;if(h===Eo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Eo.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&n!==Yt&&(c.push(e.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new at(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&n!==Yt&&(c.push(e.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&n!==Yt){const u=o.emissiveFactor;a.emissive=new Jt().setRGB(u[0],u[1],u[2],fe)}return o.emissiveTexture!==void 0&&n!==Yt&&c.push(e.assignTexture(a,"emissiveMap",o.emissiveTexture,li)),Promise.all(c).then(function(){const u=new n(a);return o.name&&(u.name=o.name),be(u,o),e.associations.set(u,{materials:t}),o.extensions&&ns(i,u,o),u})}createUniqueName(t){const e=ch.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,s=this.extensions,i=this.primitiveCache;function o(a){return s[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return tr(l,a,e)})}const n=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Ep(c),u=i[h];if(u)n.push(u.promise);else{let d;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=tr(new Vt,c,e),i[h]={primitive:c,promise:d},n.push(d)}}return Promise.all(n)}loadMesh(t){const e=this,s=this.json,i=this.extensions,o=s.meshes[t],n=o.primitives,a=[];for(let l=0,c=n.length;l<c;l++){const h=n[l].material===void 0?Rp(this.cache):this.getDependency("material",n[l].material);a.push(h)}return a.push(e.loadGeometries(n)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const p=h[f],x=n[f];let y;const v=c[f];if(x.mode===ae.TRIANGLES||x.mode===ae.TRIANGLE_STRIP||x.mode===ae.TRIANGLE_FAN||x.mode===void 0)y=o.isSkinnedMesh===!0?new bn(p,v):new J(p,v),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),x.mode===ae.TRIANGLE_STRIP?y.geometry=Ya(y.geometry,ur):x.mode===ae.TRIANGLE_FAN&&(y.geometry=Ya(y.geometry,Oo));else if(x.mode===ae.LINES)y=new uh(p,v);else if(x.mode===ae.LINE_STRIP)y=new dh(p,v);else if(x.mode===ae.LINE_LOOP)y=new fh(p,v);else if(x.mode===ae.POINTS)y=new ph(p,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(y.geometry.morphAttributes).length>0&&Ip(y,o),y.name=e.createUniqueName(o.name||"mesh_"+t),be(y,o),x.extensions&&ns(i,y,x),e.assignFinalMaterial(y),u.push(y)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return o.extensions&&ns(i,u[0],o),u[0];const d=new U;o.extensions&&ns(i,d,o),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e;const s=this.json.cameras[t],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?e=new js(zt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(e=new pn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(e.name=this.createUniqueName(s.name)),be(e,s),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],s=[];for(let i=0,o=e.joints.length;i<o;i++)s.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",e.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){const o=i.pop(),n=i,a=[],l=[];for(let c=0,h=n.length;c<h;c++){const u=n[c];if(u){a.push(u);const d=new K;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new wn(a,l)})}loadAnimation(t){const e=this.json,s=this,i=e.animations[t],o=i.name?i.name:"animation_"+t,n=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],p=f.target,x=p.node,y=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;p.node!==void 0&&(n.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",y)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(p))}return Promise.all([Promise.all(n),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],p=u[3],x=u[4],y=[];for(let b=0,w=d.length;b<w;b++){const M=d[b],k=f[b],z=m[b],A=p[b],T=x[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const P=s._createAnimationTracks(M,k,z,A,T);if(P)for(let C=0;C<P.length;C++)y.push(P[C])}const v=new mh(o,void 0,y);return be(v,i),v})}createNodeMesh(t){const e=this.json,s=this,i=e.nodes[t];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(o){const n=s._getNodeRef(s.meshCache,i.mesh,o);return i.weights!==void 0&&n.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),n})}loadNode(t){const e=this.json,s=this,i=e.nodes[t],o=s._loadNodeShallow(t),n=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)n.push(s.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([o,Promise.all(n),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Np)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,s=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=e.nodes[t],n=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new yn:c.length>1?h=new U:c.length===1?h=c[0]:h=new pe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=n),be(h,o),o.extensions&&ns(s,h,o),o.matrix!==void 0){const u=new K;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(o.mesh!==void 0&&i.meshCache.refs[o.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,s=this.json.scenes[t],i=this,o=new U;s.name&&(o.name=i.createUniqueName(s.name)),be(o,s),s.extensions&&ns(e,o,s);const n=s.nodes||[],a=[];for(let l=0,c=n.length;l<c;l++)a.push(i.getDependency("node",n[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof oi||d instanceof qn)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(o),o})}_createAnimationTracks(t,e,s,i,o){const n=[],a=t.name?t.name:t.uuid,l=[];je[o.path]===je.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(je[o.path]){case je.weights:c=Hn;break;case je.rotation:c=$n;break;case je.translation:case je.scale:c=jn;break;default:switch(s.itemSize){case 1:c=Hn;break;case 2:case 3:default:c=jn;break}break}const h=i.interpolation!==void 0?Cp[i.interpolation]:gr,u=this._getArrayFromAccessor(s);for(let d=0,f=l.length;d<f;d++){const m=new c(l[d]+"."+je[o.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),n.push(m)}return n}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const s=un(e.constructor),i=new Float32Array(e.length);for(let o=0,n=e.length;o<n;o++)i[o]=e[o]*s;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){const i=this instanceof $n?_p:Il;return new i(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Op(r,t,e){const s=t.attributes,i=new ms;if(s.POSITION!==void 0){const a=e.json.accessors[s.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=un(Ns[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const a=new R,l=new R;for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const p=un(Ns[d.componentType]);l.multiplyScalar(p)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const n=new Re;i.getCenter(n.center),n.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=n}function tr(r,t,e){const s=t.attributes,i=[];function o(n,a){return e.getDependency("accessor",n).then(function(l){r.setAttribute(a,l)})}for(const n in s){const a=cn[n]||n.toLowerCase();a in r.attributes||i.push(o(s[n],a))}if(t.indices!==void 0&&!r.index){const n=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(n)}return Gn.workingColorSpace!==fe&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Gn.workingColorSpace}" not supported.`),be(r,t),Op(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Lp(r,t.targets,e):r})}const Bp=Object.assign({"../assets/clouds/01-high.glb":of,"../assets/clouds/01-low.glb":nf,"../assets/clouds/01-medium.glb":af,"../assets/clouds/02-high.glb":rf,"../assets/clouds/02-low.glb":lf,"../assets/clouds/02-medium.glb":hf,"../assets/clouds/03-high.glb":cf,"../assets/clouds/03-low.glb":uf,"../assets/clouds/03-medium.glb":df,"../assets/clouds/04-high.glb":ff,"../assets/clouds/04-low.glb":pf,"../assets/clouds/04-medium.glb":mf,"../assets/clouds/05-high.glb":gf,"../assets/clouds/05-low.glb":vf,"../assets/clouds/05-medium.glb":xf,"../assets/clouds/06-high.glb":yf,"../assets/clouds/06-low.glb":wf,"../assets/clouds/06-medium.glb":bf,"../assets/clouds/07-high.glb":Mf,"../assets/clouds/07-low.glb":kf,"../assets/clouds/07-medium.glb":Sf,"../assets/clouds/08-high.glb":zf,"../assets/clouds/08-low.glb":Af,"../assets/clouds/08-medium.glb":Tf,"../assets/clouds/09-high.glb":Pf,"../assets/clouds/09-low.glb":_f,"../assets/clouds/09-medium.glb":Cf,"../assets/clouds/10-high.glb":Rf,"../assets/clouds/10-low.glb":Lf,"../assets/clouds/10-medium.glb":If,"../assets/clouds/11-high.glb":Ef,"../assets/clouds/11-low.glb":Df,"../assets/clouds/11-medium.glb":Nf,"../assets/clouds/12-high.glb":Ff,"../assets/clouds/12-low.glb":Of,"../assets/clouds/12-medium.glb":Bf,"../assets/clouds/13-high.glb":Uf,"../assets/clouds/13-low.glb":Wf,"../assets/clouds/13-medium.glb":Vf,"../assets/clouds/14-high.glb":qf,"../assets/clouds/14-low.glb":jf,"../assets/clouds/14-medium.glb":Hf,"../assets/clouds/15-high.glb":$f,"../assets/clouds/15-low.glb":Gf,"../assets/clouds/15-medium.glb":Xf,"../assets/clouds/16-high.glb":Zf,"../assets/clouds/16-low.glb":Yf,"../assets/clouds/16-medium.glb":Kf,"../assets/clouds/17-high.glb":Jf,"../assets/clouds/17-low.glb":Qf,"../assets/clouds/17-medium.glb":tp,"../assets/clouds/18-high.glb":ep,"../assets/clouds/18-low.glb":sp,"../assets/clouds/18-medium.glb":ip}),Up=new op;function Wp(r){const t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<e.length;o++)e[o]=t.charCodeAt(o);const s=Math.sqrt(e.length),i=new lo(e,s,s,yh);return i.minFilter=i.magFilter=Te,i.wrapS=i.wrapT=Gi,i.needsUpdate=!0,i}async function Vp(r,t,e){const s=String(r).padStart(2,"0")+"-"+t+".glb",i=Bp["../assets/clouds/"+s];if(!i)throw new Error("缺少云模型 "+s);const o=await fetch(i,{signal:e});if(!o.ok)throw new Error(s+" HTTP "+o.status);const a=(await Up.parseAsync(await o.arrayBuffer(),"")).scene.children[0];if(!(a instanceof J))throw new Error("云模型中缺少曲面 "+s);for(const d of[a.material].flat())d.dispose();const l=a.geometry,c=l.getAttribute("_paint");if(!(c instanceof ht)||!(c.array instanceof Uint8Array)||c.itemSize!==4)throw l.dispose(),new Error("云模型中缺少笔触通道 "+s);const h=r>=17?_.Cirrus:r>=15?_.Cloudlet:_.Paint;for(let d=0;d<c.array.length;d+=4)c.array[d+1]=r-1,c.array[d+3]=h;l.deleteAttribute("_paint"),l.setAttribute("tint",c);const u=a.userData.shadow;return{geometry:l,name:a.name,shadow:u?Wp(u):void 0}}const El=`var Vo=Object.defineProperty;var qo=(fe,qt,Ie)=>qt in fe?Vo(fe,qt,{enumerable:!0,configurable:!0,writable:!0,value:Ie}):fe[qt]=Ie;var _s=(fe,qt,Ie)=>qo(fe,typeof qt!="symbol"?qt+"":qt,Ie);(function(){"use strict";const Mt="srgb",Ts="srgb-linear",ks="linear",Ei="srgb";class ei{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const n=s.indexOf(e);n!==-1&&s.splice(n,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let n=0,r=s.length;n<r;n++)s[n].call(this,t);t.target=null}}}const at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];function de(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(at[a&255]+at[a>>8&255]+at[a>>16&255]+at[a>>24&255]+"-"+at[t&255]+at[t>>8&255]+"-"+at[t>>16&15|64]+at[t>>24&255]+"-"+at[e&63|128]+at[e>>8&255]+"-"+at[e>>16&255]+at[e>>24&255]+at[i&255]+at[i>>8&255]+at[i>>16&255]+at[i>>24&255]).toLowerCase()}function W(a,t,e){return Math.max(t,Math.min(e,a))}function Bn(a,t){return(a%t+t)%t}function Ii(a,t,e){return(1-e)*a+e*t}function Be(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function lt(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class F{constructor(t=0,e=0){F.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=W(this.x,t.x,e.x),this.y=W(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=W(this.x,t,e),this.y=W(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(W(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(W(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*i-r*s+t.x,this.y=n*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,n,r,o){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3];const d=n[r+0],f=n[r+1],p=n[r+2],m=n[r+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==d||h!==f||c!==p){let y=1-o;const g=l*d+h*f+c*p+u*m,b=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const S=Math.sqrt(v),M=Math.atan2(S,g*b);y=Math.sin(y*M)/S,o=Math.sin(o*M)/S}const w=o*b;if(l=l*y+d*w,h=h*y+f*w,c=c*y+p*w,u=u*y+m*w,y===1-o){const S=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=S,h*=S,c*=S,u*=S}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,n,r){const o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=n[r],d=n[r+1],f=n[r+2],p=n[r+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,n=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),u=o(n/2),d=l(i/2),f=l(s/2),p=l(n/2);switch(r){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],n=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(n-h)*f,this._z=(r-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(n+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(n-h)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(r-s)/f,this._x=(n+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(W(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,n=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+r*o+s*h-n*l,this._y=s*c+r*l+n*o-i*h,this._z=n*c+r*h+i*l-s*o,this._w=r*c-i*o-s*l-n*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,n=this._z,r=this._w;let o=r*t._w+i*t._x+s*t._y+n*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=n,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*n+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(t=0,e=0,i=0){x.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ps.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ps.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,n=t.elements,r=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*r,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*r,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,n=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*s-o*i),c=2*(o*e-n*s),u=2*(n*i-r*e);return this.x=e+l*h+r*u-o*c,this.y=i+l*c+o*h-n*u,this.z=s+l*u+n*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=W(this.x,t.x,e.x),this.y=W(this.y,t.y,e.y),this.z=W(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=W(this.x,t,e),this.y=W(this.y,t,e),this.z=W(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(W(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,n=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-n*o,this.y=n*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bi.copy(this).projectOnVector(t),this.sub(Bi)}reflect(t){return this.sub(Bi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(W(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bi=new x,Ps=new Ut;class Ft{constructor(t,e,i,s,n,r,o,l,h){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,o,l,h)}set(t,e,i,s,n,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=n,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,n=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],m=s[0],y=s[3],g=s[6],b=s[1],v=s[4],w=s[7],S=s[2],M=s[5],A=s[8];return n[0]=r*m+o*b+l*S,n[3]=r*y+o*v+l*M,n[6]=r*g+o*w+l*A,n[1]=h*m+c*b+u*S,n[4]=h*y+c*v+u*M,n[7]=h*g+c*w+u*A,n[2]=d*m+f*b+p*S,n[5]=d*y+f*v+p*M,n[8]=d*g+f*w+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-i*n*c+i*o*l+s*n*h-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*r-o*h,d=o*l-c*n,f=h*n-r*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=u*m,t[1]=(s*h-c*i)*m,t[2]=(o*i-s*r)*m,t[3]=d*m,t[4]=(c*e-s*l)*m,t[5]=(s*n-o*e)*m,t[6]=f*m,t[7]=(i*l-h*e)*m,t[8]=(r*e-i*n)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,n,r,o){const l=Math.cos(n),h=Math.sin(n);return this.set(i*l,i*h,-i*(l*r+h*o)+r+t,-s*h,s*l,-s*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ri.makeScale(t,e)),this}rotate(t){return this.premultiply(Ri.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ri.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ri=new Ft;function Rn(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ls(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}const Fs={};function Es(a){a in Fs||(Fs[a]=!0,console.warn(a))}const Is=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bs=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nn(){const a={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===Ei&&(s.r=Et(s.r),s.g=Et(s.g),s.b=Et(s.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ei&&(s.r=pe(s.r),s.g=pe(s.g),s.b=pe(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,r){return s.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,n){return Es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(s,n)},toWorkingColorSpace:function(s,n){return Es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(s,n)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Ts]:{primaries:t,whitePoint:i,transfer:ks,toXYZ:Is,fromXYZ:Bs,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:t,whitePoint:i,transfer:Ei,toXYZ:Is,fromXYZ:Bs,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),a}const zt=Nn();function Et(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function pe(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let me;class Dn{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{me===void 0&&(me=Ls("canvas")),me.width=t.width,me.height=t.height;const s=me.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=me}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ls("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),n=s.data;for(let r=0;r<n.length;r++)n[r]=Et(n[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Et(e[i]/255)*255):e[i]=Et(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let On=0;class Wn{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:On++}),this.uuid=de(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?n.push(Ni(s[r].image)):n.push(Ni(s[r]))}else n=Ni(s);i.url=n}return e||(t.images[this.uuid]=i),i}}function Ni(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Dn.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vn=0;const Di=new x;class It extends ei{constructor(t=It.DEFAULT_IMAGE,e=It.DEFAULT_MAPPING,i=1001,s=1001,n=1006,r=1008,o=1023,l=1009,h=It.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vn++}),this.uuid=de(),this.name="",this.source=new Wn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Di).x}get height(){return this.source.getSize(Di).y}get depth(){return this.source.getSize(Di).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(\`THREE.Texture.setValues(): parameter '\${e}' has value of undefined.\`);continue}const s=this[e];if(s===void 0){console.warn(\`THREE.Texture.setValues(): property '\${e}' does not exist.\`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=300,It.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,i=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*n,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*n,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*n,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,n;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],y=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+y)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(h+1)/2,w=(f+1)/2,S=(g+1)/2,M=(c+d)/4,A=(u+m)/4,z=(p+y)/4;return v>w&&v>S?v<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(v),s=M/i,n=A/i):w>S?w<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(w),i=M/s,n=z/s):S<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(S),i=A/n,s=z/n),this.set(i,s,n,e),this}let b=Math.sqrt((y-p)*(y-p)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(y-p)/b,this.y=(u-m)/b,this.z=(d-c)/b,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=W(this.x,t.x,e.x),this.y=W(this.y,t.y,e.y),this.z=W(this.z,t.z,e.z),this.w=W(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=W(this.x,t,e),this.y=W(this.y,t,e),this.z=W(this.z,t,e),this.w=W(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(W(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ht{constructor(t=new x(1/0,1/0,1/0),e=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(St.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(St.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=St.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const n=i.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=n.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,St):St.fromBufferAttribute(n,r),St.applyMatrix4(t.matrixWorld),this.expandByPoint(St);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ii.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ii.copy(i.boundingBox)),ii.applyMatrix4(t.matrixWorld),this.union(ii)}const s=t.children;for(let n=0,r=s.length;n<r;n++)this.expandByObject(s[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,St),St.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Re),si.subVectors(this.max,Re),ye.subVectors(t.a,Re),ge.subVectors(t.b,Re),ve.subVectors(t.c,Re),Jt.subVectors(ge,ye),Gt.subVectors(ve,ge),ee.subVectors(ye,ve);let e=[0,-Jt.z,Jt.y,0,-Gt.z,Gt.y,0,-ee.z,ee.y,Jt.z,0,-Jt.x,Gt.z,0,-Gt.x,ee.z,0,-ee.x,-Jt.y,Jt.x,0,-Gt.y,Gt.x,0,-ee.y,ee.x,0];return!Oi(e,ye,ge,ve,si)||(e=[1,0,0,0,1,0,0,0,1],!Oi(e,ye,ge,ve,si))?!1:(ni.crossVectors(Jt,Gt),e=[ni.x,ni.y,ni.z],Oi(e,ye,ge,ve,si))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,St).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(St).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bt=[new x,new x,new x,new x,new x,new x,new x,new x],St=new x,ii=new Ht,ye=new x,ge=new x,ve=new x,Jt=new x,Gt=new x,ee=new x,Re=new x,si=new x,ni=new x,ie=new x;function Oi(a,t,e,i,s){for(let n=0,r=a.length-3;n<=r;n+=3){ie.fromArray(a,n);const o=s.x*Math.abs(ie.x)+s.y*Math.abs(ie.y)+s.z*Math.abs(ie.z),l=t.dot(ie),h=e.dot(ie),c=i.dot(ie);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const qn=new Ht,Ne=new x,Wi=new x;class ri{constructor(t=new x,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):qn.setFromPoints(t).getCenter(i);let s=0;for(let n=0,r=t.length;n<r;n++)s=Math.max(s,i.distanceToSquared(t[n]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ne.subVectors(t,this.center);const e=Ne.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ne,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ne.copy(t.center).add(Wi)),this.expandByPoint(Ne.copy(t.center).sub(Wi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Rt=new x,Vi=new x,oi=new x,Zt=new x,qi=new x,ai=new x,Ui=new x;class Un{constructor(t=new x,e=new x(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rt.copy(this.origin).addScaledVector(this.direction,e),Rt.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vi.copy(t).add(e).multiplyScalar(.5),oi.copy(e).sub(t).normalize(),Zt.copy(this.origin).sub(Vi);const n=t.distanceTo(e)*.5,r=-this.direction.dot(oi),o=Zt.dot(this.direction),l=-Zt.dot(oi),h=Zt.lengthSq(),c=Math.abs(1-r*r);let u,d,f,p;if(c>0)if(u=r*l-o,d=r*o-l,p=n*c,u>=0)if(d>=-p)if(d<=p){const m=1/c;u*=m,d*=m,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+h}else d=n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d=-n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-r*n+o)),d=u>0?-n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-n,-l),n),f=d*(d+2*l)+h):(u=Math.max(0,-(r*n+o)),d=u>0?n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h);else d=r>0?-n:n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vi).addScaledVector(oi,d),f}intersectSphere(t,e){Rt.subVectors(t.center,this.origin);const i=Rt.dot(this.direction),s=Rt.dot(Rt)-i*i,n=t.radius*t.radius;if(s>n)return null;const r=Math.sqrt(n-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,n,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(n=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(n=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||n>s||((n>i||isNaN(i))&&(i=n),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rt)!==null}intersectTriangle(t,e,i,s,n){qi.subVectors(e,t),ai.subVectors(i,t),Ui.crossVectors(qi,ai);let r=this.direction.dot(Ui),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Zt.subVectors(this.origin,t);const l=o*this.direction.dot(ai.crossVectors(Zt,ai));if(l<0)return null;const h=o*this.direction.dot(qi.cross(Zt));if(h<0||l+h>r)return null;const c=-o*Zt.dot(Ui);return c<0?null:this.at(c/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Q{constructor(t,e,i,s,n,r,o,l,h,c,u,d,f,p,m,y){Q.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,o,l,h,c,u,d,f,p,m,y)}set(t,e,i,s,n,r,o,l,h,c,u,d,f,p,m,y){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=n,g[5]=r,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Q().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/be.setFromMatrixColumn(t,0).length(),n=1/be.setFromMatrixColumn(t,1).length(),r=1/be.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,n=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-m*h,e[9]=-o*l,e[2]=m-d*h,e[6]=p+f*h,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d+m*o,e[4]=p*o-f,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=f*o-p,e[6]=m+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d-m*o,e[4]=-r*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+m,e[1]=l*u,e[5]=m*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+m,e[5]=r*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hn,t,Jn)}lookAt(t,e,i){const s=this.elements;return ft.subVectors(t,e),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),$t.crossVectors(i,ft),$t.lengthSq()===0&&(Math.abs(i.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),$t.crossVectors(i,ft)),$t.normalize(),hi.crossVectors(ft,$t),s[0]=$t.x,s[4]=hi.x,s[8]=ft.x,s[1]=$t.y,s[5]=hi.y,s[9]=ft.y,s[2]=$t.z,s[6]=hi.z,s[10]=ft.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,n=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],m=i[6],y=i[10],g=i[14],b=i[3],v=i[7],w=i[11],S=i[15],M=s[0],A=s[4],z=s[8],_=s[12],B=s[1],P=s[5],L=s[9],E=s[13],N=s[2],D=s[6],G=s[10],Z=s[14],ot=s[3],U=s[7],Y=s[11],H=s[15];return n[0]=r*M+o*B+l*N+h*ot,n[4]=r*A+o*P+l*D+h*U,n[8]=r*z+o*L+l*G+h*Y,n[12]=r*_+o*E+l*Z+h*H,n[1]=c*M+u*B+d*N+f*ot,n[5]=c*A+u*P+d*D+f*U,n[9]=c*z+u*L+d*G+f*Y,n[13]=c*_+u*E+d*Z+f*H,n[2]=p*M+m*B+y*N+g*ot,n[6]=p*A+m*P+y*D+g*U,n[10]=p*z+m*L+y*G+g*Y,n[14]=p*_+m*E+y*Z+g*H,n[3]=b*M+v*B+w*N+S*ot,n[7]=b*A+v*P+w*D+S*U,n[11]=b*z+v*L+w*G+S*Y,n[15]=b*_+v*E+w*Z+S*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],y=t[11],g=t[15];return p*(+n*l*u-s*h*u-n*o*d+i*h*d+s*o*f-i*l*f)+m*(+e*l*f-e*h*d+n*r*d-s*r*f+s*h*c-n*l*c)+y*(+e*h*u-e*o*f-n*r*u+i*r*f+n*o*c-i*h*c)+g*(-s*o*c-e*l*u+e*o*d+s*r*u-i*r*d+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],y=t[14],g=t[15],b=u*y*h-m*d*h+m*l*f-o*y*f-u*l*g+o*d*g,v=p*d*h-c*y*h-p*l*f+r*y*f+c*l*g-r*d*g,w=c*m*h-p*u*h+p*o*f-r*m*f-c*o*g+r*u*g,S=p*u*l-c*m*l-p*o*d+r*m*d+c*o*y-r*u*y,M=e*b+i*v+s*w+n*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return t[0]=b*A,t[1]=(m*d*n-u*y*n-m*s*f+i*y*f+u*s*g-i*d*g)*A,t[2]=(o*y*n-m*l*n+m*s*h-i*y*h-o*s*g+i*l*g)*A,t[3]=(u*l*n-o*d*n-u*s*h+i*d*h+o*s*f-i*l*f)*A,t[4]=v*A,t[5]=(c*y*n-p*d*n+p*s*f-e*y*f-c*s*g+e*d*g)*A,t[6]=(p*l*n-r*y*n-p*s*h+e*y*h+r*s*g-e*l*g)*A,t[7]=(r*d*n-c*l*n+c*s*h-e*d*h-r*s*f+e*l*f)*A,t[8]=w*A,t[9]=(p*u*n-c*m*n-p*i*f+e*m*f+c*i*g-e*u*g)*A,t[10]=(r*m*n-p*o*n+p*i*h-e*m*h-r*i*g+e*o*g)*A,t[11]=(c*o*n-r*u*n-c*i*h+e*u*h+r*i*f-e*o*f)*A,t[12]=S*A,t[13]=(c*m*s-p*u*s+p*i*d-e*m*d-c*i*y+e*u*y)*A,t[14]=(p*o*s-r*m*s-p*i*l+e*m*l+r*i*y-e*o*y)*A,t[15]=(r*u*s-c*o*s+c*i*l-e*u*l-r*i*d+e*o*d)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,n=t.z;return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),n=1-i,r=t.x,o=t.y,l=t.z,h=n*r,c=n*o;return this.set(h*r+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*r,0,h*l-s*o,c*l+s*r,n*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,n,r){return this.set(1,i,n,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,n=e._x,r=e._y,o=e._z,l=e._w,h=n+n,c=r+r,u=o+o,d=n*h,f=n*c,p=n*u,m=r*c,y=r*u,g=o*u,b=l*h,v=l*c,w=l*u,S=i.x,M=i.y,A=i.z;return s[0]=(1-(m+g))*S,s[1]=(f+w)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(d+g))*M,s[6]=(y+b)*M,s[7]=0,s[8]=(p+v)*A,s[9]=(y-b)*A,s[10]=(1-(d+m))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let n=be.set(s[0],s[1],s[2]).length();const r=be.set(s[4],s[5],s[6]).length(),o=be.set(s[8],s[9],s[10]).length();this.determinant()<0&&(n=-n),t.x=s[12],t.y=s[13],t.z=s[14],At.copy(this);const h=1/n,c=1/r,u=1/o;return At.elements[0]*=h,At.elements[1]*=h,At.elements[2]*=h,At.elements[4]*=c,At.elements[5]*=c,At.elements[6]*=c,At.elements[8]*=u,At.elements[9]*=u,At.elements[10]*=u,e.setFromRotationMatrix(At),i.x=n,i.y=r,i.z=o,this}makePerspective(t,e,i,s,n,r,o=2e3,l=!1){const h=this.elements,c=2*n/(e-t),u=2*n/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let p,m;if(l)p=n/(r-n),m=r*n/(r-n);else if(o===2e3)p=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(o===2001)p=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,n,r,o=2e3,l=!1){const h=this.elements,c=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let p,m;if(l)p=1/(r-n),m=r/(r-n);else if(o===2e3)p=-2/(r-n),m=-(r+n)/(r-n);else if(o===2001)p=-1/(r-n),m=-n/(r-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const be=new x,At=new Q,Hn=new x(0,0,0),Jn=new x(1,1,1),$t=new x,hi=new x,ft=new x,Rs=new Q,Ns=new Ut;class se{constructor(t=0,e=0,i=0,s=se.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,n=s[0],r=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-W(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(W(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-W(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rs.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rs,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ns.setFromEuler(this),this.setFromQuaternion(Ns,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}se.DEFAULT_ORDER="XYZ";class Gn{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zn=0;const Ds=new x,we=new Ut,Nt=new Q,li=new x,De=new x,$n=new x,Xn=new Ut,Os=new x(1,0,0),Ws=new x(0,1,0),Vs=new x(0,0,1),qs={type:"added"},Yn={type:"removed"},Me={type:"childadded",child:null},Hi={type:"childremoved",child:null};class Tt extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zn++}),this.uuid=de(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const t=new x,e=new se,i=new Ut,s=new x(1,1,1);function n(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Q},normalMatrix:{value:new Ft}}),this.matrix=new Q,this.matrixWorld=new Q,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return we.setFromAxisAngle(t,e),this.quaternion.multiply(we),this}rotateOnWorldAxis(t,e){return we.setFromAxisAngle(t,e),this.quaternion.premultiply(we),this}rotateX(t){return this.rotateOnAxis(Os,t)}rotateY(t){return this.rotateOnAxis(Ws,t)}rotateZ(t){return this.rotateOnAxis(Vs,t)}translateOnAxis(t,e){return Ds.copy(t).applyQuaternion(this.quaternion),this.position.add(Ds.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Os,t)}translateY(t){return this.translateOnAxis(Ws,t)}translateZ(t){return this.translateOnAxis(Vs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nt.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?li.copy(t):li.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),De.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nt.lookAt(De,li,this.up):Nt.lookAt(li,De,this.up),this.quaternion.setFromRotationMatrix(Nt),s&&(Nt.extractRotation(s.matrixWorld),we.setFromRotationMatrix(Nt),this.quaternion.premultiply(we.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qs),Me.child=t,this.dispatchEvent(Me),Me.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yn),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qs),Me.child=t,this.dispatchEvent(Me),Me.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(De,t,$n),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(De,Xn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));s.material=o}else s.material=n(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(n(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Tt.DEFAULT_UP=new x(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ct=new x,Dt=new x,Ji=new x,Ot=new x,ze=new x,Se=new x,Us=new x,Gi=new x,Zi=new x,$i=new x,Xi=new xe,Yi=new xe,Ki=new xe;class _t{constructor(t=new x,e=new x,i=new x){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ct.subVectors(t,e),s.cross(Ct);const n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(t,e,i,s,n){Ct.subVectors(s,e),Dt.subVectors(i,e),Ji.subVectors(t,e);const r=Ct.dot(Ct),o=Ct.dot(Dt),l=Ct.dot(Ji),h=Dt.dot(Dt),c=Dt.dot(Ji),u=r*h-o*o;if(u===0)return n.set(0,0,0),null;const d=1/u,f=(h*l-o*c)*d,p=(r*c-o*l)*d;return n.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ot)===null?!1:Ot.x>=0&&Ot.y>=0&&Ot.x+Ot.y<=1}static getInterpolation(t,e,i,s,n,r,o,l){return this.getBarycoord(t,e,i,s,Ot)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ot.x),l.addScaledVector(r,Ot.y),l.addScaledVector(o,Ot.z),l)}static getInterpolatedAttribute(t,e,i,s,n,r){return Xi.setScalar(0),Yi.setScalar(0),Ki.setScalar(0),Xi.fromBufferAttribute(t,e),Yi.fromBufferAttribute(t,i),Ki.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Xi,n.x),r.addScaledVector(Yi,n.y),r.addScaledVector(Ki,n.z),r}static isFrontFacing(t,e,i,s){return Ct.subVectors(i,e),Dt.subVectors(t,e),Ct.cross(Dt).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ct.subVectors(this.c,this.b),Dt.subVectors(this.a,this.b),Ct.cross(Dt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _t.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _t.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,n){return _t.getInterpolation(t,this.a,this.b,this.c,e,i,s,n)}containsPoint(t){return _t.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _t.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,n=this.c;let r,o;ze.subVectors(s,i),Se.subVectors(n,i),Gi.subVectors(t,i);const l=ze.dot(Gi),h=Se.dot(Gi);if(l<=0&&h<=0)return e.copy(i);Zi.subVectors(t,s);const c=ze.dot(Zi),u=Se.dot(Zi);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(ze,r);$i.subVectors(t,n);const f=ze.dot($i),p=Se.dot($i);if(p>=0&&f<=p)return e.copy(n);const m=f*h-l*p;if(m<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(Se,o);const y=c*p-f*u;if(y<=0&&u-c>=0&&f-p>=0)return Us.subVectors(n,s),o=(u-c)/(u-c+(f-p)),e.copy(s).addScaledVector(Us,o);const g=1/(y+m+d);return r=m*g,o=d*g,e.copy(i).addScaledVector(ze,r).addScaledVector(Se,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xt={h:0,s:0,l:0},ci={h:0,s:0,l:0};function ji(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class ui{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,zt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=zt.workingColorSpace){if(t=Bn(t,1),e=W(e,0,1),i=W(i,0,1),e===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+e):i+e-i*e,r=2*i-n;this.r=ji(r,n,t+1/3),this.g=ji(r,n,t),this.b=ji(r,n,t-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Mt){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let n;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(n=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\\#([A-Fa-f\\d]+)$/.exec(t)){const n=s[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mt){const i=Hs[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Et(t.r),this.g=Et(t.g),this.b=Et(t.b),this}copyLinearToSRGB(t){return this.r=pe(t.r),this.g=pe(t.g),this.b=pe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mt){return zt.workingToColorSpace(ht.copy(this),t),Math.round(W(ht.r*255,0,255))*65536+Math.round(W(ht.g*255,0,255))*256+Math.round(W(ht.b*255,0,255))}getHexString(t=Mt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=zt.workingColorSpace){zt.workingToColorSpace(ht.copy(this),e);const i=ht.r,s=ht.g,n=ht.b,r=Math.max(i,s,n),o=Math.min(i,s,n);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const u=r-o;switch(h=c<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-n)/u+(s<n?6:0);break;case s:l=(n-i)/u+2;break;case n:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=zt.workingColorSpace){return zt.workingToColorSpace(ht.copy(this),e),t.r=ht.r,t.g=ht.g,t.b=ht.b,t}getStyle(t=Mt){zt.workingToColorSpace(ht.copy(this),t);const e=ht.r,i=ht.g,s=ht.b;return t!==Mt?\`color(\${t} \${e.toFixed(3)} \${i.toFixed(3)} \${s.toFixed(3)})\`:\`rgb(\${Math.round(e*255)},\${Math.round(i*255)},\${Math.round(s*255)})\`}offsetHSL(t,e,i){return this.getHSL(Xt),this.setHSL(Xt.h+t,Xt.s+e,Xt.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xt),t.getHSL(ci);const i=Ii(Xt.h,ci.h,e),s=Ii(Xt.s,ci.s,e),n=Ii(Xt.l,ci.l,e);return this.setHSL(i,s,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*s,this.g=n[1]*e+n[4]*i+n[7]*s,this.b=n[2]*e+n[5]*i+n[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ht=new ui;ui.NAMES=Hs;let Kn=0;class Qi extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kn++}),this.uuid=de(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ui(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(\`THREE.Material: parameter '\${e}' has value of undefined.\`);continue}const s=this[e];if(s===void 0){console.warn(\`THREE.Material: '\${e}' is not a property of THREE.\${this.type}.\`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){const r=[];for(const o in n){const l=n[o];delete l.metadata,r.push(l)}return r}if(e){const n=s(t.textures),r=s(t.images);n.length>0&&(i.textures=n),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=e[n].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jn extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ui(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new se,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const j=new x,fi=new F;let Qn=0;class tt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qn++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix3(t),this.setXY(e,fi.x,fi.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)j.fromBufferAttribute(this,e),j.applyMatrix3(t),this.setXYZ(e,j.x,j.y,j.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)j.fromBufferAttribute(this,e),j.applyMatrix4(t),this.setXYZ(e,j.x,j.y,j.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)j.fromBufferAttribute(this,e),j.applyNormalMatrix(t),this.setXYZ(e,j.x,j.y,j.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)j.fromBufferAttribute(this,e),j.transformDirection(t),this.setXYZ(e,j.x,j.y,j.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Be(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=lt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Be(e,this.array)),e}setX(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Be(e,this.array)),e}setY(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Be(e,this.array)),e}setZ(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Be(e,this.array)),e}setW(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),i=lt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,n){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),i=lt(i,this.array),s=lt(s,this.array),n=lt(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class tr extends tt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class er extends tt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class J extends tt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ir=0;const vt=new Q,ts=new Tt,Ae=new x,dt=new Ht,Oe=new Ht,st=new x;class pt extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=de(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rn(t)?er:tr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new Ft().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vt.makeRotationFromQuaternion(t),this.applyMatrix4(vt),this}rotateX(t){return vt.makeRotationX(t),this.applyMatrix4(vt),this}rotateY(t){return vt.makeRotationY(t),this.applyMatrix4(vt),this}rotateZ(t){return vt.makeRotationZ(t),this.applyMatrix4(vt),this}translate(t,e,i){return vt.makeTranslation(t,e,i),this.applyMatrix4(vt),this}scale(t,e,i){return vt.makeScale(t,e,i),this.applyMatrix4(vt),this}lookAt(t){return ts.lookAt(t),ts.updateMatrix(),this.applyMatrix4(ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ae).negate(),this.translate(Ae.x,Ae.y,Ae.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,n=t.length;s<n;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new J(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const n=t[s];e.setXYZ(s,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const n=e[i];dt.setFromBufferAttribute(n),this.morphTargetsRelative?(st.addVectors(this.boundingBox.min,dt.min),this.boundingBox.expandByPoint(st),st.addVectors(this.boundingBox.max,dt.max),this.boundingBox.expandByPoint(st)):(this.boundingBox.expandByPoint(dt.min),this.boundingBox.expandByPoint(dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(t){const i=this.boundingSphere.center;if(dt.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const o=e[n];Oe.setFromBufferAttribute(o),this.morphTargetsRelative?(st.addVectors(dt.min,Oe.min),dt.expandByPoint(st),st.addVectors(dt.max,Oe.max),dt.expandByPoint(st)):(dt.expandByPoint(Oe.min),dt.expandByPoint(Oe.max))}dt.getCenter(i);let s=0;for(let n=0,r=t.count;n<r;n++)st.fromBufferAttribute(t,n),s=Math.max(s,i.distanceToSquared(st));if(e)for(let n=0,r=e.length;n<r;n++){const o=e[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)st.fromBufferAttribute(o,h),l&&(Ae.fromBufferAttribute(t,h),st.add(Ae)),s=Math.max(s,i.distanceToSquared(st))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<i.count;z++)o[z]=new x,l[z]=new x;const h=new x,c=new x,u=new x,d=new F,f=new F,p=new F,m=new x,y=new x;function g(z,_,B){h.fromBufferAttribute(i,z),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,B),d.fromBufferAttribute(n,z),f.fromBufferAttribute(n,_),p.fromBufferAttribute(n,B),c.sub(h),u.sub(h),f.sub(d),p.sub(d);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),y.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(P),o[z].add(m),o[_].add(m),o[B].add(m),l[z].add(y),l[_].add(y),l[B].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let z=0,_=b.length;z<_;++z){const B=b[z],P=B.start,L=B.count;for(let E=P,N=P+L;E<N;E+=3)g(t.getX(E+0),t.getX(E+1),t.getX(E+2))}const v=new x,w=new x,S=new x,M=new x;function A(z){S.fromBufferAttribute(s,z),M.copy(S);const _=o[z];v.copy(_),v.sub(S.multiplyScalar(S.dot(_))).normalize(),w.crossVectors(M,_);const P=w.dot(l[z])<0?-1:1;r.setXYZW(z,v.x,v.y,v.z,P)}for(let z=0,_=b.length;z<_;++z){const B=b[z],P=B.start,L=B.count;for(let E=P,N=P+L;E<N;E+=3)A(t.getX(E+0)),A(t.getX(E+1)),A(t.getX(E+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new x,n=new x,r=new x,o=new x,l=new x,h=new x,c=new x,u=new x;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),m=t.getX(d+1),y=t.getX(d+2);s.fromBufferAttribute(e,p),n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),c.subVectors(r,n),u.subVectors(s,n),c.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),h.fromBufferAttribute(i,y),o.add(c),l.add(c),h.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(y,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,n),u.subVectors(s,n),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)st.fromBufferAttribute(t,e),st.normalize(),t.setXYZ(e,st.x,st.y,st.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let f=0,p=0;for(let m=0,y=l.length;m<y;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new tt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=t(l,i);e.setAttribute(o,h)}const n=this.morphAttributes;for(const o in n){const l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let n=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,n=!0)}n&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const n=t.morphAttributes;for(const h in n){const c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Js=new Q,ne=new Un,di=new ri,Gs=new x,pi=new x,mi=new x,xi=new x,es=new x,yi=new x,Zs=new x,gi=new x;class Ce extends Tt{constructor(t=new pt,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=s.length;n<r;n++){const o=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(n&&o){yi.set(0,0,0);for(let l=0,h=n.length;l<h;l++){const c=o[l],u=n[l];c!==0&&(es.fromBufferAttribute(u,t),r?yi.addScaledVector(es,c):yi.addScaledVector(es.sub(e),c))}e.add(yi)}return e}raycast(t,e){const i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),di.copy(i.boundingSphere),di.applyMatrix4(n),ne.copy(t.ray).recast(t.near),!(di.containsPoint(ne.origin)===!1&&(ne.intersectSphere(di,Gs)===null||ne.origin.distanceToSquared(Gs)>(t.far-t.near)**2))&&(Js.copy(n).invert(),ne.copy(t.ray).applyMatrix4(Js),!(i.boundingBox!==null&&ne.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ne)))}_computeIntersections(t,e,i){let s;const n=this.geometry,r=this.material,o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv1,u=n.attributes.normal,d=n.groups,f=n.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],g=r[y.materialIndex],b=Math.max(y.start,f.start),v=Math.min(o.count,Math.min(y.start+y.count,f.start+f.count));for(let w=b,S=v;w<S;w+=3){const M=o.getX(w),A=o.getX(w+1),z=o.getX(w+2);s=vi(this,g,t,i,h,c,u,M,A,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let y=p,g=m;y<g;y+=3){const b=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);s=vi(this,r,t,i,h,c,u,b,v,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],g=r[y.materialIndex],b=Math.max(y.start,f.start),v=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let w=b,S=v;w<S;w+=3){const M=w,A=w+1,z=w+2;s=vi(this,g,t,i,h,c,u,M,A,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let y=p,g=m;y<g;y+=3){const b=y,v=y+1,w=y+2;s=vi(this,r,t,i,h,c,u,b,v,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}}function sr(a,t,e,i,s,n,r,o){let l;if(t.side===1?l=i.intersectTriangle(r,n,s,!0,o):l=i.intersectTriangle(s,n,r,t.side===0,o),l===null)return null;gi.copy(o),gi.applyMatrix4(a.matrixWorld);const h=e.ray.origin.distanceTo(gi);return h<e.near||h>e.far?null:{distance:h,point:gi.clone(),object:a}}function vi(a,t,e,i,s,n,r,o,l,h){a.getVertexPosition(o,pi),a.getVertexPosition(l,mi),a.getVertexPosition(h,xi);const c=sr(a,t,e,i,pi,mi,xi,Zs);if(c){const u=new x;_t.getBarycoord(Zs,pi,mi,xi,u),s&&(c.uv=_t.getInterpolatedAttribute(s,o,l,h,u,new F)),n&&(c.uv1=_t.getInterpolatedAttribute(n,o,l,h,u,new F)),r&&(c.normal=_t.getInterpolatedAttribute(r,o,l,h,u,new x),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new x,materialIndex:0};_t.getNormal(pi,mi,xi,d.normal),c.face=d,c.barycoord=u}return c}class re extends pt{constructor(t=1,e=1,i=1,s=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:n,depthSegments:r};const o=this;s=Math.floor(s),n=Math.floor(n),r=Math.floor(r);const l=[],h=[],c=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,i,e,t,r,n,0),p("z","y","x",1,-1,i,e,-t,r,n,1),p("x","z","y",1,1,t,i,e,s,r,2),p("x","z","y",1,-1,t,i,-e,s,r,3),p("x","y","z",1,-1,t,e,i,s,n,4),p("x","y","z",-1,-1,t,e,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new J(h,3)),this.setAttribute("normal",new J(c,3)),this.setAttribute("uv",new J(u,2));function p(m,y,g,b,v,w,S,M,A,z,_){const B=w/A,P=S/z,L=w/2,E=S/2,N=M/2,D=A+1,G=z+1;let Z=0,ot=0;const U=new x;for(let Y=0;Y<G;Y++){const H=Y*P-E;for(let ct=0;ct<D;ct++){const et=ct*B-L;U[m]=et*b,U[y]=H*v,U[g]=N,h.push(U.x,U.y,U.z),U[m]=0,U[y]=0,U[g]=M>0?1:-1,c.push(U.x,U.y,U.z),u.push(ct/A),u.push(1-Y/z),Z+=1}}for(let Y=0;Y<z;Y++)for(let H=0;H<A;H++){const ct=d+H+D*Y,et=d+H+D*(Y+1),Lt=d+(H+1)+D*(Y+1),Vt=d+(H+1)+D*Y;l.push(ct,et,Vt),l.push(et,Lt,Vt),ot+=6}o.addGroup(f,ot,_),f+=ot,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Yt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class nr extends It{constructor(t=null,e=1,i=1,s,n,r,o,l,h=1003,c=1003,u,d){super(null,r,o,l,h,c,s,n,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is extends tt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _e=new Q,$s=new Q,bi=[],Xs=new Ht,rr=new Q,We=new Ce,Ve=new ri;class Ys extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rr)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ht),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_e),Xs.copy(t.boundingBox).applyMatrix4(_e),this.boundingBox.union(Xs)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_e),Ve.copy(t.boundingSphere).applyMatrix4(_e),this.boundingSphere.union(Ve)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,r=t*n+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(We.geometry=this.geometry,We.material=this.material,We.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ve.copy(this.boundingSphere),Ve.applyMatrix4(i),t.ray.intersectsSphere(Ve)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,_e),$s.multiplyMatrices(i,_e),We.matrixWorld=$s,We.raycast(t,bi);for(let r=0,o=bi.length;r<o;r++){const l=bi[r];l.instanceId=n,l.object=this,e.push(l)}bi.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,1028,1015));const n=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;n[l]=o,n.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}class or extends It{constructor(t,e,i,s,n,r,o,l,h){super(t,e,i,s,n,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wi extends pt{constructor(t=1,e=1,i=1,s=32,n=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),n=Math.floor(n);const c=[],u=[],d=[],f=[];let p=0;const m=[],y=i/2;let g=0;b(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new J(u,3)),this.setAttribute("normal",new J(d,3)),this.setAttribute("uv",new J(f,2));function b(){const w=new x,S=new x;let M=0;const A=(e-t)/i;for(let z=0;z<=n;z++){const _=[],B=z/n,P=B*(e-t)+t;for(let L=0;L<=s;L++){const E=L/s,N=E*l+o,D=Math.sin(N),G=Math.cos(N);S.x=P*D,S.y=-B*i+y,S.z=P*G,u.push(S.x,S.y,S.z),w.set(D,A,G).normalize(),d.push(w.x,w.y,w.z),f.push(E,1-B),_.push(p++)}m.push(_)}for(let z=0;z<s;z++)for(let _=0;_<n;_++){const B=m[_][z],P=m[_+1][z],L=m[_+1][z+1],E=m[_][z+1];(t>0||_!==0)&&(c.push(B,P,E),M+=3),(e>0||_!==n-1)&&(c.push(P,L,E),M+=3)}h.addGroup(g,M,0),g+=M}function v(w){const S=p,M=new F,A=new x;let z=0;const _=w===!0?t:e,B=w===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,y*B,0),d.push(0,B,0),f.push(.5,.5),p++;const P=p;for(let L=0;L<=s;L++){const N=L/s*l+o,D=Math.cos(N),G=Math.sin(N);A.x=_*G,A.y=y*B,A.z=_*D,u.push(A.x,A.y,A.z),d.push(0,B,0),M.x=D*.5+.5,M.y=G*.5*B+.5,f.push(M.x,M.y),p++}for(let L=0;L<s;L++){const E=S+L,N=P+L;w===!0?c.push(N,N+1,E):c.push(N+1,N,E),z+=3}h.addGroup(g,z,w===!0?1:2),g+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kt{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),n+=i.distanceTo(s),e.push(n),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const n=i.length;let r;e?r=e:r=t*i[n-1];let o=0,l=n-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-r,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(n-1);const c=i[s],d=i[s+1]-c,f=(r-c)/d;return(s+f)/(n-1)}getTangent(t,e){let s=t-1e-4,n=t+1e-4;s<0&&(s=0),n>1&&(n=1);const r=this.getPoint(s),o=this.getPoint(n),l=e||(r.isVector2?new F:new x);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new x,s=[],n=[],r=[],o=new x,l=new Q;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new x)}n[0]=new x,r[0]=new x;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],o),r[0].crossVectors(s[0],n[0]);for(let f=1;f<=t;f++){if(n[f]=n[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(W(s[f-1].dot(s[f]),-1,1));n[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(s[f],n[f])}if(e===!0){let f=Math.acos(W(n[0].dot(n[t]),-1,1));f/=t,s[0].dot(o.crossVectors(n[0],n[t]))>0&&(f=-f);for(let p=1;p<=t;p++)n[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],n[p])}return{tangents:s,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ss extends kt{constructor(t=0,e=0,i=1,s=1,n=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new F){const i=e,s=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const r=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(r?n=0:n=s),this.aClockwise===!0&&!r&&(n===s?n=-s:n=n-s);const o=this.aStartAngle+t*n;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ar extends ss{constructor(t,e,i,s,n,r){super(t,e,i,i,s,n,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ns(){let a=0,t=0,e=0,i=0;function s(n,r,o,l){a=n,t=o,e=-3*n+3*r-2*o-l,i=2*n-2*r+o+l}return{initCatmullRom:function(n,r,o,l,h){s(r,o,h*(o-n),h*(l-r))},initNonuniformCatmullRom:function(n,r,o,l,h,c,u){let d=(r-n)/h-(o-n)/(h+c)+(o-r)/c,f=(o-r)/c-(l-r)/(c+u)+(l-o)/u;d*=c,f*=c,s(r,o,d,f)},calc:function(n){const r=n*n,o=r*n;return a+t*n+e*r+i*o}}}const Mi=new x,rs=new ns,os=new ns,as=new ns;class qe extends kt{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new x){const i=e,s=this.points,n=s.length,r=(n-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%n]:(Mi.subVectors(s[0],s[1]).add(s[0]),h=Mi);const u=s[o%n],d=s[(o+1)%n];if(this.closed||o+2<n?c=s[(o+2)%n]:(Mi.subVectors(s[n-1],s[n-2]).add(s[n-1]),c=Mi),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(c),f);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),rs.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,m,y),os.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,m,y),as.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,m,y)}else this.curveType==="catmullrom"&&(rs.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),os.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),as.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(rs.calc(l),os.calc(l),as.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new x().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ks(a,t,e,i,s){const n=(i-t)*.5,r=(s-e)*.5,o=a*a,l=a*o;return(2*e-2*i+n+r)*l+(-3*e+3*i-2*n-r)*o+n*a+e}function hr(a,t){const e=1-a;return e*e*t}function lr(a,t){return 2*(1-a)*a*t}function cr(a,t){return a*a*t}function Ue(a,t,e,i){return hr(a,t)+lr(a,e)+cr(a,i)}function ur(a,t){const e=1-a;return e*e*e*t}function fr(a,t){const e=1-a;return 3*e*e*a*t}function dr(a,t){return 3*(1-a)*a*a*t}function pr(a,t){return a*a*a*t}function He(a,t,e,i,s){return ur(a,t)+fr(a,e)+dr(a,i)+pr(a,s)}class js extends kt{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,n=this.v1,r=this.v2,o=this.v3;return i.set(He(t,s.x,n.x,r.x,o.x),He(t,s.y,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mr extends kt{constructor(t=new x,e=new x,i=new x,s=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new x){const i=e,s=this.v0,n=this.v1,r=this.v2,o=this.v3;return i.set(He(t,s.x,n.x,r.x,o.x),He(t,s.y,n.y,r.y,o.y),He(t,s.z,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qs extends kt{constructor(t=new F,e=new F){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xr extends kt{constructor(t=new x,e=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new x){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new x){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tn extends kt{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,n=this.v1,r=this.v2;return i.set(Ue(t,s.x,n.x,r.x),Ue(t,s.y,n.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class en extends kt{constructor(t=new x,e=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new x){const i=e,s=this.v0,n=this.v1,r=this.v2;return i.set(Ue(t,s.x,n.x,r.x),Ue(t,s.y,n.y,r.y),Ue(t,s.z,n.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sn extends kt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new F){const i=e,s=this.points,n=(s.length-1)*t,r=Math.floor(n),o=n-r,l=s[r===0?r:r-1],h=s[r],c=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(Ks(o,l.x,h.x,c.x,u.x),Ks(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this}}var zi=Object.freeze({__proto__:null,ArcCurve:ar,CatmullRomCurve3:qe,CubicBezierCurve:js,CubicBezierCurve3:mr,EllipseCurve:ss,LineCurve:Qs,LineCurve3:xr,QuadraticBezierCurve:tn,QuadraticBezierCurve3:en,SplineCurve:sn});class yr extends kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zi[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let n=0;for(;n<s.length;){if(s[n]>=i){const r=s[n]-i,o=this.curves[n],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,e)}n++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,n=this.curves;s<n.length;s++){const r=n[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new zi[s.type]().fromJSON(s))}return this}}class nn extends yr{constructor(t){super(),this.type="Path",this.currentPoint=new F,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Qs(this.currentPoint.clone(),new F(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const n=new tn(this.currentPoint.clone(),new F(t,e),new F(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,n,r){const o=new js(this.currentPoint.clone(),new F(t,e),new F(i,s),new F(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new sn(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,n,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,n,r),this}absarc(t,e,i,s,n,r){return this.absellipse(t,e,i,i,s,n,r),this}ellipse(t,e,i,s,n,r,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,n,r,o,l),this}absellipse(t,e,i,s,n,r,o,l){const h=new ss(t,e,i,s,n,r,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Si extends nn{constructor(t){super(t),this.uuid=de(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new nn().fromJSON(s))}return this}}function gr(a,t,e=2){const i=t&&t.length,s=i?t[0]*e:a.length;let n=rn(a,0,s,e,!0);const r=[];if(!n||n.next===n.prev)return r;let o,l,h;if(i&&(n=zr(a,t,n,e)),a.length>80*e){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=a[d],p=a[d+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return Je(n,r,e,o,l,h,0),r}function rn(a,t,e,i,s){let n;if(s===Ir(a,t,e,i)>0)for(let r=t;r<e;r+=i)n=ln(r/i|0,a[r],a[r+1],n);else for(let r=e-i;r>=t;r-=i)n=ln(r/i|0,a[r],a[r+1],n);return n&&Te(n,n.next)&&($e(n),n=n.next),n}function oe(a,t){if(!a)return a;t||(t=a);let e=a,i;do if(i=!1,!e.steiner&&(Te(e,e.next)||X(e.prev,e,e.next)===0)){if($e(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Je(a,t,e,i,s,n,r){if(!a)return;!r&&n&&Tr(a,i,s,n);let o=a;for(;a.prev!==a.next;){const l=a.prev,h=a.next;if(n?br(a,i,s,n):vr(a)){t.push(l.i,a.i,h.i),$e(a),a=h.next,o=h.next;continue}if(a=h,a===o){r?r===1?(a=wr(oe(a),t),Je(a,t,e,i,s,n,2)):r===2&&Mr(a,t,e,i,s,n):Je(oe(a),t,e,i,s,n,1);break}}}function vr(a){const t=a.prev,e=a,i=a.next;if(X(t,e,i)>=0)return!1;const s=t.x,n=e.x,r=i.x,o=t.y,l=e.y,h=i.y,c=Math.min(s,n,r),u=Math.min(o,l,h),d=Math.max(s,n,r),f=Math.max(o,l,h);let p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&Ge(s,o,n,l,r,h,p.x,p.y)&&X(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function br(a,t,e,i){const s=a.prev,n=a,r=a.next;if(X(s,n,r)>=0)return!1;const o=s.x,l=n.x,h=r.x,c=s.y,u=n.y,d=r.y,f=Math.min(o,l,h),p=Math.min(c,u,d),m=Math.max(o,l,h),y=Math.max(c,u,d),g=hs(f,p,t,e,i),b=hs(m,y,t,e,i);let v=a.prevZ,w=a.nextZ;for(;v&&v.z>=g&&w&&w.z<=b;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==s&&v!==r&&Ge(o,c,l,u,h,d,v.x,v.y)&&X(v.prev,v,v.next)>=0||(v=v.prevZ,w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==s&&w!==r&&Ge(o,c,l,u,h,d,w.x,w.y)&&X(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==s&&v!==r&&Ge(o,c,l,u,h,d,v.x,v.y)&&X(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;w&&w.z<=b;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==s&&w!==r&&Ge(o,c,l,u,h,d,w.x,w.y)&&X(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function wr(a,t){let e=a;do{const i=e.prev,s=e.next.next;!Te(i,s)&&an(i,e,e.next,s)&&Ze(i,s)&&Ze(s,i)&&(t.push(i.i,e.i,s.i),$e(e),$e(e.next),e=a=s),e=e.next}while(e!==a);return oe(e)}function Mr(a,t,e,i,s,n){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Lr(r,o)){let l=hn(r,o);r=oe(r,r.next),l=oe(l,l.next),Je(r,t,e,i,s,n,0),Je(l,t,e,i,s,n,0);return}o=o.next}r=r.next}while(r!==a)}function zr(a,t,e,i){const s=[];for(let n=0,r=t.length;n<r;n++){const o=t[n]*i,l=n<r-1?t[n+1]*i:a.length,h=rn(a,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(Pr(h))}s.sort(Sr);for(let n=0;n<s.length;n++)e=Ar(s[n],e);return e}function Sr(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){const i=(a.next.y-a.y)/(a.next.x-a.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ar(a,t){const e=Cr(a,t);if(!e)return t;const i=hn(e,a);return oe(i,i.next),oe(e,e.next)}function Cr(a,t){let e=t;const i=a.x,s=a.y;let n=-1/0,r;if(Te(a,e))return e;do{if(Te(a,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>n&&(n=u,r=e.x<e.next.x?e:e.next,u===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,h=r.y;let c=1/0;e=r;do{if(i>=e.x&&e.x>=l&&i!==e.x&&on(s<h?i:n,s,l,h,s<h?n:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);Ze(e,a)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&_r(r,e)))&&(r=e,c=u)}e=e.next}while(e!==o);return r}function _r(a,t){return X(a.prev,a,t.prev)<0&&X(t.next,a,a.next)<0}function Tr(a,t,e,i){let s=a;do s.z===0&&(s.z=hs(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==a);s.prevZ.nextZ=null,s.prevZ=null,kr(s)}function kr(a){let t,e=1;do{let i=a,s;a=null;let n=null;for(t=0;i;){t++;let r=i,o=0;for(let h=0;h<e&&(o++,r=r.nextZ,!!r);h++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),n?n.nextZ=s:a=s,s.prevZ=n,n=s;i=r}n.nextZ=null,e*=2}while(t>1);return a}function hs(a,t,e,i,s){return a=(a-e)*s|0,t=(t-i)*s|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Pr(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function on(a,t,e,i,s,n,r,o){return(s-r)*(t-o)>=(a-r)*(n-o)&&(a-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(n-o)>=(s-r)*(i-o)}function Ge(a,t,e,i,s,n,r,o){return!(a===r&&t===o)&&on(a,t,e,i,s,n,r,o)}function Lr(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!Fr(a,t)&&(Ze(a,t)&&Ze(t,a)&&Er(a,t)&&(X(a.prev,a,t.prev)||X(a,t.prev,t))||Te(a,t)&&X(a.prev,a,a.next)>0&&X(t.prev,t,t.next)>0)}function X(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function Te(a,t){return a.x===t.x&&a.y===t.y}function an(a,t,e,i){const s=Ci(X(a,t,e)),n=Ci(X(a,t,i)),r=Ci(X(e,i,a)),o=Ci(X(e,i,t));return!!(s!==n&&r!==o||s===0&&Ai(a,e,t)||n===0&&Ai(a,i,t)||r===0&&Ai(e,a,i)||o===0&&Ai(e,t,i))}function Ai(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function Ci(a){return a>0?1:a<0?-1:0}function Fr(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&an(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function Ze(a,t){return X(a.prev,a,a.next)<0?X(a,t,a.next)>=0&&X(a,a.prev,t)>=0:X(a,t,a.prev)<0||X(a,a.next,t)<0}function Er(a,t){let e=a,i=!1;const s=(a.x+t.x)/2,n=(a.y+t.y)/2;do e.y>n!=e.next.y>n&&e.next.y!==e.y&&s<(e.next.x-e.x)*(n-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==a);return i}function hn(a,t){const e=ls(a.i,a.x,a.y),i=ls(t.i,t.x,t.y),s=a.next,n=t.prev;return a.next=t,t.prev=a,e.next=s,s.prev=e,i.next=e,e.prev=i,n.next=i,i.prev=n,i}function ln(a,t,e,i){const s=ls(a,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $e(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function ls(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ir(a,t,e,i){let s=0;for(let n=t,r=e-i;n<e;n+=i)s+=(a[r]-a[n])*(a[n+1]+a[r+1]),r=n;return s}class Br{static triangulate(t,e,i=2){return gr(t,e,i)}}class ke{static area(t){const e=t.length;let i=0;for(let s=e-1,n=0;n<e;s=n++)i+=t[s].x*t[n].y-t[n].x*t[s].y;return i*.5}static isClockWise(t){return ke.area(t)<0}static triangulateShape(t,e){const i=[],s=[],n=[];cn(t),un(i,t);let r=t.length;e.forEach(cn);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,un(i,e[l]);const o=Br.triangulate(i,s);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}}function cn(a){const t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function un(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}class cs extends pt{constructor(t=new Si([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],n=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];r(h)}this.setAttribute("position",new J(s,3)),this.setAttribute("uv",new J(n,2)),this.computeVertexNormals();function r(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Rr;let v,w=!1,S,M,A,z;g&&(v=g.getSpacedPoints(c),w=!0,d=!1,S=g.computeFrenetFrames(c,!1),M=new x,A=new x,z=new x),d||(y=0,f=0,p=0,m=0);const _=o.extractPoints(h);let B=_.shape;const P=_.holes;if(!ke.isClockWise(B)){B=B.reverse();for(let C=0,T=P.length;C<T;C++){const k=P[C];ke.isClockWise(k)&&(P[C]=k.reverse())}}function E(C){const k=10000000000000001e-36;let R=C[0];for(let I=1;I<=C.length;I++){const V=I%C.length,O=C[V],$=O.x-R.x,K=O.y-R.y,it=$*$+K*K,yt=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(R.x),Math.abs(R.y)),ue=k*yt*yt;if(it<=ue){C.splice(V,1),I--;continue}R=O}}E(B),P.forEach(E);const N=P.length,D=B;for(let C=0;C<N;C++){const T=P[C];B=B.concat(T)}function G(C,T,k){return T||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(T,k)}const Z=B.length;function ot(C,T,k){let R,I,V;const O=C.x-T.x,$=C.y-T.y,K=k.x-C.x,it=k.y-C.y,yt=O*O+$*$,ue=O*it-$*K;if(Math.abs(ue)>Number.EPSILON){const gt=Math.sqrt(yt),Pn=Math.sqrt(K*K+it*it),Ln=T.x-$/gt,Fn=T.y+O/gt,Oo=k.x-it/Pn,Wo=k.y+K/Pn,En=((Oo-Ln)*it-(Wo-Fn)*K)/(O*it-$*K);R=Ln+O*En-C.x,I=Fn+$*En-C.y;const In=R*R+I*I;if(In<=2)return new F(R,I);V=Math.sqrt(In/2)}else{let gt=!1;O>Number.EPSILON?K>Number.EPSILON&&(gt=!0):O<-Number.EPSILON?K<-Number.EPSILON&&(gt=!0):Math.sign($)===Math.sign(it)&&(gt=!0),gt?(R=-$,I=O,V=Math.sqrt(yt)):(R=O,I=$,V=Math.sqrt(yt/2))}return new F(R/V,I/V)}const U=[];for(let C=0,T=D.length,k=T-1,R=C+1;C<T;C++,k++,R++)k===T&&(k=0),R===T&&(R=0),U[C]=ot(D[C],D[k],D[R]);const Y=[];let H,ct=U.concat();for(let C=0,T=N;C<T;C++){const k=P[C];H=[];for(let R=0,I=k.length,V=I-1,O=R+1;R<I;R++,V++,O++)V===I&&(V=0),O===I&&(O=0),H[R]=ot(k[R],k[V],k[O]);Y.push(H),ct=ct.concat(H)}let et;if(y===0)et=ke.triangulateShape(D,P);else{const C=[],T=[];for(let k=0;k<y;k++){const R=k/y,I=f*Math.cos(R*Math.PI/2),V=p*Math.sin(R*Math.PI/2)+m;for(let O=0,$=D.length;O<$;O++){const K=G(D[O],U[O],V);ut(K.x,K.y,-I),R===0&&C.push(K)}for(let O=0,$=N;O<$;O++){const K=P[O];H=Y[O];const it=[];for(let yt=0,ue=K.length;yt<ue;yt++){const gt=G(K[yt],H[yt],V);ut(gt.x,gt.y,-I),R===0&&it.push(gt)}R===0&&T.push(it)}}et=ke.triangulateShape(C,T)}const Lt=et.length,Vt=p+m;for(let C=0;C<Z;C++){const T=d?G(B[C],ct[C],Vt):B[C];w?(A.copy(S.normals[0]).multiplyScalar(T.x),M.copy(S.binormals[0]).multiplyScalar(T.y),z.copy(v[0]).add(A).add(M),ut(z.x,z.y,z.z)):ut(T.x,T.y,0)}for(let C=1;C<=c;C++)for(let T=0;T<Z;T++){const k=d?G(B[T],ct[T],Vt):B[T];w?(A.copy(S.normals[C]).multiplyScalar(k.x),M.copy(S.binormals[C]).multiplyScalar(k.y),z.copy(v[C]).add(A).add(M),ut(z.x,z.y,z.z)):ut(k.x,k.y,u/c*C)}for(let C=y-1;C>=0;C--){const T=C/y,k=f*Math.cos(T*Math.PI/2),R=p*Math.sin(T*Math.PI/2)+m;for(let I=0,V=D.length;I<V;I++){const O=G(D[I],U[I],R);ut(O.x,O.y,u+k)}for(let I=0,V=P.length;I<V;I++){const O=P[I];H=Y[I];for(let $=0,K=O.length;$<K;$++){const it=G(O[$],H[$],R);w?ut(it.x,it.y+v[c-1].y,v[c-1].x+k):ut(it.x,it.y,u+k)}}}Fi(),ce();function Fi(){const C=s.length/3;if(d){let T=0,k=Z*T;for(let R=0;R<Lt;R++){const I=et[R];te(I[2]+k,I[1]+k,I[0]+k)}T=c+y*2,k=Z*T;for(let R=0;R<Lt;R++){const I=et[R];te(I[0]+k,I[1]+k,I[2]+k)}}else{for(let T=0;T<Lt;T++){const k=et[T];te(k[2],k[1],k[0])}for(let T=0;T<Lt;T++){const k=et[T];te(k[0]+Z*c,k[1]+Z*c,k[2]+Z*c)}}i.addGroup(C,s.length/3-C,0)}function ce(){const C=s.length/3;let T=0;Fe(D,T),T+=D.length;for(let k=0,R=P.length;k<R;k++){const I=P[k];Fe(I,T),T+=I.length}i.addGroup(C,s.length/3-C,1)}function Fe(C,T){let k=C.length;for(;--k>=0;){const R=k;let I=k-1;I<0&&(I=C.length-1);for(let V=0,O=c+y*2;V<O;V++){const $=Z*V,K=Z*(V+1),it=T+R+$,yt=T+I+$,ue=T+I+K,gt=T+R+K;Ee(it,yt,ue,gt)}}}function ut(C,T,k){l.push(C),l.push(T),l.push(k)}function te(C,T,k){mt(C),mt(T),mt(k);const R=s.length/3,I=b.generateTopUV(i,s,R-3,R-2,R-1);xt(I[0]),xt(I[1]),xt(I[2])}function Ee(C,T,k,R){mt(C),mt(T),mt(R),mt(T),mt(k),mt(R);const I=s.length/3,V=b.generateSideWallUV(i,s,I-6,I-3,I-2,I-1);xt(V[0]),xt(V[1]),xt(V[3]),xt(V[1]),xt(V[2]),xt(V[3])}function mt(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function xt(C){n.push(C.x),n.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Nr(e,i,t)}static fromJSON(t,e){const i=[];for(let n=0,r=t.shapes.length;n<r;n++){const o=e[t.shapes[n]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zi[s.type]().fromJSON(s)),new cs(i,t.options)}}const Rr={generateTopUV:function(a,t,e,i,s){const n=t[e*3],r=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[s*3],c=t[s*3+1];return[new F(n,r),new F(o,l),new F(h,c)]},generateSideWallUV:function(a,t,e,i,s,n){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],m=t[n*3],y=t[n*3+1],g=t[n*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new F(r,1-l),new F(h,1-u),new F(d,1-p),new F(m,1-g)]:[new F(o,1-l),new F(c,1-u),new F(f,1-p),new F(y,1-g)]}};function Nr(a,t,e){if(e.shapes=[],Array.isArray(a))for(let i=0,s=a.length;i<s;i++){const n=a[i];e.shapes.push(n.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class us extends pt{constructor(t=[new F(0,-.5),new F(.5,0),new F(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=W(s,0,Math.PI*2);const n=[],r=[],o=[],l=[],h=[],c=1/e,u=new x,d=new F,f=new x,p=new x,m=new x;let y=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:y=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-y,f.z=g*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:y=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-y,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let b=0;b<=e;b++){const v=i+b*c*s,w=Math.sin(v),S=Math.cos(v);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*w,u.y=t[M].y,u.z=t[M].x*S,r.push(u.x,u.y,u.z),d.x=b/e,d.y=M/(t.length-1),o.push(d.x,d.y);const A=l[3*M+0]*w,z=l[3*M+1],_=l[3*M+0]*S;h.push(A,z,_)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){const w=v+b*t.length,S=w,M=w+t.length,A=w+t.length+1,z=w+1;n.push(S,M,z),n.push(A,z,M)}this.setIndex(n),this.setAttribute("position",new J(r,3)),this.setAttribute("uv",new J(o,2)),this.setAttribute("normal",new J(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.points,t.segments,t.phiStart,t.phiLength)}}class fs extends pt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const n=t/2,r=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,u=t/o,d=e/l,f=[],p=[],m=[],y=[];for(let g=0;g<c;g++){const b=g*d-r;for(let v=0;v<h;v++){const w=v*u-n;p.push(w,-b,0),m.push(0,0,1),y.push(v/o),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){const v=b+h*g,w=b+h*(g+1),S=b+1+h*(g+1),M=b+1+h*g;f.push(v,w,M),f.push(w,S,M)}this.setIndex(f),this.setAttribute("position",new J(p,3)),this.setAttribute("normal",new J(m,3)),this.setAttribute("uv",new J(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.width,t.height,t.widthSegments,t.heightSegments)}}class ds extends pt{constructor(t=1,e=32,i=16,s=0,n=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:n,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const c=[],u=new x,d=new x,f=[],p=[],m=[],y=[];for(let g=0;g<=i;g++){const b=[],v=g/i;let w=0;g===0&&r===0?w=.5/e:g===i&&l===Math.PI&&(w=-.5/e);for(let S=0;S<=e;S++){const M=S/e;u.x=-t*Math.cos(s+M*n)*Math.sin(r+v*o),u.y=t*Math.cos(r+v*o),u.z=t*Math.sin(s+M*n)*Math.sin(r+v*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),y.push(M+w,1-v),b.push(h++)}c.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){const v=c[g][b+1],w=c[g][b],S=c[g+1][b],M=c[g+1][b+1];(g!==0||r>0)&&f.push(v,w,M),(g!==i-1||l<Math.PI)&&f.push(w,S,M)}this.setIndex(f),this.setAttribute("position",new J(p,3)),this.setAttribute("normal",new J(m,3)),this.setAttribute("uv",new J(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ps extends pt{constructor(t=1,e=.4,i=12,s=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:n},i=Math.floor(i),s=Math.floor(s);const r=[],o=[],l=[],h=[],c=new x,u=new x,d=new x;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){const m=p/s*n,y=f/i*Math.PI*2;u.x=(t+e*Math.cos(y))*Math.cos(m),u.y=(t+e*Math.cos(y))*Math.sin(m),u.z=e*Math.sin(y),o.push(u.x,u.y,u.z),c.x=t*Math.cos(m),c.y=t*Math.sin(m),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(p/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){const m=(s+1)*f+p-1,y=(s+1)*(f-1)+p-1,g=(s+1)*(f-1)+p,b=(s+1)*f+p;r.push(m,y,b),r.push(y,g,b)}this.setIndex(r),this.setAttribute("position",new J(o,3)),this.setAttribute("normal",new J(l,3)),this.setAttribute("uv",new J(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ms extends pt{constructor(t=new en(new x(-1,-1,0),new x(-1,1,0),new x(1,1,0)),e=64,i=1,s=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:n};const r=t.computeFrenetFrames(e,n);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new x,l=new x,h=new F;let c=new x;const u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new J(u,3)),this.setAttribute("normal",new J(d,3)),this.setAttribute("uv",new J(f,2));function m(){for(let v=0;v<e;v++)y(v);y(n===!1?e:0),b(),g()}function y(v){c=t.getPointAt(v/e,c);const w=r.normals[v],S=r.binormals[v];for(let M=0;M<=s;M++){const A=M/s*Math.PI*2,z=Math.sin(A),_=-Math.cos(A);l.x=_*w.x+z*S.x,l.y=_*w.y+z*S.y,l.z=_*w.z+z*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let w=1;w<=s;w++){const S=(s+1)*(v-1)+(w-1),M=(s+1)*v+(w-1),A=(s+1)*v+w,z=(s+1)*(v-1)+w;p.push(S,M,z),p.push(M,A,z)}}function b(){for(let v=0;v<=e;v++)for(let w=0;w<=s;w++)h.x=v/e,h.y=w/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ms(new zi[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");const fn=10.5,dn=240*fn,xs=7.8,Dr=12.613,Or=5.6,Wr=[2.696,8.955,15.171],_i=16.4,Xe=_i+.42,Vr={yaw:80},ys=36/2,qr=18,pn=Math.PI*2,Ur=(a,t=0,e=1)=>Math.max(t,Math.min(a,e)),Hr=(a,t,e)=>{const i=Ur((e-a)/(t-a));return i*i*(3-2*i)};function Kt(a){let t=a>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const mn=432,xn=\`
uniform highp sampler2D uRoute;
uniform float uBent;
vec4 trackAt(float z){
  float p=clamp(z+\${mn}.,0.,\${2*mn-1}.999);
  int i=int(p);
  return mix(texelFetch(uRoute,ivec2(i,0),0),texelFetch(uRoute,ivec2(i+1,0),0),fract(p));
}
mat2 railTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,-s,s,c);
}
vec3 railWarp(vec3 p,vec4 path){
  vec2 q=path.xy+railTurn(path.z)*vec2(p.x,0.);
  return vec3(q.x,p.y+path.w*(p.x-step(3.9,p.x)*\${xs.toFixed(3)}),q.y);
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
\`,Jr=\`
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
\`,Zr=\`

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
\`,Ye=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(a=>new xe(...a)),Ti=Vr.yaw*Math.PI/180;new x(-Math.sin(Ti),0,Math.cos(Ti)),new x(-Math.cos(Ti),0,-Math.sin(Ti));const yn=\`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,\${.34},\${1.07});
}
\`,gn=\`
uniform vec2 uChart;
\${yn}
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
\`;\`\${gn}\${Ye.length}\${Ye.length}\`;const vn=\`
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
\`,$r=\`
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
\`,Ke=new x;function bt(a,t,e,i,s,n){const r=2*Math.PI*s/4,o=Math.max(n-2*s,0),l=Math.PI/4;Ke.copy(t),Ke[i]=0,Ke.normalize();const h=.5*r/(r+o),c=1-Ke.angleTo(a)/l;return Math.sign(Ke[e])===1?c*h:o/(r+o)+h+h*(1-c)}class gs extends re{constructor(t=1,e=1,i=1,s=2,n=.1){const r=s*2+1;if(n=Math.min(t/2,e/2,i/2,n),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:n},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new x,h=new x,c=new x(t,e,i).divideScalar(2).subScalar(n),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new x,y=.5/r;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(l.fromArray(u,g),h.copy(l),h.x-=Math.sign(h.x)*y,h.y-=Math.sign(h.y)*y,h.z-=Math.sign(h.z)*y,h.normalize(),u[g+0]=c.x*Math.sign(l.x)+h.x*n,u[g+1]=c.y*Math.sign(l.y)+h.y*n,u[g+2]=c.z*Math.sign(l.z)+h.z*n,d[g+0]=h.x,d[g+1]=h.y,d[g+2]=h.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[b+0]=bt(m,h,"z","y",n,i),f[b+1]=1-bt(m,h,"y","z",n,e);break;case 1:m.set(-1,0,0),f[b+0]=1-bt(m,h,"z","y",n,i),f[b+1]=1-bt(m,h,"y","z",n,e);break;case 2:m.set(0,1,0),f[b+0]=1-bt(m,h,"x","z",n,t),f[b+1]=bt(m,h,"z","x",n,i);break;case 3:m.set(0,-1,0),f[b+0]=1-bt(m,h,"x","z",n,t),f[b+1]=1-bt(m,h,"z","x",n,i);break;case 4:m.set(0,0,1),f[b+0]=1-bt(m,h,"x","y",n,t),f[b+1]=1-bt(m,h,"y","x",n,e);break;case 5:m.set(0,0,-1),f[b+0]=bt(m,h,"x","y",n,t),f[b+1]=1-bt(m,h,"y","x",n,e);break}}static fromJSON(t){return new gs(t.width,t.height,t.depth,t.segments,t.radius)}}const je=[0,Math.PI/2,0],nt=[0,0,0],jt=a=>new x(...a);var Pt=(a=>(a[a.Paint=0]="Paint",a[a.Metal=1]="Metal",a[a.Lamp=2]="Lamp",a[a.Window=3]="Window",a[a.Grass=4]="Grass",a[a.Foam=5]="Foam",a[a.Signal=6]="Signal",a[a.Pearl=7]="Pearl",a[a.Foliage=8]="Foliage",a[a.Neon=9]="Neon",a[a.Fish=10]="Fish",a[a.Livery=11]="Livery",a[a.SnowCap=12]="SnowCap",a[a.Enamel=13]="Enamel",a[a.DetailInk=14]="DetailInk",a[a.Cirrus=15]="Cirrus",a[a.Cloudlet=16]="Cloudlet",a[a.WindowBead=17]="WindowBead",a[a.Roof=18]="Roof",a[a.Platform=19]="Platform",a[a.Flag=20]="Flag",a[a.Linen=21]="Linen",a[a.Chrome=22]="Chrome",a[a.Timber=23]="Timber",a[a.Plaster=24]="Plaster",a[a.Tile=25]="Tile",a[a.Whale=26]="Whale",a[a.SeaStone=27]="SeaStone",a[a.SteelSkin=28]="SteelSkin",a[a.Eye=29]="Eye",a[a.BlackIron=30]="BlackIron",a[a.Amber=31]="Amber",a))(Pt||{});const bn=\`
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
\${vn}
const float returnX = \${xs.toFixed(3)};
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
\${xn}\${qr}\${Xe.toFixed(4)}\${_i.toFixed(4)}\`,\`\${bn}\${$r}\${Zr}\${Jr}\${Gr}\${(3*Xe).toFixed(3)}\${(3*Xe+_i).toFixed(3)}\${Xe}\${Wr.join(",")}\`;const wn=2;function Xr(a,t,e,i){const s=t.surface??"paint",n=new Ce(a,e);if(n.name=t.name??s,s==="cable"&&(n.renderOrder=4),(t.shadow??s==="paint")&&n.layers.enable(wn),t.outline??s==="paint"){const r=new Ce(a,i);r.name="轮廓",r.renderOrder=1,n.add(r)}return n}function Yr(){const a=new Qi,t=new Qi;return{materials:{paint:a},mesh:(e,i={})=>Xr(e,i,a,t)}}const vs=new re,Kr="门窗与瓦片";function jr(a,t){const e=new re;e.setAttribute("tint",new is(t.tint,4,!0));const i=new Ys(e,a.materials.paint,t.tint.length/4);return i.instanceMatrix.array.set(t.matrices),i.userData.coreCount=t.coreCount,i.name=Kr,i.computeBoundingSphere(),i}const bs=new Map,ws=new Map,Qr=new x(0,1,0),Pe=[1,1,1],Mn=a=>a instanceof Ut?a:new Ut().setFromEuler(new se(...a));function to(a,t,e){const i=a/2,s=t/2,n=Math.min(i,s,e),r=new Si;return r.moveTo(-i+n,-s),r.lineTo(i-n,-s),r.quadraticCurveTo(i,-s,i,-s+n),r.lineTo(i,s-n),r.quadraticCurveTo(i,s,i-n,s),r.lineTo(-i+n,s),r.quadraticCurveTo(-i,s,-i,s-n),r.lineTo(-i,-s+n),r.quadraticCurveTo(-i,-s,-i+n,-s),r.closePath(),r}class Wt{constructor(){_s(this,"pieces",[])}add(t,e,i=nt,s=Pe,n=nt,r=0){const o=new Q().compose(jt(i),Mn(n),jt(s));return this.pieces.push({geometry:t,transform:o,color:e,fx:r}),this}box(t,e,i,s=0,n=nt,r=0){if(s>0){const o=new gs(...e,1,Math.min(s,...e.map(l=>l/2)));return this.add(o,i,t,Pe,n,r)}return this.add(vs,i,t,e,n,r)}snowRoof(t,e,i,s=0,n=nt){this.box(t,e,i,s,n,18);const r=Math.min(e[1]-.012,.149),o=new x(0,(e[1]-r)*.5-.007,0).applyQuaternion(Mn(n)).add(jt(t));return this.box([o.x,o.y,o.z],[e[0]-.022,r,e[2]-.022],15332863,.049,n,12)}oval(t,e,i,s=12,n=nt,r=0){return bs.has(s)||bs.set(s,new ds(1,s,Math.ceil(s*.65))),this.add(bs.get(s),i,t,e,n,r)}rod(t,e,i,s,n=10,r=0,o=i){const l=jt(e).sub(jt(t)),h=l.length();if(h<1e-5)return this;ws.has(n)||ws.set(n,new wi(1,1,1,n));const c=o===i?ws.get(n):new wi(o/i,1,1,n),u=jt(t).lerp(jt(e),.5);return this.add(c,s,u.toArray(),[i,h,i],new Ut().setFromUnitVectors(Qr,l.normalize()),r)}tube(t,e,i,s=20,n=7,r=0,o=!1){const l=new qe(t.map(jt),o,"centripetal");return this.add(new ms(l,s,e,n,o),i,nt,Pe,nt,r)}lathe(t,e,i,s=nt,n=0,r=20){const o=new us(e.map(l=>new F(...l)),r);return this.add(o,i,t,Pe,s,n)}extrude(t,e,i,s,n=0,r=nt,o=0){const l=t instanceof Si?t:new Si(t.map(c=>new F(...c))),h=new cs(l,{depth:e,curveSegments:5,bevelEnabled:n>0,bevelSegments:2,bevelSize:n,bevelThickness:n});return h.translate(0,0,-e/2),this.add(h,s,i,Pe,r,o)}plate(t,e,i,s,n=nt,r=0){return this.extrude(to(e[0],e[1],i),e[2],t,s,0,n,r)}ring(t,e,i,s,n=nt,r=0,o=20){return this.add(new ps(e,i,6,o),s,t,Pe,n,r)}takeFacade(t){const e=[],i=[],s=new x;this.pieces=this.pieces.filter(l=>{if(l.geometry!==vs)return!0;const{x:h,y:c,z:u}=s.setFromMatrixScale(l.transform),d=h+c+u-Math.min(h,c,u)-Math.max(h,c,u);return d>=.14||l.fx===3?e.push(l):i.push({piece:l,width:d}),!1});const n=e.length;i.sort((l,h)=>h.width-l.width);for(const l of i)e.push(l.piece);const r=new Float32Array(e.length*16),o=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:h,fx:c},u)=>{l.toArray(r,16*u),o[4*u]=h>>16,o[4*u+1]=h>>8&255,o[4*u+2]=h&255,o[4*u+3]=c}),jr(t,{matrices:r,tint:o,coreCount:n})}streamCuts(){const t=Array.from({length:9},()=>[]),e=new x,i=new x;for(const r of this.pieces){const o=r.geometry;o.boundingBox||o.computeBoundingBox(),o.boundingBox.getSize(e).multiply(i.setFromMatrixScale(r.transform));const l=Math.abs(e.x),h=Math.abs(e.y),c=Math.abs(e.z);let u=Math.sqrt(Math.max(l*h,h*c,c*l));u=Math.max(u,.14*Math.max(l,h,c)),(r.fx===6||r.fx===3||r.fx===2||r.fx===31)&&(u=Math.max(.58,u*1.68));const d=Math.min(8,Math.max(0,Math.ceil(Math.log2(1.28/Math.max(.001,u))*2)));t[d].push(r)}const s=[];let n=0;this.pieces.length=0;for(const r of t){for(const o of r)n+=o.geometry.index?.count??o.geometry.getAttribute("position").count,this.pieces.push(o);s.length<8&&s.push(n)}return s}bake(t=!1,e=!1){const i=e?this.streamCuts():void 0;let s=0,n=0;for(const{geometry:v}of this.pieces)s+=v.getAttribute("position").count,n+=v.index?.count??v.getAttribute("position").count;const r=new Float32Array(s*3),o=new Float32Array(s*3),l=new Int8Array(s*3),h=new Uint8Array(s*4),c=s>65535?new Uint32Array(n):new Uint16Array(n),u=t?new Float32Array(s*4):void 0,d=t?new Float32Array(s*3):void 0,f=new x,p=new x,m=new Ft;let y=0,g=0;for(const{geometry:v,transform:w,color:S,fx:M}of this.pieces){const A=v.getAttribute("position");v.hasAttribute("normal")||v.computeVertexNormals();const z=v.getAttribute("normal");m.getNormalMatrix(w);const _=t?new x().setFromMatrixColumn(w,1).normalize():null,B=t?p.setFromMatrixColumn(w,0).length():0;for(let P=0;P<A.count;P++){const L=y+P;f.fromBufferAttribute(A,P),u&&d&&_&&(p.set(0,f.y,0).applyMatrix4(w).toArray(u,4*L),u[4*L+3]=B,_.toArray(d,3*L)),p.fromBufferAttribute(z,P).applyNormalMatrix(m),p.toArray(o,3*L),v===vs&&p.copy(f).applyNormalMatrix(m),l[3*L]=Math.round(p.x*127),l[3*L+1]=Math.round(p.y*127),l[3*L+2]=Math.round(p.z*127),f.applyMatrix4(w).toArray(r,3*L),h[4*L]=S>>16,h[4*L+1]=S>>8&255,h[4*L+2]=S&255,h[4*L+3]=M}if(v.index)for(let P=0;P<v.index.count;P++)c[g++]=y+v.index.getX(P);else for(let P=0;P<A.count;P++)c[g++]=y+P;y+=A.count}this.pieces.length=0;const b=new pt;return b.setAttribute("position",new tt(r,3)),b.setAttribute("normal",new tt(o,3)),u&&d&&(b.setAttribute("aCenter",new tt(u,4)),b.setAttribute("aTangent",new tt(d,3))),b.setAttribute("inkNormal",new tt(l,3,!0)),b.setAttribute("tint",new tt(h,4,!0)),b.setIndex(new tt(c,1)),i&&(b.userData.farCuts=i),b.computeBoundingSphere(),b}build(t,e){return t.mesh(this.bake(e?.surface==="cable",e?.streamed),e)}}function ki(a,t){a.updateMatrix();const e={name:a.name,transform:a.matrix.toArray()};if(a.userData.eaves&&(e.eaves=a.userData.eaves),a.userData.roofLights&&(e.roofLights=a.userData.roofLights),a.userData.cameraVolumes&&(e.cameraVolumes=a.userData.cameraVolumes),a instanceof Ys){const i=a.instanceMatrix.array,s=a.geometry.getAttribute("tint").array;t.push(i.buffer,s.buffer),e.facade={matrices:i,tint:s,coreCount:a.userData.coreCount}}else if(a instanceof Ce){const i=a.geometry,s=i.getAttribute("position").array,n=i.getAttribute("normal").array,r=i.getAttribute("inkNormal").array,o=i.getAttribute("tint").array,l=i.index.array;for(const u of[s,n,r,o,l])t.push(u.buffer);i.boundingBox||i.computeBoundingBox(),i.boundingSphere||i.computeBoundingSphere();const h=i.boundingBox,c=i.boundingSphere;e.buffer={bounds:[...h.min.toArray(),...h.max.toArray(),...c.center.toArray(),c.radius],position:s,normal:n,ink:r,tint:o,index:l,cuts:i.userData.cuts,farCuts:i.userData.farCuts,shadow:a.layers.isEnabled(wn),outline:a.children.some(u=>u.name==="轮廓")}}else e.parts=a.children.map(i=>ki(i,t));return e}const zn=new Map;function eo(a,t=!1){const e=new DataView(a).getUint32(0,!0),i=new TextDecoder().decode(new Uint8Array(a,4,e)),s=JSON.parse(i);for(const[n,r]of Object.entries(s)){const o=4+e+r.offset,l=new Uint8Array(a,o,r.n*16),h=new Int8Array(a,o,r.n*16),c=new Uint16Array(a,o,r.n*8),u=new Float32Array(r.n*3);for(let m=0;m<r.n;m++)u[3*m]=r.lo[0]+c[8*m]*r.step[0],u[3*m+1]=r.lo[1]+c[8*m+1]*r.step[1],u[3*m+2]=r.lo[2]+c[8*m+2]*r.step[2];const d=r.n<65536?Uint16Array:Uint32Array,f=new d(a,o+l.length,r.cuts[3]),p={...r,bytes:l,vectors:h,pos:u,index:f};if(r.skin){const m=4+e+r.skin.offset;p.joints=new Uint8Array(a,m,r.n*4),p.weights=new Uint8Array(a,m+r.n*4,r.n*4)}zn.set(n,p)}}function Pi(a){const t=zn.get(a);if(!t)throw new Error("模型库缺少 "+a);return t}const Ms=a=>Pi(a).extra;function io(a){const{lo:t,step:e}=Pi(a);return new Ht(new x(...t),new x(...e).multiplyScalar(65535).add(new x(...t)))}const so=[1,1,1],no=[],ro=[255,218,139,200,157,193,145,192];class ae{constructor(){_s(this,"instances",[])}add(t,e=nt,i=so,s=0,n=no,r=0){return this.instances.push({asset:Pi(t),center:e,size:i,yaw:s,colors:n,tier:r}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0],i=new Array(8).fill(0);for(const{asset:f,tier:p}of this.instances){if(p===0)for(let m=0;m<i.length;m++)i[m]+=f.farCuts?.[m]??f.cuts[0];t+=f.n;for(let m=p;m<4;m++)e[m]+=f.cuts[m]}const s=new Float32Array(3*t),n=new Float32Array(3*t),r=new Int8Array(3*t),o=new Uint8Array(4*t),l=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),h=[i[7],e[0],e[1],e[2]],c=[0,...i.slice(0,-1)];let u=0;for(const{asset:f,center:[p,m,y],size:[g,b,v],yaw:w,colors:S,tier:M}of this.instances){const A=Math.cos(w),z=Math.sin(w),_=f.pos,B=f.vectors,P=f.bytes;for(let E=0;E<f.n;E++){const N=E*3,D=(E+u)*3,G=(E+u)*4,Z=E*16;s[D]=p+A*g*_[N]+z*v*_[N+2],s[D+1]=m+b*_[N+1],s[D+2]=y+A*v*_[N+2]-z*g*_[N];for(let ce=0;ce<2;ce++){const Fe=Z+6+3*ce,ut=B[Fe]/g,te=B[Fe+1]/b,Ee=B[Fe+2]/v,mt=(ce?127:1)/(Math.sqrt(ut*ut+te*te+Ee*Ee)||1),xt=ce?r:n;xt[D]=(A*ut+z*Ee)*mt,xt[D+1]=te*mt,xt[D+2]=(A*Ee-z*ut)*mt}const ot=P[Z+15]>>5,U=ot?S[ot-1]:void 0,Y=P[Z+12],H=P[Z+13],ct=P[Z+14],et=U===void 0?0:ot===3?.88:ot===4?.42:.66,Lt=Math.min(1,(.25*Y+.6*H+.15*ct)/ro[ot]),Vt=U??0;o[G]=Math.round(Y*(1-et)+(Vt>>16)*et*Lt),o[G+1]=Math.round(H*(1-et)+(Vt>>8&255)*et*Lt),o[G+2]=Math.round(ct*(1-et)+(Vt&255)*et*Lt);const Fi=P[Z+15]&31;o[G+3]=Fi===Pt.Foliage?32+Math.round(223*Math.min(1,Math.max(0,_[N+1]/5.2))):Fi}let L=0;if(M===0)for(let E=0;E<i.length;E++){let N=c[E];const D=f.farCuts?.[E]??f.cuts[0];for(;L<D;L++)l[N++]=u+f.index[L];c[E]=N}for(let E=M;E<4;E++){let N=h[E];for(;L<f.cuts[E];L++)l[N++]=u+f.index[L];h[E]=N}u+=f.n}this.instances.length=0;const d=new pt;return d.setAttribute("position",new tt(s,3)),d.setAttribute("normal",new tt(n,3)),d.setAttribute("inkNormal",new tt(r,3,!0)),d.setAttribute("tint",new tt(o,4,!0)),d.setIndex(new tt(l,1)),d.userData.cuts=e,d.userData.farCuts=i,d.computeBoundingSphere(),d}build(t,e={}){return t.mesh(this.bake(),e)}}function he(a,t,e={}){return new ae().add(a).build(t,{name:Pi(a).name,...e})}function q(a,t,e,i,s,n){return Object.freeze({name:a,kind:t,seed:e,wall:i,roof:s,accent:n})}const Sn=Object.freeze([q("苍海市","metro",1061,14479356,4811420,5490906),q("碧湾新都","metro",1171,13366506,3506067,16755544),q("潮鸣中央港","metro",1217,15133431,5400994,15688273),q("星汐都会","metro",1423,15066100,7039143,8906218),q("琉璃海港城","metro",1549,12839167,4026787,15978617),q("汐见町","town",2017,16774101,14111810,3571622),q("白鸥浦","town",2081,16776954,3433898,6140616),q("风铃海岸","town",2137,16181962,4491395,16746342),q("晴岚镇","town",2203,16773085,6651832,14969187),q("琥珀岬","town",2371,16768675,11553846,4822194),q("蓝鲸坡","town",2437,15202047,3429783,15246140),q("珊瑚原","town",2503,16769228,14966350,4306358),q("浅夏湾","town",2621,14940141,2590615,15964510),q("云塔镇","town",2711,16446207,8415133,7641808),q("听涛驿","town",2801,15330528,5072522,15121236),q("蟹壳浜","village",3001,12948584,10172461,16759891),q("鱼灯村","village",3109,11172696,3430777,15817020),q("拾贝里","village",3217,14203017,5273990,6936774),q("盐风澳","village",3313,14730655,7493730,5021872),q("礁石津","village",3407,11436128,4412273,15241302),q("萤火坞","village",3511,11768418,3633268,16504937),q("归帆屿","village",3631,13544316,10897464,4562628),q("浪花渡","village",3727,14924682,3232903,15962452),q("芦苇滩","village",3821,13149048,6386257,16111763),q("浮标岬","village",3911,13144690,6115949,15096379)]),oo=new x(1.495,3.398,1.806),ao=new x(-4.94,2.422,-2.81),ho=new se(-.089,-2.219,0,"YXZ"),lo=2.128,co=1.362,An=new x(.092*lo,.343*co,.028).clone().applyEuler(ho).add(ao);An.z+=Or,new qe([An,new x(-5.78,3.31,3.48),new x(-5.11,3.86,5.36),new x(-3.73,3.58,1.78),new x(-3.34,2.69,-2.62),new x(-.57,2.97,-4.22),new x(2.95,3.63,-2.58),new x(4.52,4.26,3.52),new x(4.75,5.33,10.83),new x(2.57,7.53,15.41),new x(-2.73,7.51,13.76),new x(-4.18,4.89,7.2),new x(-3.35,3.07,.15),new x(.36,2.48,-2.11),new x(2.61,3.66,-.38),oo],!1,"centripetal");function Cn(a,t,e,i){const s=new Wt,n=new re(.023,e*.514,e,1,7,15),r=n.getAttribute("position");for(let l=0;l<r.count;l++){const h=r.getZ(l)/e+.5,c=r.getY(l),u=i?.22*(1-Math.abs(c)/(e*.257)):0,d=e*(h-u*h**3);r.setXYZ(l,r.getX(l)+.028*h*Math.sin(8*h),c*(i?1:1-h*.961)-e*.254,d)}n.computeVertexNormals(),s.add(n,t,nt,[1,1,1],nt,Pt.Flag);const o=s.build(a,{outline:!1,shadow:!1,name:"海风旗"});return o.frustumCulled=!1,o}function uo(a,t,e){const i=Kt(t),s=new Wt;for(const r of[-1,1]){const o=r*e*.5;s.rod([-.75,.026,o],[0,.026,o],.036,4413558,7),s.rod([-.75,-.424,o],[-.14,.026,o],.024,5728129,6)}s.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const n=[16775655,4692692,16746840,16765014,5032646];for(let r=0;r<4;r++){const o=e*((r+.5)/4-.5),l=r%2===0,h=e*(.126+.022*i()),c=l?.692:.68+.37*i(),u=new re(.042,c,h,1,12,10),d=u.getAttribute("position");for(let f=0;f<d.count;f++){const p=.5-d.getY(f)/c,m=d.getZ(f)/h,y=l&&p>.03&&p<=.344?.71*Hr(.04,.27,Math.abs(m)):0,g=.043*Math.sin(15.1*m+2.6*p+r)*(.16+.84*p);d.setXYZ(f,d.getX(f)+g,-c*p-.076*y+.026*p*Math.cos(m*9.1),d.getZ(f)*(1+y))}u.computeVertexNormals(),s.add(u,n[(r+Math.floor(3*i()))%n.length],[0,0,o],[1,1,1],nt,Pt.Linen);for(const f of[-1,1])s.box([.013,-.021,o+f*h*.37],[.069,.146,.047],11895888,.012)}return s.build(a,{outline:!1,shadow:!1,name:"晾衣绳"})}const fo=\`
\${xn}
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
    float cross = abs(p.x - \${xs.toFixed(3)});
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
\`;\`\${dn.toFixed(4)}\${fo}\`,\`\${Xe.toFixed(4)}\${fn.toFixed(4)}\${dn.toFixed(4)}\`;const po=\`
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
}\`;new x(-3.9,12.26,2.37);function le(a,t,e,i,s,n,r=!1){var l;((l=a.userData).cameraVolumes??(l.cameraVolumes=[])).push([t,e,i,s,n,Number(r)])}function Qt(a,t,e,i=!1){const s=io(t);e&&s.applyMatrix4(e),le(a,s.min.x,s.min.z,s.max.x,s.max.z,s.max.y,i)}const Le=1852263,Qe=7441826,mo=10312004,zs=15068905,xo=12218434,yo=16762449,rt=.89,go=2.126,vo=5.35;function bo(a,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const i=e.getContext("2d"),s=new or(e);s.anisotropy=8;function n(r){i.fillStyle="#fffef4",i.fillRect(0,0,e.width,e.height),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#142f4d";const o=t?185:161;i.font="bold "+o+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=r.name.length<4?221:t?199:181;Array.from(r.name).forEach((h,c)=>i.fillText(h,512+l*(c-(r.name.length-1)*.5),107)),s.name=r.name,s.needsUpdate=!0}return n(a),{map:s,print:n}}function wo(a,t){const{map:e}=bo(a),i=new Ce(new fs(3.69,.838),t.sign(e));return i.name=a.name,i.rotation.y=Math.PI/2,i}const _n=-7.838,Tn=-3.64,kn=3.122;function Mo(a,t,e){const i=wo(t,e);i.position.set(Tn+.118,kn+.118,_n),a.getObjectByName("站名牌框").add(i);const n=new Wt,r=new Yt;r.name="近景站名牌";const o=3.171;for(const h of[-1,1])n.rod([0,rt,h*.924],[0,o+.336,h*.924],.047,Le,9),n.rod([0,rt,h*.924],[0,rt+.207,h*.924],.087,Qe),n.tube([[0,o+.256,h*.924],[0,o+.492,h*.924],[.199,o+.515,h*.924]],.018,Qe,8),n.box([.191,o+.486,h*.924],[.212,.054,.318],16770465,.014,nt,Pt.Lamp);n.plate([0,o,0],[2.163,.741,.136],.055,Le,je),n.plate([.074,o,0],[2.079,.655,.032],.031,zs,je),n.box([.099,o-.24,0],[.022,.108,2.047],Le),n.box([.112,o-.24,-.618],[.012,.112,.817],t.accent);const l=i.clone();l.position.set(.106,o+.06,0),l.scale.setScalar(.542),r.add(n.build(e,{outline:!1}),l),r.rotation.y=Math.PI,r.position.set(-3.266,0,-9.483),r.visible=!1,a.add(r)}function zo(a,t,e){const i=Tn,s=kn,n=t?Le:mo;for(const r of[-1,1]){const o=e+r*1.684;a.rod([i,rt,o],[i,3.715,o],.073,n,10),a.rod([i,rt,o],[i,rt+.24,o],.127,Qe),a.tube([[i,3.562,o],[i,3.955,o],[i+.156,3.978,o],[i+.316,3.904,o]],.029,n,12),t&&a.box([i+.308,3.863,o],[.197,.08,.41],16770465,.026,nt,Pt.Lamp)}if(a.plate([i,s,e],[3.975,1.293,.142],.077,n,je),a.plate([i+.081,s,e],[3.842,1.171,.058],.063,t?zs:12890770,je),t)a.box([i+.119,s-.386,e],[.031,.188,3.81],Le),a.box([i+.138,s-.386,e-1.28],[.025,.19,1.236],t.accent),a.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[i+.162,s-.39,e-1.467],zs,0,je);else{for(let r=0;r<9;r++){const o=.087+r*13%7*.058;a.box([i+.112,s+.576-o/2,e-1.78+r*.404],[.021,o,.051],9659986)}a.rod([i+.125,s-.437,e-.71],[i+.125,s-.123,e+.487],.014,8414034,5)}}function So(a){return Sn.filter(t=>t.seed<a.seed).length%6}function Ao(a,t,e,i=!0){const s=Kt(e),n=new Yt,r=new Wt,o=new Wt,l=[],h=t?So(t):Math.floor(s()*5),c=(t?"station":"old")+h,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];n.name=t?t.name+"站":"旧站";const d=t?0:vo,f=new ae().add(c,[-4.32,rt,d],[1,1,1],0,u);Qt(n,c,new Q().makeTranslation(-4.32,rt,d)),t&&(Qt(n,"stationExtension",new Q().makeTranslation(-4.32,rt,0)),le(n,-6.65,7.54,-6.17,8.12,5.79));for(let p=-4;p<=(t?33:26);p+=4)l.push([-2.182,0,p*go+d]);if(t&&f.add("stationExtension",[-4.32,rt,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,rt,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,rt,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),n.add(f.build(a,{name:c,outline:!1})),zo(r,t,_n+d),n.add(r.build(a,{streamed:!0,name:"站名牌框"})),t&&i&&"sign"in a&&Mo(n,t,a),t){o.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,Qe,8),o.oval([-6.371,5.685,7.832],[.102,.102,.102],yo,8);const p=Cn(a,t.accent,1.894,!0);p.position.set(-6.371,5.564,7.832),n.add(p);const m=[],y=Ms(c);for(let g=0;g<15;g++){const b=(g/14-.5)*(y.length-.125);m.push([-2.589,rt+y.eave-.179,b,rt]),g%3===0&&m.push([-6.89,rt+y.eave-.179-(h===4?.403:0),b,0])}for(const[g,b]of[[32.1,8.1],[57.37,5.34]])for(let v=0;v<=6;v++)m.push([-6.56,rt+2.8,g+b*(v/6-.5),rt]);n.userData.eaves=m;for(let g=0;g<32;g++)o.box([-6.809-g*.37,.793,9.946],[.354,.138,1.96],xo);for(const g of[-1,1]){o.rod([-6.88,1.627,9.946+g*.96],[-18.42,1.627,9.946+g*.96],.049,Le);for(let b=0;b<8;b++)o.rod([-6.902-b*1.599,-.62,9.946+g*.96],[-6.902-b*1.599,1.681,9.946+g*.96],.062,Qe)}n.add(o.build(a,{streamed:!0,outline:!1,name:"进城栈桥"}))}return{group:n,city:t,supports:l}}new x(0,.836,_i/2);const Ss=16774359,Li=5653560,Co=9593924,As=Math.PI/2,_o=[1,1,1],To={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function Cs(a,t){for(let e=a.length-1;e>0;e--){const i=Math.floor(t()*(e+1)),s=a[e];a[e]=a[i],a[i]=s}return a}function ko(a){const t=Kt(a.seed^10518322),e=Sn.filter(n=>n.kind===a.kind).findIndex(n=>n.seed===a.seed),i=a.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:a.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],s=new Map;return i.map(n=>Cs(n,t).map(r=>{const o=To[r];if(!s.has(r)){const l=Cs(Array.from({length:o},(d,f)=>f),Kt(7357+o*197)),h=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[r]%o,c=l.slice(h).concat(l.slice(0,h)),u=r==="house"||r==="hut"||r==="tower"?5:1;s.set(r,[...c.slice(0,u),...Cs(c.slice(u),t)])}return{kind:r,index:s.get(r).shift()}}))}function Po(a,t,e,i,s,n,r,o,l,h,c,u,d){var P;const f=s.seed*337+c*23+u,p=Kt(f),m=n+r,y=Ms(m),g=n==="hut",b=.935+.075*p(),v=.929+.119*p(),w=.912+.074*p(),S=[p()<.8?s.wall:g?14588257:Ss,p()<.84?s.roof:s.accent,s.accent,g?s.wall:10777167,s.wall,s.kind==="metro"?s.roof:3307156,s.roof];e.add(m,[o,l,h],[b,v,w],As,S),Qt(a,m,new Q().makeRotationY(As).scale(new x(b,v,w)).setPosition(o,l,h),!0);const M=o+y.depth*w/2,A=l+y.eave*v,z=y.width*b,_=(L,E,N=1,D=As)=>i.add("prop"+L,E,_o,D,S,N);if(n==="tower"&&s.name==="星汐都会"&&((P=a.userData).roofLights??(P.roofLights=[])).push([o,l+y.ridge*v,h]),n==="landmark"||n==="tower")return;if(c<2)for(const L of[-1,1]){const E=h+L*(z*.5+.212);d.push([M+.216,A-.101,E,l],[M-.82,A-.101,E,l])}if(n==="wharf"){_(8,[M+.595,l,h+1.713]),_(11,[M+.109,l+1.78,h-2.263]),c||_(9,[o+3.64,l,h-1.51]);return}if(n==="flat"){r!==1&&_(2,[o+.731,A+.101,h-1.184],0),r===0||r===2||r===4?_(6,[o-.18,l,h+z*.5+.486],1,0):_(10,[M+.525,l,h+1.713]);for(let L=0;L<2;L++)_(0,[o-.317,l+1.134+2.633*L*v,h-z*.5],2,Math.PI);return}if(n==="shop"){_(5,[M+.648,l,h-2.097]),p()<.58&&_(7,[o+.285,l,h+z*.5+.361],1,0),_(0,[o-.329,l+.491,h-z*.5],2,Math.PI);return}if(p()>.276){const L=l+y.ridge*v;_(3,[o+y.ridgeZ*w,L+.08,h-y.ridgeX*b])}const B=y.entrance;if(g?_(8,[M+.637,l+([0,2,3,9].includes(r)?.238:0),h+B*1.434]):p()<.77&&(_(0,[o+.243,l+.442,h-z*.5],1,Math.PI),_(5,[M+.421,l,h+B*1.983])),!g&&(r===1||r===6||r===13)&&_(4,[o,l+2.272,h+z*.5],1,0),y.eave>4&&c<2&&(u+c+s.seed)%3===0){const L=A-.493,E=uo(t,f,Math.min(2.32,z*.54)),N=M+(y.balcony?.769:.831);E.position.set(N,L,h),a.add(E),_(1,[N-.715,L-.048,h],2)}else!g&&c===0&&p()<.78&&_(7,[M+.88,l,h+B*.753])}function Lo(a,t,e,i,s){const n=Math.floor(i/.489);for(let r=0;r<n;r++)a.box([-17.935+r*.49,.847,e],[.47,.182,1.684],s()>.5?12420953:10775369);for(let r=0;r<n;r+=5)for(const o of[-1,1]){const l=-17.946+r*.49,h=e+o*.845;t.rod([l,-1.58,h],[l,1.268,h],.102,Li,7),t.rod([l,1.131,h],[l,1.236,h],.116,Ss,7),r+5<n&&t.tube([[l,1.131,h],[l+1.229,.989,h],[l+2.45,1.131,h]],.025,Ss,7,5)}}function Fo(a,t){const e=new Yt,i=new Wt,s=new Wt,n=Kt(t.seed),r=[],o=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const h=new ae,c=new ae,u=new ae,d=ko(t),f=d.length;for(let p=0;p<f;p++){const m=-20.766-p*8.418,y=l?1.04:o?1.188:1.16+p*1.908;if(le(e,m-4.27,-21.63,m+4.27,21.63,y),l){for(const g of[-1,1]){i.box([m+g*3.292,y-.218,0],[.371,.319,41.998],Co);for(let b=-6;b<=6;b++)i.rod([m+g*3.292,-1.491,b*3.311],[m+g*3.292,y+.131,b*3.311],.134,Li,7)}if(i.box([m,y-.118,0],[7.422,.202,42.111],11305310),!p)for(const g of[-17.92,-8.96,0,17.92])Lo(i,s,g,4.935+n()*4.409,n)}else{i.box([m,y/2-.955,0],[8.526,y+1.909,43.113],o?7770271:8296046),i.box([m,y-.131,0],[8.521,.321,43.26],o?11847112:12172687);for(let g=-7;g<=7;g++){const b=g*2.89;s.box([m+4.283,y/2-.1,b],[.14,y+.461,2.813],o?8558244:7440519),p===0&&s.oval([m+4.405,-.316,b],[.685+n()*.8,.648+n()*.4,1.918],6454148,8,[0,n(),0])}}for(let g=0;g<6;g++){const b=(g-2.5)*6.881+(n()-.5)*.271,v=d[p][g],w=y+(l?-.017:.029);if(Po(e,a,h,c,t,v.kind,v.index,m-.214+(n()-.5)*.215,w,b,p,g,r),!l&&(!o||p<2)&&(p!==0||g!==3)){const S=.71+n()*.53;u.add("tree"+Math.floor(n()*6),[m+3.54,w,b+3.063],[S,S,S],n()*pn)}}}if(l)for(let p=0;p<6;p++){const m=-17+p*6.328;if(s.rod([-16.933,.625,m],[-16.933,4.594,m],.062,Li,6),p<5){s.tube([[-16.933,4.511,m],[-16.933,3.913,m+3.164],[-16.933,4.511,m+6.328]],.023,Li,9,5);for(let y=0;y<5;y++)s.oval([-16.933,4.314-.583*Math.sin((y+.5)*pn/10),m+(y+.5)*1.2656],[.147,.207,.147],y%2?16739652:16768395,9,nt,Pt.Lamp)}}return e.userData.eaves=r,e.add(h.build(a,{name:t.name+" · 建筑群",outline:!1})),c.empty||e.add(c.build(a,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(a,{name:"海岸林",outline:!1})),e.add(i.build(a,{streamed:!0,name:"街廓",outline:!1}),s.takeFacade(a),s.build(a,{streamed:!0,name:"岸线与附属物",outline:!1,shadow:!1})),e}new x(0,1,0);function Eo(a){const t=new Yt,e=[];t.add(he("gate",a,{outline:!1})),t.position.set(-31.2,0,0),Qt(t,"gate"),t.rotation.y=2.055;for(const i of[-1,1])for(const s of[-2.029,0,2.029]){const n=new x(4.479*i,0,s).applyQuaternion(t.quaternion).add(t.position);e.push([n.x,n.z,s?.29:.68])}return{group:t,contacts:e}}function Io(a,t){const e=new Yt,i=[],s=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],n=Math.floor(t()*3);return s.forEach(([r,o,l],h)=>{const c="boat"+(h+n)%3,u=new Yt,d=Cn(a,[16729372,16762706,15614790][h],.923,!1);d.position.set(0,4.529,Ms(c).flagZ),u.add(he(c,a,{outline:!1}),d),u.position.set(r,o,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const p of[-1.89,0,1.89])i.push([r+Math.sin(u.rotation.y)*p*f,l+Math.cos(u.rotation.y)*p*f,(p?.947:1.154)*f]);u.updateMatrix(),Qt(e,"boat"+(h+n)%3,u.matrix),e.add(u)}),{group:e,contacts:i,update:Bo(e)}}function Bo(a){return t=>a.children.forEach((e,i)=>{const s=1.215*t+e.position.x*.374-e.position.z*.283,n=.772*t+i*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(s)+.049*Math.sin(n),e.rotation.z=.047*Math.cos(s-.21)+.015*Math.cos(n+.42),e.rotation.x=.032*Math.sin(s+.834)+.014*Math.sin(n)})}function Ro(a,t){const e=new Yt,i=new Wt,s=new ae,n=[];for(let r=0;r<2;r++){const o=-21.211-r*6.201;i.box([o,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],Pt.SeaStone);const l=r?2:4;le(e,o-.94,-9.28,o+.94,-8.232+l*4.116,7.29),le(e,o-.94,-8.232+l*4.116,o+.94,9.28,3.21);for(let h=0;h<5;h++){const c=(h-2)*4.116,u=h<l,d=u?0:t()<.53?1:2;s.add("column"+d,[o,0,c],[1,u?1:.78+.425*t(),1],Math.PI/2),n.push([o,c,.857]),u&&s.add(h+1<l?"arch1":"arch0",[o,4.321,c+2.058],[1,1,1],Math.PI/2)}}for(let r=0;r<18;r++)i.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],Pt.SeaStone);return e.add(s.build(a,{name:"楔石回廊",outline:!1}),i.build(a,{streamed:!0,outline:!1})),{group:e,contacts:n}}function No(a,t,e){const i=new Yt,s=[],n=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(i.position.x=n,t==="mart"){Qt(i,"tideMart"),i.add(he("tideMart",a,{outline:!1}));for(const o of[-1,1]){const l=he("martDoor",a,{outline:!1});l.position.z=o*.572,l.name="入口"+o,i.add(l);for(let h=-2;h<=2;h++)s.push([n+(o>0?5.46:-4.5),h*4.25,.266])}const r=new ae().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);i.add(r.build(a,{outline:!1}))}else if(t==="lighthouse"){le(i,-8,-8.14,7.2,7.22,2.02),le(i,-2.45,-2.45,2.45,2.45,20.56),i.add(he("beacon",a,{outline:!1}));for(let r=0;r<14;r++){const o=r*2*Math.PI/14;s.push([n+6.07*Math.cos(o),6.07*Math.sin(o),1.147])}}else if(t==="wreck"){const r=he("oldBlue",a),o=e()<.5?-1:1;r.position.set(0,-1.91,0),r.rotation.set(o*.132,-.39-e()*.37,o*.283,"YXZ"),r.updateMatrix(),Qt(i,"oldBlue",r.matrix),i.add(r);const l=new Wt;for(const h of[-1,1]){const c=-h*9.6;l.rod([h*3.9,-3.77,c],[h*4.92,1.37,c+1.47],.146,8409146,8,Pt.SteelSkin),l.rod([h*4.92,1.37,c+1.47],[h*4.47,1.23,c-.92],.069,10245691),s.push([n+h*4.57,c+.94,.26])}for(let h=-3;h<=3;h++){const c=new x(1.66,1.57,h*2.32).applyQuaternion(r.quaternion);s.push([n+c.x,c.z,.636])}i.add(l.build(a,{streamed:!0,outline:!1}))}else{const r=he("grandLiner",a,{outline:!1});r.rotation.y=Math.PI,r.updateMatrix(),Qt(i,"grandLiner",r.matrix,!0),i.add(r)}return{group:i,contacts:s}}function Do(a,t,e){const i=Kt(e),s=t==="gate"?Eo(a):t==="boats"?Io(a,i):t==="ruins"?Ro(a,i):No(a,t,i);return s.group.name=t,s}new x(1,0,0),new x(0,0,1),new x(0,1,0);const wt=(a,t)=>new x(a,0,t);[new qe([wt(.07,0),wt(-1.28,0),wt(-1.925,0),wt(-2.46,-.17),wt(-2.73,-.72),wt(-2.74,-1.36)]),new qe([wt(-2.782,1.207),wt(-2.682,.631),wt(-2.404,.178),wt(-1.937,0),wt(-1.28,0),wt(.07,0)])].map(a=>a.getLength()),\`\${vn}\${(-150).toFixed(1)}\`,\`\${\`
\${bn}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
\`}\${Dr}\${(ys/2).toFixed(1)}\${ys.toFixed(1)}\${(ys/2).toFixed(1)}\`,\`\${gn}\${Ye.length}\`,\`\${yn}\${Ye.length}\${Ye.length}\${po}\`;const ti=Kt(742832);if(Array.from({length:5120},()=>[ti(),ti(),ti(),ti(),ti()]),new x(1,0,0),typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const a=Yr(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const o of e.models)eo(o);return}const{id:i,slot:s}=e,n=[];let r;if(s.kind==="station"){const o=Ao(a,s.city,s.seed,!1),l=s.city?ki(Fo(a,s.city),n):void 0;r={id:i,model:ki(o.group,n),shore:l,contacts:o.supports}}else{const o=Do(a,s.kind,s.seed);r={id:i,model:ki(o.group,n),contacts:o.contacts}}t.postMessage(r,n)}}})();
`,er=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",El],{type:"text/javascript;charset=utf-8"});function qp(r){let t;try{if(t=er&&(self.URL||self.webkitURL).createObjectURL(er),!t)throw"";const e=new Worker(t,{name:r?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(El),{name:r?.name})}}function No(r,t,e,s,i,o){return`<label class="photo-dial"><span>${t}<output></output></span>
    <input type="range" id="lens-${r}" min="${e}" max="${s}" step="${i}" value="${o}"></label>`}function ti(r){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}</svg>`}function ao(r){return Math.max(1,Math.round(r))}function jp(r,t){return r>=1?{width:t,height:ao(t/r)}:{width:ao(t*r),height:t}}class Hp{constructor(t,e,s,i,o){g(this,"active",!1);g(this,"busy",!1);g(this,"focal",26);g(this,"softness",0);g(this,"exposure",0);g(this,"root",document.createElement("section"));g(this,"get",t=>this.root.querySelector("#"+t));g(this,"ratio",0);g(this,"edge",1920);g(this,"output",{width:1920,height:1080});g(this,"awaken",!1);g(this,"displayRatio",1);g(this,"pointer");g(this,"abort",new AbortController);this.mount=t,this.toggle=e,this.resize=s,this.render=i,this.reset=o;const n=this.root;n.className="photo-studio",n.hidden=!0,n.setAttribute("aria-label","摄影模式"),n.innerHTML=`
      <div class="photo-toolbar">
        <button id="exit-studio" aria-label="结束摄影，继续行驶" title="继续行驶 · Esc">
          ${ti('<path d="M20 12H4m7-7-7 7 7 7"/>')}<span>继续行驶</span></button>
        <button id="hide-studio" title="隐藏界面 · H" aria-label="隐藏界面，轻触画面恢复">
          ${ti('<path d="m3 3 18 18M9 5.5a11 11 0 0 1 13 6.5 17 17 0 0 1-3.2 4.4M5.3 7A15 15 0 0 0 2 12q5 9 14 6M10 10a3 3 0 0 0 4 4"/>')}</button>
      </div>
      <div class="photo-instruments">
        <div id="photo-panel">
          <div class="lens-title"><b>摄影模式</b><span id="focus-distance">车头对焦</span></div>
          ${No("length","焦距",12,125,.1,26)}
          ${No("depth","景深虚化",0,100,1,0)}
          ${No("exposure","曝光补偿",-2,2,.1,0)}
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
            ${ti('<path d="M4 7h5m5 0h6M4 17h10m5 0h1"/><circle cx="11" cy="7" r="2.4"/><circle cx="16" cy="17" r="2.4"/>')}
          </button>
          <button id="snap" aria-label="保存无界面 PNG" title="保存 PNG · Enter">
            ${ti('<circle cx="12" cy="12" r="9.9"/><circle cx="12" cy="12" r="7.5" fill="currentColor" stroke="none"/>')}
          </button>
          <button id="photo-reset" title="镜头复位 · R" aria-label="镜头复位">
            ${ti('<path d="M4 10a8.1 8.1 0 1 1 1 7M4 4v6h6"/>')}
          </button>
        </div>
      </div>`,t.append(n),this.get("exit-studio").onclick=()=>this.leave(),this.get("snap").onclick=()=>void this.save(),this.get("photo-reset").onclick=()=>this.reset(),this.get("hide-studio").onclick=()=>this.clean();const a=this.get("fold-studio"),l=this.get("photo-panel");a.onclick=()=>{l.hidden=!l.hidden,a.setAttribute("aria-expanded",String(!l.hidden))};const c=this.get("photo-ratio"),h=this.get("photo-pixels");c.onchange=()=>{this.ratio=+c.value,this.resize()},h.onchange=()=>{this.edge=+h.value,this.updateSize()};for(const d of["length","depth","exposure"]){const f=this.get("lens-"+d);f.oninput=()=>this.tune()}const u={signal:this.abort.signal};window.addEventListener("keydown",d=>{if(d.defaultPrevented||!this.active||this.awaken||d.ctrlKey||d.altKey||d.metaKey||d.repeat)return;const f=d.key.toLowerCase();if(f==="escape"||f==="p"){this.leave();return}if(f==="h"){this.clean();return}if(f==="r"){this.reset();return}f==="enter"&&!(d.target instanceof Element&&d.target.closest("button,select,input"))&&(d.preventDefault(),this.save())},u),t.addEventListener("pointerdown",d=>{this.active&&this.root.hidden&&(this.pointer={x:d.clientX,y:d.clientY})},u),t.addEventListener("pointerup",d=>{this.pointer&&this.root.hidden&&Math.hypot(d.clientX-this.pointer.x,d.clientY-this.pointer.y)<6&&this.clean(),this.pointer=void 0},u)}clean(){this.root.hidden=!this.root.hidden,this.mount.classList.toggle("clean",this.root.hidden)}tune(){const t=(e,s)=>{const i=this.get("lens-"+e);return i.parentElement.querySelector("output").value=s(+i.value),+i.value};this.focal=t("length",e=>e.toFixed(1)+" mm"),this.softness=t("depth",e=>e+"%")/100,this.exposure=t("exposure",e=>(e>0?"+":"")+e.toFixed(1)+" EV")}enter(t){this.active||(this.active=!0,this.awaken=!0,queueMicrotask(()=>{this.awaken=!1}),this.get("lens-length").value=String(X(t,12,125)),this.tune(),this.root.hidden=!1,this.mount.classList.add("photograph"),this.toggle(!0))}leave(){this.busy||(this.active=!1,this.root.hidden=!0,this.mount.classList.remove("photograph","clean"),this.toggle(!1))}updateSize(){this.output=jp(this.ratio||this.displayRatio,this.edge),this.get("photo-feedback").textContent=`PNG　${this.output.width} × ${this.output.height}　·　无界面`}layout(t,e){this.displayRatio=t/e;const s=this.active&&this.ratio?this.ratio:t/e,i=ao(Math.min(t,e*s)),o=ao(Math.min(e,t/s));return this.mount.style.setProperty("--frame-w",i+"px"),this.mount.style.setProperty("--frame-h",o+"px"),this.updateSize(),{width:i,height:o}}distance(t){const e="车头对焦　"+t.toFixed(1)+" m",s=this.get("focus-distance");s.textContent!==e&&(s.textContent=e)}async save(){if(this.busy)return;this.busy=!0;const t=this.get("snap"),e=this.get("photo-feedback");t.disabled=!0,e.textContent="正在冲印…";try{await this.render(this.output.width,this.output.height),e.textContent="已导出　"+this.output.width+" × "+this.output.height+" PNG"}catch{e.textContent="未能保存，请降低输出尺寸后重试",this.get("photo-panel").hidden=!1,this.root.hidden=!1,this.mount.classList.remove("clean")}finally{this.busy=!1,t.disabled=!1}}dispose(){this.abort.abort(),this.root.remove()}}function $p(r){const t=r==="starry",e=t?"#123679":"#fcfcf3",s=t?"#ffd267":"#ed3540",i=t?"#ffe19b":"#3d6682";return`<svg class="livery-car" viewBox="0 0 118 54" fill="none" aria-hidden="true">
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
  </svg>`}function Gp(r,t,e){return`<section class="popup chrome livery-panel" id="livery-panel" aria-label="列车涂装" hidden>
    <header><strong>列车涂装</strong>${r}</header>
    <div class="livery-list">
    ${Object.keys(di).map(s=>{const i=di[s];return`<button type="button" class="livery-ticket" id="coat-${s}" data-livery="${s}" aria-pressed="false">
        <span class="livery-print">${$p(s)}<span class="livery-lock" id="mask-${s}" hidden>${e}</span></span>
        <span class="livery-title"><small>SEA RAILWAY　/　${i.number}</small><b id="coat-title-${s}">${i.name}</b>
        <span id="coat-note-${s}">${i.subtitle}</span></span>
        <span class="livery-check">${t}</span>
      </button>`}).join("")}
    </div>
    <div id="livery-note" role="status"></div>
  </section>`}const sr=r=>Number(r.toFixed(1))+"×",Dl=Math.log(Os/.5),Xp=r=>{const t=.5*Math.exp(Dl*r/1e4),e=t<10?.1:t<100?1:t<1e3?5:25;return Math.min(Os,Number((e*Math.round(t/e)).toFixed(1)))},Zp={rift:"穿行于两片海之间",reef:"珊瑚与热带鱼群",polar:"浮冰与远方的雪峰",harbor:"浓雾中的旧港",starry:"群星下的海岸小镇"},Ni="dogestudios",ir=r=>["北","东北","东","东南","南","西南","西","西北"][Math.round(r/45)%8]+"风",Yp={orbit:'<path d="M4.8 8.5C2.6 9.5 1.5 10.7 1.5 12c0 3 4.7 5.1 10.5 5.1S22.5 15 22.5 12c0-1.4-1.3-2.6-3.4-3.6M5 17l-2-4 4-1"/><circle cx="12" cy="8" r="3.7"/><path d="M12 12v8.3"/>',palette:'<path d="M12 2.6c-5.5 0-9.6 4.2-9.6 9.3 0 5.5 4.5 9.5 9.9 9.5 1.8 0 2.6-1.4 1.9-2.9l-.7-1.6c-.6-1.5.1-2.4 1.7-2.4h2.6c2.2 0 3.8-1.6 3.8-4.1 0-4.6-4.3-7.8-9.6-7.8Z"/><g fill="currentColor" stroke="none"><circle cx="6.7" cy="12.9" r="1.5"/><circle cx="8.7" cy="8" r="1.5"/><circle cx="13.3" cy="6.8" r="1.5"/><circle cx="17" cy="9.4" r="1.45"/></g>',tick:'<path d="m5 12 4.4 4.6L19 7"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',letter:'<rect x="2.5" y="5" width="19" height="14" rx="2.7"/><path d="m3 7 9 6 9-6"/>',camera:'<path d="M3.4 6.5H7l1.6-2.4h6.8L17 6.5h3.6c.8 0 1.4.6 1.4 1.4v10.3c0 .9-.6 1.6-1.5 1.6h-17c-.9 0-1.5-.7-1.5-1.6V8c0-.9.6-1.5 1.4-1.5Z"/><circle cx="12" cy="13" r="4"/><path d="M18.8 9.7h.1"/>',flask:'<path d="M8 3h8m-6 0v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3M8 13h8"/><path d="M10 17h.01M14 16h.01"/>',logo:'<path d="M5 15V7q0-4 7-4t7 4v8q0 2-2 2H7q-2 0-2-2ZM5 11h14M9 6h6M7 17l-3 4m13-4 3 4M7 20h10"/><circle cx="8.3" cy="14" r=".65"/><circle cx="15.7" cy="14" r=".65"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.9 2.4"/>',gear:'<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',compact:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',refresh:'<path d="M4 10a8.1 8.1 0 1 1 1 7M4 4v6h6"/>',marker:'<path d="M12 22c3-4 7-8 7-13A7 7 0 0 0 5 9c0 5 4 9 7 13Z"/><circle cx="12" cy="9" r="2.5"/>'};function Ot(r){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.76"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Yp[r]}</svg>`}const zs=(r,t,e)=>`<button class="tool" id="${r}" title="${e}" aria-label="${e}">${Ot(t)}</button>`;function He(r,t,e,s,i){return`<label class="slider"><span>${t}<output id="${r}-value"></output></span>
    <input id="${r}" type="range" min="${e}" max="${s}" step="${i}"></label>`}function ce(r,t,e,s=i=>i===0?"关闭":i+" px"){return`<label class="setting"><span>${t}</span><select id="${r}">
    ${e.map(i=>`<option value="${i}">${s(i)}</option>`).join("")}</select></label>`}function or(){const r=navigator;return!!r.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(r.userAgent)||r.maxTouchPoints>0&&window.matchMedia?.("(pointer: coarse)").matches}function ye(r,t){return`<label class="setting"><span>${t}</span><input type="checkbox" id="${r}" role="switch"></label>`}function Kp(){const r=Object.entries(Yr).map(([t,e])=>`<optgroup label="${e}">${ze.filter(s=>s.kind===t).map(s=>`<option value="${s.seed}">${s.name}</option>`).join("")}</optgroup>`).join("");return`
    <section class="popup panel chrome debug-panel" id="debug-panel" aria-label="场景调试" hidden>
      <header><strong>场景调试</strong>${zs("close-debug","close","关闭调试面板")}</header>
      <label class="setting"><span>车站</span><select id="debug-city">
        <option id="debug-next" value="next">预告站</option>
        <option value="random">随机正常站</option>
        <option value="abandoned">废弃站台</option>
        <option value="cat">预告站 · 戴帽站长猫</option>
        <option value="umbrella">旧站 · 永远等车的人</option>
        ${r}
      </select></label>
      <button class="restore" id="debug-spawn">${Ot("refresh")}刷新车站</button>
      <div class="divider"></div>
      <h2>异境航段</h2>
      <div class="debug-grid">${Object.entries(Bi).map(([t,e])=>`<button data-passage="${t}">${e}</button>`).join("")}
        <button type="button" id="debug-letter" aria-pressed="false">${Ot("letter")}画家的来信</button></div>
      <div class="divider"></div>
      <h2>沿线景观</h2>
      <div class="debug-grid landmarks">${Object.entries(gl).map(([t,e])=>`<button data-wonder="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      ${["海面与天空","海岸小景","海洋生物","隐秘偶遇"].map((t,e)=>{const s=[0,9,19,29,34];return`<details class="encounter-list" ${e===0?"open":""}><summary>${t}</summary>
          <div class="debug-grid landmarks">${Object.entries(d1).slice(s[e],s[e+1]).map(([i,o])=>`<button data-encounter="${i}">${o}</button>`).join("")}</div></details>`}).join("")}
      <div class="divider"></div>
      <h2>对向列车</h2>
      <div class="debug-grid landmarks">${Object.entries(k1).map(([t,e])=>`<button data-train="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      <h2>特殊事件</h2>
      <div class="debug-grid">${Object.entries(gs).map(([t,e])=>`<button data-scene="${t}">${e.label}</button>`).join("")}</div>
      <p class="caption">近海雷击包含全屏白闪与镜头震动。事件结束后恢复原光照和天气。</p>
      <button class="restore" id="debug-auto">结束事件预览</button>
    </section>`}function Jp(){return`
  <div class="branding chrome"><span class="crest">${Ot("logo")}</span>
    <div><h1>海上电车</h1><span>SEA RAILWAY</span></div>
  </div>
  <div class="view-tools chrome">
    <button id="livery" class="view" type="button" aria-label="列车涂装" aria-controls="livery-panel" aria-expanded="false" title="列车涂装">
      ${Ot("palette")}<span>涂装</span>
    </button>
    <button id="view" class="view" type="button">
      ${Ot("orbit")}<span id="view-label">复位</span>
    </button>
    <button id="photo" class="view" type="button" title="摄影模式 · P" aria-label="摄影模式">
      ${Ot("camera")}<span>摄影</span>
    </button>
  </div>
  <div class="controls chrome">
    <button id="clock" class="clock" aria-label="调节时间流速" title="调节时间流速" aria-expanded="false">
      ${Ot("clock")}<span class="clock-body"><b id="clock-time">--:--</b><small id="location"></small></span>
      <span id="multiplier">1×</span>
    </button>
    <div class="actions">
      <button id="debug" class="tool" aria-label="场景调试" aria-expanded="false" aria-controls="debug-panel" title="场景调试" hidden>
        ${Ot("flask")}<span>调试</span>
      </button>
      ${zs("settings","gear","场景设置")}${zs("fullscreen","full","切换全屏 · F")}
    </div>
  </div>
  <section class="popup speed chrome" id="speed-panel" aria-label="时间流速" hidden>
    <header><strong>时间流速</strong>${zs("close-speed","close","关闭调速")}</header>
    <label class="slider"><span>昼夜光照<output id="rate-track-value"></output></span>
      <input type="range" min="0" max="10000" step="1" id="rate-track" aria-label="光照倍率"></label>
    <label class="setting exact-rate">精确倍率<input id="rate" type="number" inputmode="decimal" min=".5" max="${Os}" step=".1"></label>
    <div class="choices speeds">${[.5,1,5,10,50,100,1e3,Os].map(r=>`<button data-rate="${r}">${r}×</button>`).join("")}</div>
    <p class="caption">仅改变昼夜光照的流速。列车、站点和事件照常运行。点击「跟随当地」回到实时时刻。</p>
  </section>
  <section class="popup panel chrome" id="panel" aria-label="场景设置" hidden>
    <header><strong>场景设置</strong>${zs("close-panel","close","关闭设置")}</header>
    <div class="tabs"><button data-tab="space" aria-pressed="true">时间与天气</button>
      <button data-tab="journey" aria-pressed="false">列车与车站</button>
      <button data-tab="graphics" aria-pressed="false">画面品质</button></div>
    <div class="pages">
      <div id="space" class="page">
        <label class="setting"><span class="place">${Ot("marker")}观测地点</span>
          <select id="place">${Cs.map((r,t)=>`<option value="${t}">${r.name}</option>`).join("")}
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
        ${He("hour","时刻",0,24,1/60)}
        <div class="ticks"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        <div class="divider"></div>
        <div class="setting"><span>天气</span><button class="live" id="sync-weather">实时同步</button></div>
        <div class="choices" id="modes">${Object.entries(Ki).filter(([r])=>r!=="auto").map(([r,t])=>`<button data-mode="${r}">${t}</button>`).join("")}</div>
        <p class="caption" id="weather-hint">大雨可能触发雷击、全屏白闪及短暂震动。</p>
        <p class="caption" id="forecast"></p>
        ${ce("weatherPeriod","天气更新间隔",Mr,r=>r<60?r+" 秒":r/60+" 分钟")}
        <div class="divider"></div>
        ${ye("wind-manual","自定义风场")}
        <p class="caption" id="wind-report"></p>
        <div id="wind-controls" hidden>
          ${He("wind-angle","来风方向",0,359,1)}
          ${He("wind-speed","风速",0,20,.1)}
        </div>
        <button class="restore" id="restore">${Ot("refresh")}恢复真实时间和天气</button>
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
          ${Object.entries(Sr).map(([r,t])=>`<option value="${r}">${t}</option>`).join("")}
        </select></label>
        <button id="regenerate" class="restore" type="button">${Ot("refresh")}重新生成世界</button>
        <p class="caption">每次启动都会换一条线路。种子决定城市顺序与弯道，换轨道类型会保留站序。车站附近自动留直。</p>
        <div class="divider"></div>
        ${ye("stopAtStations","正常车站停车")}
        <p class="caption">到站开门，上下客共 10 秒。废弃站台直接通过。开始制动后，设置从下一站生效。</p>
        <div class="divider"></div>
        ${ce("stationFrequency","车站频率",Zi.map((r,t)=>t),r=>{const t=Zi[r];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">正常站和废弃站各占一半。间隔包含停车时间。穿越异境航段时，沿线车站会顺延。</p>
        <div class="divider"></div>
        ${ce("trafficFrequency","对向列车频率",Xi.map((r,t)=>t),r=>{const t=Xi[r];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">对向电车和高铁独立停靠正常站。夜间偶尔驶来的幽灵列车只在废站停留 5 秒。</p>
        <div class="divider"></div>
        ${ce("crowd","人群密度",[0,.5,1,1.5],r=>["无人","稀疏","适中","热闹"][r*2])}
        <p class="caption">影响站台和车厢。夜间旅客较少，废弃站台始终无人。</p>
        <div class="divider"></div>
        <strong>自由镜头</strong>
        <p class="caption">拖动环绕、上下俯仰，双指或滚轮缩放。方向键也可旋转。双击或按 R 复位，按 P 进入摄影模式。</p>
      </div>
      <div id="graphics" class="page" hidden>
        <div class="setting"><strong>画质预设</strong><output id="preset-name"></output></div>
        <div class="choices" id="presets" role="group" aria-label="画质预设">
          ${Object.keys(ui).map(r=>`<button data-preset="${r}">${r}</button>`).join("")}
        </div>
        <p id="performance" class="caption"></p>
        ${ce("frameLimit","帧率上限",br,r=>r?r+" FPS":"不限帧")}
        ${ye("adaptive","自动调节画质")}
        ${ye("powerSave","省电模式")}
        <p class="caption">自动调节以当前画质为上限，优先降低反射与阴影。省电模式最高 30 FPS。选择预设会退出这两种模式，保留帧率上限。</p>
        <div class="divider"></div>
        ${He("dpr","渲染分辨率 · DPR",.5,Sn,.1)}
        ${ye("antialias","边缘抗锯齿")}
        ${ye("multisample","增强多重采样")}
        <p class="caption">低配设备建议使用 1× 分辨率，打开边缘抗锯齿，关闭增强多重采样。</p>
        ${ye("outline","手绘轮廓")}
        ${He("inkWeight","手绘线宽",.5,1.8,.1)}
        ${ce("shadows","阴影贴图",yr)}
        ${ye("cloudShadows","移动云影")}
        ${ye("highlights","手绘星芒与高光")}
        ${ce("windowReflection","车窗动态倒影",wr)}
        ${ce("reflection","海面反射",Bo)}
        ${ye("fullReflection","每帧更新反射")}
        ${ce("detail","模型与海面细节",[0,1,2,3],r=>["精简","标准","精细","最高"][r])}
        ${ce("farDetail","远景模型精度",[0,1,2,3,4,5],r=>vr[r])}
        <div class="divider"></div>
        ${ce("cloudSegments","云模型精度",Dh,r=>r===6?"精简":r===12?"标准":"精细")}
        ${He("cloudCount","云群数量上限",2,Yi,1)}
        ${He("flora","水草与鱼群密度",0,Bs,.1)}
        ${He("particles","天气与特效密度",0,Bs,.1)}
      </div>
    </div>
  </section>
  ${Gp(zs("close-livery","close","关闭涂装面板"),Ot("tick"),Ot("lock"))}
  ${Kp()}
  <div id="notice" role="status" aria-live="polite">
    <div><div id="arrival"></div><small id="district"></small></div>
  </div>
  <div id="hint" role="status" hidden></div><div id="impact" aria-hidden="true"></div>`}class Qp{constructor(t,e,s,i){g(this,"root",document.createElement("div"));g(this,"abort",new AbortController);g(this,"idle");g(this,"hintTimer");g(this,"active",null);g(this,"lastLivery",-1);g(this,"lastLetter",!1);g(this,"matched",0);g(this,"unlocked",!1);g(this,"lastPreview");g(this,"lastPassage");g(this,"lastPassagePreview");g(this,"lastCity");g(this,"lastMinute",-1);g(this,"lastReport");g(this,"lastMode","");g(this,"lastHour",0);g(this,"announcement");g(this,"get",t=>this.root.querySelector("#"+t));g(this,"buttons",t=>Array.from(this.root.querySelectorAll(t)));g(this,"listen",(t,e,s)=>t.addEventListener(e,s,{signal:this.abort.signal}));g(this,"wake",()=>{this.root.hidden||(this.root.classList.remove("idle"),document.documentElement.classList.remove("no-pointer"),clearTimeout(this.idle),this.active||(this.idle=window.setTimeout(()=>{this.root.classList.add("idle"),document.documentElement.classList.add("no-pointer")},3e3)))});g(this,"routeSignature","");g(this,"lastWhite",0);g(this,"lastPier");this.state=e,this.changed=s,this.debug=i,this.root.className="hud",this.root.innerHTML=Jp(),t.append(this.root);const o=(n,a)=>this.listen(this.get(n),"click",a);o("view",()=>this.changed("view")),o("photo",()=>this.changed("photo")),o("livery",()=>{this.syncLivery(),this.open("livery-panel")}),o("close-livery",()=>this.open(null));for(const n of this.buttons("[data-livery]"))this.listen(n,"click",()=>{this.debug.chooseLivery(n.dataset.livery)&&(this.syncLivery(),this.open(null))});o("clock",()=>this.open("speed-panel")),o("settings",()=>this.open("panel")),o("close-panel",()=>this.open(null)),o("close-speed",()=>this.open(null)),o("fullscreen",()=>void this.fullscreen()),this.listen(document,"fullscreenchange",()=>{this.get("fullscreen").innerHTML=Ot(document.fullscreenElement?"compact":"full")}),this.listen(window,"pointermove",this.wake),this.listen(window,"pointerdown",n=>{this.wake(),this.active&&n.target instanceof Element&&!n.target.closest(".popup,#clock,#settings,#debug,#livery")&&this.open(null)}),this.listen(window,"keydown",n=>{this.wake();const a=n;if(!this.root.hidden){if(a.key==="Escape"&&this.open(null),a.target instanceof HTMLElement&&(a.target.isContentEditable||a.target.matches("input,select,textarea"))){this.matched=0;return}this.unlocked||this.unlock(a),!a.repeat&&!a.ctrlKey&&!a.metaKey&&!a.altKey&&!this.active&&(["r","v"].includes(a.key.toLowerCase())&&this.changed("view"),a.key.toLowerCase()==="p"&&(a.preventDefault(),this.changed("photo"))),!a.repeat&&!a.ctrlKey&&!a.metaKey&&!a.altKey&&a.key.toLowerCase()==="f"&&this.fullscreen()}}),this.buttons("[data-tab]").forEach(n=>{this.listen(n,"click",()=>{const a=n.dataset.tab;for(const l of this.buttons("[data-tab]"))l.setAttribute("aria-pressed",String(n===l));this.get("journey").hidden=a!=="journey",this.get("graphics").hidden=a!=="graphics",this.get("space").hidden=a!=="space"})}),this.listen(window,"blur",()=>{this.matched=0}),this.listen(window,"pagehide",()=>{this.matched=0,this.get("debug-code").value="",this.get("code-error").hidden=!0,this.get("debug-entry").hidden=!or(),this.unlocked&&(this.unlocked=!1,this.debug.trigger({kind:"auto"}),this.get("debug").hidden=!0,this.active==="debug-panel"&&this.open(null),this.get("hint").hidden=!0)}),this.bindDebug(),this.bindTime(),this.bindQuality(),this.bindJourney(),this.syncLivery(),this.sync(),this.wake()}unlock(t){if(t.repeat||t.key==="Shift")return;if(t.isComposing||t.ctrlKey||t.metaKey||t.altKey||t.key.length!==1){this.matched=0;return}const e=Ni.slice(0,this.matched)+t.key.toLowerCase();for(this.matched=e.length;this.matched>0&&!Ni.startsWith(e.slice(-this.matched));)this.matched--;this.matched===Ni.length&&this.enableDebug()}enableDebug(){this.unlocked=!0,this.matched=0,this.get("debug-entry").hidden=!0,this.get("debug").hidden=!1,this.message("已开启场景调试")}bindDebug(){const t=this.get("debug-entry"),e=this.get("debug-code"),s=this.get("code-error");if(t.hidden=!or(),this.listen(e,"input",()=>{s.hidden=!0,e.removeAttribute("aria-invalid")}),this.listen(t,"submit",o=>{if(o.preventDefault(),e.value.trim().toLowerCase()!==Ni){s.hidden=!1,e.setAttribute("aria-invalid","true"),e.focus(),e.select();return}e.value="",e.removeAttribute("aria-invalid"),e.blur(),this.enableDebug(),this.syncDebug(),this.open("debug-panel"),this.get("debug-panel").scrollTop=0}),window.visualViewport&&!t.hidden){const o=()=>{const n=window.visualViewport,a=this.get("panel"),l=a.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&["text","number"].includes(document.activeElement.type);a.classList.toggle("editing",l),l&&(a.style.setProperty("--visible-height",n.height+"px"),a.style.setProperty("--visible-top",n.offsetTop+"px"),document.activeElement?.scrollIntoView({block:"nearest"}))};this.listen(window.visualViewport,"resize",o),this.listen(this.get("panel"),"focusin",o),this.listen(this.get("panel"),"focusout",()=>this.get("panel").classList.remove("editing"))}const i=o=>{if(!this.unlocked)return;(o.kind==="station"||o.kind==="wonder"||o.kind==="passage"||o.kind==="letter")&&this.announcement?.cancel();const n=this.debug.trigger(o);if(n){this.message(n);return}this.syncDebug(),this.open(null),o.kind==="passage"&&(this.lastPassage=void 0),o.kind==="preview"&&this.message("预览 · "+gs[o.event].label),o.kind==="auto"&&this.message("已恢复当前时空设置")};this.listen(this.get("debug"),"click",()=>{this.unlocked&&(this.syncDebug(),this.open("debug-panel"))}),this.listen(this.get("close-debug"),"click",()=>this.open(null)),this.listen(this.get("debug-spawn"),"click",()=>{const o=this.get("debug-city").value,n=o==="random"||o==="abandoned"||o==="cat"||o==="umbrella"?o:ze.find(a=>a.seed===Number(o))??"next";i({kind:"station",choice:n})});for(const o of this.buttons("[data-passage]"))this.listen(o,"click",()=>i({kind:"passage",scene:o.dataset.passage}));for(const o of this.buttons("[data-wonder]"))this.listen(o,"click",()=>i({kind:"wonder",site:o.dataset.wonder}));for(const o of this.buttons("[data-encounter]"))this.listen(o,"click",()=>i({kind:"encounter",scene:o.dataset.encounter}));for(const o of this.buttons("[data-train]"))this.listen(o,"click",()=>i({kind:"train",train:o.dataset.train}));for(const o of this.buttons("[data-scene]"))this.listen(o,"click",()=>i({kind:"preview",event:o.dataset.scene}));this.listen(this.get("debug-letter"),"click",()=>i({kind:"letter"})),this.listen(this.get("debug-auto"),"click",()=>i({kind:"auto"}))}syncDebug(){this.lastCity=this.debug.nextCity,this.lastPreview=this.debug.preview,this.get("debug-next").textContent="预告站 · "+this.lastCity.name,this.lastPassagePreview=this.debug.previewPassage,this.get("debug-letter").setAttribute("aria-pressed",String(!!this.debug.letter));const t=this.debug.letter?"画家的来信":this.lastPreview?gs[this.lastPreview].label:this.lastPassagePreview?Bi[this.lastPassagePreview]:"";this.get("debug-auto").hidden=!t;const e=this.get("debug");e.classList.toggle("playing",!!t),e.title=t?"场景调试 · 正在预览"+t:"场景调试";for(const s of this.buttons("[data-passage]"))s.setAttribute("aria-pressed",String(s.dataset.passage===this.lastPassagePreview));e.setAttribute("aria-label",e.title);for(const s of this.buttons("[data-scene]"))s.setAttribute("aria-pressed",String(s.dataset.scene===this.lastPreview))}photo(t){this.open(null),this.root.hidden=t,t?(clearTimeout(this.idle),this.announcement?.cancel(),document.documentElement.classList.remove("no-pointer")):this.wake()}open(t){this.active=this.active===t?null:t,this.active==="panel"&&this.syncRoute(),this.get("panel").hidden=this.active!=="panel",this.get("speed-panel").hidden=this.active!=="speed-panel",this.get("debug-panel").hidden=this.active!=="debug-panel",this.get("livery-panel").hidden=this.active!=="livery-panel",this.get("livery").setAttribute("aria-expanded",String(this.active==="livery-panel")),this.get("debug").setAttribute("aria-expanded",String(this.active==="debug-panel")),this.get("settings").setAttribute("aria-expanded",String(this.active==="panel")),this.get("clock").setAttribute("aria-expanded",String(this.active==="speed-panel")),this.wake()}commit(t){this.lastMinute=-1,this.sync(),Vh(this.state),this.changed(t)}bindTime(){const t=n=>this.get(n),e=this.state,s=this.get("weatherPeriod");s.value=String(e.weatherPeriod),this.listen(s,"change",()=>{e.weatherPeriod=Number(s.value),this.commit("poll")}),this.listen(this.get("place"),"change",()=>{const n=Number(t("place").value);if(n<0){t("latitude").focus();return}e.place={...Cs[n]},this.commit("place")}),this.listen(this.get("coordinates"),"submit",n=>{n.preventDefault();const a=t("latitude").valueAsNumber,l=t("longitude").valueAsNumber,c=Cs.find(h=>h.lat===a&&h.lon===l);e.place=c?{...c}:{name:"自定义",lat:a,lon:l,tz:""},this.commit("place")}),this.listen(t("hour"),"input",()=>{e.manualHour=t("hour").valueAsNumber,this.lastHour=e.manualHour,this.commit("time")});const i=n=>{e.manualHour===null&&(e.rate!==1||n!==1)&&(e.manualHour=this.lastHour),e.rate=n,this.commit("rate")};this.listen(t("rate-track"),"input",()=>i(Xp(t("rate-track").valueAsNumber)));const o=t("rate");this.listen(o,"change",()=>{const n=o.valueAsNumber;i(Number.isFinite(n)?Math.min(Os,Math.max(.5,Math.round(n*10)/10)):e.rate)}),this.listen(o,"keydown",n=>{n.key==="Enter"&&o.blur()}),this.listen(t("wind-manual"),"change",()=>{const n=this.lastReport??Wo(e.place),a=Vo(Ze(n,e.weather));e.wind=t("wind-manual").checked?{direction:Math.round(a.direction)%360,speed:Math.min(20,Math.round(a.speed*10)/10)}:null,this.commit("wind")});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"input",()=>{e.wind&&(e.wind.direction=t("wind-angle").valueAsNumber,e.wind.speed=t("wind-speed").valueAsNumber,this.updateBar(n),this.lastMinute=-1)});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"change",()=>this.commit("wind"));this.buttons("[data-rate]").forEach(n=>this.listen(n,"click",()=>{i(Number(n.dataset.rate))})),this.buttons("[data-mode]").forEach(n=>this.listen(n,"click",()=>{e.weather=n.dataset.mode,this.commit("weather")})),this.listen(this.get("sync-time"),"click",()=>{e.rate=1,e.manualHour=null,this.commit("time")}),this.listen(this.get("sync-weather"),"click",()=>{e.weather="auto",this.commit("weather")}),this.listen(this.get("restore"),"click",()=>{e.manualHour=null,e.rate=1,e.weather="auto",e.wind=null,this.commit("restore")})}syncLivery(){const t=this.debug.collection,e=!!this.debug.letter;this.lastLivery=t.revision,this.lastLetter=e,this.get("livery").classList.toggle("starry",t.selected==="starry");for(const s of this.buttons("[data-livery]")){const i=s.dataset.livery,o=i==="starry"&&!t.unlocked;s.disabled=o||e,s.setAttribute("aria-pressed",String(i===t.selected)),s.classList.toggle("sealed",o),this.get("mask-"+i).hidden=!o,this.get("coat-title-"+i).textContent=o?"未发现的涂装":di[i].name,this.get("coat-note-"+i).textContent=o?t.seen?"一封午后的来信":"藏在一片星空里":di[i].subtitle}this.get("livery-note").textContent=e?"演出结束后可更换涂装":t.persistent?t.unlocked?"已收藏 2 / 2　·　涂装会自动保存":t.seen?"晴朗的午后，留意海上的无名站。":"已收藏 1 / 2　·　涂装会自动保存":"本次选择仅在当前页面保留",this.syncView()}syncView(){const t=!!this.debug.letter||this.debug.passage==="starry",e=this.get("view");e.disabled=t,this.get("view-label").textContent=t?"跟随星光":"复位",e.title=t?"剧情结束后恢复原视角":"镜头复位 · R / 双击",e.setAttribute("aria-label",e.title)}syncRoute(){const t=this.debug.route.itinerary,e=t.seed+"/"+t.next.name;if(this.routeSignature===e)return;this.routeSignature=e;const s=Kr(t.seed);this.get("route-code").textContent=s,this.get("replay-seed").placeholder=s;const i=t.order;this.get("next-stops").innerHTML=i.slice(0,3).map(o=>`<span>${o.name}</span>`).join(""),this.get("station-sequence").innerHTML=i.map(o=>`<li>${o.name}</li>`).join("")}bindJourney(){const t=this.get("stopAtStations");t.checked=this.state.stopAtStations,this.listen(t,"change",()=>{this.state.stopAtStations=t.checked,this.commit("journey")});const e=this.get("trackType");e.value=this.state.trackType,this.listen(e,"change",()=>{this.state.trackType=e.value,this.commit("journey")});const s=i=>{this.debug.regenerate(this.state,i),this.get("replay-seed").value="",this.get("route-map").open=!1,this.announcement?.cancel(),this.syncRoute(),this.syncView(),this.message("已出发 · 下一站　"+this.debug.nextCity.name)};this.listen(this.get("regenerate"),"click",()=>s()),this.listen(this.get("seed-form"),"submit",i=>{i.preventDefault();const o=this.get("replay-seed").value.trim();/^[a-f0-9]{8}$/i.test(o)&&s(parseInt(o,16))}),this.syncRoute();for(const i of["stationFrequency","trafficFrequency","crowd"]){const o=this.get(i);o.value=String(this.state[i]),this.listen(o,"change",()=>{this.state[i]=Number(o.value),this.commit("journey")})}this.syncView()}bindQuality(){const t=this.state,e=t.quality,s=Object.keys(e),i=["adaptive","powerSave"],o=this.buttons("[data-preset]"),n=this.get("frameLimit"),a=()=>{const l=Bh(e);this.get("preset-name").textContent=l;for(const c of o)c.setAttribute("aria-pressed",String(c.dataset.preset===l));for(const c of s){const h=this.get(c);h.type==="checkbox"?h.checked=!!e[c]:h.value=String(e[c]),this.updateBar(c)}this.get("inkWeight").disabled=!e.outline,this.get("multisample").disabled=!e.antialias,this.get("fullReflection").disabled=!e.reflection&&!e.windowReflection;for(const c of i)this.get(c).checked=t[c];n.value=String(t.frameLimit)};for(const l of o)this.listen(l,"click",()=>{Object.assign(e,ui[l.dataset.preset]),t.adaptive=t.powerSave=!1,a(),this.commit("quality")});this.listen(n,"change",()=>{t.frameLimit=Number(n.value),this.commit("quality")});for(const l of i){const c=this.get(l);this.listen(c,"change",()=>{t[l]=c.checked,this.commit("quality")})}for(const l of s){const c=this.get(l);c.type==="range"&&this.listen(c,"input",()=>this.updateBar(l)),this.listen(c,"change",()=>{Object.assign(e,{[l]:c.type==="checkbox"?c.checked:Number(c.value)}),a(),this.commit("quality")})}a()}performance(t,e,s,i){const o=zr(this.state),n=[e.x+" × "+e.y,i===void 0?"测量中":Math.round(i)+" FPS"];o&&n.push("上限 "+o),this.state.powerSave&&n.push("省电"),this.state.adaptive&&n.push(s?"自动降低 "+s+" 级":"自动 · 原画质"),t.dpr<this.state.quality.dpr&&n.push("实际 "+t.dpr.toFixed(2)+"×"),this.get("performance").textContent=n.join(" · ")}updateBar(t){const e=this.get(t);if(e.type!=="range")return;const s=e.valueAsNumber,i=(s-Number(e.min))/(Number(e.max)-Number(e.min));e.style.setProperty("--progress",i*100+"%"),this.get(t+"-value").textContent=t==="hour"?Yn(s):t==="wind-angle"?ir(s)+" · "+s+"°":t==="wind-speed"?s.toFixed(1)+" m/s":t==="dpr"||t==="rate"||t==="inkWeight"?s.toFixed(1)+"×":t==="flora"||t==="particles"?Math.round(s*100)+"%":String(s)}sync(){const t=this.state,e=(s,i)=>{this.get(s).value=String(i)};e("place",Cs.findIndex(s=>s.lat===t.place.lat&&s.lon===t.place.lon)),e("latitude",t.place.lat),e("longitude",t.place.lon),e("rate",t.rate),e("rate-track",Math.round(1e4*Math.log(t.rate/.5)/Dl)),this.updateBar("rate-track"),this.get("rate-track").setAttribute("aria-valuetext",sr(t.rate)),this.get("rate-track-value").textContent=this.get("multiplier").textContent=sr(t.rate),this.get("sync-time").setAttribute("aria-pressed",String(t.manualHour===null&&t.rate===1)),this.get("sync-weather").setAttribute("aria-pressed",String(t.weather==="auto")),this.get("wind-manual").checked=!!t.wind,this.get("wind-controls").hidden=!t.wind,t.wind&&(e("wind-angle",t.wind.direction),e("wind-speed",t.wind.speed),this.updateBar("wind-angle"),this.updateBar("wind-speed"));for(const s of this.buttons("[data-rate]"))s.setAttribute("aria-pressed",String(Number(s.dataset.rate)===t.rate));for(const s of this.buttons("[data-mode]"))s.setAttribute("aria-pressed",String(s.dataset.mode===t.weather))}tick(t,e,s=0){this.lastWhite!==s&&(this.get("impact").style.opacity=String(s),this.lastWhite=s),this.active==="panel"&&this.syncRoute(),this.lastPassage!==this.debug.passage&&this.syncView();const i=this.lastLetter!==!!this.debug.letter;(i||this.lastLivery!==this.debug.collection.revision)&&(i&&this.debug.letter&&(this.announcement?.cancel(),this.active&&this.open(null)),this.syncLivery(),this.lastMinute=-1),this.unlocked&&(i||this.lastCity!==this.debug.nextCity||this.lastPreview!==this.debug.preview||this.lastPassagePreview!==this.debug.previewPassage)&&this.syncDebug();const o=this.debug.passage,n=this.debug.letter;n&&n!==this.lastPier&&n.dwell>=0&&(this.lastPier=n,this.announce("画家的来信","无名站 · 午后停靠")),o&&this.lastPassage!==o&&this.announce("驶入 · "+Bi[o],n?"画家的来信 · 星月镜海":Zp[o]),this.lastHour=t;const a=Math.floor(t*60);if(this.lastMinute===a&&this.lastReport===e&&this.lastMode===this.state.weather&&this.lastPassage===this.debug.passage)return;this.lastPassage=this.debug.passage,this.lastReport=e,this.lastMinute=a,this.lastMode=this.state.weather;const l=Br(this.lastPassage,Ze(e,this.debug.letter?"clear":this.state.weather)),c=l.kind,h=Vo(l,this.state.wind),u=this.state.wind?"手动":l.wind?"气象观测":"随天气变化";this.get("wind-report").textContent=u+" · "+(h.speed===0?"静风":ir(h.direction)+" · "+h.speed.toFixed(1)+" m/s"),this.get("weather-hint").textContent=c==="moderateSnow"||c==="heavySnow"?"持续降雪 20 秒后结冰，结冰后"+(c==="heavySnow"?" 20～40 秒":" 30～60 秒")+"逐渐积雪。":"大雨可能触发雷击、全屏白闪及短暂震动。",this.get("location").textContent=(this.lastPassage?Bi[this.lastPassage]:this.state.place.name)+" · "+Ki[c],this.get("clock-time").textContent=Yn(this.lastHour);const d=this.get("hour");d.matches(":active")||(d.value=String(Math.floor(t*60)/60)),this.updateBar("hour"),this.get("zone").textContent=e.tz||"按经度估算时区";const f=e.sunrise&&e.sunset?"  ·  日出 "+e.sunrise.slice(11,16)+"  日落 "+e.sunset.slice(11,16):"";this.get("forecast").textContent=e.offline?"离线天气 · "+Ki[e.kind]+"  /  Open-Meteo":"Open-Meteo  ·  云量 "+Math.round(e.cloud*100)+"%"+f}pass(t,e=!1){this.announce((e?"到站 · ":"正在经过 · ")+t.name,Yr[t.kind])}announce(t,e){this.get("arrival").textContent=t,this.get("district").textContent=e,this.announcement?.cancel(),this.announcement=this.get("notice").animate([{opacity:0,transform:"translate(-50%, 10px)",offset:0,easing:"ease-out"},{opacity:1,transform:"translate(-50%, 0)",offset:.34/2.8},{opacity:1,transform:"translate(-50%, 0)",offset:2.34/2.8,easing:"ease-in-out"},{opacity:0,transform:"translate(-50%, -7px)",offset:1}],{duration:2800,easing:"linear"})}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.message("当前宿主由系统控制全屏")}}message(t){const e=this.get("hint");e.textContent=t,e.hidden=!1,clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>e.hidden=!0,3e3)}dispose(){clearTimeout(this.idle),clearTimeout(this.hintTimer),this.announcement?.cancel(),this.abort.abort(),this.root.remove(),document.documentElement.classList.remove("no-pointer")}}class tm{constructor(){g(this,"level",0);g(this,"elapsed",0);g(this,"frames",0);g(this,"slow",0);g(this,"stable",0);g(this,"recoveryWindows",8);g(this,"sinceUpgrade",1/0)}reset(t){this.elapsed=this.frames=this.slow=this.stable=0,t&&(this.level=0,this.recoveryWindows=8,this.sinceUpgrade=1/0)}sample(t,e,s){if(t<=0||(this.elapsed+=t,this.frames++,this.elapsed<2))return;const i=this.frames/this.elapsed;return this.elapsed=this.frames=0,s&&(this.sinceUpgrade++,this.slow=i<e*.84?this.slow+1:0,this.stable=i>=e*.955?this.stable+1:0,this.slow>=2&&this.level<4?(this.sinceUpgrade<=4&&(this.recoveryWindows=Math.min(60,this.recoveryWindows*2)),this.level++,this.sinceUpgrade=1/0,this.reset(!1)):this.stable>=this.recoveryWindows&&this.level>0&&(this.level--,this.sinceUpgrade=0,this.reset(!1))),i}}function em(r){const t=Wh(),e=new Zh(t.place,t.weatherPeriod),s=new tm;let i=Xn(t,0),o,n=-1/0,a=0;const l=new Hh,c=new js(42,1,.11,650),h=new t0(c),u=window.matchMedia?.("(prefers-reduced-motion: reduce)"),d=new AbortController,f=window;let m=!1,p=!1,x=!1,y=!1,v=0,b=0,w=e.report.tz;function M(){o=void 0,w=e.report.tz,l.setHour(t.manualHour,w,e.report.offset)}M();function k(){const L=new wh({alpha:!1,antialias:!1,powerPreference:"high-performance",stencil:!1});return L.domElement.setAttribute("aria-label","海上电车实时三维场景"),r.prepend(L.domElement),L.domElement.addEventListener("webglcontextlost",F=>{F.preventDefault(),L===z&&(x=!0,V(),C.message("图形上下文已暂停，正在等待恢复"))}),L.domElement.addEventListener("webglcontextrestored",()=>{L===z&&(x=!1,I(),V())}),L}const z=k();h.bind(z.domElement,d.signal);const A=z.getContext(),T=Math.min(z.capabilities.maxTextureSize,A.getParameter(A.MAX_RENDERBUFFER_SIZE)),P=new sf((L,F)=>C.pass(L,F),Vp,()=>new qp({name:"sea-scenery"}));P.configureJourney(t);const C=new Qp(r,t,L=>{(L==="place"||L==="time"||L==="weather"||L==="restore")&&P.cancelPreview(),L==="place"&&e.setPlace(t.place),(L==="time"||L==="restore"||L==="place")&&M(),L==="poll"&&e.setPeriod(t.weatherPeriod),L==="journey"&&P.configureJourney(t),L==="view"&&h.reset(),L==="photo"&&E.enter(h.focal),L==="quality"&&(s.reset(!0),I())},P),E=new Hp(r,L=>{C.photo(L),h.photo(L),P.palette.u.uLens.value.set(40,0,0,Number(L)),b=a=0,I()},I,O,()=>h.reset());function I(){const{width:L,height:F}=E.layout(Math.max(1,r.clientWidth),Math.max(1,r.clientHeight)),j=L/F;i=Xn(t,s.level);const G=i.antialias&&i.multisample?8388608:16777216;i.dpr=Math.min(i.dpr,T/Math.max(L,F),Math.sqrt(G/(L*F))),i.shadows=Math.min(i.shadows,T),i.reflection=Math.min(i.reflection,T,Math.floor(T*j)),i.windowReflection=Math.min(i.windowReflection,T);const st=P.palette.u.uViewport.value;(z.getPixelRatio()!==i.dpr||st.x!==Math.floor(L*i.dpr)||st.y!==Math.floor(F*i.dpr))&&z.setDrawingBufferSize(L,F,i.dpr),h.resize(L,F),P.configure(i,L,F),C.performance(i,st,s.level),s.reset(!1),a=0}function D(L){const F=h.update(L,P,!!u?.matches,E.focal),j=h.range;P.palette.u.uLens.value.set(j,E.softness,E.exposure,1),P.draw(z,c,F),E.distance(j)}async function O(L,F){if(x||Math.max(L,F)>T)throw new Error("输出超过显卡限制");let j;try{z.setDrawingBufferSize(L,F,1);const pt={...i,dpr:1,antialias:!0,multisample:i.multisample&&L*F<3686401,fullReflection:!0,reflection:Math.min(T,Math.floor(T*L/F),Math.max(i.reflection,960))};if(h.resize(L,F),P.configure(pt,L,F),D(0),A.drawingBufferWidth!==L||A.drawingBufferHeight!==F||A.isContextLost())throw new Error("渲染缓冲不足");j=new Promise((mt,bt)=>z.domElement.toBlob(xt=>xt?mt(xt):bt(new Error("PNG 编码失败")),"image/png"))}finally{I(),b=0,x||D(0)}const G=await j,st=URL.createObjectURL(G),rt=document.createElement("a");rt.href=st,rt.download="海上电车-"+Kr(P.worldSeed)+"-"+new Date().toISOString().replace(/[:-]/g,"").slice(0,15)+".png",document.body.append(rt),rt.click(),rt.remove(),setTimeout(()=>URL.revokeObjectURL(st),6e4)}function W(L){if(!p)return;const F=zr(t);if(F&&L+.5<a){v=requestAnimationFrame(W);return}if(F){const bt=1e3/F;a=(a&&L-a<bt?a:L)+bt}const j=b===0?0:X((L-b)/1e3,0,1);if(b=L,E.active){D(j),v=requestAnimationFrame(W);return}w!==e.report.tz&&M();const G=l.tick(j,t.rate,w,e.report.offset);(!o||Math.abs(G.utc-n)>=1e3)&&(o=Ji(G.utc,t.place.lat,t.place.lon),n=G.utc);const st=Ze(e.report,t.weather);P.update(j,o,st,G.dateId,i,t.wind,G.hour,G.utc,t.rate);const rt=h.update(j,P,!!u?.matches);P.storm.shake(c),P.draw(z,c,rt),C.tick(G.hour,e.report,P.storm.white);const pt=s.level,mt=s.sample(j,Math.min(F||60,60),t.adaptive);pt!==s.level&&I(),mt!==void 0&&C.performance(i,P.palette.u.uViewport.value,s.level,mt),v=requestAnimationFrame(W)}function V(){const L=!document.hidden&&!m&&!x&&!y;L!==p&&(p=L,e.setActive(L),b=a=0,s.reset(!1),o=void 0,L?v=requestAnimationFrame(W):cancelAnimationFrame(v))}const Z=L=>{m=L,V()};f.wallpaperPropertyListener={setPaused:Z},f.livelyWallpaperPlaybackChanged=L=>{try{const F=typeof L=="string"?JSON.parse(L):L;typeof F?.IsPaused=="boolean"&&Z(F.IsPaused)}catch{}};const q={signal:d.signal};return window.addEventListener("resize",I,q),window.addEventListener("storage",L=>{L.key===Uo&&P.collection.refresh()},q),document.addEventListener("visibilitychange",V,q),window.addEventListener("pagehide",()=>Z(!0),q),window.addEventListener("pageshow",L=>{L.persisted&&(E.active&&E.leave(),P.regenerate(t)),Z(!1)},q),I(),V(),()=>{y=!0,V(),d.abort(),delete f.wallpaperPropertyListener,delete f.livelyWallpaperPlaybackChanged,E.dispose(),C.dispose(),P.dispose(),z.dispose(),z.domElement.remove()}}const ro=document.querySelector("#app"),sm=Object.assign({"./assets/models/along.srm":bh,"./assets/models/architecture.srm":Mh,"./assets/models/coast.srm":kh,"./assets/models/crossing.srm":Sh,"./assets/models/harbor.srm":zh,"./assets/models/landscape.srm":Ah,"./assets/models/motorway.srm":Th,"./assets/models/passengers.srm":Ph,"./assets/models/polar.srm":_h,"./assets/models/reef.srm":Ch,"./assets/models/starry.srm":Rh,"./assets/models/stations.srm":Lh,"./assets/models/train.srm":Ih,"./assets/models/whale.srm":Eh});async function im(){const r=document.createElement("div");return r.className="departure",r.textContent="海上电车　·　准备发车",ro.append(r),await Promise.all(Object.entries(sm).map(async([t,e])=>{const s=await fetch(e);if(!s.ok||!s.body)throw new Error(t+" HTTP "+s.status);const i=await new Response(s.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();qr(i,/\/(architecture|stations|coast|along)\.srm$/.test(t))})),r.remove(),em(ro)}im().then(r=>{}).catch(r=>{console.error(r),ro.classList.add("fatal"),ro.textContent="无法启动海上电车。请确认模型资源可访问，并使用支持 WebGL 2 的新版浏览器。"});
