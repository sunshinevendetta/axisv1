function groveMediaUrl(key) {
  var urls = {
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/intervene.png": "https://api.grove.storage/8e0934bb2dfc7f0747fb6ebb8e7682a10f330d8d092dda8ccc5d750ebdfce027",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/intervene.svg": "https://api.grove.storage/89256c0863dc2e5004e46d1cf85b551cebed878961df5edc0bdd11f725200f1a",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/check-in.png": "https://api.grove.storage/2b5c4b2e3b8b8bad1e2707bc36b539c06162e754173d8a32efb6151666ed0adb",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/check-in.svg": "https://api.grove.storage/4ddd6b117913635987103fad1b8107051739e60b8fdf7407dd880c0e8cfa52e1",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/complete.png": "https://api.grove.storage/56ad61f3bfc1aa351e9ce22fd3f96c6c437488cc8c3443fd31e7a9831bd91f93",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/complete.svg": "https://api.grove.storage/f8c2cb43ef2de8215c4c4929a04432733ef0dd4fef5369827c72564ccdd356d1",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/collect.png": "https://api.grove.storage/5bc5eca77a117d9c423fcdc67623c05c8d73073c7694934febf749f15233a5a4",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/collect.svg": "https://api.grove.storage/3580146973d8aae3fc0a1195435538787554d8c22075636dd23f24e03ff2fc68",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/connect.png": "https://api.grove.storage/349afb0fc966dcc966eb55beaa2ebf9c832c9014e357d09f9b7b4e806c5e319b",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/connect.svg": "https://api.grove.storage/796a3e049e3a24376810330851fbf5e677a24f5a646ca9bb3e9e54d64d734290",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/create.png": "https://api.grove.storage/b2558f7498eaf9791988397d109e4874a50a767ab2fb84eb56f9c8bdca74049e",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/create.svg": "https://api.grove.storage/3bf9714c8f7edf99f95b4bf6c94055ac90be83e912d7b495a9bb36f280de42a1",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/stream.png": "https://api.grove.storage/4242e205448241632988332b5ccbe3539acfb9c4cd24c53bb82f5aa34870d59b",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/stream.svg": "https://api.grove.storage/b650a52839fcb7f8dd621291c447b8c91c7b5e9399d2c9a8e0facea2121946e4",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/collector.png": "https://api.grove.storage/5626111801b355c1984e8378d438f6d09a8ac3a72563460e961309a32ac258e3",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/collector.svg": "https://api.grove.storage/69701a423dc2efebbe8726d60695fedfd106b5314b78cb9e069b9f2277d655c2",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/operator.png": "https://api.grove.storage/15611c2763e9d1b099424e3c1a42ea819709983a905cbc79302e0b9eaf7b4be2",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/operator.svg": "https://api.grove.storage/0d25c9226a8ccc4f600a2aacb250e3b72883560caf1c9b2c29c5f2930e9ca80e",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-black.png": "https://api.grove.storage/f092748720fc54e3f432085cd227721b391058fd84b16479cba5677aa3877fd8",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-ivory.png": "https://api.grove.storage/0fa9121458799884379b6d4a97356a806c275a0122e7a97d9d3c4693c81c9ff9",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-white.png": "https://api.grove.storage/9ca75239905fdaf47120ba031064045374d9333a2a642a0cd563852d42048c94",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/social/square-mission.png": "https://api.grove.storage/436d3ed6da819f9b09a05bf22bb968768ec498af937b4fe792c0a236805beb32",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/vote.png": "https://api.grove.storage/a88a652489c141c9b817a93d2b512ce00e384e0293231af54f0741761608e653",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/vote.svg": "https://api.grove.storage/034ea21d1b7611a20c39e9a93c746c3288e78cd1e4a750f7d00d183a8df28f34",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/creator.png": "https://api.grove.storage/c2afd902b2465b7d51cc4d9e32e7023a9f8ab7274eff58fa2592ebf49a72fa3b",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/creator.svg": "https://api.grove.storage/10d44b3d4b7b82b4a7c0abaea028c2985f09e0b450aeac63f7bc92bb3a4a02d4",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/partner.png": "https://api.grove.storage/faf58365dfc7efc3b83f97f8bd2b873c6dcd492fb2cbd1564bce7971e6b653b0",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/partner.svg": "https://api.grove.storage/28f01020f1c918683015f715754b8abb5e7ee9390ab4a42a057104a74dcd6001",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-gold.png": "https://api.grove.storage/5eb37f90293b746c658a7251f90cea235a9be6ed8dc461a198962b8a225e70eb",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-navy.png": "https://api.grove.storage/37bd34fc126902dcf588aa58d189e6ec5be778d4bbaba0bbb55759d0806fd4e6",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-sage.png": "https://api.grove.storage/b41251481ccd86b6b560249a948c4e77c450b1aa0f34927334322de1c9cd4e83",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/artist.png": "https://api.grove.storage/2d3b2a619c0a0e41473167379800234ef2eea976041c6230a3895cb49cb3e203",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/artist.svg": "https://api.grove.storage/a1a1b5860a8861580bf739eb4948ce9da39a55e87eb2f40294ba862733362632",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/social/story-master.png": "https://api.grove.storage/02ca236c55a5e6b181bbeff23513fe1ec064800c6e98822ac838318684b83303",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/social/stream-cover.png": "https://api.grove.storage/addce33136d4a8fa57384dce933aea3e1f08d9f697f75114fc5bd5eb93fe9835",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/agent.png": "https://api.grove.storage/2f831ee8b2474bea708196f7f135d6303a2baee4040612215d94e40365516f04",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/agent.svg": "https://api.grove.storage/424c5a1eb75759683d5813879abed478cc5ae55ead6c734edf89d28ba81586a1",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/guest.png": "https://api.grove.storage/0b16ceca0c10a3f949e46b0d155a4b809338372526aff26392fb132415d63c9d",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/guest.svg": "https://api.grove.storage/accfc02b52ed155d44a90e0ccf39311c09505c11814e7f8b84988382014a70aa",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/press.png": "https://api.grove.storage/02e29f6fa67d2ca885e6d821dcfbc5e175168af2271ed92faba2f6a038a4775d",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/press.svg": "https://api.grove.storage/e6b4d458fb894f926d6075c4b8795f7967b4655342892c6f25ac8d88297db890",
  "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets/social/feed-artist.png": "https://api.grove.storage/db501904177c666932c89d0ed9001843d95419b5ca0f7d22b62a3641fd63d166",
  "/aicreativeclub/past-events/event-01.webp": "https://api.grove.storage/5f457e87af541cdca24ea7ec1783be78a43f65274d56b1686f2755ab4e30c5f1",
  "/aicreativeclub/past-events/event-02.webp": "https://api.grove.storage/261201329e890d25800d2fab949687b9088f61026b29c825154c45af4cf2d89e",
  "/aicreativeclub/past-events/event-03.webp": "https://api.grove.storage/3ce3c9b96da927608669d492e076f908e4d045eec678c56b668a4a1ec239655c",
  "/aicreativeclub/past-events/event-04.webp": "https://api.grove.storage/9031efc039d7c82a6efac056a80f7ea7f659d36cf39a0fa859a58b7b950702c9",
  "/aicreativeclub/past-events/event-05.webp": "https://api.grove.storage/0960a676cb6b980f632b24f67142490da49c07036752d863a5a2e519bc787a0c",
  "/aicreativeclub/past-events/event-06.webp": "https://api.grove.storage/2ff621bebda03990dbe5af1065b28c2b127d68ed3a2f810501fa9b2924b10464",
  "/aicreativeclub/past-events/event-07.webp": "https://api.grove.storage/9cbd0d7ac2e65a5ee193666257985791fa2139c845c45253eaab89d0e10bcb4d",
  "/aicreativeclub/past-events/event-08.webp": "https://api.grove.storage/6eab2f1dae2b1e73faa7c1c494589cf15459efe1115e68f629e5b2ad644e1015",
  "/aicreativeclub/past-events/event-09.webp": "https://api.grove.storage/ffb3f181ac5401d1ce566b35e9511f3f39e46f8c47e016ed9b3dd90c8207eaeb",
  "/aicreativeclub/past-events/event-10.webp": "https://api.grove.storage/149d1281b77d0b4e6d61e2f311b9e1f296105c652246a804c2de0ea8d644af9f"
};
  if (!urls[key]) throw new Error("Unknown Grove media: " + key);
  return urls[key];
}
(function () {
  "use strict";

  var circuit = window.NEO_RENAISSANCE;
  var root = "/neorenaissanceextended/brand-assets/axis_neo_renaissance_brand_assets";
  var orientation = document.documentElement.dataset.orientation || "horizontal";
  var poster = orientation === "vertical"
    ? "https://api.grove.storage/67c5073494d87180a18a7e0cc3310ad5b526d90cb1af8f55f013b9f05ded2b5b"
    : "https://api.grove.storage/04608082b58839246b4f6e85c88dd655f17989f54facf171ba0f3cfd3045f091";

  function money(value) {
    return "$" + Number(value).toLocaleString("en-US") + " USD";
  }

  function tier(id) {
    return circuit.commercialTiers.filter(function (item) { return item.id === id; })[0];
  }

  function axisMark(tone) {
    return '<img class="axis-mark" src="' + groveMediaUrl(root + '/logos/axis-mark-' + (tone || "ivory") + '.png') + '" alt="AXIS">';
  }

  function frameTop(number, key, label, tone) {
    return '<header class="fr-frame-top" data-reveal>' +
      '<div class="fr-lockup">' + axisMark(tone || "ivory") +
      '<span>AXIS</span><i></i><span data-i18n="brand.afterHours">MEXICO TECH WEEK AFTER HOURS</span></div>' +
      '<div class="fr-coordinate"><span>' + number + ' / 15</span><span data-i18n="nav.' + key + '">' + label + '</span></div>' +
    '</header>';
  }

  function star(className) {
    return '<span class="gold-star ' + (className || "") + '" aria-hidden="true">✦</span>';
  }

  function orbitalSvg(className) {
    return '<svg class="orbital-svg ' + (className || "") + '" viewBox="0 0 800 800" aria-hidden="true">' +
      '<circle class="orbit-line orbit-line-a" cx="400" cy="400" r="310"></circle>' +
      '<circle class="orbit-line orbit-line-b" cx="400" cy="400" r="220"></circle>' +
      '<ellipse class="orbit-line orbit-line-c" cx="400" cy="400" rx="360" ry="122" transform="rotate(-18 400 400)"></ellipse>' +
      '<path class="orbit-line orbit-line-d" d="M114 520 C250 90 610 72 706 370 C782 610 438 760 170 642"></path>' +
      '<g class="orbit-nodes"><circle cx="91" cy="399" r="7"></circle><circle cx="628" cy="183" r="7"></circle><circle cx="691" cy="525" r="7"></circle></g>' +
    '</svg>';
  }

  function conceptNode(className, id, content, label) {
    return '<button class="' + className + ' concept-trigger" type="button" data-concept-id="' + id + '" aria-label="Open details about ' + (label || id) + '">' + content + '</button>';
  }

  function timelineEvent(event, index) {
    var venue = event.venue
      ? '<small>' + event.venue.toUpperCase() + '</small>'
      : '<small data-i18n="events.venueTba">VENUE TO BE CONFIRMED</small>';
    return conceptNode(
      "frx-timeline-event frx-event-" + event.id,
      "event-" + event.id,
      '<i>' + String(index + 1).padStart(2, "0") + '</i>' +
      '<span data-i18n="events.' + event.id + '.day">' + event.day.toUpperCase() + '</span>' +
      '<b data-i18n="events.' + event.id + '.name">' + event.name.toUpperCase() + '</b>' +
      '<strong data-i18n="events.' + event.id + '.date">' + event.displayDate.toUpperCase() + '</strong>' + venue,
      event.name
    );
  }

  function houseCard(event, index) {
    return conceptNode(
      "frx-house-card frx-house-" + event.id,
      "house-" + event.id,
      '<i>0' + (index + 1) + '</i>' +
      '<span data-i18n="houses.' + event.id + '.label">' + event.house.toUpperCase() + ' HOUSE</span>' +
      '<b data-i18n="houses.' + event.id + '.character">' + event.character.toUpperCase() + '</b>' +
      '<p data-i18n="houses.' + event.id + '.music">' + event.music + '</p>',
      event.house + " House"
    );
  }

  function systemTile(item, index) {
    return '<div class="frx-system-tile" data-reveal><i>' + String(index + 1).padStart(2, "0") + '</i><b data-i18n="system.' + item + '">' + item.toUpperCase() + '</b></div>';
  }

  function flowStep(item, index) {
    var key = item.replace(" ", "-");
    return conceptNode(
      "frx-flow-step",
      "flow-" + key,
      '<i>' + String(index + 1).padStart(2, "0") + '</i><b data-i18n="flow.' + key + '">' + item.toUpperCase() + '</b><span aria-hidden="true">' + (index === circuit.guestFlow.length - 1 ? "✦" : "→") + '</span>',
      item
    );
  }

  function functionCard(item, index) {
    var key = ["wallet", "exchange", "dex", "marketplace", "launchpad", "defi", "payments"][index];
    return conceptNode(
      "frx-function-card",
      "function-" + key,
      '<i>' + String(index + 1).padStart(2, "0") + '</i><b data-i18n="functions.' + key + '.name">' + item[0].toUpperCase() + '</b><p data-i18n="functions.' + key + '.role">' + item[1] + '</p>',
      item[0]
    );
  }

  function metricPill(name, index) {
    var key = name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "");
    return '<div class="frx-metric-pill" data-reveal><i>' + String(index + 1).padStart(2, "0") + '</i><b data-i18n="metrics.' + key + '">' + name.toUpperCase() + '</b></div>';
  }

  var singleHouse = tier("single-house");
  var claudeParty = tier("claude-party");
  var threeHouse = tier("three-house");
  var techTown = tier("tech-town-circuit");
  var completeWeek = tier("complete-week");
  var categoryExclusive = tier("category-exclusive");
  var presenting = tier("tech-town-presenting");
  var houseEvents = circuit.events.filter(function (event) { return event.isHouse; });

  var slides = [
    '<section class="fr-slide frx-cover is-active" data-slide-id="cover" data-scene="cover" data-label="Cover">' +
      '<div class="frx-cover-art" data-crystallize><img src="' + poster + '" alt="Neo Renaissance visual identity"><div class="frx-cover-shade"></div></div>' +
      '<div class="frx-cover-copy" data-reveal>' + axisMark("ivory") +
        '<span class="eyebrow" data-i18n="cover.kicker">MEXICO TECH WEEK AFTER HOURS</span>' +
        '<h1>Neo <em>Renaissance</em></h1>' +
        '<p data-i18n="cover.dates">OCT 27 – NOV 1, 2026<br>MEXICO CITY</p>' +
        '<div class="frx-cover-stats"><b><strong>' + circuit.eventCount + '</strong><span data-i18n="cover.nights">NIGHTS</span></b><b><strong>' + circuit.houseCount + '</strong><span data-i18n="cover.houses">HOUSES</span></b><b><strong>1</strong><span data-i18n="cover.program">CONTINUOUS PROGRAM</span></b></div>' +
        '<div class="frx-axis-line">AXIS</div>' +
      '</div>' + orbitalSvg("frx-cover-orbit") + star("cover-star") +
    '</section>',

    '<section class="fr-slide frx-proposition" data-slide-id="proposition" data-scene="orbit-system" data-label="The proposition">' +
      frameTop("02", "proposition", "THE PROPOSITION") +
      '<div class="frx-heading frx-heading-wide"><span class="eyebrow" data-reveal data-i18n="proposition.kicker">THE PROPOSITION</span><h2 data-reveal data-i18n="proposition.title">DAYTIME CREATES CONCENTRATED COMMUNITIES. AFTER HOURS KEEPS THEM MOVING.</h2><p data-reveal data-i18n="proposition.copy">Mexico Tech Town gathers five House communities by day. Neo Renaissance extends them into coordinated nighttime experiences through culture, music, technology, hospitality, and participation.</p></div>' +
      '<div class="frx-proposition-map" data-crystallize>' + orbitalSvg("frx-proposition-orbit") +
        '<div class="frx-proposition-node is-day"><span data-i18n="proposition.dayLabel">BY DAY</span><b>MEXICO<br>TECH TOWN</b><small data-i18n="proposition.dayCopy">FIVE HOUSE COMMUNITIES</small></div>' +
        '<div class="frx-proposition-bridge"><i>→</i><b>AXIS</b><small data-i18n="proposition.axisRole">HOSTS + OPERATES THE AFTER-HOURS LAYER</small></div>' +
        '<div class="frx-proposition-node is-night"><span data-i18n="proposition.nightLabel">AFTER HOURS</span><b>NEO<br>RENAISSANCE</b><small data-i18n="proposition.nightCopy">ONE CONTINUOUS CULTURAL PROGRAM</small></div>' +
      '</div>' +
      '<div class="frx-positioning" data-reveal data-i18n="proposition.positioning">MEXICO TECH TOWN BY DAY. NEO RENAISSANCE AFTER HOURS.</div>' +
    '</section>',

    '<section class="fr-slide frx-circuit" data-slide-id="circuit" data-scene="structured" data-label="The complete circuit">' +
      frameTop("03", "circuit", "THE COMPLETE CIRCUIT", "navy") +
      '<div class="frx-heading frx-dark-copy"><span class="eyebrow" data-reveal data-i18n="circuit.kicker">THE COMPLETE CIRCUIT</span><h2 data-reveal data-i18n="circuit.title">SIX CONSECUTIVE NIGHTS. ONE RECOGNIZABLE OPERATING LAYER.</h2></div>' +
      '<div class="frx-timeline" data-crystallize>' + circuit.events.map(timelineEvent).join("") + '</div>' +
      '<div class="frx-circuit-proof" data-reveal><span><b>' + circuit.eventCount + '</b><i data-i18n="circuit.events">EVENTS</i></span><span><b>' + circuit.houseCount + '</b><i data-i18n="circuit.techTownHouses">TECH TOWN HOUSES</i></span><span><b>1</b><i data-i18n="circuit.claudeParty">OFFICIAL CLAUDE PARTY</i></span><strong data-i18n="circuit.axisEveryNight">AXIS APPEARS EVERY NIGHT</strong></div>' +
    '</section>',

    '<section class="fr-slide frx-houses" data-slide-id="houses" data-scene="structured" data-label="Five Houses / five identities">' +
      frameTop("04", "houses", "FIVE HOUSES / FIVE IDENTITIES") +
      '<div class="frx-heading"><span class="eyebrow" data-reveal data-i18n="houses.kicker">FIVE HOUSES / FIVE IDENTITIES</span><h2 data-reveal data-i18n="houses.title">THE SYSTEM REPEATS. THE NIGHT CHANGES WITH THE AUDIENCE.</h2><p data-reveal data-i18n="houses.copy">Each House receives a distinct social rhythm, musical language, sponsor context, and energy curve.</p></div>' +
      '<div class="frx-house-grid" data-crystallize>' + houseEvents.map(houseCard).join("") + '</div>' +
    '</section>',

    '<section class="fr-slide frx-claude" data-slide-id="claude" data-scene="orbit-system" data-label="Claude Official Party">' +
      frameTop("05", "claude", "CLAUDE OFFICIAL PARTY") +
      '<div class="frx-claude-photo" data-crystallize><img src="https://api.grove.storage/b29194f861d74f7a1e6de0d103ab190faf071753b5f47890ecbaeda416a862e0" alt="Nighttime crowd and light installation"><div class="dither-screen"></div></div>' +
      '<div class="frx-claude-copy"><span class="eyebrow" data-reveal data-i18n="claude.kicker">WEDNESDAY · OCTOBER 28 · BAR ORIENTE</span><h2 data-reveal>CLAUDE <em data-i18n="claude.officialParty">OFFICIAL PARTY</em></h2><p data-reveal data-i18n="claude.copy">A major credibility night inside the circuit, with its own clear rights hierarchy and a leftfield club identity.</p>' +
        '<div class="frx-rights-stack" data-reveal>' +
          '<div class="is-hero"><i>01</i><b>CLAUDE</b><span data-i18n="claude.presented">PRESENTED BY CLAUDE</span></div>' +
          '<div><i>02</i><b>AXIS</b><span data-i18n="claude.axisRole">HOSTED + PRODUCED BY AXIS</span></div>' +
          '<div><i>03</i><b>NEO RENAISSANCE</b><span data-i18n="claude.systemRole">AFTER-HOURS SYSTEM</span></div>' +
        '</div>' +
        conceptNode("frx-claude-constraint", "claude-rights", '<strong data-i18n="claude.constraint">NO THIRD-PARTY PRESENTING POSITION IS AVAILABLE ON WEDNESDAY.</strong><span data-i18n="claude.partnerStatus">Other brands may participate in permitted subordinate partner or activation roles.</span>', "Claude presenting rights") +
        '<small class="frx-booking-note" data-reveal data-i18n="claude.bookingNote">Plastician is a booking target only—not a confirmed artist.</small>' +
      '</div>' +
    '</section>',

    '<section class="fr-slide frx-system" data-slide-id="system" data-scene="orbit-system" data-label="The Neo Renaissance system">' +
      frameTop("06", "system", "THE NEO RENAISSANCE SYSTEM") +
      '<div class="frx-heading"><span class="eyebrow" data-reveal data-i18n="system.kicker">THE NEO RENAISSANCE SYSTEM</span><h2 data-reveal data-i18n="system.title">SIX STATES. ONE AUTHORED OPERATING LANGUAGE.</h2><p data-reveal data-i18n="system.copy">AXIS carries the same recognizable cultural and participation framework through every night.</p></div>' +
      '<div class="frx-system-orbit" data-crystallize>' + orbitalSvg("frx-system-rings") + '<div class="frx-system-core">' + axisMark("gold") + '<b>AXIS</b><small data-i18n="system.core">CONTINUOUS OPERATING LAYER</small></div>' + circuit.system.map(systemTile).join("") + '</div>' +
    '</section>',

    '<section class="fr-slide frx-guest-flow" data-slide-id="guest-flow" data-scene="structured" data-label="Guest flow">' +
      frameTop("07", "guestFlow", "GUEST FLOW", "navy") +
      '<div class="frx-heading frx-dark-copy"><span class="eyebrow" data-reveal data-i18n="guestFlow.kicker">MISSION PASSPORT</span><h2 data-reveal data-i18n="guestFlow.title">PARTICIPATION MOVES THROUGH A READABLE PATH.</h2><p data-reveal data-i18n="guestFlow.copy">The mission system turns entry, product interaction, validation, rewards, and reporting into one continuous guest journey.</p></div>' +
      '<div class="frx-flow-track" data-crystallize>' + circuit.guestFlow.map(flowStep).join("") + '</div>' +
      '<div class="frx-flow-rule" data-reveal><b data-i18n="guestFlow.ruleA">ONE ACTION BECOMES VISIBLE.</b><span>→</span><b data-i18n="guestFlow.ruleB">ONE REWARD BECOMES EARNED.</b><span>→</span><b data-i18n="guestFlow.ruleC">ONE RESULT BECOMES REPORTABLE.</b></div>' +
    '</section>',

    '<section class="fr-slide frx-brand-function" data-slide-id="brand-function" data-scene="structured" data-label="Brand function">' +
      frameTop("08", "brandFunction", "BRAND FUNCTION") +
      '<div class="frx-heading"><span class="eyebrow" data-reveal data-i18n="brandFunction.kicker">BRAND FUNCTION</span><h2 data-reveal data-i18n="brandFunction.title">ONE PRODUCT. ONE FUNCTION. ONE MEASURABLE BEHAVIOR.</h2><p data-reveal data-i18n="brandFunction.copy">A sponsor does not buy decorative placement. Its product owns a useful, distinct function inside the mission system.</p></div>' +
      '<div class="frx-function-grid" data-crystallize>' + circuit.onchainFunctions.map(functionCard).join("") + '</div>' +
      '<div class="frx-brand-rule" data-reveal><span data-i18n="brandFunction.noLogoWall">NOT SEVEN GENERIC CRYPTO LOGOS.</span><strong data-i18n="brandFunction.distinctFunctions">SEVEN DIFFERENT PRODUCT FUNCTIONS WITH DIFFERENT MEASURABLE OUTCOMES.</strong></div>' +
    '</section>',

    '<section class="fr-slide frx-cross-week" data-slide-id="cross-week" data-scene="structured" data-label="Cross-week participation">' +
      frameTop("09", "crossWeek", "CROSS-WEEK PARTICIPATION") +
      '<div class="frx-heading"><span class="eyebrow" data-reveal data-i18n="crossWeek.kicker">CROSS-WEEK PARTICIPATION</span><h2 data-reveal data-i18n="crossWeek.title">ONE SPONSOR ACTION CAN BUILD THROUGH THE WEEK.</h2><p data-reveal data-i18n="crossWeek.copy">A central activation architecture can persist across several audiences while adapting its expression to each House.</p></div>' +
      '<div class="frx-week-sequence" data-crystallize>' +
        conceptNode("frx-week-step", "week-tuesday", '<i>01</i><span data-i18n="events.investors.day">TUESDAY</span><b data-i18n="crossWeek.account">ACCOUNT CREATION</b><small>INVESTORS</small>', "Tuesday example") +
        conceptNode("frx-week-step", "week-wednesday", '<i>02</i><span data-i18n="events.claude.day">WEDNESDAY</span><b data-i18n="crossWeek.productUse">PRODUCT USE</b><small>CLAUDE</small>', "Wednesday example") +
        conceptNode("frx-week-step", "week-thursday", '<i>03</i><span data-i18n="events.founders.day">THURSDAY</span><b data-i18n="crossWeek.secondAction">SECOND ACTION</b><small>FOUNDERS</small>', "Thursday example") +
        conceptNode("frx-week-step", "week-friday", '<i>04</i><span data-i18n="events.developers.day">FRIDAY</span><b data-i18n="crossWeek.technical">TECHNICAL ACTION</b><small>DEVELOPERS</small>', "Friday example") +
        conceptNode("frx-week-step", "week-saturday", '<i>05</i><span data-i18n="events.ai.day">SATURDAY</span><b data-i18n="crossWeek.advanced">ADVANCED INTERACTION</b><small>AI</small>', "Saturday example") +
        conceptNode("frx-week-step", "week-sunday", '<i>06</i><span data-i18n="events.wellness.day">SUNDAY</span><b data-i18n="crossWeek.completion">COMPLETION / REWARD</b><small>WELLNESS</small>', "Sunday example") +
      '</div>' +
      '<div class="frx-example-note" data-reveal data-i18n="crossWeek.note">EXAMPLE PATH ONLY · EACH SPONSOR JOURNEY IS DESIGNED AROUND THE PRODUCT.</div>' +
    '</section>',

    '<section class="fr-slide frx-measurement" data-slide-id="measurement" data-scene="measurement" data-label="Measurement">' +
      frameTop("10", "measurement", "MEASUREMENT", "navy") +
      '<div class="frx-heading frx-dark-copy"><span class="eyebrow" data-reveal data-i18n="measurement.kicker">MEASUREMENT</span><h2 data-reveal data-i18n="measurement.title">EVIDENCE FIRST. FINANCIAL MODELS ONLY WHEN THE DATA SUPPORTS THEM.</h2><p data-reveal data-i18n="measurement.copy">Every event receives an operational record. Circuit partners receive per-event context and a combined performance view.</p></div>' +
      '<div class="frx-measurement-grid" data-crystallize><section><h3 data-i18n="measurement.verified">VERIFIED BY THE AXIS SYSTEM</h3><div>' + circuit.measurement.verified.map(metricPill).join("") + '</div></section><section><h3 data-i18n="measurement.calculated">CALCULATED WITH SPONSOR-SIDE DATA</h3><div>' + circuit.measurement.calculatedWhenSupported.map(metricPill).join("") + '</div></section></div>' +
      '<div class="frx-measurement-note" data-reveal data-i18n="measurement.note">NO FABRICATED CONVERSION PROMISES. THE REPORT SEPARATES OBSERVED ACTIONS FROM CALCULATED BUSINESS OUTCOMES.</div>' +
    '</section>',

    '<section class="fr-slide frx-inventory frx-single-inventory" data-slide-id="single-inventory" data-scene="structured" data-label="Single event inventory">' +
      frameTop("11", "singleInventory", "SINGLE EVENT INVENTORY") +
      '<div class="frx-heading"><span class="eyebrow" data-reveal data-i18n="single.kicker">SINGLE EVENT INVENTORY</span><h2 data-reveal data-i18n="single.title">HIGH CUSTOMIZATION FOR ONE FOCUSED AUDIENCE.</h2></div>' +
      '<div class="frx-offer-pair" data-crystallize>' +
        conceptNode("frx-offer-card", "tier-single-house", '<span data-i18n="tiers.singleHouse.name">SINGLE HOUSE PARTNER</span><strong>' + money(singleHouse.price) + '</strong><small data-i18n="tiers.singleHouse.scope">ONE HOUSE · INVESTORS / FOUNDERS / DEVELOPERS / AI / WELLNESS</small><p data-i18n="tiers.singleHouse.copy">One event-specific function, mission, validation, reward path, integration, media capture, qualified-action measurement, and event report.</p>', singleHouse.name) +
        conceptNode("frx-offer-card is-claude", "tier-claude-party", '<span data-i18n="tiers.claude.name">CLAUDE OFFICIAL PARTY PARTNER</span><strong>' + money(claudeParty.price) + '</strong><small data-i18n="tiers.claude.scope">WEDNESDAY · BAR ORIENTE · PARTNER STATUS BENEATH CLAUDE</small><p data-i18n="tiers.claude.copy">Sponsor activation, mission, media, measurement, and reporting for the official party.</p><em data-i18n="tiers.claude.restriction">CLAUDE RETAINS PRESENTING STATUS.</em>', claudeParty.name) +
      '</div>' +
      '<div class="frx-inventory-note" data-reveal data-i18n="single.note">SINGLE EVENT = ONE HIGHLY CUSTOMIZED PRODUCTION. CIRCUIT PACKAGES USE ONE REPEATABLE CORE SYSTEM.</div>' +
    '</section>',

    '<section class="fr-slide frx-inventory frx-circuit-inventory" data-slide-id="circuit-inventory" data-scene="structured" data-label="Circuit inventory">' +
      frameTop("12", "circuitInventory", "CIRCUIT INVENTORY", "navy") +
      '<div class="frx-heading frx-dark-copy"><span class="eyebrow" data-reveal data-i18n="circuitInventory.kicker">CIRCUIT INVENTORY</span><h2 data-reveal data-i18n="circuitInventory.title">REPETITION CREATES RECOGNITION—WITHOUT PRETENDING EACH NIGHT IS A NEW CAMPAIGN.</h2></div>' +
      '<div class="frx-tier-ladder" data-crystallize>' +
        conceptNode("frx-tier-card", "tier-three-house", '<i>03</i><span data-i18n="tiers.threeHouse.name">THREE-HOUSE CIRCUIT</span><strong>' + money(threeHouse.price) + '</strong><small data-i18n="tiers.threeHouse.scope">ANY THREE TECH TOWN HOUSES</small><p data-i18n="tiers.threeHouse.copy">One primary sponsor concept with contextual adaptation and combined reporting.</p>', threeHouse.name) +
        conceptNode("frx-tier-card is-primary", "tier-tech-town", '<i>05</i><span data-i18n="tiers.techTown.name">TECH TOWN CIRCUIT</span><strong>' + money(techTown.price) + '</strong><small data-i18n="tiers.techTown.scope">ALL FIVE HOUSES</small><p data-i18n="tiers.techTown.copy">One sponsor system across Investors, Founders, Developers, AI, and Wellness.</p>', techTown.name) +
        conceptNode("frx-tier-card is-complete", "tier-complete-week", '<i>06</i><span data-i18n="tiers.completeWeek.name">COMPLETE WEEK PARTNER</span><strong>' + money(completeWeek.price) + '</strong><small data-i18n="tiers.completeWeek.scope">CLAUDE + ALL FIVE HOUSES</small><p data-i18n="tiers.completeWeek.copy">Permitted partner integration at Claude, plus normal circuit integration across the five Houses.</p><em data-i18n="tiers.completeWeek.restriction">PARTNER—NOT PRESENTING—AT CLAUDE.</em>', completeWeek.name) +
      '</div>' +
      '<div class="frx-deployment-rule" data-reveal><b data-i18n="circuitInventory.ruleTitle">ONE CENTRAL ACTIVATION ARCHITECTURE</b><span>→</span><p data-i18n="circuitInventory.ruleCopy">REPEATED DEPLOYMENT · HOUSE-SPECIFIC CONTEXT · COMBINED REPORTING</p></div>' +
    '</section>',

    '<section class="fr-slide frx-exclusive" data-slide-id="category-exclusive" data-scene="orbit-system" data-label="Category exclusive">' +
      frameTop("13", "categoryExclusive", "CATEGORY EXCLUSIVE") +
      '<div class="frx-heading"><span class="eyebrow" data-reveal data-i18n="exclusive.kicker">CATEGORY EXCLUSIVE CIRCUIT PARTNER</span><h2 data-reveal data-i18n="exclusive.title">OWN A DISTINCT FUNCTION ACROSS THE COMPLETE CIRCUIT.</h2><div class="frx-hero-price" data-reveal><strong>' + money(categoryExclusive.price) + '</strong><span data-i18n="exclusive.scope">SIX-EVENT ACCESS</span></div></div>' +
      '<div class="frx-exclusive-orbit" data-crystallize>' + orbitalSvg("frx-exclusive-rings") + conceptNode("product-vessel frx-exclusive-core", "tier-category-exclusive", '<b>[BRAND]</b><span data-i18n="exclusive.hero">HERO SPONSOR MISSION</span>', categoryExclusive.name) +
        '<div class="frx-exclusive-benefits"><span data-i18n="exclusive.b1">CATEGORY EXCLUSIVITY</span><span data-i18n="exclusive.b2">HOUSE-SPECIFIC ADAPTATIONS</span><span data-i18n="exclusive.b3">DEDICATED PRODUCT MEDIA</span><span data-i18n="exclusive.b4">PER-EVENT + COMBINED REPORTING</span><span data-i18n="exclusive.b5">PRIORITY CONTENT CAPTURE</span></div>' +
      '</div>' +
      '<div class="frx-rights-note" data-reveal data-i18n="exclusive.restriction">EXCLUSIVITY APPLIES ONLY TO AXIS-CONTROLLED INVENTORY AND CANNOT OVERRIDE CLAUDE OR PRE-EXISTING TECH WEEK RIGHTS.</div>' +
    '</section>',

    '<section class="fr-slide frx-presenting" data-slide-id="tech-town-presenting" data-scene="presenting-product" data-label="Tech Town presenting">' +
      frameTop("14", "techTownPresenting", "TECH TOWN PRESENTING") +
      '<div class="frx-presenting-copy"><span class="eyebrow" data-reveal data-i18n="presenting.kicker">TECH TOWN PRESENTING PARTNER</span><h2 data-reveal data-i18n="presenting.title">ONE POSITION. PRESENTING ACROSS FIVE HOUSE EVENTS.</h2><div class="frx-presenting-price" data-reveal><strong>' + money(presenting.price) + '</strong><span>' + presenting.positions + ' <i data-i18n="presenting.position">POSITION</i></span></div><p data-reveal data-i18n="presenting.copy">The presenting system carries through Investors, Founders, Developers, AI, and Wellness with priority mission, integration, media, and reporting.</p></div>' +
      '<div class="frx-presenting-diagram" data-crystallize>' + orbitalSvg("frx-presenting-orbit") +
        '<div class="product-vessel frx-presenting-core"><span>[BRAND]</span><b data-i18n="presenting.houseCircuit">HOUSE CIRCUIT PRESENTING PARTNER</b><small data-i18n="presenting.fiveHouses">FIVE TECH TOWN HOUSES</small></div>' +
        '<div class="frx-presenting-houses"><span>INVESTORS</span><span>FOUNDERS</span><span>DEVELOPERS</span><span>AI</span><span>WELLNESS</span></div>' +
      '</div>' +
      conceptNode("frx-presenting-constraint", "tech-town-presenting-rights", '<b data-i18n="presenting.constraint">CLAUDE RETAINS PRESENTING STATUS FOR THE OFFICIAL CLAUDE PARTY.</b><p data-i18n="presenting.constraintCopy">At Wednesday’s event, this partner receives only its permitted subordinate partner integration—not presenting status.</p>', "Tech Town presenting rights") +
    '</section>',

    '<section class="fr-slide frx-close" data-slide-id="close" data-scene="closing" data-label="Close">' +
      '<div class="frx-close-art" data-crystallize><img src="' + poster + '" alt="Neo Renaissance visual identity"><div class="frx-close-shade"></div></div>' +
      '<div class="frx-close-panel" data-reveal>' + axisMark("gold") +
        '<span class="eyebrow" data-i18n="close.kicker">PARTNERSHIP + OPERATING APPROVAL</span><h2>Neo <em>Renaissance</em></h2><h3 data-i18n="close.title">MEXICO TECH WEEK AFTER HOURS</h3>' +
        '<div class="frx-close-scale"><span><b>6</b><i data-i18n="close.events">EVENTS</i></span><span><b>5</b><i data-i18n="close.houses">TECH TOWN HOUSES</i></span><span><b>1</b><i data-i18n="close.claude">OFFICIAL CLAUDE PARTY</i></span></div>' +
        '<p data-i18n="close.dates">OCTOBER 27 – NOVEMBER 1 · MEXICO CITY</p>' +
        '<div class="frx-close-statement" data-i18n="close.statement">MEXICO TECH TOWN BY DAY.<br>NEO RENAISSANCE AFTER HOURS.</div>' +
        '<div class="frx-close-by">BY <strong>AXIS</strong></div>' +
        '<a href="https://axis.show" target="_blank" rel="noopener noreferrer" data-i18n="close.cta">START THE PARTNERSHIP DISCUSSION →</a>' +
      '</div>' + star("close-star") +
    '</section>'
  ];

  var conceptModal = '<div class="concept-modal" id="concept-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="concept-modal-title" aria-describedby="concept-modal-summary">' +
    '<div class="concept-modal-backdrop" data-concept-modal-close></div>' +
    '<article class="concept-modal-panel" tabindex="-1">' +
      '<button class="concept-modal-close" type="button" data-concept-modal-close aria-label="Close concept details"><span aria-hidden="true">×</span></button>' +
      '<div class="concept-modal-orbit" aria-hidden="true">' + orbitalSvg("concept-modal-rings") + '<span id="concept-modal-index">01</span>' + star("concept-modal-star") + '</div>' +
      '<div class="concept-modal-copy">' +
        '<span class="concept-modal-code" id="concept-modal-code">SYSTEM / DETAIL</span>' +
        '<h2 id="concept-modal-title">CONCEPT</h2>' +
        '<p id="concept-modal-summary"></p>' +
        '<ol id="concept-modal-details"></ol>' +
        '<span class="concept-modal-foot">AXIS · NEO RENAISSANCE · MEXICO TECH WEEK AFTER HOURS</span>' +
      '</div>' +
    '</article>' +
  '</div>';

  var stage = document.getElementById("stage");
  if (stage) stage.innerHTML = slides.join("") + conceptModal;
})();
