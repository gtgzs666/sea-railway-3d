var ha=Object.defineProperty;var ca=(r,t,e)=>t in r?ha(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var y=(r,t,e)=>ca(r,typeof t!="symbol"?t+"":t,e);import{V as Ot,a as R,M as V,O as Ri,B as Vt,F as oe,b as _e,c as ts,I as nt,d as q,S as hs,C as is,Q as zt,e as Ue,T as ua,L as da,f as tt,g as Ss,E as Yn,h as fa,i as pa,j as Q,k as Li,l as le,m as et,n as ri,o as Qt,D as It,p as ma,q as Jn,U as Qn,W as We,P as Ds,r as Xt,N as li,G as O,s as mt,t as bt,u as Ii,v as ga,w as Ei,x as Ni,y as ie,R as va,z as Di,A as Fi,H as Oi,J as je,K as Bi,X as Te,Y as Ui,Z as ke,_ as to,$ as xa,a0 as ya,a1 as cs,a2 as wa,a3 as eo,a4 as so,a5 as ba,a6 as Ma,a7 as hi,a8 as io,a9 as Sa,aa as es,ab as no,ac as Zt,ad as ze,ae,af as ns,ag as ka,ah as za,ai as Aa,aj as _a,ak as Ta,al as Pa,am as oo,an as Ca,ao as Ra,ap as La,aq as ao,ar as ks,as as Ia,at as Ea,au as Na,av as Da,aw as ro,ax as Fa,ay as Oa,az as Ba,aA as Ua,aB as Wa,aC as Va,aD as qa,aE as lo,aF as ja,aG as Ji,aH as Qi,aI as tn,aJ as en,aK as sn,aL as Ha,aM as Ga,aN as $a}from"./three-B8Dn392u.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(i){if(i.ep)return;i.ep=!0;const n=e(i);fetch(i.href,n)}})();const Xa=""+new URL("along-BlI54UVL.srm",import.meta.url).href,Za=""+new URL("architecture-DwGKoOVQ.srm",import.meta.url).href,Ka=""+new URL("coast-BRWXThab.srm",import.meta.url).href,Ya=""+new URL("crossing-CvUdWLKJ.srm",import.meta.url).href,Ja=""+new URL("harbor-CgNFOgOk.srm",import.meta.url).href,Qa=""+new URL("landscape-RlkfYW_s.srm",import.meta.url).href,tr=""+new URL("passengers-BDHo7rMG.srm",import.meta.url).href,er=""+new URL("polar-D_FO1KNl.srm",import.meta.url).href,sr=""+new URL("reef-DnJUUAVz.srm",import.meta.url).href,ir=""+new URL("starry-DLJgIksC.srm",import.meta.url).href,nr=""+new URL("stations-DS6DtnGE.srm",import.meta.url).href,or=""+new URL("train-2VaGtgxP.srm",import.meta.url).href,ar=""+new URL("whale-NXKbkCZ1.srm",import.meta.url).href,X=10.5,Wi=240*X,W=7.8,Ht=12.613,zs=[{label:"高",min:15,max:30},{label:"中",min:30,max:60},{label:"低",min:60,max:120},{label:"极低",min:120,max:240}],As=[{label:"高",min:30,max:45},{label:"中",min:30,max:60},{label:"低",min:45,max:75},{label:"极低",min:60,max:120}],ci=100,os=10,Rt=5.6,ye=[2.696,8.955,15.171],$t=16.4,ho=.42,Mt=$t+ho,we={yaw:80,pitch:.119,pivotAhead:1.5,pivotX:.652,pivotY:.581,range:7.2},ne=-24,$=36,Lt=$/2,_s=8,rr=[6,12,24],Vi=18,qi=3,Ve=2.5,co=[0,512,1024,1536,2048,4096],ui=[0,320,640,960,1280,1600,1920],uo=[0,256,384,512,768,1024,1536],fo=[0,24,30,45,60,90,120],po=[10,30,60,300,900],lr=5.58,hr=.024,cr=.085,mo="sea-railway.1",G=Math.PI*2,at=(r,t=0,e=1)=>Math.max(t,Math.min(r,e)),it=(r,t)=>(r%t+t)%t,Ut=(r,t,e,s)=>r+(t-r)*(1-Math.exp(-e*s)),T=(r,t,e)=>{const s=at((e-r)/(t-r));return s*s*(3-2*s)};function di(r){const{yaw:t,pitch:e,pivotAhead:s,pivotX:i,pivotY:n}=we,o=t*Math.PI/180,a=1/Math.hypot(1,e),l=2*Mt+$t/2,h=1.515,c=h*Math.cos(o)+l*Math.sin(o),u=(l*Math.cos(o)-h*Math.sin(o))*a,p=Math.min(78,2*Math.atan(Math.tan(21*Math.PI/180)*(16/9)/r)*180/Math.PI),f=Math.tan(p*Math.PI/360),m=r*f,d=s*Math.sin(o),g=s*Math.cos(o)*a,v=2*i*m,x=c/v-u,w=(x+Math.sqrt(x*x-4*d*u/v))/2,b=(w-g)*a,M=.5-i-d/(2*m*w),S=.5-n-g*e/(2*f*w);return{distance:b,fov:p,offsetX:M,offsetY:S}}function ur(r,t=0,e=1){const s=Math.PI/180,i=(we.yaw+t)*s,n=(59-t*.41)*s,o=i-(i+n)*e,a=Math.sin(Math.PI*e)**2,l=Math.max(14.7+4.8*(1-e),6.1/r),h=l+11.2*a,c=.166-.054*e,u=l*c+.84*a;function p(w,b){const M=Math.sin(w),S=Math.cos(w),A=Math.hypot(1,b),k=Math.min(-1.47*S,-.635*M)/(l*A+(1.47*M-.066)/A),P=((1.52*S+$t*.5*M)/(l*A+($t*.5*S-1.52*M)/A)-k)/.655;return{width:P,offset:.155+k/P}}const f=p(i,.166),m=p(n,.112),d=(f.width+(m.width-f.width)*e)*l/h,g=2*Math.atan(d/(2*r))/s,v=-o*(o>=0?f.offset/i:m.offset/n),x=-.046+.043*e+at((r-1.78)*.18,0,.153);return{x:h*Math.sin(o),y:2.05+u,z:-h*Math.cos(o),fov:g,offsetX:v,offsetY:x}}function rt(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const Ne=24;function xe(r){const t=it(r,$)*Ne/$,e=Math.floor(t),s=i=>lr-4*cr*i*(Ne-i)/Ne**2;return s(e)+(s(e+1)-s(e))*(t-e)}const De=[{name:"丰沙尔",lat:32.65,lon:-16.91,tz:"Atlantic/Madeira"},{name:"镰仓",lat:35.319,lon:139.547,tz:"Asia/Tokyo"},{name:"青岛",lat:36.067,lon:120.383,tz:"Asia/Shanghai"},{name:"厦门",lat:24.479,lon:118.09,tz:"Asia/Shanghai"},{name:"大连",lat:38.914,lon:121.615,tz:"Asia/Shanghai"},{name:"香港",lat:22.3,lon:114.17,tz:"Asia/Hong_Kong"},{name:"花莲",lat:23.99,lon:121.612,tz:"Asia/Taipei"},{name:"新加坡",lat:1.29,lon:103.85,tz:"Asia/Singapore"},{name:"悉尼",lat:-33.86,lon:151.21,tz:"Australia/Sydney"},{name:"旧金山",lat:37.8,lon:-122.42,tz:"America/Los_Angeles"},{name:"雷克雅未克",lat:64.147,lon:-21.94,tz:"Atlantic/Reykjavik"}],Ts={auto:"实时",clear:"晴",cloudy:"多云",overcast:"阴",lightRain:"小雨",moderateRain:"中雨",heavyRain:"大雨",lightSnow:"小雪",moderateSnow:"中雪",heavySnow:"大雪"},Ae={whale:{label:"蓝鲸跃水",seconds:5.2,hour:10,sky:"clear"},fireworks:{label:"夜空烟花",seconds:20,hour:22,sky:"clear"},rainbow:{label:"雨后彩虹",seconds:42,hour:10,sky:"clear"},fireflies:{label:"萤火虫",seconds:20,hour:21,sky:"clear"},sunrise:{label:"日出火烧云",seconds:18,hour:6,sky:"cloudy"},sunset:{label:"日落火烧云",seconds:18,hour:18,sky:"cloudy"},lightning:{label:"近海雷击",seconds:6,hour:16,sky:"heavyRain"}},as={极低:{windowReflection:0,cloudShadows:!1,highlights:!1,dpr:.5,antialias:!1,multisample:!1,outline:!1,inkWeight:.5,shadows:0,reflection:0,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:2,flora:0,particles:0},低:{windowReflection:256,cloudShadows:!0,highlights:!1,dpr:.8,antialias:!0,multisample:!1,outline:!0,inkWeight:.8,shadows:512,reflection:320,fullReflection:!1,detail:0,cloudSegments:6,cloudCount:3,flora:.5,particles:.5},中:{windowReflection:512,cloudShadows:!0,highlights:!0,dpr:1,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:1536,reflection:640,fullReflection:!0,detail:1,cloudSegments:12,cloudCount:5,flora:1,particles:1},高:{windowReflection:768,cloudShadows:!0,highlights:!0,dpr:1.5,antialias:!0,multisample:!1,outline:!0,inkWeight:1,shadows:2048,reflection:960,fullReflection:!0,detail:2,cloudSegments:12,cloudCount:6,flora:1.5,particles:1.5},极高:{windowReflection:1024,cloudShadows:!0,highlights:!0,dpr:2.5,antialias:!0,multisample:!0,outline:!0,inkWeight:1.2,shadows:4096,reflection:1280,fullReflection:!0,detail:2,cloudSegments:24,cloudCount:7,flora:2,particles:2},终极:{windowReflection:1536,cloudShadows:!0,highlights:!0,dpr:qi,antialias:!0,multisample:!0,outline:!0,inkWeight:1.8,shadows:4096,reflection:1920,fullReflection:!0,detail:3,cloudSegments:24,cloudCount:_s,flora:Ve,particles:Ve}};function dr(r){return Object.keys(as).find(t=>Object.keys(r).every(e=>as[t][e]===r[e]))??"自定义"}function fr(){return{place:{...De[0]},manualHour:null,weather:"auto",wind:null,rate:1,stopAtStations:!0,stationFrequency:1,trafficFrequency:1,crowd:1,closeView:!1,frameLimit:0,adaptive:!1,powerSave:!1,weatherPeriod:10,quality:{...as.中,dpr:Math.round(at(globalThis.devicePixelRatio||1,1,1.5)*10)/10}}}function Dt(r,t,e,s){return typeof r=="number"&&Number.isFinite(r)?at(r,e,s):t}function pr(){const r=fr();try{const t=JSON.parse(localStorage.getItem(mo)||"{}"),e=t.place;if(e&&Number.isFinite(e.lat)&&Number.isFinite(e.lon)){const o=at(e.lat,-90,90),a=at(e.lon,-180,180);r.place=De.find(l=>l.lat===o&&l.lon===a)??{lat:o,lon:a,name:"自定义",tz:""}}t.manualHour!=null&&(r.manualHour=Dt(t.manualHour,12,0,24));const s=String(t.weather??"");s==="rain"?r.weather="moderateRain":s==="snow"?r.weather="moderateSnow":t.weather&&Object.hasOwn(Ts,t.weather)&&(r.weather=t.weather),t.wind&&Number.isFinite(t.wind.speed)&&Number.isFinite(t.wind.direction)&&(r.wind={speed:at(t.wind.speed,0,20),direction:it(t.wind.direction,360)}),r.rate=Dt(t.rate,1,.5,ci),r.stopAtStations=t.stopAtStations!==!1,r.closeView=t.closeView===!0,r.stationFrequency=Math.round(Dt(t.stationFrequency,1,0,As.length-1)),r.trafficFrequency=Math.round(Dt(t.trafficFrequency,1,0,zs.length-1)),t.crowd!==void 0&&[0,.5,1,1.5].includes(t.crowd)&&(r.crowd=t.crowd),t.frameLimit!=null&&fo.includes(t.frameLimit)&&(r.frameLimit=t.frameLimit),t.weatherPeriod!=null&&po.includes(t.weatherPeriod)&&(r.weatherPeriod=t.weatherPeriod),r.adaptive=t.adaptive===!0,r.powerSave=t.powerSave===!0;const i=t.quality,n=r.quality;if(i){n.dpr=Dt(i.dpr,n.dpr,.5,qi),n.antialias=typeof i.antialias=="boolean"?i.antialias:n.antialias,n.multisample=typeof i.multisample=="boolean"?i.multisample:n.multisample,n.outline=typeof i.outline=="boolean"?i.outline:n.outline,n.inkWeight=Dt(i.inkWeight,1,.5,1.8),n.shadows=co.includes(i.shadows)?i.shadows:n.shadows,n.reflection=ui.includes(i.reflection)?i.reflection:n.reflection,n.fullReflection=i.fullReflection!==!1,n.windowReflection=uo.includes(i.windowReflection)?i.windowReflection:[0,256,512,768,1024,1024,1536][ui.indexOf(n.reflection)],n.cloudShadows=typeof i.cloudShadows=="boolean"?i.cloudShadows:n.shadows>0,n.highlights=typeof i.highlights=="boolean"?i.highlights:n.reflection>=640,n.detail=Math.round(Dt(i.detail,n.detail,0,3));const o=Dt(i.cloudSegments,n.cloudSegments,6,28),a=Math.round(Dt(i.cloudCount,n.cloudCount,2,22));n.cloudSegments=o<10?6:o<20?12:24,n.cloudCount=o===8&&a===5?3:a<=_s?a:Math.min(_s,Math.round(2.5+a/4)),n.flora=Dt(i.flora,1,0,Ve),n.particles=Dt(i.particles,1,0,Ve)}}catch{}return r}function mr(r){try{localStorage.setItem(mo,JSON.stringify(r))}catch{}}function go(r){return r.powerSave?Math.min(30,r.frameLimit||30):r.frameLimit}function nn(r,t){const e={...r.quality};return r.powerSave&&(e.dpr=Math.min(1,e.dpr),e.multisample=!1,e.fullReflection=!1,e.shadows=Math.min(512,e.shadows),e.reflection=Math.min(320,e.reflection),e.windowReflection=0,e.highlights=!1,e.detail=0,e.cloudCount=Math.min(3,e.cloudCount),e.cloudSegments=6,e.flora=Math.min(.6,e.flora),e.particles=Math.min(.6,e.particles)),!r.adaptive||!t||(t>=1&&(e.fullReflection=!1,e.reflection=Math.min(e.reflection,640),e.windowReflection=Math.min(e.windowReflection,384),e.shadows=Math.min(e.shadows,1536),e.detail=Math.min(e.detail,1)),t>=2&&(e.multisample=!1,e.reflection=Math.min(e.reflection,320),e.windowReflection=0,e.shadows=Math.min(e.shadows,512),e.particles*=.7,e.detail=0),t>=3&&(e.dpr=Math.min(e.dpr,Math.max(.7,Math.min(1.5,e.dpr*.75)))),t>=4&&(e.reflection=e.shadows=0,e.cloudShadows=e.highlights=!1,e.dpr=Math.min(e.dpr,.8),e.cloudSegments=6,e.cloudCount=Math.min(e.cloudCount,3))),e}const ve=Math.PI/180,yt=r=>Math.sin(r*ve),Yt=r=>Math.cos(r*ve);function ji(r,t,e){const s=(r/864e5-10957.5)/36525,i=it(280.46646+s*(36000.76983+3032e-7*s),360),n=357.52911+s*(35999.05029-1537e-7*s),o=.016708634-s*(42037e-9+1267e-10*s),a=yt(n)*(1.914602-s*(.004817+14e-6*s))+yt(2*n)*(.019993-101e-6*s)+yt(3*n)*289e-6,l=125.04-1934.136*s,h=i+a-.00569-.00478*yt(l),c=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Yt(l),u=Math.asin(yt(c)*yt(h))/ve,p=Math.tan(c*ve/2)**2,f=4/ve*(p*yt(2*i)-2*o*yt(n)+4*o*p*yt(n)*Yt(2*i)-.5*p*p*yt(4*i)-1.25*o*o*yt(2*n)),m=it(r/6e4+f+4*e,1440)/4-180,d=at(yt(t)*yt(u)+Yt(t)*Yt(u)*Yt(m),-1,1),g=-Yt(u)*yt(m),v=Yt(t)*yt(u)-yt(t)*Yt(u)*Yt(m),x=Math.asin(d)/ve,w=it(Math.atan2(g,v)/ve,360),b=x<-6?"night":x>8?"day":m<0?"sunrise":"sunset";return{elevation:x,azimuth:w,phase:b,day:T(-7,9,x),twilight:T(-9,-1,x)*(1-T(2,13,x)),x:g,y:d,z:-v}}const on=new Map;function us(r,t,e){if(!t)return e;try{let s=on.get(t);s||(s=new Intl.DateTimeFormat("en-GB",{timeZone:t,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),on.set(t,s));const i=Object.fromEntries(s.formatToParts(r).map(o=>[o.type,Number(o.value)])),n=Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute,i.second);return Math.round(n/1e3-Math.floor(r/1e3))}catch{return e}}function gr(r,t){return it(r/1e3+t,86400)/3600}function an(r){const t=it(Math.floor(r*60+1e-7),1440);return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,"0")).join(":")}class vr{constructor(){y(this,"virtualUTC",null);y(this,"minute",-1);y(this,"lastZone","");y(this,"offset",0)}setHour(t,e,s,i=Date.now()){if(this.minute=-1,t===null){this.virtualUTC=null;return}const o=Math.floor((i+us(i,e,s)*1e3)/864e5)*864e5+t*36e5,a=o-us(o,e,s)*1e3;this.virtualUTC=o-us(a,e,s)*1e3}tick(t,e,s,i,n=Date.now()){this.virtualUTC===null&&e!==1&&(this.virtualUTC=n),this.virtualUTC!==null&&(this.virtualUTC+=t*e*1e3);const o=this.virtualUTC??n,a=Math.floor(o/6e4);return(a!==this.minute||this.lastZone!==s||!s)&&(this.minute=a,this.lastZone=s,this.offset=us(o,s,i)),{utc:o,hour:gr(o,this.offset),dateId:Math.floor((o+this.offset*1e3)/864e5)}}}const vo={lightRain:[.25,0],moderateRain:[.6,0],heavyRain:[1,0],lightSnow:[0,.25],moderateSnow:[0,.6],heavySnow:[0,1]};function xr(r,t){const s=Math.max(r.precipitation,r.rain+r.showers,0)*3600/(r.interval&&r.interval>0?r.interval:3600),i=r.weather_code,n=s>0?+(s>=(t?.5:2.5))+ +(s>=(t?1.5:7.5)):[55,65,67,75,82,86,95,96,99].includes(i)?2:[53,57,63,73,81].includes(i)?1:0;return t?["lightSnow","moderateSnow","heavySnow"][n]:["lightRain","moderateRain","heavyRain"][n]}function yr(r){const t=r.current;if(![t?.weather_code,t?.cloud_cover,t?.precipitation,t?.rain,t?.showers,t?.is_day,r.utc_offset_seconds].every(Number.isFinite)||!r.timezone)throw new Error("气象数据不完整");const s=t.weather_code,i=s>=71&&s<=77||s===85||s===86,o=s>=51||Math.max(t.rain,t.showers,t.precipitation)>0||i?xr(t,i):null,[a,l]=o?vo[o]:[0,0],h=at(t.cloud_cover/100);return{kind:o||(s>=3||h>=.83?"overcast":s===2||h>.32?"cloudy":"clear"),cloud:h,code:s,wet:a,snow:l,wind:typeof t.wind_speed_10m=="number"&&Number.isFinite(t.wind_speed_10m)&&typeof t.wind_direction_10m=="number"&&Number.isFinite(t.wind_direction_10m)?{speed:at(t.wind_speed_10m,0,32),direction:it(t.wind_direction_10m,360)}:void 0,isDay:t.is_day===1,sunrise:r.daily?.sunrise?.[0]??"",sunset:r.daily?.sunset?.[0]??"",tz:r.timezone,offset:r.utc_offset_seconds,offline:!1}}function fi(r){return{kind:"cloudy",cloud:.48,wet:0,snow:0,code:2,sunrise:"",sunset:"",isDay:null,tz:r.tz,offset:Math.round(r.lon/15)*3600,offline:!0}}function be(r,t){if(t==="auto")return r;const[e,s]=t==="clear"||t==="cloudy"||t==="overcast"?[0,0]:vo[t],i=t==="clear"?.21:t==="cloudy"?.56:t==="overcast"?.93:.8+.2*(e+s);return{...r,kind:t,cloud:i,wet:e,snow:s,wind:void 0}}const wr={clear:{speed:2.9,direction:58},cloudy:{speed:4.8,direction:47},overcast:{speed:6.2,direction:35},lightRain:{speed:4.4,direction:67},moderateRain:{speed:7.6,direction:55},heavyRain:{speed:12.6,direction:42},lightSnow:{speed:2.4,direction:332},moderateSnow:{speed:4.8,direction:348},heavySnow:{speed:8.2,direction:18}};function pi(r,t=null){return t??r.wind??wr[r.kind]}class br{constructor(t,e=10){y(this,"timer");y(this,"request");y(this,"active",!1);y(this,"report");this.place=t,this.period=e,this.report=fi(t)}setPeriod(t){this.period!==t&&(this.period=t,this.active&&(clearInterval(this.timer),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}setPlace(t){this.place=t,this.report=fi(t),this.setActive(this.active,!0)}setActive(t,e=!1){t===this.active&&!e||(this.active=t,clearInterval(this.timer),this.request?.abort(),this.request=void 0,t&&(this.poll(),this.timer=window.setInterval(()=>void this.poll(),this.period*1e3)))}async poll(){if(!this.active||this.request)return;const t=new AbortController;this.request=t;const e=new URLSearchParams({latitude:String(this.place.lat),longitude:String(this.place.lon),current:"weather_code,cloud_cover,precipitation,rain,showers,is_day,wind_speed_10m,wind_direction_10m",wind_speed_unit:"ms",daily:"sunrise,sunset",timezone:"auto",forecast_days:"1"}),s=window.setTimeout(()=>t.abort(),8e3);try{const i=await fetch("https://api.open-meteo.com/v1/forecast?"+e,{signal:t.signal,cache:"no-store",credentials:"omit"});if(!i.ok)throw new Error(String(i.status));const n=yr(await i.json());this.request===t&&!t.signal.aborted&&(this.report=n)}catch{this.request===t&&(this.report={...this.report,offline:!0})}finally{clearTimeout(s),this.request===t&&(this.request=void 0)}}}const Fs=`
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
`,Mr=`
${Fs}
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
`,re=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(r=>new Ot(...r)),Ps=we.yaw*Math.PI/180,mi=new R(-Math.sin(Ps),0,Math.cos(Ps)),Sr=new R(-Math.cos(Ps),0,-Math.sin(Ps));function gi(r,t,e,s=new R){return s.copy(mi).addScaledVector(Sr,(t-.622)*r.x),s.y=(.544-e)*r.y,s.normalize()}function xo(r){const t=Math.min(68,Math.max(37,di(r.x/r.y).distance*1.105));return new R(-mi.x*t,2.059+.111*t,-1.5-mi.z*t)}function kr(r,t,e){const s=Math.min(Math.tan(77*Math.PI/360),.724/r);t.set(s*2*r,s*2),gi(t,re[0].x,re[0].y,e)}const zr=.34,Ar=1.07,yo=`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,${zr},${Ar});
}
`,wo=`
uniform vec2 uChart;
${yo}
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
`,_r=`
${wo}
uniform vec4 uOrbs[${re.length}];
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
  for(int i=0;i<${re.length};i++){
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
}`,Hi=`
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
`,Tr=`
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
`,Pr=new Ri(-1,1,1,-1,0,1);class Cr extends Vt{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}}const Rr=new Cr;class Cs{constructor(t){this._mesh=new V(Rr,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Pr)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const Ge=new R;function Tt(r,t,e,s,i,n){const o=2*Math.PI*i/4,a=Math.max(n-2*i,0),l=Math.PI/4;Ge.copy(t),Ge[s]=0,Ge.normalize();const h=.5*o/(o+a),c=1-Ge.angleTo(r)/l;return Math.sign(Ge[e])===1?c*h:a/(o+a)+h+h*(1-c)}class Gi extends _e{constructor(t=1,e=1,s=1,i=2,n=.1){const o=i*2+1;if(n=Math.min(t/2,e/2,s/2,n),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:n},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new R,h=new R,c=new R(t,e,s).divideScalar(2).subScalar(n),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,d=new R,g=.5/o;for(let v=0,x=0;v<u.length;v+=3,x+=2)switch(l.fromArray(u,v),h.copy(l),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),u[v+0]=c.x*Math.sign(l.x)+h.x*n,u[v+1]=c.y*Math.sign(l.y)+h.y*n,u[v+2]=c.z*Math.sign(l.z)+h.z*n,p[v+0]=h.x,p[v+1]=h.y,p[v+2]=h.z,Math.floor(v/m)){case 0:d.set(1,0,0),f[x+0]=Tt(d,h,"z","y",n,s),f[x+1]=1-Tt(d,h,"y","z",n,e);break;case 1:d.set(-1,0,0),f[x+0]=1-Tt(d,h,"z","y",n,s),f[x+1]=1-Tt(d,h,"y","z",n,e);break;case 2:d.set(0,1,0),f[x+0]=1-Tt(d,h,"x","z",n,t),f[x+1]=Tt(d,h,"z","x",n,s);break;case 3:d.set(0,-1,0),f[x+0]=1-Tt(d,h,"x","z",n,t),f[x+1]=1-Tt(d,h,"z","x",n,s);break;case 4:d.set(0,0,1),f[x+0]=1-Tt(d,h,"x","y",n,t),f[x+1]=1-Tt(d,h,"y","x",n,e);break;case 5:d.set(0,0,-1),f[x+0]=Tt(d,h,"x","y",n,t),f[x+1]=1-Tt(d,h,"y","x",n,e);break}}static fromJSON(t){return new Gi(t.width,t.height,t.depth,t.segments,t.radius)}}const ss=[0,Math.PI/2,0],K=[0,0,0],ce=r=>new R(...r);var U=(r=>(r[r.Paint=0]="Paint",r[r.Metal=1]="Metal",r[r.Lamp=2]="Lamp",r[r.Window=3]="Window",r[r.Grass=4]="Grass",r[r.Foam=5]="Foam",r[r.Signal=6]="Signal",r[r.Pearl=7]="Pearl",r[r.Foliage=8]="Foliage",r[r.Neon=9]="Neon",r[r.Fish=10]="Fish",r[r.Livery=11]="Livery",r[r.SnowCap=12]="SnowCap",r[r.Enamel=13]="Enamel",r[r.DetailInk=14]="DetailInk",r[r.Cirrus=15]="Cirrus",r[r.Cloudlet=16]="Cloudlet",r[r.WindowBead=17]="WindowBead",r[r.Roof=18]="Roof",r[r.Platform=19]="Platform",r[r.Flag=20]="Flag",r[r.Linen=21]="Linen",r[r.Chrome=22]="Chrome",r[r.Timber=23]="Timber",r[r.Plaster=24]="Plaster",r[r.Tile=25]="Tile",r[r.Whale=26]="Whale",r[r.SeaStone=27]="SeaStone",r[r.SteelSkin=28]="SteelSkin",r[r.Eye=29]="Eye",r[r.BlackIron=30]="BlackIron",r[r.Amber=31]="Amber",r))(U||{});const rs=3,se=r=>r.traverse(t=>{t instanceof V&&t.name!=="轮廓"&&t.layers.enable(rs)});function Lr(){return{uPassing:{value:new tt(-1e3,0)},uBeacon:{value:new Ot(0,999,0,0)},uTraffic:{value:new Ot(-1e3,0,0,0)},uSpeed:{value:1},uRiders:{value:null},uTime:{value:0},uTravel:{value:0},uSun:{value:new R},uLight:{value:new R},uDay:{value:1},uDusk:{value:0},uDeck:{value:0},uCloudFade:{value:new Float32Array(Vi)},uWind:{value:new tt},uFlow:{value:new tt},uWet:{value:new tt},uDrip:{value:0},uShade:{value:null},uCloudShade:{value:0},uGlints:{value:1},uWindow:{value:null},uWindowView:{value:new R},uLampZ:{value:0},uPlatform:{value:new tt(1e3,0)},uIce:{value:0},uPack:{value:0},uPassage:{value:new Ot(0,0,0,0)},uSectionZ:{value:0},uHarbor:{value:new tt},uMistRange:{value:35},uHarborDoor:{value:new Ot},uOil:{value:new Ot},uStarTime:{value:0},uPaintDetail:{value:1},uFall:{value:new Ot(0,0,-1,0)},uBreach:{value:new Ot(0,0,-1,0)},uMoon:{value:new R(-1,.3,-.25).normalize()},uChart:{value:new tt(1.448,.8145)},uOrbs:{value:re},uDive:{value:new tt(0,900)},uCalving:{value:new R(0,0,-1)},uCloudFlash:{value:new Ot},uStrike:{value:new R(0,0,10)},uCover:{value:.48},uRain:{value:0},uSnow:{value:0},uLit:{value:0},uEmber:{value:0},uBow:{value:0},uMirror:{value:0},uShadow:{value:null},uShadowVP:{value:new q},uInkWeight:{value:1},uShadowStep:{value:0},uDpr:{value:1},uViewport:{value:new tt}}}function Ir(r,t,e,s,i,n){const o=t<0?1:1-Math.exp(-t*1.05);r.uSun.value.lerp(new R(e.x,e.y,e.z),o).normalize(),r.uDay.value+=(e.day-r.uDay.value)*o,r.uDusk.value+=(e.twilight-r.uDusk.value)*o,r.uCover.value+=(s.cloud-r.uCover.value)*o,r.uRain.value+=(s.wet-r.uRain.value)*o,r.uSnow.value+=(s.snow-r.uSnow.value)*o;const a=s.kind==="overcast"||s.wet>0||s.snow>0;r.uDeck.value=t<0?Number(a):Ut(r.uDeck.value,Number(a),.58,t);const l=e.elevation<-.833||s.wet>0||s.snow>0;r.uLit.value=t<0?Number(l):Ut(r.uLit.value,Number(l),2,t),r.uEmber.value+=(Number(i)*e.twilight-r.uEmber.value)*o,r.uBow.value=n;const h=new R(-e.x,Math.max(.32,-e.y),-e.z).normalize(),c=new R(e.x,Math.max(.14,e.y),e.z).normalize();c.lerp(h,1-T(-7,-1,e.elevation)).normalize(),r.uLight.value.lerp(c,o).normalize()}const Kt=`
uniform float uTime, uTravel, uDay, uDusk, uCover, uRain, uSnow;
uniform float uLit, uEmber, uBow, uMirror, uInkWeight;
uniform vec3 uSun, uLight, uStrike;
uniform float uDeck, uIce, uPack;
uniform vec4 uTraffic;
uniform vec2 uHarbor;
uniform float uMistRange, uStarTime, uPaintDetail;
uniform vec4 uOil;
uniform vec3 uMoon;
${Hi}
const float returnX = ${W.toFixed(3)};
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
`,bo=`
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
`,Hs=`
#ifdef RIDER
  ${bo}
  varying float vIndoor;
#endif
#include <skinning_pars_vertex>
attribute vec4 tint;
uniform float uTime, uPack, uIce;
uniform vec2 uWind;
#ifdef CLOUD
  uniform float uCloudFade[${Vi}];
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
`,Gs=`
${Kt}
${Tr}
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
  uniform float uLampZ;
#endif
#ifdef CABLE
  varying vec2 vWire;
#endif
#ifdef SIGNS
  uniform sampler2D uLettering;
  varying vec2 vUv;
#endif
uniform vec2 uViewport;
${Mr}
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
      float z = mod(vP.z-uLampZ+18.+.23*(y-.5),36.)-18.;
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
        float carZ = along>=${(3*Mt).toFixed(3)} ? ${(3*Mt+$t).toFixed(3)}-along : mod(max(along,0.),${Mt});
        vec3 openings = abs(vec3(carZ)-vec3(${ye.join(",")}));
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
      result *= mix(exposure(),1.+.031*uRain,uLit);
    #else
      result = mix(result,fog,haze)*exposure();
    #endif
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
    alpha*=1.-uOil.x;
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
`,pe=2,Mo=4;function So(r,t,e,s){const i=t.surface??"paint",n=new V(r,e);if(n.name=t.name??i,i==="cable"&&(n.renderOrder=4),(t.shadow??i==="paint")&&n.layers.enable(pe),t.outline??i==="paint"){const o=new V(r,s);o.name="轮廓",o.renderOrder=1,n.add(o)}return n}function Er(){const r=new ts,t=new ts;return{materials:{paint:r},mesh:(e,s={})=>So(e,s,r,t)}}class Nr{constructor(){y(this,"u",Lr());y(this,"materials");const t=(e,s=Qt,i=!1)=>new et({uniforms:this.u,defines:{[e]:1},vertexShader:Hs,fragmentShader:Gs,side:s,transparent:i,depthWrite:!i,name:"Sea/"+e});this.materials={paint:t("PAINT"),cabin:t("CABIN"),glass:t("GLASS",Qt,!0),cloud:t("CLOUD",Qt,!0),ceiling:t("CEILING",Qt,!0),distant:t("DISTANT",It),cable:t("CABLE",Qt,!0),leaves:t("PLANTS",It),ink:t("INK",ri)},this.materials.glass.depthWrite=!0,this.materials.cloud.depthWrite=this.materials.ceiling.depthWrite=!0}rider(t=!1){return new et({uniforms:this.u,defines:t?{RIDER:1,INK:1}:{RIDER:1,PAINT:1},vertexShader:Hs,fragmentShader:Gs,side:t?ri:Qt,name:t?"Sea/RiderInk":"Sea/Rider"})}sign(t,e=!1){return new et({uniforms:{...this.u,uLettering:{value:t}},defines:e?{SIGNS:1,DESTINATION:1}:{SIGNS:1},vertexShader:Hs,fragmentShader:Gs,name:"Sea/Station",polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}mesh(t,e={}){return So(t,e,this.materials[e.surface??"paint"],this.materials.ink)}dispose(){Object.values(this.materials).forEach(t=>t.dispose())}}function Gt(r){const t=new Set,e=new Set;r.traverse(s=>{s instanceof V&&(t.add(s.geometry),s instanceof nt&&s.dispose(),s.material.name==="Sea/Station"&&!e.has(s.material)&&(e.add(s.material),s.material.uniforms.uLettering.value.dispose(),s.material.dispose()))}),t.forEach(s=>s.dispose()),r.removeFromParent()}const $s=new _e,ko="门窗与瓦片";function zo(r,t){const e=new _e;e.setAttribute("tint",new le(t.tint,4,!0));const s=new nt(e,r.materials.paint,t.tint.length/4);return s.instanceMatrix.array.set(t.matrices),s.userData.coreCount=t.coreCount,s.name=ko,s.computeBoundingSphere(),s}const Xs=new Map,Zs=new Map,Dr=new R(0,1,0),Pe=[1,1,1],rn=r=>r instanceof zt?r:new zt().setFromEuler(new Li(...r));function Fr(r,t,e){const s=r/2,i=t/2,n=Math.min(s,i,e),o=new Ss;return o.moveTo(-s+n,-i),o.lineTo(s-n,-i),o.quadraticCurveTo(s,-i,s,-i+n),o.lineTo(s,i-n),o.quadraticCurveTo(s,i,s-n,i),o.lineTo(-s+n,i),o.quadraticCurveTo(-s,i,-s,i-n),o.lineTo(-s,-i+n),o.quadraticCurveTo(-s,-i,-s+n,-i),o.closePath(),o}class st{constructor(){y(this,"pieces",[])}add(t,e,s=K,i=Pe,n=K,o=0){const a=new q().compose(ce(s),rn(n),ce(i));return this.pieces.push({geometry:t,transform:a,color:e,fx:o}),this}box(t,e,s,i=0,n=K,o=0){if(i>0){const a=new Gi(...e,1,Math.min(i,...e.map(l=>l/2)));return this.add(a,s,t,Pe,n,o)}return this.add($s,s,t,e,n,o)}snowRoof(t,e,s,i=0,n=K){this.box(t,e,s,i,n,18);const o=Math.min(e[1]-.012,.149),a=new R(0,(e[1]-o)*.5-.007,0).applyQuaternion(rn(n)).add(ce(t));return this.box([a.x,a.y,a.z],[e[0]-.022,o,e[2]-.022],15332863,.049,n,12)}oval(t,e,s,i=12,n=K,o=0){return Xs.has(i)||Xs.set(i,new hs(1,i,Math.ceil(i*.65))),this.add(Xs.get(i),s,t,e,n,o)}rod(t,e,s,i,n=10,o=0,a=s){const l=ce(e).sub(ce(t)),h=l.length();if(h<1e-5)return this;Zs.has(n)||Zs.set(n,new is(1,1,1,n));const c=a===s?Zs.get(n):new is(a/s,1,1,n),u=ce(t).lerp(ce(e),.5);return this.add(c,i,u.toArray(),[s,h,s],new zt().setFromUnitVectors(Dr,l.normalize()),o)}tube(t,e,s,i=20,n=7,o=0,a=!1){const l=new Ue(t.map(ce),a,"centripetal");return this.add(new ua(l,i,e,n,a),s,K,Pe,K,o)}lathe(t,e,s,i=K,n=0,o=20){const a=new da(e.map(l=>new tt(...l)),o);return this.add(a,s,t,Pe,i,n)}extrude(t,e,s,i,n=0,o=K,a=0){const l=t instanceof Ss?t:new Ss(t.map(c=>new tt(...c))),h=new Yn(l,{depth:e,curveSegments:5,bevelEnabled:n>0,bevelSegments:2,bevelSize:n,bevelThickness:n});return h.translate(0,0,-e/2),this.add(h,i,s,Pe,o,a)}plate(t,e,s,i,n=K,o=0){return this.extrude(Fr(e[0],e[1],s),e[2],t,i,0,n,o)}ring(t,e,s,i,n=K,o=0,a=20){return this.add(new fa(e,s,6,a),i,t,Pe,n,o)}takeFacade(t){const e=[],s=[],i=new R;this.pieces=this.pieces.filter(l=>{if(l.geometry!==$s)return!0;const{x:h,y:c,z:u}=i.setFromMatrixScale(l.transform),p=h+c+u-Math.min(h,c,u)-Math.max(h,c,u);return p>=.14||l.fx===3?e.push(l):s.push({piece:l,width:p}),!1});const n=e.length;s.sort((l,h)=>h.width-l.width);for(const l of s)e.push(l.piece);const o=new Float32Array(e.length*16),a=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:h,fx:c},u)=>{l.toArray(o,16*u),a[4*u]=h>>16,a[4*u+1]=h>>8&255,a[4*u+2]=h&255,a[4*u+3]=c}),zo(t,{matrices:o,tint:a,coreCount:n})}bake(t=!1){let e=0,s=0;for(const{geometry:v}of this.pieces)e+=v.getAttribute("position").count,s+=v.index?.count??v.getAttribute("position").count;const i=new Float32Array(e*3),n=new Float32Array(e*3),o=new Int8Array(e*3),a=new Uint8Array(e*4),l=e>65535?new Uint32Array(s):new Uint16Array(s),h=t?new Float32Array(e*4):void 0,c=t?new Float32Array(e*3):void 0,u=new R,p=new R,f=new pa;let m=0,d=0;for(const{geometry:v,transform:x,color:w,fx:b}of this.pieces){const M=v.getAttribute("position");v.hasAttribute("normal")||v.computeVertexNormals();const S=v.getAttribute("normal");f.getNormalMatrix(x);const A=t?new R().setFromMatrixColumn(x,1).normalize():null,k=t?p.setFromMatrixColumn(x,0).length():0;for(let z=0;z<M.count;z++){const P=m+z;u.fromBufferAttribute(M,z),h&&c&&A&&(p.set(0,u.y,0).applyMatrix4(x).toArray(h,4*P),h[4*P+3]=k,A.toArray(c,3*P)),p.fromBufferAttribute(S,z).applyNormalMatrix(f),p.toArray(n,3*P),v===$s&&p.copy(u).applyNormalMatrix(f),o[3*P]=Math.round(p.x*127),o[3*P+1]=Math.round(p.y*127),o[3*P+2]=Math.round(p.z*127),u.applyMatrix4(x).toArray(i,3*P),a[4*P]=w>>16,a[4*P+1]=w>>8&255,a[4*P+2]=w&255,a[4*P+3]=b}if(v.index)for(let z=0;z<v.index.count;z++)l[d++]=m+v.index.getX(z);else for(let z=0;z<M.count;z++)l[d++]=m+z;m+=M.count}this.pieces.length=0;const g=new Vt;return g.setAttribute("position",new Q(i,3)),g.setAttribute("normal",new Q(n,3)),h&&c&&(g.setAttribute("aCenter",new Q(h,4)),g.setAttribute("aTangent",new Q(c,3))),g.setAttribute("inkNormal",new Q(o,3,!0)),g.setAttribute("tint",new Q(a,4,!0)),g.setIndex(new Q(l,1)),g.computeBoundingSphere(),g}build(t,e){return t.mesh(this.bake(e?.surface==="cable"),e)}}const Or=`
uniform mat4 uInverseProjection, uCameraWorld;
varying vec2 vSheet;
varying float vRayY;
void main() {
  vSheet = uv;
  vec4 view = uInverseProjection*vec4(position.xy,1.,1.);
  vRayY = (mat3(uCameraWorld)*(view.xyz/max(.00001,-view.z))).y;
  gl_Position = vec4(position.xy,0.,1.);
}
`,Br=`
${Kt}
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
`,Ur=`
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
`;class Wr{constructor(t){y(this,"target");y(this,"inked");y(this,"previous","");y(this,"outline",!1);y(this,"smooth",!1);y(this,"inputs",{uSceneColor:{value:null},uSceneDepth:{value:null},uInverseProjection:{value:new q},uCameraWorld:{value:new q},uClip:{value:new tt},uCameraY:{value:0},uEyeDistance:{value:0}});y(this,"image",{value:null});y(this,"material");y(this,"quad");y(this,"edgeMaterial");y(this,"edgeQuad");this.u=t,this.material=new et({uniforms:{...t,...this.inputs},vertexShader:Or,fragmentShader:Br,blending:li,depthTest:!1,depthWrite:!1,name:"Sea/Ink"}),this.quad=new Cs(this.material),this.edgeMaterial=new et({uniforms:{uImage:this.image,uViewport:t.uViewport},vertexShader:"varying vec2 vSheet; void main(){vSheet=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ur,blending:li,depthTest:!1,depthWrite:!1,name:"Sea/EdgeAA"}),this.edgeQuad=new Cs(this.edgeMaterial)}configure(t,e,s,i,n=!1){this.u.uInkWeight.value=t?e:0;const o=this.u.uViewport.value,a=s&&i?!n&&o.x*o.y>36e5?2:4:0,l=[o.x,o.y,t,s,a].join("/");if(l===this.previous||(this.dropTarget(),this.previous=l,this.outline=t,this.smooth=s,!t&&!s))return;const h=t?new Jn(o.x,o.y,Qn):null,c={stencilBuffer:!1,minFilter:Xt,magFilter:Xt,generateMipmaps:!1};this.target=new We(o.x,o.y,{...c,depthTexture:h,depthBuffer:!0,samples:a}),this.inputs.uSceneColor.value=this.target.texture,this.inputs.uSceneDepth.value=h,s&&t&&(this.inked=new We(o.x,o.y,{...c,depthBuffer:!1})),this.image.value=this.inked?.texture??this.target.texture}draw(t,e,s,i){const n=t.getRenderTarget();if(this.target&&t.setRenderTarget(this.target),i&&t.compile(i,s,e),t.render(e,s),!!this.target){if(this.outline){const o=this.inputs;o.uCameraWorld.value.copy(s.matrixWorld),o.uInverseProjection.value.copy(s.projectionMatrixInverse),o.uClip.value.set(s.near,s.far),o.uCameraY.value=s.position.y,o.uEyeDistance.value=Math.hypot(s.position.x,s.position.z),t.setRenderTarget(this.inked??n),this.quad.render(t)}this.smooth&&(t.setRenderTarget(n),this.edgeQuad.render(t))}}dropTarget(){this.target?.dispose(),this.inked?.dispose(),this.target=this.inked=void 0,this.image.value=this.inputs.uSceneDepth.value=this.inputs.uSceneColor.value=null}dispose(){this.dropTarget(),this.quad.dispose(),this.material.dispose(),this.edgeQuad.dispose(),this.edgeMaterial.dispose()}}class Vr{constructor(t){y(this,"camera",new Ds);y(this,"buffer");y(this,"skip",!1);y(this,"full",!0);this.u=t,this.camera.layers.set(rs);const e=.18;this.camera.near=e,this.camera.far=680,this.camera.projectionMatrix.makePerspective(-2.32*e,.72*e,.432*e,-.05*e,e,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),this.camera.rotation.y=Math.PI/2}configure(t,e){this.full=e,this.skip=!1,(this.buffer?.width??0)!==t&&(this.dispose(),t&&(this.buffer=new We(t,Math.round(t*.482/3.04),{generateMipmaps:!1,minFilter:Xt,magFilter:Xt}),this.u.uWindow.value=this.buffer.texture))}draw(t,e,s){if(!this.buffer)return;const i=s.position,n=this.u.uWindowView.value,o=Math.abs(i.x-n.x)+Math.abs(i.z-n.y)>.008,a=this.full||o||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!a&&this.skip){this.skip=!1;return}this.skip=!a,this.camera.position.set(i.x,1.425,i.z);const l=i.x<0?-1:1;if(this.camera.rotation.y!==l*Math.PI/2){const c=this.camera.near;this.camera.rotation.y=l*Math.PI/2,this.camera.projectionMatrix.makePerspective((l>0?-2.32:-.72)*c,(l>0?.72:2.32)*c,.432*c,-.05*c,c,this.camera.far),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()}this.camera.updateMatrixWorld(),n.set(i.x,i.z,1);const h=t.getRenderTarget();t.setRenderTarget(this.buffer),t.render(e,this.camera),t.setRenderTarget(h)}dispose(){this.buffer?.dispose(),this.buffer=void 0,this.u.uWindowView.value.z=0,this.u.uWindow.value=null}}class qr{constructor(t){y(this,"camera",new Ri(-35,35,31,-31,.2,130));y(this,"depth",new ma({side:It}));y(this,"target");y(this,"focus",new R(-1,1.5,14));y(this,"people");this.u=t,this.camera.layers.set(pe),this.people=new et({uniforms:{uRiders:t.uRiders},side:It,colorWrite:!1,vertexShader:bo+`
        void main() {
          gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*skinRider()*vec4(position,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"})}resize(t){if(this.target?.width===t||(this.target?.dispose(),this.target=void 0,this.u.uShadowStep.value=0,this.u.uShadow.value=null,t===0))return;const e=new Jn(t,t,Qn);this.target=new We(t,t,{depthTexture:e}),this.u.uShadow.value=e,this.u.uShadowStep.value=1/t}draw(t,e){if(!this.target)return;this.camera.position.copy(this.u.uLight.value).multiplyScalar(63).add(this.focus),this.camera.lookAt(this.focus),this.camera.updateMatrixWorld(),this.u.uShadowVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);const s=e.overrideMaterial,i=t.getRenderTarget();if(e.overrideMaterial=this.depth,t.setRenderTarget(this.target),t.render(e,this.camera),this.u.uRiders.value){const n=t.autoClear;t.autoClear=!1,this.camera.layers.set(Mo),e.overrideMaterial=this.people,t.render(e,this.camera),this.camera.layers.set(pe),t.autoClear=n}t.setRenderTarget(i),e.overrideMaterial=s}dispose(){this.resize(0),this.depth.dispose(),this.people.dispose()}}function jr(r,t=18,e=r.length*3,s=1){const i=new Ue(r.map(([c,u,p])=>new R(u,p,c)),!1,"catmullrom",.4),n=new Ue(r.map(([c,,,u])=>new R(0,u,c)),!1,"catmullrom",.4),o=[],a=[],l=c=>Math.sign(c)*Math.abs(c)**s;for(let c=0;c<=e;c++){const u=i.getPoint(c/e),p=n.getPoint(c/e).y;for(let f=0;f<t;f++){const m=f*G/t;o.push(Math.max(.001,u.x)*l(Math.cos(m)),p+Math.max(.001,u.y)*l(Math.sin(m)),u.z);const d=c*t+f,g=c*t+(f+1)%t;c<e&&a.push(d,g,d+t,d+t,g,g+t)}}const h=new Vt;return h.setAttribute("position",new oe(o,3)),h.setIndex(a),h.computeVertexNormals(),h}function xs(r,t){r.updateMatrix();const e={name:r.name,transform:r.matrix.toArray()};if(r.userData.eaves&&(e.eaves=r.userData.eaves),r instanceof nt){const s=r.instanceMatrix.array,i=r.geometry.getAttribute("tint").array;t.push(s.buffer,i.buffer),e.facade={matrices:s,tint:i,coreCount:r.userData.coreCount}}else if(r instanceof V){const s=r.geometry,i=s.getAttribute("position").array,n=s.getAttribute("normal").array,o=s.getAttribute("inkNormal").array,a=s.getAttribute("tint").array,l=s.index.array;for(const h of[i,n,o,a,l])t.push(h.buffer);e.buffer={position:i,normal:n,ink:o,tint:a,index:l,cuts:s.userData.cuts,shadow:r.layers.isEnabled(pe),outline:r.children.some(h=>h.name==="轮廓")}}else e.parts=r.children.map(s=>xs(s,t));return e}function ln(r,t){function e(s){let i;const n=s.buffer;if(s.facade)i=zo(t,s.facade);else if(n){const o=new Vt;o.setAttribute("position",new Q(n.position,3)),o.setAttribute("normal",new Q(n.normal,3)),o.setAttribute("inkNormal",new Q(n.ink,3,!0)),o.setAttribute("tint",new Q(n.tint,4,!0)),o.setIndex(new Q(n.index,1)),n.cuts&&(o.userData.cuts=n.cuts),i=t.mesh(o,{outline:n.outline,shadow:n.shadow})}else{i=new O;for(const o of s.parts??[])i.add(e(o))}return i.name=s.name,s.eaves&&(i.userData.eaves=s.eaves),i.name==="海风旗"&&(i.frustumCulled=!1),i.matrix.fromArray(s.transform).decompose(i.position,i.quaternion,i.scale),i}if(r.buffer||r.facade)throw new Error("景物根节点必须是组合模型");return e(r)}const ys={rift:"海之裂隙",reef:"翡翠珊瑚海",polar:"镜海冰原",harbor:"雾隐亡港",starry:"星月夜"},Ks=120,Hr=30,qe=90,Gr=5,Re=5,$r=["rift","reef","polar"],vi=r=>r==="harbor"||r==="starry"?qe:Hr;function Xr(r,t){return r==="night"?t==="clear"?"clearNight":"mist":r==="day"&&t==="heavyRain"?"mist":"ordinary"}function Zr(r,t){const e=r==="ordinary"?0:Math.min(100,(r==="clearNight"?15:10)+5*t),s=r==="clearNight"?e/3:0;return{starry:s,harbor:e-s,ordinary:100-e}}function Ao(r,t){return r==="starry"?be(t,"clear"):r==="harbor"?t.wet>0||t.snow>0?t:be(t,"overcast"):r&&t.kind!=="clear"&&t.kind!=="cloudy"?be(t,"cloudy"):t}class Kr{constructor(t,e){y(this,"docks",[]);y(this,"misses",0);y(this,"next",0);this.origin=t;const s=rt(e^691747306),i=qe-7;for(let n=0;n+15<=i;){const o=n<qe-25?Math.min(25,i-n):25,a=n+15+(o-15)*s();if(a>i)break;this.docks.push({at:a,anchor:t+a*X,city:null,served:!1,boarding:-1}),n=a}}get due(){return this.docks[this.next]}account(t){for(;this.due&&t>=this.due.at+3.45;)this.misses=this.due.served?0:this.misses+1,this.next++}}class Yr{constructor(t=Math.random){y(this,"chance",1);y(this,"now",0);y(this,"start",Ks);y(this,"last");y(this,"natural");y(this,"naturalSeed",0);y(this,"streak",0);y(this,"next");y(this,"seed",0);y(this,"serial",0);y(this,"preview",!1);this.random=t,this.next=this.pick()}pick(){this.chance=this.random();const t=$r.filter(e=>e!==this.last);return this.seed=this.naturalSeed=Math.floor(this.random()*2147483647),this.natural=t[Math.floor(this.random()*t.length)]}get active(){return this.now>=this.start?this.next:void 0}get remaining(){return Math.max(0,this.start-this.now)}get age(){return Math.max(0,this.now-this.start)}get duration(){return vi(this.next)}get edge(){return Math.min(this.age,this.duration-this.age)}get inPort(){return this.active==="harbor"}get amount(){return T(0,Gr,this.edge)}get ordinaryStreak(){return this.streak}predict(t){if(this.active||t==="ordinary")return this.next;const e=Zr(t,this.streak);return this.chance*100<e.starry?"starry":this.chance*100<100-e.ordinary?"harbor":this.next}update(t,e="ordinary"){for(!this.active&&t>=this.start&&(this.next=this.predict(e),this.streak=vi(this.next)===qe?0:Math.min(18,this.streak+1)),this.now=t;this.now>=this.start+this.duration;)this.start+=Ks+this.duration,this.preview?this.restore():(this.last=this.next,this.next=this.pick()),this.serial++}restore(){this.preview=!1,this.next=this.natural,this.seed=this.naturalSeed}enter(t){this.start=this.now,this.next=t,this.seed=Math.floor(this.random()*2147483647),this.preview=!0,this.serial++}restart(){this.active&&(this.preview?this.restore():(this.last=this.active,this.next=this.pick()),this.serial++),this.start=this.now+Ks}}const _o=new Map,To=[],Jr=()=>To;function Po(r,t=!1){t&&To.push(r);const e=new DataView(r).getUint32(0,!0),s=new TextDecoder().decode(new Uint8Array(r,4,e)),i=JSON.parse(s);for(const[n,o]of Object.entries(i)){const a=4+e+o.offset,l=new Uint8Array(r,a,o.n*16),h=new Int8Array(r,a,o.n*16),c=new Uint16Array(r,a,o.n*8),u=new Float32Array(o.n*3);for(let d=0;d<o.n;d++)u[3*d]=o.lo[0]+c[8*d]*o.step[0],u[3*d+1]=o.lo[1]+c[8*d+1]*o.step[1],u[3*d+2]=o.lo[2]+c[8*d+2]*o.step[2];const p=o.n<65536?Uint16Array:Uint32Array,f=new p(r,a+l.length,o.cuts[3]),m={...o,bytes:l,vectors:h,pos:u,index:f};if(o.skin){const d=4+e+o.skin.offset;m.joints=new Uint8Array(r,d,o.n*4),m.weights=new Uint8Array(r,d+o.n*4,o.n*4)}_o.set(n,m)}}function Os(r){const t=_o.get(r);if(!t)throw new Error("模型库缺少 "+r);return t}const Bs=r=>Os(r).extra;function xi(r){const t=Os(r);if(!t.skin||!t.joints||!t.weights)throw new Error("模型缺少骨架 "+r);const e=new ct().add(r).bake();return e.setAttribute("skinIndex",new Q(t.joints,4)),e.setAttribute("skinWeight",new Q(t.weights,4,!0)),{geometry:e,skin:t.skin}}const Qr=[1,1,1],tl=[],el=[255,218,139,200,157,193,145,192];class ct{constructor(){y(this,"instances",[])}add(t,e=K,s=Qr,i=0,n=tl,o=0){return this.instances.push({asset:Os(t),center:e,size:s,yaw:i,colors:n,tier:o}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0];for(const{asset:u,tier:p}of this.instances){t+=u.n;for(let f=p;f<4;f++)e[f]+=u.cuts[f]}const s=new Float32Array(3*t),i=new Float32Array(3*t),n=new Int8Array(3*t),o=new Uint8Array(4*t),a=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),l=[0,e[0],e[1],e[2]];let h=0;for(const{asset:u,center:[p,f,m],size:[d,g,v],yaw:x,colors:w,tier:b}of this.instances){const M=Math.cos(x),S=Math.sin(x),A=u.pos,k=u.vectors,z=u.bytes;for(let _=0;_<u.n;_++){const I=_*3,L=(_+h)*3,C=(_+h)*4,F=_*16;s[L]=p+M*d*A[I]+S*v*A[I+2],s[L+1]=f+g*A[I+1],s[L+2]=m+M*v*A[I+2]-S*d*A[I];for(let dt=0;dt<2;dt++){const St=F+6+3*dt,_t=k[St]/d,Et=k[St+1]/g,Z=k[St+2]/v,ft=(dt?127:1)/(Math.sqrt(_t*_t+Et*Et+Z*Z)||1),Nt=dt?n:i;Nt[L]=(M*_t+S*Z)*ft,Nt[L+1]=Et*ft,Nt[L+2]=(M*Z-S*_t)*ft}const N=z[F+15]>>5,D=N?w[N-1]:void 0,E=z[F+12],B=z[F+13],J=z[F+14],j=D===void 0?0:N===3?.88:N===4?.42:.66,ut=Math.min(1,(.25*E+.6*B+.15*J)/el[N]),gt=D??0;o[C]=Math.round(E*(1-j)+(gt>>16)*j*ut),o[C+1]=Math.round(B*(1-j)+(gt>>8&255)*j*ut),o[C+2]=Math.round(J*(1-j)+(gt&255)*j*ut);const vt=z[F+15]&31;o[C+3]=vt===U.Foliage?32+Math.round(223*Math.min(1,Math.max(0,A[I+1]/5.2))):vt}let P=0;for(let _=b;_<4;_++){let I=l[_];for(;P<u.cuts[_];P++)a[I++]=h+u.index[P];l[_]=I}h+=u.n}this.instances.length=0;const c=new Vt;return c.setAttribute("position",new Q(s,3)),c.setAttribute("normal",new Q(i,3)),c.setAttribute("inkNormal",new Q(n,3,!0)),c.setAttribute("tint",new Q(o,4,!0)),c.setIndex(new Q(a,1)),c.userData.cuts=e,c.computeBoundingSphere(),c}build(t,e={}){return t.mesh(this.bake(),e)}}function Y(r,t,e={}){return new ct().add(r).build(t,{name:Os(r).name,...e})}function Wt(r){const t=new Set;r.traverse(s=>{s instanceof V&&s.geometry.userData.cuts&&t.add(s.geometry)});let e=-1;return s=>{if(e!==s){e=s;for(const i of t)i.setDrawRange(0,i.userData.cuts[s])}}}function sl(r,t){const e=new hs(1,r,Math.max(6,Math.floor(r*.75))),s=e.getAttribute("position");for(let n=0;n<s.count;n++){let o=s.getX(n),a=s.getY(n),l=s.getZ(n);const h=Math.sin(o*4.161+t)*Math.cos(a*4.346+l*2.217),c=Math.cos(o*8.43+a*5.137+t)*Math.sin(l*7.631+a*2.849),p=1+(.073*h+.021*c+.006*Math.cos(o*15.41+l*11.25+t))*1.48;o*=p,l*=p,a*=p,s.setXYZ(n,o,a,l)}e.computeVertexNormals();const i=e.getAttribute("normal");for(let n=0;n<s.count;n+=r+1){const o=n+r,a=new R().fromBufferAttribute(i,n).add(new R().fromBufferAttribute(i,o)).normalize();i.setXYZ(n,a.x,a.y,a.z),i.setXYZ(o,a.x,a.y,a.z)}return e}function il(r,t,e){const s=new nt(t,r.materials.ceiling,e.length),i=new Uint8Array(e.length*4),n=new q,o=new zt,a=new Li,l=new R,h=new R;return e.forEach(({center:c,radii:u,rotation:p,tone:f},m)=>{o.setFromEuler(a.set(...p)),s.setMatrixAt(m,n.compose(l.set(...c),o,h.set(...u))),i.set([Math.min(255,f),0,0,U.Paint],m*4)}),t.setAttribute("tint",new le(i,4,!0)),s.computeBoundingSphere(),s.name="层云 · 褶皱",s}function nl(r,t){const e=new st,s=rt(1405719),i=new _e(990,52,1260,34,1,42),n=i.getAttribute("position");for(let f=0;f<n.count;f++){const m=n.getX(f),d=n.getZ(f);n.setY(f,n.getY(f)+4*Math.sin(.036*m+.025*d)+2.5*Math.cos(.058*d-.015*m))}i.computeVertexNormals(),e.add(i,8781958,[-238,88,42]);const o=[],a=Math.min(20,t.cloudSegments),l=sl(a,s()*240),h=[31,76,124,170,223,288,362,449,535];for(let f=0;f<h.length;f++){const m=h[f],d=35+m*.099,g=Math.ceil(2.72*m/d)+1;for(let v=0;v<g;v++){const x=-.13+2.72*(v+.48*s())/g,w=m+(s()-.5)*d*.53,b=36-Math.sin(x)*w,M=-5+Math.cos(x)*w,S=Math.sin(b*.031-M*.018)+.65*Math.cos(b*.011+M*.048),A=62+S*4.24+s()*5,k=18+s()*13,z=Math.floor(94+131*s()),P=.41+.64*s()+.23*S;o.push({center:[b,A,M],radii:[d*(.72+s()*.52),k,d*(.58+s()*.31)],rotation:[.054*S,P,.04*S],tone:z}),s()<.36+.021*t.cloudCount&&o.push({center:[b+d*.41,A-k*.5,M+d*(.5-s())],radii:[d*(.31+s()*.34),k*(.3+s()*.39),d*.36],rotation:[0,P+s(),0],tone:z+14})}}const c=new O,u=e.build(r,{surface:"ceiling",name:"层云 · 云盖"}),p=il(r,l,o);return u.renderOrder=-8,p.renderOrder=-7,c.name="层云 · 云底",c.add(u,p),i.dispose(),c}function Co(r,t,e,s){const i=new st,n=new _e(.023,e*.514,e,1,7,15),o=n.getAttribute("position");for(let l=0;l<o.count;l++){const h=o.getZ(l)/e+.5,c=o.getY(l),u=s?.22*(1-Math.abs(c)/(e*.257)):0,p=e*(h-u*h**3);o.setXYZ(l,o.getX(l)+.028*h*Math.sin(8*h),c*(s?1:1-h*.961)-e*.254,p)}n.computeVertexNormals(),i.add(n,t,K,[1,1,1],K,U.Flag);const a=i.build(r,{outline:!1,shadow:!1,name:"海风旗"});return a.frustumCulled=!1,a}function ol(r,t,e){const s=rt(t),i=new st;for(const o of[-1,1]){const a=o*e*.5;i.rod([-.75,.026,a],[0,.026,a],.036,4413558,7),i.rod([-.75,-.424,a],[-.14,.026,a],.024,5728129,6)}i.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const n=[16775655,4692692,16746840,16765014,5032646];for(let o=0;o<4;o++){const a=e*((o+.5)/4-.5),l=o%2===0,h=e*(.126+.022*s()),c=l?.692:.68+.37*s(),u=new _e(.042,c,h,1,12,10),p=u.getAttribute("position");for(let f=0;f<p.count;f++){const m=.5-p.getY(f)/c,d=p.getZ(f)/h,g=l&&m>.03&&m<=.344?.71*T(.04,.27,Math.abs(d)):0,v=.043*Math.sin(15.1*d+2.6*m+o)*(.16+.84*m);p.setXYZ(f,p.getX(f)+v,-c*m-.076*g+.026*m*Math.cos(d*9.1),p.getZ(f)*(1+g))}u.computeVertexNormals(),i.add(u,n[(o+Math.floor(3*s()))%n.length],[0,0,a],[1,1,1],K,U.Linen);for(const f of[-1,1])i.box([.013,-.021,a+f*h*.37],[.069,.146,.047],11895888,.012)}return i.build(r,{outline:!1,shadow:!1,name:"晾衣绳"})}function al(r){const t=new O,e={surface:"distant",outline:!1,shadow:!1},s=Y("liner",r,e);t.add(s);const i=new O;i.rotation.y=3.04,i.scale.set(1.09,.86,1.09),t.add(i);for(let l=0;l<3;l++){const h=Y("ridge"+l,r,e);t.add(h),i.add(h.clone())}const n=Y("gullWing",r,{outline:!1,shadow:!1}),o=Y("gull",r,{outline:!1,shadow:!1}),a=Array.from({length:8},()=>{const l=new O,h=n.clone(),c=n.clone();return c.scale.x=-1,l.add(o.clone(),h,c),t.add(l),{bird:l,a:h,b:c}});return{group:t,opposite:i,setDetail:Wt(t),update(l,h){s.position.set(-105,.143*Math.sin(l*.725),32.8+22*Math.sin(l*.0122)),s.scale.setScalar(.574),s.rotation.y=.274,s.rotation.x=.008*Math.sin(l*.575);const c=T(.015,.55,h);a.forEach(({bird:u,a:p,b:f},m)=>{const d=l*.064+m*.238;u.position.set(-53-14*Math.sin(d+m*.426)-c*(87+m*3.5),8.541+m*.536+Math.sin(l*.679+m)*.507+c*(6+m*.38),19+28*Math.cos(d)+m*2.51-56*c),u.rotation.set(.046*Math.cos(d)+c*.08,d-.49,.162*Math.sin(d));const g=l*4.42+m*2.148,v=T(-.12,.82,Math.sin(l*.934+m*2.697)),x=(1-v)*(.367*Math.sin(g)+.051*Math.sin(g*2));p.rotation.z=.138+x,f.rotation.z=-.138-x,p.rotation.x=f.rotation.x=.088*(1-v)*Math.cos(g-.187)})}}}const ue=4676468,Ce=1978440,hn=12769500,Bt=$*.174,kt=3.342,pt=-2.429;function Ro(r){const t=new st;for(const e of[-1,1]){const s=(i,n,o)=>{const a=jr(i,10,32,.88),l=a.getAttribute("position"),h=i[0][0],c=i[i.length-1][0]-h;for(let u=0;u<l.count;u++){const p=at((l.getZ(u)-h)/c);l.setX(u,l.getX(u)+e*(n+o*Math.sqrt(p)))}a.computeVertexNormals(),t.add(a,15006463,K,[1,1,1],K,U.Foam)};s([[-.48,.003,.002,.025],[.01,.144,.152,.129],[.58,.229,.184,.168],[1.09,.218,.135,.125],[1.61,.147,.092,.108],[2.74,.124,.051,.094],[4.68,.044,.034,.061],[5.51,.002,.002,.016]],1.16,1.14),s([[.04,.002,.002,.077],[.51,.107,.111,.224],[.86,.085,.099,.324],[1.34,.048,.043,.428],[1.83,.002,.002,.461]],1.41,.55),s([[.76,.005,.005,.052],[1.28,.103,.071,.128],[1.84,.072,.075,.196],[2.48,.028,.032,.286],[2.94,.002,.002,.309]],1.66,.62),s([[1.82,.002,.002,.046],[2.22,.122,.142,.125],[2.81,.167,.141,.163],[3.47,.168,.098,.131],[4.38,.096,.048,.102],[6.34,.002,.002,.024]],1.19,.71)}return t.build(r,{outline:!1,shadow:!1,name:"车头 · 卷浪与飞白"})}function rl(r,t){const e=new st,s=4547451,i=9940662,n=10662580;for(let o=0;o<$;o+=Lt){const a=o+Lt*.5;for(const l of[-1,1]){const h=l*.806,c=Lt/t;for(let u=0;u<t;u++){const p=a+(u+.5-t/2)*c;e.box([h,-.522,p],[1.07,.135,c-.023/t],i),e.box([h,-.896,p],[.51,.63,c-.07/t],s),e.box([h,-1.257,p],[.82,.105,c-.035/t],6786464)}for(const u of[-.39,.39])e.box([h,-1.389,o+u],[.739,.16,.5],3231329);for(let u=0;u<6;u++)e.box([h,-.9,o+1.5+3*u],[.78,.625,.126],8165532)}for(let l=0;l<6;l++)e.box([0,-.791,o+3*l],[2.854,.405,.197],s);e.extrude([[-1.9,0],[1.9,0],[1.9,-.42],[.85,-1.19],[-.85,-1.19],[-1.9,-.42]],1.564,[0,-1.466,o],n,.033),e.box([0,-1.536,o],[3.94,.159,1.69],i),e.rod([0,ne+.61,o],[0,-2.323,o],1.14,7178129,12,U.Paint,.789);for(const l of[-2.58,-6,-11,-16,-21]){const h=.85+(-l-2)*.017;e.rod([0,l-.125,o],[0,l+.125,o],h,s,12),e.rod([0,l+.125,o],[0,l+.174,o],h+.027,i,12)}e.box([0,ne+.379,o],[3.94,1.23,3.37],5533565,.131),e.rod([0,ne+.929,o],[0,ne+1.512,o],1.58,n,12,U.Paint,1.23);for(const l of[-1,1]){const h=o+Bt;e.box([l*2.13,-.694,h],[2.77,.205,.457],s),e.rod([l*1.04,-1.218,h],[l*3.229,-.729,h],.111,i,8),e.rod([l*kt,-.867,h],[l*kt,-.412,h],.329,n,10),e.box([l*2.116,-1.737,o],[1.13,.331,.762],s)}}return e.build(r,{name:"海上高架 · 箱梁与深水墩",outline:!1,shadow:!1})}function Lo(r,t=1){const e=new O,s=new st,i=new st;for(let h=0;h<48;h++){const c=(h+.5)*$/48;s.box([0,-.354,c],[2.913,.207,.276],h%3===0?6310718:7888195);for(const u of[-1,1])s.box([u*.781,-.226,c],[.341,.053,.247],ue),s.rod([u*.956,-.219,c],[u*.956,-.156,c],.036,hn,6)}for(const h of[-1,1]){const c=h*.781;for(let u=0;u<t;u++){const p=$/t,f=(u+.5)*p;s.extrude([[-.12,-.214],[.12,-.214],[.12,-.174],[.045,-.151],[.043,-.119],[.086,-.098],[.086,-.031],[-.086,-.031],[-.086,-.098],[-.043,-.119],[-.045,-.151],[-.12,-.174]],p,[c,0,f],9944775,.006,K,U.Metal),s.box([c,-.027,f],[.102,.009,p],12839150,0,K,U.Metal)}for(let u=0;u<$;u+=Lt){s.box([c,-.021,u],[.103,.006,.029],Ce);for(const p of[-1,1]){s.box([c+p*.065,-.127,u],[.048,.091,.651],ue,.009);for(const f of[-.21,-.087,.087,.21])s.rod([c+p*.086,-.124,u+f],[c+p*.107,-.124,u+f],.024,hn,6)}}}const n=h=>6.745-4*.739*(h/$)*(1-h/$);for(let h=0;h<Ne;h++){const c=h*$/Ne,u=(h+1)*$/Ne;i.rod([0,xe(c),c],[0,xe(u),u],hr,Ce,8,U.Metal),i.rod([0,n(c),c],[0,n(u),u],.025,ue,8),i.rod([pt-.29,n(c)-.094,c],[pt-.29,n(u)-.094,u],.024,ue,8),h%3===0&&i.rod([0,n(c),c],[0,xe(c),c],.018,Ce,6)}const o=new st;o.rod([pt,-1.606,0],[pt,7.253,0],.126,6322567,12,U.Metal,.079),o.rod([pt,-1.051,0],[pt,.557,0],.218,3755102,10);for(let h=0;h<4;h++)o.rod([pt,.337+h*.236,0],[pt,.46+h*.236,0],.144,h%2===0?16759352:Ce,8);for(const h of[4.886,5.757,6.848])o.rod([pt,h-.057,0],[pt,h+.053,0],.147,Ce,8);o.rod([pt,6.803,0],[.356,6.803,0],.055,ue,8),o.rod([pt,4.875,0],[-.253,6.806,0],.045,ue,8),o.rod([pt,5.758,0],[-.892,5.709,0],.039,Ce,7),o.rod([-.892,5.709,0],[0,xe(0)+.027,0],.021,ue,7),o.rod([pt-.497,6.649,0],[pt,6.649,0],.048,ue,8);const a=Y("bracket",r,{outline:!1,shadow:!1});a.position.x=pt;const l=new O;return l.name="悬臂总成",l.add(o.build(r,{name:"斜撑立柱"}),a),e.add(s.build(r,{outline:!1,shadow:!1,name:"水下路基"}),i.build(r,{surface:"cable",name:"接触网"}),l,rl(r,t)),e}function Io(r){const t=new O;return t.add(Y("lantern",r,{outline:!1})),t}function ll(r){const t=new st;return t.box([0,ne-.6,0],[698,1.2,698],408161),t.build(r,{outline:!1,shadow:!1,name:"深水海床"})}function cn(r,t,e){const s=new O,i=[],n=Math.round(6*e),o=Math.round(9*e),a=new q,l=new R,h=[];for(let d=0;d<Math.min(3,n);d++){const g=new nt(new ct().add("reed"+d).bake(),r.materials.leaves,Math.ceil((n-d)/3));g.name=["海菖蒲","长叶草","宽叶藻"][d],g.instanceMatrix.setUsage(mt),h.push(g),s.add(g)}for(let d=0;d<n;d++)i.push([0,.429,0]);const c=o?new ct().add("fish").bake():void 0,u=[];if(c)for(let d=0;d<2;d++){const g=new nt(c,r.materials.paint,o);g.name="浅海鱼群",u.push(g),s.add(g)}let p=0,f=0;function m(d){const g=rt(d^73244475);t=g()*1e3,p=2.6+g()*3.5,f=14.8+g()*6.5;const v=g()*$;for(let x=0;x<n;x++){const w=x%3===1?14.75+g()*8.93:(x%6===2?-1:1)*(2.67+g()*2.53),b=.96+it(v+(x+g()*.8)*($-2)/n,$-2);i[x][0]=w,i[x][2]=b,a.makeRotationY(g()*G).scale(l.set(.85+.38*g(),.81+.36*g(),.84+.28*g())),a.setPosition(w,0,b),h[x%3].setMatrixAt(Math.floor(x/3),a)}for(const x of h)x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere();for(const x of u){for(let w=0;w<o;w++)a.makeRotationY((g()-.5)*.493).scale(l.setScalar(.626+.44*g())),a.setPosition(g()*1.678,-.203-g()*.489,g()*3.916),x.setMatrixAt(w,a);x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}return m(t),{group:s,anchors:i,reseed:m,setDetail:Wt(s),setCovered(d,g){const v=h[d%3],x=Math.floor(d/3),w=g?-2.4:0;v.getMatrixAt(x,a),a.elements[13]!==w&&(a.elements[13]=w,v.setMatrixAt(x,a),v.instanceMatrix.needsUpdate=!0)},update(d){if(!u.length)return;const g=d*.347+t;u[0].position.set(p+1.039*Math.sin(g),.032*Math.cos(d*2.44),9+it(t*3.708,12)+4.716*Math.cos(g)),u[0].rotation.y=Math.atan2(-1.039*Math.cos(g),4.716*Math.sin(g));const v=d*.362+t;u[1].position.set(f+1.733*Math.cos(v),.057*Math.sin(d*1.56),17+Math.sin(t)*8.263+4.571*Math.sin(v)),u[1].rotation.y=Math.atan2(1.733*Math.sin(v),-4.571*Math.cos(v))}}}const Le=109;function hl(r,t){r.updateMatrixWorld(!0);const e=new R,s=new R,i=new Map,n=new O;return r.traverse(o=>{if(!(o instanceof V))return;let a=i.get(o.geometry);if(!a){let h=function(f){const m=Le-f.x,d=(f.z-t)/Le;return f.set(Le-m*Math.cos(d),f.y,m*Math.sin(d))};a=o.geometry.clone(),i.set(o.geometry,a);const c=a.getAttribute("position"),u=["normal","inkNormal","aTangent"].map(f=>a.getAttribute(f)).filter(Boolean),p=a.getAttribute("aCenter");for(let f=0;f<c.count;f++){e.fromBufferAttribute(c,f).applyMatrix4(o.matrixWorld);const m=(e.z-t)/Le,d=Math.cos(m),g=Math.sin(m);h(e),c.setXYZ(f,e.x,e.y,e.z);for(const v of u)s.fromBufferAttribute(v,f).transformDirection(o.matrixWorld),v.setXYZ(f,s.x*d+s.z*g,s.y,s.z*d-s.x*g);p&&(h(e.fromBufferAttribute(p,f).applyMatrix4(o.matrixWorld)),p.setXYZ(f,e.x,e.y,e.z))}a.computeBoundingSphere()}const l=new V(a,o.material);l.name=o.name,l.layers.mask=o.layers.mask,l.renderOrder=o.renderOrder,n.add(l)}),n}class cl{constructor(t,e){y(this,"root",new O);y(this,"origin");y(this,"level");y(this,"serial",-1);y(this,"entry",0);y(this,"exit",0);y(this,"split",!1);y(this,"recovery");y(this,"rejoin",0);y(this,"guide",new tt);this.scene=t,this.palette=e,this.root.name="星月夜 · 临海弯道",this.root.visible=!1,t.add(this.root)}get reserved(){return this.split&&this.rejoin<52}prepare(t){if(!this.level){if(!this.origin){const e=this.origin=Lo(this.palette,18);for(const s of[-1,1]){const i=Io(this.palette);i.position.set(s*kt,0,Bt+$/2),i.rotation.y=s<0?Math.PI:0,e.add(i)}if(!t)return}do this.root.add(hl(this.origin,$*(this.root.children.length+1)));while(t&&this.root.children.length<5);this.root.children.length===5&&(Gt(this.origin),this.origin=void 0,this.level=Wt(this.root))}}update(t,e,s,i){const n=e.active==="starry",o=n||s,a=t+Ht,l=this.split&&this.serial===e.serial;if(this.root.visible=!1,this.recovery&&(this.recovery.visible=!1),this.guide.set(0,0),this.guide.returnZ=void 0,o){const f=a+(n?-e.age:e.remaining)*X;if(!l){this.serial=e.serial;const m=Math.floor((f-(e.preview?-68:72))/$);this.entry=e.preview?m:Math.max(m,Math.ceil((a+37)/$))}this.exit=Math.ceil((f+qe*X-91)/$)}else{const f=a-this.entry*$;if(!l||!this.level||e.remaining>18||f<-48||f>6*$+76){this.split=!1;return}this.exit=this.entry+6}this.split=!0,this.prepare(n||e.remaining<14),this.level?.(i);const h=a-this.entry*$,c=a-this.exit*$;this.rejoin=c;const u=!o||h<-c,p=u?h:c;this.root.position.set(W,0,p),this.root.scale.z=u?1:-1,this.root.visible=!!this.level&&Math.abs(p)<248,this.guide.set(p,this.root.visible?this.root.scale.z:0),o||(this.recovery||(this.recovery=this.root.clone(),this.recovery.name="临海弯道 · 回接",this.scene.add(this.recovery)),this.recovery.visible=Math.abs(c)<248,this.recovery.position.z=c,this.recovery.scale.z=-1,this.guide.returnZ=c)}straight(t){return!this.split||!this.level||t<=this.entry||t>this.exit}dispose(){this.origin&&Gt(this.origin),this.recovery?.removeFromParent(),Gt(this.root)}}function un(r,t,e,s){if(!t||(r-s)*t<0)return 0;const i=Math.hypot(e-W-Le,s-r);return(1-T(6,31,Math.abs(i-Le)))*T(0,20,(r-s)*t)}function ul(r,t,e){const s=un(r.x,r.y,t,e);return r.returnZ===void 0?s:Math.max(s,un(r.returnZ,-1,t,e))}class dl{constructor(t,e){y(this,"pivot",new R);y(this,"wide",di(1));y(this,"width",1);y(this,"height",1);y(this,"orbit",0);y(this,"yaw",0);y(this,"zoom");y(this,"lift",0);y(this,"approach",0);y(this,"passing",0);y(this,"previous",[NaN,NaN,NaN,NaN]);this.camera=t,this.zoom=Number(e)}resize(t,e){this.width=t,this.height=e,this.wide=di(t/e),this.previous[0]=NaN}update(t,e,s,i,n,o,a=!1,l=0,h=0,c=0,u=0,p=0,f=!1,m){const d=this.camera,g=this.wide,v=bt.lerp;this.zoom=a?Number(e):at(this.zoom+t*(e?1:-1)/(1.34+1.04*this.orbit)),this.yaw=Math.abs(this.yaw-s)<1e-4?s:Ut(this.yaw,s,3.57,t),this.orbit=at(i,this.orbit-t*.58,this.orbit+t*.58),this.lift=Ut(this.lift,o,3.6,t),this.approach=Ut(this.approach,n,4.2,t),this.passing=Ut(this.passing,l,5.3,t);const x=f?T(0,10,p)*(1-T(80,90,p)):0,w=T(0,1,this.zoom)*(1-h),b=this.width/this.height,M=(we.yaw+this.yaw*(1-.668*x*(1-T(.39,1.04,b))))*Math.PI/180,S=w?ur(this.width/this.height,this.yaw,this.orbit):void 0,A=S?v(M,Math.atan2(S.x,-S.z),w*(1-x)):M,k=this.passing*w*(1-T(.06,.43,this.orbit)),z=(S?v(g.distance,Math.hypot(S.x,S.z),w):g.distance)+3.75*k,P=v(23.1,19.8,w)+1.7*k,_=T(0,.59,u),I=x*T(39,50,p)*(1-T(54,65,p)),L=w*(1-I),C=Math.min(68,Math.max(37,g.distance*v(1.105,.85,L))),F=v(v(v(z,68,h),P,_),C,x);this.pivot.set(0,v(v(2.059,2.05,w)-c*.65,-12,h),-1.5*(1-w));const N=u*this.lift;this.pivot.x+=N*8.54,this.pivot.z+=N*2.26-I*w*we.pivotAhead;const D=F*Math.sin(A),E=T(-12,-3,D)*(1-T(11,18,D)),B=(3.3+9.8*this.lift)*this.approach,J=v(this.pivot.y+g.distance*we.pitch,S?.y??0,w)+B*(1-w)+w*this.approach*T(0,13,D)*2.1,j=v(6.74,4.61,w)+.72*this.lift,ut=v(.111,.073,L),gt=v(v(v(J-c*.46*(1-w),47,h),j,_),this.pivot.y+ut*F,x),vt=this.pivot.z-F*Math.cos(A),dt=m?ul(m,D,vt):0,St=Math.max(gt,v(2.05,8.65,E)),_t=Math.max(0,9.92-St)*dt;d.position.set(D,St+_t,vt),d.lookAt(this.pivot);const Et=v(g.fov,S?.fov??g.fov,w)+k*3.35,Z=Math.min(77,Math.atan(v(.744,.683,L)/b)*360/Math.PI),ft=v(Math.max(49,g.fov),Math.max(34,Et),w),Nt=v(v(v(Et,Math.min(80,Math.max(56,g.fov)),h),ft,_),Z,x),He=v(v(v(v(g.offsetX,S?.offsetX??g.offsetX,w),-.09,h),.022,N),-.122,x),qs=-.044-(ut+_t/F)/(2*Math.tan(Z*Math.PI/360)),la=v(v(g.offsetY,S?.offsetY??g.offsetY,w)+.108*k+c*.069,.004,h),js=v(v(la,-.028,N),qs,x),Yi=.11+1.3*E,he=this.previous;return(he[0]!==Nt||he[1]!==He||he[2]!==js||he[3]!==Yi)&&(d.fov=he[0]=Nt,he[1]=He,he[2]=js,d.near=he[3]=Yi,d.setViewOffset(this.width,this.height,this.width*He,this.height*js,this.width,this.height)),d.updateMatrixWorld(),w>.01}}const Eo={metro:"滨海都会 · 海港高楼群",town:"海岸小镇 · 坡屋顶街区",village:"潮间渔村 · 木屋与栈桥"};function lt(r,t,e,s,i,n){return Object.freeze({name:r,kind:t,seed:e,wall:s,roof:i,accent:n})}const Me=Object.freeze([lt("苍海市","metro",1061,14479356,4811420,5490906),lt("碧湾新都","metro",1171,13366506,3506067,16755544),lt("潮鸣中央港","metro",1217,15133431,5400994,15688273),lt("星汐都会","metro",1423,15066100,7039143,8906218),lt("琉璃海港城","metro",1549,12839167,4026787,15978617),lt("汐见町","town",2017,16774101,14111810,3571622),lt("白鸥浦","town",2081,16776954,3433898,6140616),lt("风铃海岸","town",2137,16181962,4491395,16746342),lt("晴岚镇","town",2203,16773085,6651832,14969187),lt("琥珀岬","town",2371,16768675,11553846,4822194),lt("蓝鲸坡","town",2437,15202047,3429783,15246140),lt("珊瑚原","town",2503,16769228,14966350,4306358),lt("浅夏湾","town",2621,14940141,2590615,15964510),lt("云塔镇","town",2711,16446207,8415133,7641808),lt("听涛驿","town",2801,15330528,5072522,15121236),lt("蟹壳浜","village",3001,12948584,10172461,16759891),lt("鱼灯村","village",3109,11172696,3430777,15817020),lt("拾贝里","village",3217,14203017,5273990,6936774),lt("盐风澳","village",3313,14730655,7493730,5021872),lt("礁石津","village",3407,11436128,4412273,15241302),lt("萤火坞","village",3511,11768418,3633268,16504937),lt("归帆屿","village",3631,13544316,10897464,4562628),lt("浪花渡","village",3727,14924682,3232903,15962452),lt("芦苇滩","village",3821,13149048,6386257,16111763),lt("浮标岬","village",3911,13144690,6115949,15096379)]);function yi(r=Math.random,t){const e=Me[Math.floor(r()*Me.length)];if(e!==t)return e;const s=Me.filter(i=>i.kind===e.kind&&i!==e);return s[Math.floor(r()*s.length)]}const $i=`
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
    float cross = abs(p.x - ${W.toFixed(3)});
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
`,fl=`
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
`,pl=`
uniform float uIce, uTravel;
const float repeatLength = ${Wi.toFixed(4)};
${$i}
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
`,ml=`
${Kt}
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
`,No=16,Do=6,dn=.814,fn=No*Do*2;class pn{constructor(t,e){y(this,"mesh");y(this,"source",new le(new Float32Array(fn*4),4));y(this,"matrix",new q);y(this,"angle",new Li(0,0,0,"YXZ"));y(this,"rotation",new zt);y(this,"center",new R);y(this,"scale",new R);const s=new Ss([new tt(-.453,-.218),new tt(-.124,-.453),new tt(.331,-.369),new tt(.471,-.043),new tt(.224,.371),new tt(-.249,.429),new tt(-.438,.156)]),i=new Yn(s,{depth:.72,bevelEnabled:!0,bevelThickness:.134,bevelSize:.043,bevelSegments:1});i.translate(0,0,-.854),i.rotateX(-Math.PI/2),this.source.setUsage(mt),i.setAttribute("aFloe",this.source);const n=new et({uniforms:t,vertexShader:pl,fragmentShader:ml});this.mesh=new nt(i,n,fn),this.mesh.name="车头 · 裂冰与薄片",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.visible=!1,e.add(this.mesh)}seed(t,e,s){const i=Math.sin(t*93.27+e*67.135+s*31.174)*4739.812;return i-Math.floor(i)}update(t,e,s,i,n){if(this.mesh.visible=e>.001,!this.mesh.visible)return;const o=Math.floor(t/dn);let a=0;for(let l=o-No+4;l<=o+3;l++)for(let h=0;h<Do;h++){const c=(h-2.5)*.713+(this.seed(h,l,1)-.5)*.306,u=t-l*dn+(this.seed(h,l,2)-.5)*.426,p=Math.sign(c),f=-.52+.15*Math.abs(c),m=u-f;if(m<-1.52||m>8.91)continue;const d=this.seed(h,l,3),g=this.seed(h,l,4),v=this.seed(h,l,5),x=this.seed(h,l,6),w=Math.max(0,m/X),b=T(-1.49,-.036,m);for(let M=0;M<2;M++){const S=M===1;if(S&&(d<.32||w<=0||i<.12))continue;const A=i*(.78+g*.89+.66*M)*(1-Math.exp(-10.9*w)),k=w===0?u:f-A+X*w*w/(w+.46),P=Math.max(0,1.79-Math.abs(c))*T(.012,.31,w)+w*(.64+1.59*x+.67*M),_=w*(i*(1.44+1.21*d+1.12*M)-4.905*w),I=.094+s*.074+.061*b*v-.298*(1-b),L=.037*Math.sin(9*w+v*5)-.48*T(.485,.82,w),C=I+(S?_:Math.max(_,L-.091));if(C<-.34)continue;const F=i*w*(1-T(.32,.8,w))*(1+2*M);this.angle.set(F*(5.37*x-2.61)+.089*b*(g-.5),6.28*g+F*(4.32*d-1.9),-p*(F*(2.46+3.41*g)+.098*b)),this.rotation.setFromEuler(this.angle),this.center.set(c+p*P,C,k);const N=S?.133+.146*x:(.58+.335*v)*(1-.31*T(.14,.63,w));if(this.scale.set(N,S?.067:.122+.089*g+.049*s,N*(.67+.48*d)),this.matrix.compose(this.center,this.rotation,this.scale),n!==void 0){const D=this.matrix.elements;for(let E=0;E<12;E+=4)D[E]*=-1,D[E+2]*=-1;D[12]=W-D[12],D[14]=n-D[14],this.source.setXYZW(a,W-c,n-u,d,g)}else this.source.setXYZW(a,c,u,d,g);this.mesh.setMatrixAt(a++,this.matrix)}}if(this.mesh.count=a,!!a)for(const l of[this.mesh.instanceMatrix,this.source])l.clearUpdateRanges(),l.addUpdateRange(0,a*l.itemSize),l.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Fo=`
uniform vec4 uFall,uBreach;
float impactRing(vec2 p,vec4 hit,float speed){
  if(hit.z<0.)return 0.;
  float d=length(p-hit.xy)-hit.z*speed;
  float osc=1.54+speed*.22;
  float a=sin(d*osc)*exp(-abs(d)*.716);
  float b=sin((d+1.82)*osc)*exp(-abs(d+1.82)*.95);
  return (a+.55*b)*hit.w*smoothstep(.0,.24,hit.z);
}
`,gl=`
${Fs}
${Fo}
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
`,mn=20,gn=20,vn=20,Ys=30;class vl{constructor(){y(this,"cold",0);y(this,"phase",0);y(this,"clearSeconds",0);y(this,"heldPhase",0);y(this,"heldIce",0);y(this,"ice",0)}get pack(){return T(1,2,this.phase)}update(t,e){if(t<=0)return;if(e==="lightSnow"||e==="moderateSnow"||e==="heavySnow"){if(this.clearSeconds=0,e==="lightSnow")return;const n=Math.min(t,mn-this.cold);if(this.cold+=n,this.cold<mn)return;const o=t-n;n>0&&(this.ice=.055),this.ice=Math.min(1,this.ice+o/2.8),this.phase=Math.min(2,this.phase+o/(e==="heavySnow"?20:30));return}this.clearSeconds===0&&(this.heldPhase=this.phase,this.heldIce=this.ice,this.ice===0&&(this.cold=0)),this.clearSeconds=Math.min(gn+Ys,this.clearSeconds+t);const s=this.clearSeconds-gn;if(s<=0)return;const i=at(s/vn);this.phase=Math.min(1,this.heldPhase)*(1-T(vn,Ys,s))+Math.max(0,this.heldPhase-1)*(1-i),this.ice=this.heldIce*(1-s/Ys),this.ice<=0&&(this.cold=this.phase=this.ice=0)}}const Oo=`
uniform float uSpeed;
const float carPitch = ${Mt.toFixed(4)};
const float trackSpeed = ${X.toFixed(4)};
const float repeatLength = ${Wi.toFixed(4)};
float rollover(float d) {
  return smoothstep(repeatLength - 4. * trackSpeed, repeatLength, d);
}
`,Rs=48,Ls=24,Xi=`
${Oo}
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
`,xl=`
${Xi}
${Hi}
${$i}
${Fo}
uniform vec4 uOil;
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
  float crossX = p.x - ${W.toFixed(3)};
  float behind = uPassing.x-p.z;
  float railGap = abs(crossX)-1.21-.26*sqrt(max(0.,behind));
  float bow2 = uPassing.y*exp(-railGap*railGap*2.5)*smoothstep(-.56,1.2,behind)*(1.-smoothstep(12.,48.,behind));
  wave += .094*bow2;
  if(uOil.y>.0){
    wave*=1.-uOil.y*(.36+.61*uOil.w)*smoothstep(3.7,33.,abs(p.x));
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
`,yl=`
${Kt}
${gl}
${Oo}
uniform sampler2D uRefMap, uShadow;
uniform float uHasRef, uShadowStep;
uniform vec2 uPassing;
uniform vec4 uBeacon;
uniform vec3 uCalving;
uniform vec4 uRings[${Rs}];
uniform vec4 uLights[${Ls}];
uniform int uRingCount, uLightCount;
varying vec3 vP, vShadow;
varying vec2 vSlope;
varying vec4 vRef;

float inkLine(float d, float radius) {
  float px = max(.002,min(.13,fwidth(d)))*.67;
  return 1.-smoothstep(radius-px,radius+px,abs(d));
}

${$i}
${fl}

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
      choppy*=mix(1.,detail*(1.-uOil.w*.746),uOil.y);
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
  for(int i=0;i<${Rs};i++) {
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
  for(int i=0;i<${Ls};i++) {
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
  alpha = mix(alpha,.987+.013*uPack,ice);
  if (uTraffic.z>.0) {
    float aft = uTraffic.x-vP.z;
    float local = exp(-abs(vP.x-returnX)*.43)*smoothstep(-5.,8.,aft)*(1.-smoothstep(64.,84.,aft));
    float curl = smoothstep(.29,.73,low+.14*mid);
    water = mix(water,vec3(.21,.31,.431),local*curl*uTraffic.z*.49);
    float glow = exp(-abs(vP.x-returnX-2.17)*.82)*(.19+film)*smoothstep(.38,.65,mid);
    water += vec3(.62,.32,.048)*glow*uTraffic.z*smoothstep(10.,12.,aft)*(1.-smoothstep(64.,69.,aft));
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
`;function xn(r){const t=[128,256,320,384][r],e=new Ii(2,2,t-4,t);e.rotateX(-Math.PI/2);const s=e.getAttribute("position");for(let i=0;i<s.count;i++){const n=s.getX(i),o=s.getZ(i);s.setXYZ(i,n*(34+458*n**6),0,o*(51+445*o**6))}return e.computeBoundingSphere(),e}class wl{constructor(t,e){y(this,"winter",new vl);y(this,"breaker");y(this,"reverseBreaker");y(this,"mirror",new Ds);y(this,"detail",1);y(this,"skipNext",!1);y(this,"lastRotation",new zt);y(this,"lastPosition",new R);y(this,"direction",new R);y(this,"buffer");y(this,"water");y(this,"data",{uIceAxis:{value:new tt(.37,.929)},uIceDetail:{value:1},uReflectVP:{value:new q},uRefMap:{value:null},uHasRef:{value:0},uRings:{value:Array.from({length:Rs},()=>new Ot)},uLights:{value:Array.from({length:Ls},()=>new Ot)},uRingCount:{value:0},uLightCount:{value:0}});y(this,"fullReflection",!0);this.u=t,this.breaker=new pn(t,e),this.reverseBreaker=new pn(t,e);const s=xn(this.detail),i=new et({uniforms:{...t,...this.data},vertexShader:xl,fragmentShader:yl,transparent:!0,depthWrite:!0});this.water=new V(s,i),this.water.name="潮面",this.water.renderOrder=3,e.add(this.water)}configure(t,e){this.skipNext=!1,this.fullReflection=e,this.data.uIceDetail.value=t>0?1:0,t!==this.detail&&(this.detail=t,this.water.geometry.dispose(),this.water.geometry=xn(t))}get snowPack(){return this.winter.pack}updateWinter(t,e,s){const i=this.winter.pack;this.winter.update(t,e);const n=this.u.uPassage.value,o=Math.max(n.z,this.winter.ice*(1-n.y)*(1-this.u.uOil.value.y));if(n.w=n.x>0&&this.winter.ice>0?Math.min(1,this.winter.ice/.055):0,o>0&&this.u.uIce.value===0){const f=this.u.uWind.value;f.lengthSq()>.01&&this.data.uIceAxis.value.copy(f).normalize()}this.u.uIce.value=o;const a=bt.smoothstep(n.x,0,.055);this.u.uPack.value=this.snowPack*(1-n.y)*(1-n.z)*(1-a)*(1-this.u.uOil.value.y);const l=i-this.winter.pack;if(l>0){const f=this.u.uWet.value;f.x=Math.min(1,f.x+.74*l),f.y=Math.min(1,f.y+.91*l),this.u.uDrip.value=Math.min(1,this.u.uDrip.value+.86*l)}const h=o*(1-a);this.breaker.update(s,h,this.u.uPack.value,this.u.uSpeed.value);const{x:c,y:u}=this.u.uPassing.value,p=c>-72&&c<96?h:0;this.reverseBreaker.update(c-s,p,this.u.uPack.value,u,c)}resetContacts(){this.data.uRingCount.value=this.data.uLightCount.value=0}ring(t,e,s,i=1){const n=this.data.uRingCount.value;n>=Rs||(this.data.uRings.value[n].set(t,e,s,i),this.data.uRingCount.value++)}light(t,e,s,i=1){const n=this.data.uLightCount.value;n>=Ls||(this.data.uLights.value[n].set(t,e,s,i),this.data.uLightCount.value++)}resize(t,e){this.skipNext=!1,this.buffer?.dispose(),this.buffer=void 0,this.data.uHasRef.value=t>0?1:0,this.data.uRefMap.value=null,t&&(this.buffer=new We(t,Math.max(96,Math.round(t/e)),{minFilter:Xt,magFilter:Xt}),this.data.uRefMap.value=this.buffer.texture)}reflect(t,e,s){if(!this.buffer)return;const i=this.lastPosition.distanceToSquared(s.position)>25e-6||1-Math.abs(this.lastRotation.dot(s.quaternion))>1e-8,n=this.fullReflection||i||this.u.uStrike.value.z<.6||this.u.uCloudFlash.value.w>.01;if(!n&&this.skipNext){this.skipNext=!1;return}this.skipNext=!n,this.lastRotation.copy(s.quaternion),this.lastPosition.copy(s.position);const o=s.getWorldDirection(this.direction);this.mirror.position.copy(s.position),this.mirror.position.y=.162*this.u.uPassage.value.z-s.position.y,o.y*=-1,this.mirror.up.set(0,-1,0),this.mirror.lookAt(o.add(this.mirror.position)),this.mirror.projectionMatrix.copy(s.projectionMatrix),this.mirror.projectionMatrix.elements[8]*=-1,this.mirror.projectionMatrixInverse.copy(this.mirror.projectionMatrix).invert(),this.mirror.updateMatrixWorld(),this.data.uReflectVP.value.multiplyMatrices(this.mirror.projectionMatrix,this.mirror.matrixWorldInverse);const a=t.getRenderTarget();this.water.visible=!1,this.u.uMirror.value=1,t.setRenderTarget(this.buffer),t.render(e,this.mirror),t.setRenderTarget(a),this.u.uMirror.value=0,this.water.visible=!0}dispose(){this.buffer?.dispose(),this.breaker.dispose(),this.reverseBreaker.dispose(),this.water.geometry.dispose(),this.water.material.dispose(),this.water.removeFromParent()}}const bl=`
varying vec3 vDirection;
void main() {
  vDirection = position;
  vec4 clip = projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position = clip.xyww;
}
`,Ml=`
${Kt}
${_r}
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
`;function Sl(r){const t=new hs(1,48,24),e=new et({uniforms:r,vertexShader:bl,fragmentShader:Ml,side:ri,depthWrite:!1,depthTest:!1}),s=new V(t,e);return s.frustumCulled=!1,s.renderOrder=-1e3,s.name="天球",s}const Se=1852263,ls=7441826,kl=10312004,wi=15068905,zl=12218434,Al=16762449,xt=.89,Ye=2.126,bi=5.35,yn={active:{start:-6.5*Ye,end:33.5*Ye},old:{start:bi-5.5*Ye,end:bi+26.5*Ye}};function ws(r){return r?yn.active:yn.old}function _l(r){const t=new st;for(const e of[.68,1.017])t.rod([-6.596,xt+e,8.504],[-6.596,xt+e,11.154],.043,Se,7);return t.build(r,{outline:!1})}function Bo(r,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const s=e.getContext("2d"),i=new ga(e);i.anisotropy=8;function n(o){s.fillStyle="#fffef4",s.fillRect(0,0,e.width,e.height),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#142f4d";const a=t?185:161;s.font="bold "+a+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=o.name.length<4?221:t?199:181;Array.from(o.name).forEach((h,c)=>s.fillText(h,512+l*(c-(o.name.length-1)*.5),107)),i.name=o.name,i.needsUpdate=!0}return n(r),{map:i,print:n}}function Tl(r,t){const{map:e}=Bo(r),s=new V(new Ii(3.69,.838),t.sign(e));return s.name=r.name,s.rotation.y=Math.PI/2,s}const Uo=-7.838,Wo=-3.64,Vo=3.122;function qo(r,t,e){const s=Tl(t,e);s.position.set(Wo+.118,Vo+.118,Uo),r.getObjectByName("站名牌框").add(s);const n=new st,o=new O;o.name="近景站名牌";const a=3.171;for(const h of[-1,1])n.rod([0,xt,h*.924],[0,a+.336,h*.924],.047,Se,9),n.rod([0,xt,h*.924],[0,xt+.207,h*.924],.087,ls),n.tube([[0,a+.256,h*.924],[0,a+.492,h*.924],[.199,a+.515,h*.924]],.018,ls,8),n.box([.191,a+.486,h*.924],[.212,.054,.318],16770465,.014,K,U.Lamp);n.plate([0,a,0],[2.163,.741,.136],.055,Se,ss),n.plate([.074,a,0],[2.079,.655,.032],.031,wi,ss),n.box([.099,a-.24,0],[.022,.108,2.047],Se),n.box([.112,a-.24,-.618],[.012,.112,.817],t.accent);const l=s.clone();l.position.set(.106,a+.06,0),l.scale.setScalar(.542),o.add(n.build(e,{outline:!1}),l),o.rotation.y=Math.PI,o.position.set(-3.266,0,-9.483),o.visible=!1,r.add(o)}function wn(r){const t=r.getObjectByName("站名牌框"),e=r.getObjectByName("近景站名牌");return s=>{t&&e&&(t.visible=!s,e.visible=s)}}function Pl(r,t,e){const s=Wo,i=Vo,n=t?Se:kl;for(const o of[-1,1]){const a=e+o*1.684;r.rod([s,xt,a],[s,3.715,a],.073,n,10),r.rod([s,xt,a],[s,xt+.24,a],.127,ls),r.tube([[s,3.562,a],[s,3.955,a],[s+.156,3.978,a],[s+.316,3.904,a]],.029,n,12),t&&r.box([s+.308,3.863,a],[.197,.08,.41],16770465,.026,K,U.Lamp)}if(r.plate([s,i,e],[3.975,1.293,.142],.077,n,ss),r.plate([s+.081,i,e],[3.842,1.171,.058],.063,t?wi:12890770,ss),t)r.box([s+.119,i-.386,e],[.031,.188,3.81],Se),r.box([s+.138,i-.386,e-1.28],[.025,.19,1.236],t.accent),r.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[s+.162,i-.39,e-1.467],wi,0,ss);else{for(let o=0;o<9;o++){const a=.087+o*13%7*.058;r.box([s+.112,i+.576-a/2,e-1.78+o*.404],[.021,a,.051],9659986)}r.rod([s+.125,i-.437,e-.71],[s+.125,i-.123,e+.487],.014,8414034,5)}}function Mi(r){return Me.filter(t=>t.seed<r.seed).length%6}function Zi(r,t,e,s=!0){const i=rt(e),n=new O,o=new st,a=new st,l=[],h=t?Mi(t):Math.floor(i()*5),c=(t?"station":"old")+h,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];n.name=t?t.name+"站":"旧站";const p=t?0:bi,f=new ct().add(c,[-4.32,xt,p],[1,1,1],0,u);for(let m=-4;m<=(t?33:26);m+=4)l.push([-2.182,0,m*Ye+p]);if(t&&f.add("stationExtension",[-4.32,xt,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,xt,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,xt,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),n.add(f.build(r,{name:c,outline:!1})),Pl(o,t,Uo+p),n.add(o.build(r,{name:"站名牌框"})),t&&s&&"sign"in r&&qo(n,t,r),t){a.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,ls,8),a.oval([-6.371,5.685,7.832],[.102,.102,.102],Al,8);const m=Co(r,t.accent,1.894,!0);m.position.set(-6.371,5.564,7.832),n.add(m);const d=[],g=Bs(c);for(let v=0;v<15;v++){const x=(v/14-.5)*(g.length-.125);d.push([-2.589,xt+g.eave-.179,x,xt]),v%3===0&&d.push([-6.89,xt+g.eave-.179-(h===4?.403:0),x,0])}for(const[v,x]of[[32.1,8.1],[57.37,5.34]])for(let w=0;w<=6;w++)d.push([-6.56,xt+2.8,v+x*(w/6-.5),xt]);n.userData.eaves=d;for(let v=0;v<32;v++)a.box([-6.809-v*.37,.793,9.946],[.354,.138,1.96],zl);for(const v of[-1,1]){a.rod([-6.88,1.627,9.946+v*.96],[-18.42,1.627,9.946+v*.96],.049,Se);for(let x=0;x<8;x++)a.rod([-6.902-x*1.599,-.62,9.946+v*.96],[-6.902-x*1.599,1.681,9.946+v*.96],.062,ls)}n.add(a.build(r,{outline:!1,name:"进城栈桥"}))}return{group:n,city:t,supports:l}}const bn=new WeakMap;function ht(r,t,e){let s=bn.get(t);s||bn.set(t,s=new Map);let i=s.get(r);return i||(i=Y(r,t,e),r==="straps"&&i.geometry.translate(0,-3.031,0),s.set(r,i)),i.clone()}const Cl=4.35,Rl=4.085;function Ll(r){const t=new O;t.name="单臂受电弓";const e=1.267,s=ht("panLower",r,{outline:!1}),i=ht("panUpper",r,{outline:!1}),n=ht("panShoe",r,{outline:!1});t.add(s,i,n);const o=new R;function a(l,h){o.set(0,Rl,Cl),h&&o.applyMatrix4(h);const c=o.z-l,u=xe(c),p=(u-.155-o.y)/2,f=Math.sqrt(Math.max(0,e*e-p*p)),m=Math.atan2(f,p);s.position.copy(o),s.rotation.x=m,i.position.set(o.x,o.y+p,o.z+f),i.rotation.x=-m,n.position.set(o.x,u,o.z),n.rotation.x=-Math.atan2(xe(c+.111)-xe(c-.111),.222)}return a(0),{root:t,update:a}}function Il(r,t){const{map:e,print:s}=Bo(t,!0),i=new V(new Ii(2.175,.659),r.sign(e,!0));i.position.set(0,3.546,-.178),i.rotation.y=Math.PI;let n=t;return i.name="下一站 · "+t.name,{root:i,show(o){o!==n&&(n=o,s(o),i.name="下一站 · "+o.name)}}}function Ie(r,t,e,s){const i=it(r-t-e*X,Lt)/X;return Math.exp(-3.94*i)*Math.sin(i*s)*(1-T(1.02,1.65,i))}const Mn=new R(0,.836,$t/2);function El(r,t,e,s,i){const n=.045+.012*e,o=10.31-e*.319,a=Ie(t,1.869,n,o)+.79*Ie(t,3.769,n,o),l=Ie(t,12.644,n,o)+.79*Ie(t,14.544,n,o),h=.0147*(a+l)+.0033*Math.sin(t*.435+e*.34),c=.00254*(a-l),u=.00352*(a-.76*l)+.00142*Math.sin(t*.31+.41*e);r.rotation.set(c*s-i*.0038,0,u*s),r.position.copy(Mn).applyQuaternion(r.quaternion).negate().add(Mn),r.position.y+=h*s,r.updateMatrix()}function jo(r,t,e="main"){const s=e==="express",i=e==="main",n=new O,o=new O,a=new O;n.name=s?"蓝梭号 · 四辆编组":i?"海上电车 · 702":"返程电车 · 702",a.name="车身悬挂";const l={outline:!1,shadow:!1},h={...l,surface:"cabin"},c={...l,surface:"glass"},u=ht("straps",r,h);u.name="客室吊环",u.position.y=3.031,a.add(ht("cabin",r,h),u),s?a.add(ht("fastShell",r),ht("fastPanes",r,c)):a.add(ht("shell",r),ht("trim",r,l),ht("panes",r,c),ht("hvac",r),ht("wiring",r,l));const p=["Fore","Aft"];for(const N of p){const D=new O;D.name="滑门 · "+N,D.add(ht((s?"fastDoor":"door")+N,r,{outline:!1}),ht((s?"fastPane":"pane")+N,r,c)),a.add(D)}o.add(a,ht("gear",r,{outline:!1}));const f=ht("axle",r,{outline:!1}),m=[1.869,3.769,12.644,14.544];for(let N=0;N<m.length;N++){const D=f.clone();D.name="轮对"+N,D.position.set(0,.329,m[N]),o.add(D)}const d=ht("bridge",r,{outline:!1});d.name="伸缩渡板",a.add(d);const g=o.clone(),v=[o,o.clone(),o.clone(),g],x=v.map(N=>N.getObjectByName("车身悬挂")),w=x.map(N=>({leaves:p.map(D=>N.getObjectByName("滑门 · "+D)),bridge:N.getObjectByName("伸缩渡板")})),b=v.map(N=>N.getObjectByName("客室吊环")),M=v.flatMap(N=>N.children.filter(D=>D.name.startsWith("轮对"))),S=ht("gangway",r,{outline:!1}),A=v.map((N,D)=>{const E=Ll(r);if(N.position.z=D*Mt,N===g&&(N.position.z+=$t,N.scale.z=-1),N.updateMatrix(),N.add(E.root),D){const B=S.clone();B.position.z=D*Mt,n.add(B)}return n.add(N),E}),k=s?void 0:Il(r,t);if(s)for(const N of[x[0],x[3]])N.add(ht("fastNose",r));else if(k){const N=new O;N.add(ht("controls",r,h),ht("cab",r),ht("windshield",r,c),ht("noseTrim",r,{outline:!1}),k.root),a.add(N);const D=N.clone();D.scale.x=-1,x[3].add(D)}const z=ht("wiper",r,l),P=(s?[]:[-1,1]).map(N=>{const D=z.clone();return D.position.set(N*.91,2.016,-.204),D.rotation.order="YXZ",D.rotation.x=.085,D.rotation.y=-.069*N,a.add(D),D}),_=i?ht("farCoach",r,{outline:!1,shadow:!1}):void 0,I=_?v.slice(1).map((N,D)=>{const E=(D+1)*Mt,B=_.clone();B.visible=!1,B.position.z=E,n.add(B);const J=new Ei(new R(-1.81,-5.91,E-ho-.22),new R(1.81,5.91,E+$t+.4));return{car:N,proxy:B,bounds:J}}):[];let L=0;const C=new Ni,F=new q;return{root:n,shells:x,cars:v,setDetail:Wt(n),setView(N,D){C.setFromProjectionMatrix(F.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));for(const{car:E,proxy:B,bounds:J}of I){const j=!C.intersectsBox(J);B.visible=D&&j,E.visible=!j||!D&&E!==g}},update(N,D,E=0,B=1,J=0,j=0,ut=0){k?.show(D);const gt=-.134*T(0,.19,j),vt=.746*T(.14,1,j);for(const{leaves:Z,bridge:ft}of w)Z[0].position.set(gt,0,-vt),Z[1].position.set(gt,0,vt),ft.visible=ut>.002,ft.position.set(.53*(1-ut),-.12*(1-ut),0);const dt=r.u.uRain.value;(dt>.065||L>0)&&(L+=E*(.56+.84*dt),L>=1&&(L=dt>.065?L%1:0));const St=Math.min(1,L/(.5+.5*T(.15,.6,dt))),_t=.427-.389*(1-Math.cos(2*Math.PI*St));s||(P[0].rotation.z=-_t,P[1].rotation.z=_t);const Et=-(N/.368)%(Math.PI*2);for(const Z of M)Z.rotation.x=Z.parent===g?-Et:Et;for(let Z=0;Z<v.length;Z++){const ft=N-Z*Mt,Nt=Z===3?-J:J;El(x[Z],ft,Z,B,Nt);const He=Ie(ft,1.869,.12,6.51)+Ie(ft,12.644,.12,6.51);b[Z].rotation.z=B*(.049*He+.017*Math.sin(.486*ft+.47*Z)),b[Z].rotation.x=-.123*Nt;const qs=Z===3?$t-ft:ft;A[Z].update(qs,x[Z].matrix)}}}}const Si=16774359,bs=5653560,Nl=9593924,Sn=Math.PI/2,Dl=[1,1,1],Fl={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function Js(r,t){for(let e=r.length-1;e>0;e--){const s=Math.floor(t()*(e+1)),i=r[e];r[e]=r[s],r[s]=i}return r}function Ol(r){const t=rt(r.seed^10518322),e=Me.filter(n=>n.kind===r.kind).findIndex(n=>n.seed===r.seed),s=r.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:r.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],i=new Map;return s.map(n=>Js(n,t).map(o=>{const a=Fl[o];if(!i.has(o)){const l=Js(Array.from({length:a},(p,f)=>f),rt(7357+a*197)),h=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[o]%a,c=l.slice(h).concat(l.slice(0,h)),u=o==="house"||o==="hut"||o==="tower"?5:1;i.set(o,[...c.slice(0,u),...Js(c.slice(u),t)])}return{kind:o,index:i.get(o).shift()}}))}function Bl(r,t,e,s,i,n,o,a,l,h,c,u,p){const f=i.seed*337+c*23+u,m=rt(f),d=n+o,g=Bs(d),v=n==="hut",x=.935+.075*m(),w=.929+.119*m(),b=.912+.074*m(),M=[m()<.8?i.wall:v?14588257:Si,m()<.84?i.roof:i.accent,i.accent,v?i.wall:10777167,i.wall,i.kind==="metro"?i.roof:3307156,i.roof];e.add(d,[a,l,h],[x,w,b],Sn,M);const S=a+g.depth*b/2,A=l+g.eave*w,k=g.width*x,z=(_,I,L=1,C=Sn)=>s.add("prop"+_,I,Dl,C,M,L);if(n==="landmark"||n==="tower")return;if(c<2)for(const _ of[-1,1]){const I=h+_*(k*.5+.212);p.push([S+.216,A-.101,I,l],[S-.82,A-.101,I,l])}if(n==="wharf"){z(8,[S+.595,l,h+1.713]),z(11,[S+.109,l+1.78,h-2.263]),c||z(9,[a+3.64,l,h-1.51]);return}if(n==="flat"){o!==1&&z(2,[a+.731,A+.101,h-1.184],0),o===0||o===2||o===4?z(6,[a-.18,l,h+k*.5+.486],1,0):z(10,[S+.525,l,h+1.713]);for(let _=0;_<2;_++)z(0,[a-.317,l+1.134+2.633*_*w,h-k*.5],2,Math.PI);return}if(n==="shop"){z(5,[S+.648,l,h-2.097]),m()<.58&&z(7,[a+.285,l,h+k*.5+.361],1,0),z(0,[a-.329,l+.491,h-k*.5],2,Math.PI);return}if(m()>.276){const _=l+g.ridge*w;z(3,[a+g.ridgeZ*b,_+.08,h-g.ridgeX*x])}const P=g.entrance;if(v?z(8,[S+.637,l+([0,2,3,9].includes(o)?.238:0),h+P*1.434]):m()<.77&&(z(0,[a+.243,l+.442,h-k*.5],1,Math.PI),z(5,[S+.421,l,h+P*1.983])),!v&&(o===1||o===6||o===13)&&z(4,[a,l+2.272,h+k*.5],1,0),g.eave>4&&c<2&&(u+c+i.seed)%3===0){const _=A-.493,I=ol(t,f,Math.min(2.32,k*.54)),L=S+(g.balcony?.769:.831);I.position.set(L,_,h),r.add(I),z(1,[L-.715,_-.048,h],2)}else!v&&c===0&&m()<.78&&z(7,[S+.88,l,h+P*.753])}function Ul(r,t,e,s,i){const n=Math.floor(s/.489);for(let o=0;o<n;o++)r.box([-17.935+o*.49,.847,e],[.47,.182,1.684],i()>.5?12420953:10775369);for(let o=0;o<n;o+=5)for(const a of[-1,1]){const l=-17.946+o*.49,h=e+a*.845;t.rod([l,-1.58,h],[l,1.268,h],.102,bs,7),t.rod([l,1.131,h],[l,1.236,h],.116,Si,7),o+5<n&&t.tube([[l,1.131,h],[l+1.229,.989,h],[l+2.45,1.131,h]],.025,Si,7,5)}}function Ho(r,t){const e=new O,s=new st,i=new st,n=rt(t.seed),o=[],a=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const h=new ct,c=new ct,u=new ct,p=Ol(t),f=p.length;for(let m=0;m<f;m++){const d=-20.766-m*8.418,g=l?1.04:a?1.188:1.16+m*1.908;if(l){for(const v of[-1,1]){s.box([d+v*3.292,g-.218,0],[.371,.319,41.998],Nl);for(let x=-6;x<=6;x++)s.rod([d+v*3.292,-1.491,x*3.311],[d+v*3.292,g+.131,x*3.311],.134,bs,7)}if(s.box([d,g-.118,0],[7.422,.202,42.111],11305310),!m)for(const v of[-17.92,-8.96,0,17.92])Ul(s,i,v,4.935+n()*4.409,n)}else{s.box([d,g/2-.955,0],[8.526,g+1.909,43.113],a?7770271:8296046),s.box([d,g-.131,0],[8.521,.321,43.26],a?11847112:12172687);for(let v=-7;v<=7;v++){const x=v*2.89;i.box([d+4.283,g/2-.1,x],[.14,g+.461,2.813],a?8558244:7440519),m===0&&i.oval([d+4.405,-.316,x],[.685+n()*.8,.648+n()*.4,1.918],6454148,8,[0,n(),0])}}for(let v=0;v<6;v++){const x=(v-2.5)*6.881+(n()-.5)*.271,w=p[m][v],b=g+(l?-.017:.029);if(Bl(e,r,h,c,t,w.kind,w.index,d-.214+(n()-.5)*.215,b,x,m,v,o),!l&&(!a||m<2)&&(m!==0||v!==3)){const M=.71+n()*.53;u.add("tree"+Math.floor(n()*6),[d+3.54,b,x+3.063],[M,M,M],n()*G)}}}if(l)for(let m=0;m<6;m++){const d=-17+m*6.328;if(i.rod([-16.933,.625,d],[-16.933,4.594,d],.062,bs,6),m<5){i.tube([[-16.933,4.511,d],[-16.933,3.913,d+3.164],[-16.933,4.511,d+6.328]],.023,bs,9,5);for(let g=0;g<5;g++)i.oval([-16.933,4.314-.583*Math.sin((g+.5)*G/10),d+(g+.5)*1.2656],[.147,.207,.147],g%2?16739652:16768395,9,K,U.Lamp)}}return e.userData.eaves=o,e.add(h.build(r,{name:t.name+" · 建筑群",outline:!1})),c.empty||e.add(c.build(r,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(r,{name:"海岸林",outline:!1})),e.add(s.build(r,{name:"街廓",outline:!1}),i.takeFacade(r),i.build(r,{name:"岸线与附属物",outline:!1,shadow:!1})),e}const Wl={high:["high","medium","low"],medium:["medium","low"],low:["low"]},ds=[[1.409,.762,1.007,1.771,1.106,1.641,.561,1.492],[1.022,1.542,1.371,.638,1.289,.851,1.829,1.695],[1.253,1.776,.823,.746,1.527,1.592,1.952,1.087],[1.531,.963,1.147,1.226,.642,1.816,.829,1.734]],Vl=[253,229,374,303,206,424,343,278],ql=[1,.95,1.21,.96,.77,1.04,.9,.88];function $e(r,t){const e=r.filter(s=>!t.includes(s));for(let s=e.length-1;s>0;s--){const i=Math.floor(Math.random()*(s+1)),n=e[s];e[s]=e[i],e[i]=n}return e}function jl(r,t){const e=$e([1,2,3,4,5,6],r),s=$e([7,8,9,10,11,12],r),i=$e([13,14],r)[0],n=$e([15,16],r)[0],o=$e([17,18],r)[0],a=Math.random()<(t?.73:.43)?o:n;return[...t&&Math.random()<.58?[e[0],i,a,s[0]]:[s[0],e[0],a,i],e[1],a===o?n:o,s[1],e[2]]}function Qs(r){r?.geometry.dispose(),r?.shadow?.dispose()}class Hl{constructor(t,e){y(this,"group",new O);y(this,"opposite",new O);y(this,"slots",Array.from({length:Vi},(t,e)=>({id:e+1,opacity:0,retryAt:0,lastSeen:0})));y(this,"order",[]);y(this,"arrangement",-1);y(this,"quality");y(this,"detail","medium");y(this,"ceiling");y(this,"farCeiling");y(this,"deckOrigin",new tt);y(this,"entering",!0);y(this,"pending",0);y(this,"time",0);y(this,"casting");this.palette=t,this.acquire=e,this.group.name="海上云层",this.opposite.rotation.y=2.86,this.opposite.visible=!1,this.group.add(this.opposite)}releaseCeiling(){this.ceiling&&(this.farCeiling&&this.ceiling.add(this.farCeiling),Gt(this.ceiling),this.ceiling=this.farCeiling=void 0)}configure(t){this.ceiling&&(this.quality.cloudSegments!==t.cloudSegments||this.quality.cloudCount!==t.cloudCount)&&this.releaseCeiling(),this.quality=t,this.detail=t.cloudSegments===6?"low":t.cloudSegments===12?"medium":"high"}refresh(){this.entering=!0}choose(t){this.order=jl(this.order,t),this.arrangement=(this.arrangement+1+Math.floor(Math.random()*(this.arrangement<0?ds.length:ds.length-1)))%ds.length;const e=ds[this.arrangement],s=this.palette.u.uFlow.value.clone(),i=t?16:13;for(let n=0;n<this.order.length;n++){const o=this.order[n],a=this.slots[o-1],l=Vl[n],h=o>=17?l*.203:o>=15?l*.154:i,c=ql[n]*(n===0&&o<=6?1.22:1);a.pose={rank:n,angle:e[n],radius:l,base:h,scale:c,origin:s}}this.entering=!1}async request(t){const e={detail:this.detail,controller:new AbortController},{signal:s}=e.controller;t.job=e,this.pending++;try{for(const i of Wl[e.detail]){if(s.aborted)return;if(i===t.detail)break;let n;try{n=await this.acquire(t.id,i,s)}catch{continue}if(s.aborted){Qs(n);return}if(t.mesh)t.mesh.geometry=n.geometry,t.twin&&(t.twin.geometry=n.geometry),Qs(t.model);else{const o=new V(n.geometry,this.palette.materials.cloud);o.name=n.name,o.visible=!1,o.renderOrder=-9,se(o),this.group.add(o),t.mesh=o,t.twin=o.clone(),this.opposite.add(t.twin)}t.model=n,t.detail=i,t.retryAt=i===e.detail?0:this.time+45;return}s.aborted||(t.retryAt=this.time+25)}finally{this.pending--,t.job===e&&(t.job=void 0)}}remove(t){t.job?.controller.abort(),t.mesh?.removeFromParent(),t.twin?.removeFromParent(),Qs(t.model),t.mesh=t.twin=t.model=t.detail=void 0,t.opacity=t.retryAt=0}place(t,e,s){const i=t.mesh,n=this.palette.u.uFlow.value,o=n.x-e.origin.x,a=n.y-e.origin.y,l=(.34*o+.94*a)*(t.id>=15?34e-5:26e-5),h=.14+it(e.angle-l-.14,2.15),c=T(.14,.38,h)*(1-T(2.05,2.29,h)),u=t.opacity*s*c;if(this.palette.u.uCloudFade.value[t.id-1]=u,i.visible=t.twin.visible=u>.003,!i.visible)return;const p=e.radius+17*Math.tanh((-.94*o+.34*a)/470);i.position.set(38-Math.sin(h)*p,e.base,-7+Math.cos(h)*p),i.rotation.y=-h,i.scale.setScalar(e.scale);const f=t.twin;f.position.copy(i.position),f.rotation.y=-h+.46,f.scale.setScalar(e.scale*.89)}storm(t){const e=this.palette.u,s=e.uDeck.value;if(s<=.012){this.ceiling&&(this.ceiling.visible=!1),this.farCeiling&&(this.farCeiling.visible=!1);return}this.ceiling||(this.ceiling=nl(this.palette,this.quality),se(this.ceiling),this.group.add(this.ceiling),this.farCeiling=this.ceiling.clone(),this.opposite.add(this.farCeiling),this.deckOrigin.copy(e.uFlow.value));const i=e.uFlow.value.x-this.deckOrigin.x,n=e.uFlow.value.y-this.deckOrigin.y,o=1-T(.015,.98,s),a=.15/Math.hypot(1,i/338,n/338);this.ceiling.visible=!0,this.ceiling.position.set(i*a-32*o,1.4*Math.sin(.043*t)+47*o,n*a-23*o),this.farCeiling.visible=!0,this.farCeiling.position.copy(this.ceiling.position),this.farCeiling.position.y+=4.6}update(t,e,s){this.time=t;const i=this.palette.u,n=s.kind==="clear"||s.kind==="cloudy";n?this.entering&&this.choose(s.kind==="clear"):this.entering=!0;const o=this.quality.cloudCount,a=!n||s.cloud<=0?0:Math.min(o,Math.max(s.cloud>=.14?2:1,1+Math.round((o-1)*s.cloud/.8)));for(let m=0;m<a&&this.pending<3;m++){const d=this.slots[this.order[m]-1];!d.job&&d.detail!==this.detail&&t>=d.retryAt&&this.request(d)}const l=1-T(.03,.87,i.uDeck.value),h=T(0,.055,s.cloud);let c;for(const m of this.slots){const d=m.pose;if(!d)continue;const g=d.rank<a&&this.order[d.rank]===m.id;if(g&&(m.lastSeen=t),m.job&&(!g||m.job.detail!==this.detail)&&m.job.controller.abort(),!!m.mesh){if(m.opacity=Ut(m.opacity,g?h:0,g?2.4:2,Math.max(0,e)),!g&&(l<.002||m.opacity<.003)){m.opacity=0,m.mesh.visible=m.twin.visible=!1,i.uCloudFade.value[m.id-1]=0,(t-m.lastSeen>24||this.order[d.rank]!==m.id)&&this.remove(m);continue}this.place(m,d,l),m.model?.shadow&&(!c||d.rank<c.pose.rank)&&(c=m)}}const u=i.uCloudShade,p=this.quality.cloudShadows?c:void 0;(!this.casting?.model?.shadow||e<0||u.value<.004)&&(this.casting=p,u.value=0);const f=p&&p===this.casting?p.opacity:0;u.value=e<0?f:Ut(u.value,f,f>0?5:12,e),i.uShade.value=this.casting?.model?.shadow??null,this.storm(t)}launchPoint(t){const e=.24+Math.random()*.24,s=[];for(const{mesh:o,id:a}of this.slots){if(!o?.visible||a>14||this.palette.u.uCloudFade.value[a-1]<.68)continue;o.updateWorldMatrix(!0,!1),o.geometry.boundingBox||o.geometry.computeBoundingBox();const l=o.geometry.boundingBox;for(const h of[0,-.14,.14]){const c=new R(.5+h,h===0?.46:.34,.5);c.multiply(l.getSize(new R)).add(l.min).applyMatrix4(o.matrixWorld);const u=39-c.x,p=(c.z+8)/u,f=(c.y-6)/u;u<134||p<.016||p>.85||f<.032||f>.232||s.push({mesh:o,point:c,score:Math.abs(p-e)+Math.abs(h)+1.7*Math.abs(f-.13)+u*.0012})}}if(!s.length)return!1;const i=new R(39,6,-8),n=new ie({side:It});try{for(const{mesh:o,point:a}of s.sort((l,h)=>l.score-h.score)){const l=a.sub(i).normalize(),h=new va(i,l),c=l.clone().transformDirection(new q().copy(o.matrixWorld).invert()),u=new V(o.geometry,n);u.matrixWorld.copy(o.matrixWorld);const p=h.intersectObject(u,!1);let f=-1;for(const m of p)if(m.face){if(m.face.normal.dot(c)<0)f<0&&(f=m.distance);else if(f>=0){const d=m.distance-f;if(d>8)return h.ray.at(f+Math.min(24,d*.53),t),!0;f=-1}}}return!1}finally{n.dispose()}}dispose(){this.casting=void 0;for(const t of this.slots)this.remove(t);this.releaseCeiling(),this.palette.u.uShade.value=null,this.palette.u.uCloudShade.value=0}}const Gl=[[[0,-.06,-8.155],.684,.853,.16],[[0,-1.093,-4.23],.492,.844,.37],[[0,-1.244,-1.7],.566,1.257,.49],[[0,-.115,5.814],.548,.434,.22],[[-3.783,-1.284,-1.316],.297,.553,.82],[[3.783,-1.284,-1.316],.297,.553,.82],[[-3.174,.222,7.637],.492,.676,1],[[3.174,.222,7.637],.492,.676,1],[[0,1.269,-2.567],.358,.573,.53]];function Go(r){const t=new O;t.name="蓝鲸 · 跃水";const{geometry:e,skin:s}=xi("whale"),i=s.bones.map(S=>new R(...S.at)),n=s.bones.map((S,A)=>{const k=new Di;return k.name=S.name,k.position.copy(i[A]),S.parent>=0&&k.position.sub(i[S.parent]),k});s.bones.forEach(({parent:S},A)=>(S<0?t:n[S]).add(n[A])),t.updateMatrixWorld(!0);const o=new Fi(n),a=(S,A)=>{const k=new Oi(e,S);return k.name=A,k.bind(o,new q),k.frustumCulled=!1,t.add(k),k},l=a(r.materials.paint,"蓝鲸 · 体表");l.layers.enable(pe);const h=a(r.materials.ink,"轮廓");h.renderOrder=1;const c=e.getAttribute("position"),u=new R,p=Gl.map(([S,A,k,z])=>{const P=new R(...S);let _=0,I=1/0;for(let L=0;L<c.count;L++){const C=u.fromBufferAttribute(c,L).distanceToSquared(P);C<I&&(_=L,I=C)}return{vertex:_,exit:A,entry:k,wet:z,previous:new R,lifted:-1,submerged:!1,emit:0}}),f=1+4*(n.length+1),m=new zt,d=new zt,g=new R(0,1,0),v=new R,{keys:x}=s;let w=-1;t.visible=!1;function b(S,A,k,z){const P=at(S)*(s.frames-1),_=Math.min(s.frames-2,Math.floor(P)),I=P-_,L=_*f;t.position.set(A,bt.lerp(x[L],x[L+f],I),k);for(let C=0;C<=n.length;C++){const F=L+1+4*C;(C?n[C-1].quaternion:d).fromArray(x,F).slerp(m.fromArray(x,F+f),I).normalize()}t.quaternion.setFromAxisAngle(g,z).multiply(d),t.updateMatrixWorld(!0)}function M(S,A,k,z,P){if(w===S)return;const _=w<0||S<w,I=_?0:S-w;w=S;for(const L of p){l.getVertexPosition(L.vertex,v).applyMatrix4(l.matrixWorld);const C=L.previous;_&&(L.lifted=-1,L.submerged=!1,L.emit=0,C.copy(v),C.y=Math.min(C.y,-.22));const F=I>0?(v.y-C.y)/I:0,N=v.y>=0&&C.y<0&&L.lifted<0,D=v.y<0&&C.y>=0&&!L.submerged&&L.lifted>=0;if(N||D){const B=at(C.y/(C.y-v.y)),J=bt.lerp(C.x,v.x,B),j=bt.lerp(C.z,v.z,B)+X*k*I*(1-B),ut=at(Math.abs(F)/10,.42,1.185),gt=(N?L.exit:L.entry)*(.61+.39*ut);z.splash(J,j,A,gt,k,N?1:-1,I*B),N?L.lifted=S-(1-B)*I:L.submerged=!0}Math.abs(v.y)<.83&&P.ring(v.x,v.z,.743+L.entry,.85*(1-T(.17,.83,Math.abs(v.y))));const E=S-L.lifted;if(L.lifted>=0&&!L.submerged&&v.y>.085&&E<1.21){L.emit+=I*31*L.wet*(1-T(.19,1.21,E));const B=Math.min(9,Math.floor(L.emit));L.emit-=Math.floor(L.emit);for(let J=0;J<B;J++){const j=(J+.5)/B;z.shed(bt.lerp(C.x,v.x,j),bt.lerp(C.y,v.y,j),bt.lerp(C.z,v.z,j)+X*k*I*(1-j),A,k,F)}}C.copy(v)}}return{root:t,pose:b,surface:M,setDetail:Wt(t),hide(){t.visible=!1,w=-1},dispose(){o.dispose()}}}const $l={bottle:"漂流瓶",timber:"漂木与树桩",dolphins:"海豚追车",jet:"穿云客机"},wt=(r,t)=>r+Math.random()*(t-r);function Xl(r){const t=new et({uniforms:{uDay:r.u.uDay},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),e=Y("bottle",r,{outline:!1,shadow:!1});e.material=t,e.renderOrder=4;const s=Y("letter",r,{outline:!1});e.add(s),e.scale.setScalar(1.32);const i=Y("driftwood",r),n=Y("stump",r),o=new O;o.add(e,i,n),o.visible=!1;let a=0,l=0,h=0,c=0;return{group:o,glass:t,start(u,p,f){a=p+(f?7:27),l=0,h=wt(-.8,.8),c=wt(16.3,19.4),e.visible=u,i.visible=n.visible=!u,o.visible=!0},tick(u,p,f){l+=u;const m=p-a;if(m>46||l>24){o.visible=!1;return}o.position.set(c+.31*Math.sin(l+h),.071*Math.sin(2.44*l+h),m),e.visible?(e.position.y=.085,e.rotation.set(-.22+.16*Math.sin(3.1*l),h+.18*Math.cos(.94*l),.22*Math.cos(2*l)),f.ring(o.position.x,m,.32,.64)):(i.position.set(-.82,-.018,2.6),i.rotation.set(.094*Math.cos(2*l),h-.35,.08*Math.sin(2.37*l)),n.position.set(1.21,-.124-.083*Math.cos(2*l),-2.4),n.rotation.set(.093*Math.sin(l),-h,.132+.09*Math.cos(1.4*l)),f.ring(o.position.x-.82,m+2.6,.54,.61),f.ring(o.position.x+1.21,m-2.4,.81,.78))}}}function Zl(r){const t=Y("porpoise",r,{outline:!1}).geometry,e=t.getAttribute("position"),s=new Uint16Array(e.count*4),i=new Float32Array(e.count*4),n=[-1.1,-.4,.29,.96,1.49];for(let h=0;h<e.count;h++){const c=e.getZ(h);let u=0;for(;u<n.length-2&&c>n[u+1];)u++;const p=T(n[u],n[u+1],c);s[h*4]=u,s[h*4+1]=u+1,i[h*4]=1-p,i[h*4+1]=p}t.setAttribute("skinIndex",new Q(s,4)),t.setAttribute("skinWeight",new Q(i,4));const o=new O;o.visible=!1;const a=Array.from({length:5},(h,c)=>{const u=new O,p=n.map((m,d)=>{const g=new Di;return g.position.z=m-(d?n[d-1]:0),g});p.forEach((m,d)=>(d?p[d-1]:u).add(m)),u.updateMatrixWorld(!0);const f=new Fi(p);for(const m of[!1,!0]){const d=new Oi(t,m?r.materials.ink:r.materials.paint);d.name=m?"轮廓":"海豚",d.frustumCulled=!1,d.bind(f,new q),m?d.renderOrder=1:d.layers.enable(pe),u.add(d)}return o.add(u),u.scale.setScalar([1,.89,.73,.95,.84][c]),{root:u,skeleton:f,bones:p,phase:0,period:0,lastY:-1,crest:0}});let l=0;return{group:o,start(h){o.visible=!0,l=h?2.75:0;for(const[c,u]of a.entries())u.phase=c*.97+wt(-.31,.31),u.period=wt(2.35,3.04),u.crest=wt(1.52,2.27)*u.root.scale.x,u.lastY=NaN},tick(h,c,u,p,f){if(l+=h,l>13){o.visible=!1;return}const m=T(0,1.81,l)*(1-T(10.14,12.8,l));for(let d=0;d<a.length;d++){const g=a[d],v=g.root;if(v.visible=d<3+Math.min(f.detail,2),!v.visible)continue;const x=G*l/g.period-g.phase,w=15.86+1.35*d+.49*Math.sin(.93*l+g.phase),b=26-5.21*l+d%3*4.85+Math.sin(x*.5)*.24,M=-1.85+m*((g.crest+.64)*Math.cos(x)+1.21),S=-m*(g.crest+.64)*Math.sin(x)*G/g.period;v.position.set(w,M,b),v.rotation.set(Math.atan2(S,X+5.21),-.036*Math.cos(.93*l+g.phase),.135*Math.sin(x+.7),"YXZ"),g.bones.forEach((A,k)=>{const z=(1-T(-.48,.7,M))*.78+.22;A.rotation.x=.041*k*Math.sin(x-.46*k)+z*.093*k*Math.sin(x*3-.92*k)}),g.lastY*M<0&&f.particles>0&&p.splash(w,b+(S>0?.82:-.86),c,S>0?.22:.36,1,S>0?1:-1),g.lastY=M,Math.abs(M)<.77&&u.ring(w,b,.63+.23*Math.sin(x),.89)}},dispose(){for(const h of a)h.skeleton.dispose()}}}function Kl(r){const t=new O,e=Y("egretJet",r,{outline:!1,shadow:!1});t.visible=!1,e.scale.setScalar(.5),t.add(e);const s=new R,i=new R,n=new et({transparent:!0,depthWrite:!1,uniforms:{day:r.u.uDay,age:{value:0}},vertexShader:`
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
      }`}),o=new is(.94,.15,69,9,1,!0);for(const l of[-1,1]){const h=new V(o,n);h.position.set(l*5.931,-2.246,33.33),h.rotation.x=Math.PI/2,e.add(h)}let a=0;return{group:t,start(l,h){return h!=="clear"&&h!=="cloudy"||!l.launchPoint(s)?!1:(t.visible=!0,a=0,e.position.copy(s),n.uniforms.age.value=0,i.set(at((-s.x-57)*.092,11,23),1.23,-wt(34,40)),!0)},tick(l){if(a+=l,e.position.copy(s).addScaledVector(i,a),e.position.z<-295||e.position.x>-48){t.visible=!1;return}e.rotation.set(Math.atan2(i.y,Math.hypot(i.x,i.z)),-Math.atan2(i.x,-i.z),.17*Math.sin(.62*a-.57),"YXZ"),n.uniforms.age.value=a+.12},dispose(){n.dispose()}}}class Yl{constructor(t){y(this,"root",new O);y(this,"floats");y(this,"pod");y(this,"jet");y(this,"selectDetail");y(this,"floatIn",wt(6,11));y(this,"podIn",wt(20,40));y(this,"jetIn",wt(34,62));y(this,"nextBottle",Math.random()<.5);this.palette=t,this.floats=Xl(t),this.pod=Zl(t),this.jet=Kl(t),this.root.name="沿途偶遇",this.root.add(this.floats.group,this.pod.group,this.jet.group),se(this.root),this.selectDetail=Wt(this.root)}reset(){for(const t of this.root.children)t.visible=!1;this.floatIn=wt(6,11),this.podIn=wt(20,40),this.jetIn=wt(34,62)}show(t,e,s,i){if(t==="jet"){if(!this.jet.start(s,i))return!1;this.floats.group.visible=this.pod.group.visible=!1,this.jetIn=wt(80,149)}else this.reset(),t==="dolphins"?this.pod.start(!0):this.floats.start(t==="bottle",e,!0);return!0}update(t,e,s,i,n,o,a,l){this.selectDetail(l.detail);const h=this.palette.u,c=h.uIce.value<.15,u=e==="clear"||e==="cloudy";u||(this.jet.group.visible=!1),this.floatIn-=t,this.podIn-=t,this.jetIn-=t,i&&!this.floats.group.visible&&!this.pod.group.visible&&!this.jet.group.visible&&(this.podIn<=0&&c&&h.uRain.value+h.uSnow.value<.32?(this.pod.start(!1),this.podIn=wt(59,104)):this.jetIn<=0&&u&&h.uDeck.value<.18?this.jetIn=this.jet.start(n,e)?wt(80,149):8:this.floatIn<=0&&c&&(this.floats.start(this.nextBottle,s,!1),this.nextBottle=!this.nextBottle,this.floatIn=wt(14,28))),this.floats.group.visible&&this.floats.tick(t,s,o),this.pod.group.visible&&this.pod.tick(t,s,o,a,l),this.jet.group.visible&&this.jet.tick(t)}dispose(){this.floats.glass.dispose(),this.jet.dispose(),this.pod.dispose()}}const $o={gate:"海上鸟居",boats:"渔船群",ruins:"半沉遗迹",lighthouse:"白岬灯塔",mart:"海上便利店",cruise:"白浪号邮轮",wreck:"废弃旧电车"},Xo={gate:12,boats:12,ruins:12,lighthouse:11,mart:12,cruise:42,wreck:16};function Jl(r){const t=new O,e=[];t.add(Y("gate",r,{outline:!1})),t.position.set(-31.2,0,0),t.rotation.y=2.055;for(const s of[-1,1])for(const i of[-2.029,0,2.029]){const n=new R(4.479*s,0,i).applyQuaternion(t.quaternion).add(t.position);e.push([n.x,n.z,i?.29:.68])}return{group:t,contacts:e}}function Ql(r,t){const e=new O,s=[],i=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],n=Math.floor(t()*3);return i.forEach(([o,a,l],h)=>{const c="boat"+(h+n)%3,u=new O,p=Co(r,[16729372,16762706,15614790][h],.923,!1);p.position.set(0,4.529,Bs(c).flagZ),u.add(Y(c,r,{outline:!1}),p),u.position.set(o,a,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const m of[-1.89,0,1.89])s.push([o+Math.sin(u.rotation.y)*m*f,l+Math.cos(u.rotation.y)*m*f,(m?.947:1.154)*f]);e.add(u)}),{group:e,contacts:s,update:Zo(e)}}function Zo(r){return t=>r.children.forEach((e,s)=>{const i=1.215*t+e.position.x*.374-e.position.z*.283,n=.772*t+s*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(i)+.049*Math.sin(n),e.rotation.z=.047*Math.cos(i-.21)+.015*Math.cos(n+.42),e.rotation.x=.032*Math.sin(i+.834)+.014*Math.sin(n)})}function th(r,t){const e=new O,s=new st,i=new ct,n=[];for(let o=0;o<2;o++){const a=-21.211-o*6.201;s.box([a,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],U.SeaStone);const l=o?2:4;for(let h=0;h<5;h++){const c=(h-2)*4.116,u=h<l,p=u?0:t()<.53?1:2;i.add("column"+p,[a,0,c],[1,u?1:.78+.425*t(),1],Math.PI/2),n.push([a,c,.857]),u&&i.add(h+1<l?"arch1":"arch0",[a,4.321,c+2.058],[1,1,1],Math.PI/2)}}for(let o=0;o<18;o++)s.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],U.SeaStone);return e.add(i.build(r,{name:"楔石回廊",outline:!1}),s.build(r,{outline:!1})),{group:e,contacts:n}}function eh(r,t,e){const s=new O,i=[],n=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(s.position.x=n,t==="mart"){s.add(Y("tideMart",r,{outline:!1}));for(const a of[-1,1]){const l=Y("martDoor",r,{outline:!1});l.position.z=a*.572,l.name="入口"+a,s.add(l);for(let h=-2;h<=2;h++)i.push([n+(a>0?5.46:-4.5),h*4.25,.266])}const o=new ct().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);s.add(o.build(r,{outline:!1}))}else if(t==="lighthouse"){s.add(Y("beacon",r,{outline:!1}));for(let o=0;o<14;o++){const a=o*2*Math.PI/14;i.push([n+6.07*Math.cos(a),6.07*Math.sin(a),1.147])}}else if(t==="wreck"){const o=Y("oldBlue",r),a=e()<.5?-1:1;o.position.set(0,-1.91,0),o.rotation.set(a*.132,-.39-e()*.37,a*.283,"YXZ"),s.add(o);const l=new st;for(const h of[-1,1]){const c=-h*9.6;l.rod([h*3.9,-3.77,c],[h*4.92,1.37,c+1.47],.146,8409146,8,U.SteelSkin),l.rod([h*4.92,1.37,c+1.47],[h*4.47,1.23,c-.92],.069,10245691),i.push([n+h*4.57,c+.94,.26])}for(let h=-3;h<=3;h++){const c=new R(1.66,1.57,h*2.32).applyQuaternion(o.quaternion);i.push([n+c.x,c.z,.636])}s.add(l.build(r,{outline:!1}))}else{const o=Y("grandLiner",r,{outline:!1});o.rotation.y=Math.PI,s.add(o)}return{group:s,contacts:i}}function Ko(r,t,e){const s=rt(e),i=t==="gate"?Jl(r):t==="boats"?Ql(r,s):t==="ruins"?th(r,s):eh(r,t,s);return i.group.name=t,i}function kn(r,t,e){const s=t.position.x;if(r==="boats")return Zo(t);if(r==="mart"){const u=t.getObjectByName("入口1"),p=t.getObjectByName("入口-1");return(f,m,d)=>{const g=(f+7.8)%9,v=bt.smoothstep(g,1,1.74)*(1-bt.smoothstep(g,3.38,4.17));u.position.z=.572+v*1.069,p.position.z=-u.position.z;for(const x of[-1,0,1])d.light(s+5.47,m+x*4.98,4.94,1.064)}}if(r==="cruise"){let u=-1;return(p,f,m)=>{u<0&&(u=p),t.position.z=8.3*Math.tanh((p-u-5.18)*.249),t.position.y=.162*Math.sin(p*.862),t.rotation.z=.018*Math.sin(p*.724),t.rotation.x=.007*Math.cos(p*.961);const d=f+t.position.z;for(const g of[-1,1])for(let v=0;v<9;v++){const x=30-6.72*v;m.ring(s+g*(v===0?1.393:v===1?3.716:4.72),d+x,1.58,v<2?1.55:.72)}for(let g=-3;g<=3;g++)m.light(s+5.31,d+g*6.44,7.82,1.16)}}if(r!=="lighthouse")return;const i=48,n=16.67,o=new et({uniforms:{uLit:e.u.uLit},transparent:!0,depthWrite:!1,side:Qt,blending:je,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uLit;varying vec2 v;
      void main(){float light=pow(v.y,1.28)*(.056+.211*uLit);
        gl_FragColor=vec4(1.,.89,.61,light*smoothstep(.0,.24,uLit));}`}),a=new is(.43,4.96,Math.hypot(i,n),32,1,!0);a.addEventListener("dispose",()=>o.dispose());const l=new V(a,o);l.renderOrder=5,t.add(l);const h=new R(0,1,0),c=new R;return(u,p,f)=>{const m=u*.83+.147,d=Math.cos(m),g=Math.sin(m);l.position.set(d*i*.5,n*.5,g*i*.5),l.quaternion.setFromUnitVectors(h,c.set(-d*i,n,-g*i).normalize()),l.visible=e.u.uLit.value>.005,l.visible&&e.u.uBeacon.value.set(s,p,d,g),f.light(s,p,9.25,.84)}}const sh=`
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
`;class ih{constructor(t){y(this,"target");y(this,"frame",{value:null});y(this,"motion",new tt);y(this,"center",new tt);y(this,"fade",{value:1});y(this,"a",new R);y(this,"b",new R);y(this,"material");y(this,"quad");this.u=t,this.material=new et({name:"Sea/NightExpress",depthTest:!1,depthWrite:!1,blending:li,uniforms:{uFrame:this.frame,uHarbor:t.uHarbor,uDay:t.uDay,uTime:t.uTime,uTraffic:t.uTraffic,uTrail:{value:this.motion},uCenter:{value:this.center},uFalloff:this.fade},vertexShader:"varying vec2 vUV;void main(){vUV=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:sh}),this.quad=new Cs(this.material)}draw(t,e,s){const i=this.u.uTraffic.value;if(i.z<.002&&this.u.uHarbor.value.y<.001){this.target&&(this.target.dispose(),this.target=void 0,this.frame.value=null),s();return}const n=this.u.uViewport.value;this.target||(this.target=new We(n.x,n.y,{stencilBuffer:!1}),this.frame.value=this.target.texture),this.target.setSize(n.x,n.y);const o=bt.clamp(0,i.x-64,i.x);this.a.set(W,2.15,o).project(e),this.b.set(W,2.15,o+.324).project(e),this.motion.set(this.b.x-this.a.x,this.b.y-this.a.y).multiplyScalar(.5).clampLength(0,.018),this.center.set(this.a.x*.5+.5,this.a.y*.5+.5),this.fade.value=bt.clamp(106*this.motion.length(),.51,1.98);const a=t.getRenderTarget();t.setRenderTarget(this.target),s(),t.setRenderTarget(a),this.quad.render(t)}dispose(){this.target?.dispose(),this.material.dispose(),this.quad.dispose()}}function Us(r=5,t=4){const e=new Bi,s=[],i=[];for(let n=0;n<=r;n++)for(let o=0;o<=t;o++){const a=n/r*2-1,l=o/t*2-1,h=Math.max(0,(1-a*a)*(1-l*l));if(s.push(a,l,Math.sqrt(h)),n===r||o===t)continue;const c=n*(t+1)+o,u=c+t+1;i.push(c,u,u+1,u+1,c+1,c)}return e.setAttribute("position",new oe(s,3)),e.setIndex(i),e}function At(r,t,e,s=4){r.setAttribute(t,new le(new Float32Array(e),s))}const Ws=`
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
}`,nh=`
varying vec3 vNormal,vDir;
varying float vPhase;
void main(){
  vec3 p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  vNormal=normal;
  vDir=cameraPosition-p;
  vPhase=instanceMatrix[3].x*9.;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,oh=`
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
}`;function Yo(r){const t=new et({name:"Sea/LampRings",uniforms:{uTime:{value:0}},vertexShader:nh,fragmentShader:oh,transparent:!0,depthWrite:!1,blending:je}),e=new nt(new hs(1,22,15),t,r);e.name="金色灯晕",e.instanceMatrix.setUsage(mt),e.frustumCulled=!1,e.renderOrder=9;const s=new q;return{mesh:e,begin(i){e.count=0,t.uniforms.uTime.value=i},add(i,n,o,a){a<.004||e.setMatrixAt(e.count++,s.makeScale(a,a,a).setPosition(i,n,o))},end(){e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0},dispose(){t.dispose()}}}const zn=new R(-3.9,12.26,2.37),ah=`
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
}`;function rh(r,t){const e=new O,s=rt(t^62575001),i=[15.6,29.5,41.6,73.3,79.92].map((g,v)=>({at:g+s()*.75,x:[.213,.816,.656,.287,.483][v],endX:[.779,.622,.87,.716,.858][v],dist:19+s()*16,duration:1.72+s()*.92})).reverse(),n=Yo(18),o=new R,a=new R,l=new R,h=new R,c=Us(8,3),u=[],p=[];for(let g=-5;g<=5;g++)for(let v=0;v<58;v++){const x=Math.abs(g)>2;if(x&&s()<.39)continue;const w=(v+s()*.76)/58;u.push(w,.0045+s()*(x?.019:.032),g*.188,(.041+.091*s())*(x?.65:1.15)),x&&s()<.48?p.push(.32+.28*s(),.67+.26*s(),.92,s()):p.push(1,.682+.312*s(),.087+.38*s()+(g===0?.32:0),s())}At(c,"aStroke",u),At(c,"aColor",p),c.instanceCount=u.length/4;const f=new et({name:"Sea/Meteor",vertexShader:ah,fragmentShader:Ws,side:It,uniforms:{uStart:{value:o},uEnd:{value:a},uPhase:{value:0},uArch:{value:zn}}}),m=new V(c,f);m.name="流星 · 鎏金轨迹",m.frustumCulled=!1;const d=new V(new Te(1),new ie({color:16773549}));return d.name="流星 · 星核",e.add(m,d,n.mesh),{root:e,update({age:g,travel:v,ocean:x}){n.begin(g),d.visible=m.visible=!1;const w=it(v+Ht+Bt,$);for(let M=-3;M<4;M++){const S=w+M*$;for(const A of[-1,1]){const k=r.uOil.value.z*(1.48+.088*Math.sin(g+4.71*M));n.add(A*(kt-1.017),3.642,S,k)}}const b=i.find(M=>g>=M.at&&g<=M.at+M.duration+4.786);if(b){const{x:M,endX:S,dist:A,at:k,duration:z}=b,P=(g-k)/z,_=g-(k+z);if(h.copy(xo(r.uChart.value)),gi(r.uChart.value,M,.094,o),o.multiplyScalar(109).add(h),gi(r.uChart.value,S,.5,a),a.multiplyScalar((h.x+A)/-a.x).add(h),a.y=.033,f.uniforms.uPhase.value=P,m.visible=P<1.47,P<=1){l.lerpVectors(o,a,P);const I=P*(1-P)*4;l.addScaledVector(zn,I),d.position.copy(l),d.visible=!0,d.scale.setScalar(.519*T(0,.106,P)),n.add(l.x,l.y,l.z,d.scale.x*5.74)}else{const I=a.z+_*X,L=1-T(1.4,4.78,_);r.uFall.value.set(a.x,I,_,L),x.ring(a.x,I,.33+_*2.7,L),x.light(a.x,I,2.47,L),n.add(a.x,.23,I,2.1*(1-T(.02,1.121,_)))}}n.end()},dispose(){n.dispose(),f.dispose(),d.material.dispose()}}}function lh(){const r=[],t=[],e=[];for(const i of[.62,-.62])r.push(i,0,0),t.push(1,1,.775);for(let i=0;i<8;i++){const n=G*i/8,o=i%2?.46:1;r.push(0,Math.cos(n)*o,Math.sin(n)*o),t.push(1,.66+.24*(i%2),.045+.126*(i%2));const a=i+2,l=2+(i+1)%8;e.push(0,a,l,1,l,a)}const s=new Vt;return s.setAttribute("position",new oe(r,3)),s.setAttribute("color",new oe(t,3)),s.setIndex(e),new V(s,new ie({vertexColors:!0}))}class hh{constructor(t){y(this,"halo",Yo(1));y(this,"time",-1);y(this,"group",new O);y(this,"bead",lh());y(this,"sparks",new nt(new Te(1),new ie({color:16772486}),9));y(this,"transform",new q);this.group.name="随车星",this.group.visible=!1,this.sparks.frustumCulled=!1,this.group.add(this.halo.mesh,this.bead,this.sparks),t.add(this.group)}update(t,e,s){if(e>82?this.time=e-82:s?this.time=8:this.time>=8&&e<0?this.time+=t:this.time=-1,this.group.visible=this.time>=0&&this.time<13.56,!this.group.visible)return;const i=this.time,n=at(i/4),o=T(9.47,13.56,i),a=T(0,.49,i)*(1-o);this.group.position.set(2.67+.31*Math.sin(i*1.6),3.46+.296*Math.cos(i*1.845)+o*4.2+(1-n)*5.5,-1.613-7.4*(1-n)+Math.sin(i*.963)-o*2.3);const l=a*(.338+.04*Math.cos(3.38*i));this.bead.scale.set(.82*l,1.37*l,.86*l),this.bead.rotation.set(.19*Math.sin(1.66*i),.21*Math.cos(i*1.41),-.08);for(let h=0;h<this.sparks.count;h++){const c=it(i*.87+h*.309,1),u=a*(.023+.03*(h%2))*Math.sin(Math.PI*c),p=h*5.31+2.16*c;this.transform.makeScale(u,u*1.36,u).setPosition(.46*c*Math.sin(p),.46*c*Math.cos(p)-c*(.28+1.21*o),.19+1.21*c),this.sparks.setMatrixAt(h,this.transform)}this.sparks.instanceMatrix.needsUpdate=!0,this.halo.begin(i),this.halo.add(0,0,0,3.04*l),this.halo.end()}dispose(){this.halo.dispose(),this.halo.mesh.dispose(),this.halo.mesh.geometry.dispose(),this.sparks.dispose(),this.sparks.geometry.dispose(),this.sparks.material.dispose(),this.bead.geometry.dispose(),this.bead.material.dispose(),this.group.removeFromParent()}}function ch(r){const t=new O;t.name="钟楼号 · 夜行列车";const e=Y("nightEngine",r),s=Y("nightCoach",r);t.add(e);for(let c=1;c<4;c++){const u=s.clone();u.position.z=c*Mt,t.add(u)}const i=Y("nightWheel",r,{outline:!1}),n=Array.from({length:4},(c,u)=>{const p=i.clone();return p.position.set(0,.955,4.351+u*2.09),t.add(p),p}),o=new st,a=new st;for(const c of[-1,1]){o.box([c*1.237,0,3.135],[.097,.139,6.337],5595507,.018,K,U.BlackIron),o.box([c*1.288,0,3.135],[.012,.045,6.119],1909548,0,K,U.BlackIron);for(let u=0;u<4;u++){const p=u*2.09;o.rod([c*1.186,0,p],[c*1.319,0,p],.136,3883855,12,U.BlackIron),o.rod([c*1.32,0,p],[c*1.349,0,p],.064,7570581,6,U.BlackIron)}a.box([c*1.367,0,-1.481],[.062,.124,2.962],6977154,.014,K,U.BlackIron),a.rod([c*1.308,0,0],[c*1.436,0,0],.169,5464955,12,U.BlackIron),a.rod([c*1.356,0,-2.96],[c*1.414,0,-2.96],.114,3423045,10,U.BlackIron)}const l=o.build(r,{outline:!1,name:"偏心销联动杆"}),h=a.build(r,{outline:!1,name:"十字头主连杆"});return t.add(l,h),{root:t,setDetail:Wt(t),update(c){const u=-(c/.955)%G;for(const m of n)m.rotation.x=u;const p=.955+.372*Math.cos(u),f=4.351+.372*Math.sin(u);l.position.set(0,p,f),h.position.set(0,p,f+2.09),h.rotation.x=Math.asin((.785-p)/2.962)}}}const uh=`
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
`,dh=`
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
`;class fh{constructor(t){y(this,"material");y(this,"opacity",new le(new Float32Array(272),1));y(this,"mesh");y(this,"pose",new ke);y(this,"time",0);y(this,"id",0);y(this,"pulses",Array.from({length:80},()=>({age:100,z:0,flowX:0,flowZ:0,seed:0,speed:0})));this.u=t;const e=new Ui(1,2),s=e.getAttribute("position");for(let i=0;i<s.count;i++){const n=s.getX(i),o=s.getY(i),a=s.getZ(i),l=1+.115*Math.sin(n*4.7+a*3.6)*Math.sin(o*5.43+n*2.61)+.066*Math.cos(o*6-a*5);s.setXYZ(i,n*l,o*l,a*l)}e.setAttribute("aOpacity",this.opacity.setUsage(mt)),this.material=new et({vertexShader:uh,fragmentShader:dh,uniforms:t,transparent:!0,depthWrite:!1}),this.mesh=new nt(e,this.material,272),this.mesh.name="钟楼号 · 烟囱排烟",this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.visible=!1,this.mesh.renderOrder=5}reset(){for(const t of this.pulses)t.age=100;this.time=0,this.mesh.visible=!1}update(t,e,s,i,n,o,a=!1){const l=a?0:W,h=a?-1:1,c=this.u.uFlow.value,u=(.133-.076*i)/Math.min(1.14,.86+.14*o);this.time+=t;for(const m of this.pulses)m.age+=t;for(;this.time>=u;){this.time-=u;const m=this.pulses[this.id++%this.pulses.length];m.age=this.time,m.seed=this.id*2.39996,m.z=s-e-h*(2.176+m.age*n*i),m.flowX=c.x,m.flowZ=c.y,m.speed=i}const p=this.pose;let f=0;for(const m of this.pulses){const d=m.age;if(d>=3.96)continue;const g=1-Math.exp(-d*1.76),v=4.69+1.83*d+.89*g,x=l+(c.x-m.flowX)*.27+.42*g*Math.sin(m.seed+d),w=e+m.z+(c.y-m.flowZ)*.27+h*m.speed*1.62*g,b=(.316+1.07*g+.364*d)*(.95+.117*Math.sin(m.seed));for(let M=0;M<(o<.5?1:o<1?2:3);M++){const S=m.seed+M*2.113+d*.64,A=b*(M?.661:1);p.position.set(x+.74*A*M*Math.cos(S),v+.24*A*M*Math.sin(S),w+.65*A*M*Math.sin(S)),p.rotation.set(.56*d,S,.26*S),p.scale.set(A,.91*A,1.24*A),p.updateMatrix(),this.opacity.setX(f,.86*(1-T(.92,3.96,d))),this.mesh.setMatrixAt(f++,p.matrix)}}if(i>.02&&o>0)for(let m=0;m<32;m++){const d=(this.u.uTime.value*.717+m*.618034)%1,g=m%2?1:-1,v=.24+.57*d;p.position.set(l+g*(1.35+d*.92),.26+.49*d,s-h*(2.14+17*d)),p.scale.set(v,.365*v,v*1.97),p.rotation.set(.06*Math.cos(m),.12*Math.sin(m),.034*Math.cos(m*.16)),p.updateMatrix(),this.opacity.setX(f,-.231*i*Math.sin(Math.PI*d)),this.mesh.setMatrixAt(f++,p.matrix)}this.mesh.count=f,this.mesh.visible=f>0,this.mesh.instanceMatrix.needsUpdate=this.opacity.needsUpdate=!0}dispose(){this.material.dispose()}}const me=144,ph={wait:5.74,sit:6.41,read:6.82,phone:5.07,driver:6.07,wave:3.81,chat:4.62,rain:4.32,doze:7.31,look:5.64,strap:4.7,watch:6.85,shade:8.4,point:6.2,stretch:9.8,bow:5.8,relax:10.4,adjust:7.32},mh=new R(1,0,0),An=new R(0,0,1),ki=new R(0,1,0);class gh{constructor(t){y(this,"clips");y(this,"chain");y(this,"q",new zt);y(this,"next",new zt);y(this,"target",new zt);y(this,"pivot",new R);y(this,"inverse",new q);y(this,"stride");this.skin=t,this.clips=Object.fromEntries(t.clips.map((e,s)=>[e,s*t.frames])),this.stride=1+4*t.bones.length,this.chain=t.bones.map(({at:e,parent:s})=>{const i=new R(...e),n=i.clone();return s>=0&&n.sub(new R(...t.bones[s].at)),{parent:s,local:n,rest:i,absolute:new q}})}sample(t,e,s,i){const n=this.skin.keys;return i.fromArray(n,t).slerp(this.next.fromArray(n,e),s).normalize()}pose(t,e,s,i,n,o,a,l,h,c){const{frames:u,keys:p}=this.skin,f=.86+e.seed*.28,m=it(i*f/ph[s]+e.seed,1)*u,d=(this.clips[s]+Math.floor(m))*this.stride,g=(this.clips[s]+(Math.floor(m)+1)%u)*this.stride,v=m%1,x=(this.clips.wait+Math.floor(m))*this.stride,w=(this.clips.wait+(Math.floor(m)+1)%u)*this.stride,b=it(n/(1.04*e.scale),1)*u,M=(this.clips.walk+Math.floor(b))*this.stride,S=(this.clips.walk+(Math.floor(b)+1)%u)*this.stride,A=b%1,k=(p[d]*(1-v)+p[g]*v)*(1-o)+(p[M]*(1-A)+p[S]*A)*o;for(let z=0;z<this.chain.length;z++){const P=this.chain[z],_=1+z*4,I=this.sample(d+_,g+_,v,this.q);if(h<1&&I.slerp(this.sample(x+_,w+_,v,this.target),1-h),o>0&&I.slerp(this.sample(M+_,S+_,A,this.target),o),z===1&&l&&I.multiply(this.target.setFromAxisAngle(An,.074*l)),z===1&&c>0&&I.multiply(this.target.setFromAxisAngle(ki,-.423*c)),z===2&&c>0&&(I.multiply(this.target.setFromAxisAngle(ki,-1.057*c)),I.multiply(this.target.setFromAxisAngle(mh,-.316*c))),z>=15){const F=Math.sin(i*3.23+z*.94+e.seed*G);I.multiply(this.target.setFromAxisAngle(An,a*(.39+.15*F)))}this.pivot.copy(P.local),z===0&&(this.pivot.y+=k);const L=P.absolute.makeRotationFromQuaternion(I).setPosition(this.pivot);P.parent>=0&&L.premultiply(this.chain[P.parent].absolute);const C=P.rest;this.inverse.makeTranslation(-C.x,-C.y,-C.z).premultiply(L).toArray(t,z*16)}}}class vh{constructor(t){y(this,"group",new O);y(this,"frame");y(this,"library");y(this,"boneFloats");y(this,"matrices");y(this,"map");y(this,"actors",new WeakMap);y(this,"used",0);y(this,"batches",new Map);y(this,"props",new Map);y(this,"shapes",new Map);y(this,"body");y(this,"outline");y(this,"spirit");y(this,"spiritInk");y(this,"frustum",new Ni);y(this,"probe",new cs);y(this,"vp",new q);y(this,"camera",new R);y(this,"hand",new q);y(this,"arm",new q);y(this,"rotation",new zt);y(this,"scale",new R);y(this,"palm",new R);y(this,"other",new R);y(this,"point",new R);y(this,"transform",new q);y(this,"time",0);y(this,"quality",0);y(this,"inkEnabled",!0);this.palette=t,this.group.name="同乘者";const{geometry:e,skin:s}=xi("guest0");this.shapes.set("guest0",e),this.library=new gh(s),this.boneFloats=s.bones.length*16,this.matrices=new Float32Array(me*this.boneFloats),this.map=new to(this.matrices,this.boneFloats/4,me,xa,ya),this.map.internalFormat="RGBA32F",this.body=t.rider(),this.spirit=t.rider(),this.spirit.defines.SPIRIT=1,this.spirit.transparent=!0,this.spirit.name="Sea/HarborRider",this.outline=t.rider(!0),this.spiritInk=t.rider(!0),this.spiritInk.defines.SPIRIT_INK=1,this.spiritInk.transparent=!0,this.spiritInk.depthWrite=!1,this.spiritInk.name="Sea/HarborRiderInk"}batch(t,e){const s=t>=12,i=s&&t<16,n=s?"spirit"+(t-12):(e<1?"far":"guest")+t,o=n+":"+e,a=this.batches.get(o);if(a)return a;const l=this.shapes.get(n)??xi(n).geometry;this.shapes.set(n,l);const h=new Vt;for(const f of["position","normal","inkNormal","tint"])h.setAttribute(f,l.getAttribute(f));if(!l.hasAttribute("aRig")){const f=l.getAttribute("skinIndex"),m=l.getAttribute("skinWeight"),d=new Q(new Float32Array(4*f.count),4);for(let g=0;g<f.count;g++)d.setXYZW(g,f.getX(g),f.getY(g),m.getY(g),0);l.setAttribute("aRig",d)}h.setAttribute("aRig",l.getAttribute("aRig")),h.setIndex(l.index),h.setDrawRange(0,l.userData.cuts[e===2?3:0]);const c=new le(new Float32Array(4*me),4).setUsage(mt);h.setAttribute("aRider",c);const u=new nt(h,i?this.spirit:this.body,me);i&&(u.renderOrder=5),u.name=o,u.instanceMatrix.setUsage(mt),u.count=0,u.frustumCulled=!1,u.layers.enable(rs),e>0&&!i&&u.layers.enable(Mo),this.group.add(u);const p={mesh:u,data:c};if(e===2){const f=new nt(h,i?this.spiritInk:this.outline,me);f.instanceMatrix=u.instanceMatrix,f.frustumCulled=!1,f.renderOrder=i?6:1,f.name="人物线稿",p.ink=f,this.group.add(f)}return this.batches.set(o,p),p}begin(t,e,s,i){this.used=0,this.time=e,this.quality=s,this.inkEnabled=i,this.camera.copy(t.position),this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const n of this.batches.values())n.mesh.count=0;for(const n of this.props.values())n.count=0}accessory(t,e,s,i){const n=t==="rain",o=n?"umbrella"+Math.floor(e.seed*3):t==="read"?"book":"phone";let a=this.props.get(o);if(!a){const l=Y(o,this.palette,{outline:!1});a=new nt(l.geometry,l.material,me),a.layers.mask=l.layers.mask,a.layers.enable(rs),a.frustumCulled=!1,a.name=o,a.count=0,a.instanceMatrix.setUsage(mt),this.props.set(o,a),this.group.add(a)}if(this.palm.set(-.222,.729,.006).applyMatrix4(this.arm.fromArray(s,80)),this.other.set(.222,.729,.006).applyMatrix4(this.arm.fromArray(s,128)),n?this.palm.copy(this.other):t==="read"&&this.palm.lerp(this.other,.5),this.hand.makeRotationX(n?-.128:-.413),n){const l=T(.42,.94,i),h=this.palette.u.uWind.value;this.hand.multiply(this.arm.makeRotationZ(.037*Math.sin(this.time*1.58+e.seed*G)+h.x*.009)),this.hand.scale(this.scale.set(.035+.965*l,.32+.68*i,.035+.965*l))}this.hand.setPosition(this.palm).premultiply(this.transform),a.setMatrixAt(a.count++,this.hand)}draw(t,e,s,i,n,o,a=t.activity,l=0,h=0,c,u=0,p=0){if(this.used>=me||(this.probe.center.set(e,s+.86,i),c&&this.probe.center.applyMatrix4(c),this.frame&&this.probe.center.applyMatrix4(this.frame),this.probe.radius=a==="rain"?1.68:1.23,!this.frustum.intersectsSphere(this.probe)))return;const f=this.camera.distanceTo(this.probe.center);if(f>(t.style>=12?52:105))return;const m=f>(this.quality===0?25:48+this.quality*6)?0:f<(this.quality===0?10:19+this.quality*5)?2:1,d=it(this.time+t.seed*6,8.26),g=a==="wave"?T(.17,.92,d)*(1-T(3.62,4.44,d)):a==="rain"?T(.018,.143,this.palette.u.uRain.value):1,v=this.batch(t.style,m);let x=this.actors.get(t);if(x||(x={bones:new Float32Array(this.boneFloats),last:-1/0,action:a},this.actors.set(t,x)),m===2||h>0||x.action!==a||this.time-x.last>=(m===1?1/30:1/12)-1e-4){const M=this.palette.u.uWind.value,S=(M.x*Math.cos(n)-M.y*Math.sin(n))*.055*(1-o);this.library.pose(x.bones,t,a,this.time,l,h,S,u,g,p),x.last=this.time,x.action=a}const w=this.used++;this.matrices.set(x.bones,w*this.boneFloats);const b=v.mesh.count++;v.data.setXYZW(b,w,o,(t.seed-.5)*.211,Math.sin(t.seed*G)*.065),this.transform.compose(this.point.set(e,s,i),this.rotation.setFromAxisAngle(ki,n),this.scale.setScalar(t.scale)),c&&this.transform.premultiply(c),this.frame&&this.transform.premultiply(this.frame),v.mesh.setMatrixAt(b,this.transform),(a==="rain"||m&&(a==="phone"||a==="read"))&&this.accessory(a,t,x.bones,g)}end(){this.palette.u.uRiders.value=this.used?this.map:null,this.used&&(this.map.needsUpdate=!0);for(const{mesh:t,ink:e,data:s}of this.batches.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0,s.needsUpdate=!0),e&&(e.visible=t.visible&&this.inkEnabled,e.count=t.count);for(const t of this.props.values())t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0)}dispose(){this.map.dispose(),this.palette.u.uRiders.value=null,this.outline.dispose(),this.spirit.dispose(),this.spiritInk.dispose(),this.body.dispose(),this.shapes.forEach(t=>t.dispose())}}const te=Math.PI,fe=te/2,fs=.893,_n=1.074,xh=[1,5,6,9,11],Jo=[0,1,3,4,5,6,7,8,9,10,11],Fe=(r,t="wait",e)=>{const s=["sit","read","doze","relax"].includes(t)?xh:Jo;return{activity:t,seed:r(),style:e??s[Math.floor(r()*s.length)],scale:.922+.092*r()}},ti=(r,t)=>r-.506*t.scale,Tn=(r,t,e)=>r+Math.atan2(Math.sin(t-r),Math.cos(t-r))*e,Pt=(r,t)=>new R(r,0,t),Qo=[new Ue([Pt(.07,0),Pt(-1.28,0),Pt(-1.925,0),Pt(-2.46,-.17),Pt(-2.73,-.72),Pt(-2.74,-1.36)]),new Ue([Pt(-2.782,1.207),Pt(-2.682,.631),Pt(-2.404,.178),Pt(-1.937,0),Pt(-1.28,0),Pt(.07,0)])],yh=Qo.map(r=>r.getLength()),wh=["wait","look","phone","wave","watch","adjust","shade","stretch","point","bow"],Pn=["read","sit","relax","doze"],ps=(r,t)=>{for(let e=r.length-1;e>0;e--){const s=Math.floor(t()*(e+1));[r[e],r[s]]=[r[s],r[e]]}return r};function Cn(r,t,e){const s=[],i=[],n=[],o=f=>e?Math.abs(f-32.1)<3.86||Math.abs(f-57.37)<2.44:Math.abs(f)<4.95,a=(f,m)=>{if(s.some(d=>Math.hypot(f-d.x,m-d.z)<(d.seated?1.04:1.22)))return!1;if(e){if(f<-4.59&&[14.2,18.44,21.4,26,28.61,32.64,38.2,42.1,43.6,50.3,53.5,57.26,62.626,64.4,67.34].some(v=>Math.abs(m-v)<1.49))return!1;const d=(m+Rt)%Mt,g=m+Rt>=3*Mt?$t-d:d;if(f>-3.35&&ye.some(v=>Math.abs(g-v)<1.26))return!1}else if(f>-3.44&&ye.some(d=>Math.abs(m-d+Rt)<1.69)||Math.abs(m)<5&&Math.abs(f+3.99)<.77||f>-4.55&&m<-5.25&&m>-10.88||f<-4.45&&Math.abs(m)<4.86||m>4.08&&m<8.63&&f<-4.17||Math.abs(f+3.324)<.59&&[-3.25,0,4.155].some(d=>Math.abs(m-d)<.64)||f<-5.63&&Math.abs(m+6.42)<1.2)return!1;return!0};function l(f,m,d,g,v=!1){i.length||i.push(...ps([...Jo],r));const x=Fe(r,g,v?void 0:i.pop());s.push({x:f,z:m,yaw:d,actor:x,seated:v,roof:o(m)})}const c=ps((e?[18.44,32.64,43.6,57.26,67.34]:t===3?[1.406]:[1.406,-1.53]).flatMap(f=>[-.65,0,.65].map(m=>f+m)),r),u=e?12:18,p=1+Math.floor(r()*(e?5:Math.min(c.length,4)));for(const f of c.slice(0,p))l(-5.435,f,fe,Pn[Math.floor(r()*Pn.length)],!0);if(r()<.58){const f=e?-4.16:-3.87,m=e?23.5+r():9.22+r()*1.04;a(f,m)&&a(f,m+1.32)&&(l(f,m,.149,"chat"),l(f,m+1.32,te-.167,r()<.5?"bow":"chat"))}for(let f=0;f<240&&s.length<u;f++){const m=e?12.5+r()*56.6:-12.86+r()*23.96,d=-2.74-r()*(e?2.58:3.18);if(!a(d,m))continue;n.length||n.push(...ps([...wh],r));const g=n.pop(),v=(g==="shade"||g==="point"?-fe:r()<.68?fe:r()<.5?0:te)+(r()-.5)*1.55;l(d,m,v,g)}return ps(s,r)}class Rn{constructor(t,e){y(this,"waiting");y(this,"boarders");y(this,"size");y(this,"phase");y(this,"wing");y(this,"foot");y(this,"stride");y(this,"pace");y(this,"age",-1);y(this,"leaving");const s=rt(t.seed^e);this.phase=s()*G,this.stride=2.58+s()*1.32,this.pace=(.89+s()*.52)/this.stride,this.size={village:5,town:8,metro:11}[t.kind]+Math.floor(s()*3),this.boarders=ye.map(()=>Fe(s)),this.waiting=Cn(s,Mi(t),!1),this.wing=Cn(s,Mi(t),!0),this.foot=Fe(s,"look")}}const bh=[[-1,4.645],[1,5.463],[-1,10.917],[1,13.264],[-1,6.171],[1,7.702],[-1,12.445],[1,10.209],[1,3.937],[-1,7.702],[-1,13.972],[1,11.737]];class ta{constructor(t,e){y(this,"rig");y(this,"cabin",[]);y(this,"driver");y(this,"moving");y(this,"curvePos",new R);y(this,"tangent",new R);y(this,"rock",new q);y(this,"platforms",[]);y(this,"exchange");y(this,"time",0);y(this,"density",1);y(this,"opposite",new q().makeRotationY(Math.PI));this.palette=t,this.rig=e??new vh(t);const s=rt(Math.floor(Math.random()*2147483646));this.driver=Fe(s,"driver",2),this.moving=ye.map(()=>Fe(s));for(let i=0;i<4;i++)this.cabin.push(bh.map(([n,o],a)=>{const l=["read","sit","doze","sit","read","doze"][(a+i)%6];return{actor:Fe(s,l),x:n*.995,z:o,facing:-n*fe}}))}reset(){this.exchange=void 0,this.platforms.length=0}startFrame(t,e,s){this.time=t,this.density=s,this.platforms.length=0;const i=this.exchange;i&&(i.age=e.dwell,e.dwell<0&&(i.age=os,this.moving=i.boarders,this.exchange=void 0))}platform(t,e,s){s>=0&&!t.leaving&&(this.exchange=t,t.leaving=this.moving,t.age=s),e>-147&&e<95&&this.platforms.push({people:t,z:e})}carriage(t,e){const s=this.driver;this.rig.draw(s,-.825,ti(1.616,s),1.234,te,1,"driver",0,0,t[0].matrix);const i=1-this.palette.u.uDay.value,n=Math.max(this.palette.u.uHarbor.value.x,this.palette.u.uOil.value.z);for(let o=0;o<t.length;o++){const a=t[o].parent;this.rock.multiplyMatrices(a.matrix,t[o].matrix);const l=a.matrix.elements[10]*e.acceleration,h=Math.min(this.cabin[o].length,Math.max(1,Math.round((6+o%3-3*i)*this.density)));for(let c=0;c<h;c++){const{actor:u,x:p,z:f,facing:m}=this.cabin[o][c],d=n*T(.095,.791,Math.cos(this.time*(.36+.133*u.seed)+u.seed*G))*(c%3===0?1:0);this.rig.draw(u,p,ti(1.615,u),f,m-.46*d,1,u.activity,0,0,this.rock,l,d)}}this.exchange||this.moving.forEach((o,a)=>{const l=e.phase==="braking"?1-e.speed:0;this.rig.draw(o,.07,_n,ye[a],fe-te*l,1,n>.04&&a===1?"look":"wait",0,0,t[0].matrix,e.acceleration)})}passage(t,e,s,i,n){const o=Number(i),a=Qo[o],l=(i?4.973:1.62)+.082*e,h=i?2.982:3.085,c=at((s-l)/h),u=.129,p=(c<u?c*c/(2*u):c>1-u?1-u-(1-c)**2/(2*u):c-.5*u)/(1-u),f=T(0,u,c)*(1-T(1-u,1,c)),m=a.getPointAt(p,this.curvePos),d=a.getTangentAt(p,this.tangent);let g=Math.atan2(d.x,d.z);g=Tn(i?fe:-fe,g,T(l-.53,l+.31,s)),g=Tn(g,i?fe:-te*1.46,T(.87,1,c));const v=T(-1.87,-1.41,m.x);this.rig.draw(t,m.x,fs+(_n-fs)*v,n+ye[e]-Rt+m.z,g,v,"wait",p*yh[o],f)}platformScene(t,e){t.age<os&&t.boarders.forEach((a,l)=>this.passage(a,l,t.age,!0,e)),t.leaving?.forEach((a,l)=>this.passage(a,l,t.age,!1,e));const s=this.palette.u.uRain.value>.02,i=1-this.palette.u.uDay.value,n=Math.min(18,Math.max(2,Math.round(t.size*this.density*(1-.43*i)))),o=this.time+t.phase;for(const a of[t.waiting,t.wing]){const l=Math.min(a.length,a===t.wing?Math.ceil(n*.7):n);for(let h=0;h<l;h++){const{x:c,z:u,yaw:p,actor:f,seated:m,roof:d}=a[h];let g=f.activity;!m&&!d&&s?g="rain":g==="shade"&&(i>.37||d)&&(g="look"),this.rig.draw(f,c,m?ti(1.383,f):fs,e+u,p+(m?0:.085*Math.sin(o*.53+f.seed*G)),0,g)}}if(n>3){const a=o*t.pace,l=Math.sin(a);this.rig.draw(t.foot,-3.98,fs,e-t.stride*Math.cos(a),te*(1-T(-.173,.173,l)),0,"look",t.stride*(2*Math.floor(a/te)+1-Math.cos(a%te)),T(.025,.24,Math.abs(l)))}}oppositeScene(t,e,s){if(!(this.density<=0)){this.rig.frame=this.opposite.setPosition(W,0,0);for(const{people:i,z:n}of this.platforms)this.platformScene(i,n);t&&(this.opposite.setPosition(W,0,s),this.carriage(t,e)),this.rig.frame=void 0}}draw(t,e,s,i,n,o){if(this.rig.begin(t,this.time,i,this.palette.materials.ink.visible),this.density>0){this.carriage(e,s);for(const{people:a,z:l}of this.platforms)this.platformScene(a,l)}n&&n.people.oppositeScene(n.shells,n.motion,n.head),o?.(this.rig),this.rig.end()}}const Ee=6,Ln=X*Ee*.5;class zi{constructor(t=X,e=Ee,s=os,i=!0){y(this,"rampDistance");y(this,"travel",0);y(this,"runningSeconds",0);y(this,"speed",1);y(this,"acceleration",0);y(this,"phase","cruising");y(this,"elapsed",0);y(this,"target",1/0);y(this,"start",0);y(this,"booked",!1);y(this,"hold",0);this.cruise=t,this.ramp=e,this.dwellTime=s,this.service=i,this.rampDistance=t*e*.5}get occupied(){return this.target<1/0}get phaseSeconds(){return this.elapsed}get stopping(){return this.booked&&this.occupied}get dwell(){return this.phase==="dwell"?this.elapsed:-1}get regularStop(){return this.service&&this.hold===this.dwellTime}get doors(){return this.regularStop?T(.48,1.61,this.dwell)*(1-T(8.26,9.42,this.dwell)):0}get bridge(){return this.regularStop?T(.12,.63,this.dwell)*(1-T(9.4,9.9,this.dwell)):0}reset(){this.target=1/0,this.phase="cruising",this.speed=1,this.elapsed=this.acceleration=0,this.booked=!1}book(t,e,s=this.dwellTime){this.hold=s,this.target=t+(e?Rt:0),this.booked=e}revise(t,e){this.phase==="cruising"&&this.occupied&&(!e||t+Rt-this.travel>=this.rampDistance)&&this.book(t,e)}advance(t){let e,s=t;for(;t>1e-9;){if(this.phase==="cruising"){const o=this.target-(this.booked?this.rampDistance:0),a=Math.max(0,(o-this.travel)/this.cruise);if(a>t){this.travel+=t*this.cruise;break}if(t-=a,this.travel=o,!this.booked){e={at:o,stopped:!1},this.target=1/0;continue}this.start=o,this.phase="braking",this.elapsed=0;continue}const i=this.phase==="dwell"?this.hold:this.ramp,n=Math.min(t,i-this.elapsed);if(this.phase==="dwell"&&(s-=n),this.elapsed+=n,t-=n,this.phase!=="dwell"){const o=this.elapsed/this.ramp,a=this.phase==="braking"?1:-1;this.speed=.5+.5*a*Math.cos(Math.PI*o),this.acceleration=-a*Math.sin(Math.PI*o),this.travel=this.start+this.rampDistance*(o+a*Math.sin(Math.PI*o)/Math.PI)}if(this.elapsed<i-1e-9)break;this.elapsed=this.acceleration=0,this.phase==="braking"?(this.start=this.travel=this.target,this.target=1/0,this.phase="dwell",this.speed=0,e={at:this.travel,stopped:!0}):this.phase==="dwell"?this.phase="departing":(this.speed=1,this.phase="cruising")}return this.runningSeconds+=s,e}}const Mh={local:"绿色电车",express:"高速列车",phantom:"幽灵列车"},Sh={local:1,express:3,phantom:2.5},kh=(r,t)=>r?t<.45?"local":t<.9?"express":"phantom":t<.6?"local":"express";class zh{constructor(t=Math.random){y(this,"kind");y(this,"motion",new zi);y(this,"target");y(this,"head",-1e3);y(this,"port");y(this,"caller");y(this,"elapsed",0);y(this,"fraction");y(this,"requested");y(this,"frequency",1);y(this,"serial",0);this.random=t,this.fraction=t()}get selected(){return this.requested??this.kind}request(t){this.requested=t}clear(){this.port=void 0,this.caller=void 0,this.kind=this.target=this.requested=void 0,this.motion.reset(),this.head=-1e3}get interval(){const t=zs[this.frequency];return t.min+this.fraction*(t.max-t.min)}get proximity(){return this.kind?T(-34,-6,this.head)*(1-T(67,104,this.head)):0}get nearStation(){return this.target&&this.kind!=="phantom"?1-this.motion.speed:0}get ghost(){return this.kind==="phantom"?T(-32,-4,this.head)*(1-T(67,104,this.head)):0}dispatch(t,e,s){this.serial++,this.kind=t,this.elapsed=0,this.fraction=this.random();const i=t==="phantom",n=this.motion=new zi(X*Sh[t],i?3.4:4,i?5:os,!i);this.target=void 0;for(const a of s){const l=e-a.anchor;l<-61||l>29||i!==!a.city||(!this.target||a.anchor>this.target.anchor)&&(this.target=a)}const o=t==="express"?41:34;if(n.travel=-e-o,this.target){const a=-this.target.anchor;n.travel=Math.min(n.travel,a+Rt-n.rampDistance-1),n.book(a,!0)}this.head=n.travel+e}summon(t,e,s){const i=t.due;this.dispatch("phantom",s,[]),this.port=t;const n=i?i.at-e:1/0;if(!i||i.served||n>7.27||n<2)return;const o=this.motion,a=Math.max(o.ramp+.08,n-1.07);o.travel=-i.anchor+Rt-(a-o.ramp/2)*o.cruise,o.book(-i.anchor,!0,Re),this.caller=this.target=i,this.head=s+o.travel}get portFocus(){return this.caller?T(-29,1,this.head)*(1-T(43,77,this.head)):0}advance(t,e,s,i,n,o=0,a=!0){if(this.port!==n&&(this.port=n,this.caller=void 0,n&&this.kind&&this.kind!=="phantom")){const l=this.elapsed,h=this.fraction,c=this.head;this.dispatch("phantom",s,[]),this.head=c,this.motion.travel=c-s,this.elapsed=l,this.fraction=h}if((a||this.kind||n)&&(this.elapsed+=t),this.kind){this.motion.advance(t),this.head=s+this.motion.travel;const l=this.caller;l&&this.motion.phase==="dwell"?(l.served=!0,l.boarding=this.motion.dwell):l?.served&&(l.boarding=Re),this.head>(n?112:151)&&this.motion.phase==="cruising"&&(this.clear(),this.port=n)}if(n){n.account(o);const l=n.misses>=2&&n.due&&n.due.at-o<=5.5;a&&!this.kind&&(l||this.elapsed>=this.interval)&&this.summon(n,o,s),this.requested=void 0;return}a&&(this.requested||!this.kind&&this.elapsed>=this.interval)&&(this.dispatch(this.requested??kh(e,this.random()),s,i),this.requested=void 0)}}class Ah{constructor(t,e){y(this,"traffic",new zh);y(this,"people");y(this,"group",new O);y(this,"electric",{});y(this,"steam");y(this,"smoke");y(this,"current");y(this,"serial",0);y(this,"destination");y(this,"wave");y(this,"consist",new O);this.palette=t,this.people=new ta(t,e.rig),this.smoke=new fh(t.u),this.wave=Ro(t),this.consist.rotation.y=Math.PI,this.consist.add(this.wave),this.group.add(this.consist,this.smoke.mesh)}reset(){this.traffic.clear(),this.people.reset(),this.smoke.reset(),this.consist.visible=!1}update(t,e,s,i,n,o){var m;const a=this.traffic,{kind:l,head:h,motion:c}=a,u=this.palette.u,p=h+(l==="express"?7.48:0);if(u.uTraffic.value.set(h,l?c.speed:0,a.ghost,c.doors),u.uPassing.value.set(p,l?c.speed:0),this.consist.visible=!!l,!l){this.smoke.reset();return}if(this.serial!==a.serial){this.serial=a.serial,this.destination=a.target?.city??i,this.smoke.reset(),this.current&&(this.current.visible=!1);const d=l==="phantom"?this.steam??(this.steam=ch(this.palette)):(m=this.electric)[l]??(m[l]=jo(this.palette,this.destination,l));this.current=d.root,this.current.parent||(this.current.traverse(g=>{g instanceof V&&g.material===this.palette.materials.paint&&g.layers.enable(rs)}),this.consist.add(this.current)),this.current.visible=!0}this.consist.position.set(W,0,h),this.wave.position.set(0,-.146*(1-c.speed),h-p),this.wave.visible=c.speed>.015&&u.uPassage.value.x<.037,this.wave.scale.y=Math.max(.001,c.speed)*(l==="local"?1:1.29);const f=c.travel-s;if(l==="phantom"){this.steam.setDetail(o.detail),this.steam.update(f),this.smoke.update(t,e,h,c.speed,c.cruise,o.particles);for(let d=0;d<4;d++)n.light(W+1.37,h-14-16.8*d,1.47,.74)}else{const d=this.electric[l];d.setDetail(o.detail),d.update(f,this.destination,t,c.speed,c.acceleration,c.doors,c.bridge);for(const g of[-1,1])n.light(W+g*.99,p-.3,1.52)}}get riders(){const{kind:t,motion:e,head:s}=this.traffic,i=t&&t!=="phantom"?this.electric[t]?.shells:void 0;return{people:this.people,shells:i,motion:e,head:s}}dispose(){this.smoke.dispose()}}const Oe=-150,ea=`
${Hi}
uniform float uCascade;
uniform float uSide;
const float bottom = ${Oe.toFixed(1)};
float mouth(float z,float t) {
  float span=riftWidth(z,uSide);
  float a=z-uSectionZ+uSide*103.;
  float fold=.62*sin(a*1.45+t*3.2)+.42*cos(.76*a+t*2.3)+.33*sin(a*2.95-t*5.);
  float ridge=(1.65+fold)*smoothstep(.0,.23,t);
  float lip=1.31*exp(-44.*t);
  float overhang=1.72*t+ridge+1.25*sin(t*2.3)+.24*sin(uCascade*4.-11.*t+2.45*a);
  return gapCenter+uSide*(span+lip-min(span*.22,overhang));
}
`,In=`
${ea}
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
`,Ki=`
${Kt}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
`,_h=`
${Ki}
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
`,Th=`
uniform float uTime,uSectionZ;
varying vec3 vP;
void main(){
  vP=position;
  float z=vP.z-uSectionZ;
  vP.y+=.291*sin(vP.x*.872+z*.26+uTime*1.8)+.217*sin(z*.62-uTime*.88);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,Ph=`
${Ki}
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
  float pier=abs(mod(vP.z-uTravel-${Ht}+${(Lt/2).toFixed(1)},${Lt.toFixed(1)})-${(Lt/2).toFixed(1)});
  float eddy=length(vec2(min(abs(p.x),abs(p.x-returnX)),pier));
  float collar=(1.-smoothstep(.1,.76,abs(eddy-3.14-1.22*rolling)));
  c=mix(c,vec3(.823,1.,1.),sat(surge*(.59+.36*wash+.27*rip)+.62*crest+.55*collar));
  gl_FragColor=vec4(riftLight(c,vP),1.);
}
`,En=`
${ea}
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
`,Ch=`
${Ki}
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
`;function*Ai(r,t,e,s,i,n,o){const a=r+1,l=a*(t+1),h=new Float32Array(l*3),c=new Float32Array(l*2),u=o?new Uint8Array(l*4):void 0,p=o?new Float32Array(l*3):void 0,f=l<=65535?new Uint16Array(6*r*t):new Uint32Array(6*r*t);let m=0;for(let g=0;g<=t;g++){g%16===15&&(yield);const v=g/t,x=(v-.5)*s+n;for(let w=0;w<=r;w++){const b=g*a+w,M=w/r,S=(M-.5)*e;if(h[3*b]=S,h[3*b+1]=i,h[3*b+2]=x,c[2*b]=M,c[2*b+1]=1-v,o&&p&&u){const A=o(S,x),k=(A+5.4)*.31+.058*Math.sin(3.71*x+1.47*S+Math.cos(S));h[3*b+1]=A,p[3*b]=(A-o(S+.42,x))/.42,p[3*b+1]=1,p[3*b+2]=(A-o(S,x+.42))/.42,u[b*4]=121+128*k,u[b*4+1]=179+71*k,u[b*4+2]=149+84*k}g===t||w===r||(f[m++]=b,f[m++]=b+a,f[m++]=b+1,f[m++]=b+a,f[m++]=b+a+1,f[m++]=b+1)}}const d=new Vt;return d.setIndex(new Q(f,1)),d.setAttribute("position",new Q(h,3)),d.setAttribute("uv",new Q(c,2)),p&&u&&(d.setAttribute("normal",new Q(p,3)),d.setAttribute("tint",new Q(u,4,!0))),d.boundingSphere=new cs(new R(0,i,n),Math.hypot(e*.5,s*.5,7)),d}function Rh(r){const t=new st,e=new st,s=new is(.5,.5,1,9).rotateX(Math.PI/2),i=8690859,n=4811136,o=12043980;for(const h of[0,W]){t.rod([h,Oe-4,0],[h,ne+.46,0],2.33,i,12,U.Paint,1.39);for(let c=0;c<10;c++){const u=ne-c*12-6,p=1.53+.09*c;t.rod([h,u-.2,0],[h,u+.2,0],p,n,12),t.rod([h,u+.2,0],[h,u+.33,0],p+.064,o,12),c%2!==0&&(t.rod([h,u-1.09,0],[h,u+.83,0],p+.33,i,12),t.rod([h,u+.83,0],[h,u+1.081,0],p+.48,o,12))}t.rod([h,Oe-3,0],[h,Oe+2.13,0],3.36,n,12,U.Paint,2.67);for(let c=0;c<12;c++){const u=c*1.5+.75;for(const p of[-1,0,1]){const f=p===0?1.116:.453;e.add(s,p===0?14479101:15923967,[h+1.212*p,.017*Math.sin(c*2.63+p),u],[f,.18,1.539])}}}for(let h=0;h<6;h++){const c=ne-24*h;t.box([W*.5,c,0],[W+.3,1.39,1.94],n),t.box([W*.5,c+.767,0],[W+.56,.171,2.04],o);for(const u of[-1,1])t.rod([W*.5+u*3.65,c-4.45,0],[W*.5,c,0],.46,n,7),t.rod([W*.5+u*3.65,c-4.45,0],[W*.5,c-1,0],.334,i,7)}const a=new nt(t.bake(),r.materials.paint,49),l=new nt(e.bake(),r.materials.paint,23);for(const h of[a,l]){for(let c=0;c<h.count;c++)h.setMatrixAt(c,new q().makeTranslation(0,0,(c-(h.count>>1))*Lt));h.instanceMatrix.setUsage(mt)}return a.name="双线高架 · 深海墩柱",l.name="高架 · 轨间积雪",{piers:a,snow:l}}function*Lh(r,t){const e=new O,s=rt(t),i=r.u;e.name="海之裂隙";const n=[],o={value:0},a={value:0};let l=0;const h=s()<.54,c=(M,S,A=0,k=!1)=>{const z=new et({vertexShader:M,fragmentShader:S,uniforms:{...i,uSide:{value:A},uPrism:o,uCascade:a},defines:k?{MIST:1}:{},side:M===In?It:Qt,transparent:!!A,depthWrite:M!==En});return z.forceSinglePass=!0,n.push(z),z},u=yield*Ai(86,248,166,1030,Oe,0),p=new V(u,c(Th,Ph));p.name="下层海洋 · 150 米",yield;const{piers:f,snow:m}=Rh(r);yield,e.add(p,f,m);const d=yield*Ai(576,46,1,1,0,0);yield;const g=[],v=[],x=new ct().add("fish").bake();for(const M of[-1,1]){const S=new V(d,c(In,_h,M));S.name=M<0?"外海水幕":"近海水幕",S.frustumCulled=!1,S.renderOrder=2,e.add(S);const A=new nt(x,r.materials.paint,97),k=new q,z=new R;for(let P=0;P<A.count;P++){const _=Math.floor(P/12)*38-174;k.makeRotationY((P%2?.24:-.24)+Math.floor(P/12)%2*Math.PI),k.scale(z.setScalar(2+s()*3.5)),k.setPosition(M*s()*2,-5-12*Math.sin(_)**2-s()*6,_+s()*21),A.setMatrixAt(P,k)}A.computeBoundingSphere(),A.position.x=3.9+M*62,e.add(A),v.push(A);for(const P of[!1,!0]){const _=P?new Ui(1,1):new Te(1),I=new nt(_,c(En,Ch,M,P),P?173:1142);I.name=P?"瀑脚 · 潮雾":"瀑布 · 水束",I.frustumCulled=!1,I.renderOrder=4;const L=new q;for(let C=0;C<I.count;C++)L.setPosition(C*.61803398875%1,s(),s()),L.elements[15]=s(),I.setMatrixAt(C,L);I.userData.mist=P,g.push(I),e.add(I)}}const w=new Ei,b=new q;return{root:e,update({age:M,amount:S,travel:A,weather:k,quality:z,ocean:P}){const _=i.uPassage.value.w;a.value+=(M-l)*(1-_),l=M;const I=it(A+Ht,Lt);f.position.z=m.position.z=I;const L=P.snowPack*T(0,.055,S);m.visible=L>.005,m.position.y=-.342+.19*L,o.value=Number(k==="clear"&&h);for(const C of g){const F=C.userData.mist?.51+.25*z.particles:.4*z.particles;C.count=Math.floor(C.instanceMatrix.count*Math.min(1,F)),C.visible=C.count>0&&_<.999&&S>(C.userData.mist?.14:.075)}for(let C=0;C<v.length;C++){const F=v[C];F.visible=_<.99&&S>.62,F.position.z=(M-15)*(6.2+1.3*C),F.position.y=-21*(1-T(.62,.95,S))}},setView(M){for(const S of[f,m]){if(!S.visible)continue;const A=S.instanceMatrix.count;S.count=0,S.frustumCulled=!1;for(let k=0;k<A;k++){const z=(k-(A>>1))*Lt;w.min.set(-3.7,S===m?-.55:Oe-5,S.position.z+z-4),w.max.set(W+3.7,S===m?.1:ne+2,S.position.z+z+Lt),M.intersectsBox(w)&&S.setMatrixAt(S.count++,b.makeTranslation(0,0,z))}S.instanceMatrix.needsUpdate=!0}},dispose(){n.forEach(M=>M.dispose())}}}function sa(r,t){return-4.24+.37*Math.cos(r*.57+t*.31)+.42*Math.sin(t*.19-.41*r)+.28*Math.sin(r*.31+.061*t)}function*Ih(r){const t=yield*Ai(87,293,150,584,-4,-151,sa);return r.mesh(t,{name:"白沙 · 潮汐脊",outline:!1,shadow:!1})}function Eh(){const r=new wa(1,1),t=r.getAttribute("position");for(let e=0;e<t.count;e++){const s=t.getX(e),i=t.getY(e),n=t.getZ(e),o=1+.079*Math.cos(4*s+7*i+3*n)+.034*Math.sin(13*s-7*n);t.setXYZ(e,s*o,i>.7?.7+(i-.7)*.36:i,n*o)}return r.computeVertexNormals(),new st().add(r,10860950).bake()}function Nh(r){const t=Y("turtle",r,{outline:!1,shadow:!1}),e=Y("manta",r,{outline:!1,shadow:!1}),s=[t,e].map((i,n)=>{const o=Y(n?"mantaWing":"flipper",r,{outline:!1,shadow:!1}),a=o.clone();return a.scale.x=-1,n||(o.position.set(.368,-.029,-.365),a.position.set(-.368,-.029,-.365)),i.add(o,a),[o,a]});return t.scale.setScalar(1.24),{turtle:t,manta:e,move(i){const n=2.74*i,o=1.93*i;for(const[a,l]of[t,e].entries()){const c=i-(a?19.7:9.6),u=(a?16.8:13.86)+1.34*Math.sin(.78*c),p=(a?-1.32:-.84)+.24*Math.sin(1.86*c);l.visible=Math.abs(c)<6.8,l.position.set(u,p,6.92*c),l.rotation.set(.113*Math.cos(1.86*c),-.286*Math.cos(.78*c),.095*Math.sin(c),"YXZ")}for(let a=0;a<2;a++){const l=a===0?1:-1;s[0][a].rotation.set(.1*Math.sin(n),l*(.293+.39*Math.sin(n)),l*.51*Math.cos(n)),s[1][a].rotation.z=l*(.31*Math.cos(o)+.096*Math.sin(o*2)-.043)}}}}function Dh(r,t){const e=Array.from({length:84},(a,l)=>{const h=l%6;return{species:l%3,x:[4,12.9,18.3,-4.2,14.6,20.8][h]+t()*1.68-1,z:-382+l*6+t()*3.1,phase:G*t(),pace:.43+.34*t(),fish:Array.from({length:45},(c,u)=>{const p=u*2.4;return{x:Math.sin(p)*(.22+t()*.84),y:-.21-t()*.71,z:u*.077+Math.cos(p)*.85,scale:.58+t()*.66,angle:t()-.5}})}}),s=Array.from({length:3},(a,l)=>{const h=new nt(new ct().add("reefFish"+l).bake(),r.materials.paint,405);return h.name=["双带小丑鱼群","蓝吊鱼群","月斑蝶鱼群"][l],h.instanceMatrix.setUsage(mt),h.frustumCulled=!1,h}),i=new q,n=new R,o=new cs;return o.radius=4.91,{group:s,move(a,l,h,c,u){const p=Math.min(45,2*Math.round(9*h));for(const f of s)f.count=0;for(const f of e){const m=f.z+l;if(m<-52||m>73)continue;const d=f.phase+a*f.pace,g=f.x+1.24*Math.sin(d);if(o.center.set(g,c-.6,m+3.15*Math.cos(d)),!u.intersectsSphere(o))continue;const v=Math.atan2(-1.24*Math.cos(d),3.15*Math.sin(d)),x=Math.cos(v),w=Math.sin(v),b=s[f.species];for(let M=0;M<p;M++){const S=f.fish[M],A=.26*Math.sin(d*2.14+M);i.makeRotationY(v+.43*S.angle+A*.38).scale(n.setScalar(S.scale)),i.setPosition(g+x*(S.x+A)+w*S.z,S.y+.071*Math.cos(2.6*a+M*2.3),m+3.15*Math.cos(d)-w*(S.x+A)+x*S.z),b.setMatrixAt(b.count++,i)}}for(const f of s)f.visible=f.count>0,f.visible&&(f.instanceMatrix.clearUpdateRanges(),f.instanceMatrix.addUpdateRange(0,f.count*16),f.instanceMatrix.needsUpdate=!0)}}}function*Fh(r,t){const e=new O;e.name="翡翠珊瑚海";const s=rt(t),i=yield*Ih(r);yield;const n=new O,o=[],a=new Uint16Array(14);for(let v=0;v<a.length;v++){const x=new ct().add("coral"+v).bake();x.computeBoundingBox(),o.push(x),yield}const l=[],h=[-4.21,3.92,11.46,15.84,20.16,-9.34,24.96];for(let v=0;v<113;v++){v%20===0&&(yield);const x=-392+v*4.26+s()*.63;for(let w=0;w<h.length;w++){const b=h[w]+(s()-.5)*(w<2?1.24:3.13),M=x+s()*2.36,S=(v*3+w*5+Math.floor(s()*4))%14,A=sa(b,M),k=.67+.81*s();a[S]++;const z=o[S].boundingBox.max.y,P=S===2||S===3?(s()-.5)*1.56:G*s(),_=s()*1.37-1.11,I=Math.min(-.63,_-z*k),L=(I-A+.91)/1.79,C=new q().makeRotationY(P+.54).scale(new R(1.22*k,L,1.52*k)).setPosition(b,I-L*.78,M),F=new q().makeRotationY(P).scale(new R(k,k,k)).setPosition(b,I-.043,M);l.push({type:S,z:M,rock:C,coral:F,rank:s()*.71+(w>4?.29:0)})}}const c=o.map((v,x)=>{const w=new nt(v,r.materials.paint,a[x]);return w.name="礁坪 · "+(x+1),w}),u=new nt(Eh(),r.materials.paint,l.length);u.name="石灰岩礁";const p=[...c,u];for(const v of p)v.frustumCulled=!1,v.instanceMatrix.setUsage(mt),n.add(v);const f=Dh(r,s),m=Nh(r);e.add(i,n,...f.group,m.turtle,m.manta);const d=new cs;let g;return{root:e,update(v){var S,A;g=v;const{age:x,amount:w,distance:b,quality:M}=g;e.position.y=-7.58*(1-w)-11*(1-T(0,.77,w)),i.position.z=n.position.z=b,m.move(x),(S=m.turtle).visible&&(S.visible=M.flora>0),(A=m.manta).visible&&(A.visible=M.flora>0),n.visible=w>.058},setView(v){const{age:x,amount:w,distance:b,quality:M}=g,S=M.flora;for(const k of p)k.count=0;const A=.238+.294*S;d.radius=3.85;for(const k of l){if(k.rank>A||(d.center.setFromMatrixPosition(k.rock),d.center.y+=e.position.y,d.center.z+=b,!v.intersectsSphere(d)))continue;const z=c[k.type];z.setMatrixAt(z.count++,k.coral),u.setMatrixAt(u.count++,k.rock)}for(const k of p)k.visible=k.count>0,k.visible&&(k.instanceMatrix.clearUpdateRanges(),k.instanceMatrix.addUpdateRange(0,k.count*16),k.instanceMatrix.needsUpdate=!0);f.move(x,b,S,e.position.y,v);for(const k of f.group)k.visible&&(k.visible=w>.2)}}}const Oh=`
${wo}
uniform float uStarTime,uPaintDetail;
uniform vec4 uOil;
uniform vec4 uOrbs[${re.length}];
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
`,Bh=`
#define VAULT_DAB
uniform vec2 uChart;
${yo}
uniform vec4 uOrbs[${re.length}];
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
  for(int i=0;i<${re.length};i++){
    vec4 orb=uOrbs[i];
    vec2 r=(p.xy-orb.xy)*uChart;
    float radius=orb.z*size*grain*(i==0?1.61:2.48);
    if(dot(r,r)<radius*radius)return true;
  }
  return false;
}
${Ws}
`,Uh=[1456503,2637445,3301795,2316689,2451881,2376580,1126001,3697573],ei=[1130113,2843042,5344698,7251399,10209230,13228472,9681615,5675706,2708892,1193075],Nn=[3171217,4489133,9283733,11256721,14730060,15842070,16768582,16773010],Wh=[3565973,5278897,7514035,11652781,14608519,16311665,16772729,16774573],Vh=[2310023,4681369,9019805,12367737,15642188,15835414,16760902,16767858],qh=[15110422,15904267,16762383,16768544,16769099,16774049],jh=[1260649,2116474,3173763,2185859,3372952,5933716],si=[5668525,7844034,10865094,13554325,11190452,7910591,8628930,3375273];function*Hh(r,t){const e=rt(t^125951731),s=[],i=(d,g)=>d+(g-d)*e(),n=d=>d[Math.floor(e()*d.length)];function o(d,g,v,x,w,b,M,S,A){const k=i(.869,1.082)/255;s.push([d,g,v,x,w,b,M,S,(A>>16)*k,(A>>8&255)*k,(A&255)*k,e()])}for(let d=0;d<4930;d++){const g=i(-.253,1.252),v=i(-.136,.558),x=.34*Math.cos(10*g+5*v)+.39*Math.sin(7*v+4*g)+i(-.212,.211),w=i(.006,.0195);o(g,v,w,x*w,i(.00135,.004),i(-9e-4,.0013),.04,0,v>.422&&e()<.43?n(si):n(Uh))}yield;function a(d,g,v,x,w,b=0){const M=new Ue(d.map(([P,_])=>new R(P*1.61,_,0)));M.arcLengthDivisions=320;const S=M.getLength(),A=new R,k=new R,z=new R;for(let P=0;P<v;P++){const _=(P+.5)/v,I=i(-.015,.015);for(let L=e()*.023;L<S;){const C=L/S,F=i(.0097,.035),N=g/v*i(.73,1.67);L+=F*i(1.46,2.56),M.getPointAt(C,A),M.getTangentAt(C,k),M.getTangentAt(Math.min(.999,C+F/S),z);const D=(k.x*z.y-k.y*z.x)*F*.49,E=.16+.84*Math.pow(Math.sin(Math.PI*C),.47),B=((_-.5)*2*g+.002*Math.sin(36*C+P*.4)+I*.14)*E,J=x[Math.min(x.length-1,Math.max(0,Math.floor((_+i(-.085,.085))*x.length)))];o((A.x-k.y*B)/1.61,A.y+k.x*B,k.x*F/1.61,k.y*F,N*(.4+.6*E),D,w+.09*e(),b,J)}}}a([[-.32,.373],[-.021,.331],[.104,.271],[.217,.218],[.325,.116],[.426,.151],[.481,.267],[.515,.308],[.635,.245],[.826,.345],[1.29,.21]],.059,31,ei,.22),a([[-.3,.209],[.01,.204],[.078,.273],[.199,.319],[.293,.292],[.386,.338],[.52,.321],[.58,.22],[.698,.177],[.859,.309],[1.31,.319]],.036,18,ei,.16),a([[-.29,.453],[.148,.437],[.241,.393],[.369,.419],[.485,.401],[.61,.443],[.809,.368],[.94,.41],[1.22,.379]],.045,19,si,.33),a([[-.21,.498],[.129,.481],[.38,.455],[.59,.495],[.75,.446],[.989,.423],[1.19,.47]],.025,14,si,.34),yield;for(const d of[!0,!1]){const g=[];for(let v=0;v<60;v++){const x=v/59,w=(d?3.02:-.33)+(d?1:-1)*x*9.87,b=(d?.182:.136)*Math.pow(1-x,1.23)+.004;g.push([(d?.378:.567)+Math.cos(w)*b/1.61,(d?.243:.277)+Math.sin(w)*b*.83])}a(g,d?.041:.029,d?24:17,ei,.54,d?1:2)}yield,re.forEach((d,g)=>{const v=g===0?17:10,x=g===0?1.916:i(2.5,3.68),w=g===0?Nn:g%4===0||g%4===1?Wh:g%4===2?Vh:Nn;for(let b=0;b<v;b++){const M=b/v,S=x*(1-M)+(g===0?.936:.43)*M,A=w[Math.floor(M*w.length)],k=Math.round((g===0?38:9)*S+3);for(let z=0;z<k;z++){if(e()<.198+.248*(1-M))continue;const P=(z+e()*.56)*G/k;o(d.x,d.y,P,S+i(-.024,.024),i(.34,.84)*(x-.62)/v,i(3.98,8.2)/k,.766+.198*M,g+10,A)}}});for(const d of[!0,!1]){const g=d?jh:qh,v=d?31:30;for(let x=0;x<13;x++){const w=.052+.072*x,b=Math.max(13,Math.round(w*64));for(let M=0;M<b;M++){const S=(M+.61*e())*G/b;if(!d&&w<.294)continue;const A=Math.floor(i(0,.79)*g.length+x*.085);o(0,0,S,w+i(-.023,.023),i(.026,.053),i(3.57,7.4)/b,.951+e()*.07,v,g[A])}}}for(let d=s.length-1;d>0;d--){const g=Math.floor(e()*(d+1)),v=s[d];s[d]=s[g],s[g]=v}const l=Us(5,3),h=[],c=[],u=[];for(const d of s)h.push(d[0],d[1],d[2],d[3]),c.push(d[4],d[5],d[6],d[7]),u.push(d[8],d[9],d[10],d[11]);At(l,"aFoot",h),At(l,"aStroke",c),At(l,"aTint",u);const p=new et({name:"Sea/ImpastoSky",vertexShader:Oh,fragmentShader:Bh,uniforms:r,side:It}),f=new V(l,p);f.frustumCulled=!1,f.renderOrder=-700,f.name="夜空 · 流动的厚涂笔触";const m=s.length;return{sky:f,update(d){l.instanceCount=Math.round(m*[.187,.373,.68,1][d])},dispose(){p.dispose()}}}const Gh=`
${Xi}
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
}`;function $h(r,t){const e=rt(t^75680),s=[],i=[],n=Us(4,3);for(let l=0;l<3460;l++){const h=(e()>.38?1:-1)*(1.982+31*e());s.push(h,137*e(),.281+e()*.96,.029+e()*.144),i.push(e(),.28*(e()-.5),.046+.096*e(),e())}At(n,"aField",s),At(n,"aShape",i);const o=new et({name:"Sea/ThickWater",uniforms:r,vertexShader:Gh,fragmentShader:Ws,side:It}),a=new V(n,o);return a.name="海面 · 蓝金色刀痕",a.frustumCulled=!1,{mesh:a,update(l){a.visible=r.uOil.value.y>.04,n.instanceCount=[396,946,2018,3460][l]},dispose(){o.dispose()}}}const Xh=`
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
}`;function Dn(r,t){const e=new ct().add(t?"cab":"shell").bake(),s=e.getAttribute("position"),i=e.getAttribute("tint"),n=e.index,o=rt(r),a=new R,l=new R,h=new R,c=new R,u=new R,p=new R,f=new R,m=new R,d=new R,g=[],v=[],x=[];for(let b=0;b<n.count;b+=3){const M=n.getX(b),S=Math.round(i.getW(M)*255);if(S!==U.Enamel&&S!==U.Livery&&S!==U.Roof)continue;a.fromBufferAttribute(s,M),l.fromBufferAttribute(s,n.getX(b+1)),h.fromBufferAttribute(s,n.getX(b+2)),u.subVectors(l,a),p.subVectors(h,a),f.crossVectors(u,p);const A=.5*f.length();if(A<.0017||(f.normalize(),f.y<-.47||f.x<-.2))continue;const k=u.lengthSq(),z=p.lengthSq(),P=u.dot(p),_=4*A*A,I=Math.floor(A*48+o());for(let L=0;L<I;L++){let C=function(j){const ut=j.dot(u),gt=j.dot(p),vt=(z*ut-P*gt)/_,dt=(k*gt-P*ut)/_;return .762*Math.min(D/(Math.abs(vt)+1e-7),N/(Math.abs(dt)+1e-7),(1-D-N)/(Math.abs(vt+dt)+1e-7))};const F=Math.sqrt(o()),N=F*o(),D=F-N;if(c.copy(a).addScaledVector(u,D).addScaledVector(p,N),c.y<.791||c.z<-.254||c.y<3.54&&c.x<1.41&&!t)continue;const E=f.y>.64?.34:.087;if(m.set(t?1:0,(o()-.5)*E,t?0:1).projectOnPlane(f),m.lengthSq()<.01)continue;m.normalize(),d.crossVectors(f,m);const B=Math.min(C(m),.084+o()*.236),J=Math.min(C(d),.018+o()*.044);J<.009||B<.034||(g.push(c.x,c.y,c.z,J),v.push(m.x,m.y,m.z,B),x.push(f.x,f.y,f.z,o()))}}e.dispose();const w=Us(4,3);return At(w,"aCenter",g),At(w,"aTangent",v),At(w,"aNormal",x),w.instanceCount=g.length/4,w}function Zh(r,t){const e=new et({name:"Sea/Vermilion",uniforms:r,vertexShader:Xh,fragmentShader:Ws,side:It}),s=new O;s.name="白瓷与朱红 · 车漆肌理";const i=Dn(t,!1),n=Dn(t+1,!0),o=Array.from({length:5},(a,l)=>{const h=new V(l===4?n:i,e);return h.name=l===4?"车头笔迹":"侧壁笔迹",h.frustumCulled=!1,h.matrixAutoUpdate=!1,s.add(h),h});return{group:s,sync(a){if(s.visible=!!a&&r.uOil.value.z>.04,!!a)for(let l=0;l<o.length;l++){const h=o[l],c=a[l===4?0:l];h.visible=l===4||l<=r.uPaintDetail.value,h.matrix.multiplyMatrices(c.parent.matrix,c.matrix),h.matrixWorldNeedsUpdate=!0}},dispose(){e.dispose()}}}const Kh=`
attribute vec4 tint;
varying vec3 vPaint,vPoint,vNormal;
varying float vLight;
void main(){
  vPaint=tint.rgb;
  vLight=step(.1201,tint.a);
  vPoint=position;
  vNormal=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Yh=`
${Kt}
${Fs}
varying vec3 vPaint,vPoint,vNormal;
varying float vLight;
void main(){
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
  float fade=fill*smoothstep(3.3,11.,uStarTime)*(1.-smoothstep(78.,87.,uStarTime));
  float d=noise2(uv*vec2(.096,.411));
  float a=smoothstep(.19*d,.79+.19*d,fade);
  if(a<.002)discard;
  gl_FragColor=vec4(color,a);
}`;function Jh(r,t){const i=[],n=[],o=[],a=[1389665,2513038,1917822,2641295,3437470];for(let c=0;c<=18;c++){const u=c/18;for(let p=0;p<=156;p++){const f=(p/156-.5)*623,m=Math.sin(f*.076+.48*r+u*4.3),g=-3+(16.2+7.84*Math.cos(f*.044-r*2)+6.08*m+2.34*Math.sin(f*.23)+4.2*r)*Math.pow(Math.sin(Math.PI*u),.67);i.push(-118-r*61-92*u+4.28*m,g,f);const v=a[(Math.floor(8.23*u+.81*m)+r+5)%5];n.push(v>>16,v>>8&255,v&255,0);const x=c*157+p;p<156&&c<18&&o.push(x,x+156+1,x+1,x+1,x+156+1,x+156+2)}}const l=new Vt;l.setAttribute("position",new oe(i,3)),l.setAttribute("tint",new eo(n,4,!0)),l.setIndex(o),l.computeVertexNormals();const h=new V(l,t);return h.name="群青远山 "+(r+1),h.renderOrder=-17-r,h}function*Qh(r,t){const e=rt(t^9534094),s=new et({uniforms:r.u,vertexShader:Kh,fragmentShader:Yh,name:"Sea/Provence",transparent:!0,side:It});s.forceSinglePass=!0;const i=new O;i.name="圣雷米 · 入夜";const n=[0,1,2].map(d=>Jh(d,s)),o=new O;o.name="暖窗与钟楼",i.add(o,...n);for(let d=0;d<3;d++){const g=new ct,v=-84-d*10.1;for(let w=-11;w<=12;w++){if(d>=1&&Math.abs(w)<=1)continue;const b=w*8.14+1.74*e(),M=.831+.195*e();g.add("eveningHome"+Math.floor(8*e()),[v+1.4*e(),1.51*d+.47*e(),b],[M,.793+.38*e(),M],Math.PI/2+(e()-.5)*1.38)}const x=new V(g.bake(),s);x.name="暮色石屋 · "+(d+1),x.renderOrder=-9-d,o.add(x),yield}const a=Y("eveningAbbey",r,{outline:!1,shadow:!1});a.material=s,a.position.set(-98,1.6,0),a.rotation.y=1.284,a.renderOrder=-10,o.add(a);const l=new _e(34,4.7,202,7,2,56),h=l.getAttribute("position"),c=[];for(let d=0;d<h.count;d++){const g=h.getX(d),v=h.getY(d),x=h.getZ(d);h.setXYZ(d,g+.814*Math.sin(x*.21),v-.121*g+.281*Math.cos(x*.18),x),c.push(29,58,83,0)}l.setAttribute("tint",new eo(c,4,!0)),l.computeVertexNormals();const u=new V(l,s);u.position.set(-94,-1.85,2),u.renderOrder=-12,o.add(u);const p=new ct;for(let d=0;d<17;d++){const g=.19+e()*.53;p.add("eveningCypress"+d%5,[-79+e()*2,-1,-91+d*11.15+e()*3],[g,g,g],e()*6)}const f=new V(p.bake(),s);f.renderOrder=-8,o.add(f),yield;const m=Array.from({length:5},(d,g)=>{const v=Y("eveningCypress"+g,r,{outline:!1,shadow:!1}),x=[.66,1.26,.87,.47,.86][g];return v.scale.set(x*1.16,x,x),v.rotation.y=e()*6,v.material=s,v.renderOrder=-3,i.add(v),v});return{shore:i,update(d){const g=T(46,61,d);i.visible=d>3&&d<87&&!(d>44&&d<64),o.position.z=(d-21)*3.42-9-g*181,n.forEach((x,w)=>{x.position.z=(d-24)*(.51+.41*(2-w))});const v=(d-17-g*57)*5.39;m.forEach((x,w)=>{x.position.set(-38-w%2*6,-.98,[33,41.5,49.6,-55,-61.8][w]+v),x.rotation.z=.023*Math.sin(.44*d+w)-.047})},dispose(){s.dispose()}}}const tc=`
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
`,ec=`
varying vec3 vColor;
void main(){gl_FragColor=vec4(vColor,1.);}
`;function sc(r,t){const e=rt(t^1066146236),s=new Bi,i=new Te(1);for(const h of["position","normal"])s.setAttribute(h,i.getAttribute(h));const n=[],o=[];for(let h=0;h<664;h++){const c=h%4!==0,u=e()*G,p=.36+.54*e()+.12*Math.sin(7*u),f=(c?11.7:7.92)*p;n.push(Math.cos(u),Math.sin(u),f,(c?3.89:2.7)*(.46+.74*e())),o.push(.26*e()+(c?.19:0)*Math.abs(Math.sin(u)),(.049+.068*e())*(c?1.34:1),e(),+c)}At(s,"aSpray",n),At(s,"aFlow",o);const a=new et({name:"Sea/StarSpray",uniforms:r,vertexShader:tc,fragmentShader:ec}),l=new V(s,a);return l.name="星屑 · 溅起的金色水冠",l.frustumCulled=!1,{mist:l,update(h){const c=r.uBreach.value.z,u=r.uFall.value.z;l.visible=c>=0&&c<2.91||u>=0&&u<1.98,s.instanceCount=[171,272,458,664][h]},dispose(){a.dispose(),i.dispose()}}}const ic=`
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
}`,nc=`
${Kt}
${Fs}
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
}`,oc=`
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
}`,ac=`
varying vec3 vLight;
void main(){gl_FragColor=vec4(vLight,1.);}
`;function rc(r,t){const e=r.u,s=Go(r);s.root.name="星鲸 · 月前一跃";const i=s.root.getObjectByName("蓝鲸 · 体表"),n=s.root.getObjectByName("轮廓");n.visible=!1,i.layers.disable(pe);const o=new et({name:"Sea/Cetus",vertexShader:ic,fragmentShader:nc,uniforms:e});i.material=o;const a=new O;a.name="星鲸与归天的金砂";const l=new Bi,h=new Te(1);for(const z of["position","normal"])l.setAttribute(z,h.getAttribute(z));const c=new et({name:"Sea/WhaleStardust",uniforms:e,vertexShader:oc,fragmentShader:ac}),u=new V(l,c);u.frustumCulled=!1,u.name="星鲸 · 金砂",a.add(s.root,u);const p=rt(t^14600633),f=i.geometry.getAttribute("position"),m=2380,d=Array.from({length:m},()=>Math.floor(p()*f.count)),g=[];for(let z=0;z<m;z++)g.push(18*Math.cos(p()*G),27+32*p(),p(),6.9+5.93*p());At(l,"aDrift",g);const v=new le(new Float32Array(m*4),4);l.setAttribute("aBirth",v);const x=new R,w=new tt,b=new R;let M=4.47;const S=z=>x.z-M*z*(1-.236*Math.tanh(z*.38)),A=z=>{const P=z-52,_=x.x-1.82*Math.sin(P*.36),I=S(P),L=x.y*(1-(P/6.48)**2);s.pose(at(.477+P*.047),_,I,.089),s.root.position.y=L,s.root.updateMatrixWorld(!0)};function k(){w.copy(e.uChart.value);const z=xo(w),P=e.uMoon.value,_=(z.x+35.9)/-P.x;x.copy(z).addScaledVector(P,_);const I=Math.max(.53,w.x)*_/Math.hypot(1,.362*w.y),L=at(I*.0203,1.28,2.31);x.z+=I*.153,x.y-=1.26*L,M=I*.0388,s.root.scale.setScalar(L);const C=Array.from({length:55},()=>[]);d.forEach((F,N)=>{const D=at(Math.round(27+f.getZ(F)*3.09),0,54);C[D].push(N)}),C.forEach((F,N)=>{if(!F.length)return;const D=57.25+(N-27)*.235/3.09;A(D);for(const E of F)i.getVertexPosition(d[E],b).applyMatrix4(i.matrixWorld),v.setXYZW(E,b.x,Math.max(.018,b.y),b.z,D)}),v.needsUpdate=!0}return k(),{group:a,update({age:z,quality:P,ocean:_}){if(a.visible=z>=42.8&&z<72,!a.visible)return;w.equals(e.uChart.value)||k(),s.root.visible=z<=59.91,s.root.visible&&A(z),u.visible=z>=55,l.instanceCount=[413,907,1630,m][P.detail];const I=z>52,L=I?57.81:45.94,C=z-L;if(C>=0&&C<6.3){const F=S(L-52),N=x.x+(I?-1.29:1.29);e.uBreach.value.set(N,F,C,1-T(2,6.3,C)),_.ring(N,F,.92+C*2.2,.79*(1-C/6.3))}},dispose(){s.dispose(),c.dispose(),o.dispose(),h.dispose()}}}function*lc(r,t){const e=new O,s=r.u;e.name="星月夜";const i=yield*Hh(s,t);yield;const n=yield*Qh(r,t);yield;const o=Zh(s,t);yield;const a=$h(s,t),l=rh(s,t);yield;const h=rc(r,t),c=sc(s,t);return e.add(i.sky,n.shore,o.group,a.mesh,l.root,h.group,c.mist),{root:e,update(u){const{age:p,quality:f}=u;i.update(f.detail),n.update(p),a.update(f.detail),l.update(u),h.update(u),c.update(f.detail)},setView(u,p,f){o.sync(f)},dispose(){for(const u of[i,n,o,a,l,h,c])u.dispose()}}}const Je=[1,2,3].map(r=>Mt*r+1.394),_i=6379084,Is=2831680,ms=12292450,hc=.966;function cc(r,t){const e=new st;for(const s of[-3.91,-2.12]){e.box([s,.745,29.2],[.144,.244,46.5],Is);for(let i=0;i<12;i++)e.rod([s,-1.83,7+4*i],[s,.826,7+4*i],.104,_i,7,U.Timber)}for(let s=0;s<114;s++){const i=6.21+s*.405;if(e.box([-2.959,.925,i],[2.12+.13*t(),.082,.393],s%3?_i:7956306,0,K,U.Timber),s%3===0)for(const n of[-2.12,-3.91])e.rod([n,.965,i],[n,.973,i],.022,Is,5)}return e.build(r,{name:"潮汐便道",outline:!1})}function uc(r){const t=new O,e=new st,s=new st,i=new st;for(const a of Je){e.box([-1.528,2.038,a],[.087,2.219,1.304],Is),e.box([-1.58,2.04,a],[.025,2.047,1.09],11961416,0,K,U.Amber),e.box([-1.604,1.248,a],[.027,.438,1.09],9529158);for(const l of[-1,1])e.rod([-1.619,1.186,a+.606*l],[-1.619,2.347,a+.606*l],.021,ms,7,U.Metal);s.box([-1.616,2.048,a],[.049,2.12,1.14],1909551,.016,K,U.BlackIron),s.box([-1.644,2.39,a],[.023,.819,.647],ms),s.box([-1.658,2.39,a],[.014,.749,.591],16768904,0,K,U.Amber),s.box([-1.672,2.39,a],[.014,.76,.044],Is),s.box([-1.666,1.856,a-.397],[.04,.05,.149],ms),i.box([-.281,0,a],[.571,.096,1.17],_i,0,K,U.Timber),i.box([-.529,.051,a],[.059,.014,1.17],ms)}const n=s.build(r,{name:"钟楼号 · 活动门扇",outline:!1}),o=i.build(r,{name:"钟楼号 · 踏板",outline:!1});return o.position.set(-1.467,.934,0),t.add(e.build(r,{name:"钟楼号 · 门框",outline:!1}),n,o),{group:t,panels:n,ramp:o}}function Fn(r,t,e){const s=Zi(r,null,Math.floor(t()*2147483647)).group,i=e?uc(r):void 0;s.add(cc(r,t)),s.name=(e?"对向":"本线")+" · 雾港废站";const n=e?-1:1,o=e?W:0,a=e?Math.PI:0;for(const g of i?[s,i.group]:[s])g.position.x=o,g.rotation.y=a;const l=g=>({style:g,seed:t(),scale:.884+.119*t(),activity:t()<.36?"look":t()<.46?"bow":"wait"}),h=(g,v)=>{const x=[];return()=>{if(!x.length)for(let w=0;w<v;w++)x.push(g+w);return x.splice(Math.floor(t()*x.length),1)[0]}},c=h(12,4),u=h(16,2),p=Je.flatMap((g,v)=>[0,1].map(x=>({guest:l((v+x)%2?u():c()),z:g-Rt,x:-2.72-.78*x,offset:(x?1:-1)*(.39+.23*t()),delay:.79+x*.91+t()*.27}))),f=Array.from({length:9},(g,v)=>({guest:l(v%3===1?u():c()),center:[-3.75,.62,4.4,8.72,19.14,24.2,35.33,40.61,49.92][v],x:-2.48-(v<3?.41:.88)*t(),radius:1.04+t()*.63,speed:.37+.34*t(),phase:G*t()}));let m=0,d=-1;return{station:s,car:i?.group,update(g,v,x,w,b){if(m=g,s.position.z=v,!i)return;d=w,i.group.visible=b&&x>-90&&x<128,i.group.position.z=x;const M=T(.21,.84,w)*(1-T(Re-.94,Re-.28,w));b&&M>0&&r.u.uHarborDoor.value.set(x-Je[0],x-Je[1],x-Je[2],M),i.panels.position.z=1.139*M,i.ramp.scale.x=.004+.996*T(.03,.4,w)*(1-T(Re-.38,Re-.04,w))},visitors(g){const v=s.position.z;function x(w,b,M,S,A,k,z=0){const P=w.style<16?.061+.043*Math.sin(m*1.63+G*w.seed):0,_=.899+(hc-.899)*T(5.79,6.16,M);g.draw(w,o+n*b,_+P+z,v+n*M,S+a,0,w.activity,k,A)}for(const w of f){const b=w.phase+w.speed*m,M=Math.cos(b),S=w.center+w.radius*Math.sin(b),A=Math.PI*(1-T(-.236,.236,M))+.13*Math.sin(b*.73),k=w.radius*(2*Math.floor((b+Math.PI/2)/Math.PI)+1+Math.sin(b)*Math.sign(M));x(w.guest,w.x+.095*Math.sin(b),S,A,T(0,.51,Math.abs(M)),k)}for(const w of p){const b=d-w.delay;if(b>=2.19)continue;const M=T(0,2.19,b),S=-.86-w.x,A=Math.PI/2+Math.atan2(w.offset,S)+.27*Math.sin(m*.86+w.guest.seed*G)*(1-M);x(w.guest,w.x+S*M,w.z+w.offset*(1-M),A,T(0,.31,b)*(1-T(1.9,2.19,b)),M*Math.hypot(S,w.offset),.056*T(.38,.82,M))}}}}const On=[{name:"沉桩渔港",lots:["hut","hut","wharf","hut","wharf","hut"],wall:9733497,roof:4282724},{name:"旧盐街",lots:["house","shop","flat","house","shop","house"],wall:11905433,roof:5392727},{name:"荒潮船坞",lots:["wharf","hut","wharf","shop","wharf","house"],wall:9405828,roof:3560807},{name:"退潮里",lots:["flat","shop","house","house","flat","shop"],wall:10399408,roof:6771034}],dc={house:16,hut:12,shop:8,flat:8,wharf:6};function fc(r){const t=r.getAttribute("tint").array,e=r.getAttribute("position");for(let s=0;s<e.count;s++){const i=s*4,n=t[i+3];if(n===U.Window||n===U.Lamp||n===U.Neon||n===U.Signal){t.set([39,53,65,U.Paint],i);continue}const a=.25*t[i]+.61*t[i+1]+.14*t[i+2],l=.52+.27*Math.min(1,Math.max(0,e.getY(s)*.63));for(let h=0;h<3;h++)t[i+h]=(.54*t[i+h]+.46*a)*l}}function pc(r,t){const e=[...On];return()=>{e.length||e.push(...On);const[s]=e.splice(Math.floor(t()*e.length),1);return mc(r,t,s)}}function*mc(r,t,e){const s=new O;s.name=e.name;const i=[e.wall,e.roof,9136481,7625812,7829122,3230034,5399139],n=new st;for(let o=0;o<e.lots.length;o++){const a=e.lots[o],l=a+Math.floor(t()*dc[a]),h=Bs(l),c=Math.min(8.84,h.width),u=Math.min(7.92,h.depth),p=-.27+o*10.53+t()*.97,f=-18.1-t()*1.86,m=o===2||o===5||t()<.22,d=new ct().add(l,[0,0,0],[c/h.width,.83+t()*.23,u/h.depth],Math.PI/2,i).build(r,{name:e.name+" · "+l,shadow:!1,outline:!1});fc(d.geometry),d.rotation.set((t()-.5)*(m?.65:.106),t()*.217-.11,(m?.48+t()*.4:t()*.156)*(o%2?1:-1)),d.position.set(f,m?-2.24-t()*1.53:.56-t()*.53,p),s.add(d);for(const v of[-1,1])for(const x of[-1,1]){const w=f+v*u*.42,b=p+x*c*.42;n.rod([w,-2.3,b],[w+.12*v,m?.74+t()*1.5:.54,b],.17,5785144,8,U.Timber)}if(m)for(let v=0;v<9;v++)n.box([f+u*.45+t()*2.9,.31+t()*.73,p+(t()-.5)*6],[.144,.167,1.6+t()*3],6967622,0,[t()-.65,t()*2.86,.33],U.Timber);else{n.box([f,.188,p],[u+.47,.41,c+.32],5392196,0,[0,0,0],U.Timber);for(let v=0;v<3;v++){const x=t()*.86-.43;n.box([f+u*.5+.02,1.27+.274*v,p-.34],[.097,.177,2.378],7033158,0,[x,0,0],U.Timber)}}for(let v=0;v<9;v++)t()<.17||n.box([-11.96,.34+t()*.14,p+v*.388],[2.144,.116,.364],7692628,0,[.041,.072,t()*.13],U.Timber);const g=.96+t();n.rod([-10.87,-1.72,p],[-10.71,g,p+.26],.141,5719351,7,U.Timber),o<5&&n.tube([[-10.71,g-.14,p+.26],[-10.9,.21,p+3],[-11.4,-.16,p+6]],.034,5326142,12,5),yield}return s.add(n.build(r,{name:"倾覆桩基和旧系缆",outline:!1,shadow:!1})),s}function gc(r,t){const e=new O;e.name="没水林";const s=Array.from({length:6},(i,n)=>new ct().add("saltTree"+n).bake());for(let i=0;i<49;i++){const n=-121+i*4.96+t()*1.88,o=i%3===1,a=r.mesh(s[i%6],{name:"盐蚀枯木",outline:!1,shadow:!1});a.position.set(o?-28-t()*9:-8.88-t()*1.04,-.12-t()*.44,n),a.userData.mile=n+121,a.rotation.set((t()-.5)*.29,t()*6.28,(t()-.5)*.42);const l=.48+.58*t();a.scale.set(l,l*(.88+.46*t()),l),e.add(a)}return e}const vc=`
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
}`,xc=`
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
}`;function yc(r,t){const e=new O;e.name="引路鬼火";const s=Array.from({length:Math.ceil((qe*X+120)/3.83)},(a,l)=>({z:53-l*3.83+t()*1.49,x:[-4.1,3.9,11.44,14.77,-6.08][Math.floor(t()*5)],phase:G*t(),speed:1.47+1.8*t(),size:.079+.108*t(),lift:.64+1.27*t()})),i=new hs(1,11,9),n=[!1,!0].map(a=>{const l=new et({uniforms:r.u,vertexShader:vc,fragmentShader:xc,defines:a?{HALO:1}:{},transparent:!0,depthWrite:!1,blending:a?je:so}),h=new nt(i,l,s.length);return h.frustumCulled=!1,h.renderOrder=a?8:7,h.instanceMatrix.setUsage(mt),e.add(h),h}),o=new q;return{group:e,update({age:a,distance:l,quality:h}){let c=0;for(const u of s){const p=u.z+l+.46*Math.cos(a+u.phase);if(p<-48)break;if(p>49)continue;const f=u.phase+a*u.speed,m=u.x+.56*Math.sin(.72*a+u.phase),d=.5+.5*Math.cos(f),g=u.lift+.68*d*d+.27*Math.sin(.56*f),v=u.size*(.73+.27*Math.sin(1.73*f))*(.19+.81*T(-.88,.08,Math.sin(f*.41)));o.makeScale(v,v*1.58,v).setPosition(m,g,p);for(const x of n)x.setMatrixAt(c,o);c++}for(const[u,p]of n.entries())p.visible=c>0&&(!u||h.particles>0),p.count=c,p.instanceMatrix.needsUpdate=!0},dispose(){for(const a of n)a.material.dispose()}}}function wc(r,t){const e=Y("corsair",r,{outline:!1,shadow:!1}),s=Y("corsairFlag",r,{outline:!1,shadow:!1});s.position.set(0,15.19,-.216),e.add(s);const i=new st,n=new st;for(const u of[-1,1])i.rod([0,.149,0],[.086*u,.119,0],.031,4207409),i.rod([.104*u,.115,0],[.097*u,-.125,0],.017,4667704);for(const u of[-.145,.147])i.rod([0,u-.022,0],[0,u+.022,0],.172,4273718,8);n.rod([0,-.122,0],[0,.131,0],.131,16700533,9,U.Amber);const o=i.build(r,{outline:!1}),a=n.build(r,{outline:!1}),l=new st().box(K,[.093,.544,.319],16760683,0,K,U.Amber).build(r,{outline:!1}),h=[0,1,2,3,4].map(u=>{const p=u<2,f=(p?a:l).clone();if(p){f.position.set(u?2.37:-2.37,5.213,8.8);const m=o.clone();m.position.copy(f.position),e.add(m)}else f.position.set(2.006,3.531,5.84+1.22*(u-2));return e.add(f),{m:f,phase:t()*G}}),c=1.15*t();return{ship:e,update({age:u,travel:p,port:f,ocean:m}){const d=-2+12.38*Math.sin(u*.169-1.14)+3.92*Math.cos(u*.084);let g=0;for(const w of f.docks){const b=d-(p-w.anchor);g=Math.max(g,T(-45,-17,b)*(1-T(73,102,b)))}const v=.5+.5*Math.cos(u*.271+.34);e.position.set(-13.4-18.9*g-7.45*v,.124*Math.sin(u*1.23),d),e.rotation.set(.018*Math.cos(.81*u),-.22+.046*Math.sin(u*.29),.044*Math.sin(u*1.16),"YXZ");const x=T(.084,.71,Math.sin((u-4.71)*.88+c));for(const{m:w,phase:b}of h){const M=x*(.51+.49*Math.sin((u-21)*1.96+b));w.visible=M>.036,w.scale.setScalar(.17+.83*T(.03,.5,M))}Math.abs(e.position.z)<38&&(m.ring(e.position.x,e.position.z-8.35,1.6,.64),x>.04&&m.light(e.position.x+2.7,e.position.z+7.41,3.71,x))}}}function bc(r,t){const e=Y("greyShark",r,{outline:!1,shadow:!1}),{vertexShader:s,fragmentShader:i}=r.materials.paint,n=new et({uniforms:r.u,vertexShader:s,fragmentShader:i,defines:{PAINT:1,SHARK:1}});n.name="Sea/Mako",e.material=n;const o=new O;o.name="薄雾下的鲭鲨";const a=c=>T(-16,-6,c)*(1-T(62,72,c)),l=(c,u)=>{const p=it(u-Ht+$/2,$)-$/2,f=Math.abs(p-Bt),m=Math.abs(p+$/2-Bt);return c=bt.lerp(c,3.27,1-T(1.28,3.81,Math.abs(p))),c=bt.lerp(c,4.91,1-T(1.51,5.1,f)),bt.lerp(c,2.74,1-T(1.42,5.78,m))},h=Array.from({length:16},(c,u)=>{const p=3.6+5.39*u+t()*2.91,f=e.clone(),m=.87+.33*t(),d=u%2===0?1:-1;f.scale.setScalar(m),o.add(f);const g=1.38+t()*.86,v=p*X,x=u%3!==2;return{m:f,size:m,at:p,sign:d,position:v,cruise:g,phase:G*t(),inside:x,lane:x?3.47+t()*.46:10.22+t()*1.56}});return{group:o,update({age:c,distance:u,travel:p,port:f,ocean:m}){for(const d of h){const g=c-d.at,v=u-d.position-g*d.cruise*d.sign,x=.67*g+d.phase;if(d.m.visible=Math.abs(v)<48&&r.u.uIce.value<.64,!d.m.visible)continue;const w=d.cruise*d.sign;let b,M;if(d.inside){const k=z=>l(d.lane+.397*Math.sin(x+.67*z),v-p-w*z);b=k(0),M=(k(.039)-k(-.039))/.078}else{let k=-1/0;for(const P of f.docks){const _=p-P.anchor-v;if(_>=-16&&_<=72){k=_;break}}const z=16.91-d.lane;b=d.lane+z*a(k)+.72*Math.sin(x),M=.4824*Math.cos(x)+z*(a(k+.05)-a(k-.05))*10*w}d.m.position.set(b,-.688*d.size+.026*Math.sin(g*2.85),v),d.m.rotation.y=Math.atan2(-M,w);const S=Math.sin(d.m.rotation.y),A=Math.cos(d.m.rotation.y);m.ring(b-.21*S,v-.21*A,.184*d.size,.77);for(let k=0;k<3;k++){const z=(c*1.62+k/3)%1;m.ring(b+S*z*1.71,v+A*z*1.71,.156+z*.53,.53*(1-z))}}},dispose(){n.dispose()}}}function*Mc(r,t){const e=new O;e.name="雾隐亡港";const s=rt(t),i=pc(r,s),n=[];for(let c=0;c<2;c++){const u=new O,p=Fn(r,s,!1);yield;const f=Fn(r,s,!0);e.add(p.station,f.station,f.car,u),yield,u.name="潮退旧岸";const m=yield*i(),d=yield*i();d.rotation.y=Math.PI,d.position.x=W+7.7,u.add(m,d),n.push({coast:u,main:p,other:f})}const o=gc(r,s);e.add(o);const a=wc(r,s),l=bc(r,s),h=yc(r,s);return e.add(a.ship,l.group,h.group),{root:e,update(c){const{age:u,travel:p,otherHead:f,port:m,ocean:d,distance:g}=c;if(m){for(const v of n)v.coast.visible=v.main.station.visible=v.other.station.visible=v.other.car.visible=!1;for(const[v,x]of m.docks.entries()){const w=p-x.anchor;if(Math.abs(w)>122)continue;const{coast:b,main:M,other:S}=n[v%2];b.visible=M.station.visible=S.station.visible=!0;const A=v===2||v===3;b.rotation.y=A?Math.PI:0,b.position.set(A?W+7.7:0,0,w);for(const k of b.children)k.scale.z=v===4?-1:1,k.position.z=v===4?k.position.x?-53:53:0;M.update(u,w,0,-1,!1),S.update(u,w,f,x.boarding,c.calling===x);for(const k of[0,W])for(let z=-1;z<=6;z++){const P=w+(k?-1:1)*(5.35+z*8.504);Math.abs(P)<24&&d.ring(k+(k?2.182:-2.182),P,.24,.39)}}for(const v of o.children){const x=(g+v.userData.mile+242)%242-121;v.position.z=x,v.visible=Math.abs(x)<45&&(v.position.x<-23||!m.docks.some(w=>Math.abs(p-w.anchor-x+13)<19))}a.update(c),l.update(c),h.update(c)}},visitors(c){for(const{main:u,other:p}of n)u.station.visible&&(u.visitors(c),p.visitors(c))},dispose(){h.dispose(),l.dispose()}}}const Sc=`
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
`,kc=`
${Kt}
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
`;function zc(r){return new et({uniforms:r,vertexShader:Sc,fragmentShader:kc,name:"冰山 · 融蚀与透光"})}function Ac(r,t){const e=new O;e.name="帝企鹅 · 冰缘群落";const s=[],i=(g,v=!1)=>{const x=new ct().add(g).bake();if(v){x.scale(-1,1,1);const b=x.index.array;for(let M=0;M<b.length;M+=3){const S=b[M];b[M]=b[M+1],b[M+1]=S}}const w=new nt(x,r.materials.paint,g==="penguinFoot"?156:78);return w.frustumCulled=!1,w.instanceMatrix.setUsage(mt),w.name=g,w.layers.enable(pe),s.push(w),e.add(w),w},n=[i("penguin"),i("penguinYoung")],o=[i("penguinHead"),i("penguinHeadYoung")],a=[i("penguinWing",!0),i("penguinWing")],l=i("penguinFoot"),h=new ke,c=new ke,u=new q;function p(g,v,x,w,b,M,S){c.position.set(v,x,w),c.rotation.set(b,M,S,"YXZ"),c.updateMatrix(),g.setMatrixAt(g.count++,u.multiplyMatrices(h.matrix,c.matrix))}const f=8.6+t()*1.26,m=[{at:f,x:-8.7,z:-9.81,splashed:!1},{at:f+9.58,x:16.74,z:-5.57,splashed:!1}],d=Array.from({length:11},(g,v)=>{const x=v===3?m[0]:v===6?m[1]:void 0,w=x?x.z-x.at*X:-6-(f+(v-3)*3.18)*X,b=v%2===0,M=b?13.34+2.1*t():-9.14-4.4*t(),S=6+Math.floor(5*t()),A=b?-.44:1.22;return Array.from({length:S},(k,z)=>{const P=!!x&&z===0,_=!P&&z>1&&t()<.29,I=!x&&!_&&z===1,L=!P&&!I&&(t()<.53||!!x),C=x?b?11.26:-14.6:M;return{child:_,dive:P,water:x,slide:I,walk:L,z:w+(P?3.48:z%4*1.77-3.18+.37*t()),x:P&&x?x.x:C+Math.floor(z/4)*1.16+.31*t(),yaw:P?0:I?.19:A+t()*1.42-.71,phase:G*t(),speed:1.7+t()*.77,scale:(.96+.19*t())*(_?.594:1)}})});return{group:e,update({age:g,amount:v,distance:x,travel:w,quality:b,effects:M,ocean:S}){const A=b.flora;if(e.visible=v>.49&&A>0,!e.visible)return;const k=g<f+5.9?m[0]:m[1],z=k.z+(g-k.at)*X;r.u.uDive.value.set(k.x,z);const P=g-k.at;!k.splashed&&P>=.78&&(b.particles>0&&P<1.61&&M.splash(k.x,z+.36,w,.41,1,-1),k.splashed=!0),Math.abs(z)<31&&S.ring(k.x,z,1.59,.72);for(const _ of s)_.count=0;for(const _ of d){const I=Math.min(_.length,Math.ceil(_.length*(.46+.46*A)));for(let L=0;L<I;L++){const C=_[L],F=C.z+x;if(F<-46||F>68||C.dive&&(C.water!==k||P>1.5))continue;const N=g*C.speed*Math.PI+C.phase,D=Math.sin(N),E=C.walk?1:C.slide?.14:.04,B=Math.max(0,P),J=C.dive?at(B):0,j=C.dive?T(-.26,.06,P):0,ut=C.dive?4.08*B:C.slide?2.71*Math.tanh(F*.095):C.walk?1.24*Math.tanh(F*.057):0,gt=C.dive?3.97*B-4.905*B*B-.13*(j-T(.02,.17,P)):0,vt=C.yaw+.067*D*E,dt=C.slide?-1.41+.035*D:-.064*Math.sin(.49*N)-2.66*T(0,1,J)-.3*j;h.rotation.set(dt,vt,E*.144*D+.033*Math.sin(.42*N),"YXZ"),h.scale.setScalar(C.scale),h.position.set(C.x-Math.sin(vt)*ut,.091+gt+C.scale*(C.slide?.307:.029*Math.abs(D)*E),F-Math.cos(vt)*ut),h.updateMatrix();const St=Number(C.child);n[St].setMatrixAt(n[St].count++,h.matrix);const _t=.73*Math.sin(.272*N)+.26*Math.sin(.85*N),Et=.163*Math.cos(.41*N)+.27*Math.max(0,Math.cos(.72*N))**8;p(o[St],0,.814,-.02,C.slide?1.12:Et,_t*(1-j),-.044*D);for(const Z of[-1,1]){const ft=Z*D*E,Nt=.136+.104*Math.cos(N*.61)+.49*j+.58*Number(C.slide);p(a[Z>0?1:0],Z*(C.child?.196:.161),.708,0,.19*ft,.07*D,Z*Nt),p(l,.084*Z,.081+.083*Math.max(0,ft),-.014-.128*Z*Math.cos(N)*E,.23*ft,-Z*.23,0)}}}for(const _ of s)_.visible=_.count>0,_.visible&&(_.instanceMatrix.clearUpdateRanges(),_.instanceMatrix.addUpdateRange(0,16*_.count),_.instanceMatrix.needsUpdate=!0)}}}const Es=-142,_c=1.82;function Tc(r,t,e,s){const i=new O;i.name="冰架 · 活动断层";const n=s||e()<.46,o=8.6+e()*10.18,a=-35-o*X;i.position.set(Es,0,a);const l=Array.from({length:3},(f,m)=>{const d=new V(new ct().add("serac"+m).bake(),t);return d.name="冰柱 "+(m+1),i.add(d),d}),h=new nt(new ct().add("calf0").bake(),t,54),c=new nt(new ct().add("calf1").bake(),t,136);for(const f of[h,c])f.frustumCulled=!1,f.instanceMatrix.setUsage(mt);i.add(h,c);const u=Array.from({length:h.count+c.count},()=>({x:e(),y:e(),z:e(),dir:e()*G,delay:e()*.63})),p=new ke;return{group:i,origin:a,update(f,m,d){const g=n?f-o:-1,v=g-_c;for(let x=0;x<3;x++){const w=Math.max(0,g-.158*x),b=T(0,.85,w),M=Math.max(0,w-.31),S=l[x];S.visible=w<3.47,S.position.set(9.38+.38*x+1.47*b+3.42*M,9.7-4.905*M*M,(x-1)*(4.038+.68*w)),S.rotation.set((x-1)*.1*w,.062*w,-.089*b-(.35+.069*x)*M*M)}v>=0&&v<5&&r.u.uCalving.value.set(Es+24,a+m,v),h.count=c.count=0,g>0&&g<6.8&&u.forEach((x,w)=>{const b=w>=54,M=(b?v:g)-x.delay;if(M<0||M>4.32||b&&x.y>.49*d)return;const S=b?5.24+13*x.y:4.61*x.y,A=b?0:11.17+x.y*17.41,k=b?5.32:4.98,z=b?24:11,_=(b?.67+x.x*1.51:.63+1.44*x.x)*T(0,.17,M)*(1-T(1.68,3.74,M));if(p.position.set(z+k*M*(1.39+Math.cos(x.dir)),A+S*M-4.905*M*M,(x.z-.5)*15.86+Math.sin(x.dir)*M*7.26),p.position.y<-2.7)return;p.rotation.set(M*(1.94+x.x),x.dir+1.12*M,b?.1:x.z*5.52*M),p.scale.set(_,_*(b?1.82:.93),_),p.updateMatrix();const I=b?c:h;I.setMatrixAt(I.count++,p.matrix)});for(const x of[h,c])x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}}}function*Pc(r,t,e){const s=rt(t),i=new O,n=new O;i.name="镜海冰原",n.name="冰蚀海岸";const o=zc(r.u),a=Tc(r,o,s,e);n.add(a.group),yield;const l=[],h=[];for(let m=0;m<4;m++)l.push(new ct().add("shelf"+m).bake()),yield;for(let m=0;m<12;m++)h.push(new ct().add("berg"+m).bake()),yield;for(let m=-9;m<=10;m++){const d=new V(l[Math.floor(s()*4)],o);if(d.position.set(Es-(m===0?0:7.41*s()),0,a.origin+73*m),d.scale.set(1,m===0?1.13:.59+s()*.71,1.09),n.add(d),m%2===0){const g=new V(l[(m+12)%4],o);g.position.set(Es-77,0,a.origin+79*m+27),g.scale.set(1.68,.94+s()*1.14,2.25),n.add(g)}}const c=Array.from({length:12},(m,d)=>d);for(let m=11;m>0;m--){const d=Math.floor(s()*(m+1));[c[m],c[d]]=[c[d],c[m]]}for(let m=0;m<27;m++){const d=-497+m*24+s()*9.5,g=m%3===1,v=c[m%12],x=new V(h[v],o),w=g?-19-14*s():-49-49*s(),b=g?.27+.45*s():.69+.93*s();x.position.set(w,0,d),x.rotation.y=v===4||v===5?-.44+.44*s():s()*G;const M=Math.abs(d-a.origin)<39;x.scale.set(b,b*(M?.28:.62+.68*s()),b),n.add(x)}const u=new nt(new ct().add("calf1").bake(),o,141),p=new ke;for(let m=0;m<u.count;m++){const d=.24+1.37*s();p.rotation.set(s()*.35,s()*G,s()*.35),p.position.set(-17.8-78*s(),-.156*d,-431+s()*537),p.scale.set(d*1.32,d*.58,d*1.52),p.updateMatrix(),u.setMatrixAt(m,p.matrix)}n.add(u),yield;const f=Ac(r,s);return i.add(n,f.group),se(i),{root:i,update(m){const{distance:d,amount:g,age:v,quality:x}=m;n.position.set(0,-94*(1-T(.058,.949,g)),d),n.visible=g>.058,a.update(v,d,x.particles),f.group.position.y=-1.65*(1-T(.53,.951,g)),f.update(m)},dispose(){o.dispose()}}}const Cc={rift:Lh,reef:Fh,polar:Pc,harbor:Mc,starry:lc};class Rc{constructor(t,e){y(this,"asset");y(this,"assembling");y(this,"frustum",new Ni);y(this,"vp",new q);y(this,"warmup",[]);y(this,"mirrored",!1);y(this,"serial",-1);y(this,"kind");y(this,"detail");this.scene=t,this.palette=e}prepare(t,e="ordinary"){const s=t.predict(e),i=this.palette.u,n=t.amount,o=t.active==="harbor"?t.edge:0;i.uHarbor.value.set(T(0,3.7,o),.28*T(.05,1.58,o)*(1-T(1.58,3.92,o)));const a=t.active==="starry"?t.age:0;if(i.uHarborDoor.value.w=0,i.uStarTime.value=a,i.uFall.value.z=i.uBreach.value.z=-1,i.uOil.value.set(T(0,4.5,a)*(1-T(86,90,a)),T(2.2,7.1,a)*(1-T(83,88,a)),T(5.25,10,a)*(1-T(80,85,a)),T(32,45,a)*(1-T(64,76,a))),i.uPassage.value.set(t.active==="rift"?n:0,t.active==="reef"?n:0,t.active==="polar"?n:0,0),i.uSectionZ.value=t.age*X,i.uCalving.value.z=-1,i.uDive.value.y=900,(this.asset||this.assembling)&&(this.serial!==t.serial||t.remaining>8||s!==this.kind)&&this.dispose(),!this.asset&&t.remaining<=8){this.kind=s,this.assembling??(this.assembling=Cc[s](this.palette,t.seed,t.preview)),this.serial=t.serial;const l=performance.now()+1.35;let h=this.assembling.next();for(;!h.done&&(t.remaining<.25||performance.now()<l);)h=this.assembling.next();if(!h.done)return;if(this.asset=h.value,this.assembling=void 0,this.detail=Wt(this.asset.root),this.asset.root.visible=!1,!t.active){const c=new Set(Object.values(this.palette.materials));this.asset.root.traverse(u=>{!(u instanceof V)||Array.isArray(u.material)||c.has(u.material)||(c.add(u.material),this.warmup.push(u))})}this.scene.add(this.asset.root)}}update(t,e,s,i,n,o,a,l,h){this.asset&&(this.mirrored=t.active==="polar"||t.inPort||t.active==="starry",this.asset.root.visible=t.active==="harbor"?t.inPort:t.amount>0,this.asset.root.visible&&(this.detail?.(i.detail),this.asset.update({age:t.age,amount:t.amount,dt:a,speed:this.palette.u.uSpeed.value,otherHead:this.palette.u.uPassing.value.x,distance:this.palette.u.uSectionZ.value,travel:e,port:l,calling:h,weather:s,quality:i,ocean:n,effects:o})))}nextMaterial(){return this.warmup.shift()}visitors(t){this.asset?.root.visible&&this.asset.visitors?.(t)}setView(t,e){!this.asset?.root.visible||!this.asset.setView||(this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.asset.setView(this.frustum.setFromProjectionMatrix(this.vp),t,e))}reflect(t){if(this.mirrored||!this.asset?.root.visible)return t();const e=this.asset.root;e.visible=!1;try{t()}finally{e.visible=!0}}dispose(){this.warmup.length=0,this.assembling=void 0,this.asset&&(this.asset.dispose?.(),Gt(this.asset.root),this.asset=void 0,this.detail=void 0)}}class Lc{constructor(t){y(this,"air",new tt);y(this,"target",new tt);this.u=t}update(t,e,s){const i=this.u,n=i.uTime.value,o=pi(e,s),a=o.direction*G/360,l=Math.min(22,o.speed);this.target.set(-Math.sin(a)*l,Math.cos(a)*l);const h=1+.119*Math.sin(n*.71)+.061*Math.sin(1.793*n+1.83);this.air.lerp(this.target,t<0?1:1-Math.exp(-1.17*t)),i.uWind.value.copy(this.air).multiplyScalar(h),i.uFlow.value.addScaledVector(i.uWind.value,Math.max(0,t));const c=i.uWet.value;if(e.wet>0){const u=.52+.48*e.wet,p=.39+.61*e.wet;c.x=t<0?u:Ut(c.x,u,.97,t),c.y=t<0?p:Ut(c.y,p,.44,t),i.uDrip.value=t<0?e.wet:Ut(i.uDrip.value,.24+.76*e.wet,1.3,t)}else{const u=i.uDay.value*(1-.79*i.uDeck.value),p=Math.max(0,t)*(.47+.59*u+.038*this.air.length()+1.6*e.snow);c.x=Math.max(0,c.x-p/59),c.y=Math.max(0,c.y-p/103),i.uDrip.value=Math.max(0,i.uDrip.value-p/31)}}}const Ic=`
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
`,Ec=`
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
`;class Bn{constructor(t,e,s){y(this,"mesh");y(this,"matrix",new q);y(this,"tint");y(this,"index",0);this.max=e;const i=s?new Ui(1,0):new Te(1,0);this.tint=new le(new Float32Array(e*4),4),this.tint.setUsage(mt),i.setAttribute("aTint",this.tint);const n=new et({uniforms:{uMirror:t.uMirror,uViewport:t.uViewport},vertexShader:Ic,fragmentShader:Ec,transparent:!0,depthWrite:!1,defines:s?{GLOW:1}:{},blending:s?je:so});this.mesh=new nt(i,n,e),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.renderOrder=s?7:6,this.mesh.count=0}put(t,e,s,i,n,o,a,l,h=0,c=0){this.index>=this.max||l<.004||(this.matrix.set(i,h,0,t,0,n,0,e,0,c,o,s,0,0,0,1),this.mesh.setMatrixAt(this.index,this.matrix),this.tint.setXYZW(this.index,(a>>16)/255,(a>>8&255)/255,(a&255)/255,l),this.index++)}finish(){this.mesh.count=this.index,this.mesh.visible=this.index>0,this.index&&(this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,16*this.index),this.mesh.instanceMatrix.needsUpdate=!0,this.tint.clearUpdateRanges(),this.tint.addUpdateRange(0,4*this.index),this.tint.needsUpdate=!0),this.index=0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Xe=[16735616,16762962,7072767,9018111,16417788,8454081,16749141],Ze=rt(742832),ot=Array.from({length:5120},()=>[Ze(),Ze(),Ze(),Ze(),Ze()]);class Nc{constructor(t,e){y(this,"mesh");y(this,"matrix",new q);y(this,"center",new R);y(this,"anchors",[1.231,4.291,5.817,7.348,10.563,12.091,13.618]);y(this,"fans",[1.323,7.675,11.479,14.613]);y(this,"scale",new R);this.u=e;const s=new Vt,i=[],n=[],o=new Te(1,0),a=o.getAttribute("position"),l=new R;for(const[c,u,p]of[[.104,1.46,.17],[1.675,1.08,.156],[-.64,.475,.123],[.935,.38,.109]])for(let f=0;f<a.count;f++)l.fromBufferAttribute(a,f),n.push(Math.abs(l.z)),l.set(l.x*.17,l.y*p,l.z*u).applyAxisAngle(Dc,c),i.push(l.x,l.y,l.z);o.dispose(),s.setAttribute("position",new oe(i,3)),s.setAttribute("aTip",new oe(n,1));const h=new et({name:"Sea/SunGlints",uniforms:e,depthWrite:!1,transparent:!0,blending:je,vertexShader:`
        ${Xi}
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
        ${Kt}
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
      `});this.mesh=new nt(s,h,48),this.mesh.name="日光星芒",this.mesh.renderOrder=5,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(mt),this.mesh.count=0,t.add(this.mesh)}flash(t,e,s){const i=t*Math.sin(Math.PI*e)**2;i<=.007||(this.matrix.makeRotationX(s+.13*e),this.matrix.scale(this.scale.setScalar(i)),this.matrix.setPosition(this.center),this.mesh.setMatrixAt(this.mesh.count++,this.matrix))}update(t,e){const s=this.u;if(this.mesh.count=0,this.mesh.visible=s.uGlints.value>.5&&s.uSun.value.y>.03&&s.uDeck.value<.85,!!this.mesh.visible){for(let i=0;i<e.length;i++)for(let n=0;n<3;n++){const o=t+3.719*i+1.375*n,a=2.55+.346*i+.71*n,l=Math.floor(o/a),h=(o-l*a)/(.52+n*.163);if(h>=1)continue;const[c,u,p]=ot[(l*73+119*i+59*n)%ot.length];if(n===0){const f=this.anchors[Math.floor(c*this.anchors.length)];this.center.set(u<.43?1.55:1.528,u<.43?2.007:3.084,f+(p-.5)*.793)}else if(n===1)this.center.set(1.534,3.615,.45+15.2*c+h*.41);else{const f=this.fans[Math.floor(c*this.fans.length)];this.center.set(.417+.081*(Math.floor(p*7)-3),4.21,f+(h-.5)*.36)}this.center.applyMatrix4(e[i].matrix).applyMatrix4(e[i].parent.matrix),this.flash((.26+.204*u)*(1-.74*s.uPack.value),h,.41*p-.18)}if(s.uIce.value<.95&&s.uPassage.value.x<.03)for(let i=0;i<29;i++){const[n,o,a]=ot[214+i],l=t+n*4.9,h=2.1+1.51*a,c=Math.floor(l/h),u=l-c*h,p=u/(.54+o*.46);if(p>=1)continue;const[f,m,d]=ot[(c*97+i*29)%ot.length],g=i%3===0?-4.1-33*f:3.43+19*f;this.center.set(g,.056,-19.5+m*44+u*X*s.uSpeed.value),this.flash((.137+d*.285)*(1-s.uIce.value),p,.29*n-.21)}this.mesh.visible=this.mesh.count>0,this.mesh.instanceMatrix.needsUpdate=!0}}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const Dc=new R(1,0,0);class Fc{constructor(t,e,s){y(this,"solids");y(this,"lights");y(this,"glints");y(this,"gutters",[]);y(this,"sprays",[]);y(this,"runoffDrops",[]);y(this,"bursts",[]);y(this,"launchIn",0);y(this,"time",0);y(this,"dropPoint",new R);this.u=e,this.ocean=s,this.solids=new Bn(e,9600,!1),this.lights=new Bn(e,14400,!0),this.glints=new Nc(t,e),t.add(this.solids.mesh,this.lights.mesh)}clearBursts(){this.launchIn=0,this.bursts.length=0,this.clearSplashes(),this.gutters.length=0}clearSplashes(){this.sprays.length=0,this.runoffDrops.length=0}registerEaves(t,e){this.u.uDrip.value>.003&&t.userData.eaves?.length&&e>-56&&e<68&&this.gutters.push({eaves:t.userData.eaves,z:e})}runoff(t,e){const s=this.u.uDrip.value*(1-this.u.uPack.value);if(s*t<.004)return;const i=this.u.uWind.value,n=(l,h,c,u,p,f)=>{const[m,d,g,v]=ot[p%ot.length],x=1.38+.97*d,w=this.time+m*x,b=ot[(p+Math.floor(w/x)*11)%ot.length][1],M=T(b-.16,b+.13,s*(1.36+t*.48));if(M<.015)return;const S=it(w,x),A=Math.sqrt(Math.max(0,h-u)/4.905);if(S>A+.21)return;const k=Math.min(S,A),z=i.x*.055,P=i.y*.055+(f?2.15*this.u.uSpeed.value:0),_=l+z*k*k,I=c+P*k*k,L=.023+.017*g;if(S<A)this.solids.put(_,h-4.905*k*k,I,L,L*(1.4+3.5*k),L,14153727,.83*M,-.009*z,-.009*P);else{const C=S-A;for(const F of[-1,1])this.solids.put(_+F*C*.635,u+.023+C*(1.04-4.91*C),I+C*(v-.5),L*.83,L,L*.86,15399679,M*(1-C/.21))}},o=Math.ceil(t);for(const{eaves:l,z:h}of this.gutters)for(let c=0;c<l.length;c++){const[u,p,f,m]=l[c];for(let d=0;d<o;d++)ot[c*7+d][2]>=t-d||n(u,p,h+f+d*.071,m,c*13+d*97,!1)}const a=this.dropPoint;for(let l=0;l<e.length;l++){const h=Math.round(8*t);for(let c=0;c<h;c++){const u=118+53*l+7*c;a.set(1.536,3.574,.51+ot[u][4]*15.5).applyMatrix4(e[l].matrix).applyMatrix4(e[l].parent.matrix),n(a.x,a.y,a.z,.025,u,!0)}}}splash(t,e,s,i,n=1,o=0,a=0){this.sprays.push({x:t,y:0,z:e,origin:s,drift:n,age:-a,direction:o,color:13040383,seed:Math.floor(Math.random()*550),size:i})}shed(t,e,s,i,n,o){this.runoffDrops.push({x:t,y:e,z:s,travel:i,drift:n,age:0,vy:at(o*.29,-4,4),vx:Math.random()*1.21-.605,vz:Math.random()*1.43-.951,radius:.029+.057*Math.random()})}spray(t,e,s){if(this.runoffDrops.length){let i=0;for(const n of this.runoffDrops){const o=n.age+=t,a=n.y+n.vy*o-4.905*o*o,l=n.x+n.vx*o,h=n.z+o*n.vz+(e-n.travel)*n.drift;if(a<=.012){n.radius>.075&&s>.6&&this.ocean.ring(l,h,.18,.59);continue}if(this.runoffDrops[i++]=n,s<=0)continue;const c=n.radius;this.solids.put(l,a,h,c,c*(1+Math.abs(n.vy-9.81*o)*.29),c,15334655,.84)}this.runoffDrops.length=i}for(const i of this.sprays){i.age+=t;const n=i.age;if(n<0)continue;const o=i.z+(e-i.origin)*i.drift,a=i.direction<0,l=i.direction>0,h=i.size,c=(.45+3.91*n)*h,u=(1-T(.41,2.87,n))*Math.min(1,.41+h);if(this.ocean.ring(i.x,o,c,u),a&&h>.81&&n>.118&&this.ocean.ring(i.x,o,c*.693,u*.69),!s)continue;if(i.direction&&n<.89){const f=Math.ceil(25*Math.min(1.5,s));for(let m=0;m<f;m++){const d=G*m/f,g=Math.cos(d),v=Math.sin(d),x=h*(a?1.95:2.51)*Math.max(0,4.71*n-5.68*n*n)*(.71+.174*Math.sin(5*d+i.seed)+.14*Math.cos(9*d)),w=(.531+(a?3.1:1.3)*n)*h,b=(.165+w*.129)*Math.min(1,h+.236);this.solids.put(i.x+g*w,x*.434,o+v*w,b,x*.72,b,15793151,.923*(1-T(.26,.831,n)),g*w*.361,v*w*.361)}}const p=(i.direction?143:312)*s*Math.min(1.5,h);for(let f=0;f<p;f++){const[m,d,g,v,x]=ot[f+i.seed],w=m*G,b=n-x*(a?.19:.283);if(b<0)continue;const M=.203+b*(.471+d*(a?5.341:l?3.315:4.369))*h,S=(2.741+g*8.62)*h,A=S*b-4.905*b*b;if(A<0)continue;const k=(.035+v*.124)*Math.min(1,h+.264),z=Math.cos(w),P=Math.sin(w),_=(S-9.81*b)*.051;this.solids.put(i.x+z*M,A,o+P*M,k,k*(1.101+Math.abs(S-9.81*b)*.241),k,v>.58?16055807:i.color,.93-b*.263,z*k*_,P*k*_)}}this.sprays=this.sprays.filter(i=>i.age<3.12)}wheelWake(t){const e=this.u.uIce.value,s=this.u.uDay.value;for(let i=0;i<492*t;i++){const[n,o,a,l,h]=ot[i+621],c=i%2?1:-1,u=i%6<2,p=Math.floor(i/6)%16,m=Math.floor(p/4)*Mt+(p%4<2?1.869:12.644)+1.9*(p%2),d=(u?.48+.35*e:.33)+h*.21,g=it(this.time/d+n,1),v=g*d,x=u?-.42+v*(3.29+o*3.17)-e*(1.3+o)*Math.sin(Math.PI*g):m+v*(4.68+o*4.2),w=c*((u?1.14:.848)+.236*a+v*(1.15+1.74*h)),b=.028+4.94*this.u.uSpeed.value*v*(d-v)*(.51+.73*l),M=u?e*(.46+.54*this.u.uPack.value):0,S=(.015+.047*a)*(u?1.23:1)*(1-.46*M),A=(1-T(.33,1,g))*(.51+.42*s),k=n<this.u.uOil.value.y,z=k?l<.49?16766284:9362175:l<M?16580095:l>.38?15138047:9234687;if(k&&g>.65&&i%3===0){const P=Math.sin(Math.PI*(g-.65)/.35);this.lights.put(w,b+.009,x,S*2.6,S*2.6,S*2.6,z,.64*P)}this.solids.put(w+c*M*v*.48,b+M*.12,x,S,S*(1.21+l-.62*M),S*1.51,z,A,c*S*.76,S*(1-2*g))}}passingSpray(t){const{x:e,y:s}=this.u.uPassing.value;if(s<=.012||t<=0)return;const i=this.u.uTraffic.value.x,n=this.u.uIce.value,o=e-i>3;for(let a=0;a<t*s*304;a++){const[l,h,c,u,p]=ot[1281+a],f=a%5<2,m=a%2?1:-1,d=Math.floor(a/5)%8,g=f?e:i-Math.floor(d/2)*Mt-(d%2?12.64:1.87);if(g<-44||g>68)continue;const v=(f?.51+n*.21:.29)+.18*h,x=it(this.time/v+l,1),w=x*v,b=W+m*((f?1.24:.86)+w*(1.35+1.66*u)+.16*h),M=g-w*(4.41+3.16*p)+(f?1.76*n*Math.sin(Math.PI*x):0),S=.031+s*(4.51+1.97*c)*(o?1.38:1)*w*(v-w),A=.018+.039*u;this.solids.put(b,S,M,A,A*(1.11+c),A*1.38,c>.35?16121855:9758975,(.57+.36*this.u.uDay.value)*(1-T(.27,1,x)),m*A*.67,A*(2*x-1))}}surfaceSpray(t){const e=this.u.uIce.value;if(t<=0||e>.997)return;const s=.348,i=Math.floor(this.time/s),n=this.u.uRain.value;for(let o=0;o<5;o++){const a=i-o;if(a<0)break;const l=this.time-a*s,[h,c,u,p]=ot[a*239%ot.length],f=3.25+h*17.16,m=-10.15+20.19*c+l*X*this.u.uSpeed.value,d=.62+u*.66,g=(1-e)*(.67+.22*n)*Math.min(1,t),v=(.12+l*1.41)*d;if(this.ocean.ring(f,m,v,g*(1-T(.19,1.69,l))),l>.29&&this.ocean.ring(f,m,v-.36*d,.44*g*(1-T(.27,1.37,l))),!(l>.58))for(let x=0;x<16*t;x++){const[w,b,M,S,A]=ot[(a*61+x)%ot.length],k=l-S*.104,z=k*((1.15+1.44*b)*d-5.09*k);if(k<0||z<0)continue;const P=(.06+k*(1.1+A*.61))*d,_=.016+.038*M;this.solids.put(f+Math.cos(w*G)*P,z+.034,m+Math.sin(w*G)*P,_,_*(1.6+p),_,14023167,g*.97)}}}precipitation(t,e,s){const i=this.u.uSnow.value,n=this.u.uRain.value,o=Math.min(ot.length,Math.round((n*1944+i*968)*e)),a=this.time,l=this.u.uWind.value,h=this.u.uFlow.value,c=this.u.uPassage.value.x,u=s?133:52,p=s?207:53,f=s?111:15;for(let m=0;m<o;m++){const d=c>0&&c<1?T(0,.12,c-.88*ot[(m+241)%ot.length][0]):c,g=s?d:1-d;if(g<=0)continue;const[v,x,w,b,M]=ot[m],S=x*i>n*(1-x),A=S?.37:.73,k=it(v*u+h.x*A,u)-(s?57:17),z=it(w*p+t+h.y*A,p)-(s?87:15),P=it(M*f-a*(S?1.01+b:12.915+b*5.731),f)-(s?49:0);if(S){const _=(.019+.034*b)*(s?2.64:1);this.solids.put(k+.427*Math.sin(a*1.486+x*78),P,z,_,_*.864,_,15792639,.941*g)}else{const _=T(4,25,k)*T(.819,.949,x),I=(.112+.158*b)*(1+1.28*_)*(s?2.26:1),L=(.009+.009*_)*(s?2.13:1),C=12.915+b*5.731;this.solids.put(k,P,z,L,I,L,_>.38?15990015:12051711,(.257+.274*x+.32*_)*g,-l.x*A*I/C,-(X*this.u.uSpeed.value+l.y*A)*I/C)}}}fireflies(t,e,s){const i=(1-this.u.uDay.value)*(1-Math.max(this.u.uRain.value,this.u.uSnow.value));if(!(i<.022))for(const[n,o,a]of t){if(a<-25||a>56)continue;const l=it(Math.round((a-s)*23)+Math.round(n*163),ot.length),h=T(-25,-13,a)*(1-T(44,56,a));for(let c=0;c<24*e;c++){const u=l+c*53,p=ot[u%ot.length],f=this.time/(1.46+p[2]*1.48)+p[0],m=f-Math.floor(f),[d,g,v,x,w]=ot[(u+193*Math.floor(f))%ot.length],b=this.time*(.87+w*.88)+24.417*v,M=.68+.32*Math.cos(4.21*b+w),S=i*h*M*T(0,.16,m)*(1-T(.79,1,m)),A=n+(d-.5)*2.68+Math.sin(b)*.594,k=o+g*1.19+.247*Math.cos(b*1.417)+.26*m,z=a+(x-.5)*2.63+.516*Math.sin(b*1.343),P=.023+.018*w,_=3.94*P;this.lights.put(A,k,z,P,P,P,w>.33?16776852:13369225,S),this.lights.put(A,k,z,_,_,_,13172578,.24*S)}}}fireworks(t,e,s){if(!e){this.launchIn=0,this.bursts.length=0;return}if(this.launchIn-=t,this.launchIn<=0){const i=1.035+Math.random()*.828,n=110+Math.random()*51;this.bursts.push({x:-Math.sin(i)*n,y:16.067+Math.random()*16.13,z:Math.cos(i)*n,age:-1.093,color:Xe[Math.floor(Math.random()*Xe.length)],seed:Math.floor(Math.random()*1100),size:6.83+Math.random()*6.616}),this.launchIn=.664+Math.random()*.942}for(const i of this.bursts){if(i.age+=t,i.age<0){const o=i.y*(1-i.age*i.age/1.2);for(let a=0;a<21;a++){const l=o-a*.276;l>0&&this.lights.put(i.x,l,i.z,.09,.17,.09,16761958,1-a/21)}continue}const n=Xe[(Xe.indexOf(i.color)+3)%Xe.length];for(let o=0;o<169*s;o++){const[a,l,h,c,u]=ot[i.seed+o],p=2*l-1,f=Math.sqrt(1-p*p),m=Math.cos(a*G)*f,d=Math.sin(a*G)*f,g=c<.237;for(let v=0;v<5;v++){const x=i.age-.055*v;if(x<0)continue;const w=i.size*(1-Math.exp(-2.14*x))*(.847+.317*h)*(g?.501:1),b=(1-T(1.023,2.041+u*.84,x))*(1-v*.191),M=(.132+.12*h)*(1.147-.105*v),S=i.x+m*w,A=i.y+p*w-1.777*x*x,k=i.z+d*w,z=g?n:i.color;this.lights.put(S,A,k,M,M,M,v===0&&u>.793?16773825:z,b),v===0&&this.lights.put(S,A,k,M*2.83,M*2.83,M*2.83,z,.396*b)}}}this.bursts=this.bursts.filter(i=>i.age<3.15)}update(t,e,s,i,n,o=[]){this.time+=t,this.glints.update(this.time,o),this.runoff(s,o),this.gutters.length=0,this.u.uPassage.value.x<1&&this.precipitation(e,s,!1),this.u.uPassage.value.x>0&&this.precipitation(e,s,!0);const a=s*(1-T(0,.04,this.u.uPassage.value.x));this.wheelWake(a*this.u.uSpeed.value),this.passingSpray(a),this.spray(t,e,s),this.surfaceSpray(a),this.u.uHarbor.value.x<.01&&this.u.uOil.value.x<.02&&this.fireflies(i,s,e),this.fireworks(t,n&&s>0,s);const l=this.u.uLit.value;if(o.length)for(const c of[-1,1])for(let u=1;u<=4;u++){const p=.084+u*.093;this.lights.put(c*1.026,1.395,-.321,p,p,p,16759892,l*.273/u)}const h=this.u.uTraffic.value;if(h.z>0)for(const c of[-1,1])for(let u=0;u<4;u++){const p=u===0?3:11;for(let f=0;f<p;f++){const m=h.x-(u===0?[12.126,13.328,14.905][f]:Mt*u+1.394+f*1.363);this.lights.put(W+c*(u===0?1.5:1.582),u===0?2.836:2.61,m,.3,.81,.644,16758068,.128*h.z)}}this.solids.finish(),this.lights.finish()}dispose(){this.glints.dispose(),this.solids.dispose(),this.lights.dispose()}}const Oc=`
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
`;class Bc{constructor(t){y(this,"weather");y(this,"nextGlow",0);y(this,"glowAge",1/0);y(this,"strikeClock",0);y(this,"strikeAge",1/0);y(this,"forced",!1);y(this,"anchor",0);y(this,"point",new R);y(this,"screen",new R);y(this,"material",new et({transparent:!0,blending:je,depthTest:!1,depthWrite:!1,uniforms:{uHit:{value:new tt},uAge:{value:0},uAspect:{value:1},uSeed:{value:0}},vertexShader:"varying vec2 vScreen; void main(){vScreen=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Oc}));y(this,"pass",new Cs(this.material));this.u=t}get white(){return 1-T(.05,.158,this.strikeAge)}requestStrike(){this.forced=!0}reset(){this.forced=!1,this.weather=void 0,this.strikeClock=0,this.glowAge=this.strikeAge=1/0,this.u.uCloudFlash.value.w=0,this.u.uStrike.value.z=10}update(t,e,s,i){const n=e==="heavyRain",o=()=>n?2.2+Math.random()*4.2:8+Math.random()*13;e!==this.weather&&(this.weather=e,this.strikeClock=0,this.nextGlow=o(),this.glowAge=1/0),this.strikeAge+=t,this.glowAge+=t;const a=this.u.uCloudFlash.value;if((n||e==="moderateRain")&&(this.nextGlow-=t,this.nextGlow<=0)){this.nextGlow=o();const h=1.02+Math.random()*.73;a.set(-Math.sin(h),.13+Math.random()*.175,Math.cos(h),0),this.glowAge=0}n&&(this.strikeClock+=t,this.strikeClock>=10&&(this.strikeClock%=10,Math.random()<.2&&(this.forced=!0))),this.forced&&n&&(this.forced=!1,this.strikeAge=this.glowAge=0,this.anchor=s,this.point.set(6.5+Math.random()*5,.04,-10.5+Math.random()*6),this.material.uniforms.uSeed.value=Math.random()*533,a.set(-.98,.23,-.14,1),i.splash(this.point.x,this.point.z,s,.86)),a.w=(n?1:.7)*(1-T(.024,.31,this.glowAge)),this.u.uStrike.value.set(this.point.x,this.point.z+s-this.anchor,Math.min(this.strikeAge,10))}shake(t){const e=this.strikeAge;if(e>=.51)return;const s=(1-e/.51)**2;t.rotateX(.049*s*Math.cos(e*133)),t.rotateY(.034*s*Math.sin(e*179)),t.rotateZ(.054*s*Math.sin(e*103+.62)),t.updateMatrixWorld()}draw(t,e){if(this.strikeAge>=.45)return;const s=this.u.uStrike.value,i=this.screen.set(s.x,.04,s.y).project(e),n=this.material.uniforms;n.uHit.value.set(i.x*.5+.5,i.y*.5+.5),n.uAspect.value=e.aspect,n.uAge.value=this.strikeAge;const o=t.autoClear;t.autoClear=!1,this.pass.render(t),t.autoClear=o}dispose(){this.pass.dispose(),this.material.dispose()}}const Un=96,Wn=110,Vn=8,Vs=Ae.whale.seconds,Ti=-28,ia=-17,na=3.7,Ms=1.14,ii=29,gs=r=>r.kind==="station"?Math.ceil(ws(r.city).end):Xo[r.kind];class Uc{constructor(t=Math.random){y(this,"motion",new zi);y(this,"passage");y(this,"harbor");y(this,"lastStationAt",0);y(this,"lastPass",-1/0);y(this,"closeView",!1);y(this,"previousStop",!1);y(this,"destination");y(this,"scheduled");y(this,"stop",!0);y(this,"frequency",1);y(this,"fraction");y(this,"normal");y(this,"opening");y(this,"last");y(this,"nextWonder");y(this,"remaining",[]);y(this,"previousWonder","gate");y(this,"arrival");y(this,"stopping");this.random=t,this.passage=new Yr(rt(Math.floor(this.random()*2147483647))),this.destination=yi(this.random),this.fraction=t(),this.normal=t()>=.5,this.opening=this.reserve({kind:"gate"},13.25),this.last=this.opening,this.nextWonder=this.last.anchor+119}get travel(){return this.motion.travel}get nextCity(){return this.destination}configure(t){this.closeView=t.closeView,this.frequency=t.stationFrequency,this.stop=t.stopAtStations,this.scheduled?.kind==="station"&&this.scheduled.city&&(this.motion.revise(this.scheduled.anchor,this.stop),this.stopping=this.motion.stopping?this.scheduled:void 0)}get platformOrbit(){const{phase:t,phaseSeconds:e}=this.motion,s=this.travel-this.lastPass,i=T(-ii,2.8,s)*(1-T(9.2,39,s));if(t==="braking")return Math.max(i,T(.88,Ee-.62,e));if(t==="dwell")return 1;if(t==="departing")return 1-T(.53,Ee-.87,e);const n=this.scheduled&&!this.stopping?T(-ii,2.8,this.travel-this.scheduled.anchor):0;return Math.max(n,i)}reserve(t,e){return{...t,anchor:e,radius:gs(t),seed:Math.floor(this.random()*2147483647)}}book(t){this.scheduled=t;const e=this.stop&&t.kind==="station"&&!!t.city;this.motion.book(t.anchor,e),this.stopping=e?t:void 0}clearForWhale(){return this.passage.remaining>Vs+2&&this.motion.phase==="cruising"&&!this.scheduled&&this.nextAnchor()-this.travel>Wn+X*(na+.2)}nextAnchor(){const{min:t,max:e}=As[this.frequency],s=t+(e-t)*this.fraction,i=this.previousStop?os+Ee/2:0,n=this.stop&&this.normal?Ln+Rt:0;return this.lastStationAt+(s-i)*X-n}refresh(t){if(this.passage.restart(),this.harbor=void 0,this.motion.reset(),this.lastPass=-1/0,this.stopping=this.scheduled=this.last=void 0,this.arrival=void 0,this.lastStationAt=this.travel,this.previousStop=!1,this.fraction=this.random(),this.normal=this.random()>=.5,this.nextWonder=this.travel+Un+76,!t)return;const e=this.closeView?ii+2:.9*X,s=t.kind!=="station"?t.kind==="cruise"?30:13.25:t.city&&this.stop?Ln-Rt+3:e;return this.last=this.reserve(t,this.travel+s),t.kind==="station"?(t.city&&(this.destination=t.city),this.book(this.last)):(this.previousWonder=t.kind,this.remaining=this.remaining.filter(i=>i!==t.kind)),this.last}advance(t,e,s="ordinary"){const i=this.motion.advance(t),n=this.passage.active;if(this.passage.update(this.motion.runningSeconds,s),this.arrival=void 0,this.passage.inPort&&!this.harbor&&(this.harbor=new Kr(this.travel-this.passage.age*X,this.passage.seed)),this.passage.active)return;if(n){const g=vi(n)*X;this.lastStationAt+=g,this.nextWonder+=g,this.harbor=void 0}if(i&&this.scheduled&&(this.arrival={slot:this.scheduled,stopped:i.stopped},this.scheduled.kind==="station"&&this.scheduled.city&&(this.destination=yi(this.random,this.destination)),this.scheduled=void 0,this.lastStationAt=i.at,this.lastPass=i.stopped?-1/0:i.at,this.previousStop=i.stopped,this.fraction=this.random(),this.normal=this.random()>=.5),(this.motion.phase==="departing"||this.motion.phase==="cruising"&&!this.scheduled)&&(this.stopping=void 0),this.scheduled||e||this.motion.phase!=="cruising")return;const o=this.travel+Un,a=this.last?this.last.anchor+this.last.radius+Vn:-1/0,l=this.nextAnchor(),h={kind:"station",city:this.normal?this.destination:null},c=this.travel+this.passage.remaining*X,u=c-gs(h)-82-Rt-Ee*X,p=this.travel+Wn;if(l<=p&&p<=u){const g=Math.max(l,a+gs(h),p-t*X);return g>p?void 0:(this.last=this.reserve(h,g),this.book(this.last),this.nextWonder=g+72+this.random()*34,this.last)}if(o<this.nextWonder)return;this.remaining.length||(this.remaining=Object.keys($o));const f=l<=u?l-Vn-gs(h):1/0,m=Math.min(o-a,Math.min(c-85,f)-o),d=this.remaining.filter(g=>g!==this.previousWonder&&Xo[g]<=m);if(d.length)return this.previousWonder=d[Math.floor(this.random()*d.length)],this.remaining.splice(this.remaining.indexOf(this.previousWonder),1),this.last=this.reserve({kind:this.previousWonder},o),this.nextWonder=o+117+this.random()*34,this.last}}function Wc(r,t){return!t.some(e=>{if(e.kind==="station"&&!e.city)return!1;const s=r-e.anchor,i=Ti-8,n=ia+(Ms-1)*X*Vs+8;return s>i-e.radius&&s<n+e.radius})}class Vc{constructor(t=Math.random){y(this,"demo");y(this,"previous");y(this,"whaleIn");y(this,"fireworkIn",90);y(this,"fireworkLeft",0);y(this,"rainbowLeft",0);y(this,"decisions",new Map);y(this,"ember",!1);y(this,"bow",0);y(this,"whaleAge",-1);this.random=t,this.whaleIn=30+t()*60}get preview(){return this.demo}get fireworks(){return this.fireworkLeft>0}force(t){if(this.fireworks&&(this.fireworkIn=90),this.whaleAge=-1,this.previous=void 0,this.fireworkLeft=this.rainbowLeft=this.bow=0,this.ember=!1,this.demo=void 0,!t)return;const e=Ae[t],s=ji(Date.UTC(2025,2,20,e.hour,7),0,0);this.demo={name:t,age:0,sun:s},t==="whale"&&(this.whaleIn=30+this.random()*60),t==="fireworks"&&(this.fireworkIn=90),this.stepDemo(0)}stepDemo(t){const e=this.demo;e.age+=t;const{name:s,age:i}=e,n=Ae[s].seconds-i;if(n<=0){this.force();return}s==="whale"&&(this.whaleAge=i),s==="fireworks"&&(this.fireworkLeft=n),s==="rainbow"&&(this.bow=T(0,36,n)*T(0,1.25,i)),this.ember=s==="sunrise"||s==="sunset"}tick(t,e,s,i,n){if(this.demo){this.stepDemo(t);return}const o=s==="clear",a=e.phase==="night";if(this.whaleAge>=0&&(this.whaleAge+=t,this.whaleAge>Vs&&(this.whaleAge=-1)),this.whaleIn-=t,this.whaleIn<=0&&(this.whaleIn=30+this.random()*60,o&&n&&this.whaleAge<0&&(this.whaleAge=0)),this.fireworks?(this.fireworkLeft=o&&a?Math.max(0,this.fireworkLeft-t):0,this.fireworks||(this.fireworkIn=90)):o&&a&&(this.fireworkIn-=t,this.fireworkIn<=0&&(this.random()<.5&&(this.fireworkLeft=20),this.fireworkIn=90)),o&&e.phase==="day"&&(this.previous==="cloudy"||this.previous==="overcast"||this.previous?.endsWith("Rain"))&&(this.rainbowLeft=42),(!o||e.phase!=="day")&&(this.rainbowLeft=0),this.rainbowLeft=Math.max(0,this.rainbowLeft-t),this.bow=T(0,36,this.rainbowLeft)*T(0,2.4,42-this.rainbowLeft),this.previous=s,this.ember=!1,(e.phase==="sunset"||e.phase==="sunrise")&&s==="cloudy"){const l=i+"-"+e.phase;this.decisions.has(l)||this.decisions.set(l,this.random()<.5),this.decisions.size>16&&this.decisions.delete(this.decisions.keys().next().value),this.ember=this.decisions.get(l)}}}if(typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const r=Er(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const a of e.models)Po(a);return}const{id:s,slot:i}=e,n=[];let o;if(i.kind==="station"){const a=Zi(r,i.city,i.seed,!1),l=i.city?xs(Ho(r,i.city),n):void 0;o={id:s,model:xs(a.group,n),shore:l,contacts:a.supports}}else{const a=Ko(r,i.kind,i.seed);o={id:s,model:xs(a.group,n),contacts:a.contacts}}t.postMessage(o,n)}}class qc{constructor(t,e,s){y(this,"scene",new ba);y(this,"palette",new Nr);y(this,"route",new Uc(rt(Math.floor(Math.random()*2147483647))));y(this,"weatherKind","cloudy");y(this,"events",new Vc);y(this,"terrain",new Rc(this.scene,this.palette));y(this,"bed",ll(this.palette));y(this,"sky",Sl(this.palette.u));y(this,"shadow",new qr(this.palette.u));y(this,"windows",new Vr(this.palette.u));y(this,"field",new Lc(this.palette.u));y(this,"ink",new Wr(this.palette.u));y(this,"ocean",new wl(this.palette.u,this.scene));y(this,"train",jo(this.palette,this.route.nextCity));y(this,"passengers",new ta(this.palette));y(this,"crossing",new Ah(this.palette,this.passengers));y(this,"traffic",this.crossing.traffic);y(this,"ghostPass",new ih(this.palette.u));y(this,"halts",[]);y(this,"platformProximity",0);y(this,"crowd",1);y(this,"wake",Ro(this.palette));y(this,"encounters",new Yl(this.palette));y(this,"whale",Go(this.palette));y(this,"effects",new Fc(this.scene,this.palette.u,this.ocean));y(this,"clouds");y(this,"far",al(this.palette));y(this,"companion",new hh(this.scene));y(this,"branch",new cl(this.scene,this.palette));y(this,"track",Lo(this.palette));y(this,"lamp",Io(this.palette));y(this,"trackDetail",Wt(this.track));y(this,"lampDetail",Wt(this.lamp));y(this,"chunks",new Map);y(this,"sites",[]);y(this,"paintedNight",ji(Date.UTC(2026,2,20,0,23),0,0));y(this,"density",-1);y(this,"detail",1);y(this,"seconds",0);y(this,"firstFrame",!0);y(this,"breach");y(this,"storm",new Bc(this.palette.u));y(this,"lastReflect",-1);y(this,"lastAspect",0);y(this,"worker");if(this.onPass=t,this.clouds=new Hl(this.palette,e),s&&typeof Worker<"u")try{this.worker=s(),this.worker.postMessage({models:Jr()}),this.worker.onmessage=i=>this.receive(i.data),this.worker.onerror=i=>{i.preventDefault(),this.stopWorker()},this.worker.onmessageerror=()=>this.stopWorker()}catch{this.stopWorker()}this.scene.add(this.sky,this.clouds.group,this.far.group,this.train.root,this.whale.root,this.encounters.root,this.bed,this.wake,this.passengers.rig.group,this.crossing.group),se(this.sky),se(this.far.group),se(this.lamp),this.addSite(this.route.opening)}get doubleStop(){return this.route.passage.inPort?this.traffic.portFocus:this.traffic.target!==this.route.stopping&&this.route.motion.phase!=="departing"?0:this.traffic.nearStation*(1-this.route.motion.speed)}get nextCity(){return this.route.nextCity}get passage(){return this.route.passage.active}get previewPassage(){return this.route.passage.preview?this.passage:void 0}get preview(){return this.events.preview?.name}configureJourney(t){this.route.configure(t),this.traffic.frequency=t.trafficFrequency,this.crowd=t.crowd}refreshClouds(){this.clouds.refresh()}cancelPreview(){this.preview&&(this.events.force(),this.storm.reset(),this.breach=void 0,this.whale.hide(),this.effects.clearBursts())}trigger(t){if(t.kind==="train"){if(this.passage==="harbor")return"雾港的幽灵列车按班次运行";if(this.passage==="starry")return"星月夜中对向铁路已驶离视野";if(this.branch.reserved)return"对向铁路正在分流，接回后可发车";this.traffic.request(t.train);return}if(t.kind==="encounter")return this.passage?"沿途偶遇仅在普通航段出现":this.encounters.show(t.scene,this.route.travel,this.clouds,this.weatherKind)?void 0:"客机需要晴天或多云，并有可见的实体积云";if(t.kind==="auto"){this.route.passage.preview&&this.route.refresh(),this.encounters.reset(),this.crossing.reset(),this.cancelPreview();return}if(t.kind==="passage"&&this.cancelPreview(),t.kind==="preview"){if(this.route.passage.active&&this.route.refresh(),this.events.force(t.event),this.storm.reset(),this.breach=void 0,t.event==="lightning"&&this.storm.requestStrike(),this.effects.clearBursts(),this.whale.hide(),t.event!=="whale")return}else this.events.whaleAge>=0&&(this.events.force(),this.breach=void 0,this.effects.clearBursts(),this.whale.hide());for(const n of this.sites)Gt(n.root);this.sites.length=0,this.passengers.reset(),this.halts.length=0;const e=this.passage?void 0:this.traffic.selected;this.crossing.reset(),e&&t.kind==="station"&&this.traffic.request(e);let s;if(t.kind==="station"){const n=t.choice;s={kind:"station",city:n==="next"?this.nextCity:n==="abandoned"?null:n==="random"?yi():n}}else t.kind==="wonder"&&(s={kind:t.site});const i=this.route.refresh(s);t.kind==="passage"&&(this.encounters.reset(),this.route.passage.enter(t.scene)),i&&this.addSite(i),this.train.update(this.route.travel+Ht,this.nextCity)}configure(t,e,s){const i=e/s;if(kr(i,this.palette.u.uChart.value,this.palette.u.uMoon.value),this.palette.materials.ink.visible=t.outline,this.palette.u.uViewport.value.set(Math.max(1,Math.floor(e*t.dpr)),Math.max(1,Math.floor(s*t.dpr))),this.palette.u.uDpr.value=t.dpr,this.palette.u.uPaintDetail.value=t.detail,this.detail=t.detail,this.train.setDetail(t.detail),this.whale.setDetail(t.detail),this.far.setDetail(t.detail),this.trackDetail(t.detail),this.lampDetail(t.detail),this.palette.u.uGlints.value=Number(t.highlights),this.windows.configure(t.windowReflection,t.fullReflection),this.ink.configure(t.outline,t.inkWeight,t.antialias,t.multisample,t.detail===3),this.clouds.configure(t),this.ocean.configure(t.detail,t.fullReflection),this.shadow.resize(t.shadows),this.configureReflection(t.reflection,i),this.density!==t.flora){this.density=t.flora;for(const[n,o]of this.chunks)Gt(o.life.group),o.life=cn(this.palette,n*7717+91,this.density),o.root.add(o.life.group)}}configureReflection(t,e){const s=(this.passage==="polar"||this.passage==="starry")&&t===0?320:t;this.lastReflect===s&&this.lastAspect===e||(this.ocean.resize(s,e),this.lastReflect=s,this.lastAspect=e)}stopWorker(){this.worker?.terminate(),this.worker=void 0}addShore(t,e){t.shore=e,t.root.add(e);const s=e.getObjectByName(ko);s instanceof nt&&(t.facade=s)}receive(t){const e=this.sites.find(o=>o.root.id===t.id);if(!e?.waiting)return;const{slot:s,root:i}=e,n=ln(t.model,this.palette);s.kind==="station"?(t.shore&&s.city&&(this.addShore(e,ln(t.shore,this.palette)),qo(n,s.city,this.palette)),e.station={group:n,city:s.city,supports:t.contacts}):e.wonder={group:n,contacts:t.contacts,update:kn(s.kind,n,this.palette)},i.add(n),se(i),e.waiting=!1}buildHere(t){const{root:e,slot:s}=t;if(s.kind==="station"){const i=Zi(this.palette,s.city,s.seed);i.city&&this.addShore(t,Ho(this.palette,i.city)),e.add(i.group),t.station=i}else t.wonder=Ko(this.palette,s.kind,s.seed),t.wonder.update=kn(s.kind,t.wonder.group,this.palette),e.add(t.wonder.group);se(e),t.waiting=!1}addSite(t){const e=new O,s={slot:t,root:e,phase:"approach"};if(t.kind==="station"&&(this.halts.push(t),t.city&&(s.party=new Rn(t.city,t.seed),s.otherParty=new Rn(t.city,t.seed^6242918))),e.position.z=this.route.travel-t.anchor,this.scene.add(e),this.sites.push(s),this.worker&&e.position.z<-45)try{s.waiting=!0,this.worker.postMessage({id:e.id,slot:t});return}catch{this.stopWorker()}this.buildHere(s)}updateSites(){const t=this.route.travel,e=this.palette.u.uPlatform.value;this.palette.u.uBeacon.value.y=999,e.set(1e3,this.route.motion.doors),this.platformProximity=0;for(let s=this.sites.length-1;s>=0;s--){const i=this.sites[s],n=t-i.slot.anchor;if(this.passage||n>166+i.slot.radius){i.slot.kind==="station"&&(this.halts=this.halts.filter(a=>a!==i.slot)),Gt(i.root),this.sites.splice(s,1);continue}i.waiting&&(!this.worker||n>=(i.slot.kind==="station"?-i.slot.radius-26:-45))&&this.buildHere(i),i.root.position.z=n,i.root.position.y=-42*T(123,166,n),i.phase==="approach"&&n>=0&&(i.phase="passing");const o=this.route.arrival;if(i.station?.city&&o?.slot===i.slot&&this.onPass(i.station.city,o.stopped),i.party&&this.passengers.platform(i.party,n,this.route.stopping===i.slot?this.route.motion.dwell:-1),i.otherParty&&this.crossing.people.platform(i.otherParty,-n,this.traffic.target===i.slot?this.traffic.motion.dwell:-1),i.phase==="passing"&&n>i.slot.radius&&(i.phase="departing"),!(n>68+i.slot.radius)){if(i.wonder){i.wonder.update?.(this.seconds,n,this.ocean);for(const[a,l,h]of i.wonder.contacts)this.ocean.ring(a,n+l,h)}if(i.station){const a=ws(i.station.city),l=Math.max(-n,n-a.end+12,0);if(this.platformProximity=Math.max(this.platformProximity,1-T(7,28,l)),!i.otherStation){const h=i.station.group.clone();h.name="对向 · "+i.station.group.name,h.rotation.y=Math.PI,h.position.x=W,h.getObjectByName("进城栈桥")?.removeFromParent(),i.station.city&&h.add(_l(this.palette)),h.userData.eaves&&(h.userData.eaves=h.userData.eaves.map(([c,u,p,f])=>[W-c,u,-p,f])),i.root.add(h),i.otherStation=h,i.station.city&&(i.otherView=wn(h))}this.effects.registerEaves(i.otherStation,n),this.effects.registerEaves(i.station.group,n),i.shore&&this.effects.registerEaves(i.shore,n);for(const[h,,c]of i.station.supports)Math.abs(n+c)<49&&this.ocean.ring(h,n+c,.161,.719),Math.abs(n-c)<49&&this.ocean.ring(W-h,n-c,.161,.719);if(i.station.city){Math.abs(n)<Math.abs(e.x)&&(e.x=n),this.ocean.light(-3.286,n-7.838,2.47),this.ocean.light(-3.41,n+2.081,2.931),this.ocean.light(W+3.286,n+7.838,2.47),this.ocean.light(W+3.41,n-2.081,2.931);for(const h of[14.2,26,38.2,50.3,64.4])Math.abs(n+h)<37&&this.ocean.light(-4.6,n+h,2.234,.63),Math.abs(n-h)<37&&this.ocean.light(W+4.6,n-h,2.234,.63)}}}}}onPlatform(t,e=!1){if(this.route.harbor){const s=ws(null);return this.route.harbor.docks.some(i=>{const n=(t-this.route.travel+i.anchor)*(e?-1:1);return n>=s.start-1.58&&n<=s.end+1.58})}for(const s of this.sites){if(!s.station)continue;const i=ws(s.station.city),n=(t-s.root.position.z)*(e?-1:1);if(n>=i.start-1.58&&n<=i.end+1.58)return!0}return!1}rail(t){const e=this.route.travel+Ht,s=Math.floor(e/$),i=this.palette.u.uPassage.value,n=i.x>.01?6:3,o=Math.max(i.y,i.z,this.palette.u.uHarbor.value.x),a=[];for(const[l,h]of this.chunks)(l<s-n||l>=s+n)&&(a.push(h),this.chunks.delete(l));for(let l=s-n;l<s+n;l++){let h=this.chunks.get(l);if(!h&&a.length&&(h=a.pop(),h.life.reseed(l*7717+91),this.chunks.set(l,h)),!h){const f=this.track.clone(),m=this.lamp.clone(),d=this.lamp.clone();m.rotation.y=Math.PI,m.position.set(-kt,0,Bt),d.position.set(kt,0,Bt);const g=cn(this.palette,l*7717+91,this.density),v=this.track.clone();v.position.x=W;const x=this.lamp.clone(),w=this.lamp.clone();x.rotation.y=Math.PI,x.position.set(-kt,0,Bt+$/2),w.position.set(kt,0,Bt+$/2),v.add(x,w),f.add(m,d,g.group,v),this.scene.add(f),h={root:f,returnLine:v,left:m,outside:w,life:g,mast:f.getObjectByName("悬臂总成")},this.chunks.set(l,h)}const c=e-l*$,u=c+Bt;h.root.position.z=c,h.returnLine.visible=this.branch.straight(l),h.mast.scale.x=this.onPlatform(c)?-1:1,h.left.visible=!this.onPlatform(u);const p=u+$/2;if(h.outside.visible=!this.onPlatform(p,!0),h.life.group.visible=i.x<.037&&o<.57,h.life.group.position.y=-2.74*T(0,.53,o)-1.31*T(0,.036,i.x),h.life.group.visible&&(h.life.setDetail(this.detail),h.life.update(this.seconds)),!(c>53||c<-54)){this.ocean.ring(pt*h.mast.scale.x,c,.23,.57),h.returnLine.visible&&this.ocean.ring(W+pt,c,.23,.57);for(const f of[-1,1])!h.returnLine.visible||f>0&&!h.outside.visible||(this.ocean.ring(W+f*kt,p,.236,.781),this.ocean.light(W+f*(kt-1),p,2.915,.824),t.push([W+f*(kt-.61),2.816,p]));for(const f of[-1,1])f===-1&&!h.left.visible||(this.ocean.ring(f*kt,u,.236,.781),this.ocean.light(f*(kt-1),u,2.915,.824),t.push([f*(kt-.61),2.816,u]),h.life.group.visible&&t.push([f*(kt+1.4),.677,u+3.27]));h.life.group.visible&&h.life.anchors.forEach(([f,m,d],g)=>{if(f<0||f>W+6&&f<W+7.9){const v=this.onPlatform(c+d,f>0);if(h.life.setCovered(g,v),v)return}t.push([f,m,c+d])})}}for(const l of a)Gt(l.life.group),l.root.removeFromParent()}updateWhale(){const t=this.events.whaleAge;if(t<0){this.whale.hide(),this.breach=void 0;return}this.whale.root.visible=!0;const e=this.breach??(this.breach={x:-23-Math.random()*15,z:Ti+Math.random()*(ia-Ti),travel:this.route.travel-t*X,turn:(Math.random()-.5)*.315}),s=this.route.travel-e.travel,i=e.x-s*(Ms-1)*Math.tan(e.turn),n=e.z+s*Ms;this.whale.pose(t/Vs,i,n,Math.PI-e.turn),this.whale.surface(t,this.route.travel,Ms,this.effects,this.ocean)}update(t,e,s,i,n,o=null){this.seconds+=t;const a=this.passage==="starry",l=Xr(e.phase,s.kind),h=this.route.advance(t,this.events.whaleAge>=0&&this.events.whaleAge<na,l);h&&this.addSite(h);const c=this.route.passage,u=this.route.clearForWhale()&&Wc(this.route.travel,this.sites.map(S=>S.slot)),p=c.active==="starry";this.companion.update(t,p?c.age:c.active?0:-1,a&&!p);const f=c.predict(l)==="starry"&&c.remaining<=18;s=Ao(c.active,s),p&&(e=this.paintedNight),c.active&&this.preview&&this.cancelPreview(),p?((this.events.fireworks||this.events.whaleAge>=0||this.events.bow>0)&&this.events.force(),this.effects.clearBursts()):this.events.tick(t,e,s.kind,i,u);const m=this.events.preview;m&&(e=m.sun,s=be(s,Ae[m.name].sky)),this.weatherKind=s.kind;const d=this.palette.u;this.terrain.prepare(c,l),this.configureReflection(n.reflection,this.lastAspect);const g=d.uPassage.value;this.bed.position.y=-148*T(0,.22,g.x),this.far.group.position.y=-78*T(0,.68,g.z);const v=c.inPort;this.branch.update(this.route.travel,c,f,n.detail);const x=35-10*Math.max(s.wet,s.snow);d.uMistRange.value+=(x-d.uMistRange.value)*(this.firstFrame?1:1-Math.exp(-2*t)),this.far.group.visible=g.z<.69&&d.uHarbor.value.x<.998&&d.uOil.value.x<.998,this.clouds.group.visible=d.uOil.value.x<.998&&d.uHarbor.value.x<.998,this.encounters.root.visible&&c.active&&this.encounters.reset(),this.encounters.root.visible=!c.active;const w=this.route.motion;d.uSpeed.value=w.speed,this.wake.visible=w.speed>.015&&g.x<.037,this.wake.scale.y=Math.max(.001,w.speed),this.wake.position.y=-.146*(1-w.speed),d.uTime.value=it(this.seconds,86400),d.uTravel.value=it(this.route.travel,Wi),d.uLampZ.value=it(this.route.travel+Ht+Bt,$),Ir(d,this.firstFrame?-1:t,e,s,this.events.ember,this.events.bow),this.field.update(this.firstFrame?-1:t,s,o),this.clouds.update(this.seconds,this.firstFrame?-1:t,s),this.firstFrame=!1,p?this.traffic.selected&&this.crossing.reset():this.traffic.advance(t,e.phase==="night",this.route.travel,this.halts,this.route.harbor,c.age,!this.branch.reserved),this.ocean.resetContacts(),this.crossing.update(t,this.route.travel,Ht,this.route.nextCity,this.ocean,n),this.ocean.updateWinter(t,s.kind,this.route.travel),this.terrain.update(c,this.route.travel,s.kind,n,this.ocean,this.effects,t,this.route.harbor,this.traffic.target);for(const S of[-1,1])this.ocean.light(S*1.035,-.394,1.351);this.passengers.startFrame(this.seconds,w,this.crowd),this.crossing.people.startFrame(this.seconds,this.traffic.motion,this.crowd),this.updateSites(),v&&(this.platformProximity=Math.max(0,...this.route.harbor.docks.map(S=>1-T(8,37,Math.abs(this.route.travel-S.anchor)))));const b=w.phase==="cruising"&&!this.sites.some(S=>S.slot.kind==="station"&&Math.abs(this.route.travel-S.slot.anchor)<S.slot.radius+28);c.active||this.encounters.update(t,s.kind,this.route.travel,b&&!m&&c.remaining>14,this.clouds,this.ocean,this.effects,n);const M=[];this.rail(M),this.train.update(this.route.travel+Ht,this.route.nextCity,t,w.speed,w.acceleration,w.doors,w.bridge),this.updateWhale(),c.active&&!v?this.storm.reset():this.storm.update(t,s.kind,this.route.travel,this.effects),c.active==="rift"&&this.effects.clearSplashes(),this.far.update(this.seconds,Math.max(d.uRain.value,d.uSnow.value)),this.effects.update(t,this.route.travel,m?Math.max(1,n.particles):n.particles,M,this.events.fireworks,this.train.shells)}draw(t,e,s=!1){this.train.setView(e,s),this.terrain.setView(e,this.train.shells),this.far.opposite.visible=this.clouds.opposite.visible=s&&e.position.x<13,this.passengers.draw(e,this.train.shells,this.route.motion,this.detail,this.crossing.riders,this.route.passage.inPort?i=>this.terrain.visitors(i):void 0);for(const i of this.sites){if(i.waiting)continue;i.station?.city&&(i.setView??(i.setView=wn(i.station.group)),i.setView(e.position.x<-3.4),i.otherView?.(e.position.x>W+3.4));const n=Math.hypot(e.position.x+27,e.position.z-i.root.position.z);i.selectDetail??(i.selectDetail=Wt(i.root)),i.selectDetail(Math.max(0,this.detail-+(n>89)-+(n>133)));const o=i.facade;if(!o)continue;const a=o.instanceMatrix.count,l=o.userData.coreCount,h=this.detail===0?50:this.detail===1?76:103;o.count=this.detail===3?a:a-Math.round((a-l)*T(h,h+32,n))}this.shadow.draw(t,this.scene),this.windows.draw(t,this.scene,e),this.terrain.reflect(()=>this.ocean.reflect(t,this.scene,e)),this.ghostPass.draw(t,e,()=>this.ink.draw(t,this.scene,e,this.terrain.nextMaterial())),this.storm.draw(t,e)}dispose(){this.stopWorker(),this.shadow.dispose(),this.windows.dispose(),this.clouds.dispose(),this.companion.dispose(),this.branch.dispose(),this.terrain.dispose(),this.encounters.dispose(),this.whale.dispose(),this.passengers.rig.dispose(),this.crossing.dispose(),this.ghostPass.dispose(),this.ink.dispose(),this.ocean.dispose(),this.storm.dispose(),this.effects.dispose(),this.sky.material.dispose(),Gt(this.scene),this.palette.dispose()}}const jc=""+new URL("01-high-sQiNuqDG.glb",import.meta.url).href,Hc=""+new URL("01-low-xwQhyipY.glb",import.meta.url).href,Gc=""+new URL("01-medium-C164MDDx.glb",import.meta.url).href,$c=""+new URL("02-high-CZNlpzVE.glb",import.meta.url).href,Xc=""+new URL("02-low-CeQEl3h5.glb",import.meta.url).href,Zc=""+new URL("02-medium-CvAVmizk.glb",import.meta.url).href,Kc=""+new URL("03-high-DakRADoM.glb",import.meta.url).href,Yc=""+new URL("03-low-DX1QZHAD.glb",import.meta.url).href,Jc=""+new URL("03-medium-DGobusTy.glb",import.meta.url).href,Qc=""+new URL("04-high-K6baT1u8.glb",import.meta.url).href,tu=""+new URL("04-low-B67c-yq5.glb",import.meta.url).href,eu=""+new URL("04-medium-OH21lZ64.glb",import.meta.url).href,su=""+new URL("05-high-DtGxs_aL.glb",import.meta.url).href,iu=""+new URL("05-low-_GxGODS4.glb",import.meta.url).href,nu=""+new URL("05-medium-B1r-MDVQ.glb",import.meta.url).href,ou=""+new URL("06-high-gEWcxY6C.glb",import.meta.url).href,au=""+new URL("06-low-BnRLqnqa.glb",import.meta.url).href,ru=""+new URL("06-medium-C4FQ6lya.glb",import.meta.url).href,lu=""+new URL("07-high-BgXYCCkX.glb",import.meta.url).href,hu=""+new URL("07-low-DFO3KA5d.glb",import.meta.url).href,cu=""+new URL("07-medium-DZastAPR.glb",import.meta.url).href,uu=""+new URL("08-high-DJJasAnt.glb",import.meta.url).href,du=""+new URL("08-low-CR8oDCm7.glb",import.meta.url).href,fu=""+new URL("08-medium-DbwUYc5G.glb",import.meta.url).href,pu=""+new URL("09-high-BGofCKJg.glb",import.meta.url).href,mu=""+new URL("09-low-DKqwIvuz.glb",import.meta.url).href,gu=""+new URL("09-medium-m5C4uKMy.glb",import.meta.url).href,vu=""+new URL("10-high-mPhUyBcA.glb",import.meta.url).href,xu=""+new URL("10-low-DZaJM_uj.glb",import.meta.url).href,yu=""+new URL("10-medium-CnQjQWaE.glb",import.meta.url).href,wu=""+new URL("11-high-DM6hUqqT.glb",import.meta.url).href,bu=""+new URL("11-low-BkTe8ji2.glb",import.meta.url).href,Mu=""+new URL("11-medium-DMPl8hgC.glb",import.meta.url).href,Su=""+new URL("12-high-Cn1P2-WF.glb",import.meta.url).href,ku=""+new URL("12-low-C2HF77jj.glb",import.meta.url).href,zu=""+new URL("12-medium-Zc6YXgyY.glb",import.meta.url).href,Au=""+new URL("13-high-D_4Tf-Iu.glb",import.meta.url).href,_u=""+new URL("13-low-kdAVqf_u.glb",import.meta.url).href,Tu=""+new URL("13-medium-Zr43qG6Q.glb",import.meta.url).href,Pu=""+new URL("14-high-Dc7gB1R5.glb",import.meta.url).href,Cu=""+new URL("14-low-xFC2am3F.glb",import.meta.url).href,Ru=""+new URL("14-medium-DBfMH-CE.glb",import.meta.url).href,Lu=""+new URL("15-high-EFmHDNwD.glb",import.meta.url).href,Iu=""+new URL("15-low-C-DK_c4B.glb",import.meta.url).href,Eu=""+new URL("15-medium-DCNBg2yD.glb",import.meta.url).href,Nu=""+new URL("16-high-BeUszg5q.glb",import.meta.url).href,Du=""+new URL("16-low-BV0vOIqL.glb",import.meta.url).href,Fu=""+new URL("16-medium-CT9VwxUf.glb",import.meta.url).href,Ou=""+new URL("17-high-D34nKJsM.glb",import.meta.url).href,Bu=""+new URL("17-low-BwYe1GPu.glb",import.meta.url).href,Uu=""+new URL("17-medium-Djv315Oh.glb",import.meta.url).href,Wu=""+new URL("18-high-B8G18Hne.glb",import.meta.url).href,Vu=""+new URL("18-low-BoKWDf4k.glb",import.meta.url).href,qu=""+new URL("18-medium-Dd1qLgVW.glb",import.meta.url).href;function qn(r,t){if(t===Ma)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===hi||t===io){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const s=e.count-2,i=[];if(t===hi)for(let o=1;o<=s;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<s;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const n=r.clone();return n.setIndex(i),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class ju extends Sa{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Zu(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new Xu(e)}),this.register(function(e){return new sd(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new Gu(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new hd(e)})}load(t,e,s,i){const n=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=es.extractUrlBase(t);o=es.resolveURL(h,this.path)}else o=es.extractUrlBase(t);this.manager.itemStart(t);const a=function(h){i?i(h):console.error(h),n.manager.itemError(t),n.manager.itemEnd(t)},l=new no(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(h){try{n.parse(h,o,function(c){e(c),n.manager.itemEnd(t)},a)}catch(c){a(c)}},s,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,s,i){let n;const o={},a={},l=new TextDecoder;if(typeof t=="string")n=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===oa){try{o[H.KHR_BINARY_GLTF]=new cd(t)}catch(u){i&&i(u);return}n=JSON.parse(o[H.KHR_BINARY_GLTF].content)}else n=JSON.parse(l.decode(t));else n=t;if(n.asset===void 0||n.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Sd(n,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const u=this.pluginCallbacks[c](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(n.extensionsUsed)for(let c=0;c<n.extensionsUsed.length;++c){const u=n.extensionsUsed[c],p=n.extensionsRequired||[];switch(u){case H.KHR_MATERIALS_UNLIT:o[u]=new $u;break;case H.KHR_DRACO_MESH_COMPRESSION:o[u]=new ud(n,this.dracoLoader);break;case H.KHR_TEXTURE_TRANSFORM:o[u]=new dd;break;case H.KHR_MESH_QUANTIZATION:o[u]=new fd;break;default:p.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(s,i)}parseAsync(t,e){const s=this;return new Promise(function(i,n){s.parse(t,e,i,n)})}}function Hu(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const H={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Gu{constructor(t){this.parser=t,this.name=H.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let s=0,i=e.length;s<i;s++){const n=e[s];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(t){const e=this.parser,s="light:"+t;let i=e.cache.get(s);if(i)return i;const n=e.json,l=((n.extensions&&n.extensions[this.name]||{}).lights||[])[t];let h;const c=new ze(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],ae);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new Aa(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new za(c),h.distance=u;break;case"spot":h=new ka(c),h.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),jt(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(h),e.cache.add(s,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,s=this.parser,n=s.json.nodes[t],a=(n.extensions&&n.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return s._getNodeRef(e.cache,a,l)})}}class $u{constructor(){this.name=H.KHR_MATERIALS_UNLIT}getMaterialType(){return ie}extendParams(t,e,s){const i=[];t.color=new ze(1,1,1),t.opacity=1;const n=e.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){const o=n.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],ae),t.opacity=o[3]}n.baseColorTexture!==void 0&&i.push(s.assignTexture(t,"map",n.baseColorTexture,ns))}return Promise.all(i)}}class Xu{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=i.extensions[this.name].emissiveStrength;return n!==void 0&&(e.emissiveIntensity=n),Promise.resolve()}}class Zu{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&n.push(s.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&n.push(s.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(n.push(s.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new tt(a,a)}return Promise.all(n)}}class Ku{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_DISPERSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=i.extensions[this.name];return e.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class Yu{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&n.push(s.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&n.push(s.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(n)}}class Ju{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_SHEEN}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[];e.sheenColor=new ze(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],ae)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&n.push(s.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ns)),o.sheenRoughnessTexture!==void 0&&n.push(s.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(n)}}class Qu{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&n.push(s.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(n)}}class td{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_VOLUME}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&n.push(s.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new ze().setRGB(a[0],a[1],a[2],ae),Promise.all(n)}}class ed{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_IOR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=i.extensions[this.name];return e.ior=n.ior!==void 0?n.ior:1.5,Promise.resolve()}}class sd{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_SPECULAR}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&n.push(s.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new ze().setRGB(a[0],a[1],a[2],ae),o.specularColorTexture!==void 0&&n.push(s.assignTexture(e,"specularColorMap",o.specularColorTexture,ns)),Promise.all(n)}}class id{constructor(t){this.parser=t,this.name=H.EXT_MATERIALS_BUMP}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&n.push(s.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(n)}}class nd{constructor(t){this.parser=t,this.name=H.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:Zt}extendMaterialParams(t,e){const s=this.parser,i=s.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const n=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&n.push(s.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(n)}}class od{constructor(t){this.parser=t,this.name=H.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,s=e.json,i=s.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const n=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,n.source,o)}}class ad{constructor(t){this.parser=t,this.name=H.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,s=this.parser,i=s.json,n=i.textures[t];if(!n.extensions||!n.extensions[e])return null;const o=n.extensions[e],a=i.images[o.source];let l=s.textureLoader;if(a.uri){const h=s.options.manager.getHandler(a.uri);h!==null&&(l=h)}return s.loadTextureImage(t,o.source,l)}}class rd{constructor(t){this.parser=t,this.name=H.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,s=this.parser,i=s.json,n=i.textures[t];if(!n.extensions||!n.extensions[e])return null;const o=n.extensions[e],a=i.images[o.source];let l=s.textureLoader;if(a.uri){const h=s.options.manager.getHandler(a.uri);h!==null&&(l=h)}return s.loadTextureImage(t,o.source,l)}}class ld{constructor(t){this.name=H.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,s=e.bufferViews[t];if(s.extensions&&s.extensions[this.name]){const i=s.extensions[this.name],n=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(a){const l=i.byteOffset||0,h=i.byteLength||0,c=i.count,u=i.byteStride,p=new Uint8Array(a,l,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(c,u,p,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(c*u);return o.decodeGltfBuffer(new Uint8Array(f),c,u,p,i.mode,i.filter),f})})}else return null}}class hd{constructor(t){this.name=H.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,s=e.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;const i=e.meshes[s.mesh];for(const h of i.primitives)if(h.mode!==Ct.TRIANGLES&&h.mode!==Ct.TRIANGLE_STRIP&&h.mode!==Ct.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=s.extensions[this.name].attributes,a=[],l={};for(const h in o)a.push(this.parser.getDependency("accessor",o[h]).then(c=>(l[h]=c,l[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(h=>{const c=h.pop(),u=c.isGroup?c.children:[c],p=h[0].count,f=[];for(const m of u){const d=new q,g=new R,v=new zt,x=new R(1,1,1),w=new nt(m.geometry,m.material,p);for(let b=0;b<p;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,b),l.SCALE&&x.fromBufferAttribute(l.SCALE,b),w.setMatrixAt(b,d.compose(g,v,x));for(const b in l)if(b==="_COLOR_0"){const M=l[b];w.instanceColor=new le(M.array,M.itemSize,M.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,l[b]);ke.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),f.push(w)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}}const oa="glTF",Ke=12,jn={JSON:1313821514,BIN:5130562};class cd{constructor(t){this.name=H.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Ke),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==oa)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ke,n=new DataView(t,Ke);let o=0;for(;o<i;){const a=n.getUint32(o,!0);o+=4;const l=n.getUint32(o,!0);if(o+=4,l===jn.JSON){const h=new Uint8Array(t,Ke+o,a);this.content=s.decode(h)}else if(l===jn.BIN){const h=Ke+o;this.body=t.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ud{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=H.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const s=this.json,i=this.dracoLoader,n=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},h={};for(const c in o){const u=Pi[c]||c.toLowerCase();a[u]=o[c]}for(const c in t.attributes){const u=Pi[c]||c.toLowerCase();if(o[c]!==void 0){const p=s.accessors[t.attributes[c]],f=Be[p.componentType];h[u]=f.name,l[u]=p.normalized===!0}}return e.getDependency("bufferView",n).then(function(c){return new Promise(function(u,p){i.decodeDracoFile(c,function(f){for(const m in f.attributes){const d=f.attributes[m],g=l[m];g!==void 0&&(d.normalized=g)}u(f)},a,h,ae,p)})})}}class dd{constructor(){this.name=H.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class fd{constructor(){this.name=H.KHR_MESH_QUANTIZATION}}class aa extends Ha{constructor(t,e,s,i){super(t,e,s,i)}copySampleValue_(t){const e=this.resultBuffer,s=this.sampleValues,i=this.valueSize,n=t*i*3+i;for(let o=0;o!==i;o++)e[o]=s[n+o];return e}interpolate_(t,e,s,i){const n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,h=a*3,c=i-e,u=(s-e)/c,p=u*u,f=p*u,m=t*h,d=m-h,g=-2*f+3*p,v=f-p,x=1-g,w=v-p+u;for(let b=0;b!==a;b++){const M=o[d+b+a],S=o[d+b+l]*c,A=o[m+b+a],k=o[m+b]*c;n[b]=x*M+w*S+g*A+v*k}return n}}const pd=new zt;class md extends aa{interpolate_(t,e,s,i){const n=super.interpolate_(t,e,s,i);return pd.fromArray(n).normalize().toArray(n),n}}const Ct={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Be={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hn={9728:ao,9729:Xt,9984:La,9985:Ra,9986:Ca,9987:oo},Gn={33071:Ea,33648:Ia,10497:ks},ni={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},de={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gd={CUBICSPLINE:void 0,LINEAR:lo,STEP:qa},oi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vd(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ro({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qt})),r.DefaultMaterial}function ge(r,t,e){for(const s in e.extensions)r[s]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[s]=e.extensions[s])}function jt(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function xd(r,t,e){let s=!1,i=!1,n=!1;for(let h=0,c=t.length;h<c;h++){const u=t[h];if(u.POSITION!==void 0&&(s=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(n=!0),s&&i&&n)break}if(!s&&!i&&!n)return Promise.resolve(r);const o=[],a=[],l=[];for(let h=0,c=t.length;h<c;h++){const u=t[h];if(s){const p=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(p)}if(i){const p=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(p)}if(n){const p=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(p)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(h){const c=h[0],u=h[1],p=h[2];return s&&(r.morphAttributes.position=c),i&&(r.morphAttributes.normal=u),n&&(r.morphAttributes.color=p),r.morphTargetsRelative=!0,r})}function yd(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,s=t.weights.length;e<s;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let s=0,i=e.length;s<i;s++)r.morphTargetDictionary[e[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wd(r){let t;const e=r.extensions&&r.extensions[H.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ai(e.attributes):t=r.indices+":"+ai(r.attributes)+":"+r.mode,r.targets!==void 0)for(let s=0,i=r.targets.length;s<i;s++)t+=":"+ai(r.targets[s]);return t}function ai(r){let t="";const e=Object.keys(r).sort();for(let s=0,i=e.length;s<i;s++)t+=e[s]+":"+r[e[s]]+";";return t}function Ci(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bd(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Md=new q;class Sd{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Hu,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,i=-1,n=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=s&&l?parseInt(l[1],10):-1,n=a.indexOf("Firefox")>-1,o=n?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||n&&o<98?this.textureLoader=new _a(this.options.manager):this.textureLoader=new Ta(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new no(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const s=this,i=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:s,userData:{}};return ge(n,a,i),jt(a,i),Promise.all(s._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],s=this.json.meshes||[];for(let i=0,n=e.length;i<n;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,n=t.length;i<n;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(s[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,s){if(t.refs[e]<=1)return s;const i=s.clone(),n=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[h,c]of o.children.entries())n(c,a.children[h])};return n(s,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let s=0;s<e.length;s++){const i=t(e[s]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const s=[];for(let i=0;i<e.length;i++){const n=t(e[i]);n&&s.push(n)}return s}getDependency(t,e){const s=t+":"+e;let i=this.cache.get(s);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(n){return n.loadNode&&n.loadNode(e)});break;case"mesh":i=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(s,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const s=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(n,o){return s.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],s=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[H.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(n,o){s.load(es.resolveURL(e.uri,i.path),n,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(s){const i=e.byteLength||0,n=e.byteOffset||0;return s.slice(n,n+i)})}loadAccessor(t){const e=this,s=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ni[i.type],a=Be[i.componentType],l=i.normalized===!0,h=new a(i.count*o);return Promise.resolve(new Q(h,o,l))}const n=[];return i.bufferView!==void 0?n.push(this.getDependency("bufferView",i.bufferView)):n.push(null),i.sparse!==void 0&&(n.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(n).then(function(o){const a=o[0],l=ni[i.type],h=Be[i.componentType],c=h.BYTES_PER_ELEMENT,u=c*l,p=i.byteOffset||0,f=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let d,g;if(f&&f!==u){const v=Math.floor(p/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count;let w=e.cache.get(x);w||(d=new h(a,v*f,i.count*f/c),w=new Pa(d,f/c),e.cache.add(x,w)),g=new ja(w,l,p%f/c,m)}else a===null?d=new h(i.count*l):d=new h(a,p,i.count*l),g=new Q(d,l,m);if(i.sparse!==void 0){const v=ni.SCALAR,x=Be[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,M=new x(o[1],w,i.sparse.count*v),S=new h(o[2],b,i.sparse.count*l);a!==null&&(g=new Q(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,k=M.length;A<k;A++){const z=M[A];if(g.setX(z,S[A*l]),l>=2&&g.setY(z,S[A*l+1]),l>=3&&g.setZ(z,S[A*l+2]),l>=4&&g.setW(z,S[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,s=this.options,n=e.textures[t].source,o=e.images[n];let a=this.textureLoader;if(o.uri){const l=s.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,n,a)}loadTextureImage(t,e,s){const i=this,n=this.json,o=n.textures[t],a=n.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(e,s).then(function(c){c.flipY=!1,c.name=o.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);const p=(n.samplers||{})[o.sampler]||{};return c.magFilter=Hn[p.magFilter]||Xt,c.minFilter=Hn[p.minFilter]||oo,c.wrapS=Gn[p.wrapS]||ks,c.wrapT=Gn[p.wrapT]||ks,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==ao&&c.minFilter!==Xt,i.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(t,e){const s=this,i=this.json,n=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",h=!1;if(o.bufferView!==void 0)l=s.getDependency("bufferView",o.bufferView).then(function(u){h=!0;const p=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const c=Promise.resolve(l).then(function(u){return new Promise(function(p,f){let m=p;e.isImageBitmapLoader===!0&&(m=function(d){const g=new Ji(d);g.needsUpdate=!0,p(g)}),e.load(es.resolveURL(u,n.path),m,void 0,f)})}).then(function(u){return h===!0&&a.revokeObjectURL(l),jt(u,o),u.userData.mimeType=o.mimeType||bd(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=c,c}assignTexture(t,e,s,i){const n=this;return this.getDependency("texture",s.index).then(function(o){if(!o)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(o=o.clone(),o.channel=s.texCoord),n.extensions[H.KHR_TEXTURE_TRANSFORM]){const a=s.extensions!==void 0?s.extensions[H.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=n.associations.get(o);o=n.extensions[H.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),n.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let s=t.material;const i=e.attributes.tangent===void 0,n=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+s.uuid;let l=this.cache.get(a);l||(l=new Na,ts.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,l.sizeAttenuation=!1,this.cache.add(a,l)),s=l}else if(t.isLine){const a="LineBasicMaterial:"+s.uuid;let l=this.cache.get(a);l||(l=new Da,ts.prototype.copy.call(l,s),l.color.copy(s.color),l.map=s.map,this.cache.add(a,l)),s=l}if(i||n||o){let a="ClonedMaterial:"+s.uuid+":";i&&(a+="derivative-tangents:"),n&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=s.clone(),n&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(s))),s=l}t.material=s}getMaterialType(){return ro}loadMaterial(t){const e=this,s=this.json,i=this.extensions,n=s.materials[t];let o;const a={},l=n.extensions||{},h=[];if(l[H.KHR_MATERIALS_UNLIT]){const u=i[H.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),h.push(u.extendParams(a,n,e))}else{const u=n.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const p=u.baseColorFactor;a.color.setRGB(p[0],p[1],p[2],ae),a.opacity=p[3]}u.baseColorTexture!==void 0&&h.push(e.assignTexture(a,"map",u.baseColorTexture,ns)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),h.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(t,a)})))}n.doubleSided===!0&&(a.side=It);const c=n.alphaMode||oi.OPAQUE;if(c===oi.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===oi.MASK&&(a.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&o!==ie&&(h.push(e.assignTexture(a,"normalMap",n.normalTexture)),a.normalScale=new tt(1,1),n.normalTexture.scale!==void 0)){const u=n.normalTexture.scale;a.normalScale.set(u,u)}if(n.occlusionTexture!==void 0&&o!==ie&&(h.push(e.assignTexture(a,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&o!==ie){const u=n.emissiveFactor;a.emissive=new ze().setRGB(u[0],u[1],u[2],ae)}return n.emissiveTexture!==void 0&&o!==ie&&h.push(e.assignTexture(a,"emissiveMap",n.emissiveTexture,ns)),Promise.all(h).then(function(){const u=new o(a);return n.name&&(u.name=n.name),jt(u,n),e.associations.set(u,{materials:t}),n.extensions&&ge(i,u,n),u})}createUniqueName(t){const e=Fa.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,s=this.extensions,i=this.primitiveCache;function n(a){return s[H.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return $n(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const h=t[a],c=wd(h),u=i[c];if(u)o.push(u.promise);else{let p;h.extensions&&h.extensions[H.KHR_DRACO_MESH_COMPRESSION]?p=n(h):p=$n(new Vt,h,e),i[c]={primitive:h,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(t){const e=this,s=this.json,i=this.extensions,n=s.meshes[t],o=n.primitives,a=[];for(let l=0,h=o.length;l<h;l++){const c=o[l].material===void 0?vd(this.cache):this.getDependency("material",o[l].material);a.push(c)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const h=l.slice(0,l.length-1),c=l[l.length-1],u=[];for(let f=0,m=c.length;f<m;f++){const d=c[f],g=o[f];let v;const x=h[f];if(g.mode===Ct.TRIANGLES||g.mode===Ct.TRIANGLE_STRIP||g.mode===Ct.TRIANGLE_FAN||g.mode===void 0)v=n.isSkinnedMesh===!0?new Oi(d,x):new V(d,x),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),g.mode===Ct.TRIANGLE_STRIP?v.geometry=qn(v.geometry,io):g.mode===Ct.TRIANGLE_FAN&&(v.geometry=qn(v.geometry,hi));else if(g.mode===Ct.LINES)v=new Oa(d,x);else if(g.mode===Ct.LINE_STRIP)v=new Ba(d,x);else if(g.mode===Ct.LINE_LOOP)v=new Ua(d,x);else if(g.mode===Ct.POINTS)v=new Wa(d,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&yd(v,n),v.name=e.createUniqueName(n.name||"mesh_"+t),jt(v,n),g.extensions&&ge(i,v,g),e.assignFinalMaterial(v),u.push(v)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return n.extensions&&ge(i,u[0],n),u[0];const p=new O;n.extensions&&ge(i,p,n),e.associations.set(p,{meshes:t});for(let f=0,m=u.length;f<m;f++)p.add(u[f]);return p})}loadCamera(t){let e;const s=this.json.cameras[t],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?e=new Ds(bt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(e=new Ri(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(e.name=this.createUniqueName(s.name)),jt(e,s),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],s=[];for(let i=0,n=e.joints.length;i<n;i++)s.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",e.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){const n=i.pop(),o=i,a=[],l=[];for(let h=0,c=o.length;h<c;h++){const u=o[h];if(u){a.push(u);const p=new q;n!==null&&p.fromArray(n.array,h*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new Fi(a,l)})}loadAnimation(t){const e=this.json,s=this,i=e.animations[t],n=i.name?i.name:"animation_"+t,o=[],a=[],l=[],h=[],c=[];for(let u=0,p=i.channels.length;u<p;u++){const f=i.channels[u],m=i.samplers[f.sampler],d=f.target,g=d.node,v=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;d.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",x)),h.push(m),c.push(d))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(c)]).then(function(u){const p=u[0],f=u[1],m=u[2],d=u[3],g=u[4],v=[];for(let w=0,b=p.length;w<b;w++){const M=p[w],S=f[w],A=m[w],k=d[w],z=g[w];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const P=s._createAnimationTracks(M,S,A,k,z);if(P)for(let _=0;_<P.length;_++)v.push(P[_])}const x=new Va(n,void 0,v);return jt(x,i),x})}createNodeMesh(t){const e=this.json,s=this,i=e.nodes[t];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(n){const o=s._getNodeRef(s.meshCache,i.mesh,n);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,h=i.weights.length;l<h;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,s=this,i=e.nodes[t],n=s._loadNodeShallow(t),o=[],a=i.children||[];for(let h=0,c=a.length;h<c;h++)o.push(s.getDependency("node",a[h]));const l=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([n,Promise.all(o),l]).then(function(h){const c=h[0],u=h[1],p=h[2];p!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(p,Md)});for(let f=0,m=u.length;f<m;f++)c.add(u[f]);return c})}_loadNodeShallow(t){const e=this.json,s=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const n=e.nodes[t],o=n.name?i.createUniqueName(n.name):"",a=[],l=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return l&&a.push(l),n.camera!==void 0&&a.push(i.getDependency("camera",n.camera).then(function(h){return i._getNodeRef(i.cameraCache,n.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){a.push(h)}),this.nodeCache[t]=Promise.all(a).then(function(h){let c;if(n.isBone===!0?c=new Di:h.length>1?c=new O:h.length===1?c=h[0]:c=new ke,c!==h[0])for(let u=0,p=h.length;u<p;u++)c.add(h[u]);if(n.name&&(c.userData.name=n.name,c.name=o),jt(c,n),n.extensions&&ge(s,c,n),n.matrix!==void 0){const u=new q;u.fromArray(n.matrix),c.applyMatrix4(u)}else n.translation!==void 0&&c.position.fromArray(n.translation),n.rotation!==void 0&&c.quaternion.fromArray(n.rotation),n.scale!==void 0&&c.scale.fromArray(n.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(n.mesh!==void 0&&i.meshCache.refs[n.mesh]>1){const u=i.associations.get(c);i.associations.set(c,{...u})}return i.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){const e=this.extensions,s=this.json.scenes[t],i=this,n=new O;s.name&&(n.name=i.createUniqueName(s.name)),jt(n,s),s.extensions&&ge(e,n,s);const o=s.nodes||[],a=[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let c=0,u=l.length;c<u;c++)n.add(l[c]);const h=c=>{const u=new Map;for(const[p,f]of i.associations)(p instanceof ts||p instanceof Ji)&&u.set(p,f);return c.traverse(p=>{const f=i.associations.get(p);f!=null&&u.set(p,f)}),u};return i.associations=h(n),n})}_createAnimationTracks(t,e,s,i,n){const o=[],a=t.name?t.name:t.uuid,l=[];de[n.path]===de.weights?t.traverse(function(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}):l.push(a);let h;switch(de[n.path]){case de.weights:h=tn;break;case de.rotation:h=en;break;case de.translation:case de.scale:h=Qi;break;default:switch(s.itemSize){case 1:h=tn;break;case 2:case 3:default:h=Qi;break}break}const c=i.interpolation!==void 0?gd[i.interpolation]:lo,u=this._getArrayFromAccessor(s);for(let p=0,f=l.length;p<f;p++){const m=new h(l[p]+"."+de[n.path],e.array,u,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const s=Ci(e.constructor),i=new Float32Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=e[n]*s;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){const i=this instanceof en?md:aa;return new i(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kd(r,t,e){const s=t.attributes,i=new Ei;if(s.POSITION!==void 0){const a=e.json.accessors[s.POSITION],l=a.min,h=a.max;if(l!==void 0&&h!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(h[0],h[1],h[2])),a.normalized){const c=Ci(Be[a.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const n=t.targets;if(n!==void 0){const a=new R,l=new R;for(let h=0,c=n.length;h<c;h++){const u=n[h];if(u.POSITION!==void 0){const p=e.json.accessors[u.POSITION],f=p.min,m=p.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),p.normalized){const d=Ci(Be[p.componentType]);l.multiplyScalar(d)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new cs;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function $n(r,t,e){const s=t.attributes,i=[];function n(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in s){const a=Pi[o]||o.toLowerCase();a in r.attributes||i.push(n(s[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return sn.workingColorSpace!==ae&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${sn.workingColorSpace}" not supported.`),jt(r,t),kd(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?xd(r,t.targets,e):r})}const zd=Object.assign({"../assets/clouds/01-high.glb":jc,"../assets/clouds/01-low.glb":Hc,"../assets/clouds/01-medium.glb":Gc,"../assets/clouds/02-high.glb":$c,"../assets/clouds/02-low.glb":Xc,"../assets/clouds/02-medium.glb":Zc,"../assets/clouds/03-high.glb":Kc,"../assets/clouds/03-low.glb":Yc,"../assets/clouds/03-medium.glb":Jc,"../assets/clouds/04-high.glb":Qc,"../assets/clouds/04-low.glb":tu,"../assets/clouds/04-medium.glb":eu,"../assets/clouds/05-high.glb":su,"../assets/clouds/05-low.glb":iu,"../assets/clouds/05-medium.glb":nu,"../assets/clouds/06-high.glb":ou,"../assets/clouds/06-low.glb":au,"../assets/clouds/06-medium.glb":ru,"../assets/clouds/07-high.glb":lu,"../assets/clouds/07-low.glb":hu,"../assets/clouds/07-medium.glb":cu,"../assets/clouds/08-high.glb":uu,"../assets/clouds/08-low.glb":du,"../assets/clouds/08-medium.glb":fu,"../assets/clouds/09-high.glb":pu,"../assets/clouds/09-low.glb":mu,"../assets/clouds/09-medium.glb":gu,"../assets/clouds/10-high.glb":vu,"../assets/clouds/10-low.glb":xu,"../assets/clouds/10-medium.glb":yu,"../assets/clouds/11-high.glb":wu,"../assets/clouds/11-low.glb":bu,"../assets/clouds/11-medium.glb":Mu,"../assets/clouds/12-high.glb":Su,"../assets/clouds/12-low.glb":ku,"../assets/clouds/12-medium.glb":zu,"../assets/clouds/13-high.glb":Au,"../assets/clouds/13-low.glb":_u,"../assets/clouds/13-medium.glb":Tu,"../assets/clouds/14-high.glb":Pu,"../assets/clouds/14-low.glb":Cu,"../assets/clouds/14-medium.glb":Ru,"../assets/clouds/15-high.glb":Lu,"../assets/clouds/15-low.glb":Iu,"../assets/clouds/15-medium.glb":Eu,"../assets/clouds/16-high.glb":Nu,"../assets/clouds/16-low.glb":Du,"../assets/clouds/16-medium.glb":Fu,"../assets/clouds/17-high.glb":Ou,"../assets/clouds/17-low.glb":Bu,"../assets/clouds/17-medium.glb":Uu,"../assets/clouds/18-high.glb":Wu,"../assets/clouds/18-low.glb":Vu,"../assets/clouds/18-medium.glb":qu}),Ad=new ju;function _d(r){const t=atob(r),e=new Uint8Array(t.length);for(let n=0;n<e.length;n++)e[n]=t.charCodeAt(n);const s=Math.sqrt(e.length),i=new to(e,s,s,Ga);return i.minFilter=i.magFilter=Xt,i.wrapS=i.wrapT=ks,i.needsUpdate=!0,i}async function Td(r,t,e){const s=String(r).padStart(2,"0")+"-"+t+".glb",i=zd["../assets/clouds/"+s];if(!i)throw new Error("缺少云模型 "+s);const n=await fetch(i,{signal:e});if(!n.ok)throw new Error(s+" HTTP "+n.status);const a=(await Ad.parseAsync(await n.arrayBuffer(),"")).scene.children[0];if(!(a instanceof V))throw new Error("云模型中缺少曲面 "+s);for(const p of[a.material].flat())p.dispose();const l=a.geometry,h=l.getAttribute("_paint");if(!(h instanceof Q)||!(h.array instanceof Uint8Array)||h.itemSize!==4)throw l.dispose(),new Error("云模型中缺少笔触通道 "+s);const c=r>=17?U.Cirrus:r>=15?U.Cloudlet:U.Paint;for(let p=0;p<h.array.length;p+=4)h.array[p+1]=r-1,h.array[p+3]=c;l.deleteAttribute("_paint"),l.setAttribute("tint",h);const u=a.userData.shadow;return{geometry:l,name:a.name,shadow:u?_d(u):void 0}}const ra=`var _o=Object.defineProperty;var Co=(he,Wt,Fe)=>Wt in he?_o(he,Wt,{enumerable:!0,configurable:!0,writable:!0,value:Fe}):he[Wt]=Fe;var zi=(he,Wt,Fe)=>Co(he,typeof Wt!="symbol"?Wt+"":Wt,Fe);(function(){"use strict";const bt="srgb",Si="srgb-linear",Ai="linear",ks="srgb";class je{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){const s=this._listeners;if(s===void 0)return;const i=s[t];if(i!==void 0){const n=i.indexOf(e);n!==-1&&i.splice(n,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const s=e[t.type];if(s!==void 0){t.target=this;const i=s.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,t);t.target=null}}}const it=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];function le(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(it[a&255]+it[a>>8&255]+it[a>>16&255]+it[a>>24&255]+"-"+it[t&255]+it[t>>8&255]+"-"+it[t>>16&15|64]+it[t>>24&255]+"-"+it[e&63|128]+it[e>>8&255]+"-"+it[e>>16&255]+it[e>>24&255]+it[s&255]+it[s>>8&255]+it[s>>16&255]+it[s>>24&255]).toLowerCase()}function O(a,t,e){return Math.max(t,Math.min(e,a))}function Pn(a,t){return(a%t+t)%t}function Ps(a,t,e){return(1-e)*a+e*t}function Be(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function lt(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class B{constructor(t=0,e=0){B.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,s=this.y,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6],this.y=i[1]*e+i[4]*s+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=O(this.x,t.x,e.x),this.y=O(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=O(this.x,t,e),this.y=O(this.y,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(O(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(O(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const s=Math.cos(e),i=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*s-r*i+t.x,this.y=n*i+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t=0,e=0,s=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=i}static slerpFlat(t,e,s,i,n,r,o){let l=s[i+0],h=s[i+1],c=s[i+2],u=s[i+3];const d=n[r+0],f=n[r+1],p=n[r+2],m=n[r+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==d||h!==f||c!==p){let y=1-o;const x=l*d+h*f+c*p+u*m,v=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){const z=Math.sqrt(w),M=Math.atan2(z,x*v);y=Math.sin(y*M)/z,o=Math.sin(o*M)/z}const b=o*v;if(l=l*y+d*b,h=h*y+f*b,c=c*y+p*b,u=u*y+m*b,y===1-o){const z=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=z,h*=z,c*=z,u*=z}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,i,n,r){const o=s[i],l=s[i+1],h=s[i+2],c=s[i+3],u=n[r],d=n[r+1],f=n[r+2],p=n[r+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,i){return this._x=t,this._y=e,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,i=t._y,n=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(s/2),c=o(i/2),u=o(n/2),d=l(s/2),f=l(i/2),p=l(n/2);switch(r){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,i=Math.sin(s);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],i=e[4],n=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=s+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(n-h)*f,this._z=(r-i)*f}else if(s>o&&s>u){const f=2*Math.sqrt(1+s-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(n+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-s-u);this._w=(n-h)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-s-o);this._w=(r-i)/f,this._x=(n+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(O(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const i=Math.min(1,e/s);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,i=t._y,n=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=s*c+r*o+i*h-n*l,this._y=i*c+r*l+n*o-s*h,this._z=n*c+r*h+s*l-i*o,this._w=r*c-s*o-i*l-n*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const s=this._x,i=this._y,n=this._z,r=this._w;let o=r*t._w+s*t._x+i*t._y+n*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=s,this._y=i,this._z=n,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*s+e*this._x,this._y=f*i+e*this._y,this._z=f*n+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=r*u+this._w*d,this._x=s*u+this._x*d,this._y=i*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),n=Math.sqrt(s);return this.set(i*Math.sin(t),i*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class g{constructor(t=0,e=0,s=0){g.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_i.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_i.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6]*i,this.y=n[1]*e+n[4]*s+n[7]*i,this.z=n[2]*e+n[5]*s+n[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=t.elements,r=1/(n[3]*e+n[7]*s+n[11]*i+n[15]);return this.x=(n[0]*e+n[4]*s+n[8]*i+n[12])*r,this.y=(n[1]*e+n[5]*s+n[9]*i+n[13])*r,this.z=(n[2]*e+n[6]*s+n[10]*i+n[14])*r,this}applyQuaternion(t){const e=this.x,s=this.y,i=this.z,n=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*i-o*s),c=2*(o*e-n*i),u=2*(n*s-r*e);return this.x=e+l*h+r*u-o*c,this.y=s+l*c+o*h-n*u,this.z=i+l*u+n*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,i=this.z,n=t.elements;return this.x=n[0]*e+n[4]*s+n[8]*i,this.y=n[1]*e+n[5]*s+n[9]*i,this.z=n[2]*e+n[6]*s+n[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=O(this.x,t.x,e.x),this.y=O(this.y,t.y,e.y),this.z=O(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=O(this.x,t,e),this.y=O(this.y,t,e),this.z=O(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(O(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,i=t.y,n=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-n*o,this.y=n*r-s*l,this.z=s*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Fs.copy(this).projectOnVector(t),this.sub(Fs)}reflect(t){return this.sub(Fs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(O(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,i=this.z-t.z;return e*e+s*s+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const i=Math.sin(e)*t;return this.x=i*Math.sin(s),this.y=Math.cos(e)*t,this.z=i*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fs=new g,_i=new Ut;class Pt{constructor(t,e,s,i,n,r,o,l,h){Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,o,l,h)}set(t,e,s,i,n,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=n,c[5]=l,c[6]=s,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],o=s[3],l=s[6],h=s[1],c=s[4],u=s[7],d=s[2],f=s[5],p=s[8],m=i[0],y=i[3],x=i[6],v=i[1],w=i[4],b=i[7],z=i[2],M=i[5],A=i[8];return n[0]=r*m+o*v+l*z,n[3]=r*y+o*w+l*M,n[6]=r*x+o*b+l*A,n[1]=h*m+c*v+u*z,n[4]=h*y+c*w+u*M,n[7]=h*x+c*b+u*A,n[2]=d*m+f*v+p*z,n[5]=d*y+f*w+p*M,n[8]=d*x+f*b+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-s*n*c+s*o*l+i*n*h-i*r*l}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*r-o*h,d=o*l-c*n,f=h*n-r*l,p=e*u+s*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=u*m,t[1]=(i*h-c*s)*m,t[2]=(o*s-i*r)*m,t[3]=d*m,t[4]=(c*e-i*l)*m,t[5]=(i*n-o*e)*m,t[6]=f*m,t[7]=(s*l-h*e)*m,t[8]=(r*e-s*n)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,i,n,r,o){const l=Math.cos(n),h=Math.sin(n);return this.set(s*l,s*h,-s*(l*r+h*o)+r+t,-i*h,i*l,-i*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Bs.makeScale(t,e)),this}rotate(t){return this.premultiply(Bs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<9;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bs=new Pt;function Fn(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ci(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}const Ti={};function ki(a){a in Ti||(Ti[a]=!0,console.warn(a))}const Pi=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fi=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bn(){const a={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(i,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===ks&&(i.r=Ft(i.r),i.g=Ft(i.g),i.b=Ft(i.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ks&&(i.r=ce(i.r),i.g=ce(i.g),i.b=ce(i.b))),i},workingToColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},colorSpaceToWorking:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ai:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,r){return i.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,n){return ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,n)},toWorkingColorSpace:function(i,n){return ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,n)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[Si]:{primaries:t,whitePoint:s,transfer:Ai,toXYZ:Pi,fromXYZ:Fi,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:s,transfer:ks,toXYZ:Pi,fromXYZ:Fi,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),a}const wt=Bn();function Ft(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ce(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let ue;class En{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{ue===void 0&&(ue=Ci("canvas")),ue.width=t.width,ue.height=t.height;const i=ue.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),s=ue}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ci("canvas");e.width=t.width,e.height=t.height;const s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const i=s.getImageData(0,0,t.width,t.height),n=i.data;for(let r=0;r<n.length;r++)n[r]=Ft(n[r]/255)*255;return s.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Ft(e[s]/255)*255):e[s]=Ft(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ln=0;class In{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ln++}),this.uuid=le(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?n.push(Es(i[r].image)):n.push(Es(i[r]))}else n=Es(i);s.url=n}return e||(t.images[this.uuid]=s),s}}function Es(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?En.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nn=0;const Ls=new g;class Bt extends je{constructor(t=Bt.DEFAULT_IMAGE,e=Bt.DEFAULT_MAPPING,s=1001,i=1001,n=1006,r=1008,o=1023,l=1009,h=Bt.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nn++}),this.uuid=le(),this.name="",this.source=new In(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=n,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ls).x}get height(){return this.source.getSize(Ls).y}get depth(){return this.source.getSize(Ls).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const s=t[e];if(s===void 0){console.warn(\`THREE.Texture.setValues(): parameter '\${e}' has value of undefined.\`);continue}const i=this[e];if(i===void 0){console.warn(\`THREE.Texture.setValues(): property '\${e}' does not exist.\`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=300,Bt.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,s=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,i){return this.x=t,this.y=e,this.z=s,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,s=this.y,i=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*i+r[12]*n,this.y=r[1]*e+r[5]*s+r[9]*i+r[13]*n,this.z=r[2]*e+r[6]*s+r[10]*i+r[14]*n,this.w=r[3]*e+r[7]*s+r[11]*i+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,i,n;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],y=l[6],x=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+y)<.1&&Math.abs(h+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(h+1)/2,b=(f+1)/2,z=(x+1)/2,M=(c+d)/4,A=(u+m)/4,S=(p+y)/4;return w>b&&w>z?w<.01?(s=0,i=.707106781,n=.707106781):(s=Math.sqrt(w),i=M/s,n=A/s):b>z?b<.01?(s=.707106781,i=0,n=.707106781):(i=Math.sqrt(b),s=M/i,n=S/i):z<.01?(s=.707106781,i=.707106781,n=0):(n=Math.sqrt(z),s=A/n,i=S/n),this.set(s,i,n,e),this}let v=Math.sqrt((y-p)*(y-p)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(y-p)/v,this.y=(u-m)/v,this.z=(d-c)/v,this.w=Math.acos((h+f+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=O(this.x,t.x,e.x),this.y=O(this.y,t.y,e.y),this.z=O(this.z,t.z,e.z),this.w=O(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=O(this.x,t,e),this.y=O(this.y,t,e),this.z=O(this.z,t,e),this.w=O(this.w,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(O(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qt{constructor(t=new g(1/0,1/0,1/0),e=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Mt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Mt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const s=Mt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const n=s.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=n.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mt):Mt.fromBufferAttribute(n,r),Mt.applyMatrix4(t.matrixWorld),this.expandByPoint(Mt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qe.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Qe.copy(s.boundingBox)),Qe.applyMatrix4(t.matrixWorld),this.union(Qe)}const i=t.children;for(let n=0,r=i.length;n<r;n++)this.expandByObject(i[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mt),Mt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ee),ts.subVectors(this.max,Ee),de.subVectors(t.a,Ee),pe.subVectors(t.b,Ee),me.subVectors(t.c,Ee),Jt.subVectors(pe,de),Ht.subVectors(me,pe),te.subVectors(de,me);let e=[0,-Jt.z,Jt.y,0,-Ht.z,Ht.y,0,-te.z,te.y,Jt.z,0,-Jt.x,Ht.z,0,-Ht.x,te.z,0,-te.x,-Jt.y,Jt.x,0,-Ht.y,Ht.x,0,-te.y,te.x,0];return!Is(e,de,pe,me,ts)||(e=[1,0,0,0,1,0,0,0,1],!Is(e,de,pe,me,ts))?!1:(es.crossVectors(Jt,Ht),e=[es.x,es.y,es.z],Is(e,de,pe,me,ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Et[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Et[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Et[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Et[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Et[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Et[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Et[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Et[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Et),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Et=[new g,new g,new g,new g,new g,new g,new g,new g],Mt=new g,Qe=new Qt,de=new g,pe=new g,me=new g,Jt=new g,Ht=new g,te=new g,Ee=new g,ts=new g,es=new g,ee=new g;function Is(a,t,e,s,i){for(let n=0,r=a.length-3;n<=r;n+=3){ee.fromArray(a,n);const o=i.x*Math.abs(ee.x)+i.y*Math.abs(ee.y)+i.z*Math.abs(ee.z),l=t.dot(ee),h=e.dot(ee),c=s.dot(ee);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Dn=new Qt,Le=new g,Ns=new g;class ss{constructor(t=new g,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const s=this.center;e!==void 0?s.copy(e):Dn.setFromPoints(t).getCenter(s);let i=0;for(let n=0,r=t.length;n<r;n++)i=Math.max(i,s.distanceToSquared(t[n]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Le.subVectors(t,this.center);const e=Le.lengthSq();if(e>this.radius*this.radius){const s=Math.sqrt(e),i=(s-this.radius)*.5;this.center.addScaledVector(Le,i/s),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ns.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Le.copy(t.center).add(Ns)),this.expandByPoint(Le.copy(t.center).sub(Ns))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Lt=new g,Ds=new g,is=new g,Zt=new g,Os=new g,ns=new g,Rs=new g;class On{constructor(t=new g,e=new g(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Lt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Lt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Lt.copy(this.origin).addScaledVector(this.direction,e),Lt.distanceToSquared(t))}distanceSqToSegment(t,e,s,i){Ds.copy(t).add(e).multiplyScalar(.5),is.copy(e).sub(t).normalize(),Zt.copy(this.origin).sub(Ds);const n=t.distanceTo(e)*.5,r=-this.direction.dot(is),o=Zt.dot(this.direction),l=-Zt.dot(is),h=Zt.lengthSq(),c=Math.abs(1-r*r);let u,d,f,p;if(c>0)if(u=r*l-o,d=r*o-l,p=n*c,u>=0)if(d>=-p)if(d<=p){const m=1/c;u*=m,d*=m,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+h}else d=n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d=-n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-r*n+o)),d=u>0?-n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-n,-l),n),f=d*(d+2*l)+h):(u=Math.max(0,-(r*n+o)),d=u>0?n:Math.min(Math.max(-n,-l),n),f=-u*u+d*(d+2*l)+h);else d=r>0?-n:n,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ds).addScaledVector(is,d),f}intersectSphere(t,e){Lt.subVectors(t.center,this.origin);const s=Lt.dot(this.direction),i=Lt.dot(Lt)-s*s,n=t.radius*t.radius;if(i>n)return null;const r=Math.sqrt(n-i),o=s-r,l=s+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){const s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,i,n,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(s=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(s=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(n=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(n=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),s>r||n>i||((n>s||isNaN(s))&&(s=n),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),s>l||o>i)||((o>s||s!==s)&&(s=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,e)}intersectsBox(t){return this.intersectBox(t,Lt)!==null}intersectTriangle(t,e,s,i,n){Os.subVectors(e,t),ns.subVectors(s,t),Rs.crossVectors(Os,ns);let r=this.direction.dot(Rs),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Zt.subVectors(this.origin,t);const l=o*this.direction.dot(ns.crossVectors(Zt,ns));if(l<0)return null;const h=o*this.direction.dot(Os.cross(Zt));if(h<0||l+h>r)return null;const c=-o*Zt.dot(Rs);return c<0?null:this.at(c/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y)}set(t,e,s,i,n,r,o,l,h,c,u,d,f,p,m,y){const x=this.elements;return x[0]=t,x[4]=e,x[8]=s,x[12]=i,x[1]=n,x[5]=r,x[9]=o,x[13]=l,x[2]=h,x[6]=c,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){const e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,s=t.elements,i=1/xe.setFromMatrixColumn(t,0).length(),n=1/xe.setFromMatrixColumn(t,1).length(),r=1/xe.setFromMatrixColumn(t,2).length();return e[0]=s[0]*i,e[1]=s[1]*i,e[2]=s[2]*i,e[3]=0,e[4]=s[4]*n,e[5]=s[5]*n,e[6]=s[6]*n,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,s=t.x,i=t.y,n=t.z,r=Math.cos(s),o=Math.sin(s),l=Math.cos(i),h=Math.sin(i),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-m*h,e[9]=-o*l,e[2]=m-d*h,e[6]=p+f*h,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d+m*o,e[4]=p*o-f,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=f*o-p,e[6]=m+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d-m*o,e[4]=-r*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*u,p=o*c,m=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+m,e[1]=l*u,e[5]=m*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){const d=r*l,f=r*h,p=o*l,m=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+m,e[5]=r*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rn,t,Vn)}lookAt(t,e,s){const i=this.elements;return ft.subVectors(t,e),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),Gt.crossVectors(s,ft),Gt.lengthSq()===0&&(Math.abs(s.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),Gt.crossVectors(s,ft)),Gt.normalize(),rs.crossVectors(ft,Gt),i[0]=Gt.x,i[4]=rs.x,i[8]=ft.x,i[1]=Gt.y,i[5]=rs.y,i[9]=ft.y,i[2]=Gt.z,i[6]=rs.z,i[10]=ft.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,i=e.elements,n=this.elements,r=s[0],o=s[4],l=s[8],h=s[12],c=s[1],u=s[5],d=s[9],f=s[13],p=s[2],m=s[6],y=s[10],x=s[14],v=s[3],w=s[7],b=s[11],z=s[15],M=i[0],A=i[4],S=i[8],_=i[12],P=i[1],T=i[5],I=i[9],N=i[13],V=i[2],R=i[6],J=i[10],j=i[14],ct=i[3],H=i[7],$=i[11],W=i[15];return n[0]=r*M+o*P+l*V+h*ct,n[4]=r*A+o*T+l*R+h*H,n[8]=r*S+o*I+l*J+h*$,n[12]=r*_+o*N+l*j+h*W,n[1]=c*M+u*P+d*V+f*ct,n[5]=c*A+u*T+d*R+f*H,n[9]=c*S+u*I+d*J+f*$,n[13]=c*_+u*N+d*j+f*W,n[2]=p*M+m*P+y*V+x*ct,n[6]=p*A+m*T+y*R+x*H,n[10]=p*S+m*I+y*J+x*$,n[14]=p*_+m*N+y*j+x*W,n[3]=v*M+w*P+b*V+z*ct,n[7]=v*A+w*T+b*R+z*H,n[11]=v*S+w*I+b*J+z*$,n[15]=v*_+w*N+b*j+z*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[4],i=t[8],n=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],y=t[11],x=t[15];return p*(+n*l*u-i*h*u-n*o*d+s*h*d+i*o*f-s*l*f)+m*(+e*l*f-e*h*d+n*r*d-i*r*f+i*h*c-n*l*c)+y*(+e*h*u-e*o*f-n*r*u+s*r*f+n*o*c-s*h*c)+x*(-i*o*c-e*l*u+e*o*d+i*r*u-s*r*d+s*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=s),this}invert(){const t=this.elements,e=t[0],s=t[1],i=t[2],n=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],y=t[14],x=t[15],v=u*y*h-m*d*h+m*l*f-o*y*f-u*l*x+o*d*x,w=p*d*h-c*y*h-p*l*f+r*y*f+c*l*x-r*d*x,b=c*m*h-p*u*h+p*o*f-r*m*f-c*o*x+r*u*x,z=p*u*l-c*m*l-p*o*d+r*m*d+c*o*y-r*u*y,M=e*v+s*w+i*b+n*z;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return t[0]=v*A,t[1]=(m*d*n-u*y*n-m*i*f+s*y*f+u*i*x-s*d*x)*A,t[2]=(o*y*n-m*l*n+m*i*h-s*y*h-o*i*x+s*l*x)*A,t[3]=(u*l*n-o*d*n-u*i*h+s*d*h+o*i*f-s*l*f)*A,t[4]=w*A,t[5]=(c*y*n-p*d*n+p*i*f-e*y*f-c*i*x+e*d*x)*A,t[6]=(p*l*n-r*y*n-p*i*h+e*y*h+r*i*x-e*l*x)*A,t[7]=(r*d*n-c*l*n+c*i*h-e*d*h-r*i*f+e*l*f)*A,t[8]=b*A,t[9]=(p*u*n-c*m*n-p*s*f+e*m*f+c*s*x-e*u*x)*A,t[10]=(r*m*n-p*o*n+p*s*h-e*m*h-r*s*x+e*o*x)*A,t[11]=(c*o*n-r*u*n-c*s*h+e*u*h+r*s*f-e*o*f)*A,t[12]=z*A,t[13]=(c*m*i-p*u*i+p*s*d-e*m*d-c*s*y+e*u*y)*A,t[14]=(p*o*i-r*m*i-p*s*l+e*m*l+r*s*y-e*o*y)*A,t[15]=(r*u*i-c*o*i+c*s*l-e*u*l-r*s*d+e*o*d)*A,this}scale(t){const e=this.elements,s=t.x,i=t.y,n=t.z;return e[0]*=s,e[4]*=i,e[8]*=n,e[1]*=s,e[5]*=i,e[9]*=n,e[2]*=s,e[6]*=i,e[10]*=n,e[3]*=s,e[7]*=i,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,i))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const s=Math.cos(e),i=Math.sin(e),n=1-s,r=t.x,o=t.y,l=t.z,h=n*r,c=n*o;return this.set(h*r+s,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+s,c*l-i*r,0,h*l-i*o,c*l+i*r,n*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,i,n,r){return this.set(1,s,n,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,s){const i=this.elements,n=e._x,r=e._y,o=e._z,l=e._w,h=n+n,c=r+r,u=o+o,d=n*h,f=n*c,p=n*u,m=r*c,y=r*u,x=o*u,v=l*h,w=l*c,b=l*u,z=s.x,M=s.y,A=s.z;return i[0]=(1-(m+x))*z,i[1]=(f+b)*z,i[2]=(p-w)*z,i[3]=0,i[4]=(f-b)*M,i[5]=(1-(d+x))*M,i[6]=(y+v)*M,i[7]=0,i[8]=(p+w)*A,i[9]=(y-v)*A,i[10]=(1-(d+m))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,s){const i=this.elements;let n=xe.set(i[0],i[1],i[2]).length();const r=xe.set(i[4],i[5],i[6]).length(),o=xe.set(i[8],i[9],i[10]).length();this.determinant()<0&&(n=-n),t.x=i[12],t.y=i[13],t.z=i[14],zt.copy(this);const h=1/n,c=1/r,u=1/o;return zt.elements[0]*=h,zt.elements[1]*=h,zt.elements[2]*=h,zt.elements[4]*=c,zt.elements[5]*=c,zt.elements[6]*=c,zt.elements[8]*=u,zt.elements[9]*=u,zt.elements[10]*=u,e.setFromRotationMatrix(zt),s.x=n,s.y=r,s.z=o,this}makePerspective(t,e,s,i,n,r,o=2e3,l=!1){const h=this.elements,c=2*n/(e-t),u=2*n/(s-i),d=(e+t)/(e-t),f=(s+i)/(s-i);let p,m;if(l)p=n/(r-n),m=r*n/(r-n);else if(o===2e3)p=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(o===2001)p=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,s,i,n,r,o=2e3,l=!1){const h=this.elements,c=2/(e-t),u=2/(s-i),d=-(e+t)/(e-t),f=-(s+i)/(s-i);let p,m;if(l)p=1/(r-n),m=r/(r-n);else if(o===2e3)p=-2/(r-n),m=-(r+n)/(r-n);else if(o===2001)p=-1/(r-n),m=-n/(r-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,s=t.elements;for(let i=0;i<16;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}}const xe=new g,zt=new nt,Rn=new g(0,0,0),Vn=new g(1,1,1),Gt=new g,rs=new g,ft=new g,Bi=new nt,Ei=new Ut;class ye{constructor(t=0,e=0,s=0,i=ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,i=this._order){return this._x=t,this._y=e,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){const i=t.elements,n=i[0],r=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(O(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-O(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(O(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-O(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(O(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-O(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Bi.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bi,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ei.setFromEuler(this),this.setFromQuaternion(Ei,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ye.DEFAULT_ORDER="XYZ";class qn{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wn=0;const Li=new g,ge=new Ut,It=new nt,os=new g,Ie=new g,Un=new g,Jn=new Ut,Ii=new g(1,0,0),Ni=new g(0,1,0),Di=new g(0,0,1),Oi={type:"added"},Hn={type:"removed"},ve={type:"childadded",child:null},Vs={type:"childremoved",child:null};class Ct extends je{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wn++}),this.uuid=le(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const t=new g,e=new ye,s=new Ut,i=new g(1,1,1);function n(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(n),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new Pt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ge.setFromAxisAngle(t,e),this.quaternion.multiply(ge),this}rotateOnWorldAxis(t,e){return ge.setFromAxisAngle(t,e),this.quaternion.premultiply(ge),this}rotateX(t){return this.rotateOnAxis(Ii,t)}rotateY(t){return this.rotateOnAxis(Ni,t)}rotateZ(t){return this.rotateOnAxis(Di,t)}translateOnAxis(t,e){return Li.copy(t).applyQuaternion(this.quaternion),this.position.add(Li.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ii,t)}translateY(t){return this.translateOnAxis(Ni,t)}translateZ(t){return this.translateOnAxis(Di,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(It.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?os.copy(t):os.set(t,e,s);const i=this.parent;this.updateWorldMatrix(!0,!1),Ie.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?It.lookAt(Ie,os,this.up):It.lookAt(os,Ie,this.up),this.quaternion.setFromRotationMatrix(It),i&&(It.extractRotation(i.matrixWorld),ge.setFromRotationMatrix(It),this.quaternion.premultiply(ge.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oi),ve.child=t,this.dispatchEvent(ve),ve.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hn),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),It.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),It.multiply(t.parent.matrixWorld)),t.applyMatrix4(It),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oi),ve.child=t,this.dispatchEvent(ve),ve.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,i=this.children.length;s<i;s++){const r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ie,t,Un),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ie,Jn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));i.material=o}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(n(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(s.geometries=o),l.length>0&&(s.materials=l),h.length>0&&(s.textures=h),c.length>0&&(s.images=c),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),f.length>0&&(s.animations=f),p.length>0&&(s.nodes=p)}return s.object=i,s;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){const i=t.children[s];this.add(i.clone())}return this}}Ct.DEFAULT_UP=new g(0,1,0),Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const St=new g,Nt=new g,qs=new g,Dt=new g,be=new g,we=new g,Ri=new g,Ws=new g,Us=new g,Js=new g,Hs=new fe,Zs=new fe,Gs=new fe;class At{constructor(t=new g,e=new g,s=new g){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,i){i.subVectors(s,e),St.subVectors(t,e),i.cross(St);const n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,e,s,i,n){St.subVectors(i,e),Nt.subVectors(s,e),qs.subVectors(t,e);const r=St.dot(St),o=St.dot(Nt),l=St.dot(qs),h=Nt.dot(Nt),c=Nt.dot(qs),u=r*h-o*o;if(u===0)return n.set(0,0,0),null;const d=1/u,f=(h*l-o*c)*d,p=(r*c-o*l)*d;return n.set(1-f-p,p,f)}static containsPoint(t,e,s,i){return this.getBarycoord(t,e,s,i,Dt)===null?!1:Dt.x>=0&&Dt.y>=0&&Dt.x+Dt.y<=1}static getInterpolation(t,e,s,i,n,r,o,l){return this.getBarycoord(t,e,s,i,Dt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Dt.x),l.addScaledVector(r,Dt.y),l.addScaledVector(o,Dt.z),l)}static getInterpolatedAttribute(t,e,s,i,n,r){return Hs.setScalar(0),Zs.setScalar(0),Gs.setScalar(0),Hs.fromBufferAttribute(t,e),Zs.fromBufferAttribute(t,s),Gs.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Hs,n.x),r.addScaledVector(Zs,n.y),r.addScaledVector(Gs,n.z),r}static isFrontFacing(t,e,s,i){return St.subVectors(s,e),Nt.subVectors(t,e),St.cross(Nt).dot(i)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,i){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,s,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return St.subVectors(this.c,this.b),Nt.subVectors(this.a,this.b),St.cross(Nt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return At.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return At.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,i,n){return At.getInterpolation(t,this.a,this.b,this.c,e,s,i,n)}containsPoint(t){return At.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return At.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const s=this.a,i=this.b,n=this.c;let r,o;be.subVectors(i,s),we.subVectors(n,s),Ws.subVectors(t,s);const l=be.dot(Ws),h=we.dot(Ws);if(l<=0&&h<=0)return e.copy(s);Us.subVectors(t,i);const c=be.dot(Us),u=we.dot(Us);if(c>=0&&u<=c)return e.copy(i);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(s).addScaledVector(be,r);Js.subVectors(t,n);const f=be.dot(Js),p=we.dot(Js);if(p>=0&&f<=p)return e.copy(n);const m=f*h-l*p;if(m<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(s).addScaledVector(we,o);const y=c*p-f*u;if(y<=0&&u-c>=0&&f-p>=0)return Ri.subVectors(n,i),o=(u-c)/(u-c+(f-p)),e.copy(i).addScaledVector(Ri,o);const x=1/(y+m+d);return r=m*x,o=d*x,e.copy(s).addScaledVector(be,r).addScaledVector(we,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xt={h:0,s:0,l:0},as={h:0,s:0,l:0};function Xs(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class hs{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,wt.colorSpaceToWorking(this,e),this}setRGB(t,e,s,i=wt.workingColorSpace){return this.r=t,this.g=e,this.b=s,wt.colorSpaceToWorking(this,i),this}setHSL(t,e,s,i=wt.workingColorSpace){if(t=Pn(t,1),e=O(e,0,1),s=O(s,0,1),e===0)this.r=this.g=this.b=s;else{const n=s<=.5?s*(1+e):s+e-s*e,r=2*s-n;this.r=Xs(r,n,t+1/3),this.g=Xs(r,n,t),this.b=Xs(r,n,t-1/3)}return wt.colorSpaceToWorking(this,i),this}setStyle(t,e=bt){function s(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let n;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(n=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return s(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\\#([A-Fa-f\\d]+)$/.exec(t)){const n=i[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bt){const s=Vi[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ft(t.r),this.g=Ft(t.g),this.b=Ft(t.b),this}copyLinearToSRGB(t){return this.r=ce(t.r),this.g=ce(t.g),this.b=ce(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bt){return wt.workingToColorSpace(rt.copy(this),t),Math.round(O(rt.r*255,0,255))*65536+Math.round(O(rt.g*255,0,255))*256+Math.round(O(rt.b*255,0,255))}getHexString(t=bt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=wt.workingColorSpace){wt.workingToColorSpace(rt.copy(this),e);const s=rt.r,i=rt.g,n=rt.b,r=Math.max(s,i,n),o=Math.min(s,i,n);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const u=r-o;switch(h=c<=.5?u/(r+o):u/(2-r-o),r){case s:l=(i-n)/u+(i<n?6:0);break;case i:l=(n-s)/u+2;break;case n:l=(s-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=wt.workingColorSpace){return wt.workingToColorSpace(rt.copy(this),e),t.r=rt.r,t.g=rt.g,t.b=rt.b,t}getStyle(t=bt){wt.workingToColorSpace(rt.copy(this),t);const e=rt.r,s=rt.g,i=rt.b;return t!==bt?\`color(\${t} \${e.toFixed(3)} \${s.toFixed(3)} \${i.toFixed(3)})\`:\`rgb(\${Math.round(e*255)},\${Math.round(s*255)},\${Math.round(i*255)})\`}offsetHSL(t,e,s){return this.getHSL(Xt),this.setHSL(Xt.h+t,Xt.s+e,Xt.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Xt),t.getHSL(as);const s=Ps(Xt.h,as.h,e),i=Ps(Xt.s,as.s,e),n=Ps(Xt.l,as.l,e);return this.setHSL(s,i,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,s=this.g,i=this.b,n=t.elements;return this.r=n[0]*e+n[3]*s+n[6]*i,this.g=n[1]*e+n[4]*s+n[7]*i,this.b=n[2]*e+n[5]*s+n[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rt=new hs;hs.NAMES=Vi;let Zn=0;class $s extends je{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zn++}),this.uuid=le(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hs(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const s=t[e];if(s===void 0){console.warn(\`THREE.Material: parameter '\${e}' has value of undefined.\`);continue}const i=this[e];if(i===void 0){console.warn(\`THREE.Material: '\${e}' is not a property of THREE.\${this.type}.\`);continue}i&&i.isColor?i.set(s):i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(s.blending=this.blending),this.side!==0&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==204&&(s.blendSrc=this.blendSrc),this.blendDst!==205&&(s.blendDst=this.blendDst),this.blendEquation!==100&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(s.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(n){const r=[];for(const o in n){const l=n[o];delete l.metadata,r.push(l)}return r}if(e){const n=i(t.textures),r=i(t.images);n.length>0&&(s.textures=n),r.length>0&&(s.images=r)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let s=null;if(e!==null){const i=e.length;s=new Array(i);for(let n=0;n!==i;++n)s[n]=e[n].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Gn extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new hs(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ye,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const K=new g,ls=new B;let Xn=0;class Q{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xn++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[t+i]=e.array[s+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)ls.fromBufferAttribute(this,e),ls.applyMatrix3(t),this.setXY(e,ls.x,ls.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.applyMatrix3(t),this.setXYZ(e,K.x,K.y,K.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.applyMatrix4(t),this.setXYZ(e,K.x,K.y,K.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.applyNormalMatrix(t),this.setXYZ(e,K.x,K.y,K.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)K.fromBufferAttribute(this,e),K.transformDirection(t),this.setXYZ(e,K.x,K.y,K.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=Be(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=lt(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Be(e,this.array)),e}setX(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Be(e,this.array)),e}setY(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Be(e,this.array)),e}setZ(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Be(e,this.array)),e}setW(t,e){return this.normalized&&(e=lt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,i){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array),i=lt(i,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this}setXYZW(t,e,s,i,n){return t*=this.itemSize,this.normalized&&(e=lt(e,this.array),s=lt(s,this.array),i=lt(i,this.array),n=lt(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class $n extends Q{constructor(t,e,s){super(new Uint16Array(t),e,s)}}class Yn extends Q{constructor(t,e,s){super(new Uint32Array(t),e,s)}}class Z extends Q{constructor(t,e,s){super(new Float32Array(t),e,s)}}let Kn=0;const yt=new nt,Ys=new Ct,Me=new g,dt=new Qt,Ne=new Qt,et=new g;class pt extends je{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kn++}),this.uuid=le(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fn(t)?Yn:$n)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const n=new Pt().getNormalMatrix(t);s.applyNormalMatrix(n),s.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yt.makeRotationFromQuaternion(t),this.applyMatrix4(yt),this}rotateX(t){return yt.makeRotationX(t),this.applyMatrix4(yt),this}rotateY(t){return yt.makeRotationY(t),this.applyMatrix4(yt),this}rotateZ(t){return yt.makeRotationZ(t),this.applyMatrix4(yt),this}translate(t,e,s){return yt.makeTranslation(t,e,s),this.applyMatrix4(yt),this}scale(t,e,s){return yt.makeScale(t,e,s),this.applyMatrix4(yt),this}lookAt(t){return Ys.lookAt(t),Ys.updateMatrix(),this.applyMatrix4(Ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Me).negate(),this.translate(Me.x,Me.y,Me.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const s=[];for(let i=0,n=t.length;i<n;i++){const r=t[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Z(s,3))}else{const s=Math.min(t.length,e.count);for(let i=0;i<s;i++){const n=t[i];e.setXYZ(i,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){const n=e[s];dt.setFromBufferAttribute(n),this.morphTargetsRelative?(et.addVectors(this.boundingBox.min,dt.min),this.boundingBox.expandByPoint(et),et.addVectors(this.boundingBox.max,dt.max),this.boundingBox.expandByPoint(et)):(this.boundingBox.expandByPoint(dt.min),this.boundingBox.expandByPoint(dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(t){const s=this.boundingSphere.center;if(dt.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const o=e[n];Ne.setFromBufferAttribute(o),this.morphTargetsRelative?(et.addVectors(dt.min,Ne.min),dt.expandByPoint(et),et.addVectors(dt.max,Ne.max),dt.expandByPoint(et)):(dt.expandByPoint(Ne.min),dt.expandByPoint(Ne.max))}dt.getCenter(s);let i=0;for(let n=0,r=t.count;n<r;n++)et.fromBufferAttribute(t,n),i=Math.max(i,s.distanceToSquared(et));if(e)for(let n=0,r=e.length;n<r;n++){const o=e[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)et.fromBufferAttribute(o,h),l&&(Me.fromBufferAttribute(t,h),et.add(Me)),i=Math.max(i,s.distanceToSquared(et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.position,i=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Q(new Float32Array(4*s.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<s.count;S++)o[S]=new g,l[S]=new g;const h=new g,c=new g,u=new g,d=new B,f=new B,p=new B,m=new g,y=new g;function x(S,_,P){h.fromBufferAttribute(s,S),c.fromBufferAttribute(s,_),u.fromBufferAttribute(s,P),d.fromBufferAttribute(n,S),f.fromBufferAttribute(n,_),p.fromBufferAttribute(n,P),c.sub(h),u.sub(h),f.sub(d),p.sub(d);const T=1/(f.x*p.y-p.x*f.y);isFinite(T)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(T),y.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(T),o[S].add(m),o[_].add(m),o[P].add(m),l[S].add(y),l[_].add(y),l[P].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,_=v.length;S<_;++S){const P=v[S],T=P.start,I=P.count;for(let N=T,V=T+I;N<V;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const w=new g,b=new g,z=new g,M=new g;function A(S){z.fromBufferAttribute(i,S),M.copy(z);const _=o[S];w.copy(_),w.sub(z.multiplyScalar(z.dot(_))).normalize(),b.crossVectors(M,_);const T=b.dot(l[S])<0?-1:1;r.setXYZW(S,w.x,w.y,w.z,T)}for(let S=0,_=v.length;S<_;++S){const P=v[S],T=P.start,I=P.count;for(let N=T,V=T+I;N<V;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Q(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,f=s.count;d<f;d++)s.setXYZ(d,0,0,0);const i=new g,n=new g,r=new g,o=new g,l=new g,h=new g,c=new g,u=new g;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),m=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,p),n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),c.subVectors(r,n),u.subVectors(i,n),c.cross(u),o.fromBufferAttribute(s,p),l.fromBufferAttribute(s,m),h.fromBufferAttribute(s,y),o.add(c),l.add(c),h.add(c),s.setXYZ(p,o.x,o.y,o.z),s.setXYZ(m,l.x,l.y,l.z),s.setXYZ(y,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,n),u.subVectors(i,n),c.cross(u),s.setXYZ(d+0,c.x,c.y,c.z),s.setXYZ(d+1,c.x,c.y,c.z),s.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)et.fromBufferAttribute(t,e),et.normalize(),t.setXYZ(e,et.x,et.y,et.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let f=0,p=0;for(let m=0,y=l.length;m<y;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*c;for(let x=0;x<c;x++)d[p++]=h[f++]}return new Q(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pt,s=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,s);e.setAttribute(o,h)}const n=this.morphAttributes;for(const o in n){const l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,s);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const s=this.attributes;for(const l in s){const h=s[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let n=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const n=t.morphAttributes;for(const h in n){const c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qi=new nt,se=new On,cs=new ss,Wi=new g,us=new g,fs=new g,ds=new g,Ks=new g,ps=new g,Ui=new g,ms=new g;class ze extends Ct{constructor(t=new pt,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){const s=this.geometry,i=s.attributes.position,n=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(n&&o){ps.set(0,0,0);for(let l=0,h=n.length;l<h;l++){const c=o[l],u=n[l];c!==0&&(Ks.fromBufferAttribute(u,t),r?ps.addScaledVector(Ks,c):ps.addScaledVector(Ks.sub(e),c))}e.add(ps)}return e}raycast(t,e){const s=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cs.copy(s.boundingSphere),cs.applyMatrix4(n),se.copy(t.ray).recast(t.near),!(cs.containsPoint(se.origin)===!1&&(se.intersectSphere(cs,Wi)===null||se.origin.distanceToSquared(Wi)>(t.far-t.near)**2))&&(qi.copy(n).invert(),se.copy(t.ray).applyMatrix4(qi),!(s.boundingBox!==null&&se.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,se)))}_computeIntersections(t,e,s){let i;const n=this.geometry,r=this.material,o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv1,u=n.attributes.normal,d=n.groups,f=n.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],x=r[y.materialIndex],v=Math.max(y.start,f.start),w=Math.min(o.count,Math.min(y.start+y.count,f.start+f.count));for(let b=v,z=w;b<z;b+=3){const M=o.getX(b),A=o.getX(b+1),S=o.getX(b+2);i=xs(this,x,t,s,h,c,u,M,A,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let y=p,x=m;y<x;y+=3){const v=o.getX(y),w=o.getX(y+1),b=o.getX(y+2);i=xs(this,r,t,s,h,c,u,v,w,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){const y=d[p],x=r[y.materialIndex],v=Math.max(y.start,f.start),w=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let b=v,z=w;b<z;b+=3){const M=b,A=b+1,S=b+2;i=xs(this,x,t,s,h,c,u,M,A,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let y=p,x=m;y<x;y+=3){const v=y,w=y+1,b=y+2;i=xs(this,r,t,s,h,c,u,v,w,b),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}}function jn(a,t,e,s,i,n,r,o){let l;if(t.side===1?l=s.intersectTriangle(r,n,i,!0,o):l=s.intersectTriangle(i,n,r,t.side===0,o),l===null)return null;ms.copy(o),ms.applyMatrix4(a.matrixWorld);const h=e.ray.origin.distanceTo(ms);return h<e.near||h>e.far?null:{distance:h,point:ms.clone(),object:a}}function xs(a,t,e,s,i,n,r,o,l,h){a.getVertexPosition(o,us),a.getVertexPosition(l,fs),a.getVertexPosition(h,ds);const c=jn(a,t,e,s,us,fs,ds,Ui);if(c){const u=new g;At.getBarycoord(Ui,us,fs,ds,u),i&&(c.uv=At.getInterpolatedAttribute(i,o,l,h,u,new B)),n&&(c.uv1=At.getInterpolatedAttribute(n,o,l,h,u,new B)),r&&(c.normal=At.getInterpolatedAttribute(r,o,l,h,u,new g),c.normal.dot(s.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new g,materialIndex:0};At.getNormal(us,fs,ds,d.normal),c.face=d,c.barycoord=u}return c}class ie extends pt{constructor(t=1,e=1,s=1,i=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:i,heightSegments:n,depthSegments:r};const o=this;i=Math.floor(i),n=Math.floor(n),r=Math.floor(r);const l=[],h=[],c=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,s,e,t,r,n,0),p("z","y","x",1,-1,s,e,-t,r,n,1),p("x","z","y",1,1,t,s,e,i,r,2),p("x","z","y",1,-1,t,s,-e,i,r,3),p("x","y","z",1,-1,t,e,s,i,n,4),p("x","y","z",-1,-1,t,e,-s,i,n,5),this.setIndex(l),this.setAttribute("position",new Z(h,3)),this.setAttribute("normal",new Z(c,3)),this.setAttribute("uv",new Z(u,2));function p(m,y,x,v,w,b,z,M,A,S,_){const P=b/A,T=z/S,I=b/2,N=z/2,V=M/2,R=A+1,J=S+1;let j=0,ct=0;const H=new g;for(let $=0;$<J;$++){const W=$*T-N;for(let ht=0;ht<R;ht++){const ot=ht*P-I;H[m]=ot*v,H[y]=W*w,H[x]=V,h.push(H.x,H.y,H.z),H[m]=0,H[y]=0,H[x]=M>0?1:-1,c.push(H.x,H.y,H.z),u.push(ht/A),u.push(1-$/S),j+=1}}for(let $=0;$<S;$++)for(let W=0;W<A;W++){const ht=d+W+R*$,ot=d+W+R*($+1),Rt=d+(W+1)+R*($+1),_t=d+(W+1)+R*$;l.push(ht,ot,_t),l.push(ot,Rt,_t),ct+=6}o.addGroup(f,ct,_),f+=ct,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $t extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Qn extends Bt{constructor(t=null,e=1,s=1,i,n,r,o,l,h=1003,c=1003,u,d){super(null,r,o,l,h,c,i,n,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class js extends Q{constructor(t,e,s,i=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Se=new nt,Ji=new nt,ys=[],Hi=new Qt,tr=new nt,De=new ze,Oe=new ss;class Zi extends ze{constructor(t,e,s){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<s;i++)this.setMatrixAt(i,tr)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,Se),Hi.copy(t.boundingBox).applyMatrix4(Se),this.boundingBox.union(Hi)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,Se),Oe.copy(t.boundingSphere).applyMatrix4(Se),this.boundingSphere.union(Oe)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const s=e.morphTargetInfluences,i=this.morphTexture.source.data.data,n=s.length+1,r=t*n+1;for(let o=0;o<s.length;o++)s[o]=i[r+o]}raycast(t,e){const s=this.matrixWorld,i=this.count;if(De.geometry=this.geometry,De.material=this.material,De.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oe.copy(this.boundingSphere),Oe.applyMatrix4(s),t.ray.intersectsSphere(Oe)!==!1))for(let n=0;n<i;n++){this.getMatrixAt(n,Se),Ji.multiplyMatrices(s,Se),De.matrixWorld=Ji,De.raycast(t,ys);for(let r=0,o=ys.length;r<o;r++){const l=ys[r];l.instanceId=n,l.object=this,e.push(l)}ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const s=e.morphTargetInfluences,i=s.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(i*this.count),i,this.count,1028,1015));const n=this.morphTexture.source.data.data;let r=0;for(let h=0;h<s.length;h++)r+=s[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;n[l]=o,n.set(s,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}class er extends Bt{constructor(t,e,s,i,n,r,o,l,h){super(t,e,s,i,n,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gs extends pt{constructor(t=1,e=1,s=1,i=32,n=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),n=Math.floor(n);const c=[],u=[],d=[],f=[];let p=0;const m=[],y=s/2;let x=0;v(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new Z(u,3)),this.setAttribute("normal",new Z(d,3)),this.setAttribute("uv",new Z(f,2));function v(){const b=new g,z=new g;let M=0;const A=(e-t)/s;for(let S=0;S<=n;S++){const _=[],P=S/n,T=P*(e-t)+t;for(let I=0;I<=i;I++){const N=I/i,V=N*l+o,R=Math.sin(V),J=Math.cos(V);z.x=T*R,z.y=-P*s+y,z.z=T*J,u.push(z.x,z.y,z.z),b.set(R,A,J).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-P),_.push(p++)}m.push(_)}for(let S=0;S<i;S++)for(let _=0;_<n;_++){const P=m[_][S],T=m[_+1][S],I=m[_+1][S+1],N=m[_][S+1];(t>0||_!==0)&&(c.push(P,T,N),M+=3),(e>0||_!==n-1)&&(c.push(T,I,N),M+=3)}h.addGroup(x,M,0),x+=M}function w(b){const z=p,M=new B,A=new g;let S=0;const _=b===!0?t:e,P=b===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,y*P,0),d.push(0,P,0),f.push(.5,.5),p++;const T=p;for(let I=0;I<=i;I++){const V=I/i*l+o,R=Math.cos(V),J=Math.sin(V);A.x=_*J,A.y=y*P,A.z=_*R,u.push(A.x,A.y,A.z),d.push(0,P,0),M.x=R*.5+.5,M.y=J*.5*P+.5,f.push(M.x,M.y),p++}for(let I=0;I<i;I++){const N=z+I,V=T+I;b===!0?c.push(V,V+1,N):c.push(V+1,V,N),S+=3}h.addGroup(x,S,b===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tt{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let s,i=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),n+=s.distanceTo(i),e.push(n),i=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const s=this.getLengths();let i=0;const n=s.length;let r;e?r=e:r=t*s[n-1];let o=0,l=n-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=s[i]-r,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,s[i]===r)return i/(n-1);const c=s[i],d=s[i+1]-c,f=(r-c)/d;return(i+f)/(n-1)}getTangent(t,e){let i=t-1e-4,n=t+1e-4;i<0&&(i=0),n>1&&(n=1);const r=this.getPoint(i),o=this.getPoint(n),l=e||(r.isVector2?new B:new g);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){const s=new g,i=[],n=[],r=[],o=new g,l=new nt;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new g)}n[0]=new g,r[0]=new g;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,s.set(1,0,0)),u<=h&&(h=u,s.set(0,1,0)),d<=h&&s.set(0,0,1),o.crossVectors(i[0],s).normalize(),n[0].crossVectors(i[0],o),r[0].crossVectors(i[0],n[0]);for(let f=1;f<=t;f++){if(n[f]=n[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(O(i[f-1].dot(i[f]),-1,1));n[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(i[f],n[f])}if(e===!0){let f=Math.acos(O(n[0].dot(n[t]),-1,1));f/=t,i[0].dot(o.crossVectors(n[0],n[t]))>0&&(f=-f);for(let p=1;p<=t;p++)n[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],n[p])}return{tangents:i,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qs extends Tt{constructor(t=0,e=0,s=1,i=1,n=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=i,this.aStartAngle=n,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new B){const s=e,i=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const r=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=i;for(;n>i;)n-=i;n<Number.EPSILON&&(r?n=0:n=i),this.aClockwise===!0&&!r&&(n===i?n=-i:n=n-i);const o=this.aStartAngle+t*n;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return s.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sr extends Qs{constructor(t,e,s,i,n,r){super(t,e,s,s,i,n,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ti(){let a=0,t=0,e=0,s=0;function i(n,r,o,l){a=n,t=o,e=-3*n+3*r-2*o-l,s=2*n-2*r+o+l}return{initCatmullRom:function(n,r,o,l,h){i(r,o,h*(o-n),h*(l-r))},initNonuniformCatmullRom:function(n,r,o,l,h,c,u){let d=(r-n)/h-(o-n)/(h+c)+(o-r)/c,f=(o-r)/c-(l-r)/(c+u)+(l-o)/u;d*=c,f*=c,i(r,o,d,f)},calc:function(n){const r=n*n,o=r*n;return a+t*n+e*r+s*o}}}const vs=new g,ei=new ti,si=new ti,ii=new ti;class bs extends Tt{constructor(t=[],e=!1,s="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=i}getPoint(t,e=new g){const s=e,i=this.points,n=i.length,r=(n-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%n]:(vs.subVectors(i[0],i[1]).add(i[0]),h=vs);const u=i[o%n],d=i[(o+1)%n];if(this.closed||o+2<n?c=i[(o+2)%n]:(vs.subVectors(i[n-1],i[n-2]).add(i[n-1]),c=vs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(c),f);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),ei.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,m,y),si.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,m,y),ii.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,m,y)}else this.curveType==="catmullrom"&&(ei.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),si.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),ii.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return s.set(ei.calc(l),si.calc(l),ii.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new g().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gi(a,t,e,s,i){const n=(s-t)*.5,r=(i-e)*.5,o=a*a,l=a*o;return(2*e-2*s+n+r)*l+(-3*e+3*s-2*n-r)*o+n*a+e}function ir(a,t){const e=1-a;return e*e*t}function nr(a,t){return 2*(1-a)*a*t}function rr(a,t){return a*a*t}function Re(a,t,e,s){return ir(a,t)+nr(a,e)+rr(a,s)}function or(a,t){const e=1-a;return e*e*e*t}function ar(a,t){const e=1-a;return 3*e*e*a*t}function hr(a,t){return 3*(1-a)*a*a*t}function lr(a,t){return a*a*a*t}function Ve(a,t,e,s,i){return or(a,t)+ar(a,e)+hr(a,s)+lr(a,i)}class Xi extends Tt{constructor(t=new B,e=new B,s=new B,i=new B){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new B){const s=e,i=this.v0,n=this.v1,r=this.v2,o=this.v3;return s.set(Ve(t,i.x,n.x,r.x,o.x),Ve(t,i.y,n.y,r.y,o.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cr extends Tt{constructor(t=new g,e=new g,s=new g,i=new g){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new g){const s=e,i=this.v0,n=this.v1,r=this.v2,o=this.v3;return s.set(Ve(t,i.x,n.x,r.x,o.x),Ve(t,i.y,n.y,r.y,o.y),Ve(t,i.z,n.z,r.z,o.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $i extends Tt{constructor(t=new B,e=new B){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new B){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ur extends Tt{constructor(t=new g,e=new g){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new g){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new g){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yi extends Tt{constructor(t=new B,e=new B,s=new B){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new B){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(Re(t,i.x,n.x,r.x),Re(t,i.y,n.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ki extends Tt{constructor(t=new g,e=new g,s=new g){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new g){const s=e,i=this.v0,n=this.v1,r=this.v2;return s.set(Re(t,i.x,n.x,r.x),Re(t,i.y,n.y,r.y),Re(t,i.z,n.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ji extends Tt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new B){const s=e,i=this.points,n=(i.length-1)*t,r=Math.floor(n),o=n-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return s.set(Gi(o,l.x,h.x,c.x,u.x),Gi(o,l.y,h.y,c.y,u.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const i=t.points[e];this.points.push(new B().fromArray(i))}return this}}var ws=Object.freeze({__proto__:null,ArcCurve:sr,CatmullRomCurve3:bs,CubicBezierCurve:Xi,CubicBezierCurve3:cr,EllipseCurve:Qs,LineCurve:$i,LineCurve3:ur,QuadraticBezierCurve:Yi,QuadraticBezierCurve3:Ki,SplineCurve:ji});class fr extends Tt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ws[s](e,t))}return this}getPoint(t,e){const s=t*this.getLength(),i=this.getCurveLengths();let n=0;for(;n<i.length;){if(i[n]>=s){const r=i[n]-s,o=this.curves[n],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,e)}n++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let s=0,i=this.curves.length;s<i;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let s;for(let i=0,n=this.curves;i<n.length;i++){const r=n[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];s&&s.equals(c)||(e.push(c),s=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const i=t.curves[e];this.curves.push(new ws[i.type]().fromJSON(i))}return this}}class Qi extends fr{constructor(t){super(),this.type="Path",this.currentPoint=new B,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const s=new $i(this.currentPoint.clone(),new B(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,i){const n=new Yi(this.currentPoint.clone(),new B(t,e),new B(s,i));return this.curves.push(n),this.currentPoint.set(s,i),this}bezierCurveTo(t,e,s,i,n,r){const o=new Xi(this.currentPoint.clone(),new B(t,e),new B(s,i),new B(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),s=new ji(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,i,n,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,s,i,n,r),this}absarc(t,e,s,i,n,r){return this.absellipse(t,e,s,s,i,n,r),this}ellipse(t,e,s,i,n,r,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,s,i,n,r,o,l),this}absellipse(t,e,s,i,n,r,o,l){const h=new Qs(t,e,s,i,n,r,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ms extends Qi{constructor(t){super(t),this.uuid=le(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let s=0,i=this.holes.length;s<i;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const i=t.holes[e];this.holes.push(new Qi().fromJSON(i))}return this}}function dr(a,t,e=2){const s=t&&t.length,i=s?t[0]*e:a.length;let n=tn(a,0,i,e,!0);const r=[];if(!n||n.next===n.prev)return r;let o,l,h;if(s&&(n=gr(a,t,n,e)),a.length>80*e){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=a[d],p=a[d+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return qe(n,r,e,o,l,h,0),r}function tn(a,t,e,s,i){let n;if(i===kr(a,t,e,s)>0)for(let r=t;r<e;r+=s)n=rn(r/s|0,a[r],a[r+1],n);else for(let r=e-s;r>=t;r-=s)n=rn(r/s|0,a[r],a[r+1],n);return n&&Ae(n,n.next)&&(Je(n),n=n.next),n}function ne(a,t){if(!a)return a;t||(t=a);let e=a,s;do if(s=!1,!e.steiner&&(Ae(e,e.next)||X(e.prev,e,e.next)===0)){if(Je(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function qe(a,t,e,s,i,n,r){if(!a)return;!r&&n&&zr(a,s,i,n);let o=a;for(;a.prev!==a.next;){const l=a.prev,h=a.next;if(n?mr(a,s,i,n):pr(a)){t.push(l.i,a.i,h.i),Je(a),a=h.next,o=h.next;continue}if(a=h,a===o){r?r===1?(a=xr(ne(a),t),qe(a,t,e,s,i,n,2)):r===2&&yr(a,t,e,s,i,n):qe(ne(a),t,e,s,i,n,1);break}}}function pr(a){const t=a.prev,e=a,s=a.next;if(X(t,e,s)>=0)return!1;const i=t.x,n=e.x,r=s.x,o=t.y,l=e.y,h=s.y,c=Math.min(i,n,r),u=Math.min(o,l,h),d=Math.max(i,n,r),f=Math.max(o,l,h);let p=s.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&We(i,o,n,l,r,h,p.x,p.y)&&X(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mr(a,t,e,s){const i=a.prev,n=a,r=a.next;if(X(i,n,r)>=0)return!1;const o=i.x,l=n.x,h=r.x,c=i.y,u=n.y,d=r.y,f=Math.min(o,l,h),p=Math.min(c,u,d),m=Math.max(o,l,h),y=Math.max(c,u,d),x=ni(f,p,t,e,s),v=ni(m,y,t,e,s);let w=a.prevZ,b=a.nextZ;for(;w&&w.z>=x&&b&&b.z<=v;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==i&&w!==r&&We(o,c,l,u,h,d,w.x,w.y)&&X(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=m&&b.y>=p&&b.y<=y&&b!==i&&b!==r&&We(o,c,l,u,h,d,b.x,b.y)&&X(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=m&&w.y>=p&&w.y<=y&&w!==i&&w!==r&&We(o,c,l,u,h,d,w.x,w.y)&&X(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=y&&b!==i&&b!==r&&We(o,c,l,u,h,d,b.x,b.y)&&X(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xr(a,t){let e=a;do{const s=e.prev,i=e.next.next;!Ae(s,i)&&sn(s,e,e.next,i)&&Ue(s,i)&&Ue(i,s)&&(t.push(s.i,e.i,i.i),Je(e),Je(e.next),e=a=i),e=e.next}while(e!==a);return ne(e)}function yr(a,t,e,s,i,n){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&_r(r,o)){let l=nn(r,o);r=ne(r,r.next),l=ne(l,l.next),qe(r,t,e,s,i,n,0),qe(l,t,e,s,i,n,0);return}o=o.next}r=r.next}while(r!==a)}function gr(a,t,e,s){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n]*s,l=n<r-1?t[n+1]*s:a.length,h=tn(a,o,l,s,!1);h===h.next&&(h.steiner=!0),i.push(Ar(h))}i.sort(vr);for(let n=0;n<i.length;n++)e=br(i[n],e);return e}function vr(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){const s=(a.next.y-a.y)/(a.next.x-a.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=s-i}return e}function br(a,t){const e=wr(a,t);if(!e)return t;const s=nn(e,a);return ne(s,s.next),ne(e,e.next)}function wr(a,t){let e=t;const s=a.x,i=a.y;let n=-1/0,r;if(Ae(a,e))return e;do{if(Ae(a,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,r=e.x<e.next.x?e:e.next,u===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,h=r.y;let c=1/0;e=r;do{if(s>=e.x&&e.x>=l&&s!==e.x&&en(i<h?s:n,i,l,h,i<h?n:s,i,e.x,e.y)){const u=Math.abs(i-e.y)/(s-e.x);Ue(e,a)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&Mr(r,e)))&&(r=e,c=u)}e=e.next}while(e!==o);return r}function Mr(a,t){return X(a.prev,a,t.prev)<0&&X(t.next,a,a.next)<0}function zr(a,t,e,s){let i=a;do i.z===0&&(i.z=ni(i.x,i.y,t,e,s)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,Sr(i)}function Sr(a){let t,e=1;do{let s=a,i;a=null;let n=null;for(t=0;s;){t++;let r=s,o=0;for(let h=0;h<e&&(o++,r=r.nextZ,!!r);h++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||s.z<=r.z)?(i=s,s=s.nextZ,o--):(i=r,r=r.nextZ,l--),n?n.nextZ=i:a=i,i.prevZ=n,n=i;s=r}n.nextZ=null,e*=2}while(t>1);return a}function ni(a,t,e,s,i){return a=(a-e)*i|0,t=(t-s)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Ar(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function en(a,t,e,s,i,n,r,o){return(i-r)*(t-o)>=(a-r)*(n-o)&&(a-r)*(s-o)>=(e-r)*(t-o)&&(e-r)*(n-o)>=(i-r)*(s-o)}function We(a,t,e,s,i,n,r,o){return!(a===r&&t===o)&&en(a,t,e,s,i,n,r,o)}function _r(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!Cr(a,t)&&(Ue(a,t)&&Ue(t,a)&&Tr(a,t)&&(X(a.prev,a,t.prev)||X(a,t.prev,t))||Ae(a,t)&&X(a.prev,a,a.next)>0&&X(t.prev,t,t.next)>0)}function X(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function Ae(a,t){return a.x===t.x&&a.y===t.y}function sn(a,t,e,s){const i=Ss(X(a,t,e)),n=Ss(X(a,t,s)),r=Ss(X(e,s,a)),o=Ss(X(e,s,t));return!!(i!==n&&r!==o||i===0&&zs(a,e,t)||n===0&&zs(a,s,t)||r===0&&zs(e,a,s)||o===0&&zs(e,t,s))}function zs(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function Ss(a){return a>0?1:a<0?-1:0}function Cr(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&sn(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function Ue(a,t){return X(a.prev,a,a.next)<0?X(a,t,a.next)>=0&&X(a,a.prev,t)>=0:X(a,t,a.prev)<0||X(a,a.next,t)<0}function Tr(a,t){let e=a,s=!1;const i=(a.x+t.x)/2,n=(a.y+t.y)/2;do e.y>n!=e.next.y>n&&e.next.y!==e.y&&i<(e.next.x-e.x)*(n-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==a);return s}function nn(a,t){const e=ri(a.i,a.x,a.y),s=ri(t.i,t.x,t.y),i=a.next,n=t.prev;return a.next=t,t.prev=a,e.next=i,i.prev=e,s.next=e,e.prev=s,n.next=s,s.prev=n,s}function rn(a,t,e,s){const i=ri(a,t,e);return s?(i.next=s.next,i.prev=s,s.next.prev=i,s.next=i):(i.prev=i,i.next=i),i}function Je(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function ri(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kr(a,t,e,s){let i=0;for(let n=t,r=e-s;n<e;n+=s)i+=(a[r]-a[n])*(a[n+1]+a[r+1]),r=n;return i}class Pr{static triangulate(t,e,s=2){return dr(t,e,s)}}class _e{static area(t){const e=t.length;let s=0;for(let i=e-1,n=0;n<e;i=n++)s+=t[i].x*t[n].y-t[n].x*t[i].y;return s*.5}static isClockWise(t){return _e.area(t)<0}static triangulateShape(t,e){const s=[],i=[],n=[];on(t),an(s,t);let r=t.length;e.forEach(on);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,an(s,e[l]);const o=Pr.triangulate(s,i);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}}function on(a){const t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function an(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}class oi extends pt{constructor(t=new Ms([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const s=this,i=[],n=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];r(h)}this.setAttribute("position",new Z(i,3)),this.setAttribute("uv",new Z(n,2)),this.computeVertexNormals();function r(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Fr;let w,b=!1,z,M,A,S;x&&(w=x.getSpacedPoints(c),b=!0,d=!1,z=x.computeFrenetFrames(c,!1),M=new g,A=new g,S=new g),d||(y=0,f=0,p=0,m=0);const _=o.extractPoints(h);let P=_.shape;const T=_.holes;if(!_e.isClockWise(P)){P=P.reverse();for(let C=0,k=T.length;C<k;C++){const F=T[C];_e.isClockWise(F)&&(T[C]=F.reverse())}}function N(C){const F=10000000000000001e-36;let L=C[0];for(let E=1;E<=C.length;E++){const q=E%C.length,D=C[q],G=D.x-L.x,Y=D.y-L.y,tt=G*G+Y*Y,mt=Math.max(Math.abs(D.x),Math.abs(D.y),Math.abs(L.x),Math.abs(L.y)),ae=F*mt*mt;if(tt<=ae){C.splice(q,1),E--;continue}L=D}}N(P),T.forEach(N);const V=T.length,R=P;for(let C=0;C<V;C++){const k=T[C];P=P.concat(k)}function J(C,k,F){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(k,F)}const j=P.length;function ct(C,k,F){let L,E,q;const D=C.x-k.x,G=C.y-k.y,Y=F.x-C.x,tt=F.y-C.y,mt=D*D+G*G,ae=D*tt-G*Y;if(Math.abs(ae)>Number.EPSILON){const xt=Math.sqrt(mt),An=Math.sqrt(Y*Y+tt*tt),_n=k.x-G/xt,Cn=k.y+D/xt,So=F.x-tt/An,Ao=F.y+Y/An,Tn=((So-_n)*tt-(Ao-Cn)*Y)/(D*tt-G*Y);L=_n+D*Tn-C.x,E=Cn+G*Tn-C.y;const kn=L*L+E*E;if(kn<=2)return new B(L,E);q=Math.sqrt(kn/2)}else{let xt=!1;D>Number.EPSILON?Y>Number.EPSILON&&(xt=!0):D<-Number.EPSILON?Y<-Number.EPSILON&&(xt=!0):Math.sign(G)===Math.sign(tt)&&(xt=!0),xt?(L=-G,E=D,q=Math.sqrt(mt)):(L=D,E=G,q=Math.sqrt(mt/2))}return new B(L/q,E/q)}const H=[];for(let C=0,k=R.length,F=k-1,L=C+1;C<k;C++,F++,L++)F===k&&(F=0),L===k&&(L=0),H[C]=ct(R[C],R[F],R[L]);const $=[];let W,ht=H.concat();for(let C=0,k=V;C<k;C++){const F=T[C];W=[];for(let L=0,E=F.length,q=E-1,D=L+1;L<E;L++,q++,D++)q===E&&(q=0),D===E&&(D=0),W[L]=ct(F[L],F[q],F[D]);$.push(W),ht=ht.concat(W)}let ot;if(y===0)ot=_e.triangulateShape(R,T);else{const C=[],k=[];for(let F=0;F<y;F++){const L=F/y,E=f*Math.cos(L*Math.PI/2),q=p*Math.sin(L*Math.PI/2)+m;for(let D=0,G=R.length;D<G;D++){const Y=J(R[D],H[D],q);ut(Y.x,Y.y,-E),L===0&&C.push(Y)}for(let D=0,G=V;D<G;D++){const Y=T[D];W=$[D];const tt=[];for(let mt=0,ae=Y.length;mt<ae;mt++){const xt=J(Y[mt],W[mt],q);ut(xt.x,xt.y,-E),L===0&&tt.push(xt)}L===0&&k.push(tt)}}ot=_e.triangulateShape(C,k)}const Rt=ot.length,_t=p+m;for(let C=0;C<j;C++){const k=d?J(P[C],ht[C],_t):P[C];b?(A.copy(z.normals[0]).multiplyScalar(k.x),M.copy(z.binormals[0]).multiplyScalar(k.y),S.copy(w[0]).add(A).add(M),ut(S.x,S.y,S.z)):ut(k.x,k.y,0)}for(let C=1;C<=c;C++)for(let k=0;k<j;k++){const F=d?J(P[k],ht[k],_t):P[k];b?(A.copy(z.normals[C]).multiplyScalar(F.x),M.copy(z.binormals[C]).multiplyScalar(F.y),S.copy(w[C]).add(A).add(M),ut(S.x,S.y,S.z)):ut(F.x,F.y,u/c*C)}for(let C=y-1;C>=0;C--){const k=C/y,F=f*Math.cos(k*Math.PI/2),L=p*Math.sin(k*Math.PI/2)+m;for(let E=0,q=R.length;E<q;E++){const D=J(R[E],H[E],L);ut(D.x,D.y,u+F)}for(let E=0,q=T.length;E<q;E++){const D=T[E];W=$[E];for(let G=0,Y=D.length;G<Y;G++){const tt=J(D[G],W[G],L);b?ut(tt.x,tt.y+w[c-1].y,w[c-1].x+F):ut(tt.x,tt.y,u+F)}}}Ye(),ke();function Ye(){const C=i.length/3;if(d){let k=0,F=j*k;for(let L=0;L<Rt;L++){const E=ot[L];jt(E[2]+F,E[1]+F,E[0]+F)}k=c+y*2,F=j*k;for(let L=0;L<Rt;L++){const E=ot[L];jt(E[0]+F,E[1]+F,E[2]+F)}}else{for(let k=0;k<Rt;k++){const F=ot[k];jt(F[2],F[1],F[0])}for(let k=0;k<Rt;k++){const F=ot[k];jt(F[0]+j*c,F[1]+j*c,F[2]+j*c)}}s.addGroup(C,i.length/3-C,0)}function ke(){const C=i.length/3;let k=0;Pe(R,k),k+=R.length;for(let F=0,L=T.length;F<L;F++){const E=T[F];Pe(E,k),k+=E.length}s.addGroup(C,i.length/3-C,1)}function Pe(C,k){let F=C.length;for(;--F>=0;){const L=F;let E=F-1;E<0&&(E=C.length-1);for(let q=0,D=c+y*2;q<D;q++){const G=j*q,Y=j*(q+1),tt=k+L+G,mt=k+E+G,ae=k+E+Y,xt=k+L+Y;Ke(tt,mt,ae,xt)}}}function ut(C,k,F){l.push(C),l.push(k),l.push(F)}function jt(C,k,F){Vt(C),Vt(k),Vt(F);const L=i.length/3,E=v.generateTopUV(s,i,L-3,L-2,L-1);qt(E[0]),qt(E[1]),qt(E[2])}function Ke(C,k,F,L){Vt(C),Vt(k),Vt(L),Vt(k),Vt(F),Vt(L);const E=i.length/3,q=v.generateSideWallUV(s,i,E-6,E-3,E-2,E-1);qt(q[0]),qt(q[1]),qt(q[3]),qt(q[1]),qt(q[2]),qt(q[3])}function Vt(C){i.push(l[C*3+0]),i.push(l[C*3+1]),i.push(l[C*3+2])}function qt(C){n.push(C.x),n.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return Br(e,s,t)}static fromJSON(t,e){const s=[];for(let n=0,r=t.shapes.length;n<r;n++){const o=e[t.shapes[n]];s.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ws[i.type]().fromJSON(i)),new oi(s,t.options)}}const Fr={generateTopUV:function(a,t,e,s,i){const n=t[e*3],r=t[e*3+1],o=t[s*3],l=t[s*3+1],h=t[i*3],c=t[i*3+1];return[new B(n,r),new B(o,l),new B(h,c)]},generateSideWallUV:function(a,t,e,s,i,n){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[s*3],c=t[s*3+1],u=t[s*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[n*3],y=t[n*3+1],x=t[n*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new B(r,1-l),new B(h,1-u),new B(d,1-p),new B(m,1-x)]:[new B(o,1-l),new B(c,1-u),new B(f,1-p),new B(y,1-x)]}};function Br(a,t,e){if(e.shapes=[],Array.isArray(a))for(let s=0,i=a.length;s<i;s++){const n=a[s];e.shapes.push(n.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ai extends pt{constructor(t=[new B(0,-.5),new B(.5,0),new B(0,.5)],e=12,s=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:i},e=Math.floor(e),i=O(i,0,Math.PI*2);const n=[],r=[],o=[],l=[],h=[],c=1/e,u=new g,d=new B,f=new g,p=new g,m=new g;let y=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:y=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-y,f.z=x*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:y=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-y,f.z=x*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let v=0;v<=e;v++){const w=s+v*c*i,b=Math.sin(w),z=Math.cos(w);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*b,u.y=t[M].y,u.z=t[M].x*z,r.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),o.push(d.x,d.y);const A=l[3*M+0]*b,S=l[3*M+1],_=l[3*M+0]*z;h.push(A,S,_)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){const b=w+v*t.length,z=b,M=b+t.length,A=b+t.length+1,S=b+1;n.push(z,M,S),n.push(A,S,M)}this.setIndex(n),this.setAttribute("position",new Z(r,3)),this.setAttribute("uv",new Z(o,2)),this.setAttribute("normal",new Z(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.points,t.segments,t.phiStart,t.phiLength)}}class hi extends pt{constructor(t=1,e=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:i};const n=t/2,r=e/2,o=Math.floor(s),l=Math.floor(i),h=o+1,c=l+1,u=t/o,d=e/l,f=[],p=[],m=[],y=[];for(let x=0;x<c;x++){const v=x*d-r;for(let w=0;w<h;w++){const b=w*u-n;p.push(b,-v,0),m.push(0,0,1),y.push(w/o),y.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){const w=v+h*x,b=v+h*(x+1),z=v+1+h*(x+1),M=v+1+h*x;f.push(w,b,M),f.push(b,z,M)}this.setIndex(f),this.setAttribute("position",new Z(p,3)),this.setAttribute("normal",new Z(m,3)),this.setAttribute("uv",new Z(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class li extends pt{constructor(t=1,e=32,s=16,i=0,n=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:i,phiLength:n,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));const l=Math.min(r+o,Math.PI);let h=0;const c=[],u=new g,d=new g,f=[],p=[],m=[],y=[];for(let x=0;x<=s;x++){const v=[],w=x/s;let b=0;x===0&&r===0?b=.5/e:x===s&&l===Math.PI&&(b=-.5/e);for(let z=0;z<=e;z++){const M=z/e;u.x=-t*Math.cos(i+M*n)*Math.sin(r+w*o),u.y=t*Math.cos(r+w*o),u.z=t*Math.sin(i+M*n)*Math.sin(r+w*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),y.push(M+b,1-w),v.push(h++)}c.push(v)}for(let x=0;x<s;x++)for(let v=0;v<e;v++){const w=c[x][v+1],b=c[x][v],z=c[x+1][v],M=c[x+1][v+1];(x!==0||r>0)&&f.push(w,b,M),(x!==s-1||l<Math.PI)&&f.push(b,z,M)}this.setIndex(f),this.setAttribute("position",new Z(p,3)),this.setAttribute("normal",new Z(m,3)),this.setAttribute("uv",new Z(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ci extends pt{constructor(t=1,e=.4,s=12,i=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:i,arc:n},s=Math.floor(s),i=Math.floor(i);const r=[],o=[],l=[],h=[],c=new g,u=new g,d=new g;for(let f=0;f<=s;f++)for(let p=0;p<=i;p++){const m=p/i*n,y=f/s*Math.PI*2;u.x=(t+e*Math.cos(y))*Math.cos(m),u.y=(t+e*Math.cos(y))*Math.sin(m),u.z=e*Math.sin(y),o.push(u.x,u.y,u.z),c.x=t*Math.cos(m),c.y=t*Math.sin(m),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(p/i),h.push(f/s)}for(let f=1;f<=s;f++)for(let p=1;p<=i;p++){const m=(i+1)*f+p-1,y=(i+1)*(f-1)+p-1,x=(i+1)*(f-1)+p,v=(i+1)*f+p;r.push(m,y,v),r.push(y,x,v)}this.setIndex(r),this.setAttribute("position",new Z(o,3)),this.setAttribute("normal",new Z(l,3)),this.setAttribute("uv",new Z(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ui extends pt{constructor(t=new Ki(new g(-1,-1,0),new g(-1,1,0),new g(1,1,0)),e=64,s=1,i=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:i,closed:n};const r=t.computeFrenetFrames(e,n);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new g,l=new g,h=new B;let c=new g;const u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Z(u,3)),this.setAttribute("normal",new Z(d,3)),this.setAttribute("uv",new Z(f,2));function m(){for(let w=0;w<e;w++)y(w);y(n===!1?e:0),v(),x()}function y(w){c=t.getPointAt(w/e,c);const b=r.normals[w],z=r.binormals[w];for(let M=0;M<=i;M++){const A=M/i*Math.PI*2,S=Math.sin(A),_=-Math.cos(A);l.x=_*b.x+S*z.x,l.y=_*b.y+S*z.y,l.z=_*b.z+S*z.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+s*l.x,o.y=c.y+s*l.y,o.z=c.z+s*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let w=1;w<=e;w++)for(let b=1;b<=i;b++){const z=(i+1)*(w-1)+(b-1),M=(i+1)*w+(b-1),A=(i+1)*w+b,S=(i+1)*(w-1)+b;p.push(z,M,S),p.push(M,A,S)}}function v(){for(let w=0;w<=e;w++)for(let b=0;b<=i;b++)h.x=w/e,h.y=b/i,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ui(new ws[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function U(a,t,e,s,i,n){return Object.freeze({name:a,kind:t,seed:e,wall:s,roof:i,accent:n})}const hn=Object.freeze([U("苍海市","metro",1061,14479356,4811420,5490906),U("碧湾新都","metro",1171,13366506,3506067,16755544),U("潮鸣中央港","metro",1217,15133431,5400994,15688273),U("星汐都会","metro",1423,15066100,7039143,8906218),U("琉璃海港城","metro",1549,12839167,4026787,15978617),U("汐见町","town",2017,16774101,14111810,3571622),U("白鸥浦","town",2081,16776954,3433898,6140616),U("风铃海岸","town",2137,16181962,4491395,16746342),U("晴岚镇","town",2203,16773085,6651832,14969187),U("琥珀岬","town",2371,16768675,11553846,4822194),U("蓝鲸坡","town",2437,15202047,3429783,15246140),U("珊瑚原","town",2503,16769228,14966350,4306358),U("浅夏湾","town",2621,14940141,2590615,15964510),U("云塔镇","town",2711,16446207,8415133,7641808),U("听涛驿","town",2801,15330528,5072522,15121236),U("蟹壳浜","village",3001,12948584,10172461,16759891),U("鱼灯村","village",3109,11172696,3430777,15817020),U("拾贝里","village",3217,14203017,5273990,6936774),U("盐风澳","village",3313,14730655,7493730,5021872),U("礁石津","village",3407,11436128,4412273,15241302),U("萤火坞","village",3511,11768418,3633268,16504937),U("归帆屿","village",3631,13544316,10897464,4562628),U("浪花渡","village",3727,14924682,3232903,15962452),U("芦苇滩","village",3821,13149048,6386257,16111763),U("浮标岬","village",3911,13144690,6115949,15096379)]),ln=10.5,cn=240*ln,un=7.8,Er=12.613,Lr=[2.696,8.955,15.171],fi=16.4,As=fi+.42,Ir={yaw:80},di=36/2,fn=Math.PI*2,Nr=(a,t=0,e=1)=>Math.max(t,Math.min(a,e)),Dr=(a,t,e)=>{const s=Nr((e-a)/(t-a));return s*s*(3-2*s)};function Yt(a){let t=a>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const Or=\`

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
\`,He=[[.766,.182,.073,1.21],[.066,.136,.018,1.57],[.151,.219,.011,4.67],[.236,.084,.019,3.07],[.333,.139,.009,2.81],[.448,.062,.012,4.23],[.553,.143,.024,5.3],[.661,.071,.011,.87],[.656,.289,.01,3.68],[.934,.079,.016,6.1],[.908,.344,.011,.44],[.621,.393,.013,2.28],[.128,.367,.024,4.01],[.476,.369,.009,1.39],[-.082,.274,.013,.27],[1.09,.206,.021,1.77]].map(a=>new fe(...a)),_s=Ir.yaw*Math.PI/180;new g(-Math.sin(_s),0,Math.cos(_s)),new g(-Math.cos(_s),0,-Math.sin(_s));const dn=\`
float orbScale(){
  return clamp(min(uChart.x,uChart.y)/.8,\${.34},\${1.07});
}
\`,pn=\`
uniform vec2 uChart;
\${dn}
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
\`;\`\${pn}\${He.length}\${He.length}\`;const mn=\`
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
\`,Rr=\`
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
\`,Ze=new g;function gt(a,t,e,s,i,n){const r=2*Math.PI*i/4,o=Math.max(n-2*i,0),l=Math.PI/4;Ze.copy(t),Ze[s]=0,Ze.normalize();const h=.5*r/(r+o),c=1-Ze.angleTo(a)/l;return Math.sign(Ze[e])===1?c*h:o/(r+o)+h+h*(1-c)}class pi extends ie{constructor(t=1,e=1,s=1,i=2,n=.1){const r=i*2+1;if(n=Math.min(t/2,e/2,s/2,n),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:n},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new g,h=new g,c=new g(t,e,s).divideScalar(2).subScalar(n),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new g,y=.5/r;for(let x=0,v=0;x<u.length;x+=3,v+=2)switch(l.fromArray(u,x),h.copy(l),h.x-=Math.sign(h.x)*y,h.y-=Math.sign(h.y)*y,h.z-=Math.sign(h.z)*y,h.normalize(),u[x+0]=c.x*Math.sign(l.x)+h.x*n,u[x+1]=c.y*Math.sign(l.y)+h.y*n,u[x+2]=c.z*Math.sign(l.z)+h.z*n,d[x+0]=h.x,d[x+1]=h.y,d[x+2]=h.z,Math.floor(x/p)){case 0:m.set(1,0,0),f[v+0]=gt(m,h,"z","y",n,s),f[v+1]=1-gt(m,h,"y","z",n,e);break;case 1:m.set(-1,0,0),f[v+0]=1-gt(m,h,"z","y",n,s),f[v+1]=1-gt(m,h,"y","z",n,e);break;case 2:m.set(0,1,0),f[v+0]=1-gt(m,h,"x","z",n,t),f[v+1]=gt(m,h,"z","x",n,s);break;case 3:m.set(0,-1,0),f[v+0]=1-gt(m,h,"x","z",n,t),f[v+1]=1-gt(m,h,"z","x",n,s);break;case 4:m.set(0,0,1),f[v+0]=1-gt(m,h,"x","y",n,t),f[v+1]=1-gt(m,h,"y","x",n,e);break;case 5:m.set(0,0,-1),f[v+0]=gt(m,h,"x","y",n,t),f[v+1]=1-gt(m,h,"y","x",n,e);break}}static fromJSON(t){return new pi(t.width,t.height,t.depth,t.segments,t.radius)}}const Ge=[0,Math.PI/2,0],st=[0,0,0],Kt=a=>new g(...a);var kt=(a=>(a[a.Paint=0]="Paint",a[a.Metal=1]="Metal",a[a.Lamp=2]="Lamp",a[a.Window=3]="Window",a[a.Grass=4]="Grass",a[a.Foam=5]="Foam",a[a.Signal=6]="Signal",a[a.Pearl=7]="Pearl",a[a.Foliage=8]="Foliage",a[a.Neon=9]="Neon",a[a.Fish=10]="Fish",a[a.Livery=11]="Livery",a[a.SnowCap=12]="SnowCap",a[a.Enamel=13]="Enamel",a[a.DetailInk=14]="DetailInk",a[a.Cirrus=15]="Cirrus",a[a.Cloudlet=16]="Cloudlet",a[a.WindowBead=17]="WindowBead",a[a.Roof=18]="Roof",a[a.Platform=19]="Platform",a[a.Flag=20]="Flag",a[a.Linen=21]="Linen",a[a.Chrome=22]="Chrome",a[a.Timber=23]="Timber",a[a.Plaster=24]="Plaster",a[a.Tile=25]="Tile",a[a.Whale=26]="Whale",a[a.SeaStone=27]="SeaStone",a[a.SteelSkin=28]="SteelSkin",a[a.Eye=29]="Eye",a[a.BlackIron=30]="BlackIron",a[a.Amber=31]="Amber",a))(kt||{});const xn=\`
uniform float uTime, uTravel, uDay, uDusk, uCover, uRain, uSnow;
uniform float uLit, uEmber, uBow, uMirror, uInkWeight;
uniform vec3 uSun, uLight, uStrike;
uniform float uDeck, uIce, uPack;
uniform vec4 uTraffic;
uniform vec2 uHarbor;
uniform float uMistRange, uStarTime, uPaintDetail;
uniform vec4 uOil;
uniform vec3 uMoon;
\${mn}
const float returnX = \${un.toFixed(3)};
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
\`;\`\${xn}\${Rr}\${Or}\${(3*As).toFixed(3)}\${(3*As+fi).toFixed(3)}\${As}\${Lr.join(",")}\`;const yn=2;function Vr(a,t,e,s){const i=t.surface??"paint",n=new ze(a,e);if(n.name=t.name??i,i==="cable"&&(n.renderOrder=4),(t.shadow??i==="paint")&&n.layers.enable(yn),t.outline??i==="paint"){const r=new ze(a,s);r.name="轮廓",r.renderOrder=1,n.add(r)}return n}function qr(){const a=new $s,t=new $s;return{materials:{paint:a},mesh:(e,s={})=>Vr(e,s,a,t)}}const mi=new ie,Wr="门窗与瓦片";function Ur(a,t){const e=new ie;e.setAttribute("tint",new js(t.tint,4,!0));const s=new Zi(e,a.materials.paint,t.tint.length/4);return s.instanceMatrix.array.set(t.matrices),s.userData.coreCount=t.coreCount,s.name=Wr,s.computeBoundingSphere(),s}const xi=new Map,yi=new Map,Jr=new g(0,1,0),Ce=[1,1,1],gn=a=>a instanceof Ut?a:new Ut().setFromEuler(new ye(...a));function Hr(a,t,e){const s=a/2,i=t/2,n=Math.min(s,i,e),r=new Ms;return r.moveTo(-s+n,-i),r.lineTo(s-n,-i),r.quadraticCurveTo(s,-i,s,-i+n),r.lineTo(s,i-n),r.quadraticCurveTo(s,i,s-n,i),r.lineTo(-s+n,i),r.quadraticCurveTo(-s,i,-s,i-n),r.lineTo(-s,-i+n),r.quadraticCurveTo(-s,-i,-s+n,-i),r.closePath(),r}class Ot{constructor(){zi(this,"pieces",[])}add(t,e,s=st,i=Ce,n=st,r=0){const o=new nt().compose(Kt(s),gn(n),Kt(i));return this.pieces.push({geometry:t,transform:o,color:e,fx:r}),this}box(t,e,s,i=0,n=st,r=0){if(i>0){const o=new pi(...e,1,Math.min(i,...e.map(l=>l/2)));return this.add(o,s,t,Ce,n,r)}return this.add(mi,s,t,e,n,r)}snowRoof(t,e,s,i=0,n=st){this.box(t,e,s,i,n,18);const r=Math.min(e[1]-.012,.149),o=new g(0,(e[1]-r)*.5-.007,0).applyQuaternion(gn(n)).add(Kt(t));return this.box([o.x,o.y,o.z],[e[0]-.022,r,e[2]-.022],15332863,.049,n,12)}oval(t,e,s,i=12,n=st,r=0){return xi.has(i)||xi.set(i,new li(1,i,Math.ceil(i*.65))),this.add(xi.get(i),s,t,e,n,r)}rod(t,e,s,i,n=10,r=0,o=s){const l=Kt(e).sub(Kt(t)),h=l.length();if(h<1e-5)return this;yi.has(n)||yi.set(n,new gs(1,1,1,n));const c=o===s?yi.get(n):new gs(o/s,1,1,n),u=Kt(t).lerp(Kt(e),.5);return this.add(c,i,u.toArray(),[s,h,s],new Ut().setFromUnitVectors(Jr,l.normalize()),r)}tube(t,e,s,i=20,n=7,r=0,o=!1){const l=new bs(t.map(Kt),o,"centripetal");return this.add(new ui(l,i,e,n,o),s,st,Ce,st,r)}lathe(t,e,s,i=st,n=0,r=20){const o=new ai(e.map(l=>new B(...l)),r);return this.add(o,s,t,Ce,i,n)}extrude(t,e,s,i,n=0,r=st,o=0){const l=t instanceof Ms?t:new Ms(t.map(c=>new B(...c))),h=new oi(l,{depth:e,curveSegments:5,bevelEnabled:n>0,bevelSegments:2,bevelSize:n,bevelThickness:n});return h.translate(0,0,-e/2),this.add(h,i,s,Ce,r,o)}plate(t,e,s,i,n=st,r=0){return this.extrude(Hr(e[0],e[1],s),e[2],t,i,0,n,r)}ring(t,e,s,i,n=st,r=0,o=20){return this.add(new ci(e,s,6,o),i,t,Ce,n,r)}takeFacade(t){const e=[],s=[],i=new g;this.pieces=this.pieces.filter(l=>{if(l.geometry!==mi)return!0;const{x:h,y:c,z:u}=i.setFromMatrixScale(l.transform),d=h+c+u-Math.min(h,c,u)-Math.max(h,c,u);return d>=.14||l.fx===3?e.push(l):s.push({piece:l,width:d}),!1});const n=e.length;s.sort((l,h)=>h.width-l.width);for(const l of s)e.push(l.piece);const r=new Float32Array(e.length*16),o=new Uint8Array(e.length*4);return e.forEach(({transform:l,color:h,fx:c},u)=>{l.toArray(r,16*u),o[4*u]=h>>16,o[4*u+1]=h>>8&255,o[4*u+2]=h&255,o[4*u+3]=c}),Ur(t,{matrices:r,tint:o,coreCount:n})}bake(t=!1){let e=0,s=0;for(const{geometry:x}of this.pieces)e+=x.getAttribute("position").count,s+=x.index?.count??x.getAttribute("position").count;const i=new Float32Array(e*3),n=new Float32Array(e*3),r=new Int8Array(e*3),o=new Uint8Array(e*4),l=e>65535?new Uint32Array(s):new Uint16Array(s),h=t?new Float32Array(e*4):void 0,c=t?new Float32Array(e*3):void 0,u=new g,d=new g,f=new Pt;let p=0,m=0;for(const{geometry:x,transform:v,color:w,fx:b}of this.pieces){const z=x.getAttribute("position");x.hasAttribute("normal")||x.computeVertexNormals();const M=x.getAttribute("normal");f.getNormalMatrix(v);const A=t?new g().setFromMatrixColumn(v,1).normalize():null,S=t?d.setFromMatrixColumn(v,0).length():0;for(let _=0;_<z.count;_++){const P=p+_;u.fromBufferAttribute(z,_),h&&c&&A&&(d.set(0,u.y,0).applyMatrix4(v).toArray(h,4*P),h[4*P+3]=S,A.toArray(c,3*P)),d.fromBufferAttribute(M,_).applyNormalMatrix(f),d.toArray(n,3*P),x===mi&&d.copy(u).applyNormalMatrix(f),r[3*P]=Math.round(d.x*127),r[3*P+1]=Math.round(d.y*127),r[3*P+2]=Math.round(d.z*127),u.applyMatrix4(v).toArray(i,3*P),o[4*P]=w>>16,o[4*P+1]=w>>8&255,o[4*P+2]=w&255,o[4*P+3]=b}if(x.index)for(let _=0;_<x.index.count;_++)l[m++]=p+x.index.getX(_);else for(let _=0;_<z.count;_++)l[m++]=p+_;p+=z.count}this.pieces.length=0;const y=new pt;return y.setAttribute("position",new Q(i,3)),y.setAttribute("normal",new Q(n,3)),h&&c&&(y.setAttribute("aCenter",new Q(h,4)),y.setAttribute("aTangent",new Q(c,3))),y.setAttribute("inkNormal",new Q(r,3,!0)),y.setAttribute("tint",new Q(o,4,!0)),y.setIndex(new Q(l,1)),y.computeBoundingSphere(),y}build(t,e){return t.mesh(this.bake(e?.surface==="cable"),e)}}function Cs(a,t){a.updateMatrix();const e={name:a.name,transform:a.matrix.toArray()};if(a.userData.eaves&&(e.eaves=a.userData.eaves),a instanceof Zi){const s=a.instanceMatrix.array,i=a.geometry.getAttribute("tint").array;t.push(s.buffer,i.buffer),e.facade={matrices:s,tint:i,coreCount:a.userData.coreCount}}else if(a instanceof ze){const s=a.geometry,i=s.getAttribute("position").array,n=s.getAttribute("normal").array,r=s.getAttribute("inkNormal").array,o=s.getAttribute("tint").array,l=s.index.array;for(const h of[i,n,r,o,l])t.push(h.buffer);e.buffer={position:i,normal:n,ink:r,tint:o,index:l,cuts:s.userData.cuts,shadow:a.layers.isEnabled(yn),outline:a.children.some(h=>h.name==="轮廓")}}else e.parts=a.children.map(s=>Cs(s,t));return e}const Zr=\`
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
    float cross = abs(p.x - \${un.toFixed(3)});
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
\`;\`\${cn.toFixed(4)}\${Zr}\`,\`\${As.toFixed(4)}\${ln.toFixed(4)}\${cn.toFixed(4)}\`;const vn=new Map;function Gr(a,t=!1){const e=new DataView(a).getUint32(0,!0),s=new TextDecoder().decode(new Uint8Array(a,4,e)),i=JSON.parse(s);for(const[n,r]of Object.entries(i)){const o=4+e+r.offset,l=new Uint8Array(a,o,r.n*16),h=new Int8Array(a,o,r.n*16),c=new Uint16Array(a,o,r.n*8),u=new Float32Array(r.n*3);for(let m=0;m<r.n;m++)u[3*m]=r.lo[0]+c[8*m]*r.step[0],u[3*m+1]=r.lo[1]+c[8*m+1]*r.step[1],u[3*m+2]=r.lo[2]+c[8*m+2]*r.step[2];const d=r.n<65536?Uint16Array:Uint32Array,f=new d(a,o+l.length,r.cuts[3]),p={...r,bytes:l,vectors:h,pos:u,index:f};if(r.skin){const m=4+e+r.skin.offset;p.joints=new Uint8Array(a,m,r.n*4),p.weights=new Uint8Array(a,m+r.n*4,r.n*4)}vn.set(n,p)}}function gi(a){const t=vn.get(a);if(!t)throw new Error("模型库缺少 "+a);return t}const vi=a=>gi(a).extra,Xr=[1,1,1],$r=[],Yr=[255,218,139,200,157,193,145,192];class re{constructor(){zi(this,"instances",[])}add(t,e=st,s=Xr,i=0,n=$r,r=0){return this.instances.push({asset:gi(t),center:e,size:s,yaw:i,colors:n,tier:r}),this}get empty(){return this.instances.length===0}bake(){let t=0;const e=[0,0,0,0];for(const{asset:u,tier:d}of this.instances){t+=u.n;for(let f=d;f<4;f++)e[f]+=u.cuts[f]}const s=new Float32Array(3*t),i=new Float32Array(3*t),n=new Int8Array(3*t),r=new Uint8Array(4*t),o=t<65536?new Uint16Array(e[3]):new Uint32Array(e[3]),l=[0,e[0],e[1],e[2]];let h=0;for(const{asset:u,center:[d,f,p],size:[m,y,x],yaw:v,colors:w,tier:b}of this.instances){const z=Math.cos(v),M=Math.sin(v),A=u.pos,S=u.vectors,_=u.bytes;for(let T=0;T<u.n;T++){const I=T*3,N=(T+h)*3,V=(T+h)*4,R=T*16;s[N]=d+z*m*A[I]+M*x*A[I+2],s[N+1]=f+y*A[I+1],s[N+2]=p+z*x*A[I+2]-M*m*A[I];for(let _t=0;_t<2;_t++){const Ye=R+6+3*_t,ke=S[Ye]/m,Pe=S[Ye+1]/y,ut=S[Ye+2]/x,jt=(_t?127:1)/(Math.sqrt(ke*ke+Pe*Pe+ut*ut)||1),Ke=_t?n:i;Ke[N]=(z*ke+M*ut)*jt,Ke[N+1]=Pe*jt,Ke[N+2]=(z*ut-M*ke)*jt}const J=_[R+15]>>5,j=J?w[J-1]:void 0,ct=_[R+12],H=_[R+13],$=_[R+14],W=j===void 0?0:J===3?.88:J===4?.42:.66,ht=Math.min(1,(.25*ct+.6*H+.15*$)/Yr[J]),ot=j??0;r[V]=Math.round(ct*(1-W)+(ot>>16)*W*ht),r[V+1]=Math.round(H*(1-W)+(ot>>8&255)*W*ht),r[V+2]=Math.round($*(1-W)+(ot&255)*W*ht);const Rt=_[R+15]&31;r[V+3]=Rt===kt.Foliage?32+Math.round(223*Math.min(1,Math.max(0,A[I+1]/5.2))):Rt}let P=0;for(let T=b;T<4;T++){let I=l[T];for(;P<u.cuts[T];P++)o[I++]=h+u.index[P];l[T]=I}h+=u.n}this.instances.length=0;const c=new pt;return c.setAttribute("position",new Q(s,3)),c.setAttribute("normal",new Q(i,3)),c.setAttribute("inkNormal",new Q(n,3,!0)),c.setAttribute("tint",new Q(r,4,!0)),c.setIndex(new Q(o,1)),c.userData.cuts=e,c.computeBoundingSphere(),c}build(t,e={}){return t.mesh(this.bake(),e)}}function oe(a,t,e={}){return new re().add(a).build(t,{name:gi(a).name,...e})}function bn(a,t,e,s){const i=new Ot,n=new ie(.023,e*.514,e,1,7,15),r=n.getAttribute("position");for(let l=0;l<r.count;l++){const h=r.getZ(l)/e+.5,c=r.getY(l),u=s?.22*(1-Math.abs(c)/(e*.257)):0,d=e*(h-u*h**3);r.setXYZ(l,r.getX(l)+.028*h*Math.sin(8*h),c*(s?1:1-h*.961)-e*.254,d)}n.computeVertexNormals(),i.add(n,t,st,[1,1,1],st,kt.Flag);const o=i.build(a,{outline:!1,shadow:!1,name:"海风旗"});return o.frustumCulled=!1,o}function Kr(a,t,e){const s=Yt(t),i=new Ot;for(const r of[-1,1]){const o=r*e*.5;i.rod([-.75,.026,o],[0,.026,o],.036,4413558,7),i.rod([-.75,-.424,o],[-.14,.026,o],.024,5728129,6)}i.rod([0,0,-e/2],[0,0,e/2],.019,14800043,6);const n=[16775655,4692692,16746840,16765014,5032646];for(let r=0;r<4;r++){const o=e*((r+.5)/4-.5),l=r%2===0,h=e*(.126+.022*s()),c=l?.692:.68+.37*s(),u=new ie(.042,c,h,1,12,10),d=u.getAttribute("position");for(let f=0;f<d.count;f++){const p=.5-d.getY(f)/c,m=d.getZ(f)/h,y=l&&p>.03&&p<=.344?.71*Dr(.04,.27,Math.abs(m)):0,x=.043*Math.sin(15.1*m+2.6*p+r)*(.16+.84*p);d.setXYZ(f,d.getX(f)+x,-c*p-.076*y+.026*p*Math.cos(m*9.1),d.getZ(f)*(1+y))}u.computeVertexNormals(),i.add(u,n[(r+Math.floor(3*s()))%n.length],[0,0,o],[1,1,1],st,kt.Linen);for(const f of[-1,1])i.box([.013,-.021,o+f*h*.37],[.069,.146,.047],11895888,.012)}return i.build(a,{outline:!1,shadow:!1,name:"晾衣绳"})}const Te=1852263,Xe=7441826,jr=10312004,bi=15068905,Qr=12218434,to=16762449,at=.89,eo=2.126,so=5.35;function io(a,t=!1){const e=document.createElement("canvas");e.width=1024,e.height=232;const s=e.getContext("2d"),i=new er(e);i.anisotropy=8;function n(r){s.fillStyle="#fffef4",s.fillRect(0,0,e.width,e.height),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#142f4d";const o=t?185:161;s.font="bold "+o+'px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';const l=r.name.length<4?221:t?199:181;Array.from(r.name).forEach((h,c)=>s.fillText(h,512+l*(c-(r.name.length-1)*.5),107)),i.name=r.name,i.needsUpdate=!0}return n(a),{map:i,print:n}}function no(a,t){const{map:e}=io(a),s=new ze(new hi(3.69,.838),t.sign(e));return s.name=a.name,s.rotation.y=Math.PI/2,s}const wn=-7.838,Mn=-3.64,zn=3.122;function ro(a,t,e){const s=no(t,e);s.position.set(Mn+.118,zn+.118,wn),a.getObjectByName("站名牌框").add(s);const n=new Ot,r=new $t;r.name="近景站名牌";const o=3.171;for(const h of[-1,1])n.rod([0,at,h*.924],[0,o+.336,h*.924],.047,Te,9),n.rod([0,at,h*.924],[0,at+.207,h*.924],.087,Xe),n.tube([[0,o+.256,h*.924],[0,o+.492,h*.924],[.199,o+.515,h*.924]],.018,Xe,8),n.box([.191,o+.486,h*.924],[.212,.054,.318],16770465,.014,st,kt.Lamp);n.plate([0,o,0],[2.163,.741,.136],.055,Te,Ge),n.plate([.074,o,0],[2.079,.655,.032],.031,bi,Ge),n.box([.099,o-.24,0],[.022,.108,2.047],Te),n.box([.112,o-.24,-.618],[.012,.112,.817],t.accent);const l=s.clone();l.position.set(.106,o+.06,0),l.scale.setScalar(.542),r.add(n.build(e,{outline:!1}),l),r.rotation.y=Math.PI,r.position.set(-3.266,0,-9.483),r.visible=!1,a.add(r)}function oo(a,t,e){const s=Mn,i=zn,n=t?Te:jr;for(const r of[-1,1]){const o=e+r*1.684;a.rod([s,at,o],[s,3.715,o],.073,n,10),a.rod([s,at,o],[s,at+.24,o],.127,Xe),a.tube([[s,3.562,o],[s,3.955,o],[s+.156,3.978,o],[s+.316,3.904,o]],.029,n,12),t&&a.box([s+.308,3.863,o],[.197,.08,.41],16770465,.026,st,kt.Lamp)}if(a.plate([s,i,e],[3.975,1.293,.142],.077,n,Ge),a.plate([s+.081,i,e],[3.842,1.171,.058],.063,t?bi:12890770,Ge),t)a.box([s+.119,i-.386,e],[.031,.188,3.81],Te),a.box([s+.138,i-.386,e-1.28],[.025,.19,1.236],t.accent),a.extrude([[-.13,-.06],[.013,-.06],[.013,-.112],[.152,0],[.013,.109],[.013,.06],[-.13,.06]],.019,[s+.162,i-.39,e-1.467],bi,0,Ge);else{for(let r=0;r<9;r++){const o=.087+r*13%7*.058;a.box([s+.112,i+.576-o/2,e-1.78+r*.404],[.021,o,.051],9659986)}a.rod([s+.125,i-.437,e-.71],[s+.125,i-.123,e+.487],.014,8414034,5)}}function ao(a){return hn.filter(t=>t.seed<a.seed).length%6}function ho(a,t,e,s=!0){const i=Yt(e),n=new $t,r=new Ot,o=new Ot,l=[],h=t?ao(t):Math.floor(i()*5),c=(t?"station":"old")+h,u=t?[t.wall,t.roof,t.accent,11499088,t.wall,7517383]:[];n.name=t?t.name+"站":"旧站";const d=t?0:so,f=new re().add(c,[-4.32,at,d],[1,1,1],0,u);for(let p=-4;p<=(t?33:26);p+=4)l.push([-2.182,0,p*eo+d]);if(t&&f.add("stationExtension",[-4.32,at,0],[1,1,1],0,u),t&&(f.add("prop7",[-5.883,at,6.539],[1,1,1],Math.PI/2,u,1),f.add("prop5",[-4.841,at,4.846],[1,1,1],0,u,1),f.add("prop11",[-6.441,1.455,-6.42],[1,1,1],Math.PI/2,u,1)),n.add(f.build(a,{name:c,outline:!1})),oo(r,t,wn+d),n.add(r.build(a,{name:"站名牌框"})),t&&s&&"sign"in a&&ro(n,t,a),t){o.rod([-6.371,.89,7.832],[-6.371,5.638,7.832],.056,Xe,8),o.oval([-6.371,5.685,7.832],[.102,.102,.102],to,8);const p=bn(a,t.accent,1.894,!0);p.position.set(-6.371,5.564,7.832),n.add(p);const m=[],y=vi(c);for(let x=0;x<15;x++){const v=(x/14-.5)*(y.length-.125);m.push([-2.589,at+y.eave-.179,v,at]),x%3===0&&m.push([-6.89,at+y.eave-.179-(h===4?.403:0),v,0])}for(const[x,v]of[[32.1,8.1],[57.37,5.34]])for(let w=0;w<=6;w++)m.push([-6.56,at+2.8,x+v*(w/6-.5),at]);n.userData.eaves=m;for(let x=0;x<32;x++)o.box([-6.809-x*.37,.793,9.946],[.354,.138,1.96],Qr);for(const x of[-1,1]){o.rod([-6.88,1.627,9.946+x*.96],[-18.42,1.627,9.946+x*.96],.049,Te);for(let v=0;v<8;v++)o.rod([-6.902-v*1.599,-.62,9.946+x*.96],[-6.902-v*1.599,1.681,9.946+x*.96],.062,Xe)}n.add(o.build(a,{outline:!1,name:"进城栈桥"}))}return{group:n,city:t,supports:l}}new g(0,.836,fi/2);const wi=16774359,Ts=5653560,lo=9593924,Sn=Math.PI/2,co=[1,1,1],uo={house:16,hut:12,shop:8,flat:8,tower:12,wharf:6,landmark:10};function Mi(a,t){for(let e=a.length-1;e>0;e--){const s=Math.floor(t()*(e+1)),i=a[e];a[e]=a[s],a[s]=i}return a}function fo(a){const t=Yt(a.seed^10518322),e=hn.filter(n=>n.kind===a.kind).findIndex(n=>n.seed===a.seed),s=a.kind==="village"?[["hut","hut","wharf","shop","hut","hut"],["wharf","hut","hut","landmark","hut","hut"]]:a.kind==="metro"?[["flat","shop","wharf","shop","flat","flat"],["tower","flat","landmark","tower","flat","tower"],["tower","tower","tower","tower","tower","tower"]]:[["shop","house","house","shop","house","wharf"],["house","shop","landmark","house","house","house"],["house","flat","house","house","flat","house"]],i=new Map;return s.map(n=>Mi(n,t).map(r=>{const o=uo[r];if(!i.has(r)){const l=Mi(Array.from({length:o},(d,f)=>f),Yt(7357+o*197)),h=e*{house:3,hut:5,shop:3,flat:3,tower:5,wharf:1,landmark:3}[r]%o,c=l.slice(h).concat(l.slice(0,h)),u=r==="house"||r==="hut"||r==="tower"?5:1;i.set(r,[...c.slice(0,u),...Mi(c.slice(u),t)])}return{kind:r,index:i.get(r).shift()}}))}function po(a,t,e,s,i,n,r,o,l,h,c,u,d){const f=i.seed*337+c*23+u,p=Yt(f),m=n+r,y=vi(m),x=n==="hut",v=.935+.075*p(),w=.929+.119*p(),b=.912+.074*p(),z=[p()<.8?i.wall:x?14588257:wi,p()<.84?i.roof:i.accent,i.accent,x?i.wall:10777167,i.wall,i.kind==="metro"?i.roof:3307156,i.roof];e.add(m,[o,l,h],[v,w,b],Sn,z);const M=o+y.depth*b/2,A=l+y.eave*w,S=y.width*v,_=(T,I,N=1,V=Sn)=>s.add("prop"+T,I,co,V,z,N);if(n==="landmark"||n==="tower")return;if(c<2)for(const T of[-1,1]){const I=h+T*(S*.5+.212);d.push([M+.216,A-.101,I,l],[M-.82,A-.101,I,l])}if(n==="wharf"){_(8,[M+.595,l,h+1.713]),_(11,[M+.109,l+1.78,h-2.263]),c||_(9,[o+3.64,l,h-1.51]);return}if(n==="flat"){r!==1&&_(2,[o+.731,A+.101,h-1.184],0),r===0||r===2||r===4?_(6,[o-.18,l,h+S*.5+.486],1,0):_(10,[M+.525,l,h+1.713]);for(let T=0;T<2;T++)_(0,[o-.317,l+1.134+2.633*T*w,h-S*.5],2,Math.PI);return}if(n==="shop"){_(5,[M+.648,l,h-2.097]),p()<.58&&_(7,[o+.285,l,h+S*.5+.361],1,0),_(0,[o-.329,l+.491,h-S*.5],2,Math.PI);return}if(p()>.276){const T=l+y.ridge*w;_(3,[o+y.ridgeZ*b,T+.08,h-y.ridgeX*v])}const P=y.entrance;if(x?_(8,[M+.637,l+([0,2,3,9].includes(r)?.238:0),h+P*1.434]):p()<.77&&(_(0,[o+.243,l+.442,h-S*.5],1,Math.PI),_(5,[M+.421,l,h+P*1.983])),!x&&(r===1||r===6||r===13)&&_(4,[o,l+2.272,h+S*.5],1,0),y.eave>4&&c<2&&(u+c+i.seed)%3===0){const T=A-.493,I=Kr(t,f,Math.min(2.32,S*.54)),N=M+(y.balcony?.769:.831);I.position.set(N,T,h),a.add(I),_(1,[N-.715,T-.048,h],2)}else!x&&c===0&&p()<.78&&_(7,[M+.88,l,h+P*.753])}function mo(a,t,e,s,i){const n=Math.floor(s/.489);for(let r=0;r<n;r++)a.box([-17.935+r*.49,.847,e],[.47,.182,1.684],i()>.5?12420953:10775369);for(let r=0;r<n;r+=5)for(const o of[-1,1]){const l=-17.946+r*.49,h=e+o*.845;t.rod([l,-1.58,h],[l,1.268,h],.102,Ts,7),t.rod([l,1.131,h],[l,1.236,h],.116,wi,7),r+5<n&&t.tube([[l,1.131,h],[l+1.229,.989,h],[l+2.45,1.131,h]],.025,wi,7,5)}}function xo(a,t){const e=new $t,s=new Ot,i=new Ot,n=Yt(t.seed),r=[],o=t.kind==="metro",l=t.kind==="village";e.name=t.name+" · "+t.kind;const h=new re,c=new re,u=new re,d=fo(t),f=d.length;for(let p=0;p<f;p++){const m=-20.766-p*8.418,y=l?1.04:o?1.188:1.16+p*1.908;if(l){for(const x of[-1,1]){s.box([m+x*3.292,y-.218,0],[.371,.319,41.998],lo);for(let v=-6;v<=6;v++)s.rod([m+x*3.292,-1.491,v*3.311],[m+x*3.292,y+.131,v*3.311],.134,Ts,7)}if(s.box([m,y-.118,0],[7.422,.202,42.111],11305310),!p)for(const x of[-17.92,-8.96,0,17.92])mo(s,i,x,4.935+n()*4.409,n)}else{s.box([m,y/2-.955,0],[8.526,y+1.909,43.113],o?7770271:8296046),s.box([m,y-.131,0],[8.521,.321,43.26],o?11847112:12172687);for(let x=-7;x<=7;x++){const v=x*2.89;i.box([m+4.283,y/2-.1,v],[.14,y+.461,2.813],o?8558244:7440519),p===0&&i.oval([m+4.405,-.316,v],[.685+n()*.8,.648+n()*.4,1.918],6454148,8,[0,n(),0])}}for(let x=0;x<6;x++){const v=(x-2.5)*6.881+(n()-.5)*.271,w=d[p][x],b=y+(l?-.017:.029);if(po(e,a,h,c,t,w.kind,w.index,m-.214+(n()-.5)*.215,b,v,p,x,r),!l&&(!o||p<2)&&(p!==0||x!==3)){const z=.71+n()*.53;u.add("tree"+Math.floor(n()*6),[m+3.54,b,v+3.063],[z,z,z],n()*fn)}}}if(l)for(let p=0;p<6;p++){const m=-17+p*6.328;if(i.rod([-16.933,.625,m],[-16.933,4.594,m],.062,Ts,6),p<5){i.tube([[-16.933,4.511,m],[-16.933,3.913,m+3.164],[-16.933,4.511,m+6.328]],.023,Ts,9,5);for(let y=0;y<5;y++)i.oval([-16.933,4.314-.583*Math.sin((y+.5)*fn/10),m+(y+.5)*1.2656],[.147,.207,.147],y%2?16739652:16768395,9,st,kt.Lamp)}}return e.userData.eaves=r,e.add(h.build(a,{name:t.name+" · 建筑群",outline:!1})),c.empty||e.add(c.build(a,{name:"街头生活",outline:!1,shadow:!1})),u.empty||e.add(u.build(a,{name:"海岸林",outline:!1})),e.add(s.build(a,{name:"街廓",outline:!1}),i.takeFacade(a),i.build(a,{name:"岸线与附属物",outline:!1,shadow:!1})),e}function yo(a){const t=new $t,e=[];t.add(oe("gate",a,{outline:!1})),t.position.set(-31.2,0,0),t.rotation.y=2.055;for(const s of[-1,1])for(const i of[-2.029,0,2.029]){const n=new g(4.479*s,0,i).applyQuaternion(t.quaternion).add(t.position);e.push([n.x,n.z,i?.29:.68])}return{group:t,contacts:e}}function go(a,t){const e=new $t,s=[],i=[[-15.37,0,-3.717],[-25.911,0,4.335],[-31.482,0,-6.615]],n=Math.floor(t()*3);return i.forEach(([r,o,l],h)=>{const c="boat"+(h+n)%3,u=new $t,d=bn(a,[16729372,16762706,15614790][h],.923,!1);d.position.set(0,4.529,vi(c).flagZ),u.add(oe(c,a,{outline:!1}),d),u.position.set(r,o,l),u.rotation.order="YXZ",u.rotation.y=-.891+1.483*t();const f=.764+t()*.336;u.scale.setScalar(f);for(const p of[-1.89,0,1.89])s.push([r+Math.sin(u.rotation.y)*p*f,l+Math.cos(u.rotation.y)*p*f,(p?.947:1.154)*f]);e.add(u)}),{group:e,contacts:s,update:vo(e)}}function vo(a){return t=>a.children.forEach((e,s)=>{const i=1.215*t+e.position.x*.374-e.position.z*.283,n=.772*t+s*2.045;e.rotation.order="YXZ",e.position.y=.091*Math.sin(i)+.049*Math.sin(n),e.rotation.z=.047*Math.cos(i-.21)+.015*Math.cos(n+.42),e.rotation.x=.032*Math.sin(i+.834)+.014*Math.sin(n)})}function bo(a,t){const e=new $t,s=new Ot,i=new re,n=[];for(let r=0;r<2;r++){const o=-21.211-r*6.201;s.box([o,-.61,0],[3.55,.923,18.952],7639950,0,[0,0,0],kt.SeaStone);const l=r?2:4;for(let h=0;h<5;h++){const c=(h-2)*4.116,u=h<l,d=u?0:t()<.53?1:2;i.add("column"+d,[o,0,c],[1,u?1:.78+.425*t(),1],Math.PI/2),n.push([o,c,.857]),u&&i.add(h+1<l?"arch1":"arch0",[o,4.321,c+2.058],[1,1,1],Math.PI/2)}}for(let r=0;r<18;r++)s.box([-18.579-t()*3,-.293,t()*18-9],[1.173,.914,1.588],8755074,.055,[t(),t(),t()],kt.SeaStone);return e.add(i.build(a,{name:"楔石回廊",outline:!1}),s.build(a,{outline:!1})),{group:e,contacts:n}}function wo(a,t,e){const s=new $t,i=[],n=t==="cruise"?-32:t==="mart"?-16.8:t==="wreck"?-17:-25.3;if(s.position.x=n,t==="mart"){s.add(oe("tideMart",a,{outline:!1}));for(const o of[-1,1]){const l=oe("martDoor",a,{outline:!1});l.position.z=o*.572,l.name="入口"+o,s.add(l);for(let h=-2;h<=2;h++)i.push([n+(o>0?5.46:-4.5),h*4.25,.266])}const r=new re().add("prop7",[4.38,1.134,-7],[1,1,1],Math.PI/2);s.add(r.build(a,{outline:!1}))}else if(t==="lighthouse"){s.add(oe("beacon",a,{outline:!1}));for(let r=0;r<14;r++){const o=r*2*Math.PI/14;i.push([n+6.07*Math.cos(o),6.07*Math.sin(o),1.147])}}else if(t==="wreck"){const r=oe("oldBlue",a),o=e()<.5?-1:1;r.position.set(0,-1.91,0),r.rotation.set(o*.132,-.39-e()*.37,o*.283,"YXZ"),s.add(r);const l=new Ot;for(const h of[-1,1]){const c=-h*9.6;l.rod([h*3.9,-3.77,c],[h*4.92,1.37,c+1.47],.146,8409146,8,kt.SteelSkin),l.rod([h*4.92,1.37,c+1.47],[h*4.47,1.23,c-.92],.069,10245691),i.push([n+h*4.57,c+.94,.26])}for(let h=-3;h<=3;h++){const c=new g(1.66,1.57,h*2.32).applyQuaternion(r.quaternion);i.push([n+c.x,c.z,.636])}s.add(l.build(a,{outline:!1}))}else{const r=oe("grandLiner",a,{outline:!1});r.rotation.y=Math.PI,s.add(r)}return{group:s,contacts:i}}function Mo(a,t,e){const s=Yt(e),i=t==="gate"?yo(a):t==="boats"?go(a,s):t==="ruins"?bo(a,s):wo(a,t,s);return i.group.name=t,i}const zo=\`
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
}\`;new g(-3.9,12.26,2.37),new g(1,0,0),new g(0,0,1),new g(0,1,0);const vt=(a,t)=>new g(a,0,t);[new bs([vt(.07,0),vt(-1.28,0),vt(-1.925,0),vt(-2.46,-.17),vt(-2.73,-.72),vt(-2.74,-1.36)]),new bs([vt(-2.782,1.207),vt(-2.682,.631),vt(-2.404,.178),vt(-1.937,0),vt(-1.28,0),vt(.07,0)])].map(a=>a.getLength()),\`\${mn}\${(-150).toFixed(1)}\`,\`\${\`
\${xn}
vec3 riftLight(vec3 c, vec3 p){
  float d=distance(cameraPosition,p);
  vec3 light=mix(vec3(.19,.321,.61),vec3(1.),uDay);
  light*=mix(vec3(1.),vec3(1.07,.78,.68),.45*uDusk);
  c*=light*cloudTint(cloudAt(p)*.62);
  vec3 haze=mix(hazeColor(),vec3(.128,.479,.631)*light,.61);
  float veil=1.-exp(-max(0.,d-68.)*(.0016+.0033*precipitation()));
  return mix(c,haze,veil)*exposure();
}
\`}\${Er}\${(di/2).toFixed(1)}\${di.toFixed(1)}\${(di/2).toFixed(1)}\`,\`\${pn}\${He.length}\`,\`\${dn}\${He.length}\${He.length}\${zo}\`;const $e=Yt(742832);if(Array.from({length:5120},()=>[$e(),$e(),$e(),$e(),$e()]),new g(1,0,0),typeof document>"u"&&typeof self<"u"&&"postMessage"in self){const a=qr(),t=self;t.onmessage=({data:e})=>{if("models"in e){for(const o of e.models)Gr(o);return}const{id:s,slot:i}=e,n=[];let r;if(i.kind==="station"){const o=ho(a,i.city,i.seed,!1),l=i.city?Cs(xo(a,i.city),n):void 0;r={id:s,model:Cs(o.group,n),shore:l,contacts:o.supports}}else{const o=Mo(a,i.kind,i.seed);r={id:s,model:Cs(o.group,n),contacts:o.contacts}}t.postMessage(r,n)}}})();
`,Xn=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",ra],{type:"text/javascript;charset=utf-8"});function Pd(r){let t;try{if(t=Xn&&(self.URL||self.webkitURL).createObjectURL(Xn),!t)throw"";const e=new Worker(t,{name:r?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(ra),{name:r?.name})}}const vs="dogestudios",Zn=r=>["北","东北","东","东南","南","西南","西","西北"][Math.round(r/45)%8]+"风",Cd={camera:'<path d="M3.4 6.5H7l1.6-2.4h6.8L17 6.5h3.6c.8 0 1.4.6 1.4 1.4v10.3c0 .9-.6 1.6-1.5 1.6h-17c-.9 0-1.5-.7-1.5-1.6V8c0-.9.6-1.5 1.4-1.5Z"/><circle cx="12" cy="13" r="4"/><path d="M18.8 9.7h.1"/>',flask:'<path d="M8 3h8m-6 0v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3M8 13h8"/><path d="M10 17h.01M14 16h.01"/>',logo:'<path d="M5 15V7q0-4 7-4t7 4v8q0 2-2 2H7q-2 0-2-2ZM5 11h14M9 6h6M7 17l-3 4m13-4 3 4M7 20h10"/><circle cx="8.3" cy="14" r=".65"/><circle cx="15.7" cy="14" r=".65"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.9 2.4"/>',gear:'<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',compact:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',refresh:'<path d="M4 10a8.1 8.1 0 1 1 1 7M4 4v6h6"/>',marker:'<path d="M12 22c3-4 7-8 7-13A7 7 0 0 0 5 9c0 5 4 9 7 13Z"/><circle cx="12" cy="9" r="2.5"/>'};function ee(r){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.76"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Cd[r]}</svg>`}const Qe=(r,t,e)=>`<button class="tool" id="${r}" title="${e}" aria-label="${e}">${ee(t)}</button>`;function Jt(r,t,e,s,i){return`<label class="slider"><span>${t}<output id="${r}-value"></output></span>
    <input id="${r}" type="range" min="${e}" max="${s}" step="${i}"></label>`}function qt(r,t,e,s=i=>i===0?"关闭":i+" px"){return`<label class="setting"><span>${t}</span><select id="${r}">
    ${e.map(i=>`<option value="${i}">${s(i)}</option>`).join("")}</select></label>`}function Kn(){const r=navigator;return!!r.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(r.userAgent)||r.maxTouchPoints>0&&window.matchMedia?.("(pointer: coarse)").matches}function Ft(r,t){return`<label class="setting"><span>${t}</span><input type="checkbox" id="${r}" role="switch"></label>`}function Rd(){const r=Object.entries(Eo).map(([t,e])=>`<optgroup label="${e}">${Me.filter(s=>s.kind===t).map(s=>`<option value="${s.seed}">${s.name}</option>`).join("")}</optgroup>`).join("");return`
    <section class="popup panel chrome debug-panel" id="debug-panel" aria-label="场景调试" hidden>
      <header><strong>场景调试</strong>${Qe("close-debug","close","关闭调试面板")}</header>
      <label class="setting"><span>车站</span><select id="debug-city">
        <option id="debug-next" value="next">预告站</option>
        <option value="random">随机正常站</option>
        <option value="abandoned">废弃站台</option>
        ${r}
      </select></label>
      <button class="restore" id="debug-spawn">${ee("refresh")}刷新车站</button>
      <div class="divider"></div>
      <h2>异境航段</h2>
      <div class="debug-grid">${Object.entries(ys).map(([t,e])=>`<button data-passage="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      <h2>沿线景观</h2>
      <div class="debug-grid landmarks">${Object.entries($o).map(([t,e])=>`<button data-wonder="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      <h2>海面与天空</h2>
      <div class="debug-grid landmarks">${Object.entries($l).map(([t,e])=>`<button data-encounter="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      <h2>对向列车</h2>
      <div class="debug-grid landmarks">${Object.entries(Mh).map(([t,e])=>`<button data-train="${t}">${e}</button>`).join("")}</div>
      <div class="divider"></div>
      <h2>特殊事件</h2>
      <div class="debug-grid">${Object.entries(Ae).map(([t,e])=>`<button data-scene="${t}">${e.label}</button>`).join("")}</div>
      <p class="caption">近海雷击包含全屏白闪与镜头震动。事件结束后恢复原光照和天气。</p>
      <button class="restore" id="debug-auto">结束事件预览</button>
    </section>`}function Ld(){return`
  <div class="branding chrome"><span class="crest">${ee("logo")}</span>
    <div><h1>海上电车</h1><span>SEA RAILWAY</span></div>
  </div>
  <button id="view" class="view chrome" type="button" aria-pressed="false">
    ${ee("camera")}<span id="view-label">全景</span>
  </button>
  <div class="controls chrome">
    <button id="clock" class="clock" aria-label="调节时间流速" title="调节时间流速" aria-expanded="false">
      ${ee("clock")}<span class="clock-body"><b id="clock-time">--:--</b><small id="location"></small></span>
      <span id="multiplier">1×</span>
    </button>
    <div class="actions">
      <button id="debug" class="tool" aria-label="场景调试" aria-expanded="false" aria-controls="debug-panel" title="场景调试" hidden>
        ${ee("flask")}<span>调试</span>
      </button>
      ${Qe("settings","gear","场景设置")}${Qe("fullscreen","full","切换全屏 · F")}
    </div>
  </div>
  <section class="popup speed chrome" id="speed-panel" aria-label="时间流速" hidden>
    <header><strong>时间流速</strong>${Qe("close-speed","close","关闭调速")}</header>
    ${Jt("rate","昼夜光照",.5,ci,.1)}
    <div class="choices speeds">${[.5,1,10,50,ci].map(r=>`<button data-rate="${r}">${r}×</button>`).join("")}</div>
    <p class="caption">仅改变昼夜光照的流速。列车、站点和事件照常运行。点击「跟随当地」回到实时时刻。</p>
  </section>
  <section class="popup panel chrome" id="panel" aria-label="场景设置" hidden>
    <header><strong>场景设置</strong>${Qe("close-panel","close","关闭设置")}</header>
    <div class="tabs"><button data-tab="space" aria-pressed="true">时间与天气</button>
      <button data-tab="journey" aria-pressed="false">列车与车站</button>
      <button data-tab="graphics" aria-pressed="false">画面品质</button></div>
    <div class="pages">
      <div id="space" class="page">
        <label class="setting"><span class="place">${ee("marker")}观测地点</span>
          <select id="place">${De.map((r,t)=>`<option value="${t}">${r.name}</option>`).join("")}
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
        ${Jt("hour","时刻",0,24,1/60)}
        <div class="ticks"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        <div class="divider"></div>
        <div class="setting"><span>天气</span><button class="live" id="sync-weather">实时同步</button></div>
        <div class="choices" id="modes">${Object.entries(Ts).filter(([r])=>r!=="auto").map(([r,t])=>`<button data-mode="${r}">${t}</button>`).join("")}</div>
        <p class="caption" id="weather-hint">大雨可能触发雷击、全屏白闪及短暂震动。</p>
        <p class="caption" id="forecast"></p>
        ${qt("weatherPeriod","天气更新间隔",po,r=>r<60?r+" 秒":r/60+" 分钟")}
        <div class="divider"></div>
        ${Ft("wind-manual","自定义风场")}
        <p class="caption" id="wind-report"></p>
        <div id="wind-controls" hidden>
          ${Jt("wind-angle","来风方向",0,359,1)}
          ${Jt("wind-speed","风速",0,20,.1)}
        </div>
        <button class="restore" id="restore">${ee("refresh")}恢复真实时间和天气</button>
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
        ${Ft("stopAtStations","正常车站停车")}
        <p class="caption">到站开门，上下客共 10 秒。废弃站台直接通过。开始制动后，设置从下一站生效。</p>
        <div class="divider"></div>
        ${qt("stationFrequency","车站频率",As.map((r,t)=>t),r=>{const t=As[r];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">正常站和废弃站各占一半。间隔包含停车时间。穿越异境航段时，沿线车站会顺延。</p>
        <div class="divider"></div>
        ${qt("trafficFrequency","对向列车频率",zs.map((r,t)=>t),r=>{const t=zs[r];return t.label+" · "+t.min+"–"+t.max+" 秒"})}
        <p class="caption">对向电车和高铁独立停靠正常站。夜间偶尔驶来的幽灵列车只在废站停留 5 秒。</p>
        <div class="divider"></div>
        ${qt("crowd","人群密度",[0,.5,1,1.5],r=>["无人","稀疏","适中","热闹"][r*2])}
        <p class="caption">影响站台和车厢。夜间旅客较少，废弃站台始终无人。</p>
        <div class="divider"></div>
        ${Ft("closeView","随车近景")}
        <p class="caption">点右上角相机或按 V 切换。近景沿途看海，经过车站时从车头前方绕到站台侧。</p>
      </div>
      <div id="graphics" class="page" hidden>
        <div class="setting"><strong>画质预设</strong><output id="preset-name"></output></div>
        <div class="choices" id="presets" role="group" aria-label="画质预设">
          ${Object.keys(as).map(r=>`<button data-preset="${r}">${r}</button>`).join("")}
        </div>
        <p id="performance" class="caption"></p>
        ${qt("frameLimit","帧率上限",fo,r=>r?r+" FPS":"不限帧")}
        ${Ft("adaptive","自动调节画质")}
        ${Ft("powerSave","省电模式")}
        <p class="caption">自动调节以当前画质为上限，优先降低反射与阴影。省电模式最高 30 FPS。选择预设会退出这两种模式，保留帧率上限。</p>
        <div class="divider"></div>
        ${Jt("dpr","渲染分辨率 · DPR",.5,qi,.1)}
        ${Ft("antialias","边缘抗锯齿")}
        ${Ft("multisample","增强多重采样")}
        <p class="caption">低配设备建议使用 1× 分辨率，打开边缘抗锯齿，关闭增强多重采样。</p>
        ${Ft("outline","手绘轮廓")}
        ${Jt("inkWeight","手绘线宽",.5,1.8,.1)}
        ${qt("shadows","阴影贴图",co)}
        ${Ft("cloudShadows","移动云影")}
        ${Ft("highlights","手绘星芒与高光")}
        ${qt("windowReflection","车窗动态倒影",uo)}
        ${qt("reflection","海面反射",ui)}
        ${Ft("fullReflection","每帧更新反射")}
        ${qt("detail","模型与海面细节",[0,1,2,3],r=>["精简","标准","精细","最高"][r])}
        <div class="divider"></div>
        ${qt("cloudSegments","云模型精度",rr,r=>r===6?"精简":r===12?"标准":"精细")}
        ${Jt("cloudCount","云群数量上限",2,_s,1)}
        ${Jt("flora","水草与鱼群密度",0,Ve,.1)}
        ${Jt("particles","天气与特效密度",0,Ve,.1)}
      </div>
    </div>
  </section>
  ${Rd()}
  <div id="notice" role="status" aria-live="polite">
    <div><div id="arrival"></div><small id="district"></small></div>
  </div>
  <div id="hint" role="status" hidden></div><div id="impact" aria-hidden="true"></div>`}class Id{constructor(t,e,s,i){y(this,"root",document.createElement("div"));y(this,"abort",new AbortController);y(this,"idle");y(this,"hintTimer");y(this,"active",null);y(this,"matched",0);y(this,"unlocked",!1);y(this,"lastPreview");y(this,"lastPassage");y(this,"lastPassagePreview");y(this,"lastCity");y(this,"lastMinute",-1);y(this,"lastReport");y(this,"lastMode","");y(this,"lastHour",0);y(this,"announcement");y(this,"get",t=>this.root.querySelector("#"+t));y(this,"buttons",t=>Array.from(this.root.querySelectorAll(t)));y(this,"listen",(t,e,s)=>t.addEventListener(e,s,{signal:this.abort.signal}));y(this,"wake",()=>{this.root.classList.remove("idle"),document.documentElement.classList.remove("no-pointer"),clearTimeout(this.idle),this.active||(this.idle=window.setTimeout(()=>{this.root.classList.add("idle"),document.documentElement.classList.add("no-pointer")},3e3))});y(this,"lastWhite",0);this.state=e,this.changed=s,this.debug=i,this.root.className="hud",this.root.innerHTML=Ld(),t.append(this.root);const n=(o,a)=>this.listen(this.get(o),"click",a);n("view",()=>this.setView(!this.state.closeView)),n("clock",()=>this.open("speed-panel")),n("settings",()=>this.open("panel")),n("close-panel",()=>this.open(null)),n("close-speed",()=>this.open(null)),n("fullscreen",()=>void this.fullscreen()),this.listen(document,"fullscreenchange",()=>{this.get("fullscreen").innerHTML=ee(document.fullscreenElement?"compact":"full")}),this.listen(window,"pointermove",this.wake),this.listen(window,"pointerdown",o=>{this.wake(),this.active&&o.target instanceof Element&&!o.target.closest(".popup,#clock,#settings,#debug")&&this.open(null)}),this.listen(window,"keydown",o=>{this.wake();const a=o;if(a.key==="Escape"&&this.open(null),a.target instanceof HTMLElement&&(a.target.isContentEditable||a.target.matches("input,select,textarea"))){this.matched=0;return}this.unlocked||this.unlock(a),!a.repeat&&!a.ctrlKey&&!a.metaKey&&!a.altKey&&a.key.toLowerCase()==="v"&&this.setView(!this.state.closeView),!a.repeat&&!a.ctrlKey&&!a.metaKey&&!a.altKey&&a.key.toLowerCase()==="f"&&this.fullscreen()}),this.buttons("[data-tab]").forEach(o=>{this.listen(o,"click",()=>{const a=o.dataset.tab;for(const l of this.buttons("[data-tab]"))l.setAttribute("aria-pressed",String(o===l));this.get("journey").hidden=a!=="journey",this.get("graphics").hidden=a!=="graphics",this.get("space").hidden=a!=="space"})}),this.listen(window,"blur",()=>{this.matched=0}),this.listen(window,"pagehide",()=>{this.matched=0,this.get("debug-code").value="",this.get("code-error").hidden=!0,this.get("debug-entry").hidden=!Kn(),this.unlocked&&(this.unlocked=!1,this.debug.trigger({kind:"auto"}),this.get("debug").hidden=!0,this.active==="debug-panel"&&this.open(null),this.get("hint").hidden=!0)}),this.bindDebug(),this.bindTime(),this.bindQuality(),this.bindJourney(),this.sync(),this.wake()}unlock(t){if(t.repeat||t.key==="Shift")return;if(t.isComposing||t.ctrlKey||t.metaKey||t.altKey||t.key.length!==1){this.matched=0;return}const e=vs.slice(0,this.matched)+t.key.toLowerCase();for(this.matched=e.length;this.matched>0&&!vs.startsWith(e.slice(-this.matched));)this.matched--;this.matched===vs.length&&this.enableDebug()}enableDebug(){this.unlocked=!0,this.matched=0,this.get("debug-entry").hidden=!0,this.get("debug").hidden=!1,this.message("已开启场景调试")}bindDebug(){const t=this.get("debug-entry"),e=this.get("debug-code"),s=this.get("code-error");if(t.hidden=!Kn(),this.listen(e,"input",()=>{s.hidden=!0,e.removeAttribute("aria-invalid")}),this.listen(t,"submit",n=>{if(n.preventDefault(),e.value.trim().toLowerCase()!==vs){s.hidden=!1,e.setAttribute("aria-invalid","true"),e.focus(),e.select();return}e.value="",e.removeAttribute("aria-invalid"),e.blur(),this.enableDebug(),this.syncDebug(),this.open("debug-panel"),this.get("debug-panel").scrollTop=0}),window.visualViewport&&!t.hidden){const n=()=>{const o=window.visualViewport,a=this.get("panel"),l=a.contains(document.activeElement)&&document.activeElement instanceof HTMLInputElement&&["text","number"].includes(document.activeElement.type);a.classList.toggle("editing",l),l&&(a.style.setProperty("--visible-height",o.height+"px"),a.style.setProperty("--visible-top",o.offsetTop+"px"),document.activeElement?.scrollIntoView({block:"nearest"}))};this.listen(window.visualViewport,"resize",n),this.listen(this.get("panel"),"focusin",n),this.listen(this.get("panel"),"focusout",()=>this.get("panel").classList.remove("editing"))}const i=n=>{if(!this.unlocked)return;(n.kind==="station"||n.kind==="wonder"||n.kind==="passage")&&this.announcement?.cancel();const o=this.debug.trigger(n);if(o){this.message(o);return}this.syncDebug(),this.open(null),n.kind==="passage"&&this.message("预览 · "+ys[n.scene]),n.kind==="preview"&&this.message("预览 · "+Ae[n.event].label),n.kind==="auto"&&this.message("已恢复当前时空设置")};this.listen(this.get("debug"),"click",()=>{this.unlocked&&(this.syncDebug(),this.open("debug-panel"))}),this.listen(this.get("close-debug"),"click",()=>this.open(null)),this.listen(this.get("debug-spawn"),"click",()=>{const n=this.get("debug-city").value,o=n==="random"||n==="abandoned"?n:Me.find(a=>a.seed===Number(n))??"next";i({kind:"station",choice:o})});for(const n of this.buttons("[data-passage]"))this.listen(n,"click",()=>i({kind:"passage",scene:n.dataset.passage}));for(const n of this.buttons("[data-wonder]"))this.listen(n,"click",()=>i({kind:"wonder",site:n.dataset.wonder}));for(const n of this.buttons("[data-encounter]"))this.listen(n,"click",()=>i({kind:"encounter",scene:n.dataset.encounter}));for(const n of this.buttons("[data-train]"))this.listen(n,"click",()=>i({kind:"train",train:n.dataset.train}));for(const n of this.buttons("[data-scene]"))this.listen(n,"click",()=>i({kind:"preview",event:n.dataset.scene}));this.listen(this.get("debug-auto"),"click",()=>i({kind:"auto"}))}syncDebug(){this.lastCity=this.debug.nextCity,this.lastPreview=this.debug.preview,this.get("debug-next").textContent="预告站 · "+this.lastCity.name,this.lastPassagePreview=this.debug.previewPassage;const t=this.lastPreview?Ae[this.lastPreview].label:this.lastPassagePreview?ys[this.lastPassagePreview]:"";this.get("debug-auto").hidden=!t;const e=this.get("debug");e.classList.toggle("playing",!!t),e.title=t?"场景调试 · 正在预览"+t:"场景调试";for(const s of this.buttons("[data-passage]"))s.setAttribute("aria-pressed",String(s.dataset.passage===this.lastPassagePreview));e.setAttribute("aria-label",e.title);for(const s of this.buttons("[data-scene]"))s.setAttribute("aria-pressed",String(s.dataset.scene===this.lastPreview))}open(t){this.active=this.active===t?null:t,this.get("panel").hidden=this.active!=="panel",this.get("speed-panel").hidden=this.active!=="speed-panel",this.get("debug-panel").hidden=this.active!=="debug-panel",this.get("debug").setAttribute("aria-expanded",String(this.active==="debug-panel")),this.get("settings").setAttribute("aria-expanded",String(this.active==="panel")),this.get("clock").setAttribute("aria-expanded",String(this.active==="speed-panel")),this.wake()}commit(t){this.lastMinute=-1,this.sync(),mr(this.state),this.changed(t)}bindTime(){const t=n=>this.get(n),e=this.state,s=this.get("weatherPeriod");s.value=String(e.weatherPeriod),this.listen(s,"change",()=>{e.weatherPeriod=Number(s.value),this.commit("poll")}),this.listen(this.get("place"),"change",()=>{const n=Number(t("place").value);if(n<0){t("latitude").focus();return}e.place={...De[n]},this.commit("place")}),this.listen(this.get("coordinates"),"submit",n=>{n.preventDefault();const o=t("latitude").valueAsNumber,a=t("longitude").valueAsNumber,l=De.find(h=>h.lat===o&&h.lon===a);e.place=l?{...l}:{name:"自定义",lat:o,lon:a,tz:""},this.commit("place")}),this.listen(t("hour"),"input",()=>{e.manualHour=t("hour").valueAsNumber,this.lastHour=e.manualHour,this.commit("time")});const i=n=>{e.manualHour===null&&(e.rate!==1||n!==1)&&(e.manualHour=this.lastHour),e.rate=n,this.commit("rate")};this.listen(t("rate"),"input",()=>i(t("rate").valueAsNumber)),this.listen(t("wind-manual"),"change",()=>{const n=this.lastReport??fi(e.place),o=pi(be(n,e.weather));e.wind=t("wind-manual").checked?{direction:Math.round(o.direction)%360,speed:Math.min(20,Math.round(o.speed*10)/10)}:null,this.commit("wind")});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"input",()=>{e.wind&&(e.wind.direction=t("wind-angle").valueAsNumber,e.wind.speed=t("wind-speed").valueAsNumber,this.updateBar(n),this.lastMinute=-1)});for(const n of["wind-angle","wind-speed"])this.listen(t(n),"change",()=>this.commit("wind"));this.buttons("[data-rate]").forEach(n=>this.listen(n,"click",()=>{i(Number(n.dataset.rate))})),this.buttons("[data-mode]").forEach(n=>this.listen(n,"click",()=>{e.weather=n.dataset.mode,this.commit("weather")})),this.listen(this.get("sync-time"),"click",()=>{e.rate=1,e.manualHour=null,this.commit("time")}),this.listen(this.get("sync-weather"),"click",()=>{e.weather="auto",this.commit("weather")}),this.listen(this.get("restore"),"click",()=>{e.manualHour=null,e.rate=1,e.weather="auto",e.wind=null,this.commit("restore")})}setView(t){this.state.closeView=t,this.syncView(),this.commit("view")}syncView(){const t=this.state.closeView,e=this.get("view");this.get("closeView").checked=t,this.get("view-label").textContent=t?"随车近景":"全景",e.title=t?"切换至列车全景 · V":"切换至随车近景 · V",e.setAttribute("aria-label",e.title),e.setAttribute("aria-pressed",String(t))}bindJourney(){const t=this.get("stopAtStations");t.checked=this.state.stopAtStations,this.listen(t,"change",()=>{this.state.stopAtStations=t.checked,this.commit("journey")});const e=this.get("closeView");this.listen(e,"change",()=>this.setView(e.checked));for(const s of["stationFrequency","trafficFrequency","crowd"]){const i=this.get(s);i.value=String(this.state[s]),this.listen(i,"change",()=>{this.state[s]=Number(i.value),this.commit("journey")})}this.syncView()}bindQuality(){const t=this.state,e=t.quality,s=Object.keys(e),i=["adaptive","powerSave"],n=this.buttons("[data-preset]"),o=this.get("frameLimit"),a=()=>{const l=dr(e);this.get("preset-name").textContent=l;for(const h of n)h.setAttribute("aria-pressed",String(h.dataset.preset===l));for(const h of s){const c=this.get(h);c.type==="checkbox"?c.checked=!!e[h]:c.value=String(e[h]),this.updateBar(h)}this.get("inkWeight").disabled=!e.outline,this.get("multisample").disabled=!e.antialias,this.get("fullReflection").disabled=!e.reflection&&!e.windowReflection;for(const h of i)this.get(h).checked=t[h];o.value=String(t.frameLimit)};for(const l of n)this.listen(l,"click",()=>{Object.assign(e,as[l.dataset.preset]),t.adaptive=t.powerSave=!1,a(),this.commit("quality")});this.listen(o,"change",()=>{t.frameLimit=Number(o.value),this.commit("quality")});for(const l of i){const h=this.get(l);this.listen(h,"change",()=>{t[l]=h.checked,this.commit("quality")})}for(const l of s){const h=this.get(l);h.type==="range"&&this.listen(h,"input",()=>this.updateBar(l)),this.listen(h,"change",()=>{Object.assign(e,{[l]:h.type==="checkbox"?h.checked:Number(h.value)}),a(),this.commit("quality")})}a()}performance(t,e,s,i){const n=go(this.state),o=[e.x+" × "+e.y,i===void 0?"测量中":Math.round(i)+" FPS"];n&&o.push("上限 "+n),this.state.powerSave&&o.push("省电"),this.state.adaptive&&o.push(s?"自动降低 "+s+" 级":"自动 · 原画质"),t.dpr<this.state.quality.dpr&&o.push("实际 "+t.dpr.toFixed(2)+"×"),this.get("performance").textContent=o.join(" · ")}updateBar(t){const e=this.get(t);if(e.type!=="range")return;const s=e.valueAsNumber,i=(s-Number(e.min))/(Number(e.max)-Number(e.min));e.style.setProperty("--progress",i*100+"%"),this.get(t+"-value").textContent=t==="hour"?an(s):t==="wind-angle"?Zn(s)+" · "+s+"°":t==="wind-speed"?s.toFixed(1)+" m/s":t==="dpr"||t==="rate"||t==="inkWeight"?s.toFixed(1)+"×":t==="flora"||t==="particles"?Math.round(s*100)+"%":String(s)}sync(){const t=this.state,e=(s,i)=>{this.get(s).value=String(i)};e("place",De.findIndex(s=>s.lat===t.place.lat&&s.lon===t.place.lon)),e("latitude",t.place.lat),e("longitude",t.place.lon),e("rate",t.rate),this.updateBar("rate"),this.get("multiplier").textContent=t.rate.toFixed(1)+"×",this.get("sync-time").setAttribute("aria-pressed",String(t.manualHour===null&&t.rate===1)),this.get("sync-weather").setAttribute("aria-pressed",String(t.weather==="auto")),this.get("wind-manual").checked=!!t.wind,this.get("wind-controls").hidden=!t.wind,t.wind&&(e("wind-angle",t.wind.direction),e("wind-speed",t.wind.speed),this.updateBar("wind-angle"),this.updateBar("wind-speed"));for(const s of this.buttons("[data-rate]"))s.setAttribute("aria-pressed",String(Number(s.dataset.rate)===t.rate));for(const s of this.buttons("[data-mode]"))s.setAttribute("aria-pressed",String(s.dataset.mode===t.weather))}tick(t,e,s=0){this.lastWhite!==s&&(this.get("impact").style.opacity=String(s),this.lastWhite=s),this.unlocked&&(this.lastCity!==this.debug.nextCity||this.lastPreview!==this.debug.preview||this.lastPassagePreview!==this.debug.previewPassage)&&this.syncDebug(),this.lastHour=t;const i=Math.floor(t*60);if(this.lastMinute===i&&this.lastReport===e&&this.lastMode===this.state.weather&&this.lastPassage===this.debug.passage)return;this.lastPassage=this.debug.passage,this.lastReport=e,this.lastMinute=i,this.lastMode=this.state.weather;const n=Ao(this.lastPassage,be(e,this.state.weather)),o=n.kind,a=pi(n,this.state.wind),l=this.state.wind?"手动":n.wind?"气象观测":"随天气变化";this.get("wind-report").textContent=l+" · "+(a.speed===0?"静风":Zn(a.direction)+" · "+a.speed.toFixed(1)+" m/s"),this.get("weather-hint").textContent=o==="moderateSnow"||o==="heavySnow"?"持续降雪 20 秒后结冰，结冰后"+(o==="heavySnow"?" 20～40 秒":" 30～60 秒")+"逐渐积雪。":"大雨可能触发雷击、全屏白闪及短暂震动。",this.get("location").textContent=(this.lastPassage?ys[this.lastPassage]:this.state.place.name)+" · "+Ts[o],this.get("clock-time").textContent=an(this.lastHour);const h=this.get("hour");h.matches(":active")||(h.value=String(Math.floor(t*60)/60)),this.updateBar("hour"),this.get("zone").textContent=e.tz||"按经度估算时区";const c=e.sunrise&&e.sunset?"  ·  日出 "+e.sunrise.slice(11,16)+"  日落 "+e.sunset.slice(11,16):"";this.get("forecast").textContent=e.offline?"离线天气 · "+Ts[e.kind]+"  /  Open-Meteo":"Open-Meteo  ·  云量 "+Math.round(e.cloud*100)+"%"+c}pass(t,e=!1){this.get("arrival").textContent=(e?"到站 · ":"正在经过 · ")+t.name,this.get("district").textContent=Eo[t.kind],this.announcement?.cancel(),this.announcement=this.get("notice").animate([{opacity:0,transform:"translate(-50%, 10px)",offset:0,easing:"ease-out"},{opacity:1,transform:"translate(-50%, 0)",offset:.34/2.8},{opacity:1,transform:"translate(-50%, 0)",offset:2.34/2.8,easing:"ease-in-out"},{opacity:0,transform:"translate(-50%, -7px)",offset:1}],{duration:2800,easing:"linear"})}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.message("当前宿主由系统控制全屏")}}message(t){const e=this.get("hint");e.textContent=t,e.hidden=!1,clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>e.hidden=!0,3e3)}dispose(){clearTimeout(this.idle),clearTimeout(this.hintTimer),this.announcement?.cancel(),this.abort.abort(),this.root.remove(),document.documentElement.classList.remove("no-pointer")}}class Ed{constructor(){y(this,"level",0);y(this,"elapsed",0);y(this,"frames",0);y(this,"slow",0);y(this,"stable",0);y(this,"recoveryWindows",8);y(this,"sinceUpgrade",1/0)}reset(t){this.elapsed=this.frames=this.slow=this.stable=0,t&&(this.level=0,this.recoveryWindows=8,this.sinceUpgrade=1/0)}sample(t,e,s){if(t<=0||(this.elapsed+=t,this.frames++,this.elapsed<2))return;const i=this.frames/this.elapsed;return this.elapsed=this.frames=0,s&&(this.sinceUpgrade++,this.slow=i<e*.84?this.slow+1:0,this.stable=i>=e*.955?this.stable+1:0,this.slow>=2&&this.level<4?(this.sinceUpgrade<=4&&(this.recoveryWindows=Math.min(60,this.recoveryWindows*2)),this.level++,this.sinceUpgrade=1/0,this.reset(!1)):this.stable>=this.recoveryWindows&&this.level>0&&(this.level--,this.sinceUpgrade=0,this.reset(!1))),i}}function Nd(r){const t=pr(),e=new br(t.place,t.weatherPeriod),s=new Ed;let i=nn(t,0),n,o=-1/0,a=0;const l=new vr,h=new Ds(42,1,.11,650),c=new dl(h,t.closeView),u=window.matchMedia?.("(prefers-reduced-motion: reduce)"),p=new AbortController,f=window;let m=!1,d=!1,g=!1,v=!1,x=0,w=0,b=0,M=e.report.tz;function S(){n=void 0,M=e.report.tz,l.setHour(t.manualHour,M,e.report.offset)}S();function A(){const E=new $a({alpha:!1,antialias:!1,powerPreference:"high-performance",stencil:!1});return E.domElement.setAttribute("aria-label","海上电车实时三维场景"),r.prepend(E.domElement),E.domElement.addEventListener("webglcontextlost",B=>{B.preventDefault(),E===k&&(g=!0,F(),I.message("图形上下文已暂停，正在等待恢复"))}),E.domElement.addEventListener("webglcontextrestored",()=>{E===k&&(g=!1,L(),F())}),E}const k=A(),z=k.getContext(),P=Math.min(k.capabilities.maxTextureSize,z.getParameter(z.MAX_RENDERBUFFER_SIZE)),_=new qc((E,B)=>I.pass(E,B),Td,()=>new Pd({name:"sea-scenery"}));_.configureJourney(t);const I=new Id(r,t,E=>{(E==="place"||E==="time"||E==="weather"||E==="restore")&&_.cancelPreview(),E==="place"&&e.setPlace(t.place),(E==="time"||E==="restore"||E==="place")&&S(),E==="poll"&&e.setPeriod(t.weatherPeriod),(E==="journey"||E==="view")&&_.configureJourney(t),E==="quality"&&(s.reset(!0),L())},_);function L(){const E=Math.max(1,r.clientWidth),B=Math.max(1,r.clientHeight),J=E/B;i=nn(t,s.level);const j=i.antialias&&i.multisample?8388608:16777216;i.dpr=Math.min(i.dpr,P/Math.max(E,B),Math.sqrt(j/(E*B))),i.shadows=Math.min(i.shadows,P),i.reflection=Math.min(i.reflection,P,Math.floor(P*J)),i.windowReflection=Math.min(i.windowReflection,P);const ut=_.palette.u.uViewport.value;(k.getPixelRatio()!==i.dpr||ut.x!==Math.floor(E*i.dpr)||ut.y!==Math.floor(B*i.dpr))&&k.setDrawingBufferSize(E,B,i.dpr),c.resize(E,B),_.configure(i,E,B),I.performance(i,ut,s.level),s.reset(!1),a=0}function C(E){if(!d)return;const B=go(t);if(B&&E+.5<a){w=requestAnimationFrame(C);return}if(B){const St=1e3/B;a=(a&&E-a<St?a:E)+St}const J=b===0?0:at((E-b)/1e3,0,1);b=E,M!==e.report.tz&&S();const j=l.tick(J,t.rate,M,e.report.offset);(!n||Math.abs(j.utc-o)>=1e3)&&(n=ji(j.utc,t.place.lat,t.place.lon),o=j.utc);const ut=be(e.report,t.weather);_.update(J,n,ut,j.dateId,i,t.wind);const gt=c.update(J,t.closeView,x,_.route.platformOrbit,_.platformProximity,_.doubleStop,u?.matches,_.traffic.proximity,_.palette.u.uPassage.value.x,_.palette.u.uPassage.value.y,_.palette.u.uHarbor.value.x,_.route.passage.age,_.passage==="starry",_.branch.guide);_.storm.shake(h),_.draw(k,h,gt),I.tick(j.hour,e.report,_.storm.white);const vt=s.level,dt=s.sample(J,Math.min(B||60,60),t.adaptive);vt!==s.level&&L(),dt!==void 0&&I.performance(i,_.palette.u.uViewport.value,s.level,dt),w=requestAnimationFrame(C)}function F(){const E=!document.hidden&&!m&&!g&&!v;E!==d&&(d=E,e.setActive(E),b=a=0,s.reset(!1),n=void 0,E?w=requestAnimationFrame(C):cancelAnimationFrame(w))}const N=E=>{m=E,F()};f.wallpaperPropertyListener={setPaused:N},f.livelyWallpaperPlaybackChanged=E=>{try{const B=typeof E=="string"?JSON.parse(E):E;typeof B?.IsPaused=="boolean"&&N(B.IsPaused)}catch{}};const D={signal:p.signal};return window.addEventListener("resize",L,D),window.addEventListener("pointermove",E=>{E.target instanceof Element&&E.target.closest(".popup,.view,.controls")||(x=at(2*E.clientX/Math.max(1,innerWidth)-1,-1,1)*we.range)},D),document.addEventListener("pointerleave",()=>x=0,D),document.addEventListener("visibilitychange",F,D),window.addEventListener("pagehide",()=>N(!0),D),window.addEventListener("pageshow",E=>{E.persisted&&_.refreshClouds(),N(!1)},D),L(),F(),()=>{v=!0,F(),p.abort(),delete f.wallpaperPropertyListener,delete f.livelyWallpaperPlaybackChanged,I.dispose(),_.dispose(),k.dispose(),k.domElement.remove()}}const Ns=document.querySelector("#app"),Dd=Object.assign({"./assets/models/along.srm":Xa,"./assets/models/architecture.srm":Za,"./assets/models/coast.srm":Ka,"./assets/models/crossing.srm":Ya,"./assets/models/harbor.srm":Ja,"./assets/models/landscape.srm":Qa,"./assets/models/passengers.srm":tr,"./assets/models/polar.srm":er,"./assets/models/reef.srm":sr,"./assets/models/starry.srm":ir,"./assets/models/stations.srm":nr,"./assets/models/train.srm":or,"./assets/models/whale.srm":ar});async function Fd(){const r=document.createElement("div");return r.className="departure",r.textContent="海上电车　·　准备发车",Ns.append(r),await Promise.all(Object.entries(Dd).map(async([t,e])=>{const s=await fetch(e);if(!s.ok||!s.body)throw new Error(t+" HTTP "+s.status);const i=await new Response(s.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();Po(i,/\/(architecture|stations|coast|along)\.srm$/.test(t))})),r.remove(),Nd(Ns)}Fd().then(r=>{}).catch(r=>{console.error(r),Ns.classList.add("fatal"),Ns.textContent="无法启动海上电车。请确认模型资源可访问，并使用支持 WebGL 2 的新版浏览器。"});
