/* common.js — temas, sons, voz, seletor de tempo e ajustes compartilhados pelos três apps */
(function(){
'use strict';
const W=window,D=document;
const $=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const z=n=>String(n).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>{s=Math.max(0,Math.ceil(s));return z(Math.floor(s/60))+':'+z(s%60)},fmtS=s=>s<60?':'+z(s):fmt(s),fmtR=s=>Math.floor(s/60)+':'+z(s%60);

/* ---------- ícones ---------- */
const P=d=>`<svg viewBox="0 0 24 24" class=s>${d}</svg>`;
const IC={
play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>',
home:P('<path d="M4 11l8-7 8 7M6 10v10h12V10"/>'),reset:P('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>'),
hist:P('<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4M12 8v4l3 2"/>'),set:P('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
check:P('<path d="M5 13l4 4 10-10"/>'),skip:P('<path d="M6 5l9 7-9 7zM19 5v14"/>'),plus:P('<path d="M12 5v14M5 12h14"/>'),
edit:P('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),prev:P('<path d="M11 6l-6 6 6 6M19 6l-6 6 6 6"/>'),next:P('<path d="M13 6l6 6-6 6M5 6l6 6-6 6"/>'),
tab:P('<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2 2M9 3h6"/>'),rod:P('<path d="M5 4h14M5 20h14M7 4c0 5 10 5 10 16M17 4c0 5-10 5-10 16"/>'),
cro:P('<circle cx="12" cy="13" r="7"/><path d="M12 13V9M10 3h4"/>'),more:P('<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>'),
ear:P('<path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/>')};

/* ---------- temas ---------- */
function mk(id,name,ff,fb,tt,fw,fwb,lsb,scheme,c){
 const t=c.t||{},v={bg:c.bg,pan:c.pan,ln:c.ln,fg:c.fg,mut:c.mut,acc:c.acc,'acc-t':c.accT,top:c.top||c.bg,'top-fg':c.topFg||c.fg,chip:c.chip||c.pan,'chip-fg':c.chipFg||c.acc,off:c.off};
 for(const k of['prep','work','rest','cyc','cool']){v[k]=c[k];v[k+'-t']=t[k]||c.ink}
 v.c1=c.c1;v.c2=c.c2;v.h1=c.work;v['h1-t']=t.work||c.ink;v.h2=c.rest;v['h2-t']=t.rest||c.ink;
 if(c.h1){v.h1=c.h1;v['h1-t']=c.h1t}
 return{id,name,ff,fb,tt,fw,fwb,lsb,scheme,v}
}
const TH=[
mk('original','Original',"'Bebas Neue'","'Arial Narrow',Impact,sans-serif",'uppercase',400,400,'0','dark',{bg:'#14161b',pan:'#1e2128',ln:'#2d313a',fg:'#ffffff',mut:'#9aa0ad',acc:'#34d399',accT:'#14161b',chipFg:'#ffbe3b',off:'#3a3e48',ink:'#14161b',prep:'#ffbe3b',work:'#34d399',rest:'#fb7185',cyc:'#a78bfa',cool:'#38bdf8',c1:'#38bdf8',c2:'#ffbe3b',h1:'#ffbe3b',h1t:'#14161b'}),
mk('midnight','Midnight',"'Geist'","system-ui,-apple-system,'Helvetica Neue',sans-serif",'none',600,700,'-0.04em','dark',{bg:'#0A0E17',pan:'#121A29',ln:'#1E2839',fg:'#DCE3EE',mut:'#7D8AA2',acc:'#45F0AE',accT:'#0A0E17',off:'#2A3548',ink:'#0A0E17',prep:'#7F90AD',work:'#45F0AE',rest:'#DCE3EE',cyc:'#2FB98A',cool:'#A8F7DB',c1:'#DCE3EE',c2:'#45F0AE'}),
mk('navy','Navy',"'Newsreader'","Georgia,'Times New Roman',serif",'none',500,500,'-0.03em','dark',{bg:'#0F1E3C',pan:'#172B52',ln:'#243B6B',fg:'#EAF4FA',mut:'#8FAAC4',acc:'#E8544A',accT:'#0F1E3C',chipFg:'#B8D5E6',off:'#2B4273',ink:'#0F1E3C',prep:'#F2A59E',work:'#E8544A',rest:'#B8D5E6',cyc:'#7FA3C4',cool:'#DCEBF4',c1:'#B8D5E6',c2:'#E8544A'}),
mk('limestone','Limestone',"'Manrope'","system-ui,-apple-system,'Helvetica Neue',sans-serif",'none',700,800,'-0.05em','light',{bg:'#E8E5DE',pan:'#DDD9CF',ln:'#C9C4B8',fg:'#1B1B1A',mut:'#6E6B63',acc:'#1F3BFF',accT:'#E8E5DE',top:'#1B1B1A',topFg:'#E8E5DE',chip:'#2C2C2B',chipFg:'#9DAAFF',off:'#BDB8AB',ink:'#1B1B1A',prep:'#C9C4B8',work:'#1F3BFF',rest:'#1B1B1A',cyc:'#7A8BFF',cool:'#BAC3FF',c1:'#1F3BFF',c2:'#1B1B1A',t:{work:'#E8E5DE',rest:'#E8E5DE'}}),
mk('brasa','Brasa',"'Barlow Condensed'","'Arial Narrow',Impact,sans-serif",'uppercase',600,700,'0.01em','dark',{bg:'#17120E',pan:'#231B15',ln:'#34291F',fg:'#F6E9D8',mut:'#A8967F',acc:'#FF6A1F',accT:'#17120E',chipFg:'#FFC83D',off:'#42352A',ink:'#17120E',prep:'#FFC83D',work:'#FF6A1F',rest:'#F6E9D8',cyc:'#C98A5A',cool:'#FFE3B3',c1:'#F6E9D8',c2:'#FF6A1F'}),
mk('aurora','Aurora',"'Space Grotesk'","system-ui,-apple-system,'Helvetica Neue',sans-serif",'none',600,700,'-0.04em','dark',{bg:'#0E0B1F',pan:'#18142F',ln:'#2A2447',fg:'#F2EFFF',mut:'#9A93C4',acc:'#C6FF3D',accT:'#0E0B1F',off:'#352E58',ink:'#0E0B1F',prep:'#8B5CFF',work:'#C6FF3D',rest:'#FF5DA2',cyc:'#5CE1FF',cool:'#F2EFFF',c1:'#5CE1FF',c2:'#C6FF3D',t:{prep:'#ffffff'}})
];
const FF=`@font-face{font-family:'Bebas Neue';src:url(fonts/bebas.woff2) format('woff2');font-display:swap}
@font-face{font-family:'Geist';src:url(fonts/geist.woff2) format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:'Newsreader';src:url(fonts/newsreader.woff2) format('woff2');font-weight:200 800;font-display:swap}
@font-face{font-family:'Manrope';src:url(fonts/manrope.woff2) format('woff2');font-weight:200 800;font-display:swap}
@font-face{font-family:'Space Grotesk';src:url(fonts/spacegrotesk.woff2) format('woff2');font-weight:300 700;font-display:swap}
@font-face{font-family:'Barlow Condensed';src:url(fonts/barlow-600.woff2) format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Barlow Condensed';src:url(fonts/barlow-700.woff2) format('woff2');font-weight:700;font-display:swap}`;

/* ---------- ajustes salvos ---------- */
const DEF={theme:'original',mix:1,snd:1,type:'truck',vol:1,voice:1,voiceName:'',tick:0,vib:1,flash:0,keep:1,ph:{}};
let S=Object.assign({},DEF,rd('trn2')||{});
if(!rd('trn2')){const o=(rd('tt1')||{}).set;if(o)['snd','voice','vib','flash','tick'].forEach(k=>{if(o[k]!==undefined)S[k]=o[k]})}
if(!S.ph||typeof S.ph!=='object')S.ph={};
const save=()=>wr('trn2',S);

/* ---------- aplicar tema ---------- */
const themeCbs=[];
const stTheme=D.createElement('style');stTheme.id='trn-theme';D.head.appendChild(stTheme);
function applyTheme(id,quiet){
 const t=TH.find(x=>x.id===id)||TH[0];S.theme=t.id;
 stTheme.textContent=':root{'+Object.entries(t.v).map(([k,x])=>`--${k}:${x}`).join(';')+`;--ff:${t.ff},${t.fb};--tt:${t.tt};--fw:${t.fw};--fwb:${t.fwb};--lsb:${t.lsb};color-scheme:${t.scheme}}`;
 let m=$('meta[name=theme-color]');if(!m){m=D.createElement('meta');m.name='theme-color';D.head.appendChild(m)}m.content=t.v.top;
 const run=()=>themeCbs.forEach(f=>{try{f(t)}catch(e){}});
 if(!quiet){try{D.fonts.load(`${t.fwb} 40px ${t.ff}`).then(run,run)}catch(e){}run();save()}
 return t
}

/* ---------- CSS compartilhado ---------- */
const css=D.createElement('style');css.id='trn-css';
css.textContent=FF+`
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;background:#08090b;overflow:hidden}
body{display:grid;place-items:center;font-family:var(--ff);font-size:22px;font-weight:var(--fw);text-transform:var(--tt);color:var(--fg);font-variant-numeric:tabular-nums;font-feature-settings:'tnum'}
b,h1{font-weight:var(--fw)}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-transform:inherit;letter-spacing:inherit}
input{font:inherit;text-transform:inherit}
svg{width:1em;height:1em;fill:currentColor;display:block}svg.s{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#dev{position:relative;background:var(--bg);overflow:hidden;container-type:size;--pt:env(safe-area-inset-top,0px);--pl:env(safe-area-inset-left,0px);--pb:env(safe-area-inset-bottom,0px)}
#dev.fr{border-radius:54px;box-shadow:0 0 0 10px #000,0 0 0 12px #3a3e48,0 30px 90px #000;--pt:50px;--pl:0px;--pb:20px}
#dev.fr[data-o=l]{border-radius:44px;--pt:0px;--pl:56px;--pb:0px}
#dev.fr::after{content:"";position:absolute;z-index:40;background:#000;border-radius:20px;width:116px;height:34px;left:50%;top:12px;margin-left:-58px;pointer-events:none}
#dev.fr[data-o=l]::after{width:34px;height:116px;left:12px;top:50%;margin:-58px 0 0}
#rot{position:fixed;bottom:14px;right:18px;padding:8px 16px;border-radius:20px;background:#1e2128;color:#fff;font-family:system-ui,sans-serif;font-size:15px;text-transform:none;display:none}
.trn-ov{position:absolute;inset:0;z-index:15;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;text-transform:var(--tt)}
.trn-in{flex:1;min-height:0;display:flex;flex-direction:column}
.trn-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(var(--pt) + 14px) max(18px,var(--pl)) 14px;background:var(--top);color:var(--top-fg);font-size:26px}
.trn-hd button{color:var(--chip-fg);font-size:24px;padding:6px 2px}.trn-hd b{flex:1;text-align:center}
.trn-ls{flex:1;overflow:auto;padding-bottom:calc(var(--pb) + 24px);-webkit-overflow-scrolling:touch}
.trn-sec{padding:20px max(18px,var(--pl)) 6px;color:var(--mut);font-size:18px}
.trn-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:13px max(18px,var(--pl));border-bottom:1px solid var(--ln);min-height:60px}
.trn-row.col{flex-direction:column;align-items:stretch;gap:6px}
.trn-row .rt{flex:1;min-width:0}.trn-row .rt b{display:block;font-size:24px;line-height:1.1}.trn-row small{display:block;color:var(--mut);font-size:16px;margin-top:2px;text-transform:none;letter-spacing:0}
.trn-v{color:var(--acc);font-size:22px;max-width:48%;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.trn-ch{color:var(--mut);font-size:26px}
.trn-tg{width:54px;height:32px;border-radius:16px;background:var(--off);position:relative;flex:none;transition:background .2s}
.trn-tg::after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:left .2s}
.trn-tg.on{background:var(--acc)}.trn-tg.on::after{left:25px}
.trn-ls input[type=range]{width:100%;accent-color:var(--acc)}
.trn-ths{display:flex;gap:12px;overflow-x:auto;scroll-padding:0 18px;padding:8px max(18px,var(--pl)) 16px;scroll-snap-type:x proximity}
.trn-th{flex:none;width:136px;height:92px;border-radius:16px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;font-size:24px;scroll-snap-align:start;box-shadow:inset 0 0 0 1px rgba(128,128,128,.35)}
.trn-th.on{box-shadow:0 0 0 3px var(--bg),0 0 0 6px var(--acc)}.trn-th .dots{display:flex;gap:6px}.trn-th i{width:18px;height:18px;border-radius:50%;display:block}
.trn-rad{width:22px;height:22px;border-radius:50%;border:2px solid var(--mut);flex:none}.trn-rad.on{border-color:var(--acc);background:radial-gradient(var(--acc) 0 45%,transparent 50%)}
.trn-note{padding:14px max(18px,var(--pl)) 4px;color:var(--mut);font-size:17px;line-height:1.25;text-transform:none;letter-spacing:0}
.trn-ev{padding:10px max(18px,var(--pl)) 14px;border-bottom:1px solid var(--ln)}
.trn-evh{display:flex;align-items:center;justify-content:space-between;font-size:24px;padding:4px 0 6px}
.trn-evh button{width:40px;height:40px;border-radius:50%;background:var(--pan);color:var(--acc);display:grid;place-items:center;font-size:22px}
.trn-ph{display:flex;gap:8px;margin-bottom:8px}.trn-ph input{flex:1;min-width:0;background:var(--pan);border:1px solid var(--ln);border-radius:12px;padding:10px 12px;color:var(--fg);font-size:20px;outline:none;text-transform:none;letter-spacing:0}
.trn-ph input:focus{border-color:var(--acc)}.trn-ph button{width:40px;border-radius:12px;background:var(--pan);color:var(--mut);font-size:20px}
.trn-add{color:var(--acc);font-size:21px;padding:6px 2px}
.trn-sheet{position:absolute;inset:0;z-index:30;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;text-transform:var(--tt)}
.trn-box{width:100%;background:var(--pan);color:var(--fg);border-radius:24px 24px 0 0;padding:10px max(16px,var(--pl)) calc(14px + var(--pb))}
.trn-bt{display:flex;justify-content:space-between;align-items:center;font-size:24px;padding:4px 2px 6px}.trn-bt button{color:var(--acc);font-size:24px;padding:8px 6px}.trn-bt button[data-x=c]{color:var(--mut)}
.trn-whs{position:relative;display:flex}.trn-band{position:absolute;left:0;right:0;border-radius:12px;background:var(--ln);opacity:.7;pointer-events:none}
.trn-col{flex:1;display:flex;flex-direction:column;position:relative}.trn-cl{text-align:center;color:var(--mut);font-size:17px;height:22px}
.trn-wh{overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;-webkit-mask-image:linear-gradient(transparent,#000 28%,#000 72%,transparent);mask-image:linear-gradient(transparent,#000 28%,#000 72%,transparent)}
.trn-wh::-webkit-scrollbar{display:none}.trn-it{text-align:center;scroll-snap-align:center;scroll-snap-stop:always;opacity:.35;font-weight:var(--fwb);letter-spacing:var(--lsb);transition:opacity .1s}.trn-it.sel{opacity:1}
`;
D.head.appendChild(css);
applyTheme(S.theme,true);

/* ---------- sons sintetizados ---------- */
const SOUNDS=[['truck','Buzina de caminhão','Duas buzinadas curtas e fortes'],['train','Buzina de trem','Três toques graves: longo, curto, longo'],['ship','Apito de navio','Um apito grave e longo'],['siren','Sirene','Sirene que sobe e desce'],['bell','Sino','Sino metálico'],['beep','Bipes','Três bipes agudos'],['file','Meu arquivo','']];
const SD={};
const TAU=6.283185307179586;
function finish(a,drive){let m=0;for(let i=0;i<a.length;i++){const x=Math.abs(a[i]);if(x>m)m=x}if(!m)return a;const k=1/m,td=Math.tanh(drive);for(let i=0;i<a.length;i++)a[i]=Math.tanh(drive*a[i]*k)/td;return a}
function horn(sr,freqs,blasts,o){
 o=Object.assign({att:.012,rel:.07,harm:12,decay:.85,bend:0,vib:0,drive:2.4},o);
 let total=.05;for(const b of blasts)total+=b[0]+b[1];
 const n=Math.ceil(total*sr),out=new Float32Array(n);let t0=0;
 for(const[d,g]of blasts){const len=Math.floor(d*sr),s0=Math.floor(t0*sr);
  for(const f0 of freqs){let ph=0;
   for(let i=0;i<len;i++){const t=i/sr,f=f0*(1-o.bend*Math.exp(-t*25))*(1+o.vib*Math.sin(TAU*5.2*t));ph+=TAU*f/sr;
    let s=0;for(let h=1;h<=o.harm;h++){if(f*h>sr*.46)break;s+=Math.sin(h*ph)/Math.pow(h,o.decay)}
    out[s0+i]+=s*Math.min(1,t/o.att)*Math.min(1,(d-t)/o.rel)}}
  t0+=d+g}
 return finish(out,o.drive)}
function siren(sr){const d=2.8,n=Math.ceil(d*sr),out=new Float32Array(n);let ph=0;
 for(let i=0;i<n;i++){const t=i/sr,f=620+280*(.5+.5*Math.sin(TAU*1.1*t-1.5708));ph+=TAU*f/sr;let s=0;for(let h=1;h<=9;h+=2)s+=Math.sin(h*ph)/h;out[i]=s*Math.min(1,t/.02)*Math.min(1,(d-t)/.1)}
 return finish(out,2.8)}
function bell(sr){const d=2.2,n=Math.ceil(d*sr),out=new Float32Array(n),f0=660;
 for(const[r,a,k]of[[1,1,1.6],[2.756,.55,2.4],[5.404,.3,3.6],[8.933,.18,5]]){if(f0*r>sr*.46)continue;for(let i=0;i<n;i++){const t=i/sr;out[i]+=a*Math.sin(TAU*f0*r*t)*Math.exp(-t*k)}}
 for(let i=0;i<Math.min(n,sr*.003);i++)out[i]*=i/(sr*.003);return finish(out,1.6)}
function pip(sr,f,d){const n=Math.ceil(d*sr),o=new Float32Array(n);for(let i=0;i<n;i++){const t=i/sr;o[i]=Math.sin(TAU*f*t)*Math.min(1,t/.004)*Math.min(1,(d-t)/.02)}return o}
function beeps(sr){const a=pip(sr,1000,.16),gap=Math.round(.1*sr),out=new Float32Array(3*a.length+2*gap);for(let k=0;k<3;k++)out.set(a,k*(a.length+gap));return out}
function fileSnd(sr){const b=TRN.fileBuf;if(!b)return new Float32Array(0);const src=b.getChannelData(0),r=b.sampleRate/sr,n=Math.min(Math.floor(src.length/r),Math.floor(sr*8)),o=new Float32Array(n);let m=0;
 for(let i=0;i<n;i++){const p=i*r,j=Math.floor(p),f=p-j,v=src[j]*(1-f)+(src[j+1]||0)*f;o[i]=v;if(Math.abs(v)>m)m=Math.abs(v)}
 if(m)for(let i=0;i<n;i++)o[i]/=m;return o}
function render(id,sr){const k=id+'|'+sr;if(SD[k])return SD[k];let a;
 if(id==='truck')a=horn(sr,[415,418.5,523,527],[[.5,.1],[1.0,0]],{bend:.03,harm:14,decay:.7,drive:3});
 else if(id==='train')a=horn(sr,[233,235,294,349],[[1.5,.25],[.4,.25],[1.9,0]],{bend:.06,vib:.004,harm:10,decay:.9,drive:2.6});
 else if(id==='ship')a=horn(sr,[98,98.8,147,196],[[2.8,0]],{att:.08,rel:.5,harm:9,decay:1,drive:2.4});
 else if(id==='siren')a=siren(sr);else if(id==='bell')a=bell(sr);else if(id==='beep')a=beeps(sr);
 else if(id==='file')a=fileSnd(sr);
 else if(id.slice(0,2)==='b:'){const p=id.split(':');a=pip(sr,+p[1],+p[2])}
 else a=new Float32Array(0);
 return SD[k]=a}
const dur=id=>render(id,11025).length/11025;

/* ---------- gravação do áudio contínuo (WAV) ---------- */
function bake(events,total,vol){
 const long=total>300,sr=long?8000:11025,bits=long?8:16;
 let end=total;for(const e of events)end=Math.max(end,e.t+render(e.id,sr).length/sr);
 const n=Math.ceil((end+.25)*sr),bps=bits/8,data=bits===16?new Int16Array(n):new Uint8Array(n);if(bits===8)data.fill(128);
 for(const e of events){const s=render(e.id,sr),g=(e.g===undefined?1:e.g)*vol,o0=Math.round(e.t*sr);
  for(let k=0;k<s.length&&o0+k<n;k++){const x=s[k]*g;
   if(bits===16){const v=data[o0+k]+x*32000;data[o0+k]=v>32767?32767:v<-32768?-32768:v}
   else{const v=data[o0+k]+x*125;data[o0+k]=v>255?255:v<0?0:v}}}
 const h=new ArrayBuffer(44),dv=new DataView(h),w4=(o,s)=>{for(let i=0;i<4;i++)dv.setUint8(o+i,s.charCodeAt(i))},dl=n*bps;
 w4(0,'RIFF');dv.setUint32(4,36+dl,true);w4(8,'WAVE');w4(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*bps,true);dv.setUint16(32,bps,true);dv.setUint16(34,bits,true);w4(36,'data');dv.setUint32(40,dl,true);
 return{blob:new Blob([h,data.buffer],{type:'audio/wav'}),sr,bits,n,seconds:n/sr}}
const asType=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
function Player(){this.au=null;this.url=null;this.ok=false}
Player.prototype.stop=function(){this.tok=(this.tok||0)+1;const a=this.au;asType('auto');if(a){try{a.pause()}catch(e){}try{a.removeAttribute('src');a.load()}catch(e){}}if(this.url){URL.revokeObjectURL(this.url);this.url=null}this.ok=false};
Player.prototype.play=async function(events,total,gain){
 this.stop();if(!S.snd)return false;const my=this.tok;
 try{const b=bake(events,total||0,S.vol*(gain||1));this.url=URL.createObjectURL(b.blob);
  const a=this.au||(this.au=(()=>{const x=new Audio();x.preload='auto';x.setAttribute('playsinline','');return x})());
  asType(S.mix?'ambient':'playback');a.src=this.url;await a.play();if(my!==this.tok)return false;await new Promise(r=>setTimeout(r,400));if(my!==this.tok)return false;if(a.paused||a.currentTime<.05){this.stop();return false}this.ok=true;
  try{if(!S.mix&&'mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:'Treino',artist:'Contagem em andamento'});['play','pause','stop'].forEach(k=>{try{navigator.mediaSession.setActionHandler(k,()=>{})}catch(e){}})}}catch(e){}
  return true}catch(e){this.ok=false;return false}};
const cue=new Player(),pv=new Player();
let AC;const ctx=()=>{AC=AC||new(W.AudioContext||W.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC};
function live(id,gain){if(!S.snd)return;try{const c=ctx(),a=render(id,11025),b=c.createBuffer(1,Math.max(1,a.length),11025);b.getChannelData(0).set(a);const s=c.createBufferSource(),g=c.createGain();g.gain.value=S.vol*(gain||1);s.buffer=b;s.connect(g);g.connect(c.destination);s.start()}catch(e){}}
addEventListener('pointerdown',()=>{try{ctx()}catch(e){}},{passive:true});
async function setFile(ab,name){const O=W.OfflineAudioContext||W.webkitOfflineAudioContext,c=new O(1,1,44100);TRN.fileBuf=await new Promise((ok,no)=>{const p=c.decodeAudioData(ab,ok,no);if(p&&p.then)p.then(ok,no)});TRN.fileName=name;for(const k in SD)if(k.slice(0,5)==='file|')delete SD[k]}
try{const j=rd('tt1f');if(j&&j.d)fetch(j.d).then(r=>r.arrayBuffer()).then(b=>setFile(b,j.n)).catch(()=>{})}catch(e){}

/* ---------- voz ---------- */
const EV=[['volta','Fim do descanso','gym',['Volte ao treino. Série {n}']],['fim','Exercício concluído','gym',['Exercício concluído. Bom trabalho!']],
['prep','Preparar','hiit',['Prepare-se']],['work','Exercício','hiit',['Exercício']],['rest','Descansar','hiit',['Descanse']],['cyc','Descanso entre ciclos','hiit',['Descanse']],['cool','Relaxar','hiit',['Relaxe']],['end','Treino concluído','hiit',['Treino concluído']]];
const phrases=id=>{const e=EV.find(x=>x[0]===id);return Array.isArray(S.ph[id])?S.ph[id]:(e?e[3].slice():[])};
const ptVoices=()=>{try{return speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang))}catch(e){return[]}};
const pickVoice=()=>{const l=ptVoices();return l.find(v=>v.name===S.voiceName)||l.find(v=>/pt[-_]BR/i.test(v.lang))||l[0]||null};
function speak(id,vars,delay,force){
 if((!S.voice&&!force)||!W.speechSynthesis)return;
 const l=phrases(id).filter(x=>x.trim());if(!l.length)return;
 const t=l[Math.floor(Math.random()*l.length)].replace(/\{(\w+)\}/g,(m,k)=>vars&&vars[k]!==undefined?vars[k]:'');
 const go=()=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';const v=pickVoice();if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
 delay>0?setTimeout(go,delay):go()}
try{speechSynthesis.getVoices()}catch(e){}

/* ---------- tela ligada ---------- */
let wl;
async function lock(){if(!S.keep)return;try{if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}catch(e){}}
function unlock(){try{wl&&wl.release()}catch(e){}wl=null}

/* ---------- ajusta o tamanho do número grande à largura ---------- */
function fit(el,sec){
 if(!sec.clientWidth){el._fk='';return}
 const key=el.textContent.length+'|'+S.theme+'|'+sec.clientWidth+'|'+sec.clientHeight+'|'+(sec.parentNode&&sec.parentNode.dataset?sec.parentNode.dataset.o:'');
 if(el._fk===key)return;el._fk=key;el.style.fontSize='';
 const base=parseFloat(getComputedStyle(el).fontSize),cs=getComputedStyle(sec),avail=sec.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-56;
 el.style.whiteSpace='nowrap';const w=el.scrollWidth;if(w>avail&&w>0)el.style.fontSize=(base*avail/w)+'px'}
function refit(){$$('[data-fit]').forEach(e=>{e._fk='';if(e._fn)e._fn()})}
themeCbs.push(refit);

/* ---------- moldura de iPhone no computador / tela cheia no celular ---------- */
function frame(cb){
 let land=false;const d=$('#dev'),r=$('#rot');
 function layout(){const fr=innerWidth>=720&&matchMedia('(pointer:fine)').matches;d.classList.toggle('fr',fr);
  if(fr){const w=land?844:390,h=land?390:844;d.style.cssText=`width:${w}px;height:${h}px;transform:scale(${Math.min(1,(innerHeight-48)/h,(innerWidth-48)/w)})`;d.dataset.o=land?'l':'p'}
  else{d.style.cssText='width:100vw;height:100dvh';d.dataset.o=innerWidth>innerHeight?'l':'p'}
  if(r)r.style.display=fr?'block':'none';refit();cb&&cb()}
 const rot=()=>{land=!land;layout()};
 if(r)r.onclick=rot;addEventListener('resize',layout);
 addEventListener('keydown',e=>{if((e.key==='r'||e.key==='R')&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')&&r&&r.style.display==='block')rot()});
 layout()}

/* ---------- seletor com rodas ---------- */
function wheels(title,cols){
 return new Promise(res=>{
  const dev=$('#dev')||D.body,IH=dev.clientHeight<520?36:46,H=IH*5,pad=(H-IH)/2,vals=cols.map(c=>c.val);
  const el=D.createElement('div');el.className='trn-sheet';
  el.innerHTML=`<div class=trn-box><div class=trn-bt><button data-x=c>Cancelar</button><b>${esc(title)}</b><button data-x=o>OK</button></div><div class=trn-whs><div class=trn-band style="top:${22+pad}px;height:${IH}px"></div>`+
  cols.map((c,i)=>{let it='';for(let v=c.min;v<=c.max;v++)it+=`<div class=trn-it data-v=${v} style="height:${IH}px;line-height:${IH}px;font-size:${Math.round(IH*.72)}px">${c.pad?z(v):v}</div>`;
   return`<div class=trn-col><div class=trn-cl>${esc(c.label)}</div><div class=trn-wh data-i=${i} style="height:${H}px;padding:${pad}px 0">${it}</div></div>`}).join('')+`</div></div>`;
  dev.appendChild(el);
  const end=v=>{el.remove();res(v)};
  $$('.trn-wh',el).forEach(wh=>{const i=+wh.dataset.i,c=cols[i],items=$$('.trn-it',wh);
   const mark=()=>{const k=Math.max(0,Math.min(items.length-1,Math.round(wh.scrollTop/IH)));vals[i]=c.min+k;items.forEach((x,j)=>x.classList.toggle('sel',j===k))};
   wh.scrollTop=(c.val-c.min)*IH;mark();wh.addEventListener('scroll',mark,{passive:true});
   wh.addEventListener('click',e=>{const it=e.target.closest('.trn-it');if(it)wh.scrollTo({top:(+it.dataset.v-c.min)*IH,behavior:'smooth'})})});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b)return end(b.dataset.x==='o'?vals.slice():null);if(e.target===el)end(null)})})}
async function pickTime(o){const v=Math.max(0,Math.round(o.value)),r=await wheels(o.title,[{label:'minutos',min:0,max:o.maxMin||99,val:Math.min(o.maxMin||99,Math.floor(v/60)),pad:false},{label:'segundos',min:0,max:59,val:v%60,pad:true}]);
 if(!r)return null;return Math.max(o.min||0,r[0]*60+r[1])}
async function pickCount(o){const r=await wheels(o.title,[{label:o.label||'',min:o.min||1,max:o.max||99,val:Math.min(o.max||99,Math.max(o.min||1,o.value)),pad:false}]);return r?r[0]:null}

/* ---------- ajustes compartilhados ---------- */
function openSettings(opt){
 opt=opt||{};const dev=$('#dev')||D.body;const old=$('.trn-ov',dev);if(old)old.remove();
 const ov=D.createElement('div');ov.className='trn-ov';const body=D.createElement('div');body.className='trn-in';ov.appendChild(body);
 const fi=D.createElement('input');fi.type='file';fi.accept='audio/*';fi.hidden=true;ov.appendChild(fi);dev.appendChild(ov);
 let view='main';
 const head=(t,back)=>`<div class=trn-hd>${back?'<button data-x=back>‹ Voltar</button>':'<span style="width:60px"></span>'}<b>${t}</b><button data-x=done>Concluir</button></div>`;
 const tg=(k,l,d)=>`<div class=trn-row><div class=rt><b>${l}</b>${d?`<small>${d}</small>`:''}</div><button class="trn-tg${S[k]?' on':''}" data-t=${k} role=switch aria-checked="${!!S[k]}" aria-label="${l}"></button></div>`;
 const nav=(go,l,v,d)=>`<button class=trn-row data-go=${go}><div class=rt><b>${l}</b>${d?`<small>${d}</small>`:''}</div><span class=trn-v>${v}</span><span class=trn-ch>›</span></button>`;
 const typeName=()=>{const s=SOUNDS.find(x=>x[0]===S.type)||SOUNDS[0];return s[1]};
 function main(){
  return head('Ajustes',false)+`<div class=trn-ls><div class=trn-sec>Tema</div><div class=trn-ths>`+
  TH.map(t=>`<button class="trn-th${t.id===S.theme?' on':''}" data-th=${t.id} style="background:${t.v.bg};color:${t.v.fg};font-family:${t.ff},${t.fb};text-transform:${t.tt};font-weight:${t.fw}"><span class=dots>${['work','rest','prep','cyc'].map(k=>`<i style="background:${t.v[k]}"></i>`).join('')}</span><span>${t.name}</span></button>`).join('')+
  `</div><div class=trn-sec>Som</div>`+tg('snd','Efeito sonoro','Som do aviso ao fim do descanso e do treino')+tg('mix','Tocar junto com a minha música','Spotify e YouTube Music não param. Se o alarme não tocar com outro app aberto, desligue esta opção')+nav('sound','Tipo de som',esc(typeName()))+
  `<div class="trn-row col"><div class=rt><b>Volume do aviso</b><small>O volume do iPhone também precisa estar alto</small></div><input type=range id=trn-vol min=0 max=1 step=.05 value=${S.vol} aria-label="Volume do aviso"></div>`+
  (opt.tick?tg('tick','Som de tique-taque','Um tique a cada segundo'):'')+
  `<div class=trn-sec>Voz</div>`+tg('voice','Assistente de voz','Fala as frases durante o treino')+nav('voice','Falas e voz',esc((pickVoice()||{}).name||'Padrão'),'Edite ou adicione frases')+
  `<div class=trn-sec>Outros</div>`+tg('vib','Vibração','Não funciona no Safari do iPhone')+tg('flash','Tela piscando','Só com a tela aberta')+tg('keep','Manter a tela ligada','Evita que a tela apague durante o treino')+`</div>`}
 function sound(){
  return head('Tipo de som',true)+`<div class=trn-ls>`+SOUNDS.map(s=>{const f=s[0]==='file';return`<button class=trn-row data-snd=${s[0]}><span class="trn-rad${S.type===s[0]?' on':''}"></span><div class=rt><b>${s[1]}</b><small>${f?esc(TRN.fileName||'Nenhum arquivo escolhido'):s[2]}</small></div><span class=trn-v>Ouvir</span></button>`}).join('')+
  `<button class=trn-row data-x=file><div class=rt><b>Escolher um áudio do iPhone…</b><small>Arquivos, iCloud ou fototeca</small></div><span class=trn-ch>›</span></button><div class=trn-note>Os avisos são gravados num áudio contínuo. Por isso o iPhone mantém o som tocando mesmo com a tela bloqueada ou o app em segundo plano.</div></div>`}
 function voice(){
  const vs=ptVoices(),cur=pickVoice(),ord=opt.app==='hiit'?['hiit','gym']:['gym','hiit'],names={gym:'Academia',hiit:'HIIT'};
  let h=head('Voz e falas',true)+`<div class=trn-ls>`+tg('voice','Assistente de voz','Fala as frases durante o treino')+
  `<button class=trn-row data-x=voice><div class=rt><b>Voz</b><small>${vs.length>1?'Toque para trocar':'Só há uma voz em português'}</small></div><span class=trn-v>${esc(cur?cur.name:'Padrão')}</span></button>`+
  `<div class=trn-note>Use {n} para o número da próxima série, {total} para o total de séries e {nome} para o nome do exercício. Com mais de uma fala num aviso, uma é sorteada a cada vez. A voz só toca com o app aberto.</div>`;
  for(const g of ord){h+=`<div class=trn-sec>${names[g]}</div>`;
   for(const e of EV.filter(x=>x[2]===g)){const l=phrases(e[0]);
    h+=`<div class=trn-ev><div class=trn-evh><b>${e[1]}</b><button data-x=hear data-e=${e[0]} aria-label="Ouvir">${IC.ear}</button></div>`+
    l.map((p,i)=>`<div class=trn-ph><input data-e=${e[0]} data-i=${i} value="${esc(p)}" placeholder="Digite a fala" autocomplete=off><button data-x=del data-e=${e[0]} data-i=${i} aria-label="Remover">✕</button></div>`).join('')+
    `<button class=trn-add data-x=add data-e=${e[0]}>+ Adicionar fala</button></div>`}}
  return h+`</div>`}
 const views={main,sound,voice};
 function draw(){const old=$('.trn-ls',body),top=old?old.scrollTop:0,ths=$('.trn-ths',body),tl=ths?ths.scrollLeft:0;
  body.innerHTML=views[view]();const n=$('.trn-ls',body);if(n)n.scrollTop=top;const t2=$('.trn-ths',body);if(t2)t2.scrollLeft=tl}
 const phArr=id=>{if(!Array.isArray(S.ph[id]))S.ph[id]=phrases(id);return S.ph[id]};
 const close=()=>{pv.stop();ov.remove();opt.onClose&&opt.onClose()};
 ov.addEventListener('click',e=>{
  const b=e.target.closest('[data-x],[data-t],[data-go],[data-th],[data-snd]');if(!b)return;
  if(b.dataset.t){const k=b.dataset.t;S[k]=S[k]?0:1;save();if(k==='keep')S.keep?lock():unlock();return draw()}
  if(b.dataset.th){applyTheme(b.dataset.th);return draw()}
  if(b.dataset.go){view=b.dataset.go;return draw()}
  if(b.dataset.snd){const id=b.dataset.snd;if(id==='file'&&!TRN.fileBuf)return fi.click();S.type=id;save();draw();live(id);return}
  const x=b.dataset.x;
  if(x==='done')return close();if(x==='back'){view='main';pv.stop();return draw()}
  if(x==='file')return fi.click();
  if(x==='voice'){const vs=ptVoices();if(vs.length>1){const i=vs.findIndex(v=>v.name===(pickVoice()||{}).name);S.voiceName=vs[(i+1)%vs.length].name;save();draw();try{speechSynthesis.cancel()}catch(e){}speak('volta',{n:2,total:4,nome:'Supino'},0,true)}return}
  if(x==='hear'){try{speechSynthesis.cancel()}catch(e){}return speak(b.dataset.e,{n:2,total:4,nome:'Supino reto'},0,true)}
  if(x==='del'){phArr(b.dataset.e).splice(+b.dataset.i,1);save();return draw()}
  if(x==='add'){phArr(b.dataset.e).push('');save();draw();const l=$$(`.trn-ph input[data-e=${b.dataset.e}]`,ov);if(l.length)l[l.length-1].focus()}});
 ov.addEventListener('input',e=>{const t=e.target;if(t.id==='trn-vol'){S.vol=+t.value;save();return}
  if(t.matches('.trn-ph input')){phArr(t.dataset.e)[+t.dataset.i]=t.value;save()}});
 ov.addEventListener('change',e=>{if(e.target.id==='trn-vol')live('b:880:.25')});
 fi.onchange=()=>{const f=fi.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{try{await setFile(r.result.slice(0),f.name);S.type='file';save();const u=new FileReader();u.onload=()=>wr('tt1f',{n:f.name,d:u.result});u.readAsDataURL(f);view='sound';draw();live('file')}catch(x){TRN.fileName='Formato não suportado';draw()}};r.readAsArrayBuffer(f);fi.value=''};
 draw()}

const TRN=W.TRN={S,save,TH,applyTheme,onTheme:f=>themeCbs.push(f),IC,P,rd,wr,z,esc,fmt,fmtS,fmtR,SOUNDS,render,dur,bake,cue,pv,live,speak,phrases,ptVoices,lock,unlock,fit,frame,pickTime,pickCount,openSettings,fileBuf:null,fileName:'',
 eventSound:()=>S.type,
 sw(){if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}};
})();
