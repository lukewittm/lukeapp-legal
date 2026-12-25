(function () {
  "use strict";

  var CODE = "0708";
  var WEDDING = new Date("2027-08-07T00:00:00+02:00");
  var VIDEO_ID = "Sw1Jog7TY4o";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ---------------------------------------------------------- Texte */
  var T = {
    de: {
      "gate.label": "Bitte gebt euren Code ein", "gate.err": "Dieser Code passt leider nicht.",
      "nav.film": "Save the Date", "nav.place": "Ort", "nav.stay": "Hotel", "nav.day": "Der Tag", "nav.reply": "Rückmelden", "map.castle": "Schloss", "map.park": "Schlosspark",
      "day.h": "Der Tag", "day.0": "Ankommen", "day.0p": "Wir treffen uns am Schloss.", "day.1": "Trauung im Schlossgarten", "day.1p": "Wir sagen JA.",
      "day.2": "Sektempfang", "day.2p": "Anstoßen und Zeit füreinander.",
      "day.3": "Hochzeitstorte und Kaffee", "day.3p": "Mit Kuchenbuffet.",
      "day.4": "Fotos und Spiele", "day.4p": "Gruppenfotos und gemeinsame Zeit im Garten.",
      "day.5": "Abendessen", "day.5p": "Lasst euch verzaubern.",
      "cal.add": "Apple Kalender", "cal.add2": "Apple Kalender", "cal.google": "Google Kalender",
      "bus.h": "Ohne Auto", "bus.intro": "Uns ist es sogar lieber, wenn das Auto daheim bleibt. Dann könnt ihr ganz entspannt mitfeiern und anstoßen.", "bus.1h": "Bus", "bus.1": "Mit der U2 bis Röthenbach, dann mit Bus 63 oder 64 bis zur Haltestelle Stein Schloss, direkt am Schloss.", "bus.2h": "Nachts", "bus.2": "Der Nachtbus N7 fährt in der Nacht von Samstag auf Sonntag ab Stein Schloss über Röthenbach zum Nürnberger Hauptbahnhof.", "bus.3h": "Taxi", "bus.3": "Taxi-Zentrale Nürnberg:", "bus.note": "Fahrpläne findet ihr bei der",
      "day.6t": "danach", "day.6": "Party", "day.6p": "Das Tanzbein schwingen, Open End.",
      "hero.sub": "7. August 2027, Schloss Faber-Castell", "hint": "Weiter",
      "story.p1": "Wir heiraten. Am 7. August 2027 sagen wir im Schloss Faber-Castell in Stein Ja zueinander, und wir wünschen uns nichts mehr, als diesen Tag mit euch zu teilen.",
      
            "film.h": "Unser Save the Date", "film.aria": "Unseren Save-the-Date-Film abspielen",
      "ring": "Save the Date \u2726 Film ansehen \u2726 Save the Date \u2726 Film ansehen \u2726",
      "place.h": "Der Ort", "place.p": "Das Neue Schloss wurde Anfang des 20. Jahrhunderts als Zuhause für ein frisch verheiratetes Paar gebaut. Für uns gibt es keinen schöneren Ort, um diese Geschichte fortzusetzen.",
      "map.open": "Parkplätze auf der Karte", "map.close": "Schließen", "map.hint": "Vereinfachte Skizze. Die gestrichelten Linien zeigen grob den Weg zu Fuß.",
      "place.map": "Route planen", "park.h": "Parken",
      "park.p1": "Kleiner Parkplatz an der Nürnberger Straße, direkt am Schloss.", "park.p2": "Großer Parkplatz beim Museum Alte Mine, ebenfalls direkt am Schloss.",
      "stay.h": "Übernachten", "stay.p": "Etwa 1,3 Kilometer vom Schloss, zu Fuß oder mit dem Taxi. Wir stimmen gerade die Zimmer mit dem Hotel ab und brauchen dafür eure Informationen.",
      "stay.price": "Einzelzimmer ca. 75 €\nDoppelzimmer ca. 85 €\nFamilienzimmer ca. 100 €", "stay.note": "Pro Zimmer und Nacht. Die genauen Preise verhandeln wir noch und ergänzen sie hier.", "stay.addr": "Adresse", "stay.tel": "Telefon", "stay.rooms": "Zimmer melden", "stay.site": "Zur Hotelseite",
      "stay.ask": "Bitte sagt uns, ob und für welche Nächte ihr ein Zimmer braucht.",
      "food.h": "Essen und Wünsche", "food.sub": "Damit alle genießen können", "food.p": "Esst ihr vegetarisch oder vegan, vertragt ihr etwas nicht oder habt ihr eine andere Anmerkung? Dann schreibt es uns, auch wenn ihr kein Zimmer braucht.", "food.ask": "Bitte gebt uns Bescheid, damit wir richtig planen können.", "food.btn": "Essen und Wünsche melden",
      "know.h": "Gut zu wissen", "kl.dress": "Dresscode", "kl.rain": "Bei Regen", "kl.kids": "Kinder", "kl.gift": "Geschenke", "kl.rooms": "Wo wir feiern", "kl.park": "Parken", "kl.house": "Im Schloss", "kl.rest": "Ausschlafen", "know.rest": "Ruht euch vorher gut aus, ein Mittagsschlaf am Vortag ist ausdrücklich erlaubt. Wir wollen mit euch die Nacht durchfeiern, und müde gilt nicht.",
      "know.dress": "Einen Dresscode gibt es nicht. Kommt so, wie ihr euch wohlfühlt, gerne sommerlich.",
      "know.rain": "Weichen wir in weitere Räume im Schloss aus. Für alles ist gesorgt.",
      "know.kids": "Braucht ihr etwas für eure Kinder, sagt uns einfach Bescheid.",
      "know.gift": "Das schönste Geschenk ist, dass ihr diesen Tag mit uns verbringt. Wer uns trotzdem etwas schenken möchte: Über einen kleinen Zuschuss für unsere gemeinsame Zukunft freuen wir uns sehr.",
      "civil.h": "Am Rande",
      "civil.p": "Standesamtlich heiraten wir schon am 17. Juli 2027 um 13:30 Uhr im Welserschloss Neunhof. Wer mag, kann danach bei Familie Wittmann im Garten mit uns anstoßen. Das ist ganz ohne Verpflichtung, wir freuen uns einfach über jeden, der vorbeischaut.",
      "ppl.h": "Eure Ansprechpartner", "ppl.p": "Ob Fragen, Spiele, Reden oder Überraschungen: Meldet euch gern bei unseren Trauzeugen.",
      "ppl.wa": "Nachricht schreiben", 
      "ppl.c.role": "Trauzeugin von Celine", "ppl.l.role": "Trauzeugen von Lukas",
      "know.1": "Im Wintergarten und im Speisezimmer des Neuen Schlosses, mit Terrasse und Schlosspark.",
      "know.2": "Bitte nur auf den gekennzeichneten Parkplätzen, nicht im Innenhof und nicht auf den Wiesen.",
      "know.3": "Kein Konfetti, kein Reis, keine Wunderkerzen und keine echten Kerzen. Geraucht wird draußen.",
      "end.big": "Wir freuen uns\nauf euch"
    },
    en: {
      "gate.label": "Please enter your code", "gate.err": "That code does not match.",
      "nav.film": "Save the Date", "nav.place": "Venue", "nav.stay": "Hotel", "nav.day": "The day", "nav.reply": "RSVP", "map.castle": "Castle", "map.park": "Castle park",
      "day.h": "The day", "day.0": "Arrival", "day.0p": "We meet at the castle.", "day.1": "Ceremony in the castle garden", "day.1p": "We say YES.",
      "day.2": "Champagne reception", "day.2p": "Toasts and time together.",
      "day.3": "Wedding cake and coffee", "day.3p": "With a cake buffet.",
      "day.4": "Photos and games", "day.4p": "Group photos and time together in the garden.",
      "day.5": "Dinner", "day.5p": "Let yourselves be enchanted.",
      "cal.add": "Apple Calendar", "cal.add2": "Apple Calendar", "cal.google": "Google Calendar",
      "bus.h": "Without a car", "bus.intro": "We would actually prefer it if you leave the car at home. That way you can relax, celebrate and raise a glass with us.", "bus.1h": "Bus", "bus.1": "Take the U2 to Röthenbach, then bus 63 or 64 to the stop Stein Schloss, right at the castle.", "bus.2h": "At night", "bus.2": "On Saturday night the N7 night bus runs from Stein Schloss via Röthenbach to Nuremberg main station.", "bus.3h": "Taxi", "bus.3": "Taxi-Zentrale Nürnberg:", "bus.note": "Timetables are available from",
      "day.6t": "after", "day.6": "Party", "day.6p": "Dancing until late.",
      "hero.sub": "7 August 2027, Schloss Faber-Castell", "hint": "Scroll",
      "story.p1": "We are getting married. On 7 August 2027 we will say yes to each other at Schloss Faber-Castell in Stein, and nothing would make us happier than sharing this day with you.",
      
            "film.h": "Our save the date", "film.aria": "Play our save the date film",
      "ring": "Save the Date \u2726 Watch the film \u2726 Save the Date \u2726 Watch the film \u2726",
      "place.h": "The venue", "place.p": "The New Castle was built in the early 20th century as a home for a newly married couple. We cannot think of a better place to carry on that story.",
      "map.open": "Show parking map", "map.close": "Close", "map.hint": "Simplified sketch. The dotted lines show roughly the way on foot.",
      "place.map": "Get directions", "park.h": "Parking",
      "park.p1": "Small car park on Nürnberger Straße, right by the castle.", "park.p2": "Large car park by the Alte Mine museum, also right by the castle.",
      "stay.h": "Where to stay", "stay.p": "About 1.3 kilometres from the castle, on foot or by taxi. We are arranging rooms with the hotel and need your details.",
      "stay.price": "Single room about €75\nDouble room about €85\nFamily room about €100", "stay.note": "Per room and night. We are still negotiating the exact prices and will add them here.", "stay.addr": "Address", "stay.tel": "Phone", "stay.rooms": "Request a room", "stay.site": "Hotel website",
      "stay.ask": "Please tell us whether you need a room, and for which nights.",
      "food.h": "Food and wishes", "food.sub": "So everyone can enjoy", "food.p": "Are you vegetarian or vegan, is there something you cannot eat, or is there anything else we should know? Tell us, even if you do not need a room.", "food.ask": "Please let us know so we can plan properly.", "food.btn": "Tell us your wishes",
      "know.h": "Good to know", "kl.dress": "Dress code", "kl.rain": "If it rains", "kl.kids": "Children", "kl.gift": "Gifts", "kl.rooms": "Where we celebrate", "kl.park": "Parking", "kl.house": "At the castle", "kl.rest": "Rest up", "know.rest": "Get plenty of sleep beforehand, a nap the day before is expressly allowed. We plan to party through the night with you, and being tired doesn't count.",
      "know.dress": "There is no dress code. Wear whatever you feel good in, summery is welcome.",
      "know.rain": "We move into other rooms of the castle. Everything is taken care of.",
      "know.kids": "If you need anything for your children, just let us know.",
      "know.gift": "The best gift is spending this day with us. If you would still like to give us something, a small contribution towards our future together would make us very happy.",
      "civil.h": "A little note",
      "civil.p": "We will already have our civil wedding on 17 July 2027 at 1:30 pm at Welserschloss Neunhof. Anyone who likes can join us afterwards for a toast in the Wittmann family garden. There is no obligation at all, we are simply happy about everyone who drops by.",
      "ppl.h": "Your contacts", "ppl.p": "Questions, games, speeches or surprises: please get in touch with our maid of honour and best men.",
      "ppl.wa": "Send a message", 
      "ppl.c.role": "Celine's maid of honour", "ppl.l.role": "Lukas's best men",
      "know.1": "In the conservatory and dining room of the New Castle, with the terrace and castle park.",
      "know.2": "Only in the marked spaces, please, not in the courtyard and not on the lawns.",
      "know.3": "No confetti, rice, sparklers or real candles. Smoking is outdoors only.",
      "end.big": "We can't wait\nto see you"
    }
  };
  var lang = "de";
  try { if (localStorage.getItem("lc-lang") === "en") lang = "en"; } catch (e) {}
  function applyLang() {
    var d = T[lang];
    document.documentElement.lang = lang;
    all("[data-i18n]").forEach(function (el) { var v = d[el.getAttribute("data-i18n")]; if (v != null) el.textContent = v; });
    all("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", d[el.getAttribute("data-i18n-aria")]); });
    all("[data-lang-toggle]").forEach(function (b) { b.textContent = lang === "de" ? "EN" : "DE"; });
    $("ringText").textContent = d.ring;
    if ($("gateMsg") && $("gateMsg").textContent) $("gateMsg").textContent = d["gate.err"];
  }
  all("[data-lang-toggle]").forEach(function (b) { b.addEventListener("click", function () { lang = lang === "de" ? "en" : "de"; try { localStorage.setItem("lc-lang", lang); } catch (e) {} applyLang(); lastKey = ""; tick(); }); });

  /* ---------------------------------------------------------- Video */
  var video = $("heroVideo");
  (function pickSource() {
    var mobile = window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
    video.innerHTML = "";
    video.src = mobile ? "media/hero-mobil.mp4" : "media/hero.mp4";
    video.poster = mobile ? "media/hero-mobil-poster.jpg" : "media/hero-poster.jpg";
  })();
  function playVideo() { if (reduce) return; var p = video.play(); if (p && p.catch) p.catch(function () {}); }

  /* ---------------------------------------------------------- Einstieg */
  var gate = $("gate"), input = $("code"), cells = all("#cells span"), form = $("gateForm"), site = $("site");
  function paint() {
    var v = input.value;
    cells.forEach(function (c, i) {
      c.className = (i < v.length ? "full" : "") + (i === v.length && document.activeElement === input ? " cur" : "");
      if (i < v.length) { if (!c.firstChild) c.innerHTML = "<i>" + v[i] + "</i>"; } else c.innerHTML = "";
    });
  }
  input.addEventListener("input", function () {
    input.value = input.value.replace(/\D/g, "").slice(0, 4);
    $("gateMsg").textContent = ""; paint();
    if (input.value.length === 4) setTimeout(check, 250);
  });
  input.addEventListener("focus", paint); input.addEventListener("blur", paint);
  gate.addEventListener("click", function (e) { if (!e.target.closest(".lang")) input.focus(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); check(); });
  function check() {
    if (input.value === CODE) return open();
    $("gateMsg").textContent = T[lang]["gate.err"];
    form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake");
    setTimeout(function () { input.value = ""; paint(); }, 500);
  }
  function enter() {
    document.body.classList.remove("locked");
    site.classList.add("visible");
    playVideo();
    showNumbers();
    requestAnimationFrame(function () { requestAnimationFrame(function () { site.classList.add("go"); }); });
  }
  /* Nummern erst nach dem Code zeigen, als WhatsApp-Link */
  function showNumbers() {
    all("a.wa[data-n]").forEach(function (a) {
      var h = a.getAttribute("data-n"), n = "";
      for (var i = 0; i < h.length; i += 2) n += String.fromCharCode(parseInt(h.substr(i, 2), 16) ^ CODE.charCodeAt((i / 2) % 4) ^ (37 + i / 2));
      var name = a.parentNode.querySelector("b").textContent;
      var msg = lang === "en" ? "Hi " + name + ", I have a question about Lukas & Celine's wedding: " : "Hi " + name + ", ich hab eine Frage zur Hochzeit von Lukas & Celine: ";
      a.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(msg);
      a.removeAttribute("data-n");
      a.firstChild.textContent = "0" + n.slice(2, 5) + " " + n.slice(5);
      a.firstChild.removeAttribute("data-i18n");
    });
  }
  function open() {
    try { sessionStorage.setItem("lc-open", "1"); } catch (e) {}
    input.blur(); gate.classList.add("done");
    playVideo();
    setTimeout(function () { enter(); gate.classList.add("leaving"); }, 500);
    setTimeout(function () { gate.remove(); }, 2300);
  }
  var wasOpen = false;
  try { wasOpen = sessionStorage.getItem("lc-open") === "1"; } catch (e) {}
  if (wasOpen) { gate.remove(); enter(); } else { input.focus({ preventScroll: true }); paint(); }

  /* ---------------------------------------------------------- Countdown als Satz */
  var line = $("countLine"), prevNums = {};
  function num(key, n) {
    var str = String(n), old = prevNums[key]; prevNums[key] = str;
    return "<b>" + str.split("").map(function (c, i) { return '<span class="dg' + (old && old[i] !== c && !reduce ? " tick" : "") + '">' + c + "</span>"; }).join("") + "</b>";
  }
  var lastKey = "";
  function tick() {
    var s = Math.floor(Math.max(0, WEDDING - new Date()) / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    var key = lang + d + "-" + h + "-" + m;
    if (key === lastKey) return; lastKey = key;
    if (lang === "de") line.innerHTML = "Noch " + num("d", d) + (d === 1 ? " Tag, " : " Tage, ") + num("h", h) + (h === 1 ? " Stunde" : " Stunden") + " und " + num("m", m) + (m === 1 ? " Minute" : " Minuten") + ".";
    else line.innerHTML = num("d", d) + (d === 1 ? " day, " : " days, ") + num("h", h) + (h === 1 ? " hour" : " hours") + " and " + num("m", m) + (m === 1 ? " minute" : " minutes") + " to go.";
  }
  tick(); setInterval(tick, 1000);

  /* ---------------------------------------------------------- Scrollen */
  var nav = $("nav"), hero = $("top"), heroMedia = $("heroMedia"), heroCopy = document.querySelector(".hero-copy");
  var reveals = all(".fade, .ph, .sprig, .bloom");
  var floats = all("[data-float]").map(function (el) { return { el: el, k: parseFloat(el.getAttribute("data-float")), base: getComputedStyle(el).transform, y: 0 }; });
  var pars = all("[data-par]").map(function (el) { return { el: el, img: el.querySelector("img"), k: parseFloat(el.getAttribute("data-par")), y: 0 }; });

  function frame(now) {
    requestAnimationFrame(frame);
    if (!site.classList.contains("visible")) return;
    var y = scrollY, vh = innerHeight, t = now / 1000;
    nav.classList.toggle("solid", y > vh * 0.82);

    if (reveals.length) {
      reveals = reveals.filter(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) { el.classList.add("in"); return false; }
        return true;
      });
    }
    if (reduce) return;

    // Hero: Video bleibt leicht zurück, Schrift löst sich nach oben auf
    if (y < vh * 1.2) {
      var p = clamp(y / vh, 0, 1);
      heroMedia.style.transform = "translate3d(0," + (y * 0.35).toFixed(1) + "px,0)";
      heroCopy.style.transform = "translate3d(0," + (-y * 0.18).toFixed(1) + "px,0)";
      heroCopy.style.opacity = (1 - p * 1.3).toFixed(3);
      heroCopy.style.filter = p > .02 ? "blur(" + (p * 6).toFixed(1) + "px)" : "none";
    }

    // Zweige schweben und wiegen sich
    floats.forEach(function (f, i) {
      var r = f.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var c = (r.top + r.height / 2 - vh / 2);
      f.y = lerp(f.y, -c * f.k, 0.08);
      var sway = Math.sin(t * 0.6 + i * 1.7) * 3;
      f.el.style.transform = (f.base !== "none" ? f.base + " " : "") + "translate3d(0," + f.y.toFixed(1) + "px,0) rotate(" + sway.toFixed(2) + "deg)";
    });

    // Bilder gleiten langsamer als die Seite
    pars.forEach(function (p) {
      if (!p.el.classList.contains("in")) return;
      var r = p.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var c = (r.top + r.height / 2 - vh / 2) / vh;
      p.y = lerp(p.y, -c * p.k * 100, 0.1);
      p.img.style.transform = "translate3d(0," + p.y.toFixed(2) + "%,0)";
    });
  }
  requestAnimationFrame(frame);

  // Bild-Übergang nur beim ersten Einblenden, danach übernimmt die Parallaxe
  pars.forEach(function (p) {
    p.img.addEventListener("transitionend", function (e) { if (e.propertyName === "transform") p.img.style.transition = "opacity 2.4s cubic-bezier(.22,.61,.2,1)"; });
  });

  /* ---------------------------------------------------------- Parkkarte */
  var mapDlg = $("mapDlg");
  $("mapBtn").addEventListener("click", function () { mapDlg.showModal(); mapDlg.focus(); });
  $("mapClose").addEventListener("click", function () { mapDlg.close(); });
  mapDlg.addEventListener("click", function (e) { if (e.target === mapDlg) mapDlg.close(); });

  /* ---------------------------------------------------------- Film */
  $("filmBtn").addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + VIDEO_ID + "?autoplay=1&rel=0";
    f.title = "Save the Date"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
    $("filmSlot").appendChild(f); $("filmFrame").classList.add("open");
  });

  applyLang();

  /* ---------------------------------------------------------- Feiner Funkenstaub am Mauszeiger (nur mit Maus) */
  (function () {
    if (reduce || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var cv = document.createElement("canvas"); cv.className = "dust"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var cx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2), W = 0, H = 0;
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    function sprite(r, g, b) {
      var c = document.createElement("canvas"); c.width = c.height = 32; var x = c.getContext("2d");
      var gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.18, "rgba(" + r + "," + g + "," + b + ",.95)");
      gr.addColorStop(.5, "rgba(" + r + "," + g + "," + b + ",.32)"); gr.addColorStop(1, "rgba(" + r + "," + g + "," + b + ",0)");
      x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return c;
    }
    var SPR = [sprite(201, 169, 110), sprite(201, 169, 110), sprite(214, 186, 140), sprite(176, 137, 138)];
    var parts = [], px = -1, py = -1, running = false;
    addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var x = e.clientX, y = e.clientY;
      if (px >= 0) {
        var d = Math.hypot(x - px, y - py), n = Math.min(2, Math.floor(d / 14));
        for (var k = 0; k < n && parts.length < 70; k++) {
          var f = Math.random();
          parts.push({ x: px + (x - px) * f + (Math.random() - .5) * 8, y: py + (y - py) * f + (Math.random() - .5) * 8,
            vx: (Math.random() - .5) * .35, vy: .15 + Math.random() * .45, l: 1, d: .008 + Math.random() * .012,
            s: 6 + Math.random() * 11, spr: SPR[(Math.random() * SPR.length) | 0], tw: Math.random() < .16, ph: Math.random() * 6.3 });
        }
      }
      px = x; py = y;
      if (!running && parts.length) { running = true; requestAnimationFrame(draw); }
    }, { passive: true });
    function draw(now) {
      cx.clearRect(0, 0, W, H);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.x += p.vx + Math.sin(now / 600 + p.ph) * .12; p.y += p.vy; p.vx *= .99; p.l -= p.d;
        if (p.l <= 0) { parts.splice(i, 1); continue; }
        var a = Math.sin(p.l * Math.PI) * (.6 + .4 * Math.sin(now / 180 + p.ph)), s = p.s * (.55 + .45 * p.l);
        cx.globalAlpha = Math.max(0, a);
        cx.drawImage(p.spr, p.x - s / 2, p.y - s / 2, s, s);
        if (p.tw) { cx.globalAlpha = a * .5; cx.fillStyle = "#c9a96e"; cx.fillRect(p.x - s * .7, p.y - .25, s * 1.4, .5); cx.fillRect(p.x - .25, p.y - s * .7, .5, s * 1.4); }
      }
      cx.globalAlpha = 1;
      if (parts.length) requestAnimationFrame(draw); else { running = false; cx.clearRect(0, 0, W, H); }
    }
  })();
})();
