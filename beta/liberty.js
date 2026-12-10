/* Liberty SS27 – The Invitation (beta). Pre-order. Reads the Liberty SS27 App Data sheet. English content, as in the Selling Book. */
(function(){
const SHEET='1nZfIFhToa9aYMubSwHhlpDtjD_ozTH1lNwAvgcQ16nM', G='https://lh3.googleusercontent.com/d/';
const COVER=G+'1TBI4_I9XrWz8OmTFuxny09Udtg_snCE3';
const CH={'The Masquerade':G+'19uHNYDLsC7HAZSzLe2fZ5NX-jaCd54wD','The Arts Club':G+'1nVLyIT6j92VCpJ-SvFAL0TLgbx5VBIi8','The Garden Party':G+'1ZaOMOhm_KkRzYYawH49s1xl2_SG0-rsV','Silk':G+'1COgGBcmMCCJ6qBeXv9WARSNbWplU7LWq'};
/* Deliveries open for pre-order. All four are in the sheet; a delivery shows in the app only when it is listed here.
   To release the next ones add e.g. '2027-02':{en:'10 February',th:'10 กุมภาพันธ์',vi:'10 tháng 2'} (also '2027-03', '2027-06'). */
const RELEASED={'2027-01':{en:'10 January',th:'10 มกราคม',vi:'10 tháng 1'}};
const MIN=1, STEP=0.5, PROMO_M=8;
const L={en:{pre:'Pre-order',sec1:'Order now',sec2:'Pre-order',colours:'Colours',ask:'Ask us on WhatsApp',promo:'8 m or more of a colour: {p} THB per metre',per:'per metre',lead:'Main images show the lead colourway. The colours you can pre-order are below.',designs:'{n} designs',all:'All',load:'Could not load Liberty. Please try again.',
ship:'Expected to be ready to ship from around {d}.',shipNote:'This is our best estimate, not a fixed date. Delivery time then depends on the delivery method and your destination.',cardSub:'SS27 · The Invitation · from around {d}',
left:'{m} m open for pre-order',gone:'First delivery fully reserved. We can order more for you.',over:'More than the {m} m left in our first delivery. No problem: we will order the extra for you. It may arrive a little later, and our team will confirm the date.',over0:'We will order this specially for you. It may arrive a little later, and our team will confirm the date.',overShort:'Includes metres we will order specially. They may arrive a little later.',review:'Review pre-order',your:'Your pre-order',total:'Total',items:'{n} colours',item1:'1 colour',
payNote:'Pre-orders are paid in full. Our team will check your order and send a payment link. Your metres are held for 24 hours while you pay.',name:'Your name / company',via:'Contact me on',place:'Place pre-order',
thanks:'Pre-order received',almost:'Almost there',done:'Our team will confirm and send your payment link on {via}. We will message you again when your fabric is ready.',doneWa:'Please send us your pre-order on WhatsApp so our team can confirm it and hold your metres.',sendWa:'Send pre-order on WhatsApp',back:'Back to Liberty',
only:'Only {m} m left in this colour.',min:'Minimum {m} m per colour.',onReq:'Price on request',edit:'Change'},
th:{pre:'สั่งจองล่วงหน้า',sec1:'สั่งได้เลย',sec2:'สั่งจองล่วงหน้า',colours:'สี',ask:'สอบถามทาง WhatsApp',promo:'สีเดียวกัน 8 เมตรขึ้นไป: {p} บาท ต่อเมตร',per:'ต่อเมตร',lead:'ภาพหลักเป็นสีตัวอย่างของลาย สีที่สั่งจองได้อยู่ด้านล่าง',designs:'{n} ลาย',all:'ทั้งหมด',load:'โหลด Liberty ไม่ได้ กรุณาลองใหม่',
ship:'คาดว่าจะพร้อมจัดส่งตั้งแต่ประมาณวันที่ {d}',shipNote:'เป็นวันที่โดยประมาณ ไม่ใช่วันที่แน่นอน ระยะเวลาจัดส่งขึ้นอยู่กับวิธีจัดส่งและปลายทาง',cardSub:'SS27 · The Invitation · ประมาณ {d}',
left:'เปิดจอง {m} ม.',gone:'ล็อตแรกจองเต็มแล้ว เราสั่งเพิ่มให้ได้',over:'มากกว่า {m} ม. ที่เหลือในล็อตแรก ไม่เป็นไร เราจะสั่งส่วนที่เกินให้ อาจมาถึงช้ากว่าเล็กน้อย ทีมงานจะแจ้งวันที่ให้ทราบ',over0:'เราจะสั่งพิเศษให้คุณ อาจมาถึงช้ากว่าเล็กน้อย ทีมงานจะแจ้งวันที่ให้ทราบ',overShort:'มีส่วนที่เราจะสั่งพิเศษ อาจมาถึงช้ากว่าเล็กน้อย',review:'ดูรายการจอง',your:'รายการจองของคุณ',total:'รวม',items:'{n} สี',item1:'1 สี',
payNote:'การสั่งจองชำระเต็มจำนวน ทีมงานจะตรวจสอบและส่งลิงก์ชำระเงินให้ เราจะกันผ้าไว้ให้ 24 ชั่วโมงระหว่างรอชำระ',name:'ชื่อ / บริษัท',via:'ติดต่อทาง',place:'ยืนยันการจอง',
thanks:'ได้รับการจองแล้ว',almost:'อีกขั้นตอนเดียว',done:'ทีมงานจะยืนยันและส่งลิงก์ชำระเงินทาง {via} และจะแจ้งอีกครั้งเมื่อผ้าพร้อม',doneWa:'กรุณาส่งรายการจองทาง WhatsApp เพื่อให้ทีมงานยืนยันและกันผ้าให้คุณ',sendWa:'ส่งรายการจองทาง WhatsApp',back:'กลับไป Liberty',
only:'สีนี้เหลือ {m} ม.',min:'ขั้นต่ำ {m} ม. ต่อสี',onReq:'สอบถามราคา',edit:'แก้ไข'},
vi:{pre:'Đặt trước',sec1:'Đặt ngay',sec2:'Đặt trước',colours:'Màu',ask:'Hỏi qua WhatsApp',promo:'Từ 8 m một màu: {p} THB mỗi mét',per:'mỗi mét',lead:'Ảnh chính là màu mẫu của họa tiết. Các màu có thể đặt trước ở bên dưới.',designs:'{n} họa tiết',all:'Tất cả',load:'Không tải được Liberty. Vui lòng thử lại.',
ship:'Dự kiến sẵn sàng giao từ khoảng {d}.',shipNote:'Đây là ngày ước tính, chưa phải ngày cố định. Thời gian giao còn tùy cách giao hàng và nơi nhận.',cardSub:'SS27 · The Invitation · từ khoảng {d}',
left:'Còn {m} m nhận đặt trước',gone:'Đợt đầu đã được đặt hết. Chúng tôi có thể đặt thêm cho bạn.',over:'Nhiều hơn {m} m còn lại của đợt đầu. Không sao: chúng tôi sẽ đặt thêm cho bạn. Phần này có thể về muộn hơn một chút, đội ngũ sẽ xác nhận ngày.',over0:'Chúng tôi sẽ đặt riêng cho bạn. Hàng có thể về muộn hơn một chút, đội ngũ sẽ xác nhận ngày.',overShort:'Có phần chúng tôi sẽ đặt riêng, có thể về muộn hơn một chút.',review:'Xem đơn đặt trước',your:'Đơn đặt trước của bạn',total:'Tổng',items:'{n} màu',item1:'1 màu',
payNote:'Đơn đặt trước thanh toán toàn bộ. Đội ngũ sẽ kiểm tra và gửi link thanh toán. Vải được giữ cho bạn 24 giờ trong lúc thanh toán.',name:'Tên / công ty',via:'Liên hệ qua',place:'Đặt trước',
thanks:'Đã nhận đơn đặt trước',almost:'Còn một bước',done:'Đội ngũ sẽ xác nhận và gửi link thanh toán qua {via}. Chúng tôi sẽ nhắn lại khi vải sẵn sàng.',doneWa:'Vui lòng gửi đơn đặt trước qua WhatsApp để đội ngũ xác nhận và giữ vải cho bạn.',sendWa:'Gửi đơn qua WhatsApp',back:'Về Liberty',
only:'Màu này chỉ còn {m} m.',min:'Tối thiểu {m} m mỗi màu.',onReq:'Giá theo yêu cầu',edit:'Sửa'}};
const l=(k,v={})=>((L[S.lang]||L.en)[k]||L.en[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]??'');
const im=(u,w)=>u&&u!=='null'?u+'=w'+w:'';
const BACK='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#25282A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L5 9l6 6"/></svg>';
const day=b=>{const r=RELEASED[b]||{};return r[S.lang]||r.en||''};
const first=Object.keys(RELEASED).sort()[0];
let D=null, ch='all', cur=null, cart={}, taken={}, via='WhatsApp';

const st=document.createElement('style');
st.textContent='.lib{position:fixed;inset:0;z-index:35;overflow:auto;background:#F2F2F2 var(--linen) 0 0/400px 400px;padding-bottom:120px}.lib .w{max-width:560px;margin:0 auto}.lhero{position:relative;height:240px}.lhero img{display:block;width:100%;height:100%;object-fit:cover}.lhero .round{position:absolute;top:14px;left:16px}.lib .intro{padding:16px 20px 0}.lib .intro h1{font-size:34px;margin-top:4px}.ldes{display:grid;gap:14px;padding:12px 16px 0}.ld{display:block;width:100%;padding:0;border:0;text-align:left;background:#fff;border-radius:24px;overflow:hidden;cursor:pointer}.ld img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:#e5e5e5}.ld .b{display:block;padding:14px 18px 16px}.ld .n{display:block;font-size:26px}.ld .m{display:block;font-size:15px;color:var(--soft);margin:4px 0 8px}.lgal{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px}.lgal img{flex:none;width:86%;aspect-ratio:4/5;object-fit:cover;border-radius:24px;scroll-snap-align:center;background:#e5e5e5}.lgal img:only-child{width:100%}.lbody{padding:16px 20px 0}.lbody h1{font-size:36px}.lbody p{margin:12px 0 0;color:var(--body)}.lprice{margin-top:14px;font-size:17px}.lprice b{font-weight:600}.lsw{background:#fff;border-radius:20px;padding:8px;margin-top:10px}.lsw img{display:block;width:100%;aspect-ratio:772/282;object-fit:cover;border-radius:14px;background:#e5e5e5}.lsw .nm{padding:8px 6px 2px;font-size:16px;font-weight:600}.lsw .nm span{font-weight:400;color:var(--soft)}.lsw .rm{padding:0 6px 6px;font-size:14px;color:var(--soft)}.lsw .qrow{margin:4px 6px 6px}.lsw .er{padding:0 6px 6px;font-size:13px;color:#a4441c}.lship{margin-top:12px;font-size:16px}.lsmall{margin-top:4px;font-size:12px;line-height:1.45;color:var(--soft)}.lbar{position:fixed;left:0;right:0;bottom:0;z-index:36;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:rgba(242,242,242,.96);border-top:1px solid #dcdcdc}.lbar .in{max-width:528px;margin:0 auto;display:flex;align-items:center;gap:12px}.lbar .sum{flex:1;font-size:14px;line-height:1.35}.lbar .btn{width:auto;padding:14px 20px}.lline{display:flex;gap:12px;align-items:center;background:#fff;border-radius:18px;padding:10px;margin-top:10px}.lline img{width:84px;height:56px;object-fit:cover;border-radius:10px;background:#e5e5e5}.lline .tx{flex:1;font-size:15px;line-height:1.4}.lline button{border:0;background:transparent;color:var(--soft);font:500 14px Montserrat,Kanit,sans-serif;text-decoration:underline;cursor:pointer}.lib .panel2{background:#fff;border-radius:20px;padding:16px;margin-top:14px}.lib .panel2 label{display:block;margin-top:10px}.lsec{margin:22px 4px 10px}';
document.head.appendChild(st);

const card=document.createElement('button');card.className='fab';card.id='fabLiberty';card.lang='en';
card.innerHTML=`<img src="${COVER}=w1200" alt=""><span class="row"><span style="flex:1"><span class="pf nm" style="display:block">Liberty</span><span class="fr" id="libSub" style="display:block"></span></span><span class="arrow"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#25282A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h10M10 5l4 4-4 4"/></svg></span></span>`;
document.querySelector('#vFabrics .more').before(card);
const sec1=document.createElement('div'),sec2=document.createElement('div');sec1.className=sec2.className='lbl lsec';
document.querySelector('#fabTaffeta').before(sec1);card.before(sec2);
function labels(){sec1.textContent=l('sec1');sec2.textContent=l('sec2');card.querySelector('#libSub').textContent=l('cardSub',{d:day(first)})}
labels();
const box=document.createElement('div');box.className='lib hidden';box.id='lib';box.lang='en';document.body.appendChild(box);

function stock(cb){
fetch(API+'?action=libstock').then(r=>r.json()).then(j=>{if(j&&j.ok)taken=j.taken||{};cb&&cb()}).catch(()=>cb&&cb());
}
function load(cb){
if(D) return cb();
window.__lib=d=>{
if(!d.table){box.innerHTML=`<p class="muted" style="padding:40px 20px">${esc(l('load'))}</p>`;return}
const by={};D=[];
d.table.rows.forEach(r=>{const c=r.c.map(x=>x&&x.v!=null?String(x.f||x.v):'');
const bm=/Date\((\d+),(\d+)/.exec(String((r.c[0]||{}).v||''));const batch=bm?bm[1]+'-'+String(+bm[2]+1).padStart(2,'0'):'';
if(!RELEASED[batch]) return;
const o={batch,quality:c[1],chapter:c[2],no:c[3],col:c[4],full:c[5],name:c[6],tech:c[7],price:+c[8].replace(/,/g,'')||0,promo:+c[9].replace(/,/g,'')||0,metres:+c[10].replace(/,/g,'')||0,story:c[11],sw:c[12],print:c[13],life:c[14],scale:c[15]};
if(!by[o.no]){by[o.no]={...o,cols:[]};D.push(by[o.no])}
by[o.no].cols.push({col:o.col,full:o.full,sw:o.sw,metres:o.metres,batch});});
stock(cb);};
const s=document.createElement('script');
s.src='https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?tqx=out:json;responseHandler:__lib&headers=1&tq='+encodeURIComponent('select A,C,D,E,F,G,H,I,J,K,N,O,U,V,W,X');
s.onerror=()=>{box.innerHTML=`<div style="padding:16px"><button class="round" id="lBack" style="background:#fff">${BACK}</button><p class="muted" style="padding:24px 4px">${esc(l('load'))}</p></div>`;box.querySelector('#lBack').onclick=close};
document.head.appendChild(s);
}
const find=full=>{for(const d of D){const c=d.cols.find(x=>x.full===full);if(c)return{d,c}}return null};
const left=c=>Math.max(0,Math.round((c.metres-(taken[c.full]||0))*10)/10);
const unit=(d,m)=>d.promo&&m>=PROMO_M?d.promo:d.price;
const lines=()=>Object.entries(cart).map(([full,m])=>{const f=find(full);return f?{...f,m,price:unit(f.d,m)}:null}).filter(Boolean);
const sum=()=>lines().reduce((a,x)=>a+x.m*x.price,0);
const priceHtml=d=>d.price?`<div class="lprice"><b>${esc(fmt(d.price))} THB</b> ${esc(l('per'))}${d.promo?`<div class="ref">${esc(l('promo',{p:fmt(d.promo)}))}</div>`:''}</div>`:'';
const shipHtml=b=>`<div class="lship">${esc(l('ship',{d:day(b)}))}</div><div class="lsmall">${esc(l('shipNote'))}</div>`;
function barHtml(){
const n=Object.keys(cart).length;if(!n)return'';
return `<div class="lbar"><div class="in"><div class="sum">${esc(n===1?l('item1'):l('items',{n}))} · ${esc(fmt(lines().reduce((a,x)=>a+x.m,0)))} m<br><b>${esc(fmt(sum()))} THB</b></div><button class="btn gold" id="lReview">${esc(l('review'))}</button></div></div>`;
}
function bar(){const o=box.querySelector('.lbar');if(o)o.remove();const h=barHtml();if(h){box.insertAdjacentHTML('beforeend',h);box.querySelector('#lReview').onclick=checkout}}
function list(){
cur=null;
const chs=[...new Set(D.map(d=>d.chapter))], rows=D.filter(d=>ch==='all'||d.chapter===ch);
box.innerHTML=`<div class="w"><div class="lhero"><img src="${ch!=='all'&&CH[ch]?CH[ch]:COVER}=w1200" alt=""><button class="round" id="lBack" aria-label="Back">${BACK}</button><div class="plate"><h1 class="pf">Liberty</h1><i></i></div></div><div class="intro"><div class="lbl">SS27 · ${esc(l('pre'))}</div><h1 class="pf">The <em>Invitation</em></h1>${shipHtml(first)}<div class="muted" style="margin-top:10px">${esc(l('designs',{n:rows.length}))}</div></div><div class="filters">${[['all',l('all')]].concat(chs.map(c=>[c,c])).map(([k,t2])=>`<button data-ch="${esc(k)}" class="${ch===k?'on':''}">${esc(t2)}</button>`).join('')}</div><div class="ldes">${rows.map(d=>`<button class="ld" data-no="${esc(d.no)}"><img loading="lazy" src="${esc(im(d.print,800))}" alt=""><span class="b"><span class="pf n">${esc(d.name)}</span><span class="m">${esc(d.quality)} · ${esc(d.chapter)}</span><span class="pill in">${esc(l('colours'))}: ${d.cols.map(c=>esc(c.col)).join(', ')}</span></span></button>`).join('')}</div></div>`;
box.querySelector('#lBack').onclick=close;
box.querySelector('.filters').onclick=e=>{const k=e.target.dataset.ch;if(k){ch=k;list();box.scrollTo(0,0)}};
box.querySelector('.ldes').onclick=e=>{const b=e.target.closest('.ld');if(b)design(b.dataset.no)};
bar();
}
function design(no){
const d=D.find(x=>x.no===no);if(!d)return;cur=no;
const pics=[im(d.print,1200),im(d.life,1200),im(d.scale,1200)].filter(Boolean);
const msg=`Liberty SS27 ${d.name} (${d.no}), colours ${d.cols.map(c=>c.full).join(', ')}`;
box.innerHTML=`<div class="w"><div style="padding:14px 16px"><button class="round" id="lBack" aria-label="Back" style="background:#fff">${BACK}</button></div><div class="lgal">${pics.map(p=>`<img src="${esc(p)}" alt="">`).join('')}</div><div class="lbody"><span class="pill in">${esc(l('pre'))}</span><h1 class="pf" style="margin-top:6px">${esc(d.name)}</h1><div class="muted" style="margin-top:6px">${esc(d.quality)} · ${esc(d.chapter)} · ${esc(d.no)}</div>${priceHtml(d)}${shipHtml(d.batch)}<p>${esc(d.story)}</p><div class="lbl" style="margin-top:22px">${esc(l('colours'))}</div><div class="muted" style="margin-top:4px">${esc(l('lead'))}</div>${d.cols.map(c=>{const r=left(c);return `<div class="lsw" data-full="${esc(c.full)}"><img loading="lazy" src="${esc(im(c.sw,900))}" alt=""><div class="nm">${esc(c.col)} <span>· ${esc(c.full)}</span></div><div class="rm">${esc(r>0?l('left',{m:fmt(r)}):l('gone'))}</div>${d.price?`<div class="qrow"><button type="button" data-d="-1" aria-label="Less">−</button><input type="number" inputmode="decimal" min="0" step="${STEP}" value="${cart[c.full]||''}" placeholder="0"><button type="button" data-d="1" aria-label="More">+</button></div><div class="er hidden"></div>`:''}</div>`}).join('')}<a class="btn ghost" style="margin-top:18px" target="_blank" rel="noopener" href="https://wa.me/${SHOP_WA}?text=${encodeURIComponent(msg)}">${esc(l('ask'))}</a></div></div>`;
box.querySelector('#lBack').onclick=()=>{list()};
box.querySelectorAll('.lsw').forEach(el=>{
const inp=el.querySelector('input');if(!inp)return;const f=find(el.dataset.full),er=el.querySelector('.er');
const put=()=>{let m=Math.round((+inp.value||0)/STEP)*STEP;const r=left(f.c);er.classList.add('hidden');er.style.color='';
if(m>r){er.textContent=r>0?l('over',{m:fmt(r)}):l('over0');er.style.color='var(--soft)';er.classList.remove('hidden')}
if(m>0&&m<MIN){er.textContent=l('min',{m:MIN});er.classList.remove('hidden');delete cart[f.c.full]}
else if(m>0)cart[f.c.full]=m;else delete cart[f.c.full];
bar()};
inp.oninput=put;
el.querySelectorAll('.qrow button').forEach(b=>b.onclick=()=>{const v=+inp.value||0;inp.value=Math.max(0,b.dataset.d==='1'?(v<MIN?MIN:v+1):(v<=MIN?0:v-1))||'';put()});
if(inp.value)put();
});
box.scrollTo(0,0);bar();
}
function checkout(){
const ls=lines();if(!ls.length)return list();
box.innerHTML=`<div class="w"><div style="padding:14px 16px"><button class="round" id="lBack" aria-label="Back" style="background:#fff">${BACK}</button></div><div class="lbody" style="padding-top:0"><h1 class="pf">${esc(l('your'))}</h1>${shipHtml(first)}${ls.map(x=>`<div class="lline"><img src="${esc(im(x.c.sw,300))}" alt=""><div class="tx"><b>${esc(x.d.name)}</b> · ${esc(x.c.col)}<br><span class="muted">${esc(x.c.full)} · ${esc(fmt(x.m))} m × ${esc(fmt(x.price))}</span><br>${esc(fmt(x.m*x.price))} THB${x.m>left(x.c)?`<div class="lsmall">${esc(l('overShort'))}</div>`:''}</div><button data-no="${esc(x.d.no)}">${esc(l('edit'))}</button></div>`).join('')}<div class="panel2"><div style="display:flex;justify-content:space-between;font-size:18px"><span>${esc(l('total'))}</span><b>${esc(fmt(sum()))} THB</b></div><div class="lsmall" style="margin-top:8px">${esc(l('payNote'))}</div></div><div class="panel2"><label>${esc(l('name'))}</label><input id="lName" type="text" autocomplete="name"><label>${esc(l('via'))}</label><div id="lVia" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${['WhatsApp','Zalo'].map(v=>`<label class="choice ${via===v?'on':''}" style="margin:0"><input type="radio" name="lv" value="${v}" ${via===v?'checked':''}>${v}</label>`).join('')}</div><label class="choice" style="margin-top:12px"><input type="checkbox" id="lConsent">${esc(t('consent'))}</label></div><button class="btn gold" id="lPlace" style="margin-top:16px">${esc(l('place'))}</button></div></div>`;
box.scrollTo(0,0);
box.querySelector('#lBack').onclick=()=>list();
box.querySelectorAll('.lline button').forEach(b=>b.onclick=()=>design(b.dataset.no));
box.querySelectorAll('[name=lv]').forEach(r=>r.onchange=()=>{via=r.value;box.querySelectorAll('#lVia .choice').forEach(c=>c.classList.toggle('on',c.querySelector('input').checked))});
box.querySelector('#lConsent').onchange=e=>e.target.closest('.choice').classList.toggle('on',e.target.checked);
box.querySelector('#lPlace').onclick=place;
}
function waText(no){return `Gandhi Fabrics pre-order${no?' '+no:''} · Liberty SS27\n`+lines().map(x=>`${x.c.full} ${x.d.name} ${x.c.col}: ${fmt(x.m)} m`).join('\n')+`\nTotal ${fmt(sum())} THB`}
async function place(){
if(!box.querySelector('#lConsent').checked) return toast(t('needConsent'));
const btn=box.querySelector('#lPlace');btn.disabled=true;
const name=box.querySelector('#lName').value.trim();
const body={action:'preorder',collection:'Liberty SS27',phone:S.phone,name,contactVia:via,lang:S.lang,lines:lines().map(x=>({code:x.c.full,m:x.m})),consent:true};
try{const r=await api(body);done(r.orderNo,waText(r.orderNo),false);stock()}
catch(e){
if(e&&e.error==='stock'){taken=e.taken||taken;Object.keys(cart).forEach(k=>{const f=find(k);if(f&&cart[k]>left(f.c)){const r=left(f.c);if(r>=MIN)cart[k]=r;else delete cart[k]}});toast(l('only',{m:fmt(e.left||0)}));checkout()}
else if(e&&e.error&&e.error!=='unknown action'){toast(t('err'));btn.disabled=false}
else done('',waText(''),true);
}
}
function done(no,text,needWa){
cart={};
box.innerHTML=`<div class="w"><div class="lbody" style="padding-top:60px;text-align:center"><h1 class="pf">${esc(l(needWa?'almost':'thanks'))}</h1>${no?`<div class="lprice"><b>${esc(no)}</b></div>`:''}<p>${esc(needWa?l('doneWa'):l('done',{via}))}</p>${shipHtml(first)}<a class="btn gold" style="margin-top:20px" target="_blank" rel="noopener" href="https://wa.me/${SHOP_WA}?text=${encodeURIComponent(text)}">${esc(l('sendWa'))}</a><button class="btn ghost" id="lAgain" style="margin-top:10px">${esc(l('back'))}</button></div></div>`;
box.scrollTo(0,0);box.querySelector('#lAgain').onclick=()=>list();
}
function open(){box.classList.remove('hidden');document.body.style.overflow='hidden';box.innerHTML='<div class="spinner"></div>';load(list)}
function close(){box.classList.add('hidden');document.body.style.overflow=''}
card.onclick=open;
document.querySelector('#langSel').addEventListener('change',()=>{labels();if(D&&!box.classList.contains('hidden')){cur?design(cur):list()}});
})();
