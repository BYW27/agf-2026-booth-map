(() => {
  const days = [
    {id:"2026-12-04", label:"12/4 (금)"},
    {id:"2026-12-05", label:"12/5 (토)"},
    {id:"2026-12-06", label:"12/6 (일)"}
  ];
  const hours = Array.from({length:9}, (_, i) => i + 9);
  const key = "agf-2026-itinerary-v1";
  const dayLabel = id => days.find(day => day.id === id)?.label;
  const start = hour => String(hour).padStart(2,"0") + ":00";
  const range = hour => start(hour) + "–" + start(hour + 1);
  const same = (a,b) => a.day === b.day && a.hour === b.hour && a.id === b.id;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  function button(text, className, handler, ariaLabel) {
    const node = el("button",className,text);
    node.type = "button";
    node.onclick = handler;
    if (ariaLabel) node.setAttribute("aria-label",ariaLabel);
    return node;
  }
  function option(value, label) {
    const node = el("option","",label);
    node.value = value;
    return node;
  }
  function selectField(caption, accessibleLabel, options) {
    const field = el("label","itn-field");
    const select = el("select");
    select.setAttribute("aria-label",accessibleLabel);
    select.append(...options);
    field.append(el("span","",caption),select);
    return {field, select};
  }
  function selectHour() {
    return selectField("시간","방문 시간대",hours.map(hour => option(hour,range(hour))));
  }
  function status() {
    const node = el("p","itn-status");
    node.setAttribute("role","status");
    return node;
  }

  window.createItinerary = function ({container,byId,visits,onAddVisit,onChange,openBooth}) {
    const today = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(new Date());
    const initialDay = dayLabel(today) ? today : days[0].id;
    let activeDay = initialDay;
    let entries = [];
    let currentDetail = null;
    function load() {
      let stored;
      try { stored = JSON.parse(localStorage.getItem(key)); } catch {}
      activeDay = dayLabel(stored?.day) ? stored.day : initialDay;
      entries = [];
      for (const row of Array.isArray(stored?.entries) ? stored.entries : []) {
        if (row && dayLabel(row.day) && hours.includes(row.hour) && byId.has(row.id)
            && !entries.some(entry => same(entry,row))) {
          entries.push({day:row.day,hour:row.hour,id:row.id});
        }
      }
    }
    function save() {
      try { localStorage.setItem(key,JSON.stringify({version:1,day:activeDay,entries})); } catch {}
    }
    load();
    const panel = el("details","itn-panel");
    const summary = el("summary","itn-summary");
    const count = el("span","itn-count");
    summary.append(el("strong","","내 방문 일정"),count);
    const body = el("div","itn-body");
    const tabs = el("div","itn-days");
    tabs.setAttribute("role","group");
    tabs.setAttribute("aria-label","일정 날짜");
    const dayButtons = days.map(day => {
      const tab = button(day.label,"itn-day",() => {
        if (day.id === activeDay) return;
        activeDay = day.id;
        save();
        announce.textContent = "";
        if (currentDetail) currentDetail.day.value = activeDay;
        redraw();
        onChange?.();
      });
      tabs.append(tab);
      return tab;
    });
    const form = el("form","itn-form");
    const boothChoice = selectField("방문 부스","저장한 방문 부스",[]);
    const hourChoice = selectHour();
    const submit = el("button","itn-add","일정 추가");
    submit.type = "submit";
    const announce = status();
    form.append(boothChoice.field,hourChoice.field,submit);
    const emptyHint = el("p","itn-hint","부스를 열어 방문 표시를 켜거나 시간대를 추가하세요.");
    const slots = el("ol","itn-slots");
    slots.setAttribute("aria-label","시간대별 방문 부스");
    body.append(tabs,form,emptyHint,announce,slots);
    panel.append(summary,body);
    container.replaceChildren(panel);

    function refreshVisits() {
      const prev = boothChoice.select.value;
      const ids = [...visits].filter(id => byId.has(id)).sort();
      boothChoice.select.replaceChildren(...(ids.length
        ? ids.map(id => option(id,id + " " + byId.get(id).name))
        : [option("","저장된 부스 없음")]));
      if (ids.includes(prev)) boothChoice.select.value = prev;
      boothChoice.select.disabled = submit.disabled = !ids.length;
      emptyHint.hidden = !!ids.length;
    }
    function removal(entry, name, live, fallback) {
      const text = dayLabel(entry.day) + " " + range(entry.hour) + " " + name;
      const remove = button("×","itn-remove",() => {
        const keyboardFocus = document.activeElement === remove;
        entries = entries.filter(row => !same(row,entry));
        save();
        redraw();
        live.textContent = text + " 일정을 삭제했어요.";
        if (keyboardFocus) {
          const next = fallback.closest("details")?.querySelector(".itn-remove");
          (next || fallback).focus({preventScroll:true});
        }
        onChange?.();
      },text + " 일정 삭제");
      remove.title = "일정 삭제";
      return remove;
    }
    function add(id,day,hour,live) {
      if (!byId.has(id) || !dayLabel(day) || !hours.includes(hour)) return;
      const entry = {day,hour,id};
      if (entries.some(row => same(row,entry))) {
        live.textContent = "이미 이 시간대에 등록한 부스예요.";
        return;
      }
      entries.push(entry);
      save();
      onAddVisit?.(id);
      refreshVisits();
      redraw();
      live.textContent = dayLabel(day) + " " + range(hour) + "에 추가했어요.";
      onChange?.();
    }
    form.onsubmit = event => {
      event.preventDefault();
      add(boothChoice.select.value,activeDay,Number(hourChoice.select.value),announce);
    };

    function redraw() {
      const daily = entries.filter(entry => entry.day === activeDay);
      count.textContent = dayLabel(activeDay) + " · " + daily.length + "건";
      dayButtons.forEach((tab,i) => tab.setAttribute("aria-pressed",String(days[i].id === activeDay)));
      slots.replaceChildren(...hours.map(hour => {
        const slot = el("li","itn-slot");
        const stamp = el("div","itn-time",range(hour));
        if (hour === 9) stamp.append(el("small","","09:30 행사 시작"));
        const items = el("div","itn-slot-items");
        for (const entry of daily.filter(row => row.hour === hour)) {
          const name = byId.get(entry.id).name;
          const chip = el("div","itn-chip");
          chip.append(
            button(entry.id + " " + name,"itn-booth",() => openBooth?.(entry.id),entry.id + " " + name + " 상세 보기"),
            removal(entry,name,announce,dayButtons[days.findIndex(day => day.id === activeDay)])
          );
          items.append(chip);
        }
        if (!items.childElementCount) {
          const empty = el("span","itn-unassigned","—");
          empty.setAttribute("aria-label","등록된 부스 없음");
          items.append(empty);
        }
        slot.append(stamp,items);
        return slot;
      }));
      if (currentDetail) renderAssignments(currentDetail);
    }
    function renderAssignments(detail) {
      const rows = entries.filter(entry => entry.id === detail.id)
        .sort((a,b) => a.day.localeCompare(b.day) || a.hour-b.hour);
      detail.count.textContent = rows.length ? rows.length + "건" : "";
      detail.list.replaceChildren(...rows.map(entry => {
        const item = el("li","itn-assignment");
        item.append(el("span","",dayLabel(entry.day) + " · " + range(entry.hour)),
          removal(entry,byId.get(detail.id).name,detail.status,detail.add));
        return item;
      }));
      detail.list.hidden = !rows.length;
    }
    function detailControls(id) {
      const box = el("details","itn-detail");
      const title = el("summary","itn-summary");
      const count = el("span","itn-count");
      title.append(el("strong","","방문 시간 설정"),count);
      const body = el("div","itn-detail-body");
      const form = el("form","itn-form");
      const day = selectField("날짜","방문 날짜",days.map(d => option(d.id,d.label)));
      day.select.value = activeDay;
      const hour = selectHour();
      const addButton = el("button","itn-add","일정 추가");
      addButton.type = "submit";
      const msg = status();
      form.append(day.field,hour.field,addButton);
      form.onsubmit = event => {
        event.preventDefault();
        add(id,day.select.value,Number(hour.select.value),msg);
      };
      const list = el("ul","itn-assignments");
      list.setAttribute("aria-label","이 부스에 등록한 일정");
      body.append(form,msg,list);
      box.append(title,body);
      currentDetail = {id,day:day.select,count,list,status:msg,add:addButton};
      renderAssignments(currentDetail);
      return box;
    }
    window.addEventListener("storage", event => {
      if (event.key !== key && event.key !== null) return;
      load();
      if (currentDetail) currentDetail.day.value = activeDay;
      redraw();
      onChange?.();
    });
    refreshVisits();
    redraw();
    return {
      detailControls,
      refreshVisits,
      labelsFor(id) {
        return entries.filter(row => row.day === activeDay && row.id === id)
          .map(row => row.hour).sort((a,b) => a-b).map(start);
      },
      scheduledIds() {
        return [...new Set(entries.filter(row => row.day === activeDay).map(row => row.id))];
      }
    };
  };
})();
