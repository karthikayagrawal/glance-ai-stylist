(function () {
  // ---------- Data ----------
  const SAREES = [
    { id: "green", name: "Green Banarasi", short: "green Banarasi", body: "#2E6A4E", deep: "#1F4E39", border: "#C9A04A" },
    { id: "ivory", name: "Ivory Chanderi", short: "ivory Chanderi", body: "#E9DFCB", deep: "#D2C4A8", border: "#B8862E" },
    { id: "maroon", name: "Maroon silk", short: "maroon silk", body: "#7A1F2B", deep: "#5A141E", border: "#D2A54E" }
  ];
  const COLOURS = {
    navy: { name: "Navy", g: ["#2B3A5E", "#1A2440", "#24314F"] },
    rust: { name: "Rust", g: ["#A64B2C", "#7A3220", "#93402A"] }
  };
  const S = { saree: 0, jacket: "navy", look: 0, size: "L", lockShowMe: true, sent: false, replied: false, fb: null, view: "lock" };
  const JACKET = {
    get name() { return COLOURS[S.jacket].name + " velvet jacket, zari border"; },
    maker: "Kaarigar Studio", price: 3290
  };
  // Three looks on the lock screen: the pick, a variation, and a labelled stretch
  const LOOKS = [
    { saree: 0, jacket: "navy", pill: "Stylist · for Saturday", line: "Your green Banarasi, <em>warm enough</em> for Neha's sangeet." },
    { saree: 2, jacket: "navy", pill: "Stylist · for Saturday", line: "Or your maroon silk, with the <em>same</em> jacket." },
    { saree: 1, jacket: "rust", pill: "Something different for you", line: "Rust with your ivory Chanderi. <em>Brighter</em> than you usually pick." }
  ];
  function setLook(i) { S.look = (i + LOOKS.length) % LOOKS.length; S.saree = LOOKS[S.look].saree; S.jacket = LOOKS[S.look].jacket; }
  const velDefs = () => Object.entries(COLOURS).map(([k, c]) =>
    `<linearGradient id="vel-${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.g[0]}"/><stop offset=".55" stop-color="${c.g[1]}"/><stop offset="1" stop-color="${c.g[2]}"/></linearGradient>`).join("");
  const rupee = n => "₹" + n.toLocaleString("en-IN");

  // ---------- Illustration (stand-in for the generated photo of her) ----------
  function jacketPaths(op) {
    const o = op || 1;
    return `
      <g opacity="${o}">
        <path d="M100 158 L80 252 L97 257 L114 194Z" fill="url(#vel-${S.jacket})"/>
        <path d="M200 158 L220 252 L203 257 L186 194Z" fill="url(#vel-${S.jacket})"/>
        <path d="M98 157 Q118 145 139 145 L145 250 L95 244Z" fill="url(#vel-${S.jacket})"/>
        <path d="M202 157 Q182 145 161 145 L155 250 L205 244Z" fill="url(#vel-${S.jacket})"/>
        <path d="M139 145 L145 250 M161 145 L155 250 M95 244 L145 250 M205 244 L155 250" stroke="#D9AE57" stroke-width="2.4" stroke-dasharray="3 3" fill="none"/>
        <path d="M80 252 L97 257 M220 252 L203 257" stroke="#D9AE57" stroke-width="3" fill="none"/>
      </g>`;
  }
  // Generated photos of her: one per saree × jacket colour (AI-generated stand-ins for looks made from her own photo)
  function figure(sareeIdx, opts) {
    const o = opts || {};
    const sr = SAREES[sareeIdx], c = COLOURS[S.jacket].name.toLowerCase();
    const pos = o.top ? "50% 14%" : "50% 30%";
    return `<img class="ph-img" src="img/${sr.id}-${S.jacket}.jpg" style="object-position:${pos}" alt="Sunita in her ${sr.name.toLowerCase()} saree with the ${c} velvet jacket" draggable="false">`;
  }
  function figureSvg(sareeIdx, opts) {
    const o = Object.assign({ jacket: true, bg: "dusk", showFace: true, sky: 0 }, opts || {});
    const s = SAREES[sareeIdx];
    const uid = "g" + Math.random().toString(36).slice(2, 7);
    const bgs = {
      dusk: ["#3B2A45", "#1B1424"],
      soft: ["#EFE6E9", "#DCCDD3"]
    };
    const [b1, b2] = bgs[o.bg];
    const lights = o.bg === "dusk"
      ? Array.from({ length: 16 }, (_, i) => {
          const x = 10 + i * 19, y = 36 + Math.sin(i * 0.9) * 10;
          return `<circle cx="${x}" cy="${y}" r="${2.4 + (i % 3)}" fill="#F6C66B" opacity="${0.55 + (i % 3) * 0.15}"/><circle cx="${x}" cy="${y}" r="9" fill="#F6C66B" opacity=".08"/>`;
        }).join("") + `<path d="M0 30 Q150 62 300 28" stroke="#F6C66B" stroke-opacity=".25" fill="none"/>`
      : "";
    const person = o.showFace ? `
      <path d="M118 96 Q114 50 150 48 Q186 50 182 96 Q178 72 150 70 Q122 72 118 96Z" fill="#2A1E1C"/>
      <circle cx="181" cy="78" r="15" fill="#2A1E1C"/>
      <path d="M134 56 Q148 50 164 55" stroke="#9A8E8A" stroke-width="2.2" fill="none" opacity=".8"/>
      <rect x="140" y="120" width="20" height="24" rx="6" fill="#A86E4C"/>
      <ellipse cx="150" cy="96" rx="29" ry="34" fill="#B97E5A"/>
      <path d="M121 86 Q126 66 150 64 Q174 66 179 86 Q170 74 150 73 Q130 74 121 86Z" fill="#2A1E1C"/>
      <circle cx="150" cy="84" r="2.6" fill="#8B1A2B"/>
      <path d="M139 98 q3 -2 6 0 M155 98 q3 -2 6 0" stroke="#3A2620" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M143 113 Q150 118 157 113" stroke="#7A3B2E" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="121" cy="104" r="3" fill="#D9AE57"/><circle cx="179" cy="104" r="3" fill="#D9AE57"/>` : "";
    return `
    <svg viewBox="0 ${-o.sky} 300 ${440 + o.sky}" preserveAspectRatio="${o.top ? "xMidYMin" : "xMidYMax"} slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of Sunita in her ${s.name} saree${o.jacket ? " with the ${COLOURS[S.jacket].name.toLowerCase()} velvet jacket" : ""}">
      <defs>
        <linearGradient id="bg${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
        ${velDefs()}
        <linearGradient id="sr${uid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${s.deep}"/><stop offset=".5" stop-color="${s.body}"/><stop offset="1" stop-color="${s.deep}"/></linearGradient>
      </defs>
      <rect y="${-o.sky}" width="300" height="${440 + o.sky}" fill="url(#bg${uid})"/>
      <g transform="translate(0 ${-o.sky * 0.6})">${lights}</g>
      <ellipse cx="150" cy="436" rx="110" ry="10" fill="#000" opacity=".18"/>
      ${person}
      <path d="M98 158 Q150 138 202 158 L206 252 L94 252Z" fill="#C9A04A"/>
      <path d="M96 248 L204 248 L234 440 L66 440Z" fill="url(#sr${uid})"/>
      <path d="M150 252 L146 440 M160 252 L162 440 M170 252 L178 440 M140 252 L130 440" stroke="${s.deep}" stroke-width="2" opacity=".7"/>
      <path d="M70 414 L230 414 L234 440 L66 440Z" fill="${s.border}"/>
      <path d="M72 420 L228 420" stroke="${s.deep}" stroke-width="1.5" stroke-dasharray="4 4"/>
      <path d="M204 254 L172 256 L114 160 L136 150Z" fill="${s.body}"/>
      <path d="M204 254 L172 256 M114 160 L136 150" stroke="${s.border}" stroke-width="4"/>
      ${o.jacket ? jacketPaths() : `<path d="M100 158 L84 236 L98 240 L114 190Z M200 158 L216 236 L202 240 L186 190Z" fill="#C9A04A"/>`}
      <circle cx="88" cy="262" r="8" fill="#B97E5A"/><circle cx="212" cy="262" r="8" fill="#B97E5A"/>
      <path d="M82 258 L95 258 M205 258 L218 258" stroke="#D9AE57" stroke-width="3"/>
    </svg>`;
  }
  function jacketOnly() {
    return `<img class="ph-img" src="img/jacket-${S.jacket}.jpg" alt="${COLOURS[S.jacket].name} velvet jacket, product photo" draggable="false">`;
  }
  function jacketOnlySvg(bg) {
    return `<svg viewBox="60 120 180 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${COLOURS[S.jacket].name} velvet jacket">
      <defs>${velDefs()}</defs>
      ${bg ? `<rect x="60" y="120" width="180" height="160" fill="${bg}"/>` : ""}
      ${jacketPaths()}</svg>`;
  }
  function lockArt() {
    if (S.lockShowMe) return figure(S.saree, { bg: "dusk", sky: 150 });
    return `<div style="position:absolute;inset:0;background:#2A2030;display:grid;place-items:center"><img src="img/jacket-${S.jacket}.jpg" alt="Outfit only: the ${COLOURS[S.jacket].name.toLowerCase()} velvet jacket" style="width:78%;border-radius:20px;margin-top:-40px"></div>`;
    return `<svg viewBox="0 0 300 440" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Outfit only: saree and jacket laid flat">
      <defs><linearGradient id="lb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2A45"/><stop offset="1" stop-color="#1B1424"/></linearGradient>
      ${velDefs()}</defs>
      <rect width="300" height="440" fill="url(#lb)"/>
      <rect x="40" y="150" width="220" height="150" rx="10" fill="${SAREES[S.saree].body}" transform="rotate(-6 150 225)"/>
      <rect x="40" y="280" width="220" height="16" fill="${SAREES[S.saree].border}" transform="rotate(-6 150 225)"/>
      <g transform="translate(0 30)">${jacketPaths()}</g></svg>`;
  }

  // ---------- Icons ----------
  const I = {
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>',
    up: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    spark: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.3L20 10l-5.8 1.7L12 18l-2.2-6.3L4 10l5.8-1.7z"/></svg>',
    finger: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 11v4M8.5 8.5a5 5 0 017 0M6 6a8.5 8.5 0 0112 0M9 13a3 3 0 016 0v2a6 6 0 01-1 3.3M9 16a9 9 0 01-.6 3"/></svg>',
    check: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2F6B4F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    truck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20l18-8L3 4l2.5 8L3 20zm2.5-8H13"/></svg>'
  };
  const sbar = (dark) => `<div class="sbar" style="color:${dark ? "#fff" : "inherit"}"><span>8:1${S.view === "lock" ? "0" : "2"}</span><i>▮▮▮ ◔ 82%</i></div>`;
  const appbar = (title, back) => `<div class="appbar"><button class="ib" data-go="${back}" aria-label="Back">${I.back}</button><h4>${title}</h4></div>`;

  // ---------- Views ----------
  const V = {};
  V.lock = () => `
    <div class="art">${lockArt()}</div><div class="shade"></div>
    ${sbar(true)}
    <div class="top"><div class="clock">8:10</div><div class="date">Thursday, 26 November</div></div>
    <button class="hide" data-act="hideLock" aria-label="Hide stylist from lock screen today">${I.eye}</button>
    <div class="bottom">
      <span class="pill">${I.spark} ${LOOKS[S.look].pill}</span>
      <div class="line">${S.lockShowMe ? LOOKS[S.look].line : "Something warm for Neha's sangeet, over a saree you own."}</div>
      <div class="row">
        <button class="see" data-act="unlock">See it on me ${I.up}</button>
        <div class="dots" role="group" aria-label="Look ${S.look + 1} of ${LOOKS.length}">${LOOKS.map((_, i) => `<button data-look="${i}" class="${i === S.look ? "on" : ""}" aria-label="Look ${i + 1}" aria-pressed="${i === S.look}"></button>`).join("")}</div>
      </div>
      <div class="swipe">Swipe sideways for ${LOOKS.length - 1} more looks</div>
    </div>
    <div class="unlock" id="unl"><div>${I.finger}<span>Unlocking…</span></div></div>`;

  V.look = () => {
    const s = SAREES[S.saree];
    return `${sbar()}${appbar("Your look", "lock")}
    <div class="body">
      <div class="occasion"><span class="cap">Sat 28 Nov · evening · 14°C outdoors</span><b>Neha's sangeet</b></div>
      <div class="hero">${figure(S.saree, { bg: "dusk", sky: 24, top: true })}
        <span class="badge">${I.spark} Made from your photo</span>
        <button class="badge r" data-sheet="photo">${I.lock} Your photo</button>
      </div>
      <div style="display:grid;gap:10px">
        <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="cap">With what you own</span><span class="t-mut" style="font-size:13px">Tap to try</span></div>
        <div class="chips" role="group" aria-label="Your sarees">
          ${SAREES.map((x, i) => `<button class="chip" aria-pressed="${i === S.saree}" data-saree="${i}"><span class="sw" style="background:${x.body};--b:${x.border}"></span>${x.name}</button>`).join("")}
        </div>
      </div>
      <div class="card prod">
        <div class="th">${jacketOnly()}</div>
        <div style="min-width:0"><span class="new">The one new piece</span><div style="font-weight:700;margin-top:4px">${JACKET.name}</div><div class="t-mut" style="font-size:13px">Goes with all 3 of your sarees</div></div>
        <div class="price">${rupee(JACKET.price)}</div>
      </div>
      <div class="chips" role="group" aria-label="Jacket colour">
        ${Object.entries(COLOURS).map(([k, c]) => `<button class="chip" aria-pressed="${k === S.jacket}" data-jacket="${k}"><span class="sw" style="background:${c.g[1]};--b:#D9AE57"></span>${c.name}</button>`).join("")}
      </div>
      <p class="t-mut" style="font-size:13.5px;margin:0">Picked because the evening will be cold, and a cardigan would hide the ${s.short} border.</p>
      <div class="fb" role="group" aria-label="Feedback">
        <button data-fb="more" aria-pressed="${S.fb === "more"}">More like this</button>
        <button data-fb="no" aria-pressed="${S.fb === "no"}">Not for me</button>
      </div>
    </div>
    <div class="foot"><button class="btn" data-go="fit">Check my size</button></div>`;
  };

  V.fit = () => `${sbar()}${appbar("Will it fit?", "look")}
    <div class="body">
      <div style="display:grid;gap:10px">
        <span class="cap">Your size</span>
        <div class="sizes" role="group" aria-label="Size">
          ${["S", "M", "L", "XL"].map(z => `<button class="size" data-size="${z}" aria-pressed="${S.size === z}">${z === "L" ? "<small>For you</small>" : ""}${z}</button>`).join("")}
        </div>
        <p class="t-mut" style="font-size:13.5px;margin:0">${S.size === "L" ? "L fits your bust (40 in) and shoulders (15.5 in) with room for a saree blouse underneath." : S.size === "M" ? "M will be tight across the back over a blouse. Your last M kurta went back for the same reason." : S.size === "XL" ? "XL will sit loose at the shoulders and the sleeves will cover your bangles." : "S is too small for your measurements."}</p>
      </div>
      <div class="card">
        <div class="fitrow"><span class="dot" style="background:#2F6B4F"></span><div><b>Shoulders</b><div class="t-mut" style="font-size:13.5px">Fits as shown in your look.</div></div></div>
        <div class="fitrow"><span class="dot" style="background:#C08A2A"></span><div><b>Sleeves are 1 inch longer</b><div class="t-mut" style="font-size:13.5px">than in the picture. They'll reach your wrist bone.</div></div></div>
        <div class="fitrow"><span class="dot" style="background:#2F6B4F"></span><div><b>Length</b><div class="t-mut" style="font-size:13.5px">Ends at the waist, so the pleats stay visible.</div></div></div>
      </div>
      <div class="honest"><b>We don't retouch you.</b><span class="t-mut" style="font-size:13.5px">Your look is made at your real measurements. Velvet looks a shade darker indoors than on screen.</span></div>
      <div class="compare">
        <figure>${figure(S.saree, { bg: "soft", sky: 10, top: true })}<figcaption>Front</figcaption></figure>
        <figure style="background:#EFE6E9">${jacketOnly()}<figcaption>Actual jacket</figcaption></figure>
      </div>
      <button class="lnk" data-sheet="wrong" style="align-self:center">Doesn't look like me?</button>
    </div>
    <div class="foot"><button class="btn" data-go="ask">Looks right · ask Riya</button><button class="btn ghost" data-go="pay">Skip, buy it now</button></div>`;

  V.ask = () => `${sbar()}${appbar("Ask Riya", "fit")}
    <div class="body">
      <div class="sharecard">
        <div class="img">${figure(S.saree, { bg: "dusk", sky: 20, top: true })}</div>
        <div class="tx"><b>For Neha's sangeet: jacket with my ${SAREES[S.saree].short}?</b><span class="t-mut" style="font-size:13px">Size ${S.size} · ${rupee(JACKET.price)} · arrives Fri</span></div>
      </div>
      <div class="chat" id="chat">
        ${S.sent ? `<div class="bub me">What do you think, beta?</div>` : ""}
        ${S.sent && !S.replied ? `<div class="typing">Riya is typing…</div>` : ""}
        ${S.replied ? `<div class="bub her">Ma this is so nice!! Take the L, your blouses have puffed sleeves.</div>` : ""}
      </div>
      <p class="t-mut" style="font-size:13px;margin:0">Riya sees this look only. She doesn't see your photo, your measurements or your other looks.</p>
    </div>
    <div class="foot">${S.replied
      ? `<button class="btn" data-go="pay">Riya says yes · buy it</button>`
      : S.sent ? `<button class="btn" disabled style="opacity:.55;cursor:default">Waiting for Riya…</button>`
      : `<button class="btn" data-act="send">${I.send} Send to Riya</button>`}</div>`;

  V.pay = () => `${sbar()}${appbar("Checkout · Kaarigar Studio", S.replied ? "ask" : "fit")}
    <div class="body">
      <div class="card prod">
        <div class="th">${jacketOnly()}</div>
        <div style="min-width:0"><div style="font-weight:700">${JACKET.name}</div><div class="t-mut" style="font-size:13px">${JACKET.maker} · ${COLOURS[S.jacket].name} · Size ${S.size}</div></div>
        <div class="price">${rupee(JACKET.price)}</div>
      </div>
      <div class="deliv">${I.truck}<span>Arrives tomorrow, Fri 27 Nov. That's a day before the sangeet.</span></div>
      <p class="t-mut" style="font-size:13px;margin:0">Sold and shipped by Kaarigar Studio. Your order goes to them, and Glance doesn't keep your payment details.</p>
      <dl class="kv card" style="margin:0">
        <dt>Deliver to</dt><dd>Home · C-14, Vaishali Nagar</dd>
        <dt>Returns</dt><dd>Free pickup if it doesn't fit</dd>
      </dl>
      <fieldset style="border:0;padding:0;margin:0;display:grid;gap:8px">
        <legend class="cap" style="margin-bottom:8px">Pay with</legend>
        <div class="radio">
          <label><input type="radio" name="pm" id="pm-upi" checked> UPI · PhonePe</label>
          <label><input type="radio" name="pm" id="pm-cod"> Cash on delivery</label>
        </div>
      </fieldset>
      <div class="total"><span>Total</span><span>${rupee(JACKET.price)}</span></div>
    </div>
    <div class="foot"><button class="btn" data-act="buy">Pay ${rupee(JACKET.price)}</button></div>`;

  V.done = () => `${sbar()}
    <div class="body done" style="padding-top:20px">
      <div class="tick">${I.check}</div>
      <h4 style="margin:0;font-family:var(--display);font-size:26px;font-weight:600">Ordered</h4>
      <p class="t-mut" style="margin:0">Your jacket arrives tomorrow. We've let Riya know.</p>
      <div class="mini">${figure(S.saree, { bg: "dusk" })}</div>
      <div class="card" style="text-align:left;display:grid;gap:4px;width:100%"><b>Saturday, 5 pm</b><span class="t-mut" style="font-size:13.5px">Your lock screen will show how to drape the pallu over the jacket.</span></div>
    </div>
    <div class="foot"><button class="btn ghost" data-act="restart">Back to lock screen</button></div>`;

  // ---------- Sheets ----------
  const SHEETS = {
    photo: () => `<div class="grab"></div><h5>Your photo</h5>
      <p class="t-mut" style="margin:0">Used only to make looks for you. It is never shown to anyone else and never used in ads.</p>
      <div class="tg"><div><b>Show me on the lock screen</b><div class="t-mut" style="font-size:13px">When this is off, the lock screen shows the outfit only.</div></div><button class="sw-t" role="switch" id="t-me" aria-checked="${S.lockShowMe}" data-act="toggleMe" aria-label="Show me on the lock screen"></button></div>
      <div class="tg"><div><b>Prices on the lock screen</b><div class="t-mut" style="font-size:13px">Always hidden. Prices appear after you unlock.</div></div><button class="sw-t" role="switch" aria-checked="false" aria-disabled="true" aria-label="Prices on the lock screen" style="opacity:.5;cursor:default"></button></div>
      <button class="btn ghost" data-act="toast" data-msg="Retake flow would open the camera here">Retake photo</button>
      <button class="lnk" data-act="toast" data-msg="Photo and all looks would be deleted after a confirm step" style="align-self:center;color:#9B2C2C">Delete my photo and looks</button>`,
    wrong: () => `<div class="grab"></div><h5>What looks off?</h5>
      <p class="t-mut" style="margin:0">Tell us and we'll redo this look. You won't need a new photo unless you want one.</p>
      <button class="opt" data-act="fixed">My face<span>Doesn't look like me</span></button>
      <button class="opt" data-act="fixed">My body<span>Slimmer or taller than I really am</span></button>
      <button class="opt" data-act="fixed">Skin tone or hair<span>Too light, too dark, wrong grey</span></button>`
  };

  // ---------- Render + routing ----------
  const screen = document.getElementById("screen");
  const ORDER = ["lock", "look", "fit", "ask", "pay", "done"];
  screen.innerHTML = ORDER.map(v => `<section class="view" id="v-${v}" aria-label="${v}"></section>`).join("") +
    `<div class="scrim" id="scrim"></div><div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Details"></div><div class="toast" id="toast" role="status"></div>`;

  function render(v) {
    document.getElementById("v-" + v).innerHTML = V[v]();
  }
  function go(v) {
    S.view = v;
    ORDER.forEach(x => document.getElementById("v-" + x).classList.toggle("on", x === v));
    render(v);
    const b = document.querySelector("#v-" + v + " .body"); if (b) b.scrollTop = 0;
    closeSheet();
    syncSteps();
  }
  function openSheet(k) {
    const sh = document.getElementById("sheet");
    sh.innerHTML = SHEETS[k]();
    sh.classList.add("on"); document.getElementById("scrim").classList.add("on");
    const f = sh.querySelector("button"); if (f) f.focus({ preventScroll: true });
  }
  function closeSheet() {
    document.getElementById("sheet").classList.remove("on");
    document.getElementById("scrim").classList.remove("on");
  }
  let tt;
  function toast(m) {
    const t = document.getElementById("toast"); t.textContent = m; t.classList.add("on");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2200);
  }

  screen.addEventListener("click", e => {
    const el = e.target.closest("[data-go],[data-act],[data-saree],[data-jacket],[data-look],[data-size],[data-sheet],[data-fb],#scrim");
    if (!el) return;
    if (el.id === "scrim") return closeSheet();
    if (el.dataset.go) return go(el.dataset.go);
    if (el.dataset.sheet) return openSheet(el.dataset.sheet);
    if (el.dataset.look) { setLook(+el.dataset.look); return render("lock"); }
    if (el.dataset.jacket) { S.jacket = el.dataset.jacket; return render("look"); }
    if (el.dataset.saree) { S.saree = +el.dataset.saree; return render("look"); }
    if (el.dataset.size) { S.size = el.dataset.size; return render("fit"); }
    if (el.dataset.fb) { S.fb = S.fb === el.dataset.fb ? null : el.dataset.fb; render("look"); if (S.fb) toast(S.fb === "more" ? "Noted. More jackets over sarees." : "Noted. We'll ask what didn't work next time."); return; }
    const a = el.dataset.act;
    if (a === "unlock") {
      const u = document.getElementById("unl"); u.classList.add("on");
      setTimeout(() => { u.classList.remove("on"); go("look"); }, 650);
    } else if (a === "hideLock") {
      toast("Stylist hidden from the lock screen until tomorrow");
    } else if (a === "send") {
      S.sent = true; render("ask");
      setTimeout(() => { S.replied = true; if (S.view === "ask") render("ask"); }, 1600);
    } else if (a === "buy") {
      go("done");
    } else if (a === "restart") {
      reset();
    } else if (a === "toggleMe") {
      S.lockShowMe = !S.lockShowMe; el.setAttribute("aria-checked", S.lockShowMe); render("lock");
      toast(S.lockShowMe ? "Your lock screen will show you in the look" : "Your lock screen will show the outfit only");
    } else if (a === "toast") {
      toast(el.dataset.msg);
    } else if (a === "fixed") {
      closeSheet(); toast("Thanks. We're redoing this look.");
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

  // ---------- Steps list on the page ----------
  const STEPS = [
    ["lock", "Lock screen", "She sees herself", "Her photo, her saree, one line about Saturday, one action."],
    ["look", "App", "She makes it hers", "She swaps between her own sarees. The jacket is the one new piece."],
    ["fit", "App", "She checks the fit", "Size from her measurements, and where the real jacket will differ."],
    ["ask", "App", "She asks Riya", "Sends a clean card. The reply lands above Buy."],
    ["pay", "Checkout", "She buys it", "Delivered the day before. Free pickup if it doesn't fit."],
    ["done", "Done", "Ready for Saturday", "On the day, the stylist shows how to drape the pallu over the jacket."]
  ];
  const ol = document.getElementById("steps");
  ol.innerHTML = STEPS.map((s, i) => `<li><button type="button" data-step="${s[0]}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span><b>${s[2]}</b><span class="d">${s[3]}</span></span><span class="where">${s[1]}</span></button></li>`).join("");
  ol.addEventListener("click", e => {
    const b = e.target.closest("[data-step]"); if (!b) return;
    const v = b.dataset.step;
    if (v === "pay" || v === "done") { S.sent = true; S.replied = true; }
    go(v);
    if (window.matchMedia("(max-width:980px)").matches) document.getElementById("scaleBox").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  function syncSteps() {
    ol.querySelectorAll("[data-step]").forEach(b => b.setAttribute("aria-current", b.dataset.step === S.view));
    const h = { lock: "Swipe the lock screen or tap the dots for more looks, then tap “See it on me”.", look: "Try her other sarees, or open “Your photo”.", fit: "Change the size to see the fit note change.", ask: "Send it to Riya and wait for her reply.", pay: "Tap Pay to finish.", done: "That's the whole flow." };
    document.getElementById("hint").textContent = h[S.view];
  }
  function reset() { Object.assign(S, { size: "L", sent: false, replied: false, fb: null }); setLook(0); go("lock"); }

  // Sideways swipe (or arrow keys) on the lock screen moves between looks
  let sx = null;
  screen.addEventListener("pointerdown", e => { if (S.view === "lock" && !e.target.closest("button")) sx = e.clientX; });
  screen.addEventListener("pointerup", e => {
    if (sx === null) return; const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { setLook(S.look + (dx < 0 ? 1 : -1)); render("lock"); }
  });
  document.addEventListener("keydown", e => {
    if (S.view !== "lock" || !document.getElementById("phone").contains(document.activeElement)) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { setLook(S.look + (e.key === "ArrowRight" ? 1 : -1)); render("lock"); }
  });
  document.getElementById("reset").addEventListener("click", reset);

  // ---------- Scale phone to fit narrow screens ----------
  function fit() {
    const box = document.getElementById("scaleBox"), ph = document.getElementById("phone");
    const avail = Math.min(box.parentElement.clientWidth, 376);
    const k = Math.min(1, avail / 376);
    ph.style.transform = k < 1 ? `scale(${k})` : "";
    box.style.width = 376 * k + "px"; box.style.height = 816 * k + "px";
  }
  window.addEventListener("resize", fit); fit();

  const m = /^#only-(\w+)$/.exec(location.hash);
  if (m) {
    document.documentElement.classList.add("only");
    const k = m[1];
    if (["ask", "pay", "done"].includes(k)) { S.sent = true; S.replied = true; }
    if (k === "photo") { go("look"); openSheet("photo"); }
    else if (k === "wrong") { go("fit"); openSheet("wrong"); }
    else go(ORDER.includes(k) ? k : "lock");
  } else go("lock");
})();
