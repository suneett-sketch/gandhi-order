/* Taffeta group order: for a colour we bring in by the roll, customers who need less than the minimum reserve their metres with no payment.
   When enough is reserved, the shop confirms, asks for a deposit and orders the roll. */
(function(){
const L={
en:{link:'Need less than {min} m of this colour? Join the group order',title:'Group order',how:'We bring this colour in by the full roll. Reserve your metres now, with nothing to pay. When enough customers have reserved this colour, we will message you, ask for a 20% deposit and place the order. It is ready about {d} days after that, and the balance is paid before we send it.',metres:'How many metres?',name:'Your name / company',via:'Contact me on',reserve:'Reserve, nothing to pay now',done:'Reserved',doneMsg:'Nothing to pay now. We will message you on {via} as soon as this colour is confirmed. You can follow it under My orders.',max:'For {min} m or more, please use the normal order.',min:'Minimum 1 m.',back:'Back',close:'Done'},
th:{link:'ต้องการสีนี้น้อยกว่า {min} ม.? ร่วมกรุ๊ปออเดอร์',title:'กรุ๊ปออเดอร์',how:'สีนี้เราสั่งเข้าเป็นม้วนเต็ม จองจำนวนเมตรไว้ก่อนได้โดยยังไม่ต้องชำระเงิน เมื่อมีลูกค้าจองสีนี้มากพอ เราจะแจ้งให้ทราบ ขอมัดจำ 20% แล้วจึงสั่งผ้า ผ้าพร้อมประมาณ {d} วันหลังจากนั้น และชำระส่วนที่เหลือก่อนจัดส่ง',metres:'กี่เมตร?',name:'ชื่อ / บริษัท',via:'ติดต่อทาง',reserve:'จองไว้ก่อน ยังไม่ต้องชำระ',done:'จองแล้ว',doneMsg:'ยังไม่ต้องชำระเงิน เราจะแจ้งทาง {via} ทันทีที่สีนี้ได้รับการยืนยัน ติดตามได้ที่คำสั่งซื้อของฉัน',max:'ตั้งแต่ {min} ม. ขึ้นไป กรุณาสั่งแบบปกติ',min:'ขั้นต่ำ 1 ม.',back:'กลับ',close:'เสร็จสิ้น'},
vi:{link:'Cần ít hơn {min} m màu này? Tham gia đơn gom',title:'Đơn gom',how:'Màu này chúng tôi nhập theo cả cuộn. Bạn giữ chỗ số mét ngay bây giờ, chưa cần thanh toán. Khi đủ khách giữ chỗ màu này, chúng tôi sẽ nhắn bạn, xin đặt cọc 20% rồi đặt hàng. Hàng có sau khoảng {d} ngày kể từ đó, phần còn lại thanh toán trước khi giao.',metres:'Bao nhiêu mét?',name:'Tên / công ty',via:'Liên hệ qua',reserve:'Giữ chỗ, chưa cần thanh toán',done:'Đã giữ chỗ',doneMsg:'Chưa cần thanh toán. Chúng tôi sẽ nhắn bạn qua {via} ngay khi màu này được xác nhận. Bạn có thể theo dõi ở mục Đơn hàng.',max:'Từ {min} m trở lên, vui lòng đặt hàng thông thường.',min:'Tối thiểu 1 m.',back:'Quay lại',close:'Xong'}};
const l=(k,v={})=>((L[S.lang]||L.en)[k]||L.en[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]??'');
const st=document.createElement('style');
st.textContent='.glink{display:block;width:100%;margin-top:14px;padding:6px 0;border:0;background:transparent;color:#8A6A0C;font:500 15px Montserrat,Kanit,sans-serif;text-decoration:underline;text-align:center;cursor:pointer}.gbox h2{font:400 28px "Playfair Display",serif;margin:0}.gbox p{margin:10px 0 0;color:#6b6f72;font-size:15px;line-height:1.5}.gbox label{display:block;margin-top:14px}.gbox .gvia{display:grid;grid-template-columns:1fr 1fr;gap:8px}';
document.head.appendChild(st);
const _open=openColour;
openColour=function(code){
_open(code);
const p=product(), c=p.colours.find(x=>x.code===code), pad=document.querySelector('#sheetBox .in-pad');
if(!c||!c.canOrderIn||!pad) return;
const link=document.createElement('button');link.type='button';link.className='glink';link.textContent=l('link',{min:p.minSupplierM});pad.appendChild(link);
link.onclick=()=>form(p,c,pad);
};
function form(p,c,pad){
let via='WhatsApp';
const tabs=document.querySelector('#sheetBox .dtabs'), note=document.querySelector('#sheetBox .dnote'); if(tabs)tabs.style.display='none'; if(note)note.style.display='none';
pad.innerHTML=`<div class="gbox"><div class="lbl">${esc(l('title'))}</div><h2>${esc(c.name)}</h2><div class="muted">${esc(c.code)} · ${esc(fmt(c.price))} THB${esc(t('perM'))}</div><p>${esc(l('how',{d:p.leadDays}))}</p><label>${esc(l('metres'))}</label><div class="qrow"><button type="button" data-d="-1" aria-label="Less">−</button><input id="gQty" type="number" inputmode="decimal" min="1" step="0.5" placeholder="0"><button type="button" data-d="1" aria-label="More">+</button></div><div id="gErr" class="note warn hidden"></div><label>${esc(l('name'))}</label><input id="gName" type="text" autocomplete="name"><label>${esc(l('via'))}</label><div class="gvia">${['WhatsApp','Zalo'].map(v=>`<label class="choice ${via===v?'on':''}" style="margin:0"><input type="radio" name="gv" value="${v}" ${via===v?'checked':''}>${v}</label>`).join('')}</div><label class="choice" style="margin-top:12px"><input type="checkbox" id="gConsent">${esc(t('consent'))}</label><div style="display:grid;gap:8px;margin-top:14px"><button class="btn gold" id="gGo">${esc(l('reserve'))}</button><button class="btn ghost" id="gBack">${esc(l('back'))}</button></div></div>`;
const q=pad.querySelector('#gQty'), err=pad.querySelector('#gErr');
const check=()=>{const m=Math.round((+q.value||0)*2)/2;err.classList.add('hidden');if(m>=p.minSupplierM){err.textContent=l('max',{min:p.minSupplierM});err.classList.remove('hidden');return 0}if(m<1){if(q.value){err.textContent=l('min');err.classList.remove('hidden')}return 0}return m};
q.oninput=check;
pad.querySelectorAll('.qrow button').forEach(b=>b.onclick=()=>{const v=+q.value||0;q.value=Math.max(0,b.dataset.d==='1'?v+1:v-1)||'';check()});
pad.querySelectorAll('[name=gv]').forEach(r=>r.onchange=()=>{via=r.value;pad.querySelectorAll('.gvia .choice').forEach(x=>x.classList.toggle('on',x.querySelector('input').checked))});
pad.querySelector('#gConsent').onchange=e=>e.target.closest('.choice').classList.toggle('on',e.target.checked);
pad.querySelector('#gBack').onclick=()=>openColour(c.code);
pad.querySelector('#gGo').onclick=async()=>{
const m=check(); if(!m){if(!q.value){err.textContent=l('min');err.classList.remove('hidden')}return}
if(!pad.querySelector('#gConsent').checked) return toast(t('needConsent'));
const b=pad.querySelector('#gGo');b.disabled=true;
try{const r=await api({action:'group',productId:p.id,code:c.code,m,phone:S.phone,name:pad.querySelector('#gName').value.trim(),contactVia:via,lang:S.lang,consent:true});
pad.innerHTML=`<div class="gbox" style="text-align:center;padding:10px 0 6px"><h2>${esc(l('done'))}</h2><div class="muted" style="margin-top:6px">${esc(r.orderNo)} · ${esc(c.name)} · ${esc(fmt(m))} m</div><p>${esc(l('doneMsg',{via}))}</p><button class="btn gold" id="gClose" style="margin-top:16px">${esc(l('close'))}</button></div>`;
pad.querySelector('#gClose').onclick=()=>document.querySelector('#xClose').click();
}catch(e){if(e&&e.error==='max'){err.textContent=l('max',{min:p.minSupplierM});err.classList.remove('hidden')}else toast(t('err'));b.disabled=false}
};
}
})();
