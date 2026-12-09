const API = 'https://script.google.com/macros/s/AKfycbwGjHT8tQO1aqmMUmDO4vaom6kI_dtWiK8hupgSGCxNXCL5s5hMi0_nDPjWVBSTkJC4pA/exec';
const SHOP_WA = '66947741515';
const SHOP_ZALO = '66947741515';
const T = {
 en:{welcome:'Order fabrics',welcomeSub:'Browse colours, check stock and order. Our team will confirm and send a payment link.',phone:'Your mobile number',continue:'Continue',phoneWhy:'We use your number to find your account and contact you about this order.',tabShop:'Shop',tabHistory:'My orders',back:'← Back',yourOrder:'Your order',total:'Total',totalNote:'Excludes delivery. Our team adds delivery to your payment link.',contactH:'How should we contact you?',name:'Your name / company',contactVia:'Contact me on',contactHandle:'Number or ID on that app',contactHandlePh:'Same as my mobile',deliveryH:'Delivery',delPrev:'As previously delivered',delPrevSub:'Same method as your last order',delOther:'Other – tell us how',delOtherPh:'e.g. courier name, address, or pick-up at the shop',payH:'Payment',payLink:'Send me a 2C2P payment link',payNote:'Full payment before dispatch or before we place an order-in. Our team checks your order first.',consent:'I agree that Gandhi 1944 Co., Ltd. may keep my name, phone and order details to process my orders and contact me, in line with the PDPA.',submit:'Place order',thanks:'Order received',doneKnown:'Our team will confirm and send your payment link on {via}.',doneNew:'As a new customer, our team will check your details first and then contact you on {via}.',doneHold:'Shop stock is held for you until {t}.',sendWa:'Send order on WhatsApp',sendZalo:'Send order on Zalo',again:'Back to shop',review:'Review order',inShop:'{m} m in shop',orderIn:'Order-in',orderInNote:'Order-in: minimum {min} m, ready in about {d} days after payment.',noShop:'Not in shop – order-in only',howMuch:'How many metres?',add:'Add to order',update:'Update order',remove:'Remove',splitQ:'We have {m} m in the shop. How would you like the rest?',splitA:'Take {m} m now and order-in the rest',splitB:'Order-in the full {q} m together',min:'Order-in needs at least {min} m.',onlyShop:'Only {m} m available – order-in is not available for this colour.',perM:'/m',all:'All',inShopF:'In shop',orderInF:'Order-in',hello:'Welcome back, {n}.',helloNew:'Welcome. Our team will confirm your account with your first order.',updated:'Stock updated {t}',zoom:'Pinch or tap to zoom',noOrders:'No app orders yet.',shopM:'Now',inM:'Order-in',err:'Something went wrong. Please try again or message us on WhatsApp.',needPhone:'Please enter your mobile number.',needConsent:'Please tick the consent box.',needDel:'Please tell us how to deliver.',footer:'Gandhi 1944 Co., Ltd. · 326 Phahurat Road, Bangkok · gandhifabrics.com',items:'{n} colours'},
 th:{welcome:'สั่งผ้า',welcomeSub:'ดูสี เช็คสต็อก และสั่งซื้อ ทีมงานจะยืนยันและส่งลิงก์ชำระเงินให้',phone:'เบอร์มือถือของคุณ',continue:'ต่อไป',phoneWhy:'เราใช้เบอร์ของคุณเพื่อค้นหาบัญชีและติดต่อเรื่องคำสั่งซื้อนี้',tabShop:'ร้านค้า',tabHistory:'คำสั่งซื้อของฉัน',back:'← กลับ',yourOrder:'คำสั่งซื้อของคุณ',total:'รวม',totalNote:'ยังไม่รวมค่าจัดส่ง ทีมงานจะรวมค่าจัดส่งในลิงก์ชำระเงิน',contactH:'ให้เราติดต่อคุณทางไหน?',name:'ชื่อ / บริษัท',contactVia:'ติดต่อทาง',contactHandle:'เบอร์หรือไอดีในแอปนั้น',contactHandlePh:'เบอร์เดียวกับมือถือ',deliveryH:'การจัดส่ง',delPrev:'จัดส่งแบบเดิม',delPrevSub:'วิธีเดียวกับครั้งก่อน',delOther:'อื่นๆ – แจ้งวิธีจัดส่ง',delOtherPh:'เช่น ชื่อขนส่ง ที่อยู่ หรือรับที่ร้าน',payH:'การชำระเงิน',payLink:'ส่งลิงก์ชำระเงิน 2C2P ให้ฉัน',payNote:'ชำระเต็มจำนวนก่อนจัดส่งหรือก่อนสั่งผ้าเข้า ทีมงานจะตรวจสอบคำสั่งซื้อก่อน',consent:'ฉันยินยอมให้ บจก. คานธี 1944 เก็บชื่อ เบอร์โทร และรายละเอียดคำสั่งซื้อ เพื่อดำเนินการและติดต่อฉัน ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล',submit:'ยืนยันคำสั่งซื้อ',thanks:'ได้รับคำสั่งซื้อแล้ว',doneKnown:'ทีมงานจะยืนยันและส่งลิงก์ชำระเงินทาง {via}',doneNew:'สำหรับลูกค้าใหม่ ทีมงานจะตรวจสอบข้อมูลก่อน แล้วติดต่อทาง {via}',doneHold:'เราจองผ้าในร้านให้ถึง {t}',sendWa:'ส่งคำสั่งซื้อทาง WhatsApp',sendZalo:'ส่งคำสั่งซื้อทาง Zalo',again:'กลับไปร้านค้า',review:'ดูคำสั่งซื้อ',inShop:'มีในร้าน {m} ม.',orderIn:'สั่งเข้า',orderInNote:'สั่งเข้า: ขั้นต่ำ {min} ม. ได้รับประมาณ {d} วันหลังชำระเงิน',noShop:'ไม่มีในร้าน – สั่งเข้าเท่านั้น',howMuch:'กี่เมตร?',add:'เพิ่มในคำสั่งซื้อ',update:'อัปเดต',remove:'ลบ',splitQ:'ในร้านมี {m} ม. ส่วนที่เหลือต้องการแบบไหน?',splitA:'รับ {m} ม. ตอนนี้ และสั่งเข้าส่วนที่เหลือ',splitB:'สั่งเข้าทั้งหมด {q} ม. พร้อมกัน',min:'สั่งเข้าขั้นต่ำ {min} ม.',onlyShop:'มีเพียง {m} ม. – สีนี้สั่งเข้าไม่ได้',perM:'/ม.',all:'ทั้งหมด',inShopF:'มีในร้าน',orderInF:'สั่งเข้า',hello:'ยินดีต้อนรับกลับ คุณ{n}',helloNew:'ยินดีต้อนรับ ทีมงานจะยืนยันบัญชีของคุณพร้อมคำสั่งซื้อแรก',updated:'อัปเดตสต็อก {t}',zoom:'แตะหรือถ่างนิ้วเพื่อซูม',noOrders:'ยังไม่มีคำสั่งซื้อ',shopM:'ตอนนี้',inM:'สั่งเข้า',err:'เกิดข้อผิดพลาด กรุณาลองใหม่หรือติดต่อทาง WhatsApp',needPhone:'กรุณากรอกเบอร์มือถือ',needConsent:'กรุณาติ๊กยินยอม',needDel:'กรุณาแจ้งวิธีจัดส่ง',footer:'บจก. คานธี 1944 · 326 ถนนพาหุรัด กรุงเทพฯ · gandhifabrics.com',items:'{n} สี'},
 vi:{welcome:'Đặt vải',welcomeSub:'Xem màu, kiểm tra tồn kho và đặt hàng. Đội ngũ của chúng tôi sẽ xác nhận và gửi link thanh toán.',phone:'Số điện thoại của bạn',continue:'Tiếp tục',phoneWhy:'Chúng tôi dùng số điện thoại để tìm tài khoản và liên hệ về đơn hàng này.',tabShop:'Cửa hàng',tabHistory:'Đơn của tôi',back:'← Quay lại',yourOrder:'Đơn hàng của bạn',total:'Tổng',totalNote:'Chưa gồm phí giao hàng. Phí giao hàng sẽ được thêm vào link thanh toán.',contactH:'Chúng tôi liên hệ bạn qua đâu?',name:'Tên / công ty',contactVia:'Liên hệ qua',contactHandle:'Số hoặc ID trên ứng dụng đó',contactHandlePh:'Giống số điện thoại',deliveryH:'Giao hàng',delPrev:'Giao như lần trước',delPrevSub:'Cùng cách như đơn trước',delOther:'Khác – cho chúng tôi biết cách giao',delOtherPh:'VD: hãng vận chuyển, địa chỉ, hoặc nhận tại cửa hàng',payH:'Thanh toán',payLink:'Gửi cho tôi link thanh toán 2C2P',payNote:'Thanh toán toàn bộ trước khi giao hoặc trước khi đặt hàng về. Đội ngũ sẽ kiểm tra đơn trước.',consent:'Tôi đồng ý để Gandhi 1944 Co., Ltd. lưu tên, số điện thoại và chi tiết đơn hàng để xử lý và liên hệ với tôi, theo luật PDPA của Thái Lan.',submit:'Đặt hàng',thanks:'Đã nhận đơn hàng',doneKnown:'Đội ngũ sẽ xác nhận và gửi link thanh toán qua {via}.',doneNew:'Với khách hàng mới, đội ngũ sẽ kiểm tra thông tin trước rồi liên hệ qua {via}.',doneHold:'Vải tại cửa hàng được giữ cho bạn đến {t}.',sendWa:'Gửi đơn qua WhatsApp',sendZalo:'Gửi đơn qua Zalo',again:'Về cửa hàng',review:'Xem đơn',inShop:'{m} m tại cửa hàng',orderIn:'Đặt về',orderInNote:'Đặt về: tối thiểu {min} m, có sau khoảng {d} ngày kể từ khi thanh toán.',noShop:'Hết tại cửa hàng – chỉ đặt về',howMuch:'Bao nhiêu mét?',add:'Thêm vào đơn',update:'Cập nhật',remove:'Xoá',splitQ:'Cửa hàng có {m} m. Phần còn lại bạn muốn thế nào?',splitA:'Lấy {m} m ngay và đặt về phần còn lại',splitB:'Đặt về toàn bộ {q} m cùng lúc',min:'Đặt về tối thiểu {min} m.',onlyShop:'Chỉ còn {m} m – màu này không đặt về được.',perM:'/m',all:'Tất cả',inShopF:'Có sẵn',orderInF:'Đặt về',hello:'Chào mừng trở lại, {n}.',helloNew:'Chào mừng. Đội ngũ sẽ xác nhận tài khoản với đơn đầu tiên.',updated:'Cập nhật tồn kho {t}',zoom:'Chạm hoặc chụm để phóng to',noOrders:'Chưa có đơn hàng.',shopM:'Ngay',inM:'Đặt về',err:'Có lỗi xảy ra. Vui lòng thử lại hoặc nhắn WhatsApp.',needPhone:'Vui lòng nhập số điện thoại.',needConsent:'Vui lòng đánh dấu đồng ý.',needDel:'Vui lòng cho biết cách giao hàng.',footer:'Gandhi 1944 Co., Ltd. · 326 Phahurat Road, Bangkok · gandhifabrics.com',items:'{n} màu'}
};
const S = {lang: localStorage.getItem('g_lang') || (navigator.language||'en').slice(0,2), phone:'', known:false, cat:null, cart:{}, filter:'all', contactVia:'WhatsApp', delivery:'previous'};
if(!T[S.lang]) S.lang='en';
const $ = s => document.querySelector(s);
const t = (k, v={}) => (T[S.lang][k]||T.en[k]||k).replace(/\{(\w+)\}/g,(_,x)=>v[x]??'');
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
function toast(m){const e=$('#toast');e.textContent=m;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',3500)}
function show(id){['vPhone','vShop','vCheckout','vDone'].forEach(v=>$('#'+v).classList.toggle('hidden',v!==id));window.scrollTo(0,0);bar()}
function applyLang(){
document.documentElement.lang=S.lang;
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll('[data-tp]').forEach(e=>e.placeholder=t(e.dataset.tp));
document.querySelectorAll('#langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===S.lang));
if(S.cat){renderShop()} renderContact(); renderDelivery(); bar(); if(!$('#vCheckout').classList.contains('hidden')) renderLines();
}
$('#langs').onclick=e=>{const l=e.target.dataset.l;if(!l)return;S.lang=l;try{localStorage.setItem('g_lang',l)}catch(_){};applyLang()};
async function api(body){
const r = body ? await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}) : await fetch(API+'?action=catalog');
const j = await r.json(); if(!j.ok) throw j; return j;
}
function fullPhone(){const cc=$('#cc').value;let d=$('#phone').value.replace(/\D/g,'');if(cc&&d.startsWith('0'))d=d.slice(1);return (cc&&!d.startsWith(cc)?cc:'')+d}
$('#goPhone').onclick=async()=>{
const p=fullPhone(); if(p.length<9) return toast(t('needPhone'));
S.phone=p; try{localStorage.setItem('g_phone',p)}catch(_){}
show('vShop'); loadCatalog();
try{const r=await api({action:'lookup',phone:p});S.known=r.known;$('#hello').textContent=r.known?t('hello',{n:r.firstName}):t('helloNew')}catch(_){}
};
async function loadCatalog(){
try{S.cat=await api();renderShop()}catch(e){$('#grid').innerHTML='<p class="muted">'+esc(t('err'))+'</p>'}
}
function product(){return S.cat.products[0]}
function renderShop(){
const p=product(); if(!p) return;
const name = S.lang==='th'?p.nameTh:S.lang==='vi'?p.nameVi:p.name;
$('#hero').innerHTML=`<div class="hero"><h1>${esc(name)}</h1><div class="line"></div><p>${esc(t('items',{n:p.colours.length}))} · ${esc(fmt(p.colours[0]?.price||0))} THB${esc(t('perM'))}</p><div class="specs"><span>${esc(p.width)}</span><span>${esc(p.weight)}</span><span>${esc(p.composition)}</span></div></div>`;
const f=[['all',t('all')],['shop',t('inShopF')],['in',t('orderInF')]];
$('#filters').innerHTML=f.map(([k,l])=>`<button data-f="${k}" class="${S.filter===k?'on':''}">${esc(l)}</button>`).join('');
const list=p.colours.filter(c=>S.filter==='all'||(S.filter==='shop'?c.shopQty>0:c.canOrderIn));
$('#grid').innerHTML=list.map(c=>`<div class="sw ${S.cart[c.code]?'in':''}" data-c="${esc(c.code)}"><div class="img" style="background-image:url('${esc(c.img)}')"></div><div class="meta"><div class="nm">${esc(c.name)}</div><div class="cd">${esc(c.code)} · ${esc(fmt(c.price))} THB${esc(t('perM'))}</div>${c.shopQty>0?`<span class="pill shop">${esc(t('inShop',{m:fmt(c.shopQty)}))}</span> `:''}${c.canOrderIn?`<span class="pill in">${esc(t('orderIn'))}</span>`:''}</div></div>`).join('');
$('#updated').textContent=t('updated',{t:new Date(S.cat.updated).toLocaleString(S.lang==='th'?'th-TH':S.lang==='vi'?'vi-VN':'en-GB',{dateStyle:'medium',timeStyle:'short'})});
}
$('#filters').onclick=e=>{const k=e.target.dataset.f;if(k){S.filter=k;renderShop()}};
$('#grid').onclick=e=>{const el=e.target.closest('.sw');if(el)openColour(el.dataset.c)};
document.querySelector('.tabs').onclick=e=>{const k=e.target.dataset.tab;if(!k)return;document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===k));$('#tCat').classList.toggle('hidden',k!=='cat');$('#tHist').classList.toggle('hidden',k!=='hist');if(k==='hist')loadHistory()};
function openColour(code){
const p=product(), c=p.colours.find(x=>x.code===code); const cur=S.cart[code];
const q0=cur?cur.shopM+cur.inM:'';
$('#sheetBox').innerHTML=`<div style="position:relative"><button class="close" id="xClose">×</button><div class="zoom" id="zoom"><img src="${esc(c.img)}" alt="" draggable="false"><span class="hint">${esc(t('zoom'))}</span></div></div><div class="in-pad"><div class="big">${esc(c.name)}</div><div class="muted">${esc(c.code)} · ${esc(fmt(c.price))} THB${esc(t('perM'))}</div><div style="margin-top:6px">${c.shopQty>0?`<span class="pill shop">${esc(t('inShop',{m:fmt(c.shopQty)}))}</span> `:`<span class="pill in">${esc(t('noShop'))}</span> `}</div>${c.canOrderIn?`<div class="note">${esc(t('orderInNote',{min:p.minSupplierM,d:p.leadDays}))}</div>`:''}<label>${esc(t('howMuch'))}</label><input id="qty" type="number" inputmode="decimal" min="0.5" step="0.5" value="${q0}"><div id="split"></div><div id="qErr" class="note warn hidden"></div><div style="display:grid;gap:8px;margin-top:12px"><button class="btn gold" id="addBtn">${esc(cur?t('update'):t('add'))}</button>${cur?`<button class="btn ghost" id="rmBtn">${esc(t('remove'))}</button>`:''}</div></div>`;
$('#sheet').classList.add('open');
let mode=cur&&cur.shopM===0&&cur.inM>0&&c.shopQty>0?'all':'split';
const calc=()=>{
const q=+$('#qty').value||0; const err=$('#qErr'); err.classList.add('hidden'); $('#split').innerHTML='';
let shopM=0,inM=0;
if(q<=c.shopQty){shopM=q}
else if(!c.canOrderIn){err.textContent=t('onlyShop',{m:fmt(c.shopQty)});err.classList.remove('hidden');return null}
else if(c.shopQty>0){
$('#split').innerHTML=`<div class="note">${esc(t('splitQ',{m:fmt(c.shopQty)}))}</div><label class="choice ${mode==='split'?'on':''}"><input type="radio" name="sp" value="split" ${mode==='split'?'checked':''}>${esc(t('splitA',{m:fmt(c.shopQty)}))}</label><label class="choice ${mode==='all'?'on':''}"><input type="radio" name="sp" value="all" ${mode==='all'?'checked':''}>${esc(t('splitB',{q:fmt(q)}))}</label>`;
document.querySelectorAll('[name=sp]').forEach(r=>r.onchange=()=>{mode=r.value;calc()});
if(mode==='split'){shopM=c.shopQty;inM=+(q-c.shopQty).toFixed(2)}else{inM=q}
} else inM=q;
if(inM>0&&inM<p.minSupplierM){err.textContent=t('min',{min:p.minSupplierM});err.classList.remove('hidden');return null}
return {shopM,inM};
};
$('#qty').oninput=calc; calc();
$('#addBtn').onclick=()=>{const r=calc();if(!r||r.shopM+r.inM<=0)return;S.cart[code]={...r};closeSheet();renderShop();bar()};
if(cur) $('#rmBtn').onclick=()=>{delete S.cart[code];closeSheet();renderShop();bar()};
$('#xClose').onclick=closeSheet;
zoomable($('#zoom'));
}
function closeSheet(){$('#sheet').classList.remove('open')}
$('#sheet').onclick=e=>{if(e.target.id==='sheet')closeSheet()};
document.addEventListener('contextmenu',e=>{if(e.target.closest('.zoom,.sw'))e.preventDefault()});
function zoomable(box){
const img=box.querySelector('img'); let s=1,x=0,y=0,pts=new Map(),start=null;
const apply=()=>{s=Math.min(5,Math.max(1,s));const w=box.clientWidth,h=box.clientHeight;x=Math.min(0,Math.max(w-w*s,x));y=Math.min(0,Math.max(h-h*s,y));img.style.transform=`translate(${x}px,${y}px) scale(${s})`;box.style.cursor=s>1?'grab':'zoom-in'};
box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});start={x:e.clientX,y:e.clientY,ox:x,oy:y,s,d:dist(),moved:false}});
box.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){const d=dist();if(start.d){const r=box.getBoundingClientRect(),c=mid();const ns=start.s*d/start.d;x=c.x-r.left-(c.x-r.left-start.ox)*ns/start.s;y=c.y-r.top-(c.y-r.top-start.oy)*ns/start.s;s=ns;apply()}}else if(s>1){x=start.ox+e.clientX-start.x;y=start.oy+e.clientY-start.y;apply()}if(Math.abs(e.clientX-start.x)+Math.abs(e.clientY-start.y)>6)start.moved=true});
box.addEventListener('pointerup',e=>{pts.delete(e.pointerId);if(!start.moved&&pts.size===0){const r=box.getBoundingClientRect();if(s>1){s=1;x=0;y=0}else{s=3;x=-(e.clientX-r.left)*2;y=-(e.clientY-r.top)*2}apply()}start={...start,ox:x,oy:y,s,x:e.clientX,y:e.clientY,d:dist()}});
box.addEventListener('wheel',e=>{e.preventDefault();const r=box.getBoundingClientRect(),cx=e.clientX-r.left,cy=e.clientY-r.top,ns=Math.min(5,Math.max(1,s*(e.deltaY<0?1.15:0.87)));x=cx-(cx-x)*ns/s;y=cy-(cy-y)*ns/s;s=ns;apply()},{passive:false});
function dist(){const a=[...pts.values()];return a.length===2?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0}
function mid(){const a=[...pts.values()];return{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}
}
function cartLines(){if(!S.cat)return[];const p=product();return Object.entries(S.cart).map(([code,v])=>({...v,c:p.colours.find(x=>x.code===code)})).filter(l=>l.c)}
function total(){return cartLines().reduce((a,l)=>a+(l.shopM+l.inM)*l.c.price,0)}
function bar(){const n=Object.keys(S.cart).length;const on=n>0&&!$('#vShop').classList.contains('hidden');$('#cartbar').classList.toggle('show',on);$('#cartSum').innerHTML=`${esc(t('items',{n}))}<br><b>${esc(fmt(total()))} THB</b>`}
$('#toCheckout').onclick=()=>{renderLines();show('vCheckout');$('#cartbar').classList.remove('show')};
$('#backShop').onclick=()=>{show('vShop')};
function renderLines(){
$('#lines').innerHTML=cartLines().map(l=>`<div class="line"><div class="th" style="background-image:url('${esc(l.c.img)}')"></div><div class="tx"><b>${esc(l.c.name)}</b> · ${esc(l.c.code)}<br>${l.shopM?esc(t('shopM'))+': '+esc(fmt(l.shopM))+' m ':''}${l.inM?' · '+esc(t('inM'))+': '+esc(fmt(l.inM))+' m':''}<br><span class="muted">${esc(fmt((l.shopM+l.inM)*l.c.price))} THB</span></div><button data-e="${esc(l.c.code)}">✎</button></div>`).join('');
$('#ckTotal').textContent=fmt(total())+' THB';
$('#lines').onclick=e=>{const c=e.target.dataset.e;if(c){show('vShop');openColour(c)}};
}
function renderContact(){
$('#contactChoices').innerHTML=['WhatsApp','Zalo'].map(v=>`<label class="choice ${S.contactVia===v?'on':''}"><input type="radio" name="cv" value="${v}" ${S.contactVia===v?'checked':''}>${v}</label>`).join('');
document.querySelectorAll('[name=cv]').forEach(r=>r.onchange=()=>{S.contactVia=r.value;renderContact()});
}
function renderDelivery(){
$('#deliveryChoices').innerHTML=`<label class="choice ${S.delivery==='previous'?'on':''}"><input type="radio" name="dv" value="previous" ${S.delivery==='previous'?'checked':''}><b>${esc(t('delPrev'))}</b><br><span class="muted">${esc(t('delPrevSub'))}</span></label><label class="choice ${S.delivery==='other'?'on':''}"><input type="radio" name="dv" value="other" ${S.delivery==='other'?'checked':''}><b>${esc(t('delOther'))}</b></label><textarea id="delNote" class="${S.delivery==='other'?'':'hidden'}" placeholder="${esc(t('delOtherPh'))}">${esc(S.delNote||'')}</textarea>`;
document.querySelectorAll('[name=dv]').forEach(r=>r.onchange=()=>{S.delNote=$('#delNote').value;S.delivery=r.value;renderDelivery()});
}
$('#consent').onchange=e=>e.target.closest('.choice').classList.toggle('on',e.target.checked);
$('#submit').onclick=async()=>{
if(!$('#consent').checked) return toast(t('needConsent'));
const note=$('#delNote')?.value.trim()||''; if(S.delivery==='other'&&!note) return toast(t('needDel'));
const btn=$('#submit');btn.disabled=true;
const body={action:'order',phone:S.phone,name:$('#name').value.trim(),contactVia:S.contactVia,contactHandle:$('#handle').value.trim()||S.phone,lang:S.lang,productId:product().id,lines:cartLines().map(l=>({code:l.c.code,shopM:l.shopM,orderInM:l.inM})),deliveryMethod:S.delivery,deliveryNote:note,wantPayLink:$('#payLink').checked,consent:true};
try{
const r=await api(body);
$('#doneNo').textContent=r.orderNo;
const hold=r.holdUntil?' '+t('doneHold',{t:new Date(r.holdUntil).toLocaleString(S.lang==='th'?'th-TH':S.lang==='vi'?'vi-VN':'en-GB',{dateStyle:'medium',timeStyle:'short'})}):'';
$('#doneMsg').textContent=(r.status==='New'?t('doneKnown',{via:S.contactVia}):t('doneNew',{via:S.contactVia}))+hold;
const msg=`Gandhi Fabrics order ${r.orderNo}\n`+cartLines().map(l=>`${l.c.code} ${l.c.name}: ${fmt(l.shopM+l.inM)} m`).join('\n')+`\nTotal ${fmt(r.total)} THB`;
$('#waBtn').href='https://wa.me/'+SHOP_WA+'?text='+encodeURIComponent(msg);
$('#zaloBtn').href='https://zalo.me/'+SHOP_ZALO;
S.cart={};show('vDone');
}catch(e){toast(e.error==='min'?t('min',{min:e.min}):t('err'));if(S.cat)loadCatalog()}
btn.disabled=false;
};
$('#again').onclick=()=>{show('vShop');loadCatalog()};
async function loadHistory(){
$('#histList').innerHTML='<div class="spinner"></div>';
try{const r=await api({action:'history',phone:S.phone});
$('#histList').innerHTML=r.orders.length?r.orders.map(o=>`<div class="hist"><span class="st">${esc(o.status)}</span><b>${esc(o.orderNo)}</b><br><span class="muted">${esc(new Date(o.created).toLocaleDateString('en-GB',{dateStyle:'medium'}))} · ${esc(fmt(o.total))} THB</span><br>${o.lines.map(l=>esc(l.split('|')[0])).join('<br>')}</div>`).join(''):`<p class="muted">${esc(t('noOrders'))}</p>`;
}catch(_){$('#histList').innerHTML=`<p class="muted">${esc(t('err'))}</p>`}
}
try{const p=localStorage.getItem('g_phone');if(p){const cc=['66','84'].find(c=>p.startsWith(c))||'';$('#cc').value=cc;$('#phone').value=cc?p.slice(cc.length):p}}catch(_){}
applyLang();
/* v1.1 – quantity helper: when an amount can't be split (order-in under the minimum), offer the valid choices */
T.en.fixNone='This amount can\'t be split: order-in needs at least {min} m. Choose one:';T.en.fixShop='Take {m} m (all we have now)';T.en.fixIn='Order-in {m} m';T.en.fixBoth='Take {a} m now + order-in {b} m ({t} m total)';
T.th.fixNone='จำนวนนี้แบ่งไม่ได้: สั่งเข้าขั้นต่ำ {min} ม. เลือกได้ดังนี้:';T.th.fixShop='รับ {m} ม. (ทั้งหมดที่มีตอนนี้)';T.th.fixIn='สั่งเข้า {m} ม.';T.th.fixBoth='รับ {a} ม. ตอนนี้ + สั่งเข้า {b} ม. (รวม {t} ม.)';
T.vi.fixNone='Không thể chia số lượng này: đặt về tối thiểu {min} m. Hãy chọn:';T.vi.fixShop='Lấy {m} m (toàn bộ hàng có sẵn)';T.vi.fixIn='Đặt về {m} m';T.vi.fixBoth='Lấy {a} m ngay + đặt về {b} m (tổng {t} m)';
openColour=function(code){
const p=product(), c=p.colours.find(x=>x.code===code); const cur=S.cart[code]; const MIN=p.minSupplierM;
const q0=cur?cur.shopM+cur.inM:'';
$('#sheetBox').innerHTML=`<div style="position:relative"><button class="close" id="xClose">×</button><div class="zoom" id="zoom"><img src="${esc(c.img)}" alt="" draggable="false"><span class="hint">${esc(t('zoom'))}</span></div></div><div class="in-pad"><div class="big">${esc(c.name)}</div><div class="muted">${esc(c.code)} · ${esc(fmt(c.price))} THB${esc(t('perM'))}</div><div style="margin-top:6px">${c.shopQty>0?`<span class="pill shop">${esc(t('inShop',{m:fmt(c.shopQty)}))}</span> `:`<span class="pill in">${esc(t('noShop'))}</span> `}</div>${c.canOrderIn?`<div class="note">${esc(t('orderInNote',{min:MIN,d:p.leadDays}))}</div>`:''}<label>${esc(t('howMuch'))}</label><input id="qty" type="number" inputmode="decimal" min="0.5" step="0.5" value="${q0}"><div id="split"></div><div id="qErr" class="note warn hidden"></div><div style="display:grid;gap:8px;margin-top:12px"><button class="btn gold" id="addBtn">${esc(cur?t('update'):t('add'))}</button>${cur?`<button class="btn ghost" id="rmBtn">${esc(t('remove'))}</button>`:''}</div></div>`;
$('#sheet').classList.add('open');
let mode=cur&&cur.shopM===0&&cur.inM>0&&c.shopQty>0?'all':null;
const r2=n=>+n.toFixed(2);
const offer=(q)=>{ // quick-pick buttons when the typed amount has no valid split
const opts=[];
if(c.shopQty>0) opts.push(['shop',t('fixShop',{m:fmt(c.shopQty)}),c.shopQty]);
if(c.canOrderIn&&c.shopQty>0) opts.push(['split',t('fixBoth',{a:fmt(c.shopQty),b:fmt(MIN),t:fmt(r2(c.shopQty+MIN))}),r2(c.shopQty+MIN)]);
if(c.canOrderIn) opts.push(['all',t('fixIn',{m:fmt(Math.max(MIN,Math.ceil(q)))}),Math.max(MIN,Math.ceil(q))]);
$('#split').innerHTML=`<div class="note warn">${esc(t('fixNone',{min:MIN}))}</div>`+opts.map(([m,l],i)=>`<button class="choice" data-o="${i}" style="width:100%;text-align:left">${esc(l)}</button>`).join('');
$('#split').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.o];$('#qty').value=o[2];mode=o[0]==='shop'?null:o[0];calc()});
};
const calc=()=>{
const q=+$('#qty').value||0; const err=$('#qErr'); err.classList.add('hidden'); $('#split').innerHTML=''; $('#addBtn').disabled=false;
let shopM=0,inM=0;
if(q<=0){$('#addBtn').disabled=true;return null}
if(q<=c.shopQty){return {shopM:q,inM:0}}
if(!c.canOrderIn){err.textContent=t('onlyShop',{m:fmt(c.shopQty)});err.classList.remove('hidden');$('#addBtn').disabled=true;return null}
const splitOk=c.shopQty>0&&r2(q-c.shopQty)>=MIN, allOk=q>=MIN;
if(!splitOk&&!allOk){offer(q);$('#addBtn').disabled=true;return null}
if(!mode||(mode==='split'&&!splitOk)||(mode==='all'&&!allOk)) mode=splitOk?'split':'all';
if(c.shopQty>0&&splitOk&&allOk){
$('#split').innerHTML=`<div class="note">${esc(t('splitQ',{m:fmt(c.shopQty)}))}</div><label class="choice ${mode==='split'?'on':''}"><input type="radio" name="sp" value="split" ${mode==='split'?'checked':''}>${esc(t('splitA',{m:fmt(c.shopQty)}))}</label><label class="choice ${mode==='all'?'on':''}"><input type="radio" name="sp" value="all" ${mode==='all'?'checked':''}>${esc(t('splitB',{q:fmt(q)}))}</label>`;
document.querySelectorAll('[name=sp]').forEach(r=>r.onchange=()=>{mode=r.value;calc()});
}
if(mode==='split'){shopM=c.shopQty;inM=r2(q-c.shopQty)}else{inM=q}
return {shopM,inM};
};
$('#qty').oninput=()=>{mode=null;calc()}; calc();
$('#addBtn').onclick=()=>{const r=calc();if(!r||r.shopM+r.inM<=0)return;S.cart[code]={...r};closeSheet();renderShop();bar()};
if(cur) $('#rmBtn').onclick=()=>{delete S.cart[code];closeSheet();renderShop();bar()};
$('#xClose').onclick=closeSheet;
zoomable($('#zoom'));
};
