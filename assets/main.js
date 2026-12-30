(function () {
  var WA = "2347072240810";

  // Illustrative page previews. A real screenshot in /images replaces each one automatically.
  var MOCKS = {
    nexivo:  { bg: "#0c0c0e", fg: "#f6f1e4", ac: "#e0ad45", ac2: "#7a4a12", on: "#0c0c0e", card: "#1b1b20", name: "Nexivo", nav: "Sign in",
               h: "Tickets to the events everyone is talking about", p: "Book in seconds. Get your QR ticket by email.", btn: "Find events",
               cards: [["Campus Night", "₦3,000"], ["Praise Concert", "Free"], ["Tech Meetup", "₦1,500"]],
               band: "Hosting an event?", bandBtn: "Start selling tickets",
               cards2: [["Comedy Live", "₦5,000"], ["Freshers Party", "₦2,000"], ["Art Fair", "₦1,000"]] },
    nexvote: { bg: "#17114a", fg: "#ffffff", ac: "#ffcf4a", ac2: "#ff7a59", on: "#17114a", card: "#261c6e", name: "NexVote", nav: "Create event",
               h: "Vote for your favourite contestant", p: "Fast, secure voting. Results update the moment you pay.", btn: "Vote now",
               cards: [["Contestant 01", "1,240 votes"], ["Contestant 02", "980 votes"], ["Contestant 03", "875 votes"]],
               band: "Running a pageant or election?", bandBtn: "Set up your vote",
               cards2: [["Contestant 04", "640 votes"], ["Contestant 05", "512 votes"], ["Contestant 06", "430 votes"]] },
    bts:     { bg: "#f6f0df", fg: "#143524", ac: "#1a5b3c", ac2: "#8fb89a", on: "#f6f0df", card: "#ffffff", name: "The BTS Project", nav: "Shop",
               h: "Everything you need in a box.", p: "Back-to-school packages delivered to your hostel.", btn: "Shop BTS",
               cards: [["Essential", "Package"], ["Glow", "Package"], ["Complete", "Package"]],
               band: "Build your own package", bandBtn: "Start building",
               cards2: [["Bedding", "Add-on"], ["Toiletries", "Add-on"], ["Stationery", "Add-on"]] },
    nexspace:{ bg: "#f2f7f8", fg: "#0c2f3a", ac: "#0f6b7d", ac2: "#7fd1c7", on: "#ffffff", card: "#ffffff", name: "NexSpace", nav: "Join",
               h: "Your department, all in one place", p: "Posts, course resources, group chats and study help.", btn: "Open your feed",
               cards: [["CSC 301 notes", "Resource"], ["Class update", "Post"], ["Study group", "Space"]],
               band: "Ask NexAI about your course notes", bandBtn: "Ask a question",
               cards2: [["Past questions", "Resource"], ["Level adviser", "Staff"], ["Exam timetable", "Post"]] },
    nexnice: { bg: "#3d2416", fg: "#f8e9d8", ac: "#e8b98a", ac2: "#a8683c", on: "#3d2416", card: "#52321f", name: "NexNice", nav: "Sign in",
               h: "A private room for the two of you", p: "Create your room, invite your partner with a code.", btn: "Create your room",
               cards: [["Our streak", "Daily"], ["Memories", "Photos"], ["Calendar", "Plans"]],
               band: "Invite your partner", bandBtn: "Share your code",
               cards2: [["Messages", "Chat"], ["Anniversaries", "Dates"], ["Games", "Play"]] },
    eunice:  { bg: "#ffffff", fg: "#111111", ac: "#111111", ac2: "#b9b3a6", on: "#ffffff", card: "#f3f1ec", name: "Eunice Wears", nav: "Cart",
               h: "Plain tees, done properly", p: "Oversized and regular fits in every colour.", btn: "Shop tees",
               cards: [["Oversized tee", "Black"], ["Regular tee", "White"], ["Oversized tee", "Sand"]],
               band: "New colours just landed", bandBtn: "See the drop",
               cards2: [["Regular tee", "Olive"], ["Oversized tee", "Grey"], ["Regular tee", "Navy"]] }
    ,logistics: { bg: "#0b1b2b", fg: "#ffffff", ac: "#ff7a1a", ac2: "#ffc46b", on: "#0b1b2b", card: "#14283d", name: "Dispatch", nav: "Track",
               h: "Send a parcel anywhere in the city", p: "Book a rider, pay online and follow your delivery.", btn: "Book a pickup",
               cards: [["Parcel 2041", "In transit"], ["Parcel 2040", "Delivered"], ["Parcel 2039", "Picked up"]],
               band: "Become a rider", bandBtn: "Apply now",
               cards2: [["Island zone", "₦1,500"], ["Mainland zone", "₦2,000"], ["Interstate", "₦4,500"]] },
    school:  { bg: "#f5f7ff", fg: "#14204a", ac: "#2b4acb", ac2: "#9db2ff", on: "#ffffff", card: "#ffffff", name: "School Portal", nav: "Log in",
               h: "Results, fees and records in one portal", p: "For students, parents and staff.", btn: "Check result",
               cards: [["First term", "Report card"], ["School fees", "Pay online"], ["Attendance", "This week"]],
               band: "Admissions are open", bandBtn: "Apply online",
               cards2: [["Timetable", "Classes"], ["Assignments", "Due soon"], ["Notices", "From school"]] },
    fintech: { bg: "#06140f", fg: "#eafff5", ac: "#2fe08c", ac2: "#0f7a4c", on: "#06140f", card: "#0e2219", name: "Wallet", nav: "Sign in",
               h: "Your money, moving on time", p: "Wallets, payouts and statements in one place.", btn: "Open a wallet",
               cards: [["Wallet balance", "₦248,500"], ["Payout sent", "₦60,000"], ["Payment in", "₦12,300"]],
               band: "Automatic settlements", bandBtn: "See how it works",
               cards2: [["Statement", "October"], ["Transfers", "Today"], ["Audit trail", "Admin"]] },
    realestate: { bg: "#faf7f2", fg: "#2a2118", ac: "#b0703a", ac2: "#e6c9a8", on: "#ffffff", card: "#ffffff", name: "Homes", nav: "List property",
               h: "Find a home you will love", p: "Search by location, price and type.", btn: "Search homes",
               cards: [["3-bed flat", "Lekki"], ["Duplex", "Abuja"], ["Self-contain", "Akure"]],
               band: "Book an inspection", bandBtn: "Pick a date",
               cards2: [["Shortlet", "Ikeja"], ["Office space", "Yaba"], ["Land", "Ibadan"]] },
    food:    { bg: "#1a0f0a", fg: "#fff3e6", ac: "#ff5a36", ac2: "#ffb347", on: "#ffffff", card: "#2a1810", name: "Kitchen", nav: "Order",
               h: "Hot meals, delivered fast", p: "Order online and pay in seconds.", btn: "See the menu",
               cards: [["Jollof rice", "₦3,500"], ["Grilled chicken", "₦4,000"], ["Pepper soup", "₦3,000"]],
               band: "Reserve a table", bandBtn: "Book now",
               cards2: [["Shawarma", "₦2,500"], ["Fried rice", "₦3,500"], ["Smoothie", "₦2,000"]] },
    health:  { bg: "#f2fbfb", fg: "#0d3b40", ac: "#0e9aa7", ac2: "#9fe3e0", on: "#ffffff", card: "#ffffff", name: "Clinic", nav: "Log in",
               h: "Book an appointment in a minute", p: "Records, billing and pharmacy in one system.", btn: "Book a visit",
               cards: [["Doctor on duty", "General"], ["Lab tests", "Results"], ["Pharmacy", "In stock"]],
               band: "Patient records, kept safe", bandBtn: "Staff login",
               cards2: [["Billing", "Invoices"], ["Wards", "Beds"], ["Reports", "Monthly"]] },
    inventory: { bg: "#101014", fg: "#f2f2f7", ac: "#7c5cff", ac2: "#c3b5ff", on: "#ffffff", card: "#1b1b22", name: "Stock", nav: "New sale",
               h: "Know what you have and what you sold", p: "Stock, sales and receipts across every branch.", btn: "Record a sale",
               cards: [["Sales today", "₦184,000"], ["Low stock", "6 items"], ["Branches", "3 open"]],
               band: "Print receipts instantly", bandBtn: "Open the till",
               cards2: [["Suppliers", "12"], ["Top product", "Rice 50kg"], ["Profit", "This month"]] },
    dashboards: { bg: "#f6f7f9", fg: "#161a22", ac: "#111827", ac2: "#9aa4b6", on: "#ffffff", card: "#ffffff", name: "Workspace", nav: "Add",
               h: "Your whole business on one screen", p: "Customers, invoices, tasks and reports.", btn: "Open dashboard",
               cards: [["Customers", "248"], ["Unpaid invoices", "7"], ["Tasks due", "5"]],
               band: "Reports that write themselves", bandBtn: "View reports",
               cards2: [["Approvals", "3 waiting"], ["Staff", "12"], ["Revenue", "This month"]] },
    elearning: { bg: "#fff8ec", fg: "#2b1d0a", ac: "#f08a00", ac2: "#ffd08a", on: "#ffffff", card: "#ffffff", name: "Academy", nav: "Enrol",
               h: "Learn a skill that pays", p: "Video lessons, quizzes and certificates.", btn: "Browse courses",
               cards: [["Web design", "12 lessons"], ["Data analysis", "18 lessons"], ["Marketing", "9 lessons"]],
               band: "Earn a certificate", bandBtn: "Start learning",
               cards2: [["Quiz 3", "Due Friday"], ["Progress", "64%"], ["Live class", "Saturday"]] },
    hotel:   { bg: "#0f1420", fg: "#f4efe6", ac: "#c9a45c", ac2: "#6f5a2c", on: "#0f1420", card: "#1a2132", name: "The Stay", nav: "Book",
               h: "Your room is ready when you are", p: "Check availability and pay online.", btn: "Check dates",
               cards: [["Deluxe room", "₦45,000"], ["Executive suite", "₦80,000"], ["Studio shortlet", "₦35,000"]],
               band: "Planning a longer stay?", bandBtn: "Ask for a rate",
               cards2: [["Breakfast", "Included"], ["Airport pickup", "Add-on"], ["Late checkout", "Add-on"]] },
    church:  { bg: "#fbf6ff", fg: "#2a1245", ac: "#7a3fd1", ac2: "#d7bfff", on: "#ffffff", card: "#ffffff", name: "Community", nav: "Give",
               h: "Give, gather and stay connected", p: "Giving, events and messages in one place.", btn: "Give online",
               cards: [["Sunday service", "9am"], ["Youth meeting", "Friday"], ["Outreach", "Saturday"]],
               band: "Watch the latest message", bandBtn: "Play now",
               cards2: [["Members", "Directory"], ["Announcements", "This week"], ["Giving report", "October"]] },
    custom:  { bg: "#0a0a0a", fg: "#f5f5f5", ac: "#f5f5f5", ac2: "#6b6b6b", on: "#0a0a0a", card: "#171717", name: "Your idea", nav: "Docs",
               h: "Built around the way you work", p: "Planned with you, delivered in milestones.", btn: "Start discovery",
               cards: [["Milestone 1", "Plan"], ["Milestone 2", "Build"], ["Milestone 3", "Launch"]],
               band: "APIs that connect your tools", bandBtn: "Read the docs",
               cards2: [["Tests", "Passing"], ["Uptime", "Monitored"], ["Handover", "Documented"]] }
    ,startlight: { bg: "#f4f8fc", fg: "#10304f", ac: "#1667c7", ac2: "#9cc6f2", on: "#ffffff", card: "#ffffff", name: "Startlight Inc.", nav: "Call",
               h: "Dependable Medical Transportation in Nashville", p: "Wheelchair-accessible. Always on time.", btn: "Request a Ride",
               cards: [["Dialysis", "Transport"], ["Wheelchair van", "Transport"], ["Hospital visits", "Transport"]],
               band: "Need help booking your ride?", bandBtn: "Request a ride",
               cards2: [["Pharmacy pickups", "Service"], ["Safety first", "Promise"], ["Mon to Sat", "8 AM to 7 PM"]] },
    clothify: { bg: "#070707", fg: "#f5f5f5", ac: "#f5f5f5", ac2: "#555555", on: "#070707", card: "#151515", name: "Clothify", nav: "Menu",
               h: "Unleash Your Street Style", p: "Premium, uncompromised.", btn: "Shop the Drop",
               cards: [["Men", "Collection"], ["Women", "Collection"], ["Kids", "Collection"]],
               band: "More than fashion", bandBtn: "Explore",
               cards2: [["Lookbook", "Editorial"], ["New arrivals", "Drop"], ["Lifestyle", "Stories"]] },
    uccf:    { bg: "#10172b", fg: "#ffffff", ac: "#e3b34c", ac2: "#7a5a1c", on: "#10172b", card: "#1b2440", name: "UCCF", nav: "Prayer Request",
               h: "Unimed Christian Campus Fellowship", p: "Love and unity in Christ.", btn: "Service times",
               cards: [["Sunday Service", "7:50 AM"], ["Prayer Meeting", "Tuesday 6 PM"], ["Bible Study", "Friday 6 PM"]],
               band: "UCCF@10: a decade of faith", bandBtn: "Watch sermons",
               cards2: [["Gallery", "Photos"], ["Sermons", "YouTube"], ["Contact", "WhatsApp"]] },
    masterpiece: { bg: "#0b0b0b", fg: "#f4f1ea", ac: "#f4f1ea", ac2: "#7d7a72", on: "#0b0b0b", card: "#1a1a1a", name: "MP.", nav: "Contact",
               h: "Crafting Digital Experiences", p: "Visual designer and creative director.", btn: "View Work",
               cards: [["Project One", "Brand identity"], ["Project Two", "UI/UX design"], ["Project Three", "Motion design"]],
               band: "Start a project", bandBtn: "Get in touch",
               cards2: [["Brand identity", "Service"], ["Motion design", "Service"], ["Art direction", "Service"]] },
    nexus:   { bg: "#0a0f1c", fg: "#ffffff", ac: "#38bdf8", ac2: "#6366f1", on: "#0a0f1c", card: "#131b2e", name: "NEXUS", nav: "Get Alerts",
               h: "Stop Overpaying for Tech Gear", p: "Live deal tracking across 50+ retailers.", btn: "Browse Deals",
               cards: [["Sony WH-1000XM5", "$278"], ["MacBook Air M3", "$1,049"], ["Keychron Q1 Pro", "$159"]],
               band: "Never miss a price drop", bandBtn: "Subscribe free",
               cards2: [["Sonos Era 300", "$399"], ["LG UltraGear 34", "$449"], ["AirPods Pro 2", "$199"]] }
  };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function cards(list) {
    var g = el("div", "m-cards");
    list.forEach(function (c) { var d = el("div"); d.appendChild(el("u")); d.appendChild(el("b", "", c[0])); d.appendChild(el("small", "", c[1])); g.appendChild(d); });
    return g;
  }
  function build(m) {
    var mini = el("div", "mini");
    ["bg", "fg", "ac", "ac2", "on", "card"].forEach(function (k) { mini.style.setProperty("--m-" + k, m[k]); });
    var nav = el("div", "m-nav"); nav.appendChild(el("b", "", m.name)); nav.appendChild(el("span")); nav.appendChild(el("span")); nav.appendChild(el("span")); nav.appendChild(el("em", "", m.nav));
    var hero = el("div", "m-hero"); hero.appendChild(el("h4", "", m.h)); hero.appendChild(el("p", "", m.p)); hero.appendChild(el("i", "m-btn", m.btn));
    var band = el("div", "m-band"); band.appendChild(el("h4", "", m.band)); band.appendChild(el("i", "m-btn", m.bandBtn));
    var foot = el("div", "m-foot"); foot.appendChild(el("span")); foot.appendChild(el("span")); foot.appendChild(el("span"));
    [nav, hero, cards(m.cards), band, cards(m.cards2), foot].forEach(function (n) { mini.appendChild(n); });
    mini.setAttribute("aria-hidden", "true");
    return mini;
  }
  function measure() {
    document.querySelectorAll(".shot .mini").forEach(function (mini) {
      mini.style.setProperty("--shift", Math.max(0, mini.offsetHeight - mini.parentNode.clientHeight) + "px");
    });
  }
  document.querySelectorAll(".shot[data-mock]").forEach(function (shot) {
    var m = MOCKS[shot.getAttribute("data-mock")];
    if (m) shot.insertBefore(build(m), shot.firstChild);
  });
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);

  // Project slides. Each project shows up to four images:
  //   1. your own screenshots in /images named <project>-1.png, <project>-2.png ...
  //   2. otherwise an automatic screenshot of the live page
  //   3. otherwise the built-in preview underneath
  function autoShot(url) { return "https://s.wordpress.com/mshots/v1/" + encodeURIComponent(url) + "?w=1280&h=880"; }
  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  function setupSlides(shot) {
    var id = shot.getAttribute("data-id"), max = parseInt(shot.getAttribute("data-max"), 10) || 4, pages = [];
    try { pages = JSON.parse(shot.getAttribute("data-pages") || "[]"); } catch (e) {}
    var wrap = null, dots = null, imgs = [], at = 0, timer = null, hover = false, frame = shot.parentNode;
    function show(n) {
      if (!imgs.length) return;
      at = (n + imgs.length) % imgs.length;
      imgs.forEach(function (im, i) { im.classList.toggle("on", i === at); });
      if (dots) Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle("on", i === at); });
    }
    function stop(e) { e.preventDefault(); e.stopPropagation(); }
    function controls() {
      if (max < 2 || imgs.length < 2) return;
      if (!dots) {
        dots = el("div", "s-dots"); shot.appendChild(dots);
        [["prev", -1], ["next", 1]].forEach(function (d) {
          var b = el("button", "s-nav " + d[0]); b.type = "button"; b.innerHTML = CHEV; b.setAttribute("aria-label", d[0] === "prev" ? "Previous image" : "Next image");
          if (d[0] === "prev") b.firstChild.style.transform = "rotate(180deg)";
          b.addEventListener("click", function (e) { stop(e); show(at + d[1]); });
          shot.appendChild(b);
        });
        frame.addEventListener("mouseenter", function () { hover = true; });
        frame.addEventListener("mouseleave", function () { hover = false; });
        timer = setInterval(function () { if (!hover && shot.getBoundingClientRect().top < window.innerHeight && shot.getBoundingClientRect().bottom > 0) show(at + 1); }, 4200);
      }
      dots.textContent = "";
      imgs.forEach(function (im, i) {
        var d = el("button"); d.type = "button"; d.setAttribute("aria-label", "Image " + (i + 1));
        d.addEventListener("click", function (e) { stop(e); show(i); });
        dots.appendChild(d);
      });
      show(at);
    }
    function add(im, order) {
      if (!wrap) { wrap = el("div", "slides"); shot.appendChild(wrap); }
      im.setAttribute("data-order", order);
      imgs.push(im); imgs.sort(function (a, b) { return a.getAttribute("data-order") - b.getAttribute("data-order"); });
      imgs.forEach(function (x) { wrap.appendChild(x); });
      show(at); controls();
    }
    function load(n) {
      var im = new Image(), remote = pages[n - 1] ? autoShot(pages[n - 1]) : null, triedRemote = false;
      im.alt = (frame.querySelector(".bar span") || {}).textContent + " screenshot " + n;
      im.onload = function () { if (im.naturalWidth > 1) add(im, n); };
      im.onerror = function () { if (remote && !triedRemote) { triedRemote = true; im.src = remote; } };
      im.src = "images/" + id + "-" + n + ".png";
    }
    for (var n = 1; n <= max; n++) load(n);
  }
  var shots = document.querySelectorAll(".shot[data-id]");
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { so.unobserve(en.target); setupSlides(en.target); } });
    }, { rootMargin: "400px" });
    shots.forEach(function (s) { so.observe(s); });
  } else { shots.forEach(setupSlides); }

  // Mobile menu
  var burger = document.querySelector(".burger"), nav = document.querySelector(".nav");
  if (burger) burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Tech strip loop
  var track = document.getElementById("track");
  if (track) track.innerHTML += track.innerHTML;

  // Pricing tabs
  var tabs = document.querySelectorAll(".tabs button");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (o) { o.classList.toggle("on", o === t); o.setAttribute("aria-selected", o === t ? "true" : "false"); });
      document.querySelectorAll(".panel").forEach(function (p) { p.hidden = p.id !== t.getAttribute("data-panel"); });
    });
  });
  if (tabs.length) {
    var want = (location.hash || "").replace("#", ""), hit = null;
    tabs.forEach(function (t) { if (t.getAttribute("data-panel") === "p-" + want) hit = t; });
    (hit || tabs[0]).click();
  }

  // Portfolio filter
  var chips = document.querySelectorAll(".chips button");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      chips.forEach(function (o) { o.classList.toggle("on", o === c); });
      var f = c.getAttribute("data-f");
      document.querySelectorAll(".proj").forEach(function (p) { p.hidden = !(f === "all" || p.getAttribute("data-cat") === f); });
      measure();
    });
  });

  // Currency: naira by default, dollars for visitors outside Nigeria or when chosen
  var USD = {50000:300,60000:300,80000:400,100000:600,120000:600,150000:750,200000:1200,250000:1500,400000:2500,450000:2500,550000:3000,600000:3500,700000:4000,750000:4000,900000:5000,1100000:6000,1300000:7500,1500000:8500};
  var currency = "NGN", onCurrency = [];
  try {
    var savedCur = localStorage.getItem("nexlab-currency");
    if (savedCur === "USD" || savedCur === "NGN") currency = savedCur;
    else { var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; if (tz && tz !== "Africa/Lagos") currency = "USD"; }
  } catch (e) {}
  function setCurrency(c, save) {
    currency = c;
    document.querySelectorAll(".px").forEach(function (p) { p.textContent = p.getAttribute(c === "USD" ? "data-usd" : "data-ngn"); });
    document.querySelectorAll(".cur button").forEach(function (b) { var on = b.getAttribute("data-cur") === c; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    document.querySelectorAll("option[data-usd]").forEach(function (o) { if (!o.getAttribute("data-ngn")) o.setAttribute("data-ngn", o.textContent); o.textContent = o.getAttribute(c === "USD" ? "data-usd" : "data-ngn"); });
    onCurrency.forEach(function (fn) { fn(); });
    if (save) { try { localStorage.setItem("nexlab-currency", c); } catch (e) {} }
  }
  document.querySelectorAll(".cur button").forEach(function (b) { b.addEventListener("click", function () { setCurrency(b.getAttribute("data-cur"), true); }); });

  // Cost estimator
  var est = document.getElementById("est");
  if (est) {
    var type = est.querySelector("select"), boxes = est.querySelectorAll("input[type=checkbox]"),
        total = est.querySelector(".total"), send = est.querySelector("a.btn");
    var money = function (n) { return (currency === "USD" ? "$" : "₦") + n.toLocaleString("en-US"); };
    var amount = function (v) { v = parseInt(v, 10); return currency === "USD" ? (USD[v] || 0) : v; };
    var calc = function () {
      var sum = amount(type.value), picked = [];
      boxes.forEach(function (b) { if (b.checked) { sum += amount(b.value); picked.push(b.getAttribute("data-name")); } });
      total.textContent = money(sum);
      var name = type.options[type.selectedIndex].text;
      var msg = "Hello Nexlab, I used your estimator.\nProject: " + name + (picked.length ? "\nExtras: " + picked.join(", ") : "") + "\nEstimate: from " + money(sum) + "\nCan we talk?";
      send.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
    };
    type.addEventListener("change", calc);
    boxes.forEach(function (b) { b.addEventListener("change", calc); });
    onCurrency.push(calc);
    calc();
  }
  setCurrency(currency, false);

  // Contact form opens WhatsApp with the details filled in
  var form = document.getElementById("brief");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (n) { return (form.elements[n].value || "").trim(); };
    var msg = "Hello Nexlab, my name is " + v("name") + ".\nProject: " + v("type") + "\nBudget: " + v("budget") + "\n\n" + v("message");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  // Cards light up under the cursor
  document.querySelectorAll(".cardx, .plan").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // Reveal on scroll
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !still) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.1 });
    items.forEach(function (r) { io.observe(r); });
  } else {
    items.forEach(function (r) { r.classList.add("in"); });
  }
})();
