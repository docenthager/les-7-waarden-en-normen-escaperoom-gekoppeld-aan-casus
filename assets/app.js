/* Escaperoom "Het verdwenen levensboek" – DC Terra, Omgangskunde periode 2 */
(function () {
  "use strict";
  var TOTAL = 45 * 60;          // speeltijd in seconden
  var PENALTY = 60;             // strafttijd per hint in seconden
  var LS = window.localStorage;

  function h(str) {
    var h1 = 0xdeadbeef ^ 26, h2 = 0x41c6ce57 ^ 26;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ("00000000" + (h2 >>> 0).toString(16)).slice(-8) + ("00000000" + (h1 >>> 0).toString(16)).slice(-8);
  }
  function norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
  function get(k, d) { try { var v = LS.getItem("pt26_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { LS.setItem("pt26_" + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function ensureStart() { if (!get("start")) set("start", Date.now()); }
  function remaining() {
    var start = get("start"); if (!start) return TOTAL;
    return TOTAL - Math.floor((Date.now() - start) / 1000) - get("pen", 0) * PENALTY;
  }
  function fmt(s) { var neg = s < 0; s = Math.abs(s); var m = Math.floor(s / 60), x = s % 60; return (neg ? "-" : "") + (m < 10 ? "0" : "") + m + ":" + (x < 10 ? "0" : "") + x; }
  function found() { return get("found", {}); }

  function header() {
    var n = Object.keys(found()).length;
    return '<header class="bar"><span class="logo">📖 LEVENSBOEK</span><span id="timer" class="timer">45:00</span><span class="prog">🔓 ' + n + '/8</span></header>';
  }
  function tick() {
    var el = document.getElementById("timer"); if (!el) return;
    if (get("end")) { el.textContent = "✔ HERSTELD"; el.classList.remove("low"); return; }
    var r = remaining();
    el.textContent = r > 0 ? fmt(r) : "TIJD OP";
    el.classList.toggle("low", r <= 300);
    var ov = document.getElementById("timeup");
    if (r <= 0 && ov && !get("timeupSeen")) { ov.classList.add("show"); }
  }
  function timeupOverlay() {
    return '<div id="timeup" class="overlay"><div class="box"><h2>⏰ TIJD OP</h2><p>Het levensboek is nog niet compleet. Meld je bij de docent.</p><button class="btn" onclick="document.getElementById(\'timeup\').classList.remove(\'show\');localStorage.setItem(\'pt26_timeupSeen\',\'true\')">Toch verder spelen</button></div></div>';
  }
  function startClock() { tick(); window.__t = setInterval(tick, 1000); }

  /* ---------- STATION ---------- */
  function renderStation(nr) {
    ensureStart();
    var st = window.STATIONS[nr], D = window.ERDATA.s[nr];
    var app = document.getElementById("app");
    var html = header() + '<main class="wrap"><div class="tag">HOOFDSTUK ' + nr + '</div><h1>' + st.icon + " " + esc(st.title) + '</h1><p class="story">' + st.story + "</p>";
    html += '<form id="f" autocomplete="off">';
    var idx = 0;
    st.blocks.forEach(function (b) {
      if (b.type === "html") { html += '<div class="blk">' + b.html + "</div>"; return; }
      var id = "q" + idx;
      if (b.type === "text") {
        html += '<label class="q" for="' + id + '">' + esc(b.label) + '</label><input class="inp" id="' + id + '" type="text" autocapitalize="off">';
      } else if (b.type === "mc") {
        html += '<fieldset class="q"><legend>' + esc(b.label) + "</legend>";
        b.options.forEach(function (o, j) { html += '<label class="opt"><input type="radio" name="' + id + '" value="' + j + '"> ' + esc(o) + "</label>"; });
        html += "</fieldset>";
      } else if (b.type === "select") {
        html += '<label class="q" for="' + id + '">' + esc(b.label) + '</label><select class="inp" id="' + id + '"><option value="">— kies —</option>';
        b.options.forEach(function (o, j) { html += '<option value="' + j + '">' + esc(o) + "</option>"; });
        html += "</select>";
      } else if (b.type === "check") {
        html += '<label class="opt chk"><input type="checkbox" id="' + id + '"> ' + esc(b.label) + "</label>";
      }
      idx++;
    });
    html += '<div id="msg" class="msg"></div><button class="btn big" type="submit">🔑 Controleer</button></form>';
    html += '<div class="hints"><h3>💡 Hints <small>(elke hint kost 1 minuut)</small></h3><div id="hintlist"></div><button id="hintbtn" class="btn ghost" type="button">Hint vragen</button></div>';
    html += '<div id="done" class="done"></div>';
    html += '<nav class="foot"><a href="kluis.html">🔒 Naar het slot</a></nav></main>' + timeupOverlay();
    app.innerHTML = html;

    var n = idx;
    function values() {
      var vals = [];
      for (var i = 0; i < n; i++) {
        var blk = null, c = -1;
        for (var k = 0; k < st.blocks.length; k++) { if (st.blocks[k].type !== "html") { c++; if (c === i) { blk = st.blocks[k]; break; } } }
        if (blk.type === "text") vals.push(norm(document.getElementById("q" + i).value));
        else if (blk.type === "select") vals.push(document.getElementById("q" + i).value);
        else if (blk.type === "check") vals.push(document.getElementById("q" + i).checked ? "1" : "0");
        else { var r = document.querySelector('input[name="q' + i + '"]:checked'); vals.push(r ? r.value : ""); }
      }
      return vals;
    }

    // hints
    var used = get("hints_" + nr, 0);
    function drawHints() {
      var l = ""; for (var i = 0; i < used; i++) l += '<p class="hint">💡 ' + esc(st.hints[i]) + "</p>";
      document.getElementById("hintlist").innerHTML = l;
      var b = document.getElementById("hintbtn");
      if (used >= st.hints.length) { b.disabled = true; b.textContent = "Geen hints meer"; }
      else b.textContent = "Hint " + (used + 1) + " vragen (−1 minuut)";
    }
    document.getElementById("hintbtn").onclick = function () {
      if (used >= st.hints.length) return;
      if (!window.confirm("Een hint kost 1 minuut van jullie tijd. Zeker weten?")) return;
      used++; set("hints_" + nr, used); set("pen", get("pen", 0) + 1); drawHints(); tick();
    };
    drawHints();

    function showDone(letter) {
      document.getElementById("f").classList.add("solved");
      document.getElementById("done").innerHTML =
        '<div class="ok"><h2>✅ HOOFDSTUK HERSTELD</h2><p class="uitleg"><b>Wat leer je hiervan?</b><br>' + esc(st.uitleg) +
        '</p><p>Jullie code-letter:</p><div class="letter">' + letter + '</div><p class="small">Onthoud deze letter goed. Verzamel alle 8 letters en open samen het slot van het levensboek.</p><a class="btn" href="kluis.html">🔒 Naar het slot</a></div>';
      document.getElementById("done").scrollIntoView({ behavior: "smooth" });
    }
    var f = found(); if (f[nr]) showDone(f[nr]);

    document.getElementById("f").onsubmit = function (e) {
      e.preventDefault();
      var vals = values(), good = 0, empty = 0;
      vals.forEach(function (v, i) { if (v === "") empty++; if (h("pt26|" + nr + "|" + i + "|" + v) === D.i[i]) good++; });
      var msg = document.getElementById("msg");
      if (empty > 0) {
        msg.className = "msg warn"; msg.textContent = "Vul eerst alle vragen in."; return;
      }
      if (good === n) {
        var key = h("pt26|" + nr + "|" + vals.join(","));
        var letter = String.fromCharCode(D.e ^ parseInt(key.slice(0, 2), 16));
        var fo = found(); fo[nr] = letter; set("found", fo);
        msg.className = "msg"; msg.textContent = "";
        showDone(letter);
        var p = document.querySelector(".prog"); if (p) p.textContent = "🔓 " + Object.keys(fo).length + "/8";
      } else {
        msg.className = "msg err"; msg.innerHTML = "⛔ DEZE BLADZIJDE BLIJFT LEEG<br><small>" + good + " van de " + n + " onderdelen zijn goed. Probeer opnieuw.</small>";
        document.getElementById("app").classList.remove("shake"); void document.getElementById("app").offsetWidth; document.getElementById("app").classList.add("shake");
      }
    };
    startClock();
  }

  /* ---------- KLUIS ---------- */
  function renderKluis() {
    ensureStart();
    var app = document.getElementById("app");
    var fo = found(), letters = Object.keys(fo).map(function (k) { return fo[k]; }).sort();
    var hints = ["Het is de waarde die in station 7 botste met weldoen.", "Het woord betekent: zelf over je leven kunnen beslissen. Het begint met een A."];
    var html = header() + '<main class="wrap"><div class="tag">EINDSLOT</div><h1>🔒 Het slot van het levensboek</h1><p class="story">Het levensboek van meneer Pieters zit op slot. Het slot opent met één woord van 8 letters: het woord dat samenvat wat meneer Pieters het allerbelangrijkst vindt. Combineer de letters die jullie bij de hoofdstukken hebben verdiend.</p>';
    html += '<div class="blk"><p><b>Letters op dit toestel gevonden (' + letters.length + '/8):</b></p><div class="tiles">' + (letters.length ? letters.map(function (l) { return "<span>" + l + "</span>"; }).join("") : "<em>nog geen</em>") + '</div><p class="small">Hebben groepsgenoten letters op hun eigen telefoon? Die tellen ook mee!</p></div>';
    html += '<form id="k" autocomplete="off"><div class="code">';
    for (var i = 0; i < 8; i++) html += '<input maxlength="1" class="cell" inputmode="text" autocapitalize="characters">';
    html += '</div><div id="msg" class="msg"></div><button class="btn big" type="submit">🔓 Ontgrendel</button></form>';
    html += '<div class="hints"><h3>💡 Hints <small>(elke hint kost 1 minuut)</small></h3><div id="hintlist"></div><button id="hintbtn" class="btn ghost" type="button">Hint vragen</button></div><div id="done"></div><nav class="foot"><a href="index.html">↩ Startscherm</a></nav></main>' + timeupOverlay();
    app.innerHTML = html;

    var cells = [].slice.call(document.querySelectorAll(".cell"));
    cells.forEach(function (c, i) {
      c.addEventListener("input", function () { c.value = c.value.toUpperCase().replace(/[^A-Z]/g, ""); if (c.value && cells[i + 1]) cells[i + 1].focus(); });
      c.addEventListener("keydown", function (e) { if (e.key === "Backspace" && !c.value && cells[i - 1]) cells[i - 1].focus(); });
    });
    var used = get("hints_k", 0);
    function drawHints() {
      var l = ""; for (var i = 0; i < used; i++) l += '<p class="hint">💡 ' + hints[i] + "</p>";
      document.getElementById("hintlist").innerHTML = l;
      var b = document.getElementById("hintbtn");
      if (used >= hints.length) { b.disabled = true; b.textContent = "Geen hints meer"; } else b.textContent = "Hint " + (used + 1) + " vragen (−1 minuut)";
    }
    document.getElementById("hintbtn").onclick = function () {
      if (used >= hints.length || !window.confirm("Een hint kost 1 minuut. Zeker weten?")) return;
      used++; set("hints_k", used); set("pen", get("pen", 0) + 1); drawHints(); tick();
    };
    drawHints();

    function win() {
      var start = get("start"), end = get("end") || Date.now(); set("end", end);
      var secs = Math.floor((end - start) / 1000) + get("pen", 0) * PENALTY;
      document.body.classList.add("win");
      document.getElementById("done").innerHTML = '<div class="ok final"><h2>📖 LEVENSBOEK COMPLEET</h2><p>Meneer Pieters wil vooral <b>zelf blijven beslissen</b>, ook nu hij afhankelijk is van zorg. Dankzij jullie weet het team weer wie hij is en wat hij belangrijk vindt. Goed gedaan!</p><p class="big">Jullie tijd: <b>' + fmt(secs) + '</b><br><small>(inclusief ' + get("pen", 0) + ' strafminuut/-minuten voor hints)</small></p><p>Laat dit scherm zien aan je docent.</p></div>';
      document.getElementById("k").classList.add("solved");
      clearInterval(window.__t);
    }
    startClock();
    if (get("end")) win();
    document.getElementById("k").onsubmit = function (e) {
      e.preventDefault();
      var w = cells.map(function (c) { return c.value; }).join("").toUpperCase();
      var msg = document.getElementById("msg");
      if (w.length < 8) { msg.className = "msg warn"; msg.textContent = "Vul alle 8 vakjes in."; return; }
      if (h("pt26|kluis|" + w) === window.ERDATA.k) { msg.textContent = ""; msg.className = "msg"; win(); }
      else { msg.className = "msg err"; msg.textContent = "⛔ HET SLOT BLIJFT DICHT"; var a = document.getElementById("app"); a.classList.remove("shake"); void a.offsetWidth; a.classList.add("shake"); }
    };
  }

  /* ---------- START ---------- */
  function renderIndex() {
    if (/[?&]reset/.test(location.search)) {
      if (window.confirm("Alle voortgang op dit toestel wissen (timer, letters, hints)?")) {
        Object.keys(LS).forEach(function (k) { if (k.indexOf("pt26_") === 0) LS.removeItem(k); });
      }
      history.replaceState(null, "", location.pathname);
    }
    var started = !!get("start");
    var app = document.getElementById("app");
    app.innerHTML = header() + '<main class="wrap center"><div class="glitch" data-t="HET LEVENSBOEK IS VERDWENEN">HET LEVENSBOEK IS VERDWENEN</div>' +
      '<p class="story">De heer Pieters (79) woont sinds kort permanent in verpleeghuis De Linde. Hij heeft COPD, herstelt van een longontsteking en is een jaar geleden zijn vrouw verloren. Zijn vrouw schreef jarenlang zijn <b>levensboek</b>: wie hij is, wat hij belangrijk vindt en hoe hij behandeld wil worden. Bij de verhuizing is het boek uit elkaar gevallen. Zonder dat boek kent het team hem niet echt. Zet de 8 hoofdstukken terug, zodat meneer Pieters zorg krijgt die bij hém past.</p>' +
      '<div class="blk rules"><h3>Zo werkt het</h3><ul><li>📱 In het lokaal hangen <b>8 QR-codes</b>: de hoofdstukken. Scan ze in elke gewenste volgorde.</li><li>🔑 Los de opdracht op. Goed? Dan krijg je een <b>letter</b>.</li><li>🧩 Verzamel alle 8 letters en vorm samen het <b>sleutelwoord</b>.</li><li>🔒 Vul het woord in bij het <b>slot van het levensboek</b>.</li><li>⏱ Jullie hebben <b>45 minuten</b>. Elke hint kost <b>1 minuut</b>.</li><li>👥 Werk samen in teams van 3–4.</li></ul></div>' +
      '<button id="go" class="btn big">' + (started ? "▶ Verder spelen" : "▶ START DE MISSIE") + '</button><p class="small">Of scan direct een QR-code: de tijd start bij de eerste scan.</p>' +
      '<nav class="foot"><a href="kluis.html">🔒 Slot van het levensboek</a></nav></main>' + timeupOverlay();
    document.getElementById("go").onclick = function () {
      ensureStart();
      document.getElementById("go").outerHTML = '<p class="go">✅ De tijd loopt! Ga op zoek naar de hoofdstukken (QR-codes) in het lokaal.</p>';
    };
    if (started) startClock(); else { var el = document.getElementById("timer"); if (el) el.textContent = "45:00"; setInterval(function () { if (get("start")) tick(); }, 1000); }
  }

  var page = document.body.getAttribute("data-page");
  if (page === "station") renderStation(parseInt(document.body.getAttribute("data-nr"), 10));
  else if (page === "kluis") renderKluis();
  else if (page === "index") renderIndex();
})();
