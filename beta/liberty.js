/* Liberty SS27 – The Invitation (beta). Reads the Liberty SS27 App Data sheet. Browse only until stock is in the POS. English content, as in the Selling Book. */
(function(){
const SHEET='1nZfIFhToa9aYMubSwHhlpDtjD_ozTH1lNwAvgcQ16nM', G='https://lh3.googleusercontent.com/d/';
const COVER=G+'1TBI4_I9XrWz8OmTFuxny09Udtg_snCE3';
const CH={'The Masquerade':G+'19uHNYDLsC7HAZSzLe2fZ5NX-jaCd54wD','The Arts Club':G+'1nVLyIT6j92VCpJ-SvFAL0TLgbx5VBIi8','The Garden Party':G+'1ZaOMOhm_KkRzYYawH49s1xl2_SG0-rsV','Silk':G+'1COgGBcmMCCJ6qBeXv9WARSNbWplU7LWq'};
const L={en:{soon:'Coming soon',colours:'Colours',ask:'Ask us on WhatsApp',promo:'8 m or more: {p} THB per metre',per:'per metre',lead:'Main images show the lead colourway. The colours we will stock are below.',designs:'{n} designs',all:'All',load:'Could not load Liberty. Please try again.'},
th:{soon:'เร็วๆ นี้',colours:'สี',ask:'สอบถามทาง WhatsApp',promo:'8 เมตรขึ้นไป: {p} บาท ต่อเมตร',per:'ต่อเมตร',lead:'ภาพหลักเป็นสีตัวอย่างของลาย สีที่เราสั่งอยู่ด้านล่าง',designs:'{n} ลาย',all:'ทั้งหมด',load:'โหลด Liberty ไม่ได้ กรุณาลองใหม่'},
vi:{soon:'Sắp có',colours:'Màu',ask:'Hỏi qua WhatsApp',promo:'Từ 8 m: {p} THB mỗi mét',per:'mỗi mét',lead:'Ảnh chính là màu mẫu của họa tiết. Các màu chúng tôi đặt ở bên dưới.',designs:'{n} họa tiết',all:'Tất cả',load:'Không tải được Liberty. Vui lòng thử lại.'}};
const l=(k,v={})=>((L[S.lang]||L.en)[k]||L.en[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]??'');
const im=(u,w)=>u&&u!=='null'?u+'=w'+w:'';
const BACK='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#25282A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L5 9l6 6"/></svg>';
let D=null, ch='all', cur=null;

const st=document.createElement('style');
st.textContent='.lib{position:fixed;inset:0;z-index:35;overflow:auto;background:#F2F2F2 var(--linen) 0 0/400px 400px;padding-bottom:40px}.lib .w{max-width:560px;margin:0 auto}.lhero{position:relative;height:240px}.lhero img{display:block;width:100%;height:100%;object-fit:cover}.lhero .round{position:absolute;top:14px;left:16px}.lib .intro{padding:16px 20px 0}.lib .intro h1{font-size:34px;margin-top:4px}.ldes{display:grid;gap:14px;padding:12px 16px 0}.ld{display:block;width:100%;padding:0;border:0;text-align:left;background:#fff;border-radius:24px;overflow:hidden;cursor:pointer}.ld img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:#e5e5e5}.ld .b{display:block;padding:14px 18px 16px}.ld .n{display:block;font-size:26px}.ld .m{display:block;font-size:15px;color:var(--soft);margin:4px 0 8px}.lgal{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px}.lgal img{flex:none;width:86%;aspect-ratio:4/5;object-fit:cover;border-radius:24px;scroll-snap-align:center;background:#e5e5e5}.lgal img:only-child{width:100%}.lbody{padding:16px 20px 0}.lbody h1{font-size:36px}.lbody p{margin:12px 0 0;color:var(--body)}.lprice{margin-top:14px;font-size:17px}.lprice b{font-weight:600}.lsw{background:#fff;border-radius:20px;padding:8px;margin-top:10px}.lsw img{display:block;width:100%;aspect-ratio:772/282;object-fit:cover;border-radius:14px;background:#e5e5e5}.lsw div{padding:8px 6px 2px;font-size:16px;font-weight:600}.lsw span{font-weight:400;color:var(--soft)}';
document.head.appendChild(st);

const card=document.createElement('button');card.className='fab';card.id='fabLiberty';card.lang='en';card.style.marginTop='16px';
card.innerHTML=`<img src="${COVER}=w1200" alt=""><span class="row"><span style="flex:1"><span class="pf nm" style="display:block">Liberty</span><span class="fr" style="display:block">SS27 · The Invitation</span></span><span class="arrow"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#25282A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h10M10 5l4 4-4 4"/></svg></span></span>`;
document.querySelector('#vFabrics .more').before(card);
const box=document.createElement('div');box.className='lib hidden';box.id='lib';box.lang='en';document.body.appendChild(box);

function load(cb){
if(D) return cb();
window.__lib=d=>{
if(!d.table){box.innerHTML=`<p class="muted" style="padding:40px 20px">${esc(l('load'))}</p>`;return}
const by={};D=[];
d.table.rows.forEach(r=>{const c=r.c.map(x=>x&&x.v!=null?String(x.f||x.v):'');
const o={quality:c[0],chapter:c[1],no:c[2],col:c[3],full:c[4],name:c[5],tech:c[6],price:+c[7].replace(/,/g,'')||0,promo:+c[8].replace(/,/g,'')||0,story:c[9],sw:c[10],print:c[11],life:c[12],scale:c[13]};
if(!by[o.no]){by[o.no]={...o,cols:[]};D.push(by[o.no])}
by[o.no].cols.push({col:o.col,full:o.full,sw:o.sw});});
cb();};
const s=document.createElement('script');
s.src='https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?tqx=out:json;responseHandler:__lib&headers=1&tq='+encodeURIComponent('select C,D,E,F,G,H,I,J,K,O,U,V,W,X');
s.onerror=()=>{box.innerHTML=`<div style="padding:16px"><button class="round" id="lBack" style="background:#fff">${BACK}</button><p class="muted" style="padding:24px 4px">${esc(l('load'))}</p></div>`;box.querySelector('#lBack').onclick=close};
document.head.appendChild(s);
}
const priceHtml=d=>d.price?`<div class="lprice"><b>${esc(fmt(d.price))} THB</b> ${esc(l('per'))}${d.promo?`<div class="ref">${esc(l('promo',{p:fmt(d.promo)}))}</div>`:''}</div>`:'';
function list(){
cur=null;
const chs=[...new Set(D.map(d=>d.chapter))], rows=D.filter(d=>ch==='all'||d.chapter===ch);
box.innerHTML=`<div class="w"><div class="lhero"><img src="${ch!=='all'&&CH[ch]?CH[ch]:COVER}=w1200" alt=""><button class="round" id="lBack" aria-label="Back">${BACK}</button><div class="plate"><h1 class="pf">Liberty</h1><i></i></div></div><div class="intro"><div class="lbl">SS27</div><h1 class="pf">The <em>Invitation</em></h1><div class="muted" style="margin-top:6px">${esc(l('designs',{n:rows.length}))} · ${esc(l('soon'))}</div></div><div class="filters">${[['all',l('all')]].concat(chs.map(c=>[c,c])).map(([k,t2])=>`<button data-ch="${esc(k)}" class="${ch===k?'on':''}">${esc(t2)}</button>`).join('')}</div><div class="ldes">${rows.map(d=>`<button class="ld" data-no="${esc(d.no)}"><img loading="lazy" src="${esc(im(d.print,800))}" alt=""><span class="b"><span class="pf n">${esc(d.name)}</span><span class="m">${esc(d.quality)} · ${esc(d.chapter)}</span><span class="pill in">${esc(l('colours'))}: ${d.cols.map(c=>esc(c.col)).join(', ')}</span></span></button>`).join('')}</div></div>`;
box.querySelector('#lBack').onclick=close;
box.querySelector('.filters').onclick=e=>{const k=e.target.dataset.ch;if(k){ch=k;list();box.scrollTo(0,0)}};
box.querySelector('.ldes').onclick=e=>{const b=e.target.closest('.ld');if(b)design(b.dataset.no)};
}
function design(no){
const d=D.find(x=>x.no===no);if(!d)return;cur=no;
const pics=[im(d.print,1200),im(d.life,1200),im(d.scale,1200)].filter(Boolean);
const msg=`Liberty SS27 ${d.name} (${d.no}), colours ${d.cols.map(c=>c.full).join(', ')}`;
box.innerHTML=`<div class="w"><div style="padding:14px 16px"><button class="round" id="lBack" aria-label="Back" style="background:#fff">${BACK}</button></div><div class="lgal">${pics.map(p=>`<img src="${esc(p)}" alt="">`).join('')}</div><div class="lbody"><span class="pill in">${esc(l('soon'))}</span><h1 class="pf" style="margin-top:6px">${esc(d.name)}</h1><div class="muted" style="margin-top:6px">${esc(d.quality)} · ${esc(d.chapter)} · ${esc(d.no)}</div>${priceHtml(d)}<p>${esc(d.story)}</p><div class="lbl" style="margin-top:22px">${esc(l('colours'))}</div><div class="muted" style="margin-top:4px">${esc(l('lead'))}</div>${d.cols.map(c=>`<div class="lsw"><img loading="lazy" src="${esc(im(c.sw,900))}" alt=""><div>${esc(c.col)} <span>· ${esc(c.full)}</span></div></div>`).join('')}<a class="btn gold" style="margin-top:18px" target="_blank" rel="noopener" href="https://wa.me/66947741515?text=${encodeURIComponent(msg)}">${esc(l('ask'))}</a></div></div>`;
box.querySelector('#lBack').onclick=()=>{list()};
box.scrollTo(0,0);
}
function open(){box.classList.remove('hidden');document.body.style.overflow='hidden';box.innerHTML='<div class="spinner"></div>';load(list)}
function close(){box.classList.add('hidden');document.body.style.overflow=''}
card.onclick=open;
document.querySelector('#langSel').addEventListener('change',()=>{if(D&&!box.classList.contains('hidden')){cur?design(cur):list()}});
})();
