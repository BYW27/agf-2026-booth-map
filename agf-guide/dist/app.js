"use strict";
const map = window.AGF_MAP;
const {booths, details} = window.AGF_DATA;
const sources = window.AGF_SOURCES || {};
const profiles = window.AGF_PROFILES || {};
const gameArt = {...window.AGF_ART_FIRST,...window.AGF_ART_SECOND,...window.AGF_ART_OTHER};
const eventsByBooth = {...window.AGF_GAME_EVENTS,...window.AGF_EXHIBITOR_EVENTS};
const eventSites = {...window.AGF_GAME_SITES,...window.AGF_EXHIBITOR_SITES};
const boothViews = {...window.AGF_BOOTH_PHOTOS,...window.AGF_ADDITIONAL_VIEWS};
const exhibitArt = {...window.AGF_EXTRA_EXHIBITS,...window.AGF_EXHIBITS};
const saleNotes = window.AGF_SALE_NOTES || {};
const goods = {};
for (const catalog of [window.AGF_USER_GOODS,window.AGF_EXTRA_GOODS,window.AGF_MORE_GOODS,window.AGF_MAJOR_GOODS,window.AGF_MAJOR_TWO_GOODS,window.AGF_NC_GOODS]) {
  for (const [id,items] of Object.entries(catalog || {})) {
    goods[id] = [...(goods[id] || []), ...items];
  }
}
for (const catalog of [window.AGF_GAME_PERKS,window.AGF_EXHIBITOR_PERKS,window.AGF_OTHER_PERKS]) {
  for (const [id,perks] of Object.entries(catalog || {})) {
    const items = goods[id] ||= [];
    for (const perk of perks) {
      const existing = items.find(item => item.type === "gift" && item.name === perk.name);
      if (existing) {
        if (!existing.image && perk.image) existing.image = perk.image;
        if (!existing.terms.includes(perk.terms)) existing.terms += " "+perk.terms;
        if (perk.distribution && perk.distribution !== "other") existing.distribution = perk.distribution;
      } else items.push({...perk,type:"gift"});
    }
  }
}
const areaNames = {E01:"메가박스",E02:"애니플러스 콜라보카페",E03:"오사카당고",R01:"갤럭시 스토어 리프레시존",R02:"갤럭시 스토어 리프레시존",R03:"갤럭시 스토어 리프레시존",R04:"아스트라에 오라티오 리프레시존",R05:"아스트라에 오라티오 리프레시존",R06:"F&B 리프레시존"};
const byId = new Map(booths.map(booth => [booth.id, booth]));
for (const id of Object.keys(map.booths)) {
  if (!byId.has(id)) {
    const name = areaNames[id] || "지도 표기 구역";
    byId.set(id, {id, name, en:"", category:"지도 추가 구역"});
  }
}
const $ = id => document.getElementById(id);
const bindImage = window.AGF_IMAGE_BINDING?.bind || ((image,path) => { image.src = path; });
function make(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function badge(id) { return make("span",id,"badge "+id[0]); }
let selected = null;
const pins = new Map();
const viewport = $("viewport");
const mapbox = $("mapbox");
const dialog = $("detail");
const drawer = $("browseDrawer");
function updateScrollLock() {
  document.documentElement.classList.toggle("detail-open",drawer.open || dialog.open);
}
$("openBrowse").onclick = () => {
  drawer.showModal();
  $("openBrowse").setAttribute("aria-expanded","true");
  updateScrollLock();
  $("query").focus({preventScroll:true});
};
$("closeBrowse").onclick = () => drawer.close();
drawer.addEventListener("click",event => {if (event.target===drawer) drawer.close();});
drawer.addEventListener("close",() => {
  $("openBrowse").setAttribute("aria-expanded","false");
  updateScrollLock();
});
bindImage($("mapimage"),map.image);
for (const [id, rect] of Object.entries(map.booths)) {
  const booth = byId.get(id);
  const pin = make("button","","hot");
  ["left","top","width","height"].forEach((key,i) => pin.style[key] = rect[i]*100+"%");
  pin.title = id+" "+booth.name;
  pin.setAttribute("aria-label",pin.title);

  pin.addEventListener("click",() => openBooth(id));
  $("spots").append(pin);
  pins.set(id,pin);
}
function loadMarks(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(stored)) return new Set(stored.filter(id => byId.has(id)));
  } catch {}
  return new Set();
}
const marks = {
  visit:{key:"agf-2026-visit-booths-v1",name:"들를 부스",on:"★",off:"☆"},
  interest:{key:"agf-2026-interest-booths-v1",name:"관심 부스",on:"♥",off:"♡"}
};
for (const mark of Object.values(marks)) mark.ids = loadMarks(mark.key);
const visits = marks.visit.ids, interests = marks.interest.ids;
let itinerary;
function persistMark(mark) {
  try { localStorage.setItem(mark.key,JSON.stringify([...mark.ids])); } catch {}
}
function markButton(id,kind,compactMode) {
  const mark = marks[kind];
  const added = mark.ids.has(id);
  const label = id+" "+byId.get(id).name+" "+mark.name;
  const symbol = added ? mark.on : mark.off;
  const btn = make("button",compactMode ? symbol : symbol+" "+mark.name,compactMode ? "rowvisit" : "detailvisit");
  btn.classList.add(kind);
  btn.classList.toggle("added",added);
  btn.setAttribute("aria-label",label);
  btn.setAttribute("aria-pressed",String(added));
  btn.title = label+(added ? " 해제" : " 지정");
  btn.dataset.mark = kind+"-"+id;
  btn.onclick = () => {
    if (mark.ids.has(id)) mark.ids.delete(id); else mark.ids.add(id);
    persistMark(mark);
    if (kind==="visit") itinerary?.refreshVisits();
    const scroll = $("directory").scrollTop;
    renderList();
    $("directory").scrollTop = scroll;
    if (dialog.open) {
      const replacement = markButton(id,kind,false);
      btn.replaceWith(replacement);
      replacement.focus({preventScroll:true});
    } else {
      const next = $("directory").querySelector('[data-mark="'+kind+'-'+id+'"]') || $(kind==="visit" ? "onlyVisits":"onlyInterest");
      next.focus({preventScroll:true});
    }
  };
  return btn;
}
function renderLabels() {
  const layer = $("maplabels");
  layer.replaceChildren();
  const width = mapbox.clientWidth, height = width*map.height/map.width;
  if (!width) return;
  const placed = [];
  for (const id of new Set([...visits,...interests,...(itinerary?.scheduledIds() || [])])) {
    if (pins.get(id)?.classList.contains("muted")) continue;
    const [x,y,w,h] = map.booths[id];
    const center = (x+w/2)*width, top = (y+h/2)*height;
    const label = make("button",byId.get(id).name,"maplabel");
    const symbols = make("span","","label-symbols");
    if (visits.has(id)) symbols.append(make("span","★","star"));
    if (interests.has(id)) symbols.append(make("span","♥","heart"));
    label.prepend(symbols);
    label.classList.toggle("interest-label",interests.has(id) && !visits.has(id));
    const times = itinerary?.labelsFor(id) || [];
    if (times.length) {
      const timeText = times[0]+(times.length>1 ? " +"+(times.length-1) : "");
      label.prepend(make("span",timeText,"label-hour"));
    }
    label.title = id+" "+byId.get(id).name+(times.length ? " · "+times.join(", ") : "");
    label.setAttribute("aria-label",label.title+" 상세 보기");
    label.onclick = () => openBooth(id);
    layer.append(label);
    const lw = label.offsetWidth, lh = label.offsetHeight;
    const left = Math.max(0,Math.min(width-lw,center-lw/2));
    const base = top-lh-5;
    let bestY = Math.max(0,Math.min(height-lh,base));
    for (let offset=0; offset < height/(lh+2); offset++) {
      const candidates = offset ? [base-offset*(lh+2),base+offset*(lh+2)] : [base];
      const free = candidates.find(cy=>cy>=0 && cy+lh<=height && placed.every(box=>left+lw+2<box.x || left>box.right+2 || cy+lh+2<box.y || cy>box.bottom+2));
      if (free !== undefined) {bestY=free;break;}
    }
    label.style.left = left+"px";
    label.style.top = bestY+"px";
    placed.push({x:left,right:left+lw,y:bestY,bottom:bestY+lh});
    const endX=left+lw/2, endY=bestY+lh/2;
    const line = make("i","","leader");
    line.style.cssText = "left:"+center+"px;top:"+top+"px;width:"+Math.hypot(endX-center,endY-top)+"px;transform:rotate("+Math.atan2(endY-top,endX-center)+"rad)";
    layer.prepend(line);
  }
}
let zoom = 1;
let pinch = null;
function fitMap() {
  const pad = parseFloat(getComputedStyle(viewport).paddingLeft);
  const factor = map.width / map.height;
  const frame = viewport.getBoundingClientRect();
  const base = Math.min(frame.width - 2*pad, (frame.height - 2*pad)*factor);
  mapbox.style.width = Math.max(1,base*zoom)+"px";
  mapbox.style.marginTop = Math.max(0,(frame.height - 2*pad - base*zoom/factor)/2)+"px";
  $("zoomvalue").textContent = Math.round(zoom*100)+"%";
  // Preserve touched label elements until the gesture ends.
  if (pinch) $("maplabels").style.zoom = zoom/pinch.zoom;
  else renderLabels();
  $("minus").disabled = zoom <= 1;
  $("plus").disabled = zoom >= 8;
}
function mapPoint(x,y) {
  const box = mapbox.getBoundingClientRect();
  return {x:(x-box.left)/box.width,y:(y-box.top)/box.height};
}
function changeZoom(next,point,anchor) {
  if (!point) {
    const frame = viewport.getBoundingClientRect();
    point = {x:frame.left+frame.width/2,y:frame.top+frame.height/2};
  }
  anchor ??= mapPoint(point.x,point.y);
  const value = Math.min(8,Math.max(1,next));
  if (value !== zoom) {
    zoom = value;
    fitMap();
  }
  const box = mapbox.getBoundingClientRect();
  viewport.scrollBy(box.left+box.width*anchor.x-point.x,box.top+box.height*anchor.y-point.y);
}
let suppressPinchClick = false;
function updatePinch(event) {
  const contacts = Array.from(event.touches).filter(touch => viewport.contains(touch.target));
  if (contacts.length !== 2) {
    if (pinch) {
      pinch = null;
      $("maplabels").style.zoom = "";
      renderLabels();
    }
    if (event.type === "touchstart" && contacts.length === 1) suppressPinchClick = false;
    return;
  }
  if (event.cancelable) event.preventDefault();
  suppressPinchClick = true;
  const [a,b] = contacts;
  const point = {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2};
  const distance = Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  if (!pinch) {
    if (distance > 0) pinch = {distance,zoom,anchor:mapPoint(point.x,point.y)};
    return;
  }
  changeZoom(pinch.zoom*distance/pinch.distance,point,pinch.anchor);
}
for (const type of ["touchstart","touchmove","touchend","touchcancel"]) {
  viewport.addEventListener(type,updatePinch,{passive:false});
}
viewport.addEventListener("click",event => {
  if (suppressPinchClick && (event.pointerType === "touch" || event.sourceCapabilities?.firesTouchEvents)) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
},true);
$("plus").onclick = () => changeZoom(zoom*2);
$("minus").onclick = () => changeZoom(zoom/2);
$("fit").onclick = () => changeZoom(1);
new ResizeObserver(fitMap).observe(viewport,{box:"border-box"});
function section(title) {
  const el = make("section","","section");
  el.append(make("h3",title));
  return el;
}
function representative(id) {
  return exhibitArt[id]?.[0]?.image || gameArt[id]?.image || (gameArt[id] && window.AGF_IMAGES[id]) || boothViews[id]?.[0]?.image || window.AGF_IMAGES[id] || window.AGF_EVENT_PHOTOS?.[id]?.[0]?.image || goods[id]?.find(item => item.image)?.image;
}
function mainPhotos(id) {
  if (boothViews[id]?.length) return boothViews[id];
  if (exhibitArt[id]?.length) return exhibitArt[id];
  const name = byId.get(id).name;
  if (gameArt[id]) return [{image:representative(id),caption:name+" · "+gameArt[id].kind}];
  const eventPhoto = window.AGF_EVENT_PHOTOS?.[id]?.[0];
  if (eventPhoto) return [eventPhoto];
  const item = goods[id]?.find(item => item.image);
  if (item) return [{image:item.image,caption:item.name}];
  return window.AGF_IMAGES[id] ? [{image:representative(id),caption:name}] : [];
}
function photoButton(src,name,loading = "lazy") {
  const button = make("button","","product-photo");
  button.setAttribute("aria-label",name+" 사진 확대");
  const img = make("img");
  img.alt = name;
  img.loading = loading;
  bindImage(img,src);
  button.append(img);
  button.onclick = () => {
    $("photoTitle").textContent = name;
    bindImage($("photoImage"),src);
    $("photoImage").alt = name;
    $("photo").showModal();
  };
  return button;
}
$("photoClose").onclick = () => $("photo").close();
$("photo").onclick = event => {if (event.target === $("photo")) $("photo").close();};
function featureViewer(photos) {
  const figure = make("figure","","feature-viewer");
  const caption = make("figcaption");
  const name = make("span");
  name.setAttribute("aria-live","polite");
  caption.append(name);
  let index = 0;
  const counter = make("span","","frame-count");
  function show(next) {
    index = (next + photos.length) % photos.length;
    const photo = photos[index];
    const button = photoButton(photo.image,photo.caption,"eager");
    if (figure.firstElementChild === caption) figure.prepend(button);
    else figure.firstElementChild.replaceWith(button);
    name.textContent = photo.caption;
    counter.textContent = (index+1)+" / "+photos.length;
  }
  if (photos.length > 1) {
    const controls = make("span","","frame-controls");
    const prev = make("button","‹"), next = make("button","›");
    prev.setAttribute("aria-label","이전 이미지");
    next.setAttribute("aria-label","다음 이미지");
    prev.onclick = () => show(index-1);
    next.onclick = () => show(index+1);
    controls.append(prev,counter,next);
    caption.append(controls);
  }
  figure.append(caption);
  show(0);
  return figure;
}
function goodsGrid(items,usedImages) {
  const grid = make("div","","goods-grid");
  for (const item of items) {
    const card = make("article","","goods-item");
    const caption = make("div","","goods-caption");
    const labels = {free:"참가 증정",draw:"참가 추첨·경품",purchase:"구매·유료 참여 특전"};
    const label = item.guaranteedPool ? "참가 증정 · 무작위 경품" : labels[item.distribution];
    if (label) caption.append(make("small",label,"distribution "+item.distribution));
    caption.append(make("b",item.name),make("p",item.terms));
    if (item.image && !usedImages.has(item.image)) {
      card.append(photoButton(item.image,item.name));
      usedImages.add(item.image);
    } else card.classList.add("text-perk");
    card.append(caption);
    grid.append(card);
  }
  return grid;
}
function programTable(info) {
  const block = make("details","","program-table");
  block.append(make("summary",info.title));
  if (info.note) block.append(make("p",info.note,"note"));
  const rows = make("dl");
  for (const row of info.rows) {
    const pair = make("div","","pair");
    pair.append(make("dt",row.label),make("dd",row.value));
    rows.append(pair);
  }
  block.append(rows);
  return block;
}
function openBooth(id) {
  if (selected) pins.get(selected)?.classList.remove("selected");
  selected = id;
  const booth = byId.get(id);
  const pin = pins.get(id);
  pin.classList.add("selected");
  const content = $("detailcontent");
  const heading = make("div","","detail-heading");
  const meta = make("div","","booth-meta");
  meta.append(badge(id),make("span",booth.category));
  heading.append(meta,make("h2",booth.name));
  const site = eventSites[id];
  if (site) {
    const link = make("a","행사 홈페이지 ↗","event-site");
    link.href = site;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label",booth.name+" 행사 홈페이지 (새 탭)");
    heading.append(link);
  }
  const photos = mainPhotos(id);
  content.replaceChildren(heading);
  if (photos.length) content.append(featureViewer(photos));
  const actions = make("div","","markactions");
  actions.append(markButton(id,"visit",false),markButton(id,"interest",false));
  content.append(actions);
  if (itinerary) content.append(itinerary.detailControls(id));

  const eventSection = section("현장 이벤트");
  const allPrograms = eventsByBooth[id] || [];
  const programs = allPrograms.filter(program => !program.sale);
  const salePrograms = allPrograms.filter(program => program.sale);
  const infoTables = details[id] || [];
  const eventItems = goods[id] || [];
  const gifts = eventItems.filter(item => item.type === "gift");
  const sales = eventItems.filter(item => item.type === "sale");
  const profile = profiles[id]?.summary;
  if (programs.length) {
    const list = make("ul","","program-list");
    for (const program of programs) {
      const item = make("li");
      item.append(make("strong",program.name));
      const meta = [program.time,program.location].filter(Boolean).join(" · ");
      if (meta) item.append(make("span",meta,"program-meta"));
      if (program.description) item.append(make("p",program.description));
      list.append(item);
    }
    eventSection.append(list);
  } else if (profile && !salePrograms.length && !saleNotes[id]) {
    eventSection.append(make("p",profile,"profile-summary"));
  }
  const saleTable = infoTables.find(info => info.title === "판매 굿즈");
  for (const info of infoTables.filter(info => info !== saleTable)) {
    eventSection.append(programTable(info));
  }
  if (!programs.length && !profile) {
    for (const item of sources[id] || []) eventSection.append(make("p",item.summary,"note"));
  }
  const usedImages = new Set(photos.map(photo => photo.image));
  const eventPhotos = (window.AGF_EVENT_PHOTOS?.[id] || []).filter(photo => !usedImages.has(photo.image));
  if (eventPhotos.length) {
    const gallery = make("div","","event-gallery");
    for (const photo of eventPhotos) {
      const figure = make("figure");
      figure.append(photoButton(photo.image,photo.caption),make("figcaption",photo.caption));
      gallery.append(figure);
      usedImages.add(photo.image);
    }
    eventSection.append(gallery);
  }
  if (eventSection.children.length === 1) eventSection.append(make("p","이번 AGF의 세부 행사 정보는 아직 확인되지 않았습니다.","note"));
  eventSection.append(make("h4",gifts.length ? "참가·구매 특전 굿즈 · "+gifts.length+"종" : "참가·구매 특전 굿즈","goods-heading gift"));
  if (gifts.length) eventSection.append(goodsGrid(gifts,usedImages));
  else eventSection.append(make("p","확인된 특전 정보 없음","perk-status"));
  content.append(eventSection);
  const saleBoards = window.AGF_SALE_BOARDS?.[id] || [];
  if (sales.length || saleTable || saleBoards.length || salePrograms.length || saleNotes[id]) {
    const saleSection = section("판매 굿즈");
    if (saleNotes[id]) saleSection.append(make("p",saleNotes[id].text,"note"));
    for (const program of salePrograms) {
      saleSection.append(make("h4",program.name),make("p",[program.time,program.description].filter(Boolean).join(" · "),"note"));
    }
    if (saleTable?.note && sales.length) saleSection.append(make("p",saleTable.note,"note"));
    if (sales.length) saleSection.append(goodsGrid(sales,usedImages));
    else if (saleTable) saleSection.append(programTable(saleTable));
    if (saleBoards.length) {
      for (const board of saleBoards) {
        if (!usedImages.has(board.image)) {
          saleSection.append(featureViewer([board]));
          usedImages.add(board.image);
        }
        if (board.terms) saleSection.append(make("p",board.terms,"note"));
      }
    }
    content.append(saleSection);
    const nav = make("nav","","detail-nav");
    nav.setAttribute("aria-label","부스 정보 바로가기");
    for (const target of [eventSection,saleSection]) {
      const shortcut = make("button",target.querySelector("h3").textContent);
      shortcut.onclick = () => content.scrollTo({top:content.scrollTop+target.getBoundingClientRect().top-content.getBoundingClientRect().top-12});
      nav.append(shortcut);
    }
    actions.after(nav);
  }
  dialog.setAttribute("aria-label",id+" "+booth.name+" 상세 정보");
  dialog.showModal();
  updateScrollLock();
  content.scrollTop=0;
  $("close").focus({preventScroll:true});
}
$("close").onclick = () => dialog.close();
dialog.addEventListener("close",updateScrollLock);
dialog.addEventListener("click",event => { if (event.target===dialog) dialog.close(); });
const guideNotes = {
  A01:"행사장 위치 · 부스 번호", A03:"페르소나4 시연 · 검의 시련", A05:"한정 굿즈 · 참여 특전",
  A07:"Fate/EXTRA 시연 · 포스터", A08:"홀로라이브 드림즈 · 부스 위치", A09:"선물 뽑기 · 인형뽑기",
  A10:"버터 백팩 · 직원 제작 굿즈", A13:"얀데레 바이러스 · 나의 작은 골프", A15:"로스트 소드 · 신작 오즈",
  A32:"라스트오리진 굿즈 · 밴드 공연", A34:"리듬 게임 시연 · 연계 무대", A35:"니케 음반 · 아우터플레인",
  A33:"시나리오 상영회 · 판매 굿즈", A12:"크리스마스 타운 · 무대 퀴즈", A02:"게임 시연 · 수사 미션",
  A16:"스탬프 랠리 · 현장 판매", A14:"스탬프 랠리 · 개발자 토크", A06:"미니게임 · 스탬프 교환",
  A11:"카제나 무대 · 미래시 미션", A17:"스탬프 미션 · 돌림판", A04:"스텔라 소라 · 현장 판매"
};
function footprint(booth) {
  const rect = map.booths[booth.id];
  return Math.round(rect[2]*map.width)*Math.round(rect[3]*map.height);
}
const guideMinimum = footprint(byId.get("A05"));
const majorGames = booths
  .filter(booth => booth.id.startsWith("A") && footprint(booth) >= guideMinimum)
  .sort((a,b) => footprint(b)-footprint(a));
$("guideNote").textContent = "A05 소녀전선 : 블루코버넌트와 같거나 더 큰 게임 부스 "+majorGames.length+"곳 · 배치도 면적순";
for (const booth of majorGames) {
  const card = make("button","","gameguide");
  const image = make("img");
  image.alt = "";
  bindImage(image,representative(booth.id),true);
  const info = make("div");
  info.append(badge(booth.id),make("h3",booth.name),make("small",guideNotes[booth.id]));
  card.append(image,info);
  card.onclick = () => openBooth(booth.id);
  $("guidecards").append(card);
}
const compact = value => value.toLowerCase().replace(/\s+/g,"");
const aliases = {A14:"파레돌리아",A33:"아스오라",A17:"니케",A06:"페그오 FGO",A12:"브더2",C01:"굿스마일"};
let goodsMode = "";
function selectGoodsMode(mode) {
  goodsMode = mode;
  $("freeGoods").setAttribute("aria-pressed",String(mode === "free"));
  $("paidGoods").setAttribute("aria-pressed",String(mode === "paid"));
  $("spots").dataset.goodsMode = mode;
  renderList();
}
function renderList() {
  const query = compact($("query").value);
  const cat = $("category").value;
  const filtered = query || cat || $("onlyDetails").checked || $("onlyInterest").checked || $("onlyVisits").checked || goodsMode;
  const rows = [];
  for (const booth of byId.values()) {
    const {id,name,category,en} = booth;
    const items = goods[id] || [];
    const freeGift = items.some(item => item.distribution === "free" || item.guaranteedPool);
    const freeDraw = items.some(item => item.distribution === "draw");
    const paidGoods = items.some(item => item.type === "sale") || window.AGF_SALE_BOARDS?.[id]?.length || saleNotes[id] || eventsByBooth[id]?.some(program => program.sale);
    const goodsMatch = goodsMode === "free" ? freeGift || freeDraw : goodsMode === "paid" ? paidGoods : true;
    const hasInfo = Boolean(eventsByBooth[id]?.length || eventSites[id] || boothViews[id]?.length || exhibitArt[id]?.length || profiles[id]?.summary || details[id] || sources[id] || goods[id]?.length || window.AGF_EVENT_PHOTOS?.[id]?.length);
    const inCategory = !cat || (cat==="etc" ? /^[RE]/.test(id) : id.startsWith(cat));
    const match = (!$("onlyInterest").checked || interests.has(id)) && goodsMatch && (!$("onlyVisits").checked || visits.has(id)) && inCategory && compact([id,name,en,category,aliases[id]||""].join(" ")).includes(query)
      && (!$("onlyDetails").checked || hasInfo);
    const pin = pins.get(id);
    pin.classList.toggle("muted",Boolean(filtered && !match));
    pin.classList.toggle("onroute",visits.has(id));
    pin.classList.toggle("interested",interests.has(id));
    pin.classList.toggle("match",Boolean(filtered && match));
    if (!match) continue;
    const button = make("button","","row");
    const thumbnailUrl = representative(id);
    const thumb = thumbnailUrl ? make("img","","booth-thumb") : make("span",id,"booth-thumb zone-thumb");
    if (thumbnailUrl) {
      thumb.alt = "";
      thumb.title = exhibitArt[id]?.[0]?.caption || name;
      thumb.loading = "lazy";
      thumb.decoding = "async";
      bindImage(thumb,thumbnailUrl);
    } else thumb.setAttribute("aria-hidden","true");
    const text = make("span","","rowtext");
    const meta = make("span","","rowmeta");
    meta.append(badge(id),make("small",category));
    text.append(meta,make("b",name));
    const offerings = [];
    if (goodsMode !== "paid" && (freeGift || freeDraw)) offerings.push(freeGift ? "참가 특전 굿즈" : "참가 특전 굿즈 · 추첨");
    if (goodsMode !== "free" && paidGoods) offerings.push("유료 굿즈");
    if (offerings.length || hasInfo) text.append(make("small",offerings.join(" · ") || "상세 정보","has-details"));
    button.append(thumb);
    button.append(text);
    button.onclick = () => openBooth(id);
    const entry = make("div","","directory-entry");
    const actions = make("span","","rowactions");
    actions.append(markButton(id,"visit",true),markButton(id,"interest",true));
    entry.append(button,actions);
    rows.push(entry);
  }
  renderLabels();
  $("visitCount").textContent = visits.size;
  $("interestCount").textContent = interests.size;
  $("resultcount").textContent = "검색 결과 "+rows.length+"개";
  const modeLabel = goodsMode === "free" ? "참가 특전 굿즈" : "유료 굿즈";
  $("mapFilter").hidden = !goodsMode;
  if (goodsMode) {
    $("mapFilter").textContent = modeLabel+" "+rows.length+"곳 ×";
    $("mapFilter").setAttribute("aria-label",modeLabel+" 필터 해제");
  }
  $("directory").replaceChildren(...(rows.length ? rows : [make("p","일치하는 부스가 없습니다.","empty")]));
  $("directory").scrollTop=0;
}
$("query").oninput = renderList;
$("category").onchange = renderList;
$("onlyDetails").onchange = renderList;
for (const input of document.querySelectorAll("[name=markFilter]")) input.onchange = renderList;
$("freeGoods").onclick = () => selectGoodsMode(goodsMode === "free" ? "" : "free");
$("paidGoods").onclick = () => selectGoodsMode(goodsMode === "paid" ? "" : "paid");
$("mapFilter").onclick = () => selectGoodsMode("");
$("itineraryLink").addEventListener("click", () => {
  const panel = $("itinerary").querySelector(".itn-panel");
  if (panel) panel.open = true;
});
itinerary = window.createItinerary?.({
  container:$("itinerary"),byId,visits,openBooth,
  onAddVisit(id) {
    visits.add(id);
    persistMark(marks.visit);
    if (dialog.open && selected === id) {
      const prev = $("detailcontent").querySelector(".detailvisit.visit");
      if (prev) prev.replaceWith(markButton(id,"visit",false));
    }
  },
  onChange() {
    const pos = $("directory").scrollTop;
    renderList();
    $("directory").scrollTop = pos;
  }
});
renderList();
