(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var viewport = document.getElementById("viewport");
  var prevButton = document.getElementById("nav-prev");
  var nextButton = document.getElementById("nav-next");
  var dots = document.getElementById("dots");
  var counterCurrent = document.getElementById("cur");
  var counterTotal = document.getElementById("total");
  var progress = document.getElementById("progress");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var orientation = document.documentElement.dataset.orientation || "horizontal";
  var allSlides = Array.prototype.slice.call(document.querySelectorAll(".fr-slide"));
  var currentIndex = 0;
  var activeTimeline = null;
  var activeLoops = [];
  var transitioning = false;
  var touchStartX = 0;
  var touchStartY = 0;
  var wheelLocked = false;
  var artistModal = document.getElementById("artist-modal");
  var artistModalPanel = artistModal && artistModal.querySelector(".artist-modal-panel");
  var artistModalTimeline = null;
  var activeArtistTrigger = null;
  var activeArtistId = null;
  var conceptModal = document.getElementById("concept-modal");
  var conceptModalPanel = conceptModal && conceptModal.querySelector(".concept-modal-panel");
  var conceptModalTimeline = null;
  var activeConceptTrigger = null;
  var activeConceptId = null;

  function modalIsOpen() {
    return Boolean(
      (photoDialog && photoDialog.open) ||
      (artistModal && artistModal.classList.contains("is-open")) ||
      (conceptModal && conceptModal.classList.contains("is-open"))
    );
  }

  // Artist copy is written per language in the data file rather than through
  // data-i18n, because a profile is a paragraph, not a label.
  function currentLanguage() {
    var get = window.__aiCreativeClubGetLanguage;
    return (typeof get === "function" && get()) || "en";
  }

  function localizedArtist(artist) {
    var overrides = artist[currentLanguage()];
    if (!overrides) return artist;
    var merged = {};
    Object.keys(artist).forEach(function (key) { merged[key] = artist[key]; });
    Object.keys(overrides).forEach(function (key) { merged[key] = overrides[key]; });
    return merged;
  }

  function renderArtistMonogram(el, artist) {
    var media = artist.monogramMedia;
    if (media && media.type === "svg") {
      el.innerHTML = media.markup;
    } else if (media && media.type === "image") {
      el.innerHTML = '<img src="' + media.src + '" alt="' + (media.alt || artist.name) + '">';
    } else {
      el.textContent = artist.monogram || artist.name.slice(0, 2).toUpperCase();
    }
  }

  function populateArtistModal(source) {
    var artist = localizedArtist(source);
    document.getElementById("artist-modal-kind").textContent = artist.kind;
    document.getElementById("artist-modal-name").textContent = artist.name;
    renderArtistMonogram(document.getElementById("artist-modal-monogram"), artist);
    document.getElementById("artist-modal-tag").textContent = artist.tag || artist.kind;
    document.getElementById("artist-modal-discipline").textContent = artist.discipline;
    document.getElementById("artist-modal-bio").textContent = artist.bio;
    var facts = document.getElementById("artist-modal-facts");
    facts.innerHTML = "";
    (artist.facts || []).forEach(function (fact) {
      var term = document.createElement("dt");
      term.textContent = fact[0];
      var value = document.createElement("dd");
      value.textContent = fact[1];
      facts.appendChild(term);
      facts.appendChild(value);
    });
    var link = document.getElementById("artist-modal-link");
    document.getElementById("artist-modal-link-label").textContent = artist.linkLabel + (artist.handle ? " · " + artist.handle : "");
    link.href = artist.href || "#";
    link.hidden = !artist.href;
  }

  // The line up cells carry the same per-language copy as the profiles.
  function refreshArtistLanguage() {
    document.querySelectorAll("[data-artist-id]").forEach(function (cell) {
      var source = window.AI_CREATIVE_CLUB_ARTISTS && window.AI_CREATIVE_CLUB_ARTISTS[cell.dataset.artistId];
      if (!source) return;
      var artist = localizedArtist(source);
      var tag = cell.querySelector(".lineup-cell-tag");
      var role = cell.querySelector("small");
      if (tag) tag.textContent = artist.tag;
      if (role) role.textContent = artist.role;
    });
    if (activeArtistId && window.AI_CREATIVE_CLUB_ARTISTS[activeArtistId]) {
      populateArtistModal(window.AI_CREATIVE_CLUB_ARTISTS[activeArtistId]);
    }
  }

  function openArtistModal(id, trigger) {
    var artist = window.AI_CREATIVE_CLUB_ARTISTS && window.AI_CREATIVE_CLUB_ARTISTS[id];
    if (!artistModal || !artistModalPanel || !artist) return;
    populateArtistModal(artist);
    activeArtistTrigger = trigger;
    activeArtistId = id;
    artistModal.setAttribute("aria-hidden", "false");
    artistModal.classList.add("is-open");
    document.body.classList.add("artist-modal-open");
    artistModal.querySelector(".artist-modal-close").focus();
    if (artistModalTimeline) artistModalTimeline.kill();
    if (reducedMotion.matches) {
      gsap.set([artistModal, artistModalPanel], { clearProps: "all" });
      return;
    }
    artistModalTimeline = gsap.timeline();
    artistModalTimeline
      .fromTo(artistModal, { opacity: 0 }, { opacity: 1, duration: .28, ease: "power2.out" }, 0)
      .fromTo(artistModalPanel, { opacity: 0, y: 32, scale: .975, filter: "blur(12px)" }, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: .62, ease: "power3.out" }, .04)
      .fromTo(artistModal.querySelector(".artist-modal-monogram"), { opacity: 0, scale: .72, rotation: -3 }, { opacity: 1, scale: 1, rotation: 0, duration: .7, ease: "power3.out" }, .16)
      .fromTo(artistModal.querySelectorAll(".artist-modal-copy > *"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .42, stagger: .055, ease: "power2.out" }, .2);
  }

  function closeArtistModal() {
    if (!artistModal || !artistModalPanel || !artistModal.classList.contains("is-open")) return;
    if (artistModalTimeline) artistModalTimeline.kill();
    function finish() {
      artistModal.classList.remove("is-open");
      artistModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("artist-modal-open");
      var animatedModalElements = [artistModal, artistModalPanel, artistModal.querySelector(".artist-modal-monogram")]
        .concat(Array.prototype.slice.call(artistModal.querySelectorAll(".artist-modal-copy > *")));
      gsap.set(animatedModalElements, { clearProps: "all" });
      if (activeArtistTrigger) activeArtistTrigger.focus();
      activeArtistTrigger = null;
      activeArtistId = null;
    }
    if (reducedMotion.matches) {
      finish();
      return;
    }
    artistModalTimeline = gsap.timeline({ onComplete: finish });
    artistModalTimeline
      .to(artistModalPanel, { opacity: 0, y: 22, scale: .985, duration: .24, ease: "power2.in" }, 0)
      .to(artistModal, { opacity: 0, duration: .24, ease: "power2.in" }, .06);
  }

  function trapModalFocus(modal, event) {
    var focusable = Array.prototype.slice.call(modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])'));
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // Concept detail copy is written per language in the concepts data file
  // rather than through data-i18n, because it is paragraph-length sales copy.
  function localizedConcept(id) {
    var concept = window.AI_CREATIVE_CLUB_CONCEPTS && window.AI_CREATIVE_CLUB_CONCEPTS[id];
    if (!concept) return null;
    var table = window.AI_CREATIVE_CLUB_CONCEPT_I18N && window.AI_CREATIVE_CLUB_CONCEPT_I18N[currentLanguage()];
    var overrides = table && table[id];
    if (!overrides) return concept;
    var merged = {};
    Object.keys(concept).forEach(function (key) { merged[key] = concept[key]; });
    Object.keys(overrides).forEach(function (key) { merged[key] = overrides[key]; });
    return merged;
  }

  function refreshConceptLanguage() {
    if (!activeConceptId) return;
    var concept = localizedConcept(activeConceptId);
    if (concept) populateConceptModal(concept, activeConceptId);
  }

  function conceptGlyph(id) {
    var name = (window.AI_CREATIVE_CLUB_CONCEPT_ICONS && window.AI_CREATIVE_CLUB_CONCEPT_ICONS[id]) || "spark";
    return typeof window.__aiCreativeClubGlyph === "function" ? window.__aiCreativeClubGlyph(name) : "";
  }

  function populateConceptModal(concept, id) {
    document.getElementById("concept-modal-code").textContent = concept.code;
    document.getElementById("concept-modal-title").textContent = concept.title;
    document.getElementById("concept-modal-summary").textContent = concept.summary;
    document.getElementById("concept-modal-index").innerHTML = conceptGlyph(id);
    var list = document.getElementById("concept-modal-details");
    list.innerHTML = "";
    concept.details.forEach(function (detail, index) {
      var item = document.createElement("li");
      item.dataset.index = String(index + 1).padStart(2, "0");
      item.textContent = detail;
      list.appendChild(item);
    });
  }

  function openConceptModal(id, trigger) {
    var concept = localizedConcept(id);
    if (!conceptModal || !conceptModalPanel || !concept) return;
    populateConceptModal(concept, id);
    activeConceptTrigger = trigger;
    activeConceptId = id;
    conceptModal.setAttribute("aria-hidden", "false");
    conceptModal.classList.add("is-open");
    document.body.classList.add("concept-modal-open");
    conceptModal.querySelector(".concept-modal-close").focus();
    if (conceptModalTimeline) conceptModalTimeline.kill();
    if (reducedMotion.matches) {
      gsap.set([conceptModal, conceptModalPanel], { clearProps: "all" });
      return;
    }
    conceptModalTimeline = gsap.timeline();
    conceptModalTimeline
      .fromTo(conceptModal, { autoAlpha: 0 }, { autoAlpha: 1, duration: .26, ease: "power2.out" }, 0)
      .fromTo(conceptModalPanel, { autoAlpha: 0, y: 34, scale: .97, filter: "blur(14px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: .62, ease: "power3.out" }, .03)
      .fromTo(conceptModal.querySelector(".concept-modal-orbit"), { autoAlpha: 0, scale: .78, rotation: -3 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: .68, ease: "power3.out" }, .14)
      .fromTo(conceptModal.querySelectorAll(".concept-modal-copy > *"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .4, stagger: .05, ease: "power2.out" }, .2);
  }

  function closeConceptModal() {
    if (!conceptModal || !conceptModalPanel || !conceptModal.classList.contains("is-open")) return;
    if (conceptModalTimeline) conceptModalTimeline.kill();
    function finish() {
      conceptModal.classList.remove("is-open");
      conceptModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("concept-modal-open");
      var animated = [conceptModal, conceptModalPanel, conceptModal.querySelector(".concept-modal-orbit")]
        .concat(Array.prototype.slice.call(conceptModal.querySelectorAll(".concept-modal-copy > *")));
      gsap.set(animated, { clearProps: "all" });
      if (activeConceptTrigger) activeConceptTrigger.focus();
      activeConceptTrigger = null;
    }
    if (reducedMotion.matches) {
      finish();
      return;
    }
    conceptModalTimeline = gsap.timeline({ onComplete: finish });
    conceptModalTimeline
      .to(conceptModalPanel, { autoAlpha: 0, y: 24, scale: .985, duration: .23, ease: "power2.in" }, 0)
      .to(conceptModal, { autoAlpha: 0, duration: .23, ease: "power2.in" }, .05);
  }

  function parentUrl() {
    try {
      if (window.parent && window.parent !== window) return new URL(window.parent.location.href);
    } catch {}
    return new URL(window.location.href);
  }

  // Authored but held out of the run. The slides stay in the deck source with
  // their markup, concepts and translations intact; removing an id from here
  // puts one back (its frame coordinate then needs a pass, since the numbers
  // are authored for the slides that actually run).
  var HELD_BACK = [];

  function selectSlides() {
    var view = parentUrl().searchParams.get("view") || "extended";
    var ids = null;
    if (view === "short") ids = ["cover", "workflow", "sponsor-ask", "outcomes"];
    if (view === "sheet") ids = ["sponsor-ask"];
    if (view === "intro") ids = ["cover", "workflow", "experience", "jury"];
    allSlides.forEach(function (slide) {
      var visible = (!ids || ids.indexOf(slide.dataset.slideId) !== -1) &&
        HELD_BACK.indexOf(slide.dataset.slideId) === -1;
      slide.classList.toggle("is-view-hidden", !visible);
      slide.setAttribute("aria-hidden", visible ? "false" : "true");
    });
    document.body.classList.toggle("is-sheet-view", view === "sheet");
    return allSlides.filter(function (slide) { return !slide.classList.contains("is-view-hidden"); });
  }

  var slides = selectSlides();

  function fit() {
    var stageWidth = orientation === "vertical" ? 1080 : 1920;
    var stageHeight = orientation === "vertical" ? 2280 : 1080;
    var scale = Math.min(window.innerWidth / stageWidth, window.innerHeight / stageHeight);
    stage.style.transform = "translate(-50%, -50%) scale(" + scale + ")";
    syncGallery();
  }

  function roleAsset(role) {
    return "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/" + role.toLowerCase() + ".svg";
  }

  function buildLeaderboard() {
    var visible = document.getElementById("leaderboard-rows");
    var semantic = document.querySelector("#leaderboard-semantic tbody");
    if (!visible || !semantic || !window.SYNTHETIC_DEMO) return;
    visible.innerHTML = "";
    semantic.innerHTML = "";
    window.SYNTHETIC_DEMO.leaderboard.forEach(function (entry) {
      var row = document.createElement("div");
      row.className = "leaderboard-row";
      row.innerHTML = '<span class="rank-cell"><i>' + String(entry.rank).padStart(2, "0") + '</i></span>' +
        '<strong>' + entry.id + '</strong>' +
        '<span class="leader-role"><i>ONSITE</i></span>' +
        '<span class="mission-dots">SAME</span>' +
        '<span class="brand-state">TO BE ANNOUNCED</span>' +
        '<span class="score-cell">' + String.fromCharCode(8212) + '</span>' +
        '<span class="reward-state">TBA</span>';
      visible.appendChild(row);
      var tr = document.createElement("tr");
      [entry.rank, entry.id, "Onsite", "Same starting capital", "Trader to be announced", "Not started", "Prize to be announced"].forEach(function (value) {
        var td = document.createElement("td");
        td.textContent = String(value);
        tr.appendChild(td);
      });
      semantic.appendChild(tr);
    });
  }

  function stopScene() {
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }
    activeLoops.forEach(function (loop) {
      var targets = loop.targets();
      loop.kill();
      gsap.set(targets, { clearProps: "transform" });
    });
    activeLoops = [];
  }

  function revealBase(slide) {
    var reveal = slide.querySelectorAll("[data-reveal]");
    var crystal = slide.querySelectorAll("[data-crystallize]");
    if (reducedMotion.matches) {
      gsap.set(reveal, { clearProps: "all", opacity: 1 });
      gsap.set(crystal, { clearProps: "all", opacity: 1 });
      var still = gsap.timeline();
      decodePanels(slide, still);
      return still;
    }
    gsap.set(reveal, { opacity: 0, y: 28 });
    gsap.set(crystal, { opacity: 0, scale: .985, filter: "blur(12px)" });
    var tl = gsap.timeline();
    tl.to(crystal, { opacity: 1, scale: 1, filter: "blur(0px)", duration: .55, ease: "power3.out" }, 0)
      .to(reveal, { opacity: 1, y: 0, duration: .35, stagger: .035, ease: "power3.out" }, .05);
    decodePanels(slide, tl);
    return tl;
  }

  // Never yoyo back through rest: a one-directional drift always reads as
  // alive, where a wobble that returns to zero every few seconds reads as
  // "stopped" the moment the eye stops tracking it.
  function addOrbitLoops(slide) {
    if (reducedMotion.matches) return;
    slide.querySelectorAll("[data-orbit-loop], .orbital-svg").forEach(function (element, index) {
      activeLoops.push(gsap.to(element, {
        rotation: index % 2 ? "-=360" : "+=360",
        duration: 110 + index * 22,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      }));
    });
  }

  function animateCover(slide) {
    var tl = revealBase(slide);
    if (!reducedMotion.matches) {
      var lines = slide.querySelectorAll(".orbit-line");
      gsap.set(lines, { strokeDashoffset: 130, opacity: 0 });
      tl.to(lines, { strokeDashoffset: 0, opacity: 1, duration: .6, stagger: .12, ease: "power2.out" }, .15)
        .fromTo(slide.querySelector(".cover-star"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: .65, ease: "power3.out" }, 1.25);
    }
    addOrbitLoops(slide);
    return tl;
  }

  function animateOrbitSystem(slide) {
    var tl = revealBase(slide);
    if (!reducedMotion.matches) {
      tl.fromTo(slide.querySelectorAll(".orbit-line"), { strokeDashoffset: 180, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 1.8, stagger: .08 }, .15);
    }
    addOrbitLoops(slide);
    return tl;
  }

  /* --- ASCII decode plate: the artwork arrives encrypted and resolves downward --- */
  var ASCII_RAMP = " .:-=+*x#%@";
  var ASCII_CIPHER = "0123456789ABCDEF/\|<>*+=-:.";

  function asciiFont(cellHeight) {
    return Math.round(cellHeight * .82) + 'px "Bingo", sans-serif';
  }

  function asciiGrid(w, h, cellHint) {
    var cols = Math.max(28, Math.round(w / (cellHint || (w >= 900 ? 12 : 11))) || 28);
    var cellW = w / cols;
    var rows = Math.max(18, Math.round(h / (cellW * 1.42)) || 18);
    return { cols: cols, rows: rows, cellW: cellW, cellH: h / rows };
  }

  function renderAsciiPlate(w, h, grid, luminanceAt) {
    var plate = document.createElement("canvas");
    plate.width = w;
    plate.height = h;
    var pctx = plate.getContext("2d");
    pctx.fillStyle = "rgba(255,255,255,.98)";
    pctx.fillRect(0, 0, w, h);
    pctx.textAlign = "center";
    pctx.textBaseline = "middle";
    pctx.font = asciiFont(grid.cellH);
    for (var r = 0; r < grid.rows; r++) {
      for (var c = 0; c < grid.cols; c++) {
        var lum = luminanceAt(c, r);
        var glyph = ASCII_RAMP.charAt(Math.min(ASCII_RAMP.length - 1, Math.floor(lum * ASCII_RAMP.length)));
        if (glyph === " ") continue;
        pctx.fillStyle = lum > .62
          ? "rgba(17,35,73," + (.5 + lum * .5).toFixed(3) + ")"
          : "rgba(17,35,73," + (.26 + lum * .62).toFixed(3) + ")";
        pctx.fillText(glyph, (c + .5) * grid.cellW, (r + .5) * grid.cellH);
      }
    }
    return plate;
  }

  function cacheAscii(host, plate, grid, w, h, key) {
    var model = { plate: plate, cols: grid.cols, rows: grid.rows, cellW: grid.cellW, cellH: grid.cellH, w: w, h: h, key: key };
    host.__ascii = model;
    return model;
  }

  function buildAsciiModel(host, img, w, h, cellHint) {
    if (!w || !h || !img || !img.naturalWidth) return null;
    var key = img.currentSrc;
    var cached = host.__ascii;
    if (cached && cached.w === w && cached.h === h && cached.key === key) return cached;

    var grid = asciiGrid(w, h, cellHint);
    var sampler = document.createElement("canvas");
    sampler.width = grid.cols;
    sampler.height = grid.rows;
    var sctx = sampler.getContext("2d");
    sctx.fillStyle = "#000000";
    sctx.fillRect(0, 0, grid.cols, grid.rows);
    var fit = Math.max(grid.cols / img.naturalWidth, grid.rows / img.naturalHeight);
    var fw = img.naturalWidth * fit, fh = img.naturalHeight * fit;
    sctx.drawImage(img, (grid.cols - fw) / 2, (grid.rows - fh) / 2, fw, fh);
    var px;
    try { px = sctx.getImageData(0, 0, grid.cols, grid.rows).data; } catch (error) { return null; }

    return cacheAscii(host, renderAsciiPlate(w, h, grid, function (c, r) {
      var i = (r * grid.cols + c) * 4;
      return 1 - (px[i] * .299 + px[i + 1] * .587 + px[i + 2] * .114) / 255;
    }), grid, w, h, key);
  }

  /* Synthetic field for when the artwork has not decoded yet. The curtain must
     always play its full sweep, never blink out because an image was slow. */
  function buildAsciiField(host, w, h, cellHint) {
    var cached = host.__ascii;
    if (cached && cached.w === w && cached.h === h && cached.key === "field") return cached;
    var grid = asciiGrid(w, h, cellHint);
    return cacheAscii(host, renderAsciiPlate(w, h, grid, function (c, r) {
      var nx = c / grid.cols - .5, ny = r / grid.rows - .5;
      var glow = Math.max(0, 1 - Math.sqrt(nx * nx + ny * ny) * 1.7);
      var weave = (Math.sin(c * .7 + r * .21) + Math.cos(r * .53 - c * .12)) * .18;
      return Math.max(0, Math.min(1, glow * .8 + weave + Math.random() * .22));
    }), grid, w, h, "field");
  }

  function paintDecode(ctx, model, progress) {
    if (!model || !isFinite(model.cellH) || !model.w || !model.h) return;
    var bandHeight = model.cellH * 3.2;
    var frontier = progress * (model.h + bandHeight) - bandHeight + bandHeight;
    ctx.clearRect(0, 0, model.w, model.h);
    if (frontier < model.h) {
      ctx.drawImage(model.plate, 0, frontier, model.w, model.h - frontier, 0, frontier, model.w, model.h - frontier);
    }
    if (frontier <= 0 || frontier > model.h + bandHeight) return;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = asciiFont(model.cellH);
    var first = Math.max(0, Math.floor((frontier - bandHeight) / model.cellH));
    var last = Math.min(model.rows - 1, Math.ceil(frontier / model.cellH));
    for (var r = first; r <= last; r++) {
      for (var c = 0; c < model.cols; c++) {
        if (Math.random() > .78) continue;
        ctx.fillStyle = "rgba(255,255,255," + (.3 + Math.random() * .55).toFixed(3) + ")";
        ctx.fillText(ASCII_CIPHER.charAt((Math.random() * ASCII_CIPHER.length) | 0), (c + .5) * model.cellW, (r + .5) * model.cellH);
      }
    }
    ctx.restore();

    var glow = ctx.createLinearGradient(0, frontier - model.cellH * 4, 0, frontier);
    glow.addColorStop(0, "rgba(255,255,255,0)");
    glow.addColorStop(1, "rgba(255,255,255,.42)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, frontier - model.cellH * 4, model.w, model.cellH * 4);
    ctx.fillStyle = "rgba(255,255,255,.82)";
    ctx.fillRect(0, frontier - 1, model.w, 1.6);
  }

  /* --- Decode reveal, reusable ---------------------------------------
     The cover and the idea plate arrive as ciphered ASCII and resolve
     downward. Any panel marked data-decode now does the same, on the same
     ramp, cipher and frontier, so the deck reads as one coded surface
     rather than one slide with an effect on it. A panel holding an image
     decodes from that image; everything else decodes from a synthetic
     field. -------------------------------------------------------------- */
  function decodeInto(el, tl, at, duration) {
    var w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    var canvas = el.__decodeCanvas;
    if (!canvas || canvas.parentNode !== el) {
      canvas = document.createElement("canvas");
      canvas.className = "fr-decode";
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);
      el.__decodeCanvas = canvas;
    }
    canvas.width = w;
    canvas.height = h;
    var hint = Math.max(7, Math.min(13, w / 38));
    var img = el.querySelector("img");
    if (img && !img.complete && !el.__decodeLoadBound) {
      el.__decodeLoadBound = true;
      img.addEventListener("load", function () {
        var slide = el.closest(".fr-slide");
        if (slide && slide.classList.contains("is-active") && activeTimeline && !reducedMotion.matches) {
          decodeInto(el, activeTimeline, activeTimeline.time(), .9);
        }
      }, { once: true });
    }
    var model = (img && img.naturalWidth && buildAsciiModel(canvas, img, w, h, hint)) || buildAsciiField(canvas, w, h, hint);
    if (!model) return;
    var ctx = canvas.getContext("2d");
    var scan = { progress: 0 };
    canvas.style.opacity = "1";
    paintDecode(ctx, model, 0);
    tl.to(scan, {
      progress: 1,
      duration: duration || .45,
      ease: "power2.inOut",
      onUpdate: function () { paintDecode(ctx, model, scan.progress); },
      onComplete: function () { ctx.clearRect(0, 0, model.w, model.h); canvas.style.opacity = "0"; },
    }, at);
  }

  function decodePanels(slide, tl) {
    var panels = slide.querySelectorAll("[data-decode]");
    if (!panels.length) return;
    if (reducedMotion.matches) {
      slide.querySelectorAll(".fr-decode").forEach(function (canvas) { canvas.style.opacity = "0"; });
      return;
    }
    panels.forEach(function (el, index) { decodeInto(el, tl, .03 + index * .035); });
  }

  function animateIdeaFrost(slide) {
    var tl = animateOrbitSystem(slide);
    var visual = slide.querySelector(".idea-visual");
    var plateEl = slide.querySelector(".idea-plate");
    var img = slide.querySelector(".idea-plate > img");
    var canvas = slide.querySelector(".idea-decode");
    var frost = slide.querySelector(".idea-frost");
    var quote = slide.querySelector(".idea-engraved");
    var line = quote && quote.querySelector("p");
    if (reducedMotion.matches) {
      gsap.set([visual, img, quote, line], { clearProps: "all" });
      gsap.set([frost, canvas], { opacity: 0 });
      return tl;
    }

    gsap.set(visual, { autoAlpha: 0 });
    gsap.set(img, { filter: "blur(15px) saturate(.3) brightness(1.14) contrast(.88)", scale: 1.05 });
    gsap.set(frost, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" });
    gsap.set(quote, { autoAlpha: 0 });
    gsap.set(line, { letterSpacing: ".3em", filter: "blur(8px)" });
    tl.to(visual, { autoAlpha: 1, duration: .55, ease: "power2.out" }, 0)
      .to(img, { filter: "blur(0px) saturate(1) brightness(1) contrast(1)", scale: 1, duration: 2.2, ease: "power2.inOut" }, .15)
      .to(frost, { clipPath: "inset(0% 0% 100% 0%)", duration: 2, ease: "power2.inOut" }, .2)
      .to(frost, { opacity: 0, duration: .4, ease: "power1.out" }, 1.9)
      .to(quote, { autoAlpha: 1, duration: .5, ease: "power2.out" }, 1.35)
      .to(line, { letterSpacing: ".004em", filter: "blur(0px)", duration: 1.25, ease: "power3.out" }, 1.35);

    var model = buildAsciiModel(plateEl, img, plateEl.clientWidth, plateEl.clientHeight);
    if (model && canvas) {
      canvas.width = model.w;
      canvas.height = model.h;
      gsap.set(canvas, { opacity: 1 });
      var ctx = canvas.getContext("2d");
      var scan = { progress: 0 };
      paintDecode(ctx, model, 0);
      tl.to(scan, {
        progress: 1,
        duration: 2.15,
        ease: "power2.inOut",
        onUpdate: function () { paintDecode(ctx, model, scan.progress); },
        onComplete: function () { ctx.clearRect(0, 0, model.w, model.h); },
      }, .15);
    } else if (canvas) {
      gsap.set(canvas, { opacity: 0 });
      if (img && !img.complete) img.addEventListener("load", function () { buildAsciiModel(plateEl, img, plateEl.clientWidth, plateEl.clientHeight); }, { once: true });
    }
    return tl;
  }

  function animateEventMap(slide) {
    var tl = animateOrbitSystem(slide);
    if (!reducedMotion.matches) tl.fromTo(slide.querySelectorAll(".event-node"), { opacity: 0, scale: .7 }, { opacity: 1, scale: 1, duration: .5, stagger: .07, ease: "power2.out" }, .5);
    return tl;
  }

  function animateBadges(slide) {
    var tl = revealBase(slide);
    var badges = slide.querySelectorAll(".role-badge");
    var orbit = slide.querySelector(".role-orbit");
    var rings = slide.querySelectorAll(".role-orbit-ring, .role-orbit-ring-inner");
    var hub = slide.querySelector(".role-orbit-hub");
    var comet = slide.querySelector(".role-orbit-comet");
    if (reducedMotion.matches) {
      gsap.set([badges, rings, hub].filter(Boolean), { clearProps: "all" });
      if (comet) gsap.set(comet, { autoAlpha: 0 });
      return tl;
    }
    if (!orbit || !hub) {
      gsap.set(badges, { opacity: 0, scale: .62 });
      tl.to(badges, { opacity: 1, scale: 1, duration: .7, stagger: .08, ease: "power3.out" }, .28);
      return tl;
    }
    // Badges fly out from the hub to their place on the ring, clockwise.
    var r = orbit.offsetWidth / 2;
    gsap.set(rings, { opacity: 0, scale: .8, transformOrigin: "50% 50%" });
    gsap.set(hub, { opacity: 0, scale: .6 });
    gsap.set(comet, { autoAlpha: 0, rotation: 0, transformOrigin: "50% 50%" });
    tl.to(rings, { opacity: 1, scale: 1, duration: .6, stagger: .1, ease: "power3.out" }, .15)
      .to(hub, { opacity: 1, scale: 1, duration: .5, ease: "back.out(1.6)" }, .25);
    Array.prototype.forEach.call(badges, function (badge, index) {
      var angle = index * Math.PI / 4;
      tl.fromTo(badge,
        { opacity: 0, scale: .4, x: -Math.sin(angle) * r, y: Math.cos(angle) * r },
        { opacity: 1, scale: 1, x: 0, y: 0, duration: .55, ease: "power3.out" },
        .45 + index * .07);
    });
    tl.to(comet, { autoAlpha: 1, duration: .3 }, 1.2);
    activeLoops.push(gsap.to(comet, { rotation: 360, duration: 16, repeat: -1, ease: "none" }));
    activeLoops.push(gsap.to(slide.querySelector(".role-orbit-ring-inner"), { rotation: -360, duration: 90, repeat: -1, ease: "none" }));
    return tl;
  }

  function animateProgram(slide) {
    var tl = revealBase(slide);
    if (!reducedMotion.matches) {
      tl.fromTo(slide.querySelectorAll(".program-node"), { opacity: 0, x: 20, scale: .9 }, { opacity: 1, x: 0, scale: 1, duration: .55, stagger: .08, ease: "power3.out" }, .35);
    }
    addOrbitLoops(slide);
    return tl;
  }

  function animateMissionPath(slide) {
    var tl = revealBase(slide);
    var badges = Array.prototype.slice.call(slide.querySelectorAll(".mission-badge"));
    badges.forEach(function (badge) { badge.classList.remove("is-complete"); });
    if (reducedMotion.matches) {
      badges.forEach(function (badge) { badge.classList.add("is-complete"); });
      return tl;
    }
    gsap.set(badges, { opacity: 0, y: 22, scale: .82 });
    tl.to(badges, { opacity: 1, y: 0, scale: 1, duration: .42, stagger: .09, ease: "power2.out" }, .3);
    badges.forEach(function (badge, index) {
      tl.call(function () { badge.classList.add("is-complete"); }, null, .55 + index * .11);
    });
    tl.fromTo(badges[badges.length - 1], { x: -2 }, { x: 0, duration: .12, keyframes: [{ x: 2 }, { x: -2 }, { x: 0 }] }, 1.43);
    addOrbitLoops(slide);
    return tl;
  }

  function animateProductFunction(slide) {
    var tl = animateOrbitSystem(slide);
    if (!reducedMotion.matches) tl.fromTo(slide.querySelectorAll(".function-planet"), { opacity: 0, scale: .65 }, { opacity: 1, scale: 1, duration: .45, stagger: .075, ease: "power3.out" }, .5);
    return tl;
  }

  function animateLeaderboard(slide) {
    var tl = revealBase(slide);
    var rows = slide.querySelectorAll(".leaderboard-row");
    var star = slide.querySelector(".leader-star");
    if (reducedMotion.matches) {
      rows.forEach(function (row) { row.querySelector("[data-score]").textContent = row.querySelector("[data-score]").dataset.score; });
      gsap.set(star, { opacity: 1 });
      return tl;
    }
    gsap.set(rows, { opacity: 0, y: 18 });
    gsap.set(star, { opacity: 0, scale: 0 });
    tl.to(rows, { opacity: 1, y: 0, duration: .42, stagger: .075, ease: "power2.out" }, .45);
    rows.forEach(function (row, index) {
      var score = row.querySelector("[data-score]");
      var end = Number(score.dataset.score);
      var state = { value: 0 };
      tl.to(state, { value: end, duration: .8, ease: "power2.out", onUpdate: function () { score.textContent = String(Math.round(state.value)); } }, .55 + index * .075);
    });
    tl.fromTo(slide.querySelectorAll(".is-podium .rank-cell"), { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: .45, stagger: .1 }, 1.15)
      .fromTo(star, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: .5, ease: "power3.out" }, 1.45);
    return tl;
  }

  function animateMeasurement(slide) {
    var tl = revealBase(slide);
    var counter = slide.querySelector("[data-count]");
    if (reducedMotion.matches) return tl;
    tl.fromTo(slide.querySelectorAll(".proof-ring"), { strokeDashoffset: 280, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 1.6, stagger: .16 }, .25)
      .fromTo(slide.querySelectorAll(".proof-node"), { opacity: 0, scale: .75 }, { opacity: 1, scale: 1, duration: .5, stagger: .1 }, .5);
    if (counter) {
      var target = Number(counter.dataset.count);
      var state = { value: 0 };
      tl.to(state, { value: target, duration: 1.2, ease: "power2.out", onUpdate: function () { counter.textContent = String(Math.round(state.value)); } }, .45);
    }
    return tl;
  }

  function animatePartnerSystem(slide) {
    var tl = animateOrbitSystem(slide);
    if (!reducedMotion.matches) tl.fromTo(slide.querySelectorAll(".activation-node"), { opacity: 0, scale: .72 }, { opacity: 1, scale: 1, duration: .5, stagger: .09 }, .5);
    return tl;
  }

  function animatePresentingProduct(slide) {
    var tl = animateOrbitSystem(slide);
    if (!reducedMotion.matches) tl.fromTo(slide.querySelector(".product-vessel"), { opacity: 0, scale: .72, filter: "blur(18px)", rotation: -2 }, { opacity: 1, scale: 1, filter: "blur(0px)", rotation: 0, duration: 1.6, ease: "power3.out" }, .2);
    return tl;
  }

  function animateSignatureProduct(slide) {
    var tl = animateOrbitSystem(slide);
    if (!reducedMotion.matches) {
      tl.fromTo(slide.querySelector(".signature-vessel"), { opacity: 0, scale: .75, filter: "blur(16px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power3.out" }, .2)
        .fromTo(slide.querySelectorAll(".signature-expression"), { opacity: 0, scale: .7 }, { opacity: 1, scale: 1, duration: .5, stagger: .09 }, .55);
    }
    return tl;
  }

  function animateContinuation(slide) {
    var tl = animateOrbitSystem(slide);
    if (!reducedMotion.matches) tl.fromTo(slide.querySelectorAll(".time-state"), { opacity: 0, scale: .72 }, { opacity: 1, scale: 1, duration: .55, stagger: .14 }, .42);
    return tl;
  }

  function animateClosing(slide) {
    var tl = revealBase(slide);
    if (!reducedMotion.matches) {
      tl.fromTo(slide.querySelector(".close-star"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: .6 }, 1)
        .fromTo(slide.querySelectorAll(".allocation-icon"), { opacity: 0, scale: .5, rotation: -12 }, { opacity: 1, scale: 1, rotation: 0, duration: .45, stagger: .06, ease: "back.out(1.8)" }, .6);
    }
    return tl;
  }

  /* --- The Creative AI slide does not decode, it answers -------------------
     Everywhere else the deck resolves out of cipher. Here the line arrives
     the way a response does: word after word, with a caret running ahead
     of it, and the community mark wiping up underneath. Same idea as the
     ASCII plate, different voice. --------------------------------------- */
  function streamWords(el) {
    var text = (el.textContent || "").trim();
    if (!text) return null;
    var words = text.split(/s+/);
    var frag = document.createDocumentFragment();
    var spans = [];
    words.forEach(function (word, index) {
      var span = document.createElement("span");
      span.className = "fr-word";
      span.textContent = word;
      frag.appendChild(span);
      spans.push(span);
      if (index < words.length - 1) frag.appendChild(document.createTextNode(" "));
    });
    var caret = document.createElement("i");
    caret.className = "fr-caret";
    caret.setAttribute("aria-hidden", "true");
    frag.appendChild(caret);
    el.textContent = "";
    el.appendChild(frag);
    return { spans: spans, caret: caret };
  }

  function animateCreativeAIStream(slide) {
    var tl = revealBase(slide);
    if (reducedMotion.matches) return tl;

    var line = slide.querySelector(".creative-ai-copy h2");
    var stream = line && streamWords(line);
    if (stream) {
      gsap.set(stream.spans, { opacity: 0, filter: "blur(7px)" });
      gsap.set(stream.caret, { autoAlpha: 1 });
      var runtimeOfLine = stream.spans.length * .052;
      tl.to(stream.spans, { opacity: 1, filter: "blur(0px)", duration: .3, stagger: .052, ease: "power2.out" }, .22)
        .to(stream.caret, { autoAlpha: 0, duration: .45, ease: "power1.out" }, .22 + runtimeOfLine + .45);
    }

    var badge = slide.querySelector(".cc-badge");
    if (badge) {
      tl.fromTo(badge,
        { clipPath: "inset(100% 0% 0% 0%)", scale: .95, opacity: .2 },
        { clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1, duration: 1.15, ease: "power3.out" }, .3);
    }

    tl.fromTo(slide.querySelectorAll(".creative-ai-marker"),
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: .4, stagger: .07, ease: "power2.out" }, .95);
    return tl;
  }

  function animateBusinessJourney(slide) {
    var tl = revealBase(slide);
    var stages = Array.prototype.slice.call(slide.querySelectorAll(".journey-stage"));
    var links = Array.prototype.slice.call(slide.querySelectorAll(".journey-link svg"));
    var geometry = slide.querySelectorAll(".journey-stage svg path, .journey-stage svg rect, .journey-stage svg circle, .journey-stage svg ellipse");

    links.forEach(function (svg) {
      if (svg.querySelector(".journey-packet")) return;
      var packet = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      packet.setAttribute("class", "journey-packet");
      packet.setAttribute("cx", "8");
      packet.setAttribute("cy", "15");
      packet.setAttribute("r", "4");
      packet.setAttribute("fill", "#FFFFFF");
      svg.appendChild(packet);
    });

    if (reducedMotion.matches) {
      gsap.set(geometry, { clearProps: "all" });
      gsap.set(slide.querySelectorAll(".journey-stage > svg, .journey-stage > span"), { clearProps: "all" });
      gsap.set(slide.querySelectorAll(".journey-packet"), { autoAlpha: 0 });
      return tl;
    }

    // Plays once: each stage draws in, then its line of text follows.
    var story = gsap.timeline({ defaults: { ease: "power2.out" } });
    var icons = slide.querySelectorAll(".journey-stage > svg");
    var texts = slide.querySelectorAll(".journey-stage > span");
    var packets = slide.querySelectorAll(".journey-packet");
    story.set(icons, { opacity: .3, scale: 1, transformOrigin: "50% 50%" }, 0);
    story.set(texts, { autoAlpha: 0, y: 14 }, 0);
    story.set(packets, { autoAlpha: 0, x: 0 }, 0);

    stages.forEach(function (stage, index) {
      var start = index * 1.05;
      var icon = stage.querySelector("svg");
      var text = stage.querySelector("span");
      var shapes = icon.querySelectorAll("path, rect, circle, ellipse");
      story.to(icon, { opacity: 1, duration: .25 }, start);
      shapes.forEach(function (shape, shapeIndex) {
        if (shape.getAttribute("stroke") === "none") return;
        if (shape.classList.contains("idea-race-track")) return;
        var length = shape.getTotalLength();
        story.fromTo(shape,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: .5, ease: "power1.inOut" },
          start + Math.min(shapeIndex * .03, .22));
      });
      story.fromTo(icon, { scale: .94 }, { scale: 1, duration: .5, ease: "back.out(1.3)" }, start);

      if (index === 0) {
        story.fromTo(icon.querySelectorAll("rect"), { y: 12, opacity: .2 }, { y: 0, opacity: 1, duration: .35, stagger: .07 }, start + .1);
      } else if (index === 1) {
        // Four competitors trace separate paths before the leader reaches the finish.
        icon.querySelectorAll(".idea-race-track").forEach(function (track, traderIndex) {
          var length = track.getTotalLength();
          story.fromTo(track,
            { strokeDasharray: length, strokeDashoffset: length },
            { strokeDashoffset: 0, duration: .85 + traderIndex * .12, ease: "none" }, start + .1);
        });
        story.fromTo(icon.querySelector("circle"), { scale: 0, transformOrigin: "50% 50%" },
          { scale: 1, duration: .35, ease: "back.out(1.6)" }, start + .95);
      } else {
        story.fromTo(icon.querySelectorAll("ellipse"), { y: 12, opacity: .3 }, { y: 0, opacity: 1, duration: .35, stagger: .1 }, start + .12);
        story.fromTo(icon.querySelector(".idea-chain-link"), { opacity: .2 },
          { opacity: 1, duration: .3, repeat: 2, yoyo: true }, start + .35);
      }

      if (text) story.to(text, { autoAlpha: 1, y: 0, duration: .45 }, start + .35);

      if (links[index]) {
        var packet = links[index].querySelector(".journey-packet");
        story.set(packet, { x: 0, autoAlpha: 1 }, start + .7);
        story.to(packet, { x: 80, duration: .35, ease: "power1.inOut" }, start + .7);
        story.to(packet, { autoAlpha: 0, duration: .1 }, start + 1.05);
      }
    });
    tl.add(story, .3);
    return tl;
  }

  function animateTournamentRace(slide) {
    var tl = revealBase(slide);
    var x0 = 40, x1 = 960, dsqX = 600;
    var lines = Array.prototype.slice.call(slide.querySelectorAll(".race-line"));
    var heads = slide.querySelectorAll(".race-head");
    var rows = Array.prototype.slice.call(slide.querySelectorAll(".race-row"));
    var phases = Array.prototype.slice.call(slide.querySelectorAll(".race-phases span"));
    var clip = slide.querySelector(".race-clip-rect");
    var cursor = slide.querySelector(".race-cursor");
    var dsqMark = slide.querySelector(".race-dsq-mark");
    var winMark = slide.querySelector(".race-win-mark");
    var rules = slide.querySelectorAll(".race-rule");
    var tracks = lines.map(function (line) { return JSON.parse(line.getAttribute("data-pts")); });

    function yAt(pts, x) {
      if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
      for (var i = 1; i < pts.length; i++) {
        if (x <= pts[i][0]) {
          var a = pts[i - 1], b = pts[i], k = (x - a[0]) / (b[0] - a[0]);
          return a[1] + (b[1] - a[1]) * k;
        }
      }
      return pts[0][1];
    }
    // 170 is the shared start; illustrative scale of 0.27% per plot unit.
    function pnl(y) { var v = (170 - y) * .27; return (v >= 0 ? "+" : String.fromCharCode(8722)) + Math.abs(v).toFixed(1) + "%"; }

    function render(p) {
      var x = x0 + (x1 - x0) * p;
      clip.setAttribute("width", String(x));
      cursor.setAttribute("transform", "translate(" + x + " 0)");
      cursor.style.opacity = p >= 1 ? "0" : ".8";
      tracks.forEach(function (pts, i) {
        var lastX = pts[pts.length - 1][0];
        var hx = Math.min(x, lastX);
        heads[i].setAttribute("cx", String(hx));
        heads[i].setAttribute("cy", String(yAt(pts, hx)));
        heads[i].style.opacity = lastX < x1 && x >= lastX ? "0" : "1";
        var row = rows[i];
        var dsq = lastX < x1 && x >= lastX;
        row.classList.toggle("is-dsq", dsq);
        row.querySelector(".race-pnl").textContent = dsq ? String.fromCharCode(8722) + "100%" : pnl(yAt(pts, hx));
        var rank = row.querySelector(".race-rank");
        rank.textContent = p >= 1 || dsq ? rank.getAttribute("data-final") : String.fromCharCode(8212);
        row.classList.toggle("is-winner", p >= 1 && rank.getAttribute("data-final") === "1");
      });
      phases.forEach(function (ph) { ph.classList.toggle("is-on", x >= Number(ph.getAttribute("data-x")) - 1); });
    }

    var race = { p: 0 };
    render(0);
    gsap.set([dsqMark, winMark], { opacity: 0, scale: 0, transformOrigin: "50% 50%" });
    if (reducedMotion.matches) {
      render(1);
      gsap.set([dsqMark, winMark], { opacity: 1, scale: 1 });
      return tl;
    }
    tl.fromTo(slide.querySelectorAll(".race-row"), { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: .4, stagger: .07, ease: "power2.out" }, .35)
      .fromTo(rules, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .45, stagger: .1, ease: "power2.out" }, .5)
      .to(race, { p: 1, duration: 4.2, ease: "none", onUpdate: function () { render(race.p); } }, .7)
      .to(dsqMark, { opacity: 1, scale: 1, duration: .35, ease: "back.out(2.2)" }, .7 + 4.2 * (dsqX - x0) / (x1 - x0))
      .fromTo(rows[3], { x: -6 }, { x: 0, duration: .3, keyframes: [{ x: 6 }, { x: -4 }, { x: 0 }] }, .7 + 4.2 * (dsqX - x0) / (x1 - x0))
      .to(winMark, { opacity: 1, scale: 1, duration: .45, ease: "back.out(2.2)" }, 4.9)
      .fromTo(rows[0], { scale: 1 }, { scale: 1.03, duration: .2, yoyo: true, repeat: 1, ease: "power1.inOut" }, 4.9);
    return tl;
  }

  // Slide 10: a gold arc runs the workshop loop once, lighting each step and
  // narrating it in the side panel. Hover or focus any step to read it again.
  function animateWorkshopLoop(slide) {
    var tl = revealBase(slide);
    var steps = Array.prototype.slice.call(slide.querySelectorAll(".reward-step"));
    // Every stop runs in sequence and the arc closes the full circle back to
    // the first step, once. It never repeats.
    var loop = steps;
    var fill = slide.querySelector(".loop-arc-fill");
    var comet = slide.querySelector(".loop-comet");
    var hub = slide.querySelector(".reward-cycle-hub");
    var inner = slide.querySelector(".loop-now-inner");
    var stepEl = slide.querySelector(".loop-now-step");
    var titleEl = slide.querySelector(".loop-now-title");
    var copyEl = slide.querySelector(".loop-now-copy");
    var listEl = slide.querySelector(".loop-now-list");
    var per = .55;

    function show(index, quiet) {
      var step = steps[index];
      if (!step) return;
      var concept = localizedConcept(step.getAttribute("data-concept-id"));
      if (!concept) return;
      slide.setAttribute("data-loop-index", String(index));
      steps.forEach(function (s, i) { s.classList.toggle("is-current", i === index); });
      stepEl.textContent = String(index + 1).padStart(2, "0") + " / " + String(steps.length).padStart(2, "0");
      titleEl.textContent = concept.title;
      copyEl.textContent = concept.summary;
      listEl.innerHTML = "";
      (concept.details || []).forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        listEl.appendChild(li);
      });
      if (!quiet && !reducedMotion.matches) gsap.fromTo(inner, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .3, ease: "power2.out", overwrite: true });
    }

    if (!slide.hasAttribute("data-loop-bound")) {
      slide.setAttribute("data-loop-bound", "");
      steps.forEach(function (step, index) {
        step.addEventListener("mouseenter", function () { show(index); });
        step.addEventListener("focus", function () { show(index); });
      });
      window.addEventListener("axis:languagechange", function () {
        var index = Number(slide.getAttribute("data-loop-index"));
        if (!isNaN(index)) show(index, true);
      });
    }

    steps.forEach(function (s) { s.classList.remove("is-lit", "is-current"); });
    show(0, true);

    if (reducedMotion.matches) {
      steps.forEach(function (s) { s.classList.add("is-lit"); });
      gsap.set(fill, { strokeDashoffset: 0 });
      gsap.set(comet, { autoAlpha: 0 });
      return tl;
    }

    gsap.set(fill, { strokeDashoffset: 100 });
    gsap.set(comet, { autoAlpha: 0, rotation: 0, transformOrigin: "50% 50%" });
    tl.fromTo(steps, { autoAlpha: 0, scale: .6 }, { autoAlpha: 1, scale: 1, duration: .4, stagger: .05, ease: "back.out(1.7)" }, .2)
      .fromTo(hub, { scale: .85, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .5, ease: "back.out(1.6)" }, .2)
      .fromTo(inner, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: .45, ease: "power2.out" }, .45)
      .set(comet, { autoAlpha: 1 }, .9)
      .to(fill, { strokeDashoffset: 0, duration: loop.length * per, ease: "none" }, .9)
      .to(comet, { rotation: 360, duration: loop.length * per, ease: "none" }, .9);
    loop.forEach(function (step, index) {
      var at = .9 + index * per;
      tl.call(function () { step.classList.add("is-lit"); show(index); }, null, at)
        .fromTo(step.querySelector(".scn-disc"), { scale: 1 }, { scale: 1.2, duration: .16, yoyo: true, repeat: 1, ease: "power2.out" }, at);
    });
    // The arc arrives back at the first step: it lights again and the loop is closed.
    var end = .9 + loop.length * per;
    tl.call(function () { show(0); }, null, end)
      .fromTo(steps[0].querySelector(".scn-disc"), { scale: 1 }, { scale: 1.2, duration: .16, yoyo: true, repeat: 1, ease: "power2.out" }, end)
      .to(comet, { autoAlpha: 0, duration: .4 }, end + .2)
      .fromTo(hub, { boxShadow: "0 0 0 0 rgba(201,160,91,0)" }, { boxShadow: "0 0 70px 6px rgba(201,160,91,.35)", duration: .5, yoyo: true, repeat: 1, ease: "power2.out" }, end + .1);
    return tl;
  }

  function animateStructured(slide) {
    var tl = revealBase(slide);
    if (reducedMotion.matches) return tl;
    var targets = slide.querySelectorAll(".format-group:not([data-decode]), .format-item, .system-cycle-node, .phase-card:not([data-decode]), .component-row, .component-call, .reward-step, .deliverable-item, .budget-cell, .budget-explain, .offer-item");
    tl.fromTo(targets, { autoAlpha: 0, y: 18, scale: .975 }, { autoAlpha: 1, y: 0, scale: 1, duration: .38, stagger: .025, ease: "power2.out" }, .2);
    addOrbitLoops(slide);
    return tl;
  }


  function syncGallery() {
    var frame = document.querySelector("[data-gallery-frame]");
    if (!frame || !frame.contentWindow || !galleryHost) return;
    var slide = galleryHost.closest(".fr-slide");
    var active = !!slide && slide.classList.contains("is-active");
    document.body.classList.toggle("dome-backdrop", active);
    galleryHost.classList.toggle("is-gallery-ready", active && frame.dataset.ready === "true");
    frame.style.position = "fixed";
    frame.style.left = "0";
    if (!active) galleryViewerOpen = false;
    frame.style.top = "0";
    frame.style.width = "100vw";
    frame.style.height = "100dvh";
    frame.style.border = "0";
    frame.style.zIndex = galleryViewerOpen ? "180" : "0";
    frame.style.background = "white";
    frame.style.display = active ? "block" : "none";
    if (!active) frame.dataset.ready = "false";
    frame.style.opacity = active && frame.dataset.ready === "true" ? "1" : "0";
    frame.style.pointerEvents = active && frame.dataset.ready === "true" ? "auto" : "none";
    frame.contentWindow.postMessage({ type: "axis:gallery-visibility", active: active, scale: 1 }, window.location.origin);
    frame.contentWindow.postMessage({ type: "axis:language", language: currentLanguage() }, window.location.origin);
  }

  function animatePitch(slide) {
    var tl = revealBase(slide);
    var shapes = Array.prototype.slice.call(slide.querySelectorAll(".pitch-icon-svg path, .pitch-icon-svg rect, .pitch-icon-svg circle, .pitch-icon-svg ellipse"));
    shapes = shapes.filter(function (shape) { return typeof shape.getTotalLength === "function"; });
    if (reducedMotion.matches) {
      gsap.set(shapes, { clearProps: "strokeDasharray,strokeDashoffset,opacity,transform" });
      gsap.set(slide.querySelectorAll(".room-node, .room-roles > span, .challenge-signals > span, .pitch-arrow"), { clearProps: "opacity,transform" });
      return tl;
    }
    tl.fromTo(shapes,
      { strokeDasharray: function (i, shape) { return Math.max(1, shape.getTotalLength()); }, strokeDashoffset: function (i, shape) { return Math.max(1, shape.getTotalLength()); } },
      { strokeDashoffset: 0, duration: .85, stagger: .012, ease: "power2.inOut" }, .18);
    tl.fromTo(slide.querySelectorAll(".room-node"), { opacity: 0, scale: .85, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: .6, stagger: .11, ease: "back.out(1.2)" }, .45);
    tl.fromTo(slide.querySelectorAll(".room-roles > span, .challenge-signals > span"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4, stagger: .06, ease: "power2.out" }, .5);
    slide.querySelectorAll(".pitch-arrow").forEach(function (arrow, index) {
      activeLoops.push(gsap.fromTo(arrow, { x: -8, opacity: .35 }, { x: 8, opacity: 1, duration: 1.1, delay: index * .3, repeat: -1, yoyo: true, ease: "sine.inOut" }));
    });
    addOrbitLoops(slide);
    return tl;
  }

  var scenes = {
    "pitch-immersive": animatePitch,
    cover: animateCover,
    "orbit-system": animateOrbitSystem,
    "idea-frost": animateIdeaFrost,
    "event-map": animateEventMap,
    badges: animateBadges,
    program: animateProgram,
    "mission-path": animateMissionPath,
    "product-function": animateProductFunction,
    leaderboard: animateLeaderboard,
    measurement: animateMeasurement,
    "partner-system": animatePartnerSystem,
    "presenting-product": animatePresentingProduct,
    "creative-ai-stream": animateCreativeAIStream,
    "signature-product": animateSignatureProduct,
    continuation: animateContinuation,
    closing: animateClosing,
    structured: animateStructured,
    "business-journey": animateBusinessJourney,
    "tournament-race": animateTournamentRace,
    "workshop-loop": animateWorkshopLoop,
  };

  function enterSlide(slide) {
    stopScene();
    var scene = scenes[slide.dataset.scene] || revealBase;
    activeTimeline = scene(slide);
    syncGallery();
  }

  // Native dialog keeps photo viewing inside the deck and restores focus on close.
  var photoDialog = document.createElement("dialog");
  photoDialog.className = "club-photo-dialog";
  photoDialog.setAttribute("aria-label", "Enlarged event photograph");
  var photoClose = document.createElement("button");
  photoClose.className = "club-photo-close";
  photoClose.type = "button";
  photoClose.textContent = "\u00d7";
  photoClose.setAttribute("aria-label", "Close photograph");
  var photoImage = document.createElement("img");
  photoImage.crossOrigin = "anonymous";
  var photoReveal = null;
  photoDialog.appendChild(photoClose);
  photoDialog.appendChild(photoImage);
  document.body.appendChild(photoDialog);
  photoClose.addEventListener("click", function () { photoDialog.close(); });
  photoDialog.addEventListener("click", function (event) {
    if (event.target === photoDialog || event.target === photoImage) photoDialog.close();
  });
  photoDialog.addEventListener("keydown", function (event) { event.stopPropagation(); });
  document.querySelectorAll("[data-photo-zoom]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      photoImage.src = link.href;
      photoImage.alt = link.querySelector("img").alt;
      if (link.closest(".pitch-photo-rail, .dome-fallback") && galleryFrame && galleryFrame.dataset.ready === "true") {
        galleryFrame.contentWindow.postMessage({ type: "axis:gallery-open", src: link.href }, window.location.origin);
        return;
      }
      photoDialog.showModal();
      if (!reducedMotion.matches) {
        if (photoReveal) photoReveal.kill();
        photoReveal = gsap.timeline();
        decodeInto(photoDialog, photoReveal, 0, .55);
        photoImage.addEventListener("load", function () {
          if (!photoDialog.open) return;
          if (photoReveal) photoReveal.kill();
          photoReveal = gsap.timeline();
          decodeInto(photoDialog, photoReveal, 0, .55);
        }, { once: true });
      }
    });
  });

  photoDialog.addEventListener("close", function () {
    if (photoReveal) photoReveal.kill();
    photoDialog.querySelectorAll(".fr-decode").forEach(function (canvas) { canvas.style.opacity = "0"; });
  });

  function updateChrome() {
    var total = slides.length;
    var folio = slides[currentIndex].querySelector(".fr-coordinate > span:first-child");
    if (folio) folio.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + total;
    counterCurrent.textContent = String(currentIndex + 1).padStart(2, "0");
    counterTotal.textContent = String(total).padStart(2, "0");
    progress.style.width = ((currentIndex + 1) / total * 100) + "%";
    prevButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === total - 1;
    dots.querySelectorAll("button").forEach(function (button, index) { button.classList.toggle("is-active", index === currentIndex); });
  }

  function go(nextIndex) {
    if (transitioning || nextIndex < 0 || nextIndex >= slides.length || nextIndex === currentIndex) return;
    transitioning = true;
    stopScene();
    var from = slides[currentIndex];
    var to = slides[nextIndex];
    currentIndex = nextIndex;
    updateChrome();
    from.classList.remove("is-active");
    to.classList.add("is-active");
    gsap.set([from, to], { clearProps: "opacity,transform" });
    transitioning = false;
    enterSlide(to);
  }

  function previous() { go(currentIndex - 1); }
  function next() { go(currentIndex + 1); }

  function buildDots() {
    dots.innerHTML = "";
    slides.forEach(function (slide, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Go to slide " + (index + 1) + ": " + slide.dataset.label);
      button.addEventListener("click", function () { go(index); });
      dots.appendChild(button);
    });
  }

  buildLeaderboard();


  buildDots();
  document.querySelectorAll("[data-replay]").forEach(function (button) {
    button.addEventListener("click", function () { enterSlide(slides[currentIndex]); });
  });
  var roomDialog = document.getElementById("room-detail-dialog");
  if (roomDialog) {
    document.body.appendChild(roomDialog);
    roomDialog.querySelector("[data-room-close]").addEventListener("click", function () { roomDialog.close(); });
    roomDialog.addEventListener("click", function (event) { if (event.target === roomDialog) roomDialog.close(); });
    roomDialog.addEventListener("keydown", function (event) { event.stopPropagation(); });
    document.querySelectorAll("[data-room-detail]").forEach(function (button) {
      button.addEventListener("click", function () {
        roomDialog.querySelector("#room-detail-title").textContent = button.querySelector("strong").textContent;
        roomDialog.querySelector("#room-detail-copy").textContent = button.querySelector(".room-detail-copy").textContent;
        roomDialog.showModal();
      });
    });
  }
  var galleryFrame = document.querySelector("[data-gallery-frame]");
  var galleryHost = galleryFrame && galleryFrame.parentElement;
  var galleryViewerOpen = false;
  if (galleryFrame) {
    galleryFrame.addEventListener("load", syncGallery);
    document.body.appendChild(galleryFrame);
  }
  window.addEventListener("axis:languagechange", function () {
    if (roomDialog && roomDialog.open) roomDialog.close();
    syncGallery();
  });
  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin) return;
    var frame = document.querySelector("[data-gallery-frame]");
    if (!frame || event.source !== frame.contentWindow) return;
    var data = event.data || {};
    if (data.type === "axis:gallery-viewer") { galleryViewerOpen = data.open === true; syncGallery(); }
    if (data.type === "axis:gallery-ready") syncGallery();
    if (data.type === "axis:gallery-rendered") { frame.dataset.ready = "true"; syncGallery(); }
    if (data.type === "axis:gallery-navigate") {
      if (data.direction === 1) next();
      else if (data.direction === -1) previous();
    }
  });
  reducedMotion.addEventListener("change", function () { enterSlide(slides[currentIndex]); });
  document.querySelectorAll("[data-artist-id]").forEach(function (button) {
    button.addEventListener("click", function () { openArtistModal(button.dataset.artistId, button); });
  });
  refreshArtistLanguage();
  window.addEventListener("axis:languagechange", refreshArtistLanguage);
  window.addEventListener("axis:languagechange", refreshConceptLanguage);
  document.querySelectorAll("[data-concept-id]").forEach(function (button) {
    button.addEventListener("click", function () { openConceptModal(button.dataset.conceptId, button); });
  });
  if (artistModal) {
    artistModal.querySelectorAll("[data-artist-modal-close]").forEach(function (button) {
      button.addEventListener("click", closeArtistModal);
    });
    artistModal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeArtistModal();
      } else if (event.key === "Tab") {
        event.stopPropagation();
        trapModalFocus(artistModal, event);
      }
    });
  }
  if (conceptModal) {
    conceptModal.querySelectorAll("[data-concept-modal-close]").forEach(function (button) {
      button.addEventListener("click", closeConceptModal);
    });
    conceptModal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeConceptModal();
      } else if (event.key === "Tab") {
        event.stopPropagation();
        trapModalFocus(conceptModal, event);
      }
    });
  }
  allSlides.forEach(function (slide) { slide.classList.remove("is-active"); });
  if (slides[0]) slides[0].classList.add("is-active");
  /* --- Opening curtain: the deck arrives encrypted and decodes once the
     visitor has chosen a language in the host page. --- */
  var curtain = null, curtainCtx = null, curtainModel = null, curtainSpent = false;

  function curtainSource() {
    return document.querySelector(".fr-cover .cover-poster img");
  }

  function buildCurtain() {
    if (curtainSpent) return;
    if (!window.innerWidth || !window.innerHeight) return;
    if (!curtain) {
      curtain = document.createElement("canvas");
      curtain.id = "fr-curtain";
      curtain.setAttribute("aria-hidden", "true");
      document.body.appendChild(curtain);
      curtainCtx = curtain.getContext("2d");
    }
    var w = window.innerWidth, h = window.innerHeight;
    curtain.width = w;
    curtain.height = h;
    var source = curtainSource();
    var hint = w >= 900 ? 13 : 10;
    curtainModel = (source && buildAsciiModel(curtain, source, w, h, hint)) || buildAsciiField(curtain, w, h, hint);
    paintDecode(curtainCtx, curtainModel, 0);
  }

  function dropCurtain() {
    if (curtain) curtain.remove();
    curtain = null;
    curtainCtx = null;
    curtainModel = null;
  }

  function revealCurtain() {
    if (curtainSpent) return;
    curtainSpent = true;
    if (!curtain || !curtainModel || reducedMotion.matches) {
      dropCurtain();
      enterSlide(slides[currentIndex]);
      return;
    }
    var scan = { progress: 0 };
    var ctx = curtainCtx, model = curtainModel;
    gsap.to(scan, {
      progress: 1,
      duration: .65,
      ease: "power2.inOut",
      onUpdate: function () { paintDecode(ctx, model, scan.progress); },
      onComplete: dropCurtain,
    });
    // The deck itself thaws as the frontier passes, the way the idea plate does.
    gsap.set(stage, { filter: "blur(6px) saturate(.7) brightness(1.05)" });
    gsap.to(stage, {
      filter: "blur(0px) saturate(1) brightness(1) contrast(1)",
      duration: .6,
      ease: "power2.inOut",
      onComplete: function () { stage.style.filter = ""; },
    });
    gsap.delayedCall(.15, function () { enterSlide(slides[currentIndex]); });
  }

  updateChrome();
  fit();
  syncGallery();

  var embedded = !!(window.parent && window.parent !== window);
  if (embedded) {
    var source = curtainSource();
    if (source && !(source.complete && source.naturalWidth)) {
      source.addEventListener("load", buildCurtain, { once: true });
      source.addEventListener("error", buildCurtain, { once: true });
    }
    buildCurtain();
    /* Only strand-proofing: a host that never speaks up gets the reveal anyway.
       A host that claims the gate cancels it, so the sweep waits for the visitor
       however long they take to choose. */
    var failsafe = window.setTimeout(revealCurtain, 9000);
    window.addEventListener("message", function (event) {
      if (event.origin !== window.location.origin) return;
      var type = (event.data || {}).type;
      if (type === "axis:gate") window.clearTimeout(failsafe);
      else if (type === "axis:reveal") revealCurtain();
    });
  } else {
    curtainSpent = true;
    enterSlide(slides[0]);
  }

  window.addEventListener("resize", function () { fit(); if (!curtainSpent) buildCurtain(); });
  reducedMotion.addEventListener("change", function () { enterSlide(slides[currentIndex]); });
  prevButton.addEventListener("click", previous);
  nextButton.addEventListener("click", next);
  document.addEventListener("keydown", function (event) {
    if (modalIsOpen()) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (conceptModal && conceptModal.classList.contains("is-open")) closeConceptModal();
        else closeArtistModal();
      } else if (event.key === "Tab") {
        if (conceptModal && conceptModal.classList.contains("is-open")) trapModalFocus(conceptModal, event);
        else trapModalFocus(artistModal, event);
      } else if (["ArrowRight", "ArrowLeft", "PageDown", "PageUp", " ", "Home", "End"].indexOf(event.key) !== -1) {
        event.preventDefault();
      }
      return;
    }
    if (["ArrowRight", "PageDown", " "].indexOf(event.key) !== -1) { event.preventDefault(); next(); }
    if (["ArrowLeft", "PageUp"].indexOf(event.key) !== -1) { event.preventDefault(); previous(); }
    if (event.key === "Home") go(0);
    if (event.key === "End") go(slides.length - 1);
  });
  viewport.addEventListener("wheel", function (event) {
    if (modalIsOpen()) return;
    if (wheelLocked || Math.abs(event.deltaY) < 18) return;
    wheelLocked = true;
    event.deltaY > 0 ? next() : previous();
    window.setTimeout(function () { wheelLocked = false; }, 650);
  }, { passive: true });
  viewport.addEventListener("touchstart", function (event) {
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });
  viewport.addEventListener("touchend", function (event) {
    if (modalIsOpen()) return;
    var dx = event.changedTouches[0].clientX - touchStartX;
    var dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 44) return;
    if (Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : previous();
    else dy < 0 ? next() : previous();
  }, { passive: true });

  window.__aiCreativeClubDeck = {
    getCurrentIndex: function () { return currentIndex; },
    getSlideCount: function () { return slides.length; },
    go: go,
    next: next,
    previous: previous,
    replay: function () { enterSlide(slides[currentIndex]); },
  };
})();
