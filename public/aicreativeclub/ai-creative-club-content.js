function groveMediaUrl(key) {
  var urls = {
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/collector.svg": "https://api.grove.storage/f604b223393b45bfc3364ceb0cd627b683e574abfd911886cc9dfbec36d32ab1",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/operator.svg": "https://api.grove.storage/af3a857e486fe73723df458a082f1399cf89ab1d031f5640cd46f49a39963335",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/intervene.png": "https://api.grove.storage/8e0934bb2dfc7f0747fb6ebb8e7682a10f330d8d092dda8ccc5d750ebdfce027",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/intervene.svg": "https://api.grove.storage/89256c0863dc2e5004e46d1cf85b551cebed878961df5edc0bdd11f725200f1a",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/builder.svg": "https://api.grove.storage/d224e158bcad7627133d8beff653d5d5e6171d98ddc4907cc981c45b32d487d4",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/creator.svg": "https://api.grove.storage/e6d9b93202e78b156002e204a639e08cf172b3f8b2f4d8f7068f4cd3f436e07f",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/partner.svg": "https://api.grove.storage/39ed87c7ac4b10803502fd1e66918250c00125acbff0c628bfb0adefd032d2bd",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/check-in.png": "https://api.grove.storage/2b5c4b2e3b8b8bad1e2707bc36b539c06162e754173d8a32efb6151666ed0adb",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/check-in.svg": "https://api.grove.storage/4ddd6b117913635987103fad1b8107051739e60b8fdf7407dd880c0e8cfa52e1",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/complete.png": "https://api.grove.storage/56ad61f3bfc1aa351e9ce22fd3f96c6c437488cc8c3443fd31e7a9831bd91f93",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/complete.svg": "https://api.grove.storage/f8c2cb43ef2de8215c4c4929a04432733ef0dd4fef5369827c72564ccdd356d1",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/artist.svg": "https://api.grove.storage/011d9a7818f2179c792479b0b473dfef5ef03466075903516b23619b77699b80",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/trader.svg": "https://api.grove.storage/7797d7e1cce876df43b64fccbba5e5f04dbc38cf7ca47259e3acaae51288913d",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/collect.png": "https://api.grove.storage/5bc5eca77a117d9c423fcdc67623c05c8d73073c7694934febf749f15233a5a4",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/collect.svg": "https://api.grove.storage/3580146973d8aae3fc0a1195435538787554d8c22075636dd23f24e03ff2fc68",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/connect.png": "https://api.grove.storage/349afb0fc966dcc966eb55beaa2ebf9c832c9014e357d09f9b7b4e806c5e319b",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/connect.svg": "https://api.grove.storage/796a3e049e3a24376810330851fbf5e677a24f5a646ca9bb3e9e54d64d734290",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/agent.svg": "https://api.grove.storage/73d6362bf64756f1de5177bec806e72711c6170c77a7442bc1f91c0286ffa2c7",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/guest.svg": "https://api.grove.storage/df01e201a358ee10823754a43b018d28b209be6863d3cf03a624257ee0c3f214",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles-noir/press.svg": "https://api.grove.storage/14b9c7b6043a18710395c518b6727b15f7a7bf0db4bd45fd563efa61645faa0d",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/create.png": "https://api.grove.storage/b2558f7498eaf9791988397d109e4874a50a767ab2fb84eb56f9c8bdca74049e",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/create.svg": "https://api.grove.storage/3bf9714c8f7edf99f95b4bf6c94055ac90be83e912d7b495a9bb36f280de42a1",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/stream.png": "https://api.grove.storage/4242e205448241632988332b5ccbe3539acfb9c4cd24c53bb82f5aa34870d59b",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/stream.svg": "https://api.grove.storage/b650a52839fcb7f8dd621291c447b8c91c7b5e9399d2c9a8e0facea2121946e4",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/collector.png": "https://api.grove.storage/5626111801b355c1984e8378d438f6d09a8ac3a72563460e961309a32ac258e3",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/collector.svg": "https://api.grove.storage/69701a423dc2efebbe8726d60695fedfd106b5314b78cb9e069b9f2277d655c2",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/operator.png": "https://api.grove.storage/15611c2763e9d1b099424e3c1a42ea819709983a905cbc79302e0b9eaf7b4be2",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/operator.svg": "https://api.grove.storage/0d25c9226a8ccc4f600a2aacb250e3b72883560caf1c9b2c29c5f2930e9ca80e",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/logos/axis-mark-black.png": "https://api.grove.storage/f092748720fc54e3f432085cd227721b391058fd84b16479cba5677aa3877fd8",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/logos/axis-mark-ivory.png": "https://api.grove.storage/0fa9121458799884379b6d4a97356a806c275a0122e7a97d9d3c4693c81c9ff9",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/logos/axis-mark-white.png": "https://api.grove.storage/9ca75239905fdaf47120ba031064045374d9333a2a642a0cd563852d42048c94",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/vote.png": "https://api.grove.storage/a88a652489c141c9b817a93d2b512ce00e384e0293231af54f0741761608e653",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/missions/vote.svg": "https://api.grove.storage/034ea21d1b7611a20c39e9a93c746c3288e78cd1e4a750f7d00d183a8df28f34",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/builder.svg": "https://api.grove.storage/99467f127f5777e4658470179decff3767925a61caddd4eabb077c7b64baecda",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/creator.png": "https://api.grove.storage/c2afd902b2465b7d51cc4d9e32e7023a9f8ab7274eff58fa2592ebf49a72fa3b",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/creator.svg": "https://api.grove.storage/10d44b3d4b7b82b4a7c0abaea028c2985f09e0b450aeac63f7bc92bb3a4a02d4",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/partner.png": "https://api.grove.storage/faf58365dfc7efc3b83f97f8bd2b873c6dcd492fb2cbd1564bce7971e6b653b0",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/partner.svg": "https://api.grove.storage/28f01020f1c918683015f715754b8abb5e7ee9390ab4a42a057104a74dcd6001",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/logos/axis-mark-gold.png": "https://api.grove.storage/5eb37f90293b746c658a7251f90cea235a9be6ed8dc461a198962b8a225e70eb",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/logos/axis-mark-navy.png": "https://api.grove.storage/37bd34fc126902dcf588aa58d189e6ec5be778d4bbaba0bbb55759d0806fd4e6",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/logos/axis-mark-sage.png": "https://api.grove.storage/b41251481ccd86b6b560249a948c4e77c450b1aa0f34927334322de1c9cd4e83",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/artist.png": "https://api.grove.storage/2d3b2a619c0a0e41473167379800234ef2eea976041c6230a3895cb49cb3e203",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/artist.svg": "https://api.grove.storage/a1a1b5860a8861580bf739eb4948ce9da39a55e87eb2f40294ba862733362632",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/trader.svg": "https://api.grove.storage/7832a80270dc63f1b0ca6daeae6ff1b3282f5a2bff09178b959452eb82a73d86",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/agent.png": "https://api.grove.storage/2f831ee8b2474bea708196f7f135d6303a2baee4040612215d94e40365516f04",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/agent.svg": "https://api.grove.storage/424c5a1eb75759683d5813879abed478cc5ae55ead6c734edf89d28ba81586a1",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/guest.png": "https://api.grove.storage/0b16ceca0c10a3f949e46b0d155a4b809338372526aff26392fb132415d63c9d",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/guest.svg": "https://api.grove.storage/accfc02b52ed155d44a90e0ccf39311c09505c11814e7f8b84988382014a70aa",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/press.png": "https://api.grove.storage/02e29f6fa67d2ca885e6d821dcfbc5e175168af2271ed92faba2f6a038a4775d",
  "/aicreativeclub/brand-assets/aicreativeclub-brand-assets/badges/roles/press.svg": "https://api.grove.storage/e6b4d458fb894f926d6075c4b8795f7967b4655342892c6f25ac8d88297db890",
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

  var event = window.AI_CREATIVE_CLUB;
  var root = "/aicreativeclub/brand-assets/aicreativeclub-brand-assets";
  var orientation = document.documentElement.dataset.orientation || "horizontal";
  var poster = orientation === "vertical"
    ? "https://api.grove.storage/e34e72fd303d42c35037bf7af257bf27c0b7db6881a745682ac4051ba897d9b6"
    : "https://api.grove.storage/e34e72fd303d42c35037bf7af257bf27c0b7db6881a745682ac4051ba897d9b6";

  function axisMark(tone) {
    return '<img class="axis-mark" src="' + groveMediaUrl(root + '/logos/axis-mark-' + tone + '.png') + '" alt="AXIS">';
  }

  function frameTop(number, label, tone) {
    return '<header class="fr-frame-top" data-reveal>' +
      '<div class="fr-lockup">' + axisMark(tone || "ivory") +
      '<span>AXIS</span></div>' +
    '</header>';
  }

  function star(className) {
    return '<span class="gold-star ' + (className || "") + '" aria-hidden="true">+</span>';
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
  window.__aiCreativeClubGlyph = glyph;

  // An art community mark, independent of any AI provider.
  function communityBadge() {
    return '<div class="cc-badge"><svg viewBox="0 0 400 400" role="img" aria-label="Art and Creative AI · Mexico City">' +
      '<image href="https://api.grove.storage/23cb6b9c41ad43c9c1198512e62840b9f39988612e3d2858316671000daa2046" x="0" y="0" width="400" height="288" preserveAspectRatio="xMidYMid meet"/>' +
      '<text x="200" y="320" text-anchor="middle" fill="#FFFFFF" font-size="22">CREATE + DELEGATE</text>' +
      '<text x="200" y="352" text-anchor="middle" fill="#FFFFFF" font-size="16">MEXICO CITY · AXIS</text></svg></div>';
  }

  function orbitalSvg(className) {
    return '<svg class="orbital-svg ' + (className || "") + '" viewBox="0 0 800 800" aria-hidden="true">' +
      '<path class="orbit-line orbit-line-a" d="M90 180H400V90H710V620H400V710H90Z"></path>' +
      '<path class="orbit-line orbit-line-b" d="M180 310H620V490H180Z"></path>' +
      '<path class="orbit-line orbit-line-c" d="M90 400H710M400 90V710"></path>' +
      '<path class="orbit-line orbit-line-d" d="M90 620H260V180H540V620H710"></path>' +
      '<g class="orbit-nodes"><circle cx="91" cy="399" r="7"></circle><circle cx="628" cy="183" r="7"></circle><circle cx="691" cy="525" r="7"></circle></g>' +
    '</svg>';
  }

  function roleBadge(role, extraClass) {
    var slug = role.toLowerCase();
    return '<button class="role-badge concept-trigger ' + (extraClass || "") + '" type="button" data-role="' + role + '" data-concept-id="role-' + slug + '" aria-label="Open ' + role.toLowerCase() + ' role details" data-reveal>' +
      '<img loading="lazy" src="' + groveMediaUrl(root + '/badges/roles-noir/' + slug + '.svg') + '" alt="' + role + ' role badge">' +
      '<span class="role-caption">' + role + '</span>' +
    '</button>';
  }

  function conceptNode(className, id, content, label) {
    return '<button class="' + className + ' concept-trigger" type="button" data-concept-id="' + id + '" aria-label="Open details about ' + (label || id) + '">' + content + '</button>';
  }

  function systemItem(className, item) {
    // Descriptions live in the detail panel; the card shows the title only.
    var body = '<i>' + glyph(item[3]) + '</i><span><b>' + item[1] + '</b></span>';
    if (!item[0]) return '<div class="' + className + ' format-item-static">' + body + '</div>';
    return conceptNode(className, item[0], body, item[1]);
  }

  // Illustrative race for the tournament slide. Points live in a 1000 x 340
  // plot: y 170 is the shared starting capital, y 320 is liquidation.
  var raceTraders = [
    { id: "03", rank: "1", tone: "gold", pts: [[40,170],[110,179],[180,158],[250,165],[320,139],[390,148],[460,124],[530,131],[600,107],[670,116],[740,91],[810,80],[880,71],[960,60]] },
    { id: "01", rank: "2", tone: "ivory", pts: [[40,170],[110,158],[180,147],[250,153],[320,131],[390,136],[460,144],[530,128],[600,133],[670,122],[740,130],[810,116],[880,111],[960,108]] },
    { id: "04", rank: "3", tone: "dim", pts: [[40,170],[110,165],[180,178],[250,172],[320,186],[390,179],[460,193],[530,189],[600,202],[670,196],[740,206],[810,199],[880,193],[960,189]] },
    { id: "02", rank: "DSQ", tone: "dsq", pts: [[40,170],[110,152],[180,136],[250,155],[320,182],[390,207],[460,232],[530,268],[600,320]] },
  ];

  function tournamentRace() {
    var lines = raceTraders.map(function (t) {
      var d = t.pts.map(function (pt, i) { return (i ? "L" : "M") + pt[0] + " " + pt[1]; }).join("");
      return '<path class="race-line race-' + t.tone + '" d="' + d + '" data-pts=\'' + JSON.stringify(t.pts) + '\' clip-path="url(#race-clip)"></path>' +
        '<circle class="race-head race-' + t.tone + '" r="6" cx="40" cy="170"></circle>';
    }).join("");
    var grid = [60, 115, 225, 280].map(function (y) { return '<path class="race-grid" d="M40 ' + y + 'H960"></path>'; }).join("") +
      [290, 620].map(function (x) { return '<path class="race-grid race-phase-tick" d="M' + x + ' 20V330"></path>'; }).join("");
    var rows = raceTraders.map(function (t) {
      return '<div class="race-row race-row-' + t.tone + '" data-trader="' + t.id + '"><span class="race-rank" data-final="' + t.rank + '">&#8212;</span>' +
        '<span class="race-name"><b><span data-i18n="tournament.trader">TRADER</span> ' + t.id + '</b><small class="race-state"><span class="st-win" data-i18n="tournament.winner">PRIZE</span><span class="st-dsq" data-i18n="tournament.dsq">LIQUIDATED / DSQ</span></small></span>' +
        '<span class="race-pnl">+0.0%</span></div>';
    }).join("");
    return '<div class="race-board">' +
      '<div class="race-chart" data-reveal><div class="race-plot">' +
        '<svg viewBox="0 0 1000 340" aria-hidden="true"><defs><clipPath id="race-clip"><rect class="race-clip-rect" x="0" y="0" width="40" height="340"></rect></clipPath></defs>' +
          grid +
          '<path class="race-baseline" d="M40 170H960"></path><path class="race-floor" d="M40 320H960"></path>' +
          lines +
          '<g class="race-dsq-mark" transform="translate(600 320)"><circle r="15"></circle><path d="M-6 -6L6 6M6 -6L-6 6"></path></g>' +
          '<g class="race-win-mark" transform="translate(960 60)"><circle r="17"></circle><path d="M0 -9L2.6 -2.8 9 -2.8 3.8 1.2 5.8 7.6 0 3.8 -5.8 7.6 -3.8 1.2 -9 -2.8 -2.6 -2.8Z"></path></g>' +
          '<path class="race-cursor" d="M0 14V332" transform="translate(40 0)"></path>' +
        '</svg>' +
        '<span class="race-label race-label-start" data-i18n="tournament.start">SAME STARTING CAPITAL</span>' +
        '<span class="race-label race-label-floor" data-i18n="tournament.floor">LIQUIDATION = DSQ</span>' +
      '</div>' +
      '<div class="race-phases"><span data-x="40" style="left:4.0%" data-i18n="tournament.doors">DOORS OPEN</span><span data-x="290" style="left:29.0%" data-i18n="tournament.workshop">WORKSHOP</span><span data-x="620" style="left:62.0%" data-i18n="tournament.afterParty">AFTER PARTY</span><span data-x="960" style="left:96.0%" data-i18n="tournament.finalBell">FINAL BELL</span></div>' +
      '<small class="race-note" data-i18n="tournament.illustrative">ILLUSTRATIVE RACE</small></div>' +
      '<div class="race-table" data-reveal><div class="race-table-head"><span data-i18n="tournament.standings">LIVE STANDINGS</span><span data-i18n="tournament.profit">PROFIT</span></div>' + rows +
        '<p class="race-tba" data-i18n="tournament.tba">Prize and trader names to be announced.</p></div>' +
    '</div>';
  }

  var allocationGlyphs = {
    "budget-hospitality": "drink", "budget-production": "layers", "budget-audiovisual": "projector",
    "budget-programming": "code", "budget-creative-ai": "spark", "budget-digital-art": "gallery",
    "budget-activations": "target", "budget-media": "camera", "budget-operations": "staff",
  };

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

  // Category and title stay visible; descriptions live in the detail panel.
  function lineupCell(kind, id, nameKey, name, tagKey, tag, icon) {
    var attr = kind === "artist"
      ? 'data-artist-id="' + id + '" aria-haspopup="dialog"'
      : 'data-concept-id="' + id + '"';
    return '<button class="lineup-cell lineup-cell-' + kind + (icon ? ' has-icon' : '') + '" type="button" ' + attr +
      ' aria-label="Open details about ' + name + '">' +
      (icon ? '<i class="lineup-cell-icon">' + icon + '</i>' : '') +
      '<span class="lineup-cell-text"><span class="lineup-cell-tag"' + (tagKey ? ' data-i18n="' + tagKey + '"' : '') + '>' + tag + '</span>' +
      '<b' + (nameKey ? ' data-i18n="' + nameKey + '"' : '') + '>' + name + '</b></span>' +
    '</button>';
  }

  // Gallery rows carry the same icon as their detail panel.
  function artistCell(id) {
    var artist = window.AI_CREATIVE_CLUB_ARTISTS[id];
    var media = artist.monogramMedia;
    return lineupCell("artist", id, "", artist.name, "", artist.tag, media && media.type === "svg" ? media.markup : "");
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

  function lineupTable() {
    return '<div class="lineup-table" data-reveal>' +
      lineupRow("event.creators", "THE CREATORS", "event.creatorGroups", "LOCAL + INTERNATIONAL + ONSITE",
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
      '<i>' + glyph(item[3]) + '</i><span><b data-i18n="' + item[0] + '.title">' + item[1] + '</b><small data-i18n="' + item[0] + '.copy">' + item[2] + '</small></span>',
      item[1].toLowerCase());
  }

  function allocationCell(entry) {
    return conceptNode("budget-cell", entry.id, '<b>' + entry.title + '</b><small>' + entry.note + '</small>', entry.title.toLowerCase() + " investment");
  }

  var roles = ["ARTIST", "CREATOR", "AGENT", "PARTNER", "BUILDER", "GUEST", "COLLECTOR", "TRADER"];
  var missions = ["CONNECT", "CHECK-IN", "CREATE", "INTERVENE", "VOTE", "COLLECT", "STREAM", "COMPLETE"];
  var digitalArtists = ["national-artists", "international-artists", "onsite-creators"];

  var formatGroups = [
    { key: "a", letter: "A", title: "VISUAL SYSTEM", items: [
      ["format-screens", "VENUE SCREENS", "Venue display infrastructure carries the visual system.", "screen"],
      ["req-inputs", "DISPLAY ROUTING", "Inputs and routing connect the AXIS workstation.", "grid"],
      ["format-mapping", "VIDEO MAPPING", "Projected visuals authored for " + event.venue + ".", "projector"],
    ] },
    { key: "b", letter: "B", title: "ON-SITE MEDIA", items: [
      ["deliverable-clips", "SHORT VIDEO CLIPS", "Selected moments captured for sharing.", "film"],
      ["format-stream", "LIVE RECORDING", "Live or recorded capture produced on site.", "broadcast"],
      ["format-photo", "PHOTOGRAPHY", "Event archive, environment and post-event video.", "camera"],
    ] },
    { key: "c", letter: "C", title: "CONTENT PRODUCTION", items: [
      ["format-aftermovie", "AFTERMOVIE", "Edited recap material from the night.", "film"],
      ["format-testimonials", "TESTIMONIAL CAPTURE", "Guest and artist quotes when available.", "quote"],
      ["format-collectibles", "POST-EVENT COLLECTIBLES", "Digital collectibles serve as proof of participation in the event.", "cube"],
    ] },
    { key: "d", letter: "D", title: "ACCESS SYSTEM", items: [
      ["format-passport", "ACTIVITY PASSPORT", "Optional progress record; participation does not require a wallet or club account.", "passport"],
      ["format-nfc", "OPTIONAL NFC / QR", "A shortcut to resources; facilitators also offer direct or shared-screen access.", "nfc"],
      ["format-onboarding", "ONBOARDING SCREENS", "Clear instructions before any action begins.", "phone"],
    ] },
    { key: "e", letter: "E", title: "EVENT FLOW", items: [
      ["format-staff", "STAFF-GUIDED FLOW", "Staff supports actions, validation and exceptions.", "staff"],
      ["format-hospitality", "COMPLIMENTARY HOSPITALITY", "AXIS funds the drink allocation for the night.", "drink"],
      ["ask-registration", "ONE GUEST LIST", "Organizer-managed registration and check-in.", "list"],
    ] },
    { key: "f", letter: "F", title: "EVENT REPORT", items: [
      ["report-attendance", "ATTENDANCE", "Attendance and check-ins recorded.", "guests"],
      ["report-participation", "ACTIVITY PARTICIPATION", "Participation across the program.", "chart"],
      ["report-written", "POST-EVENT REPORT", "A concise record of the event and its results.", "file"],
    ] },
  ];

  var systemCycle = [
    ["system-produce", "AXIS PRODUCES THE FORMAT", "author"],
    ["system-build", "AXIS BUILDS THE ACTIVITY LAYER", "layers"],
    ["system-arrive", "GUESTS ARRIVE ON SITE", "arrive"],
    ["system-enter", "OPEN TOOL / ASK A GUIDE", "nfc"],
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
    ["report-participation", "ACTIVITY PARTICIPATION COUNT"], ["report-creative-ai", "CREATE + DELEGATE COMPLETIONS"],
    ["report-live-coding", "TOURNAMENT PARTICIPATION"], ["report-redemptions", "REWARD REDEMPTION COUNT"],
    ["report-hospitality", "HOSPITALITY USAGE"], ["report-screens", "SCREEN INTERACTIONS"],
    ["report-social", "SOCIAL ACTIONS"], ["report-written", "BRIEF WRITTEN REPORT"],
  ];

  var offerItems = [
    ["offer-concept", "AI Creative Club concept + creative direction"], ["offer-programming", "Workshop and tournament programming"],
    ["offer-live-coding", "Four-trader tournament coordination"], ["offer-creative-ai", "Creative AI activity integration"],
    ["offer-creative-ai-onboarding", "Creative AI onboarding flow"], ["offer-creative-ai-code", "Business workflow automation"],
    ["offer-interactive", "Interactive systems"], ["offer-digital-art", "Digital art + visual content"],
    ["offer-render", "Rendering workstation + routing"], ["offer-operators", "Technical operators"],
    ["offer-activations", "Club micro-activity coordination"], ["offer-media", "Media direction"],
    ["offer-artists", "Artist coordination"], ["offer-documentation", "Event documentation"],
    ["offer-hospitality", "Complimentary drink allocation funding"], ["offer-production", "Production coordination"],
    ["offer-guest-logic", "Guest-experience logic"], ["offer-activity-mechanics", "Activity mechanics"],
  ];

  var venueZones = [
    ["zone-entry", "ENTRY", "door"], ["zone-checkin", "CHECK-IN / DISCOVERY", "passport"],
    ["zone-social", "SOCIAL / HOSPITALITY", "drink"], ["zone-digital-art", "DIGITAL ART", "gallery"],
    ["zone-warmup", "BUSINESS CONTENT", "disc"], ["zone-creative-ai", "CREATIVE AI ACTIVITY", "spark"],
    ["zone-creative-ai-access", "TOOLS + RESOURCES", "lock"], ["zone-activations", "CLUB MICRO-ACTIVITIES", "grid"],
    ["zone-visuals", "LIVE VISUALS", "projector"], ["zone-live-coding", "TRADING TOURNAMENT", "chart"],
    ["zone-closing", "AFTER PARTY", "disc"], ["zone-media", "MEDIA", "camera"],
    ["zone-venue-clients", "VENUE CLIENT FLOW", "guests"],
  ];

  // Gates 17:00; workshop 17:30-21:00; after-party from 21:30.
  var workshopClock = [
    ["ask-early", "17:00", "GATES OPEN", "Guest arrival and check-in.", "door"],
    ["workshop-doors", "17:30", "WORKSHOP STARTS", "The hands-on session begins.", "passport"],
    ["workshop-reset", "21:00", "WORKSHOP ENDS", "Workshop closes; room reset before 21:30.", "arrive"],
    ["workshop-afterparty", "21:30", "AFTER PARTY", "Social continuation after the workshop.", "disc"],
  ];

  var workshopAsks = [
    ["ask-screen", "SCREEN ACCESS", "Venue screen for live demos.", "screen"],
    ["ask-registration", "ONE GUEST LIST", "Organizer-managed. Client guests included.", "list"],
    ["ask-client-passes", "CLIENT PASSES", "Invite guests on the client’s behalf.", "passport"],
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
      '<div class="cover-poster" data-crystallize><img src="https://api.grove.storage/ff1e7f18a392a3ec159ebf06f023b47231d0750dffc0585006b154dd58054a09" alt="The AI Creative Club gold crest"></div>' +
      '<div class="cover-data" data-reveal>' +
        '<h1>AI <em>Creative Club</em></h1>' +
        '<p>' + event.displayDate.toUpperCase() + '<br>' + event.city.toUpperCase() + '</p>' +
        '<div class="cover-axis" data-i18n="cover.poweredBy">POWERED BY: AXIS</div>' +
      '</div>' +
      orbitalSvg("cover-orbit") + star("cover-star") +
    '</section>',

    '<section class="fr-slide fr-event" data-slide-id="event" data-scene="event-map" data-label="The event">' +
      frameTop("02", "event") +
      '<div class="fr-reading event-heading">' +
        '<span class="eyebrow" data-reveal data-i18n="event.kicker">THE EVENT</span>' +
        '<h2 data-reveal>' + event.displayDate.toUpperCase() + '</h2>' +
        '<p class="venue-lock" data-reveal>' + event.venue.toUpperCase() + '<br>' + event.city.toUpperCase() + '</p>' +
      '</div>' +
      '<div class="event-operating-map" data-reveal>' +
        conceptNode("event-core", "venue", '<strong>' + event.workshopCapacity + '</strong><span data-i18n="event.seatedWorkshop">SEATED WORKSHOP</span><em>+' + event.afterPartyGuests + '</em><small data-i18n="event.afterParty">AFTER PARTY</small>', event.venue + " and attendance") +
        orbitalSvg("event-orbit") +
        conceptNode("event-node event-stop-workshop", "workshop-session", '<i>' + glyph("spark") + '</i><b data-i18n="idea.humanTitle">AI WORKSHOP</b><small>17:30 &mdash; 21:00</small>', "the AI workshop and evening progression") +
        conceptNode("event-node event-stop-tournament", "program-liveCoding", '<i>' + glyph("chart") + '</i><b data-i18n="event.liveCodingName">TRADING TOURNAMENT</b><small data-i18n="event.liveCodingNote">4 traders</small>', "the live trading tournament") +
        conceptNode("event-node event-stop-gallery", "program-gallery", '<i>' + glyph("gallery") + '</i><b data-i18n="event.gallery">THE GALLERY</b><small data-i18n="event.galleryRow">ONCHAIN ART &middot; ALL NIGHT</small>', "the gallery, onchain art and onsite creators") +
        conceptNode("event-node event-stop-after", "program-closing", '<i>' + glyph("disc") + '</i><b data-i18n="event.closingName">AFTER PARTY</b><small>21:30 &mdash; 02:00</small>', "the after party and community gathering") +
      '</div>' +
      lineupTable() +
    '</section>',

    '<section class="fr-slide fr-idea" data-slide-id="idea" data-scene="business-journey" data-label="The idea">' +
      frameTop("03", "idea") +
      '<div class="fr-reading fr-reading-left">' +
        '<span class="eyebrow" data-reveal data-i18n="idea.kicker">THE IDEA</span>' +
        '<h2 data-reveal data-i18n="idea.title">CREATE. COMPETE. CONNECT.</h2>' +
        '<div class="idea-journey" data-reveal><div class="journey-stage"><svg viewBox="0 0 300 260" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="66" y="30" width="155" height="194" rx="12"/><path d="M100 30v-12h155v194h-18" opacity=".35"/><rect x="86" y="52" width="115" height="110" rx="3"/><circle cx="166" cy="78" r="12"/><path d="m88 145 38-40 29 27 21-19 25 30M88 185h81M88 202h52"/><circle cx="224" cy="177" r="36" fill="#000" stroke="#C9A05B"/><path d="m216 161 23 16-23 16Z" fill="#FFF" stroke="none"/></svg><span><b data-i18n="idea.humanTitle">AI WORKSHOP</b><span data-i18n="idea.human">Create images and video. Build agents. Automate real work.</span></span></div><i class="journey-link" aria-hidden="true"><svg viewBox="0 0 100 30" fill="none"><path d="M2 15h90m-12-10 12 10-12 10" stroke="#C9A05B" stroke-width="2"/></svg></i><div class="journey-stage"><svg viewBox="0 0 300 260" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 222H272M30 30V222" opacity=".35"/><path class="idea-race-track" d="M32 176 75 183 115 135 155 150 205 83 260 42" stroke="#C9A05B"/><path class="idea-race-track" d="M32 176 75 153 115 163 155 122 205 136 260 98"/><path class="idea-race-track" d="M32 176 75 189 115 174 155 194 205 154 260 166" opacity=".65"/><path class="idea-race-track" d="M32 176 75 160 115 185 155 201 205 217 260 218" opacity=".35"/><path d="M260 28V224" stroke="#C9A05B" stroke-dasharray="4 8"/><circle cx="260" cy="42" r="10" stroke="#C9A05B"/><path d="m255 42 4 4 7-9"/></svg><span><b data-i18n="idea.machineTitle">TRADING TOURNAMENT</b><span data-i18n="idea.machine">Four traders. Equal starting capital. Live standings. One prize.</span></span></div><i class="journey-link" aria-hidden="true"><svg viewBox="0 0 100 30" fill="none"><path d="M2 15h90m-12-10 12 10-12 10" stroke="#C9A05B" stroke-width="2"/></svg></i><div class="journey-stage"><svg viewBox="0 0 300 260" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="idea-chain-link" d="M166 50h46M235 78v38M211 133h-40" stroke="#C9A05B"/><rect x="142" y="28" width="24" height="38" rx="5"/><rect x="212" y="28" width="42" height="42" rx="5"/><path d="M222 42h22M222 55h22"/><ellipse cx="102" cy="192" rx="51" ry="18"/><path d="M51 192v-27M153 192v-27"/><ellipse cx="102" cy="165" rx="51" ry="18"/><path d="M51 165v-27M153 165v-27"/><ellipse cx="102" cy="138" rx="51" ry="18"/><path d="m80 88 48-32 44 23 63-51m-23 0h23v23" stroke="#C9A05B"/><rect x="188" y="130" width="42" height="42" rx="9" transform="rotate(-20 209 151)"/><rect x="218" y="185" width="42" height="42" rx="9" transform="rotate(-20 239 206)"/><path d="m218 167 10 21M152 156l38-5" stroke="#C9A05B"/></svg><span><b data-i18n="idea.publicTitle">ONCHAIN</b><span data-i18n="idea.public">Explore wallets, onchain apps and investing beyond your business.</span></span></div></div>' +
      '</div>' +
    '</section>',

    // 04. The workshop is the half of the night the venue has to plan around:
    // four seated hours for 100, and at 21:00 the room becomes the night.
    '<section class="fr-slide fr-workshop" data-slide-id="workshop" data-scene="structured" data-label="The workshop">' +
      frameTop("04", "workshop") +
      '<div class="workshop-heading" data-decode>' +
        '<span class="eyebrow" data-reveal data-i18n="workshop.kicker">CREATIVE AI COMMUNITY EVENT</span>' +
        '<h2 data-reveal data-i18n="workshop.title">CREATE CONTENT. MAKE AI WORK.</h2>' +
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

    '<section class="fr-slide club-speakers" data-slide-id="speakers" data-scene="structured" data-label="Speakers">' +
      frameTop("05", "speakers") +
      '<div class="speakers-heading" data-reveal><span class="eyebrow" data-i18n="speakers.kicker">THE SPEAKERS</span><h2 data-i18n="speakers.title">TWO PRACTICES. SHARED POSSIBILITIES.</h2></div>' +
      '<div class="speakers-grid" data-reveal>' +
        '<article class="speaker-card"><div class="speaker-head"><img class="speaker-photo" src="https://api.grove.storage/aadab70c8e285e5f1d0ad731f5baecd021e5da64d099b4b8f5258763b9f5563a" alt="Anana" width="480" height="480" loading="lazy"><div><span class="speaker-index">01 / CREATE</span><h3>Anana</h3><span class="eyebrow" data-i18n="speakers.anana.role">ART + BUSINESS CONTENT</span></div></div><p data-i18n="speakers.anana.copy">Turn a visual brief into a base image, refine the result and explore video. Create assets for artistic practice, products and business communication.</p><div class="speaker-outcome" data-i18n="speakers.anana.result">TAKE HOME / A usable visual asset and the creative instructions behind it.</div></article>' +
        '<article class="speaker-card"><div class="speaker-head"><img class="speaker-photo" src="https://api.grove.storage/1850d436d0a6278bacfe03c7739ccff24e122344150d4415aff274aa6f5cf741" alt="Sunshine Vendetta" width="480" height="480" loading="lazy"><div><span class="speaker-index">02 / DELEGATE</span><h3>Sunshine Vendetta</h3><span class="eyebrow" data-i18n="speakers.sunshine.role">AGENT INTEGRATIONS</span></div></div><p data-i18n="speakers.sunshine.copy">Define a real task, organize its inputs and steps, and connect agents to useful tools. Review what runs, improve the result and keep reusable instructions.</p><div class="speaker-outcome" data-i18n="speakers.sunshine.result">TAKE HOME / A completed task and a reusable workflow specification.</div></article>' +
      '</div>' +
    '</section>',

    '<section class="fr-slide fr-audience" data-slide-id="audience" data-scene="badges" data-label="The audience">' +
      frameTop("05", "audience") +
      '<div class="audience-copy">' +
        '<span class="eyebrow" data-reveal data-i18n="audience.kicker">THE AUDIENCE</span>' +
        '<h2 data-reveal data-i18n="audience.title">EXPECTED GUESTS.</h2>' +
      '</div>' +
      '<div class="role-orbit" aria-label="AI Creative Club audience roles">' +
        '<span class="role-orbit-ring" aria-hidden="true"></span><span class="role-orbit-ring-inner" aria-hidden="true"></span>' +
        '<span class="role-orbit-comet" aria-hidden="true"><i></i></span>' +
        '<div class="role-orbit-hub" aria-hidden="true">' + axisMark("gold") + '<b>AXIS</b></div>' +
        roles.map(function (role, index) { return roleBadge(role, "role-pos-" + (index + 1)); }).join("") +
      '</div>' + star("audience-star") +
    '</section>',

    '<section class="fr-slide fr-format" data-slide-id="program" data-scene="structured" data-label="Event operations">' +
      frameTop("06", "event-format") +
      '<div class="format-titlebar"><div><span class="eyebrow" data-reveal>EVENT OPERATIONS</span><h2 data-reveal>HOW THE NIGHT RUNS.</h2></div></div>' +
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

    '<section class="fr-slide club-tournament-explainer" data-slide-id="tournament-explainer" data-scene="tournament-race" data-label="Trading tournament explained">' +
      frameTop("08", "tournament") +
      '<div class="tournament-heading" data-reveal><span class="eyebrow" data-i18n="tournament.kicker">TRADING TOURNAMENT</span><h2 data-i18n="tournament.title">SAME CAPITAL. HIGHEST PROFIT WINS.</h2><span class="race-live"><i aria-hidden="true"></i><b data-i18n="tournament.live">LIVE ALL NIGHT, WHILE THE EVENT RUNS</b></span></div>' +
      tournamentRace() +
      '<div class="race-rules">' +
        '<div class="race-rule"><i>01</i><b data-i18n="tournament.r1t">SAME START</b><p data-i18n="tournament.r1">All four traders begin with the same capital.</p></div>' +
        '<div class="race-rule"><i>02</i><b data-i18n="tournament.r2t">HIGHEST PROFIT WINS</b><p data-i18n="tournament.r2">When the tournament closes, the biggest profit takes the prize.</p></div>' +
        '<div class="race-rule"><i>03</i><b data-i18n="tournament.r3t">LIQUIDATED = DSQ</b><p data-i18n="tournament.r3">A liquidated account is disqualified on the spot.</p></div>' +
      '</div>' +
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

    '<section class="fr-slide fr-reward-flow" data-slide-id="brand-function" data-scene="workshop-loop" data-label="How the workshop runs">' +
      frameTop("08", "creative-ai-to-screen") +
      '<div class="reward-heading"><span class="eyebrow" data-reveal data-i18n="loop.kicker">HOW THE WORKSHOP RUNS</span><h2 data-reveal data-i18n="loop.title">FROM TASK TO RESULT.</h2></div>' +
      '<div class="loop-now" aria-live="polite"><div class="loop-now-inner"><span class="loop-now-step"></span><b class="loop-now-title"></b><p class="loop-now-copy"></p><ul class="loop-now-list"></ul></div></div>' +
      '<div class="reward-cycle" data-crystallize>' +
        '<svg class="loop-arc" viewBox="0 0 100 100" aria-hidden="true"><circle class="loop-arc-fill" cx="50" cy="50" r="50" pathLength="100"></circle></svg>' +
        '<span class="loop-comet" aria-hidden="true"><i></i></span>' +
        '<div class="reward-cycle-hub">' + axisMark("gold") + '<b data-i18n="loop.hub">HANDS-ON</b><p data-i18n="loop.hubCopy">Bring a real task. Leave with a result you can repeat.</p></div>' +
        rewardStep("rs6-1", "flow-guest", "01", "guests", "TASK", "task brief") +
        rewardStep("rs6-2", "flow-creative-ai", "02", "spark", "AI TOOLS", "AI tools") +
        rewardStep("rs6-3", "flow-creative-ai-code", "03", "code", "WORKFLOW", "workflow") +
        rewardStep("rs6-4", "flow-rules", "04", "grid", "REVIEW", "review the result") +
        rewardStep("rs6-5", "flow-render", "05", "projector", "SAVE", "save the output") +
        rewardStep("rs6-6", "flow-screens", "06", "screen", "SHARE", "share the result") +
      '</div>' +
    '</section>',

    '<section class="fr-slide fr-leaderboard" data-slide-id="leaderboard" data-scene="structured" data-label="Trading tournament">' +
      frameTop("10", "leaderboard") +
      '<div class="leaderboard-heading"><div><span class="eyebrow" data-reveal data-i18n="leaderboard.kicker">TRADING TOURNAMENT</span><h2 data-reveal data-i18n="leaderboard.title">4 TRADERS. HIGHEST PROFIT WINS.</h2><p data-i18n="leaderboard.copy">Same starting capital. Highest profit at the end wins the prize; liquidated = DSQ. Prize and trader names to be announced.</p></div></div>' +
      '<div class="leaderboard-shell" data-crystallize>' +
        '<div class="leaderboard-head"><span data-i18n="leaderboard.rank">SLOT</span><span data-i18n="leaderboard.participant">TRADER</span><span data-i18n="leaderboard.role">FORMAT</span><span data-i18n="leaderboard.missions">CAPITAL</span><span data-i18n="leaderboard.action">STATUS</span><span data-i18n="leaderboard.score">PROGRESS</span><span data-i18n="leaderboard.reward">PRIZE</span></div>' +
        '<div id="leaderboard-rows" class="leaderboard-rows" aria-hidden="true"></div>' +
        '<table id="leaderboard-semantic" class="sr-only"><caption>Four-trader onsite tournament slots; same starting capital, highest profit wins, prize and trader names to be announced</caption><thead><tr><th>Slot</th><th>Trader</th><th>Format</th><th>Capital</th><th>Status</th><th>Progress</th><th>Prize</th></tr></thead><tbody></tbody></table>' +
      '</div>' + star("leader-star") +
    '</section>',

    '<section class="fr-slide fr-deliverables" data-slide-id="measurement" data-scene="structured" data-label="Measurement">' +
      frameTop("11", "measurement") +
      '<div class="deliverables-heading"><span class="eyebrow" data-reveal>MEASUREMENT + MEDIA</span><h2 data-reveal>AXIS OPERATES A MEASURED EVENT.</h2><p data-reveal>Record attendance separately from hands-on completion. Track images or edits made, workflows run and checked, reusable outputs saved, and cultural documentation.</p></div>' +
      '<div class="media-included" data-reveal><h3>MEDIA PRODUCTION INCLUDED</h3><div>' + mediaDeliverables.map(deliverableButton).join("") + '</div></div>' +
      '<div class="report-included" data-crystallize><h3>POST-EVENT DELIVERY</h3><div>' + reportDeliverables.map(deliverableButton).join("") + '</div></div>' +
      '<div class="deliverables-note" data-reveal><b>MEASURED</b><span>Attendance · check-ins · activity participation · Creative AI activations · tournament participation · reward redemption · hospitality usage · screen interactions · content produced</span></div>' +
    '</section>',

    '<section class="fr-slide fr-offer" data-slide-id="event-partner" data-scene="structured" data-label="Club activity layer">' +
      frameTop("09", "activity-layer") +
      '<div class="offer-heading"><span class="eyebrow" data-reveal>WHAT AXIS BRINGS</span><h2 data-reveal>CLUB ACTIVITY LAYER.</h2></div>' +
      '<div class="offer-card" data-decode>' +
        '<div class="offer-card-head"><div><span>AI CREATIVE CLUB</span><b>1 NIGHT</b><small>' + event.displayDate.toUpperCase() + ' · ' + event.venue.toUpperCase() + '</small></div>' + conceptNode("offer-status", "community-status", '<span>CREATIVE AI COMMUNITY EVENT</span><b>MEXICO CITY | CREATE + DELEGATE</b>', "Creative AI community event status") + '</div>' +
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
        '<p data-reveal>AXIS coordinates the program and production below. Anana leads content creation; Sunshine Vendetta leads agents and workflows. Venue support covers the room, bar and screens.</p>' +
      '</div>' +
      '<div class="offer-inventory" data-reveal><div>' + offerItems.map(offerItem).join("") + '</div></div>' +
      '<div class="offer-cycle" data-reveal><span>DISCOVER</span><i>→</i><span>PARTICIPATE</span><i>→</i><span>VALIDATE</span><i>→</i><span>DRINK / REWARD</span><i>→</i><span>DOCUMENT</span></div>' +
    '</section>',

    '<section class="fr-slide fr-presenting creative-ai-slide" data-slide-id="presenting" data-scene="creative-ai-stream" data-label="Creative AI community event">' +
      '<header class="fr-frame-top creative-ai-frame-top" data-reveal>' +
        '<div class="fr-lockup"><span class="creative-ai-community-label">CREATE + DELEGATE</span></div>' +
      '</header>' +
      '<div class="creative-ai-body">' +
        '<div class="creative-ai-copy">' +
          '<span class="eyebrow" data-reveal data-i18n="creative-ai.kicker">MEXICO CITY | CREATE + DELEGATE</span>' +
          '<h2 data-reveal data-i18n="creative-ai.title">ART. BUSINESS. AGENTS.</h2>' +
          '<p class="creative-ai-meta" data-reveal>DECEMBER 3, 2026 · ' + event.city.toUpperCase() + '<br>' + event.workshopCapacity + ' SEATED ATTENDEES · ' + event.workshopStart + ' → ' + event.workshopEnd + '</p>' +
          '<p class="creative-ai-organizers" data-reveal data-i18n="creative-ai.organizers">CONTENT CREATION WITH ANANA / AI WORKFLOWS WITH SUNSHINE VENDETTA</p>' +
          '<p class="creative-ai-host" data-reveal data-i18n="creative-ai.host">HOST VENUE: ' + event.venue.toUpperCase() + '</p>' +
        '</div>' +
        '<div class="creative-ai-object" data-crystallize>' + communityBadge() + '</div>' +
        '<div class="creative-ai-markers" data-reveal>' +
          conceptNode("creative-ai-marker", "creative-ai-access", '<span>ANANA / CONTENT CREATION</span>', "Creative tools for attendees") +
          conceptNode("creative-ai-marker", "creative-ai-resources", '<span>ART + BUSINESS ASSETS</span>', "Workshop resources") +
          conceptNode("creative-ai-marker", "creative-ai-ai", '<span>SUNSHINE / AI AGENTS</span>', "the hands-on session") +
          conceptNode("creative-ai-marker", "creative-ai-code", '<span>WORKFLOW DESIGN</span>', "Creative coding") +
          conceptNode("creative-ai-marker", "creative-ai-live-creation", '<span>AGENT INTEGRATIONS</span>', "live creation") +
          conceptNode("creative-ai-marker", "creative-ai-community", '<span>BLOCKCHAIN INVESTMENT</span>', "community interaction") +
        '</div>' +
      '</div>' +
    '</section>',

    '<section class="fr-slide fr-signature" data-slide-id="signature" data-scene="signature-product" data-label="AI Creative Club at the venue">' +
      frameTop("14", "venue") +
      '<div class="signature-heading"><span class="eyebrow" data-reveal data-i18n="venue.kicker">VENUE INTEGRATION</span><h2 data-reveal>AI CREATIVE CLUB<br>AT ' + event.venue.toUpperCase() + '.</h2><p data-reveal data-i18n="venue.definition">A proposed experience flow across the night. Zones are conceptual until the venue technical inventory is confirmed.</p></div>' +
      '<div class="signature-stage" data-crystallize>' + orbitalSvg("signature-orbit") +
        '<div class="venue-core"><b>' + event.venue.toUpperCase() + '</b><span>' + event.city.toUpperCase() + '</span><small>' + event.displayDate.toUpperCase() + '</small></div>' +
        '<div class="venue-zones">' + venueZones.map(function (zone, index) {
          return conceptNode("venue-zone vz-" + (index + 1), zone[0],
            '<i>' + glyph(zone[2]) + '</i><span><em>' + String(index + 1).padStart(2, "0") + '</em>' + zone[1] + '</span>',
            zone[1].toLowerCase());
        }).join("") + '</div>' +
      '</div>' +
      '<p class="signature-note" data-reveal data-i18n="venue.note">AI Creative Club guests and existing venue clientele can occupy the same environment where agreed. This is an event layer inside the venue, not a closed bubble.</p>' +
    '</section>',

    '<section class="fr-slide fr-continuation" data-slide-id="continuation" data-scene="continuation" data-label="Production and requirements">' +
      frameTop("15", "production") +
      '<div class="continuation-heading"><span class="eyebrow" data-reveal data-i18n="continuation.kicker">BEFORE / LIVE / AFTER</span><h2 data-reveal data-i18n="continuation.title">WHAT AXIS OPERATES. WHAT THE VENUE PROVIDES.</h2></div>' +
      '<div class="temporal-system" data-crystallize>' + orbitalSvg("temporal-orbit") +
        '<div class="time-core"><b>AI<br>CREATIVE CLUB</b><span>' + event.displayDate.toUpperCase() + '</span></div>' +
        conceptNode("time-state ts1", "time-before", '<span data-i18n="continuation.world">BEFORE</span><b data-i18n="continuation.before">LOAD-IN</b><small data-i18n="continuation.beforeCopy">Technical access · curriculum rehearsal · AV checks · demo fallback</small>', "before the event") +
        conceptNode("time-state ts2", "time-live", '<span data-i18n="continuation.people">LIVE</span><b data-i18n="continuation.live">THE NIGHT</b><small data-i18n="continuation.liveCopy">Content creation · agents · blockchain literacy · culture</small>', "live event operation") +
        conceptNode("time-state ts3", "time-after", '<span data-i18n="continuation.systems">AFTER</span><b data-i18n="continuation.after">DOCUMENTATION</b><small data-i18n="continuation.afterCopy">Content · recap material · participation summary</small>', "after the event") +
        conceptNode("time-state ts4", "time-continuation", '<span data-i18n="continuation.proof">REQUIRED</span><b>SCREENS</b><small data-i18n="continuation.screens">VENUE-PROVIDED DISPLAY INFRASTRUCTURE REQUIRED</small>', "screen requirement") +
      '</div>' +
      '<div class="venue-requirements" data-reveal><span>VENUE PROVIDES</span><div>' + venueRequirements.map(function (req) {
        return conceptNode("requirement-item", req[0], '<i>' + glyph(req[3]) + '</i><span><b>' + req[1] + '</b><small>' + req[2] + '</small></span>', req[1].toLowerCase());
      }).join("") + '</div></div>' +
    '</section>',

    '<section class="fr-slide club-past-events" data-slide-id="past-events" data-scene="structured" data-label="Past events">' +
      frameTop("17", "past-events") +
      '<div class="past-events-heading" data-reveal><span class="eyebrow" data-i18n="past-events.kicker">PAST AXIS EVENTS</span><h2 data-i18n="past-events.title">WHAT WE BUILD TOGETHER.</h2><p data-i18n="past-events.copy">Workshops, live demonstrations, performances and community. A look inside past AXIS gatherings.</p></div>' +
      '<div class="past-events-grid" data-reveal>' + [
        ["01", "Audience gathered for a past AXIS event in a gallery lounge", "IN THE ROOM"],
        ["02", "A performer operating DJ equipment at a past event", "MUSIC"],
        ["03", "Guests together during a presentation at a past AXIS event", "CONNECTIONS"],
        ["04", "Three guests meeting during a past gallery gathering", "COMMUNITY"],
        ["05", "A presenter demonstrating tools with a microphone and laptops", "LIVE DEMOS"],
        ["06", "A seated audience listening to a speaker beneath the projection screen", "DISCUSSIONS"],
        ["07", "Participants using laptops and phones during a hands-on session", "HANDS-ON"],
        ["08", "A presenter and audience raising their hands in a group discussion", "PARTICIPATION"],
        ["09", "A speaker presenting AI systems to an engaged audience", "SHARED LEARNING"],
        ["10", "Guests connecting after a session", "AFTER THE SESSION"],
      ].map(function (photo) {
        var src = groveMediaUrl("/aicreativeclub/past-events/event-" + photo[0] + ".webp");
        return '<figure class="past-event-photo"><a href="' + src + '" data-photo-zoom aria-label="' + photo[1] + '"><img loading="lazy" decoding="async" src="' + src + '" width="1920" height="1280" alt="' + photo[1] + '"></a><figcaption><span>' + photo[0] + '</span><span data-i18n="past-events.photo-' + photo[0] + '">' + photo[2] + '</span></figcaption></figure>';
      }).join("") + '</div>' +
    '</section>',

    '<section class="fr-slide fr-close" data-slide-id="close" data-scene="closing" data-label="Close">' +
      '<div class="close-poster" data-decode><img loading="lazy" src="' + poster + '" alt="Official AI Creative Club poster"></div>' +
      '<div class="close-panel" data-decode>' +
        '<div class="close-lockup" data-reveal>' + axisMark("gold") + '<div><span>AXIS</span></div></div>' +
        '<span class="eyebrow" data-reveal data-i18n="close.kicker">AI CREATIVE CLUB AT ' + event.venue.toUpperCase() + '</span>' +
        '<div class="allocation" data-reveal><span class="allocation-label" data-i18n="close.budget">WHAT THE BUDGET COVERS</span>' + event.allocation.map(function (entry) {
          return conceptNode("allocation-item", entry.id, '<i class="allocation-icon">' + glyph(allocationGlyphs[entry.id]) + '</i><b>' + entry.title + '</b>', entry.title.toLowerCase());
        }).join("") + '</div>' +
        '<div class="close-event" data-reveal><b>' + event.displayDate.toUpperCase() + '</b><span>' + event.venue.toUpperCase() + ' · ' + event.city.toUpperCase() + '</span><strong>AI CREATIVE CLUB</strong><a href="https://axis.show" target="_blank" rel="noopener noreferrer">AXIS.SHOW</a></div>' +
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
        '<span class="artist-modal-foot">AXIS · AI CREATIVE CLUB · LINE UP</span>' +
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
