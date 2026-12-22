/* Madar delivery demo — one file, no build step, state in localStorage. */
(function () {
  "use strict";

  var KEY = "madar_delivery_v1";
  var LANG_KEY = "madar_lang";
  var lang = localStorage.getItem(LANG_KEY) || "ar";

  var T = {
    ar: {
      demoBar: "نسخة تجريبية — الطلبات والمناديب بيانات تجريبية ومحفوظة في متصفحك فقط",
      brandSub: "تطبيق توصيل",
      nav_orders: "الطلبات", nav_new: "طلب جديد", nav_drivers: "المناديب", nav_track: "التتبع",
      s_orders: "الطلبات", s_new: "طلب", s_drivers: "المناديب", s_track: "تتبع",
      ordersTitle: "الطلبات", ordersSub: "كل طلب وحالته والمندوب المسؤول عنه",
      newTitle: "طلب جديد", newSub: "اختار المتجر، زوّد الأصناف، واكتب عنوان العميل",
      driversTitle: "المناديب", driversSub: "مين متاح دلوقتي ومين مشغول",
      trackTitle: "تتبع الطلب", trackSub: "شاشة العميل: الطلب فين دلوقتي ومين بيوصله",
      filterAll: "الكل",
      st_new: "جديد", st_accepted: "مقبول", st_picked_up: "تم الاستلام", st_on_the_way: "في الطريق",
      st_delivered: "تم التسليم", st_canceled: "ملغي",
      ds_available: "متاح", ds_busy: "مشغول", ds_off: "خارج الخدمة",
      assign: "تعيين مندوب", assignTitle: "اختار مندوب متاح",
      pickup: "تم الاستلام من المتجر", onway: "خرج للتوصيل", deliver: "تم التسليم",
      cancel: "إلغاء الطلب", track: "تتبع", open: "تفاصيل",
      merchant: "المتجر", items: "الأصناف", customer: "العميل", phone: "التليفون",
      address: "العنوان", fee: "رسوم التوصيل", pay: "طريقة الدفع", cash: "كاش عند التسليم",
      card: "مدفوع أونلاين", note: "ملاحظات", submit: "أرسل الطلب",
      subtotal: "إجمالي الأصناف", total: "الإجمالي",
      driver: "المندوب", vehicle: "المركبة", deliveredCount: "طلبات مكتملة", rating: "التقييم",
      call: "اتصال", currentOrder: "شغال على", noDriver: "لسه مش متعيّن",
      eta: "متوقع يوصل خلال {n} دقيقة", etaNow: "المفروض يكون وصل",
      deliveredAt: "اتسلّم {t}", placedAt: "اتعمل {t}",
      saved: "الطلب اتسجل", assigned: "المندوب اتعيّن", advanced: "الحالة اتحدثت",
      canceled: "الطلب اتلغى", noOrders: "مفيش طلبات بالحالة دي.", noDrivers: "مفيش مندوبين متاحين دلوقتي.",
      reset: "رجّع البيانات التجريبية", confirmReset: "هترجع كل البيانات التجريبية من الأول؟",
      foot: "نسخة تجريبية من مَدار. البيانات في المتصفح ده بس، مفيش سيرفر.",
      chooseItems: "اختار صنف على الأقل", chooseMerchant: "اختار المتجر الأول",
      step_new: "الطلب اتسجل", step_accepted: "المندوب قبل الطلب", step_picked_up: "استلم من المتجر",
      step_on_the_way: "في الطريق للعميل", step_delivered: "اتسلّم للعميل", step_canceled: "الطلب اتلغى",
      orderNo: "طلب", unavailable: "مش متاح", markOff: "وقّفه", markOn: "رجّعه شغال",
      today: "النهاردة", activeOrders: "طلبات شغالة", todayDelivered: "اتسلّم النهاردة", onlineDrivers: "مندوب متاح"
    },
    en: {
      demoBar: "Demo — orders and drivers are sample data, stored in your browser only",
      brandSub: "Delivery app",
      nav_orders: "Orders", nav_new: "New order", nav_drivers: "Drivers", nav_track: "Track",
      s_orders: "Orders", s_new: "Order", s_drivers: "Drivers", s_track: "Track",
      ordersTitle: "Orders", ordersSub: "Every order, its status and the driver on it",
      newTitle: "New order", newSub: "Pick the merchant, add items, write the customer address",
      driversTitle: "Drivers", driversSub: "Who is free right now and who is busy",
      trackTitle: "Track order", trackSub: "The customer screen: where the order is and who carries it",
      filterAll: "All",
      st_new: "New", st_accepted: "Accepted", st_picked_up: "Picked up", st_on_the_way: "On the way",
      st_delivered: "Delivered", st_canceled: "Canceled",
      ds_available: "Available", ds_busy: "Busy", ds_off: "Off duty",
      assign: "Assign driver", assignTitle: "Pick an available driver",
      pickup: "Picked up from store", onway: "Out for delivery", deliver: "Mark delivered",
      cancel: "Cancel order", track: "Track", open: "Details",
      merchant: "Merchant", items: "Items", customer: "Customer", phone: "Phone",
      address: "Address", fee: "Delivery fee", pay: "Payment", cash: "Cash on delivery",
      card: "Paid online", note: "Notes", submit: "Place order",
      subtotal: "Items total", total: "Total",
      driver: "Driver", vehicle: "Vehicle", deliveredCount: "Delivered", rating: "Rating",
      call: "Call", currentOrder: "Working on", noDriver: "Not assigned yet",
      eta: "Arriving in about {n} min", etaNow: "Should be there now",
      deliveredAt: "Delivered {t}", placedAt: "Placed {t}",
      saved: "Order placed", assigned: "Driver assigned", advanced: "Status updated",
      canceled: "Order canceled", noOrders: "No orders with this status.", noDrivers: "No driver is free right now.",
      reset: "Reset demo data", confirmReset: "Reset all demo data back to the start?",
      foot: "A Madar demo. Data stays in this browser; there is no server.",
      chooseItems: "Pick at least one item", chooseMerchant: "Pick the merchant first",
      step_new: "Order placed", step_accepted: "Driver accepted", step_picked_up: "Picked up from store",
      step_on_the_way: "On the way to the customer", step_delivered: "Delivered to the customer", step_canceled: "Order canceled",
      orderNo: "Order", unavailable: "Not available", markOff: "Set off duty", markOn: "Set available",
      today: "Today", activeOrders: "Active orders", todayDelivered: "Delivered today", onlineDrivers: "Drivers free"
    }
  };
  function t(k, vars) {
    var s = (T[lang] && T[lang][k]) || T.ar[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace("{" + v + "}", vars[v]); });
    return s;
  }
  function pick(o, f) { return !o ? "" : (lang === "en" ? (o[f + "_en"] || o[f + "_ar"] || "") : (o[f + "_ar"] || o[f + "_en"] || "")); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function money(n) {
    var s = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n || 0));
    return lang === "en" ? "EGP " + s : s + " ج.م";
  }
  function fmtTime(ms) {
    var d = new Date(ms);
    var h = d.getHours(), m = d.getMinutes();
    return (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m);
  }
  function minsAgo(ms) { return Math.max(0, Math.round((Date.now() - ms) / 60000)); }

  var state;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
    return JSON.parse(JSON.stringify(window.SEED));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  state = load();

  function merchant(id) { return state.merchants.filter(function (m) { return m.id === id; })[0]; }
  function driver(id) { return state.drivers.filter(function (d) { return d.id === id; })[0]; }
  function order(id) { return state.orders.filter(function (o) { return o.id === id; })[0]; }
  function orderTotal(o) {
    return o.items.reduce(function (s, i) { return s + i.qty * i.price; }, 0) + (o.fee || 0);
  }
  var PILL = { new: "p-blue", accepted: "p-violet", picked_up: "p-amber", on_the_way: "p-amber", delivered: "p-green", canceled: "p-red" };
  var DPILL = { available: "p-green", busy: "p-amber", off: "p-gray" };
  function pill(st) { return '<span class="pill ' + (PILL[st] || "p-gray") + '">' + t("st_" + st) + "</span>"; }

  var IC = {
    orders: '<svg viewBox="0 0 24 24"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>',
    new: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/></svg>',
    drivers: '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><path d="M2.5 19c.5-3 2.4-4.6 5.5-4.6S13 16 13.5 19"/><circle cx="17" cy="9" r="2.4"/><path d="M15 19c.2-2.4 1-3.9 2.4-4.4 1.8.2 2.9 1.6 3.1 4.4"/></svg>',
    track: '<svg viewBox="0 0 24 24"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>'
  };
  var NAV = [{ k: "orders", icon: "orders" }, { k: "new", icon: "new" }, { k: "drivers", icon: "drivers" }, { k: "track", icon: "track" }];

  function paintChrome(route) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.getElementById("demoBar").textContent = t("demoBar");
    document.getElementById("brandName").textContent = lang === "en" ? "Madar" : "مَدار";
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("langBtn").textContent = lang === "en" ? "عربي" : "EN";
    document.getElementById("coName").textContent = lang === "en" ? state.brand_en : state.brand_ar;
    document.getElementById("side").innerHTML = NAV.map(function (n) {
      var cur = n.k === route ? ' aria-current="page"' : "";
      return '<a href="#/' + n.k + '"' + cur + ">" + IC[n.icon] + "<span>" + t("nav_" + n.k) + "</span></a>";
    }).join("");
    document.getElementById("tabbar").innerHTML = NAV.map(function (n) {
      var cur = n.k === route ? ' aria-current="page"' : "";
      return '<a href="#/' + n.k + '"' + cur + ">" + IC[n.icon] + "<span>" + t("s_" + n.k) + "</span></a>";
    }).join("");
  }

  function head(title, sub, actions) {
    return '<div class="phead"><div><h1>' + title + '</h1><p class="sub">' + sub + "</p></div>" + (actions ? '<div class="btn-row">' + actions + "</div>" : "") + "</div>";
  }

  /* ---------- orders ---------- */
  var filter = "all";
  function viewOrders() {
    var active = state.orders.filter(function (o) { return ["new", "accepted", "picked_up", "on_the_way"].indexOf(o.status) > -1; });
    var deliveredToday = state.orders.filter(function (o) { return o.status === "delivered"; }).length;
    var free = state.drivers.filter(function (d) { return d.status === "available"; }).length;
    var html = head(t("ordersTitle"), t("ordersSub"), '<a class="btn btn-primary btn-sm" href="#/new">' + t("nav_new") + "</a>");
    html += '<div class="grid g2" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px">' +
      '<div class="card" style="padding:11px"><div class="small muted">' + t("activeOrders") + '</div><div class="amt" style="font-size:1.25rem">' + active.length + "</div></div>" +
      '<div class="card" style="padding:11px"><div class="small muted">' + t("todayDelivered") + '</div><div class="amt" style="font-size:1.25rem">' + deliveredToday + "</div></div>" +
      '<div class="card" style="padding:11px"><div class="small muted">' + t("onlineDrivers") + '</div><div class="amt" style="font-size:1.25rem">' + free + "</div></div></div>";

    html += '<div class="chips" style="margin-bottom:12px">' + ["all", "new", "accepted", "picked_up", "on_the_way", "delivered", "canceled"].map(function (s) {
      var label = s === "all" ? t("filterAll") : t("st_" + s);
      var n = s === "all" ? state.orders.length : state.orders.filter(function (o) { return o.status === s; }).length;
      return '<button class="chip" data-action="filter" data-st="' + s + '" aria-pressed="' + (filter === s) + '">' + label + " (" + n + ")</button>";
    }).join("") + "</div>";

    var list = state.orders.filter(function (o) { return filter === "all" || o.status === filter; })
      .sort(function (a, b) { return b.createdAt - a.createdAt; });
    if (!list.length) html += '<div class="empty">' + t("noOrders") + "</div>";
    else html += '<div class="grid" style="gap:10px">' + list.map(orderCard).join("") + "</div>";
    html += '<p class="foot-note">' + t("foot") + ' · <button type="button" data-action="reset">' + t("reset") + "</button></p>";
    return html;
  }

  function nextAction(o) {
    if (o.status === "new") return '<button class="btn btn-sm btn-primary" data-action="assign" data-id="' + o.id + '">' + t("assign") + "</button>";
    if (o.status === "accepted") return '<button class="btn btn-sm btn-primary" data-action="advance" data-id="' + o.id + '">' + t("pickup") + "</button>";
    if (o.status === "picked_up") return '<button class="btn btn-sm btn-primary" data-action="advance" data-id="' + o.id + '">' + t("onway") + "</button>";
    if (o.status === "on_the_way") return '<button class="btn btn-sm btn-primary" data-action="advance" data-id="' + o.id + '">' + t("deliver") + "</button>";
    return '<a class="btn btn-sm btn-ghost" href="#/track" data-action="track" data-id="' + o.id + '">' + t("track") + "</a>";
  }

  function orderCard(o) {
    var m = merchant(o.merchantId), d = driver(o.driverId);
    var itemsTxt = o.items.map(function (i) { return i.qty + "× " + pick(i, "name"); }).join(" · ");
    return '<div class="order">' +
      '<div class="topline"><span class="no">' + esc(o.no) + "</span>" + pill(o.status) + "</div>" +
      '<div><div class="cust">' + esc(pick(o.customer, "name")) + '</div><div class="meta">' + esc(pick(m, "name")) + " · " + fmtTime(o.createdAt) + "</div></div>" +
      '<div class="meta" style="font-size:.8rem">' + esc(itemsTxt) + "</div>" +
      '<div class="foot"><span class="amt">' + money(orderTotal(o)) + "</span>" +
      '<span class="meta">' + (d ? esc(pick(d, "name")) : t("noDriver")) + "</span>" +
      '<span class="btn-row">' + (o.status === "new" || o.status === "accepted" ? '<button class="btn btn-sm btn-ghost" data-action="cancel-order" data-id="' + o.id + '">' + t("cancel") + "</button>" : "") + nextAction(o) + "</span></div>" +
      "</div>";
  }

  /* ---------- new order ---------- */
  var draft = { merchantId: "m1", qty: {}, customer: { name: "", phone: "", address: "" }, fee: 25, pay: "cash", note: "" };

  function viewNew() {
    var m = merchant(draft.merchantId) || state.merchants[0];
    draft.merchantId = m.id;
    if (!draft.fee) draft.fee = 25;
    var html = head(t("newTitle"), t("newSub"));
    html += '<h2 class="small" style="color:#6d5a45">' + t("merchant") + "</h2>";
    html += '<div class="merch" style="margin-bottom:16px">' + state.merchants.map(function (mm) {
      return '<button type="button" data-action="pick-merchant" data-id="' + mm.id + '" aria-pressed="' + (mm.id === draft.merchantId) + '">' +
        "<b>" + esc(pick(mm, "name")) + "</b><span>" + esc(pick(mm, "kind")) + " · " + mm.eta + " " + (lang === "en" ? "min" : "دقيقة") + "</span></button>";
    }).join("") + "</div>";

    html += '<h2 class="small" style="color:#6d5a45">' + t("items") + "</h2>";
    html += '<div class="items" style="margin-bottom:16px">' + m.items.map(function (it) {
      var q = draft.qty[it.id] || 0;
      return '<div class="item"><div class="nm">' + esc(pick(it, "name")) + '<div class="pr">' + money(it.price) + "</div></div>" +
        '<div class="stepper"><button type="button" data-action="qty" data-id="' + it.id + '" data-d="-1" aria-label="minus">−</button><b>' + q + "</b>" +
        '<button type="button" data-action="qty" data-id="' + it.id + '" data-d="1" aria-label="plus">+</button></div></div>';
    }).join("") + "</div>";

    html += '<h2 class="small" style="color:#6d5a45">' + t("customer") + "</h2>";
    html += '<div class="card" style="margin-bottom:16px">' +
      '<label class="field"><span>' + t("customer") + '</span><input id="cName" value="' + esc(draft.customer.name) + '" placeholder="' + (lang === "en" ? "Full name" : "الاسم") + '"></label>' +
      '<div class="f2"><label class="field"><span>' + t("phone") + '</span><input id="cPhone" inputmode="tel" value="' + esc(draft.customer.phone) + '" placeholder="01xxxxxxxxx"></label>' +
      '<label class="field"><span>' + t("pay") + '</span><select id="cPay"><option value="cash"' + (draft.pay === "cash" ? " selected" : "") + ">" + t("cash") + '</option><option value="card"' + (draft.pay === "card" ? " selected" : "") + ">" + t("card") + "</option></select></label></div>" +
      '<label class="field"><span>' + t("address") + '</span><input id="cAddr" value="' + esc(draft.customer.address) + '" placeholder="' + (lang === "en" ? "Street, building, landmark" : "شارع، عمارة، علامة مميزة") + '"></label>' +
      '<label class="field" style="margin-bottom:0"><span>' + t("note") + '</span><input id="cNote" value="' + esc(draft.note) + '"></label></div>';

    var sub = m.items.reduce(function (s, it) { return s + (draft.qty[it.id] || 0) * it.price; }, 0);
    html += '<div class="summary" id="summary"><div><span>' + t("subtotal") + '</span><b class="mono">' + money(sub) + "</b></div>" +
      "<div><span>" + t("fee") + '</span><b class="mono">' + money(draft.fee) + "</b></div>" +
      '<div class="grand"><span>' + t("total") + '</span><b class="mono">' + money(sub + draft.fee) + "</b></div></div>";
    html += '<div style="margin-top:14px"><button class="btn btn-primary btn-block" data-action="place-order">' + t("submit") + "</button></div>";
    return html;
  }

  /* ---------- drivers ---------- */
  function viewDrivers() {
    var html = head(t("driversTitle"), t("driversSub"));
    html += '<div class="grid" style="gap:10px">' + state.drivers.map(function (d) {
      var cur = state.orders.filter(function (o) { return o.driverId === d.id && ["accepted", "picked_up", "on_the_way"].indexOf(o.status) > -1; })[0];
      return '<div class="order"><div class="topline"><span class="no">' + esc(pick(d, "name")) + '</span><span class="pill ' + (DPILL[d.status] || "p-gray") + '">' + t("ds_" + d.status) + "</span></div>" +
        '<div class="meta">' + esc(pick(d, "vehicle")) + " · " + esc(d.phone) + " · " + t("deliveredCount") + " " + d.delivered + " · ★ " + d.rating + "</div>" +
        (cur ? '<div class="meta">' + t("currentOrder") + ": <b>" + esc(cur.no) + "</b></div>" : "") +
        '<div class="foot"><span></span><span class="btn-row">' +
        (d.status === "off" ? '<button class="btn btn-sm btn-ghost" data-action="toggle-driver" data-id="' + d.id + '">' + t("markOn") + "</button>"
          : d.status === "available" ? '<button class="btn btn-sm btn-ghost" data-action="toggle-driver" data-id="' + d.id + '">' + t("markOff") + "</button>" : "") +
        (cur ? '<a class="btn btn-sm btn-primary" href="#/track" data-action="track" data-id="' + cur.id + '">' + t("track") + "</a>" : "") +
        "</span></div></div>";
    }).join("") + "</div>";
    return html;
  }

  /* ---------- tracking ---------- */
  var trackId = null;
  function viewTrack() {
    var o = trackId ? order(trackId) : null;
    if (!o) o = state.orders.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).filter(function (x) { return x.status !== "canceled"; })[0];
    if (!o) return head(t("trackTitle"), t("trackSub")) + '<div class="empty">' + t("noOrders") + "</div>";
    var m = merchant(o.merchantId), d = driver(o.driverId);
    var steps = ["new", "accepted", "picked_up", "on_the_way", "delivered"];
    if (o.status === "canceled") steps = ["new", "canceled"];
    var doneIdx = steps.indexOf(o.status);
    var elapsed = minsAgo(o.createdAt);
    var eta = o.status === "delivered" ? null : Math.max(0, m.eta - elapsed);

    var html = head(t("trackTitle"), t("trackSub"),
      '<select class="btn btn-sm btn-ghost" data-action="pick-track">' + state.orders.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).map(function (x) {
        return '<option value="' + x.id + '"' + (x.id === o.id ? " selected" : "") + ">" + esc(x.no) + " · " + esc(pick(x.customer, "name")) + "</option>";
      }).join("") + "</select>");

    html += '<div class="track-head"><div class="no">' + esc(o.no) + "</div><h2>" + t("st_" + o.status) + "</h2>" +
      '<div class="eta">' + (o.status === "delivered" ? t("deliveredAt", { t: fmtTime((o.timeline.filter(function (x) { return x.st === "delivered"; })[0] || {}).at || Date.now()) })
        : eta > 0 ? t("eta", { n: eta }) : t("etaNow")) + "</div></div>";

    html += '<div class="card" style="margin-bottom:12px"><div class="steps">' + steps.map(function (s, i) {
      var ev = o.timeline.filter(function (x) { return x.st === s; })[0];
      var cls = i < doneIdx ? "done" : i === doneIdx ? "now done" : "";
      return '<div class="step ' + cls + '"><div class="dot">' + (i <= doneIdx ? "✓" : i + 1) + '</div><div><b>' + t("step_" + s) + "</b><span>" + (ev ? fmtTime(ev.at) : "—") + "</span></div></div>";
    }).join("") + "</div></div>";

    if (d) {
      html += '<div class="driver-card" style="margin-bottom:12px"><div class="ava">' + esc(pick(d, "name").slice(0, 1)) + "</div>" +
        '<div class="nm"><b>' + esc(pick(d, "name")) + "</b><span>" + t("vehicle") + ": " + esc(pick(d, "vehicle")) + " · ★ " + d.rating + "</span></div>" +
        '<a class="call" href="tel:' + esc(d.phone) + '">' + t("call") + "</a></div>";
    }

    html += '<div class="card"><h3>' + t("orderNo") + " " + esc(o.no) + "</h3>" +
      '<div class="stat"><span>' + t("merchant") + "</span><b>" + esc(pick(m, "name")) + "</b></div>" +
      o.items.map(function (i) { return '<div class="stat"><span>' + i.qty + "× " + esc(pick(i, "name")) + "</span><b>" + money(i.qty * i.price) + "</b></div>"; }).join("") +
      '<div class="stat"><span>' + t("fee") + "</span><b>" + money(o.fee) + "</b></div>" +
      '<div class="stat"><span><b>' + t("total") + "</b></span><b>" + money(orderTotal(o)) + "</b></div>" +
      '<div class="stat"><span>' + t("pay") + "</span><b>" + t(o.pay) + "</b></div>" +
      '<div class="stat"><span>' + t("address") + "</span><b style=\"max-width:60%;text-align:end\">" + esc(pick(o.customer, "address")) + "</b></div>" +
      '<div class="stat"><span>' + t("phone") + "</span><b>" + esc(o.customer.phone) + "</b></div></div>";
    return html;
  }

  /* ---------- modal ---------- */
  function openModal(title, body, foot) {
    document.getElementById("modalCard").innerHTML = '<div class="modal-head"><h2>' + title + '</h2><button class="x" type="button" data-action="close">✕</button></div>' + body + (foot || "");
    document.getElementById("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    document.getElementById("modal").hidden = true;
    document.getElementById("modalCard").innerHTML = "";
    document.body.style.overflow = "";
  }
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2200);
  }

  function assignModal(o) {
    var free = state.drivers.filter(function (d) { return d.status === "available"; });
    var body;
    if (!free.length) body = '<div class="empty">' + t("noDrivers") + "</div>";
    else body = '<form id="fa"><div class="grid" style="gap:8px">' + free.map(function (d) {
      return '<label class="item" style="cursor:pointer"><span class="nm"><input type="radio" name="drv" value="' + d.id + '" style="width:auto;margin-inline-end:8px" ' + (free[0].id === d.id ? "checked" : "") + ">" + esc(pick(d, "name")) + '<div class="pr">' + esc(pick(d, "vehicle")) + " · ★ " + d.rating + "</div></span></label>";
    }).join("") + '</div><div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("assign") + "</button></div></form>";
    openModal(t("assignTitle"), body);
    var f = document.getElementById("fa");
    if (f) f.setAttribute("data-order", o.id);
  }

  /* ---------- routing ---------- */
  var routes = { orders: viewOrders, new: viewNew, drivers: viewDrivers, track: viewTrack };
  function currentRoute() {
    var h = (location.hash || "#/orders").replace(/^#\/?/, "").split("/")[0];
    return routes[h] ? h : "orders";
  }
  function render() {
    var r = currentRoute();
    paintChrome(r);
    document.getElementById("app").innerHTML = routes[r]();
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var a = el.getAttribute("data-action"), id = el.getAttribute("data-id");

    if (a === "close") { closeModal(); return; }
    if (a === "reset") {
      if (confirm(t("confirmReset"))) { state = JSON.parse(JSON.stringify(window.SEED)); save(); render(); toast(t("saved")); }
      return;
    }
    if (a === "filter") { filter = el.getAttribute("data-st"); render(); return; }
    if (a === "pick-merchant") { draft.merchantId = id; draft.qty = {}; draft.fee = 25; render(); return; }
    if (a === "qty") {
      var d = +el.getAttribute("data-d");
      draft.qty[id] = Math.max(0, (draft.qty[id] || 0) + d);
      // keep customer fields typed so far
      var nm = document.getElementById("cName"), ph = document.getElementById("cPhone"), ad = document.getElementById("cAddr"), nt = document.getElementById("cNote"), py = document.getElementById("cPay");
      if (nm) draft.customer.name = nm.value;
      if (ph) draft.customer.phone = ph.value;
      if (ad) draft.customer.address = ad.value;
      if (nt) draft.note = nt.value;
      if (py) draft.pay = py.value;
      render();
      return;
    }
    if (a === "place-order") {
      var m = merchant(draft.merchantId);
      var items = m.items.filter(function (it) { return (draft.qty[it.id] || 0) > 0; })
        .map(function (it) { return { name_ar: it.name_ar, name_en: it.name_en, qty: draft.qty[it.id], price: it.price }; });
      if (!items.length) { toast(t("chooseItems")); return; }
      var name = (document.getElementById("cName") || {}).value || "";
      var phone = (document.getElementById("cPhone") || {}).value || "";
      var addr = (document.getElementById("cAddr") || {}).value || "";
      if (!name.trim() || !addr.trim()) { toast(lang === "en" ? "Customer name and address are required" : "اسم العميل والعنوان مطلوبين"); return; }
      var nums = state.orders.map(function (o) { return +String(o.no).replace(/\D/g, ""); });
      var no = "ORD-" + (Math.max.apply(null, nums.concat([2080])) + 1);
      state.orders.push({
        id: uid("o"), no: no, merchantId: m.id,
        customer: { name_ar: name, name_en: name, phone: phone, address_ar: addr, address_en: addr },
        items: items, fee: +draft.fee || 0, pay: (document.getElementById("cPay") || {}).value || "cash",
        status: "new", driverId: null, createdAt: Date.now(),
        timeline: [{ st: "new", at: Date.now() }], note: (document.getElementById("cNote") || {}).value || ""
      });
      save();
      draft = { merchantId: "m1", qty: {}, customer: { name: "", phone: "", address: "" }, fee: 25, pay: "cash", note: "" };
      filter = "all";
      location.hash = "#/orders";
      render();
      toast(t("saved"));
      return;
    }
    if (a === "assign") { assignModal(order(id)); return; }
    if (a === "track") { trackId = id; return; }
    if (a === "advance") {
      var o = order(id);
      var next = { accepted: "picked_up", picked_up: "on_the_way", on_the_way: "delivered" }[o.status];
      if (next) {
        o.status = next;
        o.timeline.push({ st: next, at: Date.now() });
        if (next === "delivered" && o.driverId) {
          var drv = driver(o.driverId);
          if (drv) { drv.status = "available"; drv.delivered = (drv.delivered || 0) + 1; }
        }
        save(); render(); toast(t("advanced"));
      }
      return;
    }
    if (a === "cancel-order") {
      var oc = order(id);
      oc.status = "canceled";
      oc.timeline.push({ st: "canceled", at: Date.now() });
      if (oc.driverId) { var dd = driver(oc.driverId); if (dd) dd.status = "available"; }
      save(); render(); toast(t("canceled"));
      return;
    }
    if (a === "toggle-driver") {
      var d2 = driver(id);
      d2.status = d2.status === "off" ? "available" : "off";
      save(); render(); toast(t("saved"));
      return;
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id !== "fa") return;
    e.preventDefault();
    var fd = new FormData(e.target);
    var o = order(e.target.getAttribute("data-order"));
    var drvId = fd.get("drv");
    if (!o || !drvId) return;
    var drv = driver(drvId);
    o.driverId = drvId;
    o.status = "accepted";
    o.timeline.push({ st: "accepted", at: Date.now() });
    if (drv) drv.status = "busy";
    save(); closeModal(); render(); toast(t("assigned"));
  });

  document.addEventListener("change", function (e) {
    var sel = e.target.closest('[data-action="pick-track"]');
    if (sel) { trackId = sel.value; render(); }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !document.getElementById("modal").hidden) closeModal();
  });

  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, lang);
    render();
  });

  window.addEventListener("hashchange", render);
  render();
})();
