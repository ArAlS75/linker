'use strict';
/* QR Studio — фирменные QR-коды в интерфейсе Gradient Studio.
   Матрица: qrcode-generator (UTF-8). Проверка: jsQR. Градиентная заливка и фон: движок Фоннера (WebGL1). */
(() => {
const $=id=>document.getElementById(id);
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const EFFECTS=['Fabric','Wave','Blobs','Flux','Liquid','Satin','Eclipse','Rays','Mesh','Linear','Radial'];
const MODE_IDS=[0,1,2,3,4,5,6,7,10,11,12];
const BRAND=[{n:'Синий',c:'#091A68'},{n:'Оранжевый',c:'#F4560F'},{n:'Белый',c:'#FFFFFF'},{n:'Чёрный',c:'#000000'},{n:'Тёмно-синий',c:'#040723'},{n:'Светло-синий',c:'#152DA9'},{n:'Рыжий',c:'#FF7836'},{n:'Серый',c:'#3B3B3B'}];
/*@LOGO@*/
/*@ENGINE@*/
/*@COLOR@*/
function hex(v){const s=String(v).trim().replace(/^#/,'');if(/^[0-9a-f]{3}$/i.test(s))return '#'+s.split('').map(c=>c+c).join('').toUpperCase();return /^[0-9a-f]{6}$/i.test(s)?'#'+s.toUpperCase():null;}

/* ---------- model ---------- */
const SHAPES=['Квадраты','Точки','Плавные','Ромбы','Вертикали','Горизонтали','Россыпь','Искры'];
const EYES=['Квадрат','Мягкие','Круг','Лист','Капля','Смешанные'];
const TYPES=[
 {k:'url',n:'Ссылка',f:[['url','Адрес','example.com','url']]},
 {k:'text',n:'Текст',f:[['text','Текст','Любой текст','area']]},
 {k:'wifi',n:'Wi‑Fi',f:[['ssid','Сеть','Название сети'],['pass','Пароль','Пароль сети'],['enc','Защита',['WPA','WEP','Нет']]]},
 {k:'vcard',n:'Визитка',f:[['name','Имя','Имя Фамилия'],['phone','Телефон','+7 900 000-00-00','tel'],['email','Почта','name@example.com','email'],['org','Компания','Название'],['site','Сайт','example.com','url']]},
 {k:'email',n:'Письмо',f:[['mail','Кому','name@example.com','email'],['subject','Тема','Тема письма'],['body','Текст','Текст письма','area']]},
 {k:'tel',n:'Телефон',f:[['tel','Номер','+7 900 000-00-00','tel']]}];
const RANGES={angle:['Угол',0,360,v=>v+'°'],scale:['Масштаб',30,200],folds:['Складки',0,100],round:['Скругление',0,100],gap:['Зазор',0,40],margin:['Поля',0,8],plate:['Подложка',0,100],bgScale:['Масштаб',30,200],logoSize:['Размер',10,30]};
const defaults={v:1,type:'url',data:{url:'https://koleya.media/',text:'',ssid:'',pass:'',enc:'WPA',name:'',phone:'',email:'',org:'',site:'',mail:'',subject:'',body:'',tel:''},
 ec:'Q',shape:2,eyes:1,colors:['#000000','#000000','#000000'],eye:'',background:'#FFFFFF',theme:'light',
 fill:'solid',fx:4,fxSeed:1842,angle:135,scale:100,folds:30,round:70,gap:0,margin:3,
 bg:'color',bgFx:0,bgSeed:512,bgScale:100,plate:100,
 logo:'none',logoText:'QR',logoSize:22,logoImg:'',logoName:'',cap:'none',capText:'Сканируй меня',out:2048};
function valid(s){if(!s||typeof s!=='object')return null;const r=structuredClone(defaults);
 if(TYPES.some(t=>t.k===s.type))r.type=s.type;
 if(s.data&&typeof s.data==='object')for(const k in r.data)if(typeof s.data[k]==='string')r.data[k]=s.data[k].slice(0,2500);
 if(!['WPA','WEP','Нет'].includes(r.data.enc))r.data.enc='WPA';
 if(['L','M','Q','H'].includes(s.ec))r.ec=s.ec;
 const I=(k,a,b)=>{const n=Number(s[k]);if(Number.isFinite(n))r[k]=clampN(Math.round(n),a,b);};
 I('shape',0,SHAPES.length-1);I('eyes',0,EYES.length-1);I('fx',0,EFFECTS.length-1);I('bgFx',0,EFFECTS.length-1);I('fxSeed',0,999999);I('bgSeed',0,999999);
 for(const k in RANGES)I(k,RANGES[k][1],RANGES[k][2]);
 if(Array.isArray(s.colors)&&s.colors.length===3&&s.colors.every(c=>hex(c)))r.colors=s.colors.map(hex);
 if('eye' in s)r.eye=s.eye===''?'':(hex(s.eye||'')||r.eye);
 if(hex(s.background||''))r.background=hex(s.background);
 r.theme=s.theme==='dark'?'dark':'light';
 r.fill='solid';r.bg=s.bg==='none'?'none':'color';/* gradient fill and gradient background were removed: modules are one colour */
 if(['none','brand','text','file'].includes(s.logo))r.logo=s.logo;
 if(typeof s.logoText==='string')r.logoText=s.logoText.slice(0,3);
 if(typeof s.logoImg==='string'&&/^data:image\/(png|jpeg|webp|svg\+xml)[;,]/.test(s.logoImg))r.logoImg=s.logoImg;
 if(r.logo==='file'&&!r.logoImg)r.logo='none';
 r.logoName=typeof s.logoName==='string'?s.logoName.slice(0,60):'';
 r.cap='none';/* caption UI removed: older saved states fall back to no caption */
 if(typeof s.capText==='string')r.capText=s.capText.slice(0,40);
 if([1024,2048,4096].includes(+s.out))r.out=+s.out;
 return r;}
const LS='qr-studio-v2';/* v2: the default became black on white, so everyone starts from it once (favourites keep their own keys) */
let state=structuredClone(defaults);try{const v=valid(JSON.parse(localStorage.getItem(LS)||'null'));if(v)state=v;}catch{}
const save=(()=>{let t;return()=>{clearTimeout(t);t=setTimeout(()=>{try{localStorage.setItem(LS,JSON.stringify(state));}catch{try{localStorage.setItem(LS,JSON.stringify({...state,logoImg:'',logo:state.logo==='file'?'none':state.logo}));}catch{}}},400);};})();
let toastT;function toast(m){$('toast').textContent=m;$('toast').classList.add('visible');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('visible'),3400);}

/* ---------- payload ---------- */
const EXAMPLE='https://example.com';
const wesc=s=>String(s).replace(/([\\;,:"])/g,'\\$1');
function payload(st){const d=st.data;switch(st.type){
 case 'url':{let v=d.url.trim();if(!v)return '';if(/\s/.test(v)||!/[.:]/.test(v))return v;if(!/^[a-z][a-z0-9+.-]*:/i.test(v))v='https://'+v;return v;}
 case 'text':return d.text;
 case 'wifi':{if(!d.ssid.trim())return '';const T=d.enc==='Нет'?'nopass':d.enc;return 'WIFI:T:'+T+';S:'+wesc(d.ssid)+';'+(T==='nopass'?'':'P:'+wesc(d.pass)+';')+';';}
 case 'vcard':{if(![d.name,d.phone,d.email,d.org,d.site].some(x=>x.trim()))return '';const nm=d.name.trim(),parts=nm.split(/\s+/);const first=parts.slice(0,-1).join(' ')||parts[0]||'',last=parts.length>1?parts[parts.length-1]:'';
  const L=['BEGIN:VCARD','VERSION:3.0','N:'+last+';'+first+';;;','FN:'+nm];if(d.org.trim())L.push('ORG:'+d.org.trim());if(d.phone.trim())L.push('TEL;TYPE=CELL:'+d.phone.trim());if(d.email.trim())L.push('EMAIL:'+d.email.trim());if(d.site.trim())L.push('URL:'+d.site.trim());L.push('END:VCARD');return L.join('\n');}
 case 'email':{if(!d.mail.trim())return '';const q=[];if(d.subject.trim())q.push('subject='+encodeURIComponent(d.subject.trim()));if(d.body.trim())q.push('body='+encodeURIComponent(d.body));return 'mailto:'+d.mail.trim()+(q.length?'?'+q.join('&'):'');}
 case 'tel':{const v=d.tel.replace(/[^\d+]/g,'');return v?'tel:'+v:'';}}return '';}
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
const qrMemo={key:null,res:null};
function buildQR(st){let text=payload(st),example=false;if(!text){text=EXAMPLE;example=true;}const key=st.ec+'\u0000'+text;
 if(qrMemo.key===key)return {...qrMemo.res,example};let res;
 try{const q=qrcode(0,st.ec);q.addData(text,'Byte');q.make();const n=q.getModuleCount(),m=new Uint8Array(n*n);for(let r=0;r<n;r++)for(let c=0;c<n;c++)m[r*n+c]=q.isDark(r,c)?1:0;res={text,n,m,version:(n-17)/4};}
 catch(e){res={text,err:'Слишком много данных для одного QR-кода. Сократите текст или понизьте коррекцию.'};}
 qrMemo.key=key;qrMemo.res=res;return {...res,example};}

/* ---------- geometry ---------- */
const f=v=>+v.toFixed(2);
/* rounded rectangle, radii [tl,tr,br,bl]; rev draws it the other way round (a hole under nonzero fill) */
function rr(x,y,w,h,R,rev){const mx=Math.min(w,h)/2;const [a,b,c,d]=R.map(v=>Math.max(0,Math.min(v,mx)));const A=(r,X,Y,s)=>r?'A'+f(r)+' '+f(r)+' 0 0 '+s+' '+f(X)+' '+f(Y):'L'+f(X)+' '+f(Y);
 if(!rev)return 'M'+f(x+a)+' '+f(y)+'L'+f(x+w-b)+' '+f(y)+A(b,x+w,y+b,1)+'L'+f(x+w)+' '+f(y+h-c)+A(c,x+w-c,y+h,1)+'L'+f(x+d)+' '+f(y+h)+A(d,x,y+h-d,1)+'L'+f(x)+' '+f(y+a)+A(a,x+a,y,1)+'Z';
 return 'M'+f(x+a)+' '+f(y)+A(a,x,y+a,0)+'L'+f(x)+' '+f(y+h-d)+A(d,x+d,y+h,0)+'L'+f(x+w-c)+' '+f(y+h)+A(c,x+w,y+h-c,0)+'L'+f(x+w)+' '+f(y+b)+A(b,x+w-b,y,0)+'Z';}
const circ=(cx,cy,r,rev)=>{const s=rev?0:1;return 'M'+f(cx-r)+' '+f(cy)+'A'+f(r)+' '+f(r)+' 0 1 '+s+' '+f(cx+r)+' '+f(cy)+'A'+f(r)+' '+f(r)+' 0 1 '+s+' '+f(cx-r)+' '+f(cy)+'Z';};
const R4=r=>[r,r,r,r];
const CARD_R=28/249;/* card corner radius as a share of its width — same as the preview frame (28u on 249u), so PNG and SVG keep the rounded corners */
const hash2=(a,b,s)=>{const x=Math.sin(a*127.1+b*311.7+s*.137)*43758.5453;return x-Math.floor(x);};
const isFinder=(r,c,n)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7);
const ratio=st=>st.cap==='frame'?1.2:st.cap==='below'?(st.bg==='grad'?1.1:1.12):1;
function geo(st,W,n){const m=st.margin,tot=n+2*m,H=Math.round(W*ratio(st));let box,frame=null,cap=null;
 if(st.cap==='frame'){const F=W*.05,t=W*.03,band=W*.17,pad=W*.025;const s=Math.min(W-2*F-2*t-2*pad,H-2*F-t-band-2*pad);box={x:(W-s)/2,y:F+t+pad,s};frame={x:F,y:F,w:W-2*F,h:H-2*F,t,band,r:W*.065};cap={x:W/2,y:H-F-band/2,size:W*.064};}
 else{const ins=st.bg==='grad'?W*.09:0,s=W-2*ins;box={x:ins,y:ins,s};if(st.cap==='below')cap={x:W/2,y:(ins+s)+(H-(ins+s))/2-(ins?ins*.25:W*.006),size:W*.06};}
 const ms=box.s/tot,ox=box.x+m*ms,oy=box.y+m*ms,S=n*ms,cx=ox+S/2,cy=oy+S/2;let logo=null;
 if(st.logo!=='none'){const L=st.logoSize/100*S;if(st.logo==='brand'){const e=ms*.6;logo={kind:'brand',cx,cy,s:L,pw:L+2*e,ph:L+2*e,r:L*.23+e};}
  else logo={kind:st.logo,cx,cy,pw:L,ph:L,r:L*.22};}
 return {W,H,n,m,box,ms,ox,oy,S,frame,cap,logo};}
function cellsFor(Q,G){const n=Q.n,d=new Uint8Array(n*n),L=G.logo;let x0=0,x1=0,y0=0,y1=0;if(L){const e=G.ms*.25;x0=L.cx-L.pw/2-e;x1=L.cx+L.pw/2+e;y0=L.cy-L.ph/2-e;y1=L.cy+L.ph/2+e;}
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!Q.m[r*n+c]||isFinder(r,c,n))continue;if(L){const X=G.ox+c*G.ms,Y=G.oy+r*G.ms;if(X<x1&&X+G.ms>x0&&Y<y1&&Y+G.ms>y0)continue;}d[r*n+c]=1;}return d;}
function modulesD(d,n,ms,ox,oy,shape,round,gap,seed){const at=(r,c)=>r>=0&&c>=0&&r<n&&c<n&&d[r*n+c];const sz=ms*(1-gap),o=(ms-sz)/2,out=[];
 if(shape===4||shape===5){const vert=shape===4,rad=Math.max(round,.05)*sz/2;for(let a=0;a<n;a++){let b=0;while(b<n){if(!(vert?at(b,a):at(a,b))){b++;continue;}let e=b;while(e+1<n&&(vert?at(e+1,a):at(a,e+1)))e++;const len=(e-b+1)*ms-2*o;
  out.push(vert?rr(ox+a*ms+o,oy+b*ms+o,sz,len,R4(rad)):rr(ox+b*ms+o,oy+a*ms+o,len,sz,R4(rad)));b=e+1;}}return out.join('');}
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!at(r,c))continue;const x=ox+c*ms,y=oy+r*ms,cx=x+ms/2,cy=y+ms/2;
  if(shape===0)out.push(rr(x+o,y+o,sz,sz,R4(round*sz/2)));
  else if(shape===1)out.push(circ(cx,cy,sz/2));
  else if(shape===2){const R=round*ms/2,t=at(r-1,c),b=at(r+1,c),l=at(r,c-1),g=at(r,c+1);const e=.01*ms;out.push(rr(x-(l?e:0),y-(t?e:0),ms+(l?e:0)+(g?e:0),ms+(t?e:0)+(b?e:0),[!t&&!l?R:0,!t&&!g?R:0,!b&&!g?R:0,!b&&!l?R:0]));}
  else if(shape===3){const h=sz*.62;out.push('M'+f(cx)+' '+f(cy-h)+'L'+f(cx+h)+' '+f(cy)+'L'+f(cx)+' '+f(cy+h)+'L'+f(cx-h)+' '+f(cy)+'Z');}
  else if(shape===6)out.push(circ(cx,cy,sz/2*(.52+.48*hash2(r,c,seed))));
  else{const h=sz*.64,q=sz*.16;out.push('M'+f(cx)+' '+f(cy-h)+'Q'+f(cx+q)+' '+f(cy-q)+' '+f(cx+h)+' '+f(cy)+'Q'+f(cx+q)+' '+f(cy+q)+' '+f(cx)+' '+f(cy+h)+'Q'+f(cx-q)+' '+f(cy+q)+' '+f(cx-h)+' '+f(cy)+'Q'+f(cx-q)+' '+f(cy-q)+' '+f(cx)+' '+f(cy-h)+'Z');}}
 return out.join('');}
/* finder patterns ("eyes"): ring (outer + reversed hole) and ball */
function eyesD(n,ms,ox,oy,style){const out=[];[[0,0,0],[0,n-7,1],[n-7,0,2]].forEach(([r,c,k])=>{const x=ox+c*ms,y=oy+r*ms;const inner=[2,3,1][k],outer=[0,1,3][k];
 const part=(px,py,s,role,rev)=>{/* role: 0 outer, 1 hole, 2 ball */const sh=d=>role===1?Math.max(0,d-ms):d;
  switch(style){
   case 0:return rr(px,py,s,s,R4(0),rev);
   case 1:{const R=role===2?s*.32:sh(7*ms*.3);return rr(px,py,s,s,R4(R),rev);}
   case 2:return circ(px+s/2,py+s/2,s/2,rev);
   case 3:{const R=role===2?s*.45:sh(7*ms*.45);const a=[0,0,0,0];a[inner]=R;a[outer]=R;return rr(px,py,s,s,a,rev);}
   case 4:{const R=role===2?s*.5:sh(7*ms*.5);const a=R4(R);a[inner]=role===2?s*.08:ms*.25;return rr(px,py,s,s,a,rev);}
   default:{if(role===2)return circ(px+s/2,py+s/2,s/2,rev);const R=sh(7*ms*.28);return rr(px,py,s,s,R4(R),rev);}}};
 out.push(part(x,y,7*ms,0,false),part(x+ms,y+ms,5*ms,1,true),part(x+2*ms,y+2*ms,3*ms,2,false));});return out.join('');}

/* ---------- colour helpers ---------- */
const rgbA=h=>{const n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255];};
function lum(h){return rgbA(h).map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);}
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
function mixHex(a,b,t){const A=rgbA(a),B=rgbA(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('').toUpperCase();}
const fillColors=st=>st.fill==='solid'?[st.colors[0]]:st.colors;
const frameColor=st=>st.eye||st.colors[0];
function backFor(st){const K=st.background;if(st.cap==='frame'||st.bg==='color')return K;const p=st.plate/100;
 if(st.bg==='grad'){const avg=mixHex(mixHex(st.colors[0],st.colors[1],.5),st.colors[2],.33);return mixHex(avg,K,p);}return mixHex('#FFFFFF',K,p);}

/* ---------- gradient engine (from Gradient Studio) ---------- */
let fxR=null;/* the engine is no longer used: gradient fill and background were removed */
const gbase={mode:0,variant:1,seed:1,colors:['#000000','#000000','#000000'],background:'#000000',duration:8,angle:120,folds:30,shine:60,contrast:110,saturation:100,speed:50,scale:100,softness:50,blur:0,grain:0,texture:0,texAmt:0,texAngle:0,vignette:0,edges:[0,0,0,0],edgeColors:['','','','']};
function fxRender(s,w,h){if(!fxR)return null;const k=Math.min(1,fxR.maxSize/Math.max(w,h));fxR.canvas.width=Math.max(2,Math.round(w*k));fxR.canvas.height=Math.max(2,Math.round(h*k));fxR.draw({...gbase,...s},1.2);return fxR.canvas;}
const fillFx=st=>({mode:st.fx,seed:st.fxSeed,colors:st.colors,background:st.colors[0],scale:st.scale,folds:st.folds,angle:st.angle});
const bgFx=st=>({mode:st.bgFx,seed:st.bgSeed,colors:st.colors,background:st.colors[2],scale:st.bgScale,folds:30,angle:120,contrast:125});
function linePts(st,G){const a=st.angle*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),half=G.S/2*(Math.abs(dx)+Math.abs(dy)),cx=G.ox+G.S/2,cy=G.oy+G.S/2;return [cx-dx*half,cy-dy*half,cx+dx*half,cy+dy*half];}
const radR=(st,G)=>G.S*.75*st.scale/100;

/* ---------- logo image ---------- */
let logoEl=null,logoSrc='';
function logoImage(){if(!state.logoImg)return null;if(logoSrc!==state.logoImg){logoSrc=state.logoImg;logoEl=new Image();logoEl.onload=()=>{dirty=true;schedule();};logoEl.src=state.logoImg;}return logoEl&&logoEl.complete&&logoEl.naturalWidth?logoEl:null;}
const FONT="'Medeo Sans Display',Arial,sans-serif";

/* ---------- canvas renderer: one card ---------- */
function drawCard(ctx,st,Q,W,opt={}){const G=geo(st,W,Q.n),H=G.H,K=st.background;ctx.save();ctx.clearRect(0,0,W,H);
 if(opt.white){ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);}
 if(st.bg==='color'){ctx.fillStyle=K;ctx.fill(new Path2D(rr(0,0,W,H,R4(W*CARD_R))));}
 else if(st.bg==='grad'){const c=fxRender(bgFx(st),W,H);if(c)ctx.drawImage(c,0,0,W,H);else{ctx.fillStyle=st.colors[1];ctx.fillRect(0,0,W,H);}}
 if(G.frame){const F=G.frame,o=rr(F.x,F.y,F.w,F.h,R4(F.r));ctx.fillStyle=K;ctx.fill(new Path2D(o));ctx.fillStyle=frameColor(st);ctx.fill(new Path2D(o+rr(F.x+F.t,F.y+F.t,F.w-2*F.t,F.h-F.t-F.band,[F.r-F.t,F.r-F.t,F.r*.3,F.r*.3],true)));}
 else if(st.bg!=='color'&&st.plate>0){ctx.globalAlpha=st.plate/100;ctx.fillStyle=K;ctx.fill(new Path2D(plateD(G)));ctx.globalAlpha=1;}
 const mod=modulesD(cellsFor(Q,G),Q.n,G.ms,G.ox,G.oy,st.shape,st.round/100,st.gap/100,st.fxSeed),eye=eyesD(Q.n,G.ms,G.ox,G.oy,st.eyes);
 ctx.save();ctx.clip(new Path2D(mod+(st.eye?'':eye)));
 if(st.fill==='effect'&&fxR){const c=fxRender(fillFx(st),Math.round(G.S),Math.round(G.S));ctx.drawImage(c,G.ox,G.oy,G.S,G.S);}
 else{let fs=st.colors[0];if(st.fill==='linear'||(st.fill==='effect'&&!fxR)){const p=linePts(st,G);fs=ctx.createLinearGradient(...p);}else if(st.fill==='radial'){fs=ctx.createRadialGradient(G.ox+G.S/2,G.oy+G.S/2,0,G.ox+G.S/2,G.oy+G.S/2,radR(st,G));}
  if(typeof fs!=='string')st.colors.forEach((c,i)=>fs.addColorStop(i/2,c));ctx.fillStyle=fs;ctx.fillRect(G.ox-1,G.oy-1,G.S+2,G.S+2);}
 ctx.restore();
 if(st.eye){ctx.fillStyle=st.eye;ctx.fill(new Path2D(eye));}
 const L=G.logo;if(L){const x=L.cx-L.pw/2,y=L.cy-L.ph/2,lc=frameColor(st);
  ctx.fillStyle=L.kind==='text'?lc:K;ctx.fill(new Path2D(rr(x,y,L.pw,L.ph,R4(L.r))));
  if(L.kind==='brand'){const k=L.s/100;ctx.fillStyle=st.colors[0];ctx.fill(new Path2D(rr(L.cx-L.s/2,L.cy-L.s/2,L.s,L.s,R4(L.s*.23))));ctx.save();ctx.translate(L.cx-L.s/2,L.cy-L.s/2);ctx.scale(k,k);ctx.fillStyle=K;MARK_P.forEach(p=>ctx.fill(p));ctx.restore();}
  else if(L.kind==='text'&&st.logoText.trim()){const t=st.logoText.trim();let fz=L.ph*.5;ctx.font='600 '+fz+'px '+FONT;const w=ctx.measureText(t).width;if(w>L.pw*.76){fz*=L.pw*.76/w;ctx.font='600 '+fz+'px '+FONT;}ctx.fillStyle=K;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,L.cx,L.cy+fz*.04);}
  else if(L.kind==='file'){const im=logoImage();if(im){const pd=L.pw*.12,bw=L.pw-2*pd,k=Math.min(bw/im.naturalWidth,bw/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;ctx.drawImage(im,L.cx-iw/2,L.cy-ih/2,iw,ih);}}}
 if(G.cap&&st.capText.trim()){ctx.font='600 '+G.cap.size+'px '+FONT;ctx.fillStyle=st.cap==='frame'?K:(st.bg==='grad'?K:frameColor(st));ctx.textAlign='center';ctx.textBaseline='middle';let t=st.capText.trim();const max=W*.84;while(t.length>1&&ctx.measureText(t).width>max)t=t.slice(0,-1);ctx.fillText(t,G.cap.x,G.cap.y);}
 ctx.restore();return G;}
function plateD(G){const b=G.box,e=Math.max(0,1.2-G.m)*G.ms,x=Math.max(0,b.x-e),y=Math.max(0,b.y-e),s=Math.min(G.W-x,b.s+2*e);return rr(x,y,s,s,R4(b.s*.055));}
/* brand mark from the supplied sticker SVG (100 × 100): rounded square rx 23 in the module colour, the two strokes in the background colour */
const MARK_D=["M46.7342 28.6064C48.796 32.9516 48.796 37.9703 46.7342 42.3156L42.956 50.2739L35.9245 65.0895L32.576 72.1446C32.4754 72.3584 32.2551 72.4947 32.0157 72.4947H18.1948C17.7433 72.4947 17.4441 72.0323 17.6345 71.6315L20.7381 65.0895L27.7696 50.2739L31.5478 42.3156L34.8038 35.461L38.4161 27.8501C38.5168 27.6363 38.7371 27.5 38.9764 27.5H45.8202C46.0596 27.5 46.2799 27.6363 46.3806 27.8501L46.7396 28.6064H46.7342Z", "M81.8198 72.5H67.9608C67.7269 72.5 67.5147 72.3664 67.4168 72.1579L64.0629 65.0922L57.0314 50.2766L53.2559 42.3183L50.1196 35.7122C50.0435 35.5545 50.0435 35.3701 50.1196 35.2125L53.6177 27.8421C53.7156 27.6336 53.9278 27.5 54.1617 27.5H61.0245C61.2585 27.5 61.4706 27.6336 61.5686 27.8421L65.1836 35.461L68.4396 42.3156L72.2151 50.2739L79.2466 65.0895L82.3638 71.6555C82.5488 72.0484 82.2577 72.4973 81.8198 72.4973V72.5Z"];
const MARK_P=MARK_D.map(d=>new Path2D(d));

/* ---------- SVG ---------- */
const xe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function buildSVG(st,Q,W){const G=geo(st,W,Q.n),H=G.H,K=st.background,o=[],defs=[];
 if(st.bg==='color')o.push('<rect width="'+W+'" height="'+H+'" rx="'+f(W*CARD_R)+'" fill="'+K+'"/>');
 else if(st.bg==='grad'){const c=fxRender(bgFx(st),W,H);if(c)o.push('<image width="'+W+'" height="'+H+'" preserveAspectRatio="none" href="'+c.toDataURL('image/png')+'"/>');}
 if(G.frame){const F=G.frame,ob=rr(F.x,F.y,F.w,F.h,R4(F.r));o.push('<path d="'+ob+'" fill="'+K+'"/>','<path d="'+ob+rr(F.x+F.t,F.y+F.t,F.w-2*F.t,F.h-F.t-F.band,[F.r-F.t,F.r-F.t,F.r*.3,F.r*.3],true)+'" fill="'+frameColor(st)+'"/>');}
 else if(st.bg!=='color'&&st.plate>0)o.push('<path d="'+plateD(G)+'" fill="'+K+'"'+(st.plate<100?' fill-opacity="'+st.plate/100+'"':'')+'/>');
 const mod=modulesD(cellsFor(Q,G),Q.n,G.ms,G.ox,G.oy,st.shape,st.round/100,st.gap/100,st.fxSeed),eye=eyesD(Q.n,G.ms,G.ox,G.oy,st.eyes),d=mod+(st.eye?'':eye);
 const stops=()=>st.colors.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join('');
 if(st.fill==='effect'&&fxR){const c=fxRender(fillFx(st),Math.round(G.S),Math.round(G.S));defs.push('<clipPath id="q"><path d="'+d+'"/></clipPath>');o.push('<image x="'+f(G.ox)+'" y="'+f(G.oy)+'" width="'+f(G.S)+'" height="'+f(G.S)+'" preserveAspectRatio="none" clip-path="url(#q)" href="'+c.toDataURL('image/png')+'"/>');}
 else{let fill=st.colors[0];if(st.fill==='linear'||st.fill==='effect'){const p=linePts(st,G).map(f);defs.push('<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+p[2]+'" y2="'+p[3]+'">'+stops()+'</linearGradient>');fill='url(#g)';}
  else if(st.fill==='radial'){defs.push('<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="'+f(G.ox+G.S/2)+'" cy="'+f(G.oy+G.S/2)+'" r="'+f(radR(st,G))+'">'+stops()+'</radialGradient>');fill='url(#g)';}
  o.push('<path d="'+d+'" fill="'+fill+'"/>');}
 if(st.eye)o.push('<path d="'+eye+'" fill="'+st.eye+'"/>');
 const L=G.logo;if(L){const x=L.cx-L.pw/2,y=L.cy-L.ph/2,lc=frameColor(st);o.push('<path d="'+rr(x,y,L.pw,L.ph,R4(L.r))+'" fill="'+(L.kind==='text'?lc:K)+'"/>');
  if(L.kind==='brand')o.push('<path d="'+rr(L.cx-L.s/2,L.cy-L.s/2,L.s,L.s,R4(L.s*.23))+'" fill="'+st.colors[0]+'"/>','<g transform="translate('+f(L.cx-L.s/2)+' '+f(L.cy-L.s/2)+') scale('+(L.s/100).toFixed(5)+')" fill="'+K+'">'+MARK_D.map(p=>'<path d="'+p+'"/>').join('')+'</g>');
  else if(L.kind==='text'&&st.logoText.trim())o.push('<text x="'+f(L.cx)+'" y="'+f(L.cy)+'" text-anchor="middle" dominant-baseline="central" font-family="Medeo Sans Display, Arial, sans-serif" font-weight="600" font-size="'+f(L.ph*.5*Math.min(1,2/Math.max(1,st.logoText.trim().length)*.9+.1))+'" fill="'+K+'">'+xe(st.logoText.trim())+'</text>');
  else if(L.kind==='file'&&st.logoImg){const pd=L.pw*.12;o.push('<image x="'+f(x+pd)+'" y="'+f(y+pd)+'" width="'+f(L.pw-2*pd)+'" height="'+f(L.ph-2*pd)+'" preserveAspectRatio="xMidYMid meet" href="'+st.logoImg+'"/>');}}
 if(G.cap&&st.capText.trim())o.push('<text x="'+f(G.cap.x)+'" y="'+f(G.cap.y)+'" text-anchor="middle" dominant-baseline="central" font-family="Medeo Sans Display, Arial, sans-serif" font-weight="600" font-size="'+f(G.cap.size)+'" fill="'+(st.cap==='frame'||st.bg==='grad'?K:frameColor(st))+'">'+xe(st.capText.trim())+'</text>');
 return '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+(defs.length?'<defs>'+defs.join('')+'</defs>':'')+o.join('')+'</svg>';}

/* ---------- preview ---------- */
let U=1,dirty=true,Qcur=null;
const MOB=matchMedia('(max-width: 760px)');/* phone layout: one column of 294u, see the PHONE block in index.html */
function layout(){U=MOB.matches?Math.min(1.6,(innerWidth-24)/294):Math.max(.35,Math.min(innerWidth/1440,innerHeight/804));document.documentElement.style.setProperty('--u',U+'px');placePreview();syncModeGeometry();}
function placePreview(){const k=ratio(state),B=MOB.matches?($('qbox').clientWidth/U||266):249,h=B,w=k>1?B/k:B;const p=$('preview');p.style.left=(B-w)/2*U+'px';p.style.top='0px';p.style.width=w*U+'px';p.style.height=h*U+'px';p.classList.toggle('clear',state.bg==='none');
 const d=Math.min(devicePixelRatio||1,2);const cw=Math.round(w*U*d),ch=Math.round(cw*k);const c=$('cv');if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;}dirty=true;schedule();}
addEventListener('resize',layout);
let rafId=0;function schedule(){if(!rafId)rafId=requestAnimationFrame(render);}
function render(){rafId=0;if(!dirty)return;dirty=false;const Q=buildQR(state);Qcur=Q;const c=$('cv'),ctx=c.getContext('2d');
 if(Q.err){ctx.clearRect(0,0,c.width,c.height);$('err').hidden=false;$('err').textContent=Q.err;setScan('bad','Не помещается',payloadInfo(Q));['exPNG','exSVG'].forEach(id=>$(id).disabled=true);return;}
 $('err').hidden=true;['exPNG','exSVG'].forEach(id=>$(id).disabled=!!Q.example);drawCard(ctx,state,Q,c.width);scheduleScan();}
function changed(){dirty=true;save();schedule();try{updateLike();}catch{}}
function payloadInfo(Q){const b=new TextEncoder().encode(Q.text).length;return Q.n?'Версия '+Q.version+' · '+Q.n+'×'+Q.n+' · '+state.ec+' · '+b+' байт':b+' байт';}

/* ---------- scan check ---------- */
let scanT=0;const scanCv=document.createElement('canvas');
function scheduleScan(){clearTimeout(scanT);setScan('','Проверяю…',payloadInfo(Qcur));scanT=setTimeout(scan,260);}
function setScan(k,t,s){const el=$('scan');el.className='scan'+(k?' '+k:'');$('scanT').textContent=t;$('scanS').textContent=s;el.title=t+(s?' — '+s:'');}
function scan(){const Q=Qcur;if(!Q||Q.err)return;const tot=Q.n+2*state.margin;const W=clampN(tot*7,420,1000);const ctx=scanCv.getContext('2d',{willReadFrequently:true});const k=ratio(state);scanCv.width=W;scanCv.height=Math.round(W*k);
 const G=drawCard(ctx,state,Q,W,{white:true});let res=null;const tryQR=c=>{try{const x=c.getContext('2d',{willReadFrequently:true}),im=x.getImageData(0,0,c.width,c.height);const r=jsQR(im.data,im.width,im.height,{inversionAttempts:'attemptBoth'});return r&&r.data===Q.text?r:null;}catch(e){console.warn(e);return null;}};
 res=tryQR(scanCv);/* a phone camera softens sparse shapes: retry on a smaller, smoothed frame */
 for(const px of [3,2.2]){if(res)break;const k=px/G.ms;if(k>=1)continue;const c=document.createElement('canvas');c.width=Math.max(60,Math.round(scanCv.width*k));c.height=Math.max(60,Math.round(scanCv.height*k));const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(scanCv,0,0,c.width,c.height);res=tryQR(c);}
 const back=backFor(state),cr=Math.min(...fillColors(state).concat(state.eye?[state.eye]:[]).map(c=>contrast(c,back)));const inv=lum(fillColors(state)[0])>lum(back);
 const ok=!!res,info=payloadInfo(Q)+' · контраст '+cr.toFixed(1)+':1'+(inv?' · светлый на тёмном':'');
 if(Q.example)setScan('warn','Пример — заполните поле',info);
 else if(ok&&cr>=3&&!inv)setScan('ok','Сканируется',info);
 else if(ok)setScan('warn',inv?'Читается, но не всеми сканерами':'Читается, но контраст низкий',info);
 else setScan('bad',cr<3?'Не читается: мало контраста':'Не распознаётся',cr<3?info:'Попробуйте коррекцию H, меньше зазор или другие модули');}

/* ---------- link bar + card ---------- */
const norm=v=>v.trim();
function syncBar(){const v=norm($('url').value);$('go').disabled=!v||v===norm(state.data.url);}
function syncLink(){const t=payload(state),el=$('link');el.classList.toggle('empty',!t);$('linkT').textContent=t?t.replace(/^https?:\/\//i,'').replace(/\/$/,''):'Вставьте ссылку и нажмите «создать QR»';el.title=t;}
$('url').addEventListener('input',syncBar);$('url').addEventListener('keydown',e=>e.stopPropagation());
$('bar').addEventListener('submit',e=>{e.preventDefault();const v=norm($('url').value);if(!v){$('url').focus();toast('Вставьте ссылку');return;}state.type='url';state.data.url=v;syncBar();syncLink();changed();});

/* ---------- module shapes + eyes ---------- */
const SAMPLE=(()=>{try{const q=qrcode(2,'M');q.addData('QR STUDIO');q.make();const n=q.getModuleCount(),d=new Uint8Array(n*n);for(let r=0;r<n;r++)for(let c=0;c<n;c++)d[r*n+c]=q.isDark(r,c)&&!isFinder(r,c,n)?1:0;return {n,d};}catch{return null;}})();
SHAPES.forEach((n,i)=>{const b=document.createElement('button');b.className='mode-pad';b.setAttribute('aria-label','Модули: '+n);b.title=n;const c=document.createElement('canvas');c.width=142;c.height=142;b.append(c);b.onclick=()=>{state.shape=i;syncModes();syncStyle();changed();};$('modeTrack').append(b);});
function syncModeGeometry(){document.querySelectorAll('.mode-pad').forEach((b,i)=>{b.style.left='calc('+(20+i*91.5)+'*var(--u))';});$('modeTrack').style.width='calc('+(20+SHAPES.length*91.5+10)+'*var(--u))';}
function syncModes(){document.querySelectorAll('.mode-pad').forEach((b,i)=>{b.classList.toggle('active',i===state.shape);b.setAttribute('aria-pressed',i===state.shape);});$('modeDot').style.left='calc('+(20+state.shape*91.5+35.5)+'*var(--u))';
 $('eyeLabel').innerHTML='<small>Глаза</small> '+EYES[state.eyes];const act=document.querySelector('.mode-pad.active');if(act){const sc=$('modeScroll');const l=act.offsetLeft,r=l+act.offsetWidth;if(l<sc.scrollLeft+10||r>sc.scrollLeft+sc.clientWidth-10)sc.scrollTo({left:l-20*U,behavior:'smooth'});}}
function thumbs(){if(!SAMPLE)return;document.querySelectorAll('.mode-pad canvas').forEach((c,i)=>{const x=c.getContext('2d');x.fillStyle='#121214';x.fillRect(0,0,142,142);const ms=142/8.2,ox=71-12.5*ms,oy=71-12.5*ms;x.fillStyle='#d6d6da';x.fill(new Path2D(modulesD(SAMPLE.d,SAMPLE.n,ms,ox,oy,i,.65,i===1||i===6||i===3?.06:.04,7)));});}
$('modeScroll').addEventListener('wheel',e=>{const sc=$('modeScroll');if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&sc.scrollWidth>sc.clientWidth){sc.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});
$('eyePrev').onclick=()=>{state.eyes=(state.eyes+EYES.length-1)%EYES.length;syncModes();changed();};
$('eyeNext').onclick=()=>{state.eyes=(state.eyes+1)%EYES.length;syncModes();changed();};
$('eyeLabel').onclick=$('eyeNext').onclick;

/* ---------- rows: chips, switches, sliders ---------- */
const ARR_L='<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',ARR_R='<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>';
function chipRow(parent,label,opts,get,set,id){const r=document.createElement('div');r.className='row';if(id)r.id=id;r.innerHTML='<span>'+label+'</span>';const ch=document.createElement('div');ch.className='chips';ch.setAttribute('role','group');ch.setAttribute('aria-label',label);
 opts.forEach(([v,t,title])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.v=v;if(title)b.title=title;b.onclick=()=>set(v);ch.append(b);});r.append(ch);parent.append(r);
 return ()=>ch.querySelectorAll('button').forEach(b=>{const on=String(get())===b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});}
function switchRow(parent,label,get,set,reseed,id){const r=document.createElement('div');r.className='row';r.id=id;r.innerHTML='<span>'+label+'</span><div class="sw"><button class="a" aria-label="Предыдущий эффект">'+ARR_L+'</button><button class="l" title="Клик — новая композиция"></button><button class="a" aria-label="Следующий эффект">'+ARR_R+'</button></div>';const [p,l,n]=r.querySelectorAll('button');
 p.onclick=()=>{set((get()+EFFECTS.length-1)%EFFECTS.length);};n.onclick=()=>{set((get()+1)%EFFECTS.length);};l.onclick=reseed;parent.append(r);return ()=>{l.textContent=EFFECTS[get()];};}
function setFill(el){el.style.setProperty('--fill',((el.value-el.min)/(el.max-el.min)*100)+'%');}
function sliderRow(parent,k){const [n,a,b,fm]=RANGES[k];const r=document.createElement('label');r.className='row sl';r.id='r-'+k;r.innerHTML='<span>'+n+'</span><input type="range" min="'+a+'" max="'+b+'" step="1" aria-label="'+n+'"><span></span>';const i=r.querySelector('input'),v=r.querySelector('span:last-child');
 i.oninput=()=>{state[k]=+i.value;setFill(i);v.textContent=fm?fm(state[k]):state[k];changed();};parent.append(r);return ()=>{i.value=state[k];setFill(i);v.textContent=fm?fm(state[k]):state[k];};}
const syncers=[];const S=fn=>syncers.push(fn);
const off=(id,v)=>{const e=$(id);e.classList.toggle('off',!!v);e.querySelectorAll('input,button').forEach(x=>x.tabIndex=v?-1:0);};

/* fill pad (tab «Цвет») and form pad (tab «Форма») */
(()=>{ const q=$('formPad');['round','gap','margin'].forEach(k=>S(sliderRow(q,k)));
 S(chipRow(q,'Коррекция',[['L','L','Восстанавливает 7% — самый компактный код'],['M','M','Восстанавливает 15%'],['Q','Q','Восстанавливает 25%'],['H','H','Восстанавливает 30% — лучше всего для логотипа']],()=>state.ec,v=>{state.ec=v;syncStyle();changed();}));
 const n=document.createElement('p');n.className='note';n.innerHTML='Чем выше коррекция, тем больше кода можно закрыть логотипом — но тем плотнее узор.';q.append(n);})();
/* background pad */
(()=>{const p=$('bgPad');
 S(chipRow(p,'Фон',[['color','Цвет','Сплошной фон'],['none','Нет','Прозрачный фон']],()=>state.bg,v=>{state.bg=v;syncStyle();placePreview();changed();}));
 S(sliderRow(p,'plate'));
 const n=document.createElement('p');n.className='note';n.innerHTML='<b>Подложка</b> — плашка цвета фона под кодом, когда фон прозрачный.';p.append(n);})();
/* logo pad */
(()=>{const p=$('logoPad');
 S(chipRow(p,'Логотип',[['none','Нет'],['brand','Колея','Логотип бренда'],['text','Буквы','До трёх букв'],['file','Файл','Свой логотип: PNG, JPG, SVG']],()=>state.logo,v=>{if(v==='file'&&!state.logoImg){$('fileIn').click();return;}setLogo(v);}));
 S(sliderRow(p,'logoSize'));
 const rt=document.createElement('label');rt.className='row';rt.id='r-ltext';rt.innerHTML='<span>Буквы</span><input class="fld" maxlength="3" aria-label="Буквы логотипа">';const ti=rt.querySelector('input');ti.addEventListener('input',()=>{state.logoText=ti.value;changed();});ti.addEventListener('keydown',e=>e.stopPropagation());p.append(rt);
 const rf=document.createElement('div');rf.className='row';rf.id='r-lfile';rf.innerHTML='<span>Файл</span><button class="file-btn" type="button"></button>';const fb=rf.querySelector('button');fb.onclick=()=>$('fileIn').click();p.append(rf);
 S(()=>{ti.value=state.logoText;fb.textContent=state.logoName?state.logoName:'Выбрать файл…';fb.title='Заменить логотип';rt.hidden=state.logo!=='text';rf.hidden=state.logo!=='file';});})();
function setLogo(v){const was=state.logo;state.logo=v;if(v!=='none'&&was==='none'&&(state.ec==='L'||state.ec==='M')){state.ec='H';toast('Коррекция H — так логотип не помешает считыванию');}syncStyle();changed();}
$('fileIn').addEventListener('change',async()=>{const file=$('fileIn').files[0];$('fileIn').value='';if(!file)return;if(file.size>8e6){toast('Файл больше 8 МБ');return;}
 try{const url=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file);});const im=new Image();await new Promise((res,rej)=>{im.onload=res;im.onerror=()=>rej(Error('Не удалось открыть картинку'));im.src=url;});
  let src=url;const mx=512,w=im.naturalWidth||mx,h=im.naturalHeight||mx;if(!/svg/.test(file.type)||url.length>300000){const k=Math.min(1,mx/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);src=c.toDataURL('image/png');}
  state.logoImg=src;state.logoName=file.name;setLogo('file');}catch(e){toast(e.message||'Не удалось открыть картинку');}});

/* export size (tab «Фон и экспорт»); the caption block was removed at the owner's request */
(()=>{ const o=$('outPad');S(chipRow(o,'PNG',[['1024','1024'],['2048','2048'],['4096','4096']],()=>state.out,v=>{state.out=+v;syncStyle();save();}));
 const n2=document.createElement('p');n2.className='note';n2.innerHTML='Ширина PNG в пикселях. <b>SVG</b> — полностью векторный, 1000 px по ширине.';o.append(n2);})();

function syncStyle(){syncers.forEach(fn=>fn());const sh=state.shape;
 off('r-round',![0,2,4,5].includes(sh));off('r-gap',sh===2);
 off('r-plate',state.bg==='color'||state.cap==='frame');off('r-logoSize',state.logo==='none');
 renderColors();renderPresets();}

/* ---------- colours (brand palette picker from Gradient Studio) ---------- */
function renderColors(){const p=$('colors');p.innerHTML='';
 {const b=document.createElement('button');b.className='color-pad';b.style.left='calc(19.5*var(--u))';b.style.background=state.colors[0];b.title='Модули: '+state.colors[0];b.setAttribute('aria-label','Цвет модулей: '+state.colors[0]);
  b.onclick=()=>openPicker(b,v=>{state.colors[0]=v;b.style.background=v;b.title='Модули: '+v;changed();renderPresets();},state.colors[0]);p.append(b);}
 const e=document.createElement('button');e.className='color-pad eye'+(state.eye?'':' auto');e.style.left='calc(63.5*var(--u))';if(state.eye){e.style.background=state.eye;e.style.setProperty('--ring',lum(state.eye)>.5?'#0e0e0f':'#ffffff');}e.title='Глаза: '+(state.eye||'как модули');e.setAttribute('aria-label','Цвет глаз: '+(state.eye||'как модули'));
 e.onclick=()=>openPicker(e,v=>{state.eye=v;renderColors();changed();renderPresets();},state.eye||state.colors[0],{extra:[['Как модули',()=>{state.eye='';renderColors();changed();renderPresets();}]]});p.append(e);
 const t=document.createElement('div');t.className='theme-toggle'+(state.theme==='dark'?' dark':'');t.setAttribute('role','button');t.tabIndex=0;t.title='Светлый или тёмный фон; кружок — свой цвет фона';t.setAttribute('aria-label','Фон: '+(state.theme==='dark'?'тёмный':'светлый')+'. Кружок — цвет фона');
 const k=document.createElement('button');k.className='theme-knob';k.style.background=state.background;k.title='Цвет фона и подложки: '+state.background;k.setAttribute('aria-label','Цвет фона: '+state.background);t.append(k);
 t.onclick=ev=>{if(ev.target===k){openPicker(k,v=>{state.background=v;k.style.background=v;changed();renderPresets();},state.background);return;}
  state.theme=state.theme==='dark'?'light':'dark';state.background=state.theme==='dark'?'#040723':'#FFFFFF';
  if(contrast(state.colors[0],state.background)<3){state.colors=state.theme==='dark'?['#FFFFFF','#FFFFFF','#FFFFFF']:['#000000','#000000','#000000'];if(state.eye&&contrast(state.eye,state.background)<2.5)state.eye=state.theme==='dark'?'#FF7836':'#F4560F';toast('Цвета модулей подстроены под фон');}
  syncStyle();changed();};
 t.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();t.click();}};p.append(t);}
/*@PICKER@*/

/* ---------- presets ---------- */
let PRESETS=[
 {c:['#000000','#000000','#000000'],e:'',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#091A68','#091A68','#091A68'],e:'#F4560F',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#040723','#040723','#040723'],e:'#F4560F',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#152DA9','#152DA9','#152DA9'],e:'',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#F4560F','#F4560F','#F4560F'],e:'#091A68',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#091A68','#091A68','#091A68'],e:'#FF7836',b:'#F6F6F9',f:'solid',g:'color'},
 {c:['#FFFFFF','#FFFFFF','#FFFFFF'],e:'#FF7836',b:'#040723',f:'solid',g:'color'},
 {c:['#FFFFFF','#FFFFFF','#FFFFFF'],e:'',b:'#091A68',f:'solid',g:'color'},
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function newPresets(){const fam=BRAND.flatMap(b=>shades(b.c).map(c=>c.toUpperCase()));const out=[];let guard=0;
 while(out.length<8&&guard++<600){const b=pick(['#FFFFFF','#FFFFFF','#FFFFFF','#F6F6F9','#040723','#091A68']);const cands=fam.filter(c=>contrast(c,b)>=3.6);if(!cands.length)continue;const m=pick(cands),c=[m,m,m];
  const eyes=['',...['#F4560F','#FF7836','#152DA9','#091A68','#040723','#FFFFFF'].filter(x=>contrast(x,b)>=3&&!c.includes(x))];out.push({c,e:pick(eyes),b,f:'solid',g:'color'});}return out;}
const presetOn=p=>p.b===state.background&&p.e===state.eye&&p.f===state.fill&&p.g===state.bg&&p.c.every((c,i)=>c===state.colors[i]);
function renderPresets(){const P=$('presets');P.innerHTML='';PRESETS.forEach((p,n)=>{const b=document.createElement('button');b.className='preset'+(presetOn(p)?' on':'');b.style.background=p.b;b.setAttribute('aria-label','Палитра '+(n+1));b.title='Палитра '+(n+1);
  [p.c[0],p.e||p.c[0]].forEach(c=>{const i=document.createElement('i');i.style.background=c;b.append(i);});
  b.onclick=()=>{state.colors=[...p.c];state.eye=p.e;state.background=p.b;state.fill=p.f;state.bg=p.g;state.theme=lum(p.b)<.2?'dark':'light';syncStyle();placePreview();changed();};P.append(b);});
 const r=document.createElement('button');r.className='preset-refresh';r.title='Обновить варианты';r.setAttribute('aria-label','Обновить варианты палитр');r.innerHTML='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>';r.onclick=()=>{PRESETS=newPresets();renderPresets();};P.append(r);}

/* ---------- saved: personal collection (db) or this browser ---------- */
const cap={db:null,uid:null,downloads:null};const LSH='qr-studio-v1-saved',KIND='qr-studio-v1';let saved=[],remote=false;
const col=()=>cap.db&&cap.uid?cap.db.collection('data/users/'+cap.uid):null;
function loadLocal(){try{saved=JSON.parse(localStorage.getItem(LSH)||'[]').map(e=>({...e,state:valid(e.state)})).filter(e=>e.state);}catch{saved=[];}}
function saveLocal(){try{localStorage.setItem(LSH,JSON.stringify(saved.slice(0,100)));}catch{toast('В браузере не хватило места для избранного');}}
async function loadRemote(){const r=col();if(!r)return;try{const snap=await Promise.race([r.orderBy('createdAt','desc').limit(200).get(),new Promise((_,j)=>setTimeout(()=>j(0),10000))]);const list=snap.docs.map(d=>({id:d.id,...d.data()})).filter(e=>e.kind===KIND).map(e=>({id:e.id,state:valid(e.state),createdAt:e.createdAt})).filter(e=>e.state);remote=true;if(list.length||!saved.length)saved=list;}catch{}syncCount();}
function syncCount(){$('savedCount').hidden=!saved.length;$('savedCount').textContent=saved.length;try{updateLike();}catch{}}
async function addSaved(){const st=valid(state);const e={id:'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),state:st,createdAt:Date.now()};saved.unshift(e);const drop=saved.splice(100);syncCount();const r=col();
 if(r&&remote){try{await r.doc(e.id).set({kind:KIND,state:st,createdAt:e.createdAt});drop.forEach(d=>r.doc(d.id).delete().catch(()=>{}));return true;}catch{saved.shift();syncCount();return false;}}saveLocal();return true;}
async function delSaved(id){saved=saved.filter(e=>e.id!==id);syncCount();const r=col();if(r&&remote){try{await r.doc(id).delete();}catch{}}else saveLocal();}
function thumb(s){const Q=buildQR(s);if(Q.err)return '';const c=document.createElement('canvas');c.width=220;c.height=Math.round(220*ratio(s));drawCard(c.getContext('2d'),s,Q,220);return c.toDataURL('image/png');}
let savedEl=null;function closeSaved(){if(savedEl){savedEl.remove();savedEl=null;}}
function openSaved(){closeSaved();closePicker();const p=document.createElement('div');p.className='saved';p.setAttribute('role','dialog');p.setAttribute('aria-label','Сохранённые коды');
 p.innerHTML='<h4>Сохранённые <span>'+saved.length+'</span></h4><p class="note">'+(saved.length?(remote?'Личная коллекция: доступна с любого устройства.':'Хранятся в этом браузере.')+' Клик — восстановить.':'Пока пусто. Сердечко сохраняет текущий код.')+'</p><div class="grid"></div>';const g=p.querySelector('.grid');
 saved.slice(0,40).forEach(e=>{const it=document.createElement('div');it.className='item';const b=document.createElement('button');b.className='img';b.setAttribute('aria-label','Восстановить код');const im=document.createElement('img');im.alt='';im.src=thumb(e.state);b.append(im);
  b.onclick=()=>{state=structuredClone(e.state);syncAll();changed();closeSaved();toast('Восстановлено');};const x=document.createElement('button');x.className='x';x.textContent='×';x.setAttribute('aria-label','Удалить');x.onclick=()=>{delSaved(e.id);it.remove();p.querySelector('h4 span').textContent=saved.length;updateLike();};it.append(b,x);g.append(it);});
 document.body.append(p);savedEl=p;const r=$('favs').getBoundingClientRect();p.style.left=Math.max(8,Math.min(innerWidth-p.offsetWidth-8,r.right-p.offsetWidth))+'px';p.style.top=Math.max(8,Math.min(innerHeight-p.offsetHeight-8,r.bottom+10))+'px';
 setTimeout(()=>document.addEventListener('pointerdown',function fn(e){if(savedEl&&!savedEl.contains(e.target)&&!$('favs').contains(e.target))closeSaved();document.removeEventListener('pointerdown',fn);}),0);}
const likeKey=()=>JSON.stringify(valid(state));
const likedEntry=()=>{const k=likeKey();return saved.find(e=>JSON.stringify(e.state)===k);};
function updateLike(){const on=!!likedEntry();$('heart').classList.toggle('liked',on);$('heart').setAttribute('aria-pressed',on);$('heart').setAttribute('aria-label',on?'Убрать из избранного':'Добавить в избранное');}
$('heart').onclick=async()=>{const ex=likedEntry();if(ex){await delSaved(ex.id);updateLike();if(savedEl)openSaved();toast('Убрано из избранного');return;}const ok=await addSaved();updateLike();if(savedEl)openSaved();toast(ok?(remote?'Добавлено в избранное':'Добавлено в избранное (в этом браузере)'):'Не удалось сохранить');};
$('favs').onclick=()=>{if(savedEl){closeSaved();return;}openSaved();};

/* ---------- export ---------- */
/* file name: always «koleya.link YYYY-MM-DD.ext» (owner's choice), e.g. «koleya.link 2026-12-03.png» */
function fname(ext){const d=new Date(),z=n=>String(n).padStart(2,'0');return 'koleya.link '+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'.'+ext;}
async function download(blob,name){if(cap.downloads){try{await cap.downloads.save({filename:name,data:blob});return true;}catch(e){const c=e&&e.code;if(c==='declined'){toast('Сохранение отменено');return false;}if(c==='rate_limited'){toast('Подождите пару секунд');return false;}}}
 if(window.claude){toast('Это окно не умеет сохранять файлы. Откройте страницу на claude.ai в браузере.');return false;}
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);return true;}
const yieldF=()=>new Promise(r=>setTimeout(r,0));
let exporting=false;
$('exPNG').onclick=async()=>{if(exporting)return;const Q=buildQR(state);if(Q.err){toast(Q.err);return;}exporting=true;$('exPNG').disabled=true;try{await fontsReady;await yieldF();const W=state.out,c=document.createElement('canvas');c.width=W;c.height=Math.round(W*ratio(state));drawCard(c.getContext('2d'),state,Q,W);
 const b=await new Promise(res=>c.toBlob(res,'image/png'));if(!b)throw Error('Не удалось закодировать картинку');if(await download(b,fname('png')))toast('PNG готов — '+c.width+' × '+c.height);}catch(e){toast(e.message||'Ошибка экспорта');}finally{exporting=false;$('exPNG').disabled=false;}};
$('exSVG').onclick=async()=>{const Q=buildQR(state);if(Q.err){toast(Q.err);return;}try{const svg=buildSVG(state,Q,1000);if(await download(new Blob([svg],{type:'image/svg+xml'}),fname('svg')))toast(state.fill==='effect'||state.bg==='grad'?'SVG готов: модули векторные, градиент эффекта — картинкой внутри':'SVG готов — полностью векторный');}catch(e){toast(e.message||'Ошибка экспорта');}};

/* ---------- settings panel ---------- */
let uiTab=0;try{uiTab=clampN(Number(localStorage.getItem(LS+'-tab'))||0,0,2);}catch{}
function setTab(t){uiTab=t;document.querySelectorAll('#tabs button').forEach(b=>{const on=+b.dataset.t===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});document.querySelectorAll('.pane').forEach(p=>p.hidden=+p.dataset.p!==t);try{localStorage.setItem(LS+'-tab',t);}catch{}if(t===0)syncModes();}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>setTab(+b.dataset.t));
$('tabs').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();const t=(uiTab+d+3)%3;setTab(t);$('tabs').children[t].focus();}});
const isOpen=()=>document.body.classList.contains('open');
function setOpen(o){document.body.classList.toggle('open',o);$('tune').setAttribute('aria-expanded',o);$('tunePanel').inert=!o;$('qbox').title=o?'Свернуть настройки':'Настроить QR-код';$('tune').firstChild.textContent=o&&MOB.matches?'Готово':'Настроить QR-код';closePicker();closeSaved();if(o)setTimeout(syncModes,60);if(MOB.matches){placePreview();/* phone: the card turns into a sticky strip; bring it to the top when opening, back to the start when closing */requestAnimationFrame(()=>{const y=o?$('card').getBoundingClientRect().top+scrollY-8:0;scrollTo({top:Math.max(0,y),behavior:'smooth'});});}}
$('tune').onclick=()=>setOpen(!isOpen());$('qbox').onclick=()=>setOpen(!isOpen());
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(pickerEl||savedEl){closePicker();closeSaved();}else if(isOpen())setOpen(false);});

/* ---------- start ---------- */
function syncAll(){$('url').value=state.data.url;syncBar();syncLink();syncModes();syncStyle();placePreview();}
const fontsReady=document.fonts?Promise.race([document.fonts.load("600 40px 'Medeo Sans Display'"),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
layout();setTab(uiTab);setOpen(false);syncAll();thumbs();loadLocal();syncCount();fontsReady.then(()=>{dirty=true;schedule();});
(async()=>{if(!window.claude||!claude.use)return;const use=n=>claude.use(n).catch(()=>null);const [db,user,downloads]=await Promise.all([use('db'),use('user'),use('downloads')]);cap.downloads=downloads;if(db&&user&&user.id){try{cap.uid=await user.id();}catch{}if(cap.uid){cap.db=db;await loadRemote();}}})();
/*@INTRO@*/
if(location.hostname==='localhost')window.__q={state:()=>state,set:s=>{state=valid(s);syncAll();changed();},svg:()=>buildSVG(state,buildQR(state),1000),scan:()=>$('scanT').textContent+' | '+$('scanS').textContent};
})();
