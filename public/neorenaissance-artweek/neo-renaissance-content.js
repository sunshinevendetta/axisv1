function groveMediaUrl(key) {
  var urls = {
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/intervene.png": "https://api.grove.storage/8e0934bb2dfc7f0747fb6ebb8e7682a10f330d8d092dda8ccc5d750ebdfce027",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/intervene.svg": "https://api.grove.storage/89256c0863dc2e5004e46d1cf85b551cebed878961df5edc0bdd11f725200f1a",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/check-in.png": "https://api.grove.storage/2b5c4b2e3b8b8bad1e2707bc36b539c06162e754173d8a32efb6151666ed0adb",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/check-in.svg": "https://api.grove.storage/4ddd6b117913635987103fad1b8107051739e60b8fdf7407dd880c0e8cfa52e1",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/complete.png": "https://api.grove.storage/56ad61f3bfc1aa351e9ce22fd3f96c6c437488cc8c3443fd31e7a9831bd91f93",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/complete.svg": "https://api.grove.storage/f8c2cb43ef2de8215c4c4929a04432733ef0dd4fef5369827c72564ccdd356d1",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/collect.png": "https://api.grove.storage/5bc5eca77a117d9c423fcdc67623c05c8d73073c7694934febf749f15233a5a4",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/collect.svg": "https://api.grove.storage/3580146973d8aae3fc0a1195435538787554d8c22075636dd23f24e03ff2fc68",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/connect.png": "https://api.grove.storage/349afb0fc966dcc966eb55beaa2ebf9c832c9014e357d09f9b7b4e806c5e319b",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/connect.svg": "https://api.grove.storage/796a3e049e3a24376810330851fbf5e677a24f5a646ca9bb3e9e54d64d734290",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/create.png": "https://api.grove.storage/b2558f7498eaf9791988397d109e4874a50a767ab2fb84eb56f9c8bdca74049e",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/create.svg": "https://api.grove.storage/3bf9714c8f7edf99f95b4bf6c94055ac90be83e912d7b495a9bb36f280de42a1",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/stream.png": "https://api.grove.storage/4242e205448241632988332b5ccbe3539acfb9c4cd24c53bb82f5aa34870d59b",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/stream.svg": "https://api.grove.storage/b650a52839fcb7f8dd621291c447b8c91c7b5e9399d2c9a8e0facea2121946e4",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/collector.png": "https://api.grove.storage/5626111801b355c1984e8378d438f6d09a8ac3a72563460e961309a32ac258e3",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/collector.svg": "https://api.grove.storage/69701a423dc2efebbe8726d60695fedfd106b5314b78cb9e069b9f2277d655c2",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/operator.png": "https://api.grove.storage/15611c2763e9d1b099424e3c1a42ea819709983a905cbc79302e0b9eaf7b4be2",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/operator.svg": "https://api.grove.storage/0d25c9226a8ccc4f600a2aacb250e3b72883560caf1c9b2c29c5f2930e9ca80e",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-black.png": "https://api.grove.storage/f092748720fc54e3f432085cd227721b391058fd84b16479cba5677aa3877fd8",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-ivory.png": "https://api.grove.storage/0fa9121458799884379b6d4a97356a806c275a0122e7a97d9d3c4693c81c9ff9",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-white.png": "https://api.grove.storage/9ca75239905fdaf47120ba031064045374d9333a2a642a0cd563852d42048c94",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/vote.png": "https://api.grove.storage/a88a652489c141c9b817a93d2b512ce00e384e0293231af54f0741761608e653",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/missions/vote.svg": "https://api.grove.storage/034ea21d1b7611a20c39e9a93c746c3288e78cd1e4a750f7d00d183a8df28f34",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/builder.svg": "https://api.grove.storage/99467f127f5777e4658470179decff3767925a61caddd4eabb077c7b64baecda",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/creator.png": "https://api.grove.storage/c2afd902b2465b7d51cc4d9e32e7023a9f8ab7274eff58fa2592ebf49a72fa3b",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/creator.svg": "https://api.grove.storage/10d44b3d4b7b82b4a7c0abaea028c2985f09e0b450aeac63f7bc92bb3a4a02d4",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/partner.png": "https://api.grove.storage/faf58365dfc7efc3b83f97f8bd2b873c6dcd492fb2cbd1564bce7971e6b653b0",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/partner.svg": "https://api.grove.storage/28f01020f1c918683015f715754b8abb5e7ee9390ab4a42a057104a74dcd6001",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-gold.png": "https://api.grove.storage/5eb37f90293b746c658a7251f90cea235a9be6ed8dc461a198962b8a225e70eb",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-navy.png": "https://api.grove.storage/37bd34fc126902dcf588aa58d189e6ec5be778d4bbaba0bbb55759d0806fd4e6",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/logos/axis-mark-sage.png": "https://api.grove.storage/b41251481ccd86b6b560249a948c4e77c450b1aa0f34927334322de1c9cd4e83",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/artist.png": "https://api.grove.storage/2d3b2a619c0a0e41473167379800234ef2eea976041c6230a3895cb49cb3e203",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/artist.svg": "https://api.grove.storage/a1a1b5860a8861580bf739eb4948ce9da39a55e87eb2f40294ba862733362632",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/agent.png": "https://api.grove.storage/2f831ee8b2474bea708196f7f135d6303a2baee4040612215d94e40365516f04",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/agent.svg": "https://api.grove.storage/424c5a1eb75759683d5813879abed478cc5ae55ead6c734edf89d28ba81586a1",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/guest.png": "https://api.grove.storage/0b16ceca0c10a3f949e46b0d155a4b809338372526aff26392fb132415d63c9d",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/guest.svg": "https://api.grove.storage/accfc02b52ed155d44a90e0ccf39311c09505c11814e7f8b84988382014a70aa",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/press.png": "https://api.grove.storage/02e29f6fa67d2ca885e6d821dcfbc5e175168af2271ed92faba2f6a038a4775d",
  "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets/badges/roles/press.svg": "https://api.grove.storage/e6b4d458fb894f926d6075c4b8795f7967b4655342892c6f25ac8d88297db890",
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

  var event = window.NEO_RENAISSANCE;
  var root = "/neorenaissance-artweek/brand-assets/axis_neo_renaissance_brand_assets";
  var orientation = document.documentElement.dataset.orientation || "horizontal";
  var poster = orientation === "vertical"
    ? "https://api.grove.storage/02697677ceddeb0ae531daade1fe2e6186f0c8efa2ccf0d3848eba679b20d112"
    : "https://api.grove.storage/aab8004b729924329cf4221a0dcc427776144119cce134421acc10d9e2c874d2";

  function axisMark(tone) {
    return '<img class="axis-mark" src="' + groveMediaUrl(root + '/logos/axis-mark-' + tone + '.png') + '" alt="AXIS">';
  }

  function frameTop(number, label, tone) {
    return '<header class="fr-frame-top" data-reveal>' +
      '<div class="fr-lockup">' + axisMark(tone || "ivory") +
      '<span>AXIS</span><i></i><span data-i18n="brand.artWeek">ART WEEK MEXICO CITY EDITION</span></div>' +
      '<div class="fr-coordinate"><span>' + number + ' / 11</span><span data-i18n="nav.' + label + '">' + label.replace(/-/g, " ") + '</span></div>' +
    '</header>';
  }

  function star(className) {
    return '<span class="gold-star ' + (className || "") + '" aria-hidden="true">✦</span>';
  }

  // Line-drawn pictograms. One vocabulary across the deck: 24x24 grid, 1.6 stroke,
  // round joins. Every system item, cycle step and venue zone is read as a mark
  // first and a label second.
  var GLYPHS = {
    gallery: '<rect x="3" y="4.5" width="18" height="15" rx="1"/><path d="m3.6 16 4.7-4 3.6 2.8 3.4-2.6L20.4 16"/><circle cx="8.6" cy="9" r="1.3"/>',
    disc: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.2"/><path d="M14.6 6.2A6.4 6.4 0 0 1 17.8 9.4M9.4 17.8a6.4 6.4 0 0 1-3.2-3.2"/>',
    projector: '<rect x="2.6" y="7" width="12.4" height="10" rx="1"/><path d="m15 12 6-3.6v7.2z"/>',
    screen: '<rect x="2.6" y="4.4" width="18.8" height="12.4" rx="1"/><path d="M9 20.2h6M12 16.8v3.4"/>',
    broadcast: '<circle cx="12" cy="12" r="2.1"/><path d="M8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 15.8a5.4 5.4 0 0 0 0-7.6M5.4 5.4a9.4 9.4 0 0 0 0 13.2M18.6 18.6a9.4 9.4 0 0 0 0-13.2"/>',
    camera: '<path d="M3 8.4h3.4l1.5-2.3h8.2l1.5 2.3H21v10.2H3z"/><circle cx="12" cy="13.2" r="3.4"/>',
    film: '<rect x="2.8" y="5" width="18.4" height="14" rx="1"/><path d="M7.6 5v14M16.4 5v14M2.8 12h18.4"/>',
    quote: '<path d="M20.4 15.6a2 2 0 0 1-2 2H8.2L4 21V6.4a2 2 0 0 1 2-2h12.4a2 2 0 0 1 2 2z"/><path d="M8.6 10.8h3M8.6 13.8h6.4"/>',
    cube: '<path d="m12 3 8 4.4v9.2L12 21l-8-4.4V7.4z"/><path d="m4 7.4 8 4.3 8-4.3M12 11.7V21"/>',
    passport: '<rect x="4.6" y="3" width="14.8" height="18" rx="1.4"/><circle cx="12" cy="10" r="2.6"/><path d="M8.4 16.6h7.2"/>',
    nfc: '<path d="M6.6 4.6A9.6 9.6 0 0 1 6.6 19.4M10.4 7.4a5.6 5.6 0 0 1 0 9.2M14.2 10a2.2 2.2 0 0 1 0 4"/>',
    phone: '<rect x="6.6" y="2.6" width="10.8" height="18.8" rx="1.8"/><path d="M10.6 5.6h2.8M12 18.2h.01"/>',
    staff: '<circle cx="9.2" cy="7.6" r="3.4"/><path d="M3.4 20a5.8 5.8 0 0 1 11.6 0"/><path d="m15.6 12.4 1.9 1.9 3.4-3.8"/>',
    drink: '<path d="M4.4 4.6h15.2L12 13.2z"/><path d="M12 13.2V20M8.4 20h7.2"/>',
    guests: '<circle cx="9" cy="8" r="3.2"/><path d="M3.4 19.4a5.6 5.6 0 0 1 11.2 0"/><path d="M16.4 5.2a3.2 3.2 0 0 1 0 5.6M17.6 14.6a5.6 5.6 0 0 1 3 4.8"/>',
    spark: '<path d="M12 2.6v18.8M2.6 12h18.8M5.4 5.4l13.2 13.2M18.6 5.4 5.4 18.6"/>',
    code: '<path d="m8.6 8.4-4.4 3.6 4.4 3.6M15.4 8.4l4.4 3.6-4.4 3.6M13.4 4.6l-2.8 14.8"/>',
    grid: '<rect x="3.4" y="3.4" width="7" height="7" rx="1"/><rect x="13.6" y="3.4" width="7" height="7" rx="1"/><rect x="3.4" y="13.6" width="7" height="7" rx="1"/><path d="M17.1 13.9v6.2M14 17h6.2"/>',
    author: '<path d="M4 20.2 4.9 16 15.6 5.3a1.9 1.9 0 0 1 2.7 0l.4.4a1.9 1.9 0 0 1 0 2.7L8.2 19.3z"/><path d="M14.2 6.8l3 3"/>',
    layers: '<path d="m12 3.2 8.6 4.5-8.6 4.5-8.6-4.5z"/><path d="m3.4 12.4 8.6 4.5 8.6-4.5M3.4 16.8 12 21.3l8.6-4.5"/>',
    arrive: '<path d="M14 3.4h4.2a1.8 1.8 0 0 1 1.8 1.8v13.6a1.8 1.8 0 0 1-1.8 1.8H14"/><path d="m9.4 16 4-4-4-4M13.4 12H3.6"/>',
    target: '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="1"/>',
    check: '<circle cx="12" cy="12" r="8.6"/><path d="m8.2 12.2 2.6 2.6 5-5.4"/>',
    shield: '<path d="M12 3.2 5 6v5.6c0 4 2.9 7.5 7 9.2 4.1-1.7 7-5.2 7-9.2V6z"/><path d="m9.1 12 2 2 3.8-4.2"/>',
    chart: '<path d="M4 20h16"/><rect x="5.6" y="12.4" width="3.4" height="6"/><rect x="10.8" y="8.4" width="3.4" height="10"/><rect x="16" y="4.8" width="3.4" height="13.6"/>',
    list: '<path d="M9 6.6h11M9 12h11M9 17.4h11"/><path d="M4.6 6.6h.01M4.6 12h.01M4.6 17.4h.01"/>',
    file: '<path d="M14 3.2H6.8A1.8 1.8 0 0 0 5 5v14a1.8 1.8 0 0 0 1.8 1.8h10.4A1.8 1.8 0 0 0 19 19V8.2z"/><path d="M14 3.2V8.2h5M8.6 13h6.8M8.6 16.6h4.6"/>',
    door: '<path d="M4.6 20.4h14.8"/><path d="M7.4 20.4V4.6l8.4-1.4v18.2"/><circle cx="13.4" cy="12.2" r=".9"/>',
    sound: '<path d="M4 9.6h3l4.4-3.8v12.4L7 14.4H4z"/><path d="M15 9.6a3.6 3.6 0 0 1 0 4.8M17.8 7a7.2 7.2 0 0 1 0 10"/>',
    wave: '<path d="M2.8 12h2.6l1.8-5.4 2.6 11L12.6 6l2 8.4 1.6-2.4h5"/>',
    power: '<path d="M13.6 2.6 5.4 13.4h6l-1 8 8.2-10.8h-6z"/>',
    globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2M12 3.4a13 13 0 0 1 0 17.2 13 13 0 0 1 0-17.2"/>',
    lock: '<rect x="4.6" y="10.4" width="14.8" height="10" rx="1.4"/><path d="M8.2 10.4V7.6a3.8 3.8 0 0 1 7.6 0v2.8"/>',
    star: '<path d="m12 3.4 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.9l6.1-.9z"/>',
  };

  function glyph(name, className) {
    var body = GLYPHS[name] || GLYPHS.spark;
    return '<svg class="fr-glyph ' + (className || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  window.__neoRenaissanceGlyph = glyph;

  // An art community mark, independent of any AI provider.
  function communityBadge() {
    return '<div class="cc-badge"><svg viewBox="0 0 400 400" role="img" aria-label="Art and Creative AI · Mexico City">' +
      '<rect width="400" height="400" fill="#102334"/>' +
      '<circle cx="200" cy="170" r="108" fill="none" stroke="#D6AE73" stroke-width="2"/>' +
      '<path d="M92 170h216M200 62v216M124 94l152 152M124 246L276 94" stroke="#D6AE73" stroke-width="2"/>' +
      '<circle cx="200" cy="170" r="48" fill="#D6AE73"/>' +
      '<text x="200" y="320" text-anchor="middle" fill="#FAF9F5" font-size="22">ART + CREATIVE AI</text>' +
      '<text x="200" y="352" text-anchor="middle" fill="#D6AE73" font-size="16">MEXICO CITY · AXIS</text></svg></div>';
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

  function roleBadge(role, extraClass) {
    var slug = role.toLowerCase();
    return '<button class="role-badge concept-trigger ' + (extraClass || "") + '" type="button" data-role="' + role + '" data-concept-id="role-' + slug + '" aria-label="Open ' + role.toLowerCase() + ' role details" data-reveal>' +
      '<img loading="lazy" src="' + groveMediaUrl(root + '/badges/roles/' + slug + '.svg') + '" alt="' + role + ' role badge">' +
      '<span class="role-caption">' + role + '</span>' +
    '</button>';
  }

  function conceptNode(className, id, content, label) {
    return '<button class="' + className + ' concept-trigger" type="button" data-concept-id="' + id + '" aria-label="Open details about ' + (label || id) + '">' + content + '</button>';
  }

  function systemItem(className, item) {
    var body = '<i>' + glyph(item[3]) + '</i><span><b>' + item[1] + '</b><small>' + item[2] + '</small></span>';
    if (!item[0]) return '<div class="' + className + ' format-item-static">' + body + '</div>';
    return conceptNode(className, item[0], body, item[1]);
  }

  function formatGroup(group) {
    return '<section class="format-group fg-' + group.key + '" data-decode><h3>' + group.letter + '. ' + group.title + '</h3><div>' +
      group.items.map(function (item) { return systemItem("format-item", item); }).join("") +
    '</div></section>';
  }

  function cycleNode(item, index) {
    return conceptNode("system-cycle-node scn-" + (index + 1), item[0],
      '<span class="scn-disc"><i>' + String(index + 1).padStart(2, "0") + '</i>' + glyph(item[2]) + '</span><b>' + item[1] + '</b>',
      item[1]);
  }

  function rewardStep(position, id, index, mark, label, description) {
    return conceptNode("reward-step " + position, id,
      '<span class="scn-disc"><i>' + index + '</i>' + glyph(mark) + '</span><b>' + label + '</b>',
      description);
  }

  function deliverableButton(item) {
    return conceptNode("deliverable-item", item[0], '<span>' + item[1] + '</span><i>✓</i>', item[1]);
  }

  function offerItem(item) {
    return conceptNode("offer-item", item[0], '<i>✦</i><span>' + item[1] + '</span>', item[1]);
  }

  // The line up reads as one table with one grammar: every cell is
  // tag / name / one line of detail, and every cell opens a detail panel.
  // Music slots resolve to concept detail, names resolve to artist profiles.
  function lineupCell(kind, id, tagKey, tag, nameKey, name, noteKey, note) {
    var attr = kind === "artist"
      ? 'data-artist-id="' + id + '" aria-haspopup="dialog"'
      : 'data-concept-id="' + id + '"';
    var i18n = function (key) { return key ? ' data-i18n="' + key + '"' : ""; };
    return '<button class="lineup-cell lineup-cell-' + kind + '" type="button" ' + attr +
      ' aria-label="Open details about ' + name + '">' +
      '<span class="lineup-cell-tag"' + i18n(tagKey) + '>' + tag + '</span>' +
      '<b' + i18n(nameKey) + '>' + name + '</b>' +
      '<small' + i18n(noteKey) + '>' + note + '</small>' +
    '</button>';
  }

  function artistCell(id) {
    var artist = window.NEO_RENAISSANCE_ARTISTS[id];
    return lineupCell("artist", id, "", artist.tag, "", artist.name, "", artist.role);
  }

  function lineupRow(labelKey, label, countKey, count, cells) {
    return '<section class="lineup-row">' +
      '<div class="lineup-row-label">' +
        '<b data-i18n="' + labelKey + '">' + label + '</b>' +
        '<small data-i18n="' + countKey + '">' + count + '</small>' +
      '</div>' +
      '<div class="lineup-cells">' + cells.join("") + '</div>' +
    '</section>';
  }

  // The two room line ups read on the orbit field itself, each latched to a
  // gold node, so the programme sits where the night is drawn rather than in
  // a caption underneath it.
  function hudPanel(position, labelKey, label, countKey, count, cells) {
    return '<div class="event-hud event-hud-' + position + '" data-reveal>' +
      '<div class="event-hud-head">' +
        '<b data-i18n="' + labelKey + '">' + label + '</b>' +
        '<small data-i18n="' + countKey + '">' + count + '</small>' +
      '</div>' + cells.join("") +
    '</div>';
  }

  function roomHuds() {
    return hudPanel("main", "event.mainRoom", "MAIN ROOM", "event.mainRoomCount", "2 SETS", [
      lineupCell("slot", "program-liveCoding",
        "event.arcCreation", "CREATION",
        "event.liveCodingName", "ALGORITHMIC LIVE CODING",
        "event.liveCodingNote", "3 artists"),
      lineupCell("slot", "program-closing",
        "event.arcClub", "CLUB",
        "event.closingName", "CLOSING DJ + SUPPORT DJ",
        "event.closingNote", "UK techno into techno"),
    ]) +
    hudPanel("gallery", "event.gallery", "THE GALLERY", "event.galleryCount", "1 SPACE", [
      lineupCell("slot", "program-gallery",
        "event.arcAllNight", "ALL NIGHT",
        "event.galleryName", "DIGITAL ART",
        "event.galleryNote", "Digital works curated into the space"),
    ]);
  }

  function lineupTable() {
    return '<div class="lineup-table" data-reveal>' +
      lineupRow("event.digitalLineup", "DIGITAL ART", "event.digitalCount", "3 NAMES",
        digitalArtists.map(artistCell)) +
    '</div>';
  }

  function clockStep(item, index) {
    return conceptNode("workshop-step ws-" + (index + 1), item[0],
      '<em>' + item[1] + '</em><b>' + item[2] + '</b><small>' + item[3] + '</small>',
      item[2].toLowerCase());
  }

  function askItem(item) {
    return conceptNode("workshop-ask", item[0],
      '<i>' + glyph(item[3]) + '</i><span><b>' + item[1] + '</b><small>' + item[2] + '</small></span>',
      item[1].toLowerCase());
  }

  function allocationCell(entry) {
    return conceptNode("budget-cell", entry.id, '<b>' + entry.title + '</b><small>' + entry.note + '</small>', entry.title.toLowerCase() + " investment");
  }

  var roles = ["ARTIST", "CREATOR", "AGENT", "PARTNER", "BUILDER", "GUEST", "COLLECTOR"];
  var missions = ["CONNECT", "CHECK-IN", "CREATE", "INTERVENE", "VOTE", "COLLECT", "STREAM", "COMPLETE"];
  var digitalArtists = ["verse-works", "pixelord", "the-public"];

  var formatGroups = [
    { key: "a", letter: "A", title: "CULTURE", items: [
      [null, "ART GALLERY", "Digital works presented inside the event environment.", "gallery"],
      [null, "DJ SETS", "Warm-up and closing music programming.", "disc"],
      [null, "VIDEO MAPPING", "Projected visuals authored for " + event.venue + ".", "projector"],
    ] },
    { key: "b", letter: "B", title: "ON-SITE MEDIA", items: [
      [null, "VENUE SCREENS", "Venue display infrastructure carries the visual system.", "screen"],
      [null, "LIVE RECORDING", "Live or recorded capture produced on site.", "broadcast"],
      [null, "PHOTOGRAPHY", "Event archive, environment and post-event video.", "camera"],
    ] },
    { key: "c", letter: "C", title: "CONTENT PRODUCTION", items: [
      [null, "AFTERMOVIE", "Edited recap material from the night.", "film"],
      [null, "TESTIMONIAL CAPTURE", "Guest and artist quotes when available.", "quote"],
      ["format-collectibles", "POST-EVENT COLLECTIBLES", "Digital collectibles serve as proof of participation in the event.", "cube"],
    ] },
    { key: "d", letter: "D", title: "ACCESS SYSTEM", items: [
      ["format-passport", "ACTIVITY PASSPORT", "A readable guest state opens the interaction path.", "passport"],
      ["format-nfc", "AXIS NFC / QR", "Fast entry into any activity on the floor.", "nfc"],
      ["format-onboarding", "ONBOARDING SCREENS", "Clear instructions before any action begins.", "phone"],
    ] },
    { key: "e", letter: "E", title: "EVENT FLOW", items: [
      ["format-staff", "STAFF-GUIDED FLOW", "Staff supports actions, validation and exceptions.", "staff"],
      ["format-hospitality", "COMPLIMENTARY HOSPITALITY", "AXIS funds the drink allocation for the night.", "drink"],
      [null, "EXPECTED AUDIENCE", event.workshopCapacity + " seated for the workshop, then " + event.afterPartyGuests + " more for the night.", "guests"],
    ] },
    { key: "f", letter: "F", title: "AI + CODE", items: [
      ["format-creative-ai", "CREATIVE AI ACTIVITY", "Guests explore a range of creative AI tools and make art together.", "spark"],
      ["format-live-coding", "LIVE CODING", "Code becomes sound and image in real time.", "code"],
      [null, "OFFICIAL ART WEEK MEXICO SIDE EVENT", "Neo Renaissance is an official side event of Art Week Mexico City.", "grid"],
    ] },
  ];

  var systemCycle = [
    ["system-produce", "AXIS PRODUCES THE FORMAT", "author"],
    ["system-build", "AXIS BUILDS THE ACTIVITY LAYER", "layers"],
    ["system-arrive", "GUESTS ARRIVE ON SITE", "arrive"],
    ["system-enter", "GUESTS TAP NFC / QR", "nfc"],
    ["system-mission", "AN ACTIVITY STARTS", "target"],
    ["system-action", "GUEST COMPLETES THE ACTION", "check"],
    ["system-validate", "STAFF / SYSTEM VALIDATES", "shield"],
    ["system-reward", "DRINK / REWARD UNLOCKS", "drink"],
    ["system-score", "SCORE + TIER UPDATE", "chart"],
    ["system-leaderboard", "LEADERBOARD REFLECTS IT", "list"],
    ["system-capture", "AXIS CAPTURES THE EXPERIENCE", "camera"],
    ["system-report", "THE NIGHT IS DOCUMENTED", "file"],
  ];

  var mediaDeliverables = [
    ["deliverable-photography", "PHOTOGRAPHY"], ["deliverable-aftermovie", "AFTERMOVIE"],
    ["deliverable-livestream", "LIVE RECORDING"], ["deliverable-clips", "SHORT CLIPS"],
    ["deliverable-environment", "VENUE ENVIRONMENT"], ["deliverable-screens", "SCREEN MOMENTS"],
    ["deliverable-mapping", "PROJECTION MAPPING"], ["deliverable-guest-testimonials", "GUEST TESTIMONIALS"],
    ["deliverable-artist-testimonials", "ARTIST TESTIMONIALS"], ["deliverable-social", "SOCIAL CONTENT"],
  ];

  var reportDeliverables = [
    ["report-photo-folder", "PHOTO FOLDER"], ["report-aftermovie", "AFTERMOVIE MATERIAL"],
    ["report-short-clips", "SHORT VIDEO CLIPS"], ["report-attendance", "ATTENDANCE ESTIMATE"],
    ["report-participation", "ACTIVITY PARTICIPATION COUNT"], ["report-creative-ai", "CREATIVE AI ACTIVATION COUNT"],
    ["report-live-coding", "LIVE CODING INTERACTION"], ["report-redemptions", "REWARD REDEMPTION COUNT"],
    ["report-hospitality", "HOSPITALITY USAGE"], ["report-screens", "SCREEN INTERACTIONS"],
    ["report-social", "SOCIAL ACTIONS"], ["report-written", "BRIEF WRITTEN REPORT"],
  ];

  var offerItems = [
    ["offer-concept", "Neo Renaissance concept + creative direction"], ["offer-programming", "Event and music programming"],
    ["offer-live-coding", "Live Coding programming"], ["offer-creative-ai", "Creative AI activity integration"],
    ["offer-creative-ai-onboarding", "Creative AI onboarding flow"], ["offer-creative-ai-code", "Creative coding workflow"],
    ["offer-interactive", "Interactive systems"], ["offer-digital-art", "Digital art + visual content"],
    ["offer-render", "Rendering workstation + routing"], ["offer-operators", "Technical operators"],
    ["offer-activations", "Art Week micro-activity coordination"], ["offer-media", "Media direction"],
    ["offer-artists", "Artist coordination"], ["offer-documentation", "Event documentation"],
    ["offer-hospitality", "Complimentary drink allocation funding"], ["offer-production", "Production coordination"],
    ["offer-guest-logic", "Guest-experience logic"], ["offer-activity-mechanics", "Activity mechanics"],
  ];

  var venueZones = [
    ["zone-entry", "ENTRY", "door"], ["zone-checkin", "CHECK-IN / DISCOVERY", "passport"],
    ["zone-social", "SOCIAL / HOSPITALITY", "drink"], ["zone-digital-art", "DIGITAL ART", "gallery"],
    ["zone-warmup", "WARM-UP DJ", "disc"], ["zone-creative-ai", "CREATIVE AI ACTIVITY", "spark"],
    ["zone-creative-ai-access", "TOOLS + RESOURCES", "lock"], ["zone-activations", "ART WEEK MICRO-ACTIVITIES", "grid"],
    ["zone-visuals", "LIVE VISUALS", "projector"], ["zone-live-coding", "LIVE CODING", "code"],
    ["zone-closing", "CLOSING DJ", "disc"], ["zone-media", "MEDIA", "camera"],
    ["zone-venue-clients", "VENUE CLIENT FLOW", "guests"],
  ];

  // 17:00 to 21:00 seated, then the room turns over and the night opens at
  // 21:00 with no gap. The clock is the spine of the ask: everything the venue
  // has to do hangs off a time.
  var workshopClock = [
    ["ask-early", "16:00", "EVENT WINDOW OPENS", "Doors to us before the doors to the room.", "door"],
    ["workshop-doors", "17:00", "CHECK-IN", "One approval-based list, run by the organizers.", "passport"],
    ["workshop-reset", "21:00", "WORKSHOP ENDS", "Seated workshop out, open floor in.", "arrive"],
    ["workshop-afterparty", "21:00", "THE NIGHT OPENS", "Straight on for 120 more, no gap.", "disc"],
  ];

  var workshopAsks = [
    ["ask-early", "EARLY OPENING", "Open a little earlier than usual.", "door"],
    ["ask-seating", "SEATED FOR 100", "A chair for every attendee.", "guests"],
    ["ask-screen", "SCREEN ACCESS", "The workshop facilitators runs its presentation from the venue screen.", "screen"],
    ["ask-softdrinks", "SOFT DRINKS", "We buy them from the bar for the room.", "drink"],
    ["ask-bar", "BAR STAYS OPEN", "It keeps selling to guests all night.", "shield"],
    ["ask-registration", "ONE GUEST LIST", "Approval-based, run by the organizers.", "list"],
  ];

  var venueRequirements = [
    ["req-screens", "SCREENS / DISPLAYS", "Venue-provided display infrastructure required.", "screen"],
    ["req-inputs", "SCREEN INPUTS", "Access to inputs and routing for an AXIS workstation.", "projector"],
    ["req-internet", "INTERNET", "Reliable connection; wired production line preferred.", "globe"],
    ["req-audio", "AUDIO + DJ", "Audio and DJ infrastructure where available.", "sound"],
    ["req-power", "POWER + ACCESS", "Technical access, load-in and a venue technical contact.", "power"],
    ["req-bar", "BAR + SECURITY", "Bar operation, staffing, security and capacity.", "shield"],
  ];

  var slides = [
    '<section class="fr-slide fr-cover is-active" data-slide-id="cover" data-scene="cover" data-label="Cover">' +
      '<div class="cover-poster" data-crystallize><img src="' + poster + '" alt="Official Neo Renaissance poster"></div>' +
      '<div class="cover-data" data-reveal>' +
        axisMark("ivory") +
        '<span class="eyebrow" data-i18n="brand.artWeek">ART WEEK MEXICO CITY EDITION</span>' +
        '<h1>Neo <em>Renaissance</em></h1>' +
        '<p>' + event.displayDate.toUpperCase() + '<br>' + event.city.toUpperCase() + '</p>' +
        '<div class="cover-axis" data-i18n="cover.poweredBy">POWERED BY: AXIS</div>' +
      '</div>' +
      orbitalSvg("cover-orbit") + star("cover-star") +
    '</section>',

    '<section class="fr-slide fr-idea" data-slide-id="idea" data-scene="idea-frost" data-label="The idea">' +
      frameTop("02", "idea") +
      '<div class="fr-reading fr-reading-left">' +
        '<span class="eyebrow" data-reveal data-i18n="idea.kicker">THE IDEA</span>' +
        '<h2 data-reveal data-i18n="idea.title">THE NEO RENAISSANCE IS A LIVE SYSTEM.</h2>' +
        '<div class="idea-triptych" data-reveal><span data-i18n="idea.human">Human direction.</span><span data-i18n="idea.machine">Machine extension.</span><span data-i18n="idea.public">Public transformation.</span></div>' +
        '<p data-reveal data-i18n="idea.copy">The Renaissance connected art, science, architecture and public knowledge. Neo Renaissance stages their contemporary convergence through artists, machines and participating guests.</p>' +
      '</div>' +
      '<div class="idea-visual">' +
        '<div class="idea-plate">' +
          '<img src="https://api.grove.storage/19a84a72cd1a9914ab642933795ab0089e179e6d614d22495ad62e86aa7b2c54" alt="Winged classical figure among clouds and streams of binary code">' +
          '<div class="dither-screen" aria-hidden="true"></div>' + orbitalSvg("idea-orbit") +
          '<i class="idea-frost" aria-hidden="true"></i>' +
          '<canvas class="idea-decode" aria-hidden="true"></canvas>' +
        '</div>' +
        '<blockquote class="idea-engraved"><p data-i18n="idea.code">Art, music, technology, culture, AI, code, community, interaction, hospitality and media operate as one environment.</p></blockquote>' +
      '</div>' + star("idea-star") +
    '</section>',

    '<section class="fr-slide fr-event" data-slide-id="event" data-scene="event-map" data-label="The event">' +
      frameTop("03", "event") +
      '<div class="fr-reading event-heading">' +
        '<span class="eyebrow" data-reveal data-i18n="event.kicker">THE EVENT</span>' +
        '<h2 data-reveal>' + event.displayDate.toUpperCase() + '</h2>' +
        '<p class="venue-lock" data-reveal>' + event.venue.toUpperCase() + '<br>' + event.city.toUpperCase() + '</p>' +
        '<p class="event-status" data-reveal data-i18n="event.status">CREATIVE AI COMMUNITY EVENT · ART WEEK MEXICO CITY 2027 · HOST VENUE: ' + event.venue.toUpperCase() + '</p>' +
      '</div>' +
      '<div class="event-operating-map" data-reveal>' +
        conceptNode("event-core", "venue", '<strong>' + event.workshopCapacity + '</strong><span data-i18n="event.seatedWorkshop">SEATED WORKSHOP</span><em>+' + event.afterPartyGuests + '</em><small data-i18n="event.afterParty">AFTER PARTY</small>', event.venue + " and the event format") +
        orbitalSvg("event-orbit") +
      '</div>' +
      roomHuds() +
      lineupTable() +
    '</section>',

    // 04. The workshop is the half of the night the venue has to plan around:
    // four seated hours for 100, and at 21:00 the room becomes the night.
    '<section class="fr-slide fr-workshop" data-slide-id="workshop" data-scene="structured" data-label="The workshop">' +
      frameTop("04", "workshop") +
      '<div class="workshop-heading" data-decode>' +
        '<span class="eyebrow" data-reveal data-i18n="workshop.kicker">CREATIVE AI COMMUNITY EVENT</span>' +
        '<h2 data-reveal data-i18n="workshop.title">A HANDS-ON ART + AI WORKSHOP.</h2>' +
        '<p data-reveal data-i18n="workshop.copy">Four seated hours built for people working across the arts. Visual artists, curators, designers, musicians and creative studios work hands-on with a choice of creative AI tools across visual art, installations, moving image and sound, led from the screen at the front of the room. When it closes at 21:00, the room becomes the night.</p>' +
      '</div>' +
      '<div class="workshop-phases" data-decode>' +
        conceptNode("workshop-phase", "workshop-session",
          '<span>' + event.workshopStart + ' → ' + event.workshopEnd + '</span><strong>' + event.workshopCapacity + '</strong>' +
          '<b data-i18n="workshop.phaseSeated">SEATED WORKSHOP</b>' +
          '<small data-i18n="workshop.phaseSeatedNote">A chair for every attendee, and the venue screen carrying the session.</small>',
          "the seated workshop") +
        conceptNode("workshop-phase", "workshop-afterparty",
          '<span>' + event.afterPartyStart + ' → ' + event.afterPartyEnd + '</span><strong>+' + event.afterPartyGuests + '</strong>' +
          '<b data-i18n="workshop.phaseNight">AFTER PARTY</b>' +
          '<small data-i18n="workshop.phaseNightNote">The floor opens at 21:00 for 120 further guests, on top of the attendees who stay on.</small>',
          "the after party") +
      '</div>' +
      '<div class="workshop-clock" data-decode>' +
        '<span class="workshop-clock-label" data-i18n="workshop.runOfShow">RUN OF SHOW</span>' +
        '<div>' + workshopClock.map(clockStep).join("") + '</div>' +
      '</div>' +
      '<div class="workshop-asks" data-decode>' +
        '<span data-i18n="workshop.asksLabel">WHAT THE WORKSHOP NEEDS FROM THE VENUE</span>' +
        '<div>' + workshopAsks.map(askItem).join("") + '</div>' +
      '</div>' +
    '</section>',

    '<section class="fr-slide fr-audience" data-slide-id="audience" data-scene="badges" data-label="The audience">' +
      frameTop("05", "audience") +
      '<div class="audience-copy">' +
        '<span class="eyebrow" data-reveal data-i18n="audience.kicker">THE AUDIENCE</span>' +
        '<h2 data-reveal data-i18n="audience.title">EXPECTED GUESTS.</h2>' +
        '<p data-reveal data-i18n="audience.copy">Artists, musicians, builders, founders, collectors, curators, creators, media, operators and selected cultural guests.</p>' +
        '<p data-reveal data-i18n="audience.openCopy">This is the expected Neo Renaissance audience, not the absolute venue population. Where operationally agreed, the venue can continue receiving its regular clientele, and those guests can discover and participate in selected activities.</p>' +
      '</div>' +
      '<div class="role-orbit" aria-label="Neo Renaissance audience roles">' + orbitalSvg("role-orbit-lines") +
        roles.map(function (role, index) { return roleBadge(role, "role-pos-" + (index + 1)); }).join("") +
        '<div class="role-orbit-core" data-crystallize>' + axisMark("gold") + '<span data-i18n="audience.accessState">TARGET AUDIENCE</span></div>' +
      '</div>' + star("audience-star") +
    '</section>',

    '<section class="fr-slide fr-format" data-slide-id="program" data-scene="structured" data-label="Event format">' +
      frameTop("06", "event-format") +
      '<div class="format-titlebar"><div><span class="eyebrow" data-reveal>EVENT FORMAT</span><h2 data-reveal>ONE ROOM. SIX OPERATING LAYERS.</h2></div><p data-reveal>Neo Renaissance puts culture, media capture, access, hospitality, AI and code into one authored environment.</p></div>' +
      '<div class="event-format-map">' +
        '<div class="format-hub" aria-hidden="true">' + axisMark("gold") + '</div>' +
        formatGroups.map(formatGroup).join("") +
      '</div>' +
    '</section>',

    '<section class="fr-slide fr-system-flow" data-slide-id="roles" data-scene="structured" data-label="How it works">' +
      frameTop("07", "how-it-works") +
      '<div class="system-flow-heading"><span class="eyebrow" data-reveal>SYSTEM DESIGN</span><h2 data-reveal>HOW IT WORKS.</h2></div>' +
      '<div class="system-cycle" data-crystallize>' + orbitalSvg("system-cycle-rings") +
        '<div class="system-cycle-hub">' + axisMark("gold") + '<b>AXIS</b></div>' +
        systemCycle.map(cycleNode).join("") +
      '</div>' +
      '<div class="system-phase phase-a" data-decode>' + conceptNode("phase-card", "phase-produce", '<i>A</i><b>FUND + PRODUCE</b><p>AXIS authors the format, activities, validation and reward layer before doors open.</p>', "fund and produce") + '</div>' +
      '<div class="system-phase phase-b" data-decode>' + conceptNode("phase-card", "phase-live", '<i>B</i><b>ON-SITE FLOW</b><p>Guests enter, act, validate, unlock rewards and advance through the live participation system.</p>', "on-site flow") + '</div>' +
      '<div class="system-phase phase-c" data-decode>' + conceptNode("phase-card", "phase-report", '<i>C</i><b>CAPTURE + DOCUMENT</b><p>AXIS documents the night and delivers participation and media evidence.</p>', "capture and document") + '</div>' +
    '</section>',

    '<section class="fr-slide fr-components" data-slide-id="missions" data-scene="structured" data-label="Experience components">' +
      frameTop("08", "experience-components") +
      '<div class="components-copy"><span class="eyebrow" data-reveal>EXPERIENCE COMPONENTS</span><h2 data-reveal>THE FORMAT STARTS WITH THE GUEST.</h2><p data-reveal>Every activity is distributed across four blocks. Nothing exists as isolated logo placement.</p>' +
        '<div class="components-activities" data-reveal><span>ACTIVITY TYPES ON THE FLOOR</span><div>' + missions.map(function (name) {
          var slug = name.toLowerCase();
          return conceptNode("mission-badge", "mission-" + slug, '<img loading="lazy" src="' + groveMediaUrl(root + '/badges/missions/' + slug + '.svg') + '" alt="' + name + ' activity badge"><span>' + name + '</span>', name.toLowerCase() + " activity");
        }).join("") + '</div></div>' +
      '</div>' +
      '<div class="components-diagram" data-crystallize>' +
        '<div class="components-donut"><i></i><div><b>TOTAL</b><span>EXPERIENCE<br>SYSTEM</span><p>Activity, action, validation, reward, media and documentation operate as one whole.</p></div></div>' +
        conceptNode("component-call cc1", "component-rewards", '<i>' + glyph("star") + '01</i><b>REWARDS</b><strong>GUEST VALUE</strong><p>Benefits unlock through participation, not through purchase.</p>', "rewards") +
        conceptNode("component-call cc2", "component-operations", '<i>' + glyph("staff") + '02</i><b>OPERATIONS</b><strong>ON-SITE FLOW</strong><p>Staff guidance, access, validation and redemption.</p>', "operations") +
        conceptNode("component-call cc3", "component-capture", '<i>' + glyph("camera") + '03</i><b>CAPTURE</b><strong>MEDIA PRODUCTION</strong><p>Photography, video, environment and testimonials.</p>', "capture") +
        conceptNode("component-call cc4", "component-integration", '<i>' + glyph("screen") + '04</i><b>INTEGRATION</b><strong>VISUAL SYSTEMS</strong><p>Venue screens, mapping, onboarding and activity states.</p>', "integration") +
      '</div>' +
      '<div class="components-takeaway" data-reveal>' + axisMark("ivory") + '<p>Guests experience the function.<br>The room produces the evidence.</p></div>' +
    '</section>',

    '<section class="fr-slide fr-reward-flow" data-slide-id="brand-function" data-scene="structured" data-label="Creative AI to screen">' +
      frameTop("08", "creative-ai-to-screen") +
      '<div class="reward-heading"><span class="eyebrow" data-reveal>SYSTEM DESIGN</span><h2 data-reveal>CODE BECOMES SOUND. CODE BECOMES IMAGE.</h2></div>' +
      '<div class="reward-compare">' +
        '<div class="giveaway-card" data-decode><span>WHAT CREATIVE AI DOES</span><ul><li>Interprets guest intent</li><li>Assists the coding process</li><li>Generates and modifies code</li><li>Works inside controlled limits</li><li>Operates live in the room</li></ul></div>' +
        '<div class="axis-system-card" data-decode><span>WHAT THE RUNTIME DOES</span><ul><li>Executes the controlled code</li><li>Applies Neo Renaissance visual rules</li><li>Renders the final output</li><li>Routes to venue screens</li><li>Holds a fallback scene</li></ul></div>' +
      '</div>' +
      '<div class="reward-cycle" data-crystallize>' +
        '<div class="reward-cycle-hub">' + axisMark("gold") + '<b>LIVE</b><p>Guest intent becomes code, and code becomes the room.</p></div>' +
        rewardStep("rs1", "flow-guest", "01", "guests", "GUEST", "guest input") +
        rewardStep("rs2", "flow-creative-ai", "02", "spark", "CREATIVE AI", "Creative AI") +
        rewardStep("rs3", "flow-creative-ai-code", "03", "code", "CREATIVE CODING", "Creative coding") +
        rewardStep("rs4", "flow-code", "04", "file", "CODE", "code generation") +
        rewardStep("rs5", "flow-rules", "05", "grid", "FR VISUAL RULES", "Neo Renaissance visual rules") +
        rewardStep("rs6", "flow-render", "06", "projector", "RENDER", "render") +
        rewardStep("rs7", "flow-screens", "07", "screen", "VENUE SCREENS", "venue screens") +
        rewardStep("rs8", "flow-fallback", "08", "shield", "SAFE FALLBACK", "safe fallback") +
      '</div>' +
      '<div class="reward-memory" data-decode><span>VISUAL CONTROL</span><p>Guest prompts never produce arbitrary output. Every live result is constrained by the Neo Renaissance visual language before it reaches a screen.</p><div><i>UNCONTROLLED PROMPT</i><b>RANDOM STYLE</b><strong>VS</strong><i>CONSTRAINED SYSTEM</i><b>STILL NEO RENAISSANCE</b></div></div>' +
    '</section>',

    '<section class="fr-slide fr-leaderboard" data-slide-id="leaderboard" data-scene="leaderboard" data-label="Live leaderboard">' +
      frameTop("10", "leaderboard") +
      '<div class="leaderboard-heading"><div><span class="eyebrow" data-reveal data-i18n="leaderboard.kicker">LIVE LEADERBOARD</span><h2 data-reveal data-i18n="leaderboard.title">PARTICIPATION BECOMES VISIBLE.</h2></div></div>' +
      '<div class="leaderboard-shell" data-crystallize>' +
        '<div class="leaderboard-head"><span data-i18n="leaderboard.rank">RANK</span><span data-i18n="leaderboard.participant">PARTICIPANT</span><span data-i18n="leaderboard.role">ROLE</span><span data-i18n="leaderboard.missions">ACTIVITIES</span><span data-i18n="leaderboard.action">ACTION</span><span data-i18n="leaderboard.score">SCORE</span><span data-i18n="leaderboard.reward">REWARD</span></div>' +
        '<div id="leaderboard-rows" class="leaderboard-rows" aria-hidden="true"></div>' +
        '<table id="leaderboard-semantic" class="sr-only"><caption>Live participation ranking interface</caption><thead><tr><th>Rank</th><th>Participant</th><th>Role</th><th>Activities</th><th>Action</th><th>Score</th><th>Reward</th></tr></thead><tbody></tbody></table>' +
      '</div>' + star("leader-star") +
    '</section>',

    '<section class="fr-slide fr-deliverables" data-slide-id="measurement" data-scene="structured" data-label="Measurement">' +
      frameTop("11", "measurement") +
      '<div class="deliverables-heading"><span class="eyebrow" data-reveal>MEASUREMENT + MEDIA</span><h2 data-reveal>AXIS OPERATES A MEASURED EVENT.</h2><p data-reveal>Production assets and verified operational records are separated, so the night can be understood as both cultural output and system performance.</p></div>' +
      '<div class="media-included" data-reveal><h3>MEDIA PRODUCTION INCLUDED</h3><div>' + mediaDeliverables.map(deliverableButton).join("") + '</div></div>' +
      '<div class="report-included" data-crystallize><h3>POST-EVENT DELIVERY</h3><div>' + reportDeliverables.map(deliverableButton).join("") + '</div></div>' +
      '<div class="deliverables-note" data-reveal><b>MEASURED</b><span>Attendance · check-ins · activity participation · Creative AI activations · live coding interaction · reward redemption · hospitality usage · screen interactions · content produced</span></div>' +
    '</section>',

    '<section class="fr-slide fr-offer" data-slide-id="event-partner" data-scene="structured" data-label="Art Week activity layer">' +
      frameTop("09", "activity-layer") +
      '<div class="offer-heading"><span class="eyebrow" data-reveal>WHAT AXIS BRINGS</span><h2 data-reveal>ART WEEK ACTIVITY LAYER.</h2></div>' +
      '<div class="offer-card" data-decode>' +
        '<div class="offer-card-head"><div><span>NEO RENAISSANCE</span><b>1 NIGHT</b><small>' + event.displayDate.toUpperCase() + ' · ' + event.venue.toUpperCase() + '</small></div>' + conceptNode("offer-status", "community-status", '<span>CREATIVE AI COMMUNITY EVENT</span><b>MEXICO CITY | ART AND CREATIVE AI</b>', "Creative AI community event status") + '</div>' +
        '<p>The night opens with a Creative AI community workshop for artists and creative practitioners, then runs as Neo Renaissance. Additional Art Week and technology partners take part through small, distributed, digital-first activities integrated into the event.</p>' +
        '<div class="offer-enforce">SMALL · DISTRIBUTED · INTERACTIVE · INTEGRATED. NOT A CONFERENCE HALL, AN EXPO OR A BOOTH FARM.</div>' +
        '<div class="offer-budget"><span>WHERE AXIS INVESTS</span>' +
          event.allocation.map(allocationCell).join("") +
        '</div>' +
        '<div class="offer-proof"><span>AI INFRASTRUCTURE</span><span>DEVELOPER PRODUCTS</span><span>ONCHAIN + PAYMENTS</span><span>DIGITAL ART</span><span>HARDWARE</span><span>CONSUMER TECH</span></div>' +
      '</div>' +
    '</section>',

    // The offer used to be one slide carrying both the argument and the whole
    // inventory. The inventory is its own page now, so both can breathe.
    '<section class="fr-slide fr-operates" data-slide-id="event-partner-operates" data-scene="structured" data-label="What AXIS operates">' +
      frameTop("10", "axis-operates") +
      '<div class="operates-heading">' +
        '<span class="eyebrow" data-reveal>WHAT AXIS BRINGS</span>' +
        '<h2 data-reveal>AXIS OPERATES.</h2>' +
        '<p data-reveal>Everything below is authored, funded or run by AXIS. The venue provides the room, the bar and the screens.</p>' +
      '</div>' +
      '<div class="offer-inventory" data-reveal><div>' + offerItems.map(offerItem).join("") + '</div></div>' +
      '<div class="offer-cycle" data-reveal><span>DISCOVER</span><i>→</i><span>PARTICIPATE</span><i>→</i><span>VALIDATE</span><i>→</i><span>DRINK / REWARD</span><i>→</i><span>DOCUMENT</span></div>' +
    '</section>',

    '<section class="fr-slide fr-presenting creative-ai-slide" data-slide-id="presenting" data-scene="creative-ai-stream" data-label="Creative AI community event">' +
      '<header class="fr-frame-top creative-ai-frame-top" data-reveal>' +
        '<div class="fr-lockup"><span class="creative-ai-community-label">ART + CREATIVE AI</span></div>' +
        '<div class="fr-coordinate"><span>10 / 11</span><span data-i18n="nav.creative-ai">CREATIVE AI</span></div>' +
      '</header>' +
      '<div class="creative-ai-body">' +
        '<div class="creative-ai-copy">' +
          '<span class="eyebrow" data-reveal data-i18n="creative-ai.kicker">MEXICO CITY | ART AND CREATIVE AI</span>' +
          '<h2 data-reveal data-i18n="creative-ai.title">AN OPEN WORKSHOP FOR ARTISTS.</h2>' +
          '<p class="creative-ai-meta" data-reveal>ART WEEK MEXICO CITY 2027 · ' + event.city.toUpperCase() + '<br>' + event.workshopCapacity + ' SEATED ATTENDEES · ' + event.workshopStart + ' → ' + event.workshopEnd + '</p>' +
          '<p class="creative-ai-organizers" data-reveal data-i18n="creative-ai.organizers">A COMMUNITY EVENT ORGANIZED BY AXIS AND THE CREATIVE COMMUNITY</p>' +
          '<p class="creative-ai-host" data-reveal data-i18n="creative-ai.host">HOST VENUE: ' + event.venue.toUpperCase() + '</p>' +
        '</div>' +
        '<div class="creative-ai-object" data-crystallize>' + communityBadge() + '</div>' +
        '<div class="creative-ai-markers" data-reveal>' +
          conceptNode("creative-ai-marker", "creative-ai-access", '<span>CREATIVE TOOLS FOR ATTENDEES</span>', "Creative tools for attendees") +
          conceptNode("creative-ai-marker", "creative-ai-resources", '<span>WORKSHOP RESOURCES</span>', "Workshop resources") +
          conceptNode("creative-ai-marker", "creative-ai-ai", '<span>HANDS-ON SESSION</span>', "the hands-on session") +
          conceptNode("creative-ai-marker", "creative-ai-code", '<span>CREATIVE CODING</span>', "Creative coding") +
          conceptNode("creative-ai-marker", "creative-ai-live-creation", '<span>LIVE CREATION</span>', "live creation") +
          conceptNode("creative-ai-marker", "creative-ai-community", '<span>COMMUNITY INTERACTION</span>', "community interaction") +
        '</div>' +
      '</div>' +
    '</section>',

    '<section class="fr-slide fr-signature" data-slide-id="signature" data-scene="signature-product" data-label="Neo Renaissance at the venue">' +
      frameTop("14", "venue") +
      '<div class="signature-heading"><span class="eyebrow" data-reveal data-i18n="venue.kicker">VENUE INTEGRATION</span><h2 data-reveal>NEO RENAISSANCE<br>AT ' + event.venue.toUpperCase() + '.</h2><p data-reveal data-i18n="venue.definition">A proposed experience flow across the night. Zones are conceptual until the venue technical inventory is confirmed.</p></div>' +
      '<div class="signature-stage" data-crystallize>' + orbitalSvg("signature-orbit") +
        '<div class="venue-core"><b>' + event.venue.toUpperCase() + '</b><span>' + event.city.toUpperCase() + '</span><small>' + event.displayDate.toUpperCase() + '</small></div>' +
        '<div class="venue-zones">' + venueZones.map(function (zone, index) {
          return conceptNode("venue-zone vz-" + (index + 1), zone[0],
            '<i>' + glyph(zone[2]) + '</i><span><em>' + String(index + 1).padStart(2, "0") + '</em>' + zone[1] + '</span>',
            zone[1].toLowerCase());
        }).join("") + '</div>' +
      '</div>' +
      '<p class="signature-note" data-reveal data-i18n="venue.note">Neo Renaissance guests and existing venue clientele can occupy the same environment where agreed. This is an event layer inside the venue, not a closed bubble.</p>' +
    '</section>',

    '<section class="fr-slide fr-continuation" data-slide-id="continuation" data-scene="continuation" data-label="Production and requirements">' +
      frameTop("15", "production") +
      '<div class="continuation-heading"><span class="eyebrow" data-reveal data-i18n="continuation.kicker">BEFORE / LIVE / AFTER</span><h2 data-reveal data-i18n="continuation.title">WHAT AXIS OPERATES. WHAT THE VENUE PROVIDES.</h2></div>' +
      '<div class="temporal-system" data-crystallize>' + orbitalSvg("temporal-orbit") +
        '<div class="time-core"><b>NEO<br>RENAISSANCE</b><span>' + event.displayDate.toUpperCase() + '</span></div>' +
        conceptNode("time-state ts1", "time-before", '<span data-i18n="continuation.world">BEFORE</span><b data-i18n="continuation.before">LOAD-IN</b><small data-i18n="continuation.beforeCopy">Technical access · rehearsal · soundcheck · screen routing</small>', "before the event") +
        conceptNode("time-state ts2", "time-live", '<span data-i18n="continuation.people">LIVE</span><b data-i18n="continuation.live">THE NIGHT</b><small data-i18n="continuation.liveCopy">Programming · Creative AI activity · live coding · hospitality</small>', "live event operation") +
        conceptNode("time-state ts3", "time-after", '<span data-i18n="continuation.systems">AFTER</span><b data-i18n="continuation.after">DOCUMENTATION</b><small data-i18n="continuation.afterCopy">Content · recap material · participation summary</small>', "after the event") +
        conceptNode("time-state ts4", "time-continuation", '<span data-i18n="continuation.proof">REQUIRED</span><b>SCREENS</b><small data-i18n="continuation.screens">VENUE-PROVIDED DISPLAY INFRASTRUCTURE REQUIRED</small>', "screen requirement") +
      '</div>' +
      '<div class="venue-requirements" data-reveal><span>VENUE PROVIDES</span><div>' + venueRequirements.map(function (req) {
        return conceptNode("requirement-item", req[0], '<i>' + glyph(req[3]) + '</i><span><b>' + req[1] + '</b><small>' + req[2] + '</small></span>', req[1].toLowerCase());
      }).join("") + '</div></div>' +
    '</section>',

    '<section class="fr-slide fr-close" data-slide-id="close" data-scene="closing" data-label="Close">' +
      '<div class="close-poster" data-decode><img loading="lazy" src="' + poster + '" alt="Official Neo Renaissance poster"></div>' +
      '<div class="close-panel" data-decode>' +
        '<div class="close-lockup" data-reveal>' + axisMark("gold") + '<div><span>AXIS</span><small data-i18n="brand.artWeek">ART WEEK MEXICO CITY EDITION</small></div></div>' +
        '<span class="eyebrow" data-reveal data-i18n="close.kicker">NEO RENAISSANCE AT ' + event.venue.toUpperCase() + '</span>' +
        '<div class="close-offers" data-reveal>' +
          conceptNode("close-offer is-presenting", "community-status", '<span data-i18n="close.official">CREATIVE AI COMMUNITY WORKSHOP, THEN THE NIGHT</span><strong>' + event.workshopCapacity + ' + ' + event.afterPartyGuests + '</strong>', "the Creative AI community event") +
          conceptNode("close-offer", "close-hospitality", '<span data-i18n="close.hospitality">COMPLIMENTARY HOSPITALITY</span><strong data-i18n="close.hospitalityValue">FUNDED BY AXIS</strong>', "complimentary hospitality funded by AXIS") +
        '</div>' +
        '<div class="allocation" data-reveal><span class="allocation-label">WHERE AXIS INVESTS</span>' + event.allocation.map(function (entry) {
          return conceptNode("allocation-item", entry.id, '<b>' + entry.title + '</b><small>' + entry.note + '</small>', entry.title.toLowerCase());
        }).join("") + '</div>' +
        '<div class="close-event" data-reveal><b>' + event.displayDate.toUpperCase() + '</b><span>' + event.venue.toUpperCase() + ' · ' + event.city.toUpperCase() + '</span><strong>NEO RENAISSANCE</strong><a href="https://axis.show" target="_blank" rel="noopener noreferrer">AXIS.SHOW</a></div>' +
      '</div>' + star("close-star") +
    '</section>'
  ];

  var artistModal = '<div class="artist-modal" id="artist-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="artist-modal-name" aria-describedby="artist-modal-bio">' +
    '<div class="artist-modal-backdrop" data-artist-modal-close></div>' +
    '<article class="artist-modal-panel" tabindex="-1">' +
      '<button class="artist-modal-close" type="button" data-artist-modal-close aria-label="Close artist profile"><span aria-hidden="true">×</span></button>' +
      '<div class="artist-modal-plate" aria-hidden="true">' + orbitalSvg("artist-modal-rings") +
        '<span class="artist-modal-monogram" id="artist-modal-monogram">AX</span>' +
        '<span class="artist-modal-tag" id="artist-modal-tag"></span>' + star("artist-modal-star") +
      '</div>' +
      '<div class="artist-modal-copy">' +
        '<span class="artist-modal-kind" id="artist-modal-kind">ARTIST</span>' +
        '<h2 id="artist-modal-name">ARTIST</h2>' +
        '<p class="artist-modal-discipline" id="artist-modal-discipline"></p>' +
        '<p class="artist-modal-bio" id="artist-modal-bio"></p>' +
        '<dl class="artist-modal-facts" id="artist-modal-facts"></dl>' +
        '<a class="artist-modal-link" id="artist-modal-link" href="#" target="_blank" rel="noopener noreferrer"><span id="artist-modal-link-label">VIEW ARTIST</span><i aria-hidden="true">↗</i></a>' +
        '<span class="artist-modal-foot">AXIS · NEO RENAISSANCE · LINE UP</span>' +
      '</div>' +
    '</article>' +
  '</div>';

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
      '</div>' +
    '</article>' +
  '</div>';

  var stage = document.getElementById("stage");
  if (stage) stage.innerHTML = slides.join("") + artistModal + conceptModal;
})();
