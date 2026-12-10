/* Taffeta: second picture for each colour. A dress photo, tinted to the colour of the fabric photo. */
(function(){
const REF=[173.9,124.2,56.8,58.3,80.6], USE=[0,1,4]; /* styles in use: photos 3 and 4 are switched off (Suneet, 10 Dec 2026: outlines not clean enough) */
const L={
en:{fab:'Fabric',dress:'On a dress',note:'Styling idea only. The colour here is a digital guide, so please choose your shade from the fabric photo.',next:'Tap for another style'},
th:{fab:'เนื้อผ้า',dress:'ตัวอย่างชุด',note:'ภาพไอเดียการตัดชุดเท่านั้น สีในภาพเป็นการจำลอง กรุณาเลือกเฉดสีจากรูปเนื้อผ้า',next:'แตะเพื่อดูแบบอื่น'},
vi:{fab:'Vải',dress:'Lên váy',note:'Chỉ là gợi ý kiểu dáng. Màu trong ảnh được mô phỏng, vui lòng chọn màu theo ảnh vải.',next:'Chạm để xem kiểu khác'}};
const tx=k=>(L[S.lang]||L.en)[k];
const st=document.createElement('style');
st.textContent='.zoom .dz{position:absolute;inset:0;background:#e8e4de;display:none;cursor:pointer}.zoom.dress .dz{display:block}.zoom .dz canvas{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 20%}.zoom.dress{aspect-ratio:4/5;cursor:default}.zoom.dress .hint{display:none}.zoom .dzn{position:absolute;bottom:12px;right:12px;background:rgba(37,40,42,.85);color:#fff;font-size:13px;padding:6px 12px;border-radius:14px}.dtabs{display:flex;gap:8px;justify-content:center;margin:12px 16px 0}.dtabs button{font:500 14px Montserrat,Kanit,sans-serif;padding:8px 16px;border-radius:999px;border:1px solid #cfcfcf;background:transparent;color:#25282A}.dtabs button.on{background:#25282A;border-color:#25282A;color:#fff}.dnote{font-size:12px;line-height:1.45;color:#6b6f72;text-align:center;margin:8px 22px 0;display:none}.dnote.on{display:block}';
document.head.appendChild(st);
const img=src=>new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=no;i.src=src});
const px=(i,w,h)=>{const c=document.createElement('canvas');c.width=w||i.naturalWidth;c.height=h||i.naturalHeight;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,c.width,c.height);return g.getImageData(0,0,c.width,c.height)};
const tones={}, shots={};
/* the colour of a fabric photo: its mid-to-light tones, averaged, so folds and shadows do not darken it */
function tone(c){
if(!tones[c.code]) tones[c.code]=img(String(c.img).replace(/=w\d+$/,'=w80')).then(i=>{
const d=px(i,40,30).data,a=[];
for(let o=0;o<d.length;o+=4)a.push([0.299*d[o]+0.587*d[o+1]+0.114*d[o+2],d[o],d[o+1],d[o+2]]);
a.sort((p,q)=>p[0]-q[0]);
let r=0,g=0,b=0,n=0;
for(let j=Math.floor(a.length*0.5);j<Math.floor(a.length*0.85);j++){r+=a[j][1];g+=a[j][2];b+=a[j][3];n++}
return[r/n,g/n,b/n]});
return tones[c.code];
}
function shot(k){
if(!shots[k]) shots[k]=Promise.all([img('img/dress'+(k+1)+'.jpg'),img('img/dress'+(k+1)+'m.png')]).then(([p,m])=>({p:px(p),m:px(m,p.naturalWidth,p.naturalHeight).data}));
return shots[k];
}
function paint(cv,s,k,T){
const w=s.p.width,h=s.p.height,src=s.p.data,out=new ImageData(w,h),o=out.data,ref=REF[k];
for(let i=0;i<src.length;i+=4){
const r=src[i],g=src[i+1],b=src[i+2],a=s.m[i]/255;
if(a<0.01){o[i]=r;o[i+1]=g;o[i+2]=b;o[i+3]=255;continue}
const l=(0.299*r+0.587*g+0.114*b)/ref;
for(let j=0;j<3;j++){const t=T[j];const v=l<=1?Math.pow(l,0.9)*t:t+(255-t)*Math.min(0.6,(l-1)*0.55);o[i+j]=v*a+src[i+j]*(1-a)}
o[i+3]=255}
cv.width=w;cv.height=h;cv.getContext('2d').putImageData(out,0,0);
}
const hash=s=>{let x=5381;for(const ch of String(s))x=(Math.imul(x,33)^ch.charCodeAt(0))>>>0;return x};
const _open=openColour;
openColour=function(code){
_open(code);
const box=document.querySelector('#sheetBox #zoom'); if(!box) return;
const c=product().colours.find(x=>x.code===code); if(!c) return;
tone(c).then(T=>{
if(!document.body.contains(box)||box.querySelector('.dz')) return;
let ui=hash(code)%USE.length, k=USE[ui], on=false;
const dz=document.createElement('div');dz.className='dz';dz.innerHTML='<canvas></canvas><span class="dzn"></span>';box.appendChild(dz);
const tabs=document.createElement('div');tabs.className='dtabs';tabs.innerHTML='<button type="button" data-d="0" class="on"></button><button type="button" data-d="1"></button>';
const note=document.createElement('div');note.className='dnote';
box.parentNode.after(tabs);tabs.after(note);
const label=()=>{tabs.children[0].textContent=tx('fab');tabs.children[1].textContent=tx('dress');note.textContent=tx('note');dz.querySelector('.dzn').textContent=tx('next')};
const draw=()=>shot(k).then(s=>paint(dz.querySelector('canvas'),s,k,T)).catch(()=>{});
const set=v=>{on=v;box.classList.toggle('dress',on);tabs.children[0].classList.toggle('on',!on);tabs.children[1].classList.toggle('on',on);note.classList.toggle('on',on);if(on)draw()};
label();shot(k).catch(()=>{});
tabs.onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.d==='1')};
/* slide left or right to change picture; tap the dress for another style */
let x0=null,y0=0;
const stop=e=>e.stopPropagation();
['pointerdown','pointermove','pointerup','wheel'].forEach(n=>dz.addEventListener(n,stop));
dz.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
dz.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))set(false);else if(Math.abs(dx)<8&&Math.abs(dy)<8){ui=(ui+1)%USE.length;k=USE[ui];draw()}});
let bx=null,by=0,two=false;
box.addEventListener('pointerdown',e=>{if(bx!==null)two=true;else{bx=e.clientX;by=e.clientY;two=false}},true);
box.addEventListener('pointerup',e=>{if(bx===null)return;const dx=e.clientX-bx,dy=e.clientY-by;bx=null;const im=box.querySelector('img');const z=/scale\((?!1\))/.test(im.style.transform||'');if(!on&&!two&&!z&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))set(true)},true);
}).catch(()=>{});
};
})();
