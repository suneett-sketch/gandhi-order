/* v2 – Dec 2026 redesign layer (beta). Same API and order logic as v1.1; new screens, wording, country list and navigation. */
(function(){
const EN={cancelled:'Cancelled',grpWait:'Waiting for more orders',grpGo:'Confirmed: deposit requested',h1a:'Premium fabrics',h1b:'since 1944',welcomeSub:'Welcome to Gandhi. Browse, choose, and order by the metre.',phone:'Mobile number',phoneWhy:'We use your number to find your account and update you on your order.',since:'Since 1944 · 326 Phahurat Road, Bangkok',f1a:'Choose your',f1b:'fabric',from:'From {p} THB per metre',more1:'More fabrics',more2:'soon',moreSub:'New collections will appear here.',navFab:'Fabrics',navOrd:'My orders',navChat:'Chat',o1a:'My',o1b:'orders',y1a:'Your',y1b:'order',refOnly:'About {v} {c}, for reference only',perMetre:'per metre',perM:' per metre',item1:'1 colour',st0:'Order received',st1:'Confirmed',st2:'Paid',st3:'Preparing your fabric',st4:'Sent to you',cMost:'Most used',cMore:'More countries',cOther:'Other country (type your code)',orderIn:'On order',orderInF:'On order',inShopF:'In shop',orderInNote:'On order: {min} m minimum, ready about {d} days after payment.',noShop:'Not in the shop now. We can order it for you.',splitA:'Send {m} m now and the rest later',splitB:'Send all {q} m together later',min:'Fabric on order needs at least {min} m.',onlyShop:'Only {m} m left. This colour cannot be ordered in.',payLink:'Send me a secure payment link',payNote:'Please pay in full before we send or order your fabric. Our team checks your order first.',totalNote:'Delivery is not included. Our team adds it to your payment link.',back:'Back',zoom:'Tap to zoom',review:'View order',hello:'Welcome back, {n}',helloNew:'Welcome',fixNone:'Fabric on order needs at least {min} m. Please choose one:',fixShop:'{m} m (all we have in the shop)',fixIn:'{m} m on order',fixBoth:'{a} m now + {b} m on order ({t} m in total)',inM:'On order',delOther:'Other: tell us how'};
const TH={h1a:'ผ้าพรีเมียม',h1b:'ตั้งแต่ปี 1944',welcomeSub:'ยินดีต้อนรับสู่คานธี เลือกดูผ้า เลือกสี แล้วสั่งเป็นเมตรได้เลย',phone:'เบอร์มือถือ',since:'ตั้งแต่ปี 1944 · 326 ถนนพาหุรัด กรุงเทพฯ',f1a:'เลือก',f1b:'ผ้าของคุณ',from:'เริ่มต้น {p} บาท ต่อเมตร',more1:'ผ้าอื่นๆ',more2:'เร็วๆ นี้',moreSub:'คอลเลกชันใหม่จะแสดงที่นี่',navFab:'ผ้า',navOrd:'คำสั่งซื้อ',navChat:'แชต',o1a:'คำสั่งซื้อ',o1b:'ของฉัน',y1a:'คำสั่งซื้อ',y1b:'ของคุณ',refOnly:'ประมาณ {v} {c} เพื่ออ้างอิงเท่านั้น',perMetre:'ต่อเมตร',st0:'ได้รับคำสั่งซื้อ',st1:'ยืนยันแล้ว',st2:'ชำระเงินแล้ว',st3:'กำลังเตรียมผ้า',st4:'จัดส่งแล้ว',cMost:'ใช้บ่อย',cMore:'ประเทศอื่นๆ',cOther:'ประเทศอื่น (พิมพ์รหัสเอง)',back:'กลับ',review:'ดูคำสั่งซื้อ',helloNew:'ยินดีต้อนรับ',payLink:'ส่งลิงก์ชำระเงินให้ฉัน'};
const VI={h1a:'Vải cao cấp',h1b:'từ năm 1944',welcomeSub:'Chào mừng đến với Gandhi. Xem vải, chọn màu và đặt theo mét.',phone:'Số điện thoại',since:'Từ năm 1944 · 326 Phahurat Road, Bangkok',f1a:'Chọn',f1b:'loại vải',from:'Từ {p} THB mỗi mét',more1:'Thêm vải mới',more2:'sắp có',moreSub:'Bộ sưu tập mới sẽ hiển thị tại đây.',navFab:'Vải',navOrd:'Đơn của tôi',navChat:'Chat',o1a:'Đơn hàng',o1b:'của tôi',y1a:'Đơn hàng',y1b:'của bạn',refOnly:'Khoảng {v} {c}, chỉ để tham khảo',perMetre:'mỗi mét',st0:'Đã nhận đơn',st1:'Đã xác nhận',st2:'Đã thanh toán',st3:'Đang chuẩn bị vải',st4:'Đã gửi hàng',cMost:'Thường dùng',cMore:'Quốc gia khác',cOther:'Quốc gia khác (tự nhập mã)',back:'Quay lại',review:'Xem đơn',helloNew:'Chào mừng',payLink:'Gửi cho tôi link thanh toán'};
const TH2={cancelled:'ยกเลิกแล้ว',grpWait:'รอรวมออเดอร์',grpGo:'ยืนยันแล้ว: รอชำระมัดจำ',phoneWhy:'เราใช้เบอร์ของคุณเพื่อค้นหาบัญชีและแจ้งความคืบหน้าคำสั่งซื้อ',perM:' ต่อเมตร',item1:'1 สี',orderIn:'สั่งผ้าเข้า',orderInF:'สั่งผ้าเข้า',inShopF:'มีในร้าน',orderInNote:'สั่งผ้าเข้า: ขั้นต่ำ {min} ม. พร้อมประมาณ {d} วันหลังชำระเงิน',noShop:'ตอนนี้ไม่มีในร้าน เราสั่งเข้าให้ได้',splitA:'ส่ง {m} ม. ก่อน ส่วนที่เหลือส่งตามทีหลัง',splitB:'ส่งทั้งหมด {q} ม. พร้อมกันทีหลัง',min:'ผ้าสั่งเข้าต้องสั่งอย่างน้อย {min} ม.',onlyShop:'เหลือเพียง {m} ม. สีนี้สั่งเข้าเพิ่มไม่ได้',payNote:'กรุณาชำระเต็มจำนวนก่อนที่เราจะจัดส่งหรือสั่งผ้าเข้า ทีมงานจะตรวจสอบคำสั่งซื้อก่อน',totalNote:'ยังไม่รวมค่าจัดส่ง ทีมงานจะเพิ่มค่าจัดส่งในลิงก์ชำระเงิน',zoom:'แตะเพื่อซูม',hello:'ยินดีต้อนรับกลับ คุณ{n}',fixNone:'ผ้าสั่งเข้าต้องสั่งอย่างน้อย {min} ม. กรุณาเลือก:',fixShop:'{m} ม. (ทั้งหมดที่มีในร้าน)',fixIn:'สั่งเข้า {m} ม.',fixBoth:'{a} ม. ตอนนี้ + สั่งเข้า {b} ม. (รวม {t} ม.)',inM:'สั่งเข้า',delOther:'อื่นๆ: แจ้งวิธีจัดส่ง'};
const VI2={cancelled:'Đã hủy',grpWait:'Đang chờ gom đơn',grpGo:'Đã xác nhận: chờ đặt cọc',phoneWhy:'Chúng tôi dùng số điện thoại để tìm tài khoản và cập nhật đơn hàng cho bạn.',perM:' mỗi mét',item1:'1 màu',orderIn:'Đặt về',orderInF:'Đặt về',inShopF:'Có sẵn',orderInNote:'Đặt về: tối thiểu {min} m, có hàng sau khoảng {d} ngày kể từ khi thanh toán.',noShop:'Hiện không có tại cửa hàng. Chúng tôi có thể đặt về cho bạn.',splitA:'Gửi {m} m trước, phần còn lại gửi sau',splitB:'Gửi cả {q} m cùng lúc sau',min:'Vải đặt về cần tối thiểu {min} m.',onlyShop:'Chỉ còn {m} m. Màu này không đặt về thêm được.',payNote:'Vui lòng thanh toán toàn bộ trước khi chúng tôi gửi hoặc đặt vải về. Đội ngũ sẽ kiểm tra đơn trước.',totalNote:'Chưa gồm phí giao hàng. Đội ngũ sẽ cộng phí này vào link thanh toán.',zoom:'Chạm để phóng to',hello:'Chào mừng trở lại, {n}',fixNone:'Vải đặt về cần tối thiểu {min} m. Vui lòng chọn:',fixShop:'{m} m (toàn bộ hàng tại cửa hàng)',fixIn:'Đặt về {m} m',fixBoth:'{a} m ngay + {b} m đặt về (tổng {t} m)',inM:'Đặt về',delOther:'Khác: cho chúng tôi biết cách giao'};
Object.assign(T.en,EN);Object.assign(T.th,TH,TH2);Object.assign(T.vi,VI,VI2);

/* countries: [name, dial code, reference currency or ''] */
const TOP=[['Thailand','66','THB'],['Vietnam','84','VND'],['Malaysia','60','MYR'],['Singapore','65','SGD'],['United Arab Emirates','971','AED'],['United States','1','USD'],['United Kingdom','44','GBP']];
const MORE=[['Australia','61',''],['Bahrain','973',''],['Brunei','673',''],['Cambodia','855',''],['China','86',''],['France','33','EUR'],['Germany','49','EUR'],['Hong Kong','852',''],['India','91',''],['Indonesia','62',''],['Italy','39','EUR'],['Japan','81',''],['Kuwait','965',''],['Laos','856',''],['Myanmar','95',''],['Netherlands','31','EUR'],['Oman','968',''],['Philippines','63',''],['Qatar','974',''],['Saudi Arabia','966',''],['South Korea','82',''],['Spain','34','EUR'],['Taiwan','886','']];
const CUR={};TOP.concat(MORE).forEach(c=>CUR[c[1]]=c[2]);
const TZ={'Asia/Bangkok':'66','Asia/Ho_Chi_Minh':'84','Asia/Saigon':'84','Asia/Kuala_Lumpur':'60','Asia/Singapore':'65','Asia/Dubai':'971','Europe/London':'44'};
function buildCC(){
const o=c=>`<option value="${c[1]}">${esc(c[0])} +${c[1]}</option>`;
const keep=$('#cc').value;
$('#cc').innerHTML=`<optgroup label="${esc(t('cMost'))}">${TOP.map(o).join('')}</optgroup><optgroup label="${esc(t('cMore'))}">${MORE.map(o).join('')}</optgroup><option value="">${esc(t('cOther'))}</option>`;
$('#cc').value=keep; ccShow();
}
function ccShow(){const v=$('#cc').value;$('#ccShow').textContent=v?'+'+v:'+…'}
$('#cc').onchange=()=>{ccShow();if(S.cat)renderShop()};
function initCC(){
let cc='66',num='';
try{const p=localStorage.getItem('g_phone');
if(p){const all=TOP.concat(MORE).map(c=>c[1]).sort((a,b)=>b.length-a.length);const hit=all.find(c=>p.startsWith(c));cc=hit||'';num=hit?p.slice(hit.length):p}
else{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';cc=TZ[z]||(z.startsWith('America/')?'1':'66')}
}catch(_){}
$('#cc').value=cc;$('#phone').value=num;ccShow();
}
/* reference price in the customer's currency; shows only when the API sends rates ({USD:0.031,...} per 1 THB) */
function refText(thb){
const cur=CUR[$('#cc').value], r=S.cat&&S.cat.rates&&S.cat.rates[cur];
if(!cur||cur==='THB'||!r) return '';
let v=thb*r; v=v>=1000?Math.round(v/1000)*1000:v>=100?Math.round(v):Math.round(v*10)/10;
return t('refOnly',{v:fmt(v),c:cur});
}

/* navigation */
const VIEWS=['vPhone','vFabrics','vShop','vCheckout','vDone'];
S.tab='cat';
show=function(id){
VIEWS.forEach(v=>$('#'+v).classList.toggle('hidden',v!==id));
const navOn=id==='vFabrics'||id==='vShop';
$('#nav').classList.toggle('hidden',!navOn);
const hist=id==='vShop'&&S.tab==='hist';
$('#nav [data-nav=fab]').classList.toggle('on',!hist);
$('#nav [data-nav=hist]').classList.toggle('on',hist);
window.scrollTo(0,0);bar();
};
function setTab(k){S.tab=k;$('#tCat').classList.toggle('hidden',k!=='cat');$('#tHist').classList.toggle('hidden',k!=='hist');show('vShop');if(k==='hist')loadHistory()}
$('#nav').onclick=e=>{const b=e.target.closest('[data-nav]');if(!b)return;if(b.dataset.nav==='fab'){S.tab='cat';show('vFabrics')}else setTab('hist')};
$('#fabTaffeta').onclick=()=>setTab('cat');
$('#backShop').onclick=()=>setTab('cat');
$('#again').onclick=()=>{setTab('cat');loadCatalog()};
$('#goPhone').onclick=async()=>{
const p=fullPhone(); if(p.length<9) return toast(t('needPhone'));
S.phone=p; try{localStorage.setItem('g_phone',p)}catch(_){}
$('#hello').textContent=t('helloNew');
show('vFabrics'); loadCatalog();
try{const r=await api({action:'lookup',phone:p});S.known=r.known;S.first=r.known?r.firstName:'';hello()}catch(_){}
};
function hello(){$('#hello').textContent=S.first?t('hello',{n:S.first}):t('helloNew')}
$('#langSel').onchange=e=>{S.lang=e.target.value;try{localStorage.setItem('g_lang',S.lang)}catch(_){};applyLang();langSync()};
function langSync(){$('#langSel').value=S.lang;$('#langShow').textContent={en:'EN',th:'ไทย',vi:'VI'}[S.lang];buildCC();if(S.phone)hello()}

/* fabric page */
const fabName=p=>((S.lang==='th'?p.nameTh:S.lang==='vi'?p.nameVi:p.name)||'').replace(/^Gandhi\s+|\s+Gandhi$|\s*คานธี$/i,'')||p.name;
renderShop=function(){
const p=product(); if(!p) return;
const name=fabName(p), low=Math.min(...p.colours.map(c=>+c.price||Infinity));
const price=isFinite(low)?low:0, ref=refText(price);
$('#fabName').textContent=name; $('#fabFrom').textContent=t('from',{p:fmt(price)});
$('#hero').innerHTML=`<div class="fhero"><img src="img/taffeta-hero.jpg" alt=""><button class="round" id="hBack" aria-label="${esc(t('back'))}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#25282A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L5 9l6 6"/></svg></button><div class="plate"><h1 class="pf">${esc(name)}</h1><i></i></div></div><div class="prow"><div class="price"><b>${esc(fmt(price))} THB</b> ${esc(t('perMetre'))}${ref?`<div class="ref">${esc(ref)}</div>`:''}</div><span class="muted">${esc(t('items',{n:p.colours.length}))}</span></div>`;
$('#hBack').onclick=()=>{S.tab='cat';show('vFabrics')};
const f=[['all',t('all')],['shop',t('inShopF')],['in',t('orderInF')]];
$('#filters').innerHTML=f.map(([k,l])=>`<button data-f="${k}" class="${S.filter===k?'on':''}">${esc(l)}</button>`).join('');
const list=p.colours.filter(c=>S.filter==='all'||(S.filter==='shop'?c.shopQty>0:c.canOrderIn));
$('#grid').innerHTML=list.map(c=>`<div class="sw ${S.cart[c.code]?'in':''}" data-c="${esc(c.code)}" role="button" tabindex="0"><div class="img"><img loading="lazy" decoding="async" src="${esc(String(c.img).replace(/=w\d+$/,'=w500'))}" alt="" onerror="this.remove()"></div><div class="meta"><div class="nm">${esc(c.name)}</div><div class="cd">${esc(c.code)} · ${esc(fmt(c.price))} THB</div>${c.shopQty>0?`<span class="pill shop">${esc(t('inShop',{m:fmt(c.shopQty)}))}</span>`:''}${c.canOrderIn?`<span class="pill in">${esc(t('orderIn'))}</span>`:''}</div></div>`).join('');
$('#updated').textContent=t('updated',{t:new Date(S.cat.updated).toLocaleString(S.lang==='th'?'th-TH':S.lang==='vi'?'vi-VN':'en-GB',{dateStyle:'medium',timeStyle:'short'})});
};
$('#grid').onkeydown=e=>{if(e.key==='Enter'){const el=e.target.closest('.sw');if(el)openColour(el.dataset.c)}};

/* colour sheet: same logic, plus a metre stepper and the reference price */
const _open=openColour;
openColour=function(code){
_open(code);
const q=$('#qty'); if(!q) return;
const row=document.createElement('div');row.className='qrow';
q.parentNode.insertBefore(row,q);
const mk=(txt,d,lab)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.setAttribute('aria-label',lab);b.onclick=()=>{q.value=Math.max(0,(+q.value||0)+d);q.dispatchEvent(new Event('input'))};return b};
row.appendChild(mk('−',-1,'Less'));row.appendChild(q);row.appendChild(mk('+',1,'More'));
const c=product().colours.find(x=>x.code===code), ref=c&&refText(c.price);
if(ref){const m=$('#sheetBox .in-pad .muted');if(m){const d=document.createElement('div');d.className='ref';d.textContent=ref;m.after(d)}}
};

bar=function(){
const n=Object.keys(S.cart).length, m=cartLines().reduce((a,l)=>a+l.shopM+l.inM,0);
const on=n>0&&!$('#vShop').classList.contains('hidden')&&S.tab==='cat';
$('#cartbar').classList.toggle('show',on);
$('#cartSum').innerHTML=`${esc(n===1?t('item1'):t('items',{n}))} · ${esc(fmt(m))} m<br><b>${esc(fmt(total()))} THB</b>`;
};

/* my orders: cards with a progress list */
function stepOf(s){s=String(s||'').toLowerCase();if(/dispatch|sent|deliver/.test(s))return 5;if(/ordered|supplier/.test(s))return 4;if(/paid/.test(s))return 3;if(/link|approved|confirm/.test(s))return 2;return 1}
loadHistory=async function(){
$('#histList').innerHTML='<div class="spinner"></div>';
try{const r=await api({action:'history',phone:S.phone});
$('#histList').innerHTML=r.orders.length?r.orders.map(o=>{const x=/cancel/i.test(o.status),w=/waiting for more/i.test(o.status),g=/deposit requested/i.test(o.status),d=x?0:stepOf(o.status);
return `<div class="hist"><div class="top"><span class="no">${esc(o.orderNo)}</span><span class="muted">${esc(new Date(o.created).toLocaleDateString('en-GB',{dateStyle:'medium'}))}</span></div>${o.lines.map(l=>`<div class="ln">${esc(l.split('|')[0])}</div>`).join('')}<div class="sum"><span>${esc(fmt(o.total))} THB</span><span class="pill ${d>=5?'shop':'in'}" style="margin:0${x?';background:#eee;color:#6b6f72':''}">${esc(x?t('cancelled'):w?t('grpWait'):g?t('grpGo'):o.status)}</span></div><div class="tl"${x||w?' style="display:none"':''}>${[0,1,2,3,4].map(i=>`<div class="${i<d?'done':i===d?'now':''}"><i></i><span>${esc(t('st'+i))}</span></div>`).join('')}</div></div>`}).join(''):`<p class="muted">${esc(t('noOrders'))}</p>`;
}catch(_){$('#histList').innerHTML=`<p class="muted">${esc(t('err'))}</p>`}
};

buildCC();initCC();applyLang();langSync();
})();
