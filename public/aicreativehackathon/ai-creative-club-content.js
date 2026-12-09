(function () {
  "use strict";
  var COPY = {
  "cover.tag": "A SPONSORSHIP INVITATION",
  "cover.title": "Five hours. One film. One winner.",
  "cover.copy": "A 60-second cinematic challenge built around Claude + Higgsfield, followed by an AXIS club night.",
  "cover.meta": "14 JAN 2027 · 17:00–22:00",
  "cover.targets": "SPONSOR TARGETS / CLAUDE COMMUNITY + HIGGSFIELD",
  "workflow.tag": "01 / THE CHALLENGE",
  "workflow.title": "From a blank page to a cinematic minute.",
  "workflow.copy": "One finished film, exactly 60 seconds long. Human creative direction connects the tools from story to screen.",
  "workflow.claude": "CLAUDE / SHAPE THE STORY",
  "workflow.claudeCopy": "Develop the concept, screenplay, shot list and visual prompts.",
  "workflow.higgsfield": "HIGGSFIELD / MAKE IT MOVE",
  "workflow.higgsfieldCopy": "Bring the visual direction into image and video generation; iterate the cinematic shots.",
  "workflow.finish": "HUMAN EDIT / THE FINAL FILM",
  "workflow.finishCopy": "Select, edit, sound-design and deliver the 60-second film for the screening.",
  "workflow.note": "Proposed event workflow: Claude → Higgsfield → final edit.",
  "experience.tag": "02 / THE ROOM + THE NIGHT",
  "experience.title": "Create together. Screen together. Stay for the night.",
  "experience.audience": "EXPECTED EVENT GUESTS",
  "experience.seats": "HACKATHON SEATS",
  "experience.party": "ADDITIONAL PARTY GUESTS",
  "experience.copy": "Creators, filmmakers, artists and AI-curious builders. Keep the existing gallery, music, hospitality and community dynamic.",
  "experience.start": "17:00 / BRIEF + TALKS",
  "experience.create": "CREATE + ITERATE",
  "experience.screen": "21:30 / SCREEN + JUDGE",
  "experience.after": "22:00–02:00 / AFTER PARTY",
  "people.tag": "03 / JURY + CREATIVE COMMUNITY",
  "people.title": "Cinema meets creator culture.",
  "people.marcelaRole": "JURY / DIRECTOR + PRODUCTION DESIGNER",
  "people.marcelaCopy": "Director, production designer and founder of Please Moment Films. Her artist work includes Luis R Conriquez, Natanael Cano, Alemán and Gera MX. She joins content creators on the jury.",
  "people.source": "FILM BACKGROUND ↗",
  "people.criteria": "The jury selects one winner for story, visual direction and execution.",
  "people.ananaRole": "CREATIVE REFERENCE",
  "people.ananaCopy": "Official ChatGPT Mexico creator. Part of the creative community behind the event.",
  "people.sunshineRole": "HOST / CLAUDE + HIGGSFIELD WORKFLOW",
  "people.sunshineCopy": "A practical session connecting story development, visual prompts and AI video production.",
  "ask.tag": "04 / WHAT WE WANT TO BUILD WITH YOU",
  "ask.title": "Fund the prize. Enable the films.",
  "ask.prize": "US$1,000 FIRST-PLACE CASH PRIZE",
  "ask.prizeCopy": "We are seeking US$1,000 in cash funding. One first-place winner receives the entire award.",
  "ask.one": "ONE WINNER. ONE CASH AWARD.",
  "ask.claude": "CLAUDE COMMUNITY",
  "ask.claudeCopy": "Participant access and workshop support for story, scripting and prompt development.",
  "ask.higgsfield": "HIGGSFIELD",
  "ask.higgsfieldCopy": "Image/video generation credits, participant access and creative support.",
  "ask.note": "Additional support: event production, screening and documentation. Prize funding stays a distinct cash ask.",
  "outcomes.tag": "05 / WHAT THE SUPPORT CREATES",
  "outcomes.title": "Real films. Real tool use. A room full of creators.",
  "outcomes.copy": "A live creative use case for Claude + Higgsfield: completed films, a public screening and one jury-selected winner.",
  "outcomes.deliverables": "PARTNER RECAP / Films shared with creator permission · documented workflows · event photos + video · participation results",
  "outcomes.cta": "LET’S FUND THE WINNING FILM.",
  "outcomes.note": "Next step: agree the cash prize, participant access and generation credits.",
  "outcomes.archive": "FROM PREVIOUS AXIS GATHERINGS",
  "people.creatorJury": "+ content creators",
  "nav.replay": "REPLAY",
  "challenge.winner": "1 WINNER",
  "room.create": "CREATE / 17:00–22:00",
  "room.createCopy": "Five hours for the brief, talks and hands-on creation. Develop the story with Claude, produce cinematic shots in Higgsfield, then edit and deliver a 60-second film.",
  "room.film": "60-SECOND CHALLENGE",
  "room.filmCopy": "One finished cinematic video, exactly 60 seconds long. Final screenings from 21:30; Marcela Recio and content creators select one first-place winner for the US$1,000 cash award.",
  "room.gallery": "GALLERY / ALL NIGHT",
  "room.galleryCopy": "Curated local and international digital and onchain art, alongside works made onsite. Venue screens connect the gallery, workshop demonstrations and final film screenings.",
  "room.party": "AFTER / 22:00–02:00",
  "room.partyCopy": "120 additional guests join the hackathon attendees who stay. Music, gallery, hospitality, creative activities and community carry the AXIS night through to 02:00.",
  "room.hint": "SELECT A NODE TO EXPLORE THE ROOM",
  "room.screens": "SCREENS + LIVE VISUALS",
  "room.hospitality": "BAR + HOSPITALITY",
  "room.activities": "CREATIVE ACTIVITIES",
  "room.artists": "ARTISTS",
  "room.creators": "CREATORS",
  "room.builders": "BUILDERS",
  "room.collectors": "COLLECTORS",
  "room.partners": "PARTNERS",
  "room.guests": "GUESTS",
  "room.local": "LOCAL ARTISTS",
  "room.localCopy": "A curated local digital and onchain art selection accompanies the hackathon and evening gallery.",
  "room.international": "INTERNATIONAL ARTISTS",
  "room.internationalCopy": "International digital art shares the venue screens with local work and the onsite creative community.",
  "room.onsite": "ONSITE CREATORS",
  "room.onsiteCopy": "People creating onsite contribute to the shared visual experience, alongside the cinematic challenge and final film screening.",
  "cover.line1": "Five hours.",
  "cover.line2": "One film.",
  "cover.line3": "One winner."
};
  var poster = "https://api.grove.storage/51ceebe39b6049042ba15c5862d86de45c08ae2cb04cca99f8463aaa452222a7";
  var mark = "https://api.grove.storage/f092748720fc54e3f432085cd227721b391058fd84b16479cba5677aa3877fd8";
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
    trophy: '<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2a5 5 0 0 0 5 5M17 5h4v2a5 5 0 0 1-5 5M12 14v5M7 21h10M9 19h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  };

  function icon(name, extra) {
    return '<span class="pitch-icon ' + (extra || '') + '" aria-hidden="true"><svg class="pitch-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">' + (GLYPHS[name] || GLYPHS.spark) + '</svg></span>';
  }
  function orbit(className) {
    return '<svg class="pitch-orbit ' + (className || '') + '" viewBox="0 0 900 600" fill="none" aria-hidden="true"><g class="pitch-orbit-ring" data-orbit-loop><ellipse cx="450" cy="300" rx="345" ry="212"/><ellipse cx="450" cy="300" rx="300" ry="260" transform="rotate(-24 450 300)"/><circle cx="450" cy="300" r="220" stroke-dasharray="3 14"/><circle cx="750" cy="220" r="7" fill="currentColor"/><circle cx="192" cy="445" r="5" fill="currentColor"/></g><path d="M35 300h105M760 300h105M450 12v65M450 523v65"/></svg>';
  }
  function photo(src, name, classes) {
    return '<a class="photo-plate ' + (classes || '') + '" href="' + src + '" data-photo-zoom data-decode aria-label="View portrait of ' + name + '"><img crossorigin="anonymous" src="' + src + '" alt="' + name + '" loading="lazy"></a>';
  }
  function person(name, src, role, copy, extra) {
    return '<article class="pitch-person" data-reveal><div class="person-head">' + photo(src, name, 'person-photo') + '<div>' + text(role,'span','eyebrow') + '<h3>' + name + '</h3></div></div>' + text(copy) + (extra || '') + '</article>';
  }
  function roomNode(position, title, detail, glyph) {
    return '<button class="room-node ' + position + '" type="button" data-room-detail>' + icon(glyph) + text(title,'strong') + '<span class="room-plus" aria-hidden="true">+</span><span class="room-detail-copy" hidden>' + text(detail,'span') + '</span></button>';
  }

  function text(key, tag, className) {
    return '<' + (tag || 'p') + (className ? ' class="' + className + '"' : '') + ' data-i18n="' + key + '">' + COPY[key] + '</' + (tag || 'p') + '>';
  }
  function frame(n, label) {
    return '<header class="fr-frame-top"><span class="pitch-brand"><img src="' + mark + '" alt="AXIS">AI CREATIVE HACKATHON</span><span class="fr-coordinate"><span>' + n + ' / 06</span><span>' + label + '</span><button class="pitch-replay" type="button" data-replay aria-label="Replay slide animations">' + icon('arrive') + text('nav.replay','span') + '</button></span></header>';
  }
  function slide(id, number, label, body, classes) {
    return '<section class="fr-slide pitch-slide ' + (classes || '') + '" data-slide-id="' + id + '" data-scene="pitch-immersive" data-label="' + label + '">' + frame(number, label) + body + '</section>';
  }
  function card(title, copy, classes) { return '<article class="pitch-card ' + (classes || '') + '" data-reveal data-decode>' + icon(title.indexOf('claude') !== -1 ? 'quote' : title.indexOf('higgsfield') !== -1 ? 'projector' : 'film') + text(title, 'h3') + text(copy) + '</article>'; }
  var slides = [
    slide('cover', '01', 'HACKATHON',
      '<div class="cover-poster" data-decode><img crossorigin="anonymous" src="' + poster + '" alt="AI Creative Club — Hackathon Edition, January 14, 2027" fetchpriority="high"></div>' + orbit('cover-orbit') +
      '<div class="pitch-cover-copy" data-reveal>' + text('cover.tag', 'span', 'eyebrow') + '<h1 class="cover-headline">' + text('cover.line1','span') + ' ' + text('cover.line2','span') + ' ' + text('cover.line3','span') + '</h1>' + text('cover.copy') + text('cover.meta', 'strong', 'pitch-date') + '<p class="pitch-address">AXIS Speakeasy Club<br>Álvaro Obregón 180 · Roma Norte · CDMX</p>' + text('cover.targets', 'span', 'pitch-targets') + '</div>', 'fr-cover'),
    slide('workflow', '02', 'CLAUDE → HIGGSFIELD',
      '<div class="pitch-heading" data-reveal>' + text('workflow.tag', 'span', 'eyebrow') + text('workflow.title', 'h2') + text('workflow.copy') + '</div><div class="challenge-signals" data-reveal><span>' + icon('clock') + '<b>5 HRS</b></span><span>' + icon('film') + '<b>60 SEC</b></span><span>' + icon('trophy') + text('challenge.winner','b') + '</span></div><div class="pitch-workflow">' + card('workflow.claude','workflow.claudeCopy') + '<span class="pitch-arrow" aria-hidden="true">→</span>' + card('workflow.higgsfield','workflow.higgsfieldCopy') + '<span class="pitch-arrow" aria-hidden="true">→</span>' + card('workflow.finish','workflow.finishCopy') + '</div>' + text('workflow.note','p','pitch-footnote')),
    slide('experience', '03', 'MEXICO CITY',
      '<div class="pitch-heading" data-reveal>' + text('experience.tag','span','eyebrow') + text('experience.title','h2') + '</div><div class="room-layout"><div class="room-map" data-reveal>' + orbit('room-orbit') + '<div class="room-core" data-decode>' + icon('guests') + '<b>100</b>' + text('experience.seats','span') + '<strong>+120</strong>' + text('experience.party','small') + '</div>' + roomNode('room-create','room.create','room.createCopy','spark') + roomNode('room-film','room.film','room.filmCopy','film') + roomNode('room-gallery','room.gallery','room.galleryCopy','gallery') + roomNode('room-party','room.party','room.partyCopy','disc') + '</div><div class="room-program" data-reveal><div class="room-attendance">' + icon('guests') + '<b>120</b>' + text('experience.audience','span') + '</div><ol class="pitch-schedule">' + ['experience.start','experience.create','experience.screen','experience.after'].map(function(key){return text(key,'li');}).join('') + '</ol><div class="room-elements">' + [['screen','room.screens'],['drink','room.hospitality'],['target','room.activities']].map(function(item){return '<span>'+icon(item[0])+text(item[1],'b')+'</span>';}).join('') + '</div>' + text('room.hint','p','room-hint') + '</div></div><div class="room-roles" data-reveal>' + [['author','room.artists'],['camera','room.creators'],['code','room.builders'],['cube','room.collectors'],['shield','room.partners'],['guests','room.guests']].map(function(item){return '<span>'+icon(item[0])+text(item[1],'b')+'</span>';}).join('') + '</div><div class="room-artists" data-reveal>' + roomNode('', 'room.local', 'room.localCopy', 'gallery') + roomNode('', 'room.international', 'room.internationalCopy', 'broadcast') + roomNode('', 'room.onsite', 'room.onsiteCopy', 'author') + '</div>'),
    slide('jury', '04', 'CINEMA + CREATORS',
      '<div class="pitch-heading" data-reveal>' + text('people.tag','span','eyebrow') + text('people.title','h2') + '</div><div class="pitch-people pitch-portraits">' +
      person('Marcela Recio','https://api.grove.storage/479954b549a22cdf9bf610ac8ebe309cf631d40dca26d5856ce9c4fb68b2d8db','people.marcelaRole','people.marcelaCopy','<a class="pitch-source" href="https://2021.monterreyfilmfestival.com/wp-content/uploads/2021/08/CATALOGO_17ficmonterrey.pdf#page=127" target="_blank" rel="noopener noreferrer">' + text('people.source','span') + '</a>') +
      person('Anana','https://api.grove.storage/aadab70c8e285e5f1d0ad731f5baecd021e5da64d099b4b8f5258763b9f5563a','people.ananaRole','people.ananaCopy') +
      person('Sunshine Vendetta','https://api.grove.storage/1850d436d0a6278bacfe03c7739ccff24e122344150d4415aff274aa6f5cf741','people.sunshineRole','people.sunshineCopy') + '</div>' + text('people.criteria','p','jury-criteria') + '<div class="pitch-talents" data-reveal><figure><a href="https://api.grove.storage/202997cebf076e85bb630da79354e85407e0b70160d48330066543aa9cebba0d" data-photo-zoom data-decode class="photo-plate" aria-label="View portrait of Luis R Conriquez"><img crossorigin="anonymous" src="https://api.grove.storage/202997cebf076e85bb630da79354e85407e0b70160d48330066543aa9cebba0d" alt="Luis R Conriquez" loading="lazy"></a><figcaption>Luis R Conriquez</figcaption></figure><figure><a href="https://api.grove.storage/eae1367ead03bdba26c4156cb3f18d4caf40c056777e1e0fd5695dc5ec109bda" data-photo-zoom data-decode class="photo-plate" aria-label="View portrait of Natanael Cano"><img crossorigin="anonymous" src="https://api.grove.storage/eae1367ead03bdba26c4156cb3f18d4caf40c056777e1e0fd5695dc5ec109bda" alt="Natanael Cano" loading="lazy"></a><figcaption>Natanael Cano</figcaption></figure><figure><a href="https://api.grove.storage/367f54c84e86a2b2e9fd358fc0f48f6a2fac3f48b570da57b265b635386a718f" data-photo-zoom data-decode class="photo-plate" aria-label="View portrait of Alemán"><img crossorigin="anonymous" src="https://api.grove.storage/367f54c84e86a2b2e9fd358fc0f48f6a2fac3f48b570da57b265b635386a718f" alt="Alemán" loading="lazy"></a><figcaption>Alemán</figcaption></figure><figure><a href="https://api.grove.storage/908d3a3f249053536afcdd89c650d8020ed659867c496eb2a13a021d83fbabea" data-photo-zoom data-decode class="photo-plate" aria-label="View portrait of Gera MX"><img crossorigin="anonymous" src="https://api.grove.storage/908d3a3f249053536afcdd89c650d8020ed659867c496eb2a13a021d83fbabea" alt="Gera MX" loading="lazy"></a><figcaption>Gera MX</figcaption></figure></div>'),
    slide('sponsor-ask', '05', 'SPONSORSHIP',
      '<div class="pitch-heading" data-reveal>' + text('ask.tag','span','eyebrow') + text('ask.title','h2') + '</div><div class="pitch-ask"><article class="pitch-prize" data-reveal data-decode><div class="prize-emblem">' + orbit('prize-orbit') + icon('trophy','prize-trophy') + '<span class="prize-first">01</span></div>' + text('ask.prize','h3') + text('ask.prizeCopy') + text('ask.one','strong') + '</article><div class="pitch-tool-asks">' + card('ask.claude','ask.claudeCopy') + card('ask.higgsfield','ask.higgsfieldCopy') + '</div></div>' + text('ask.note','p','pitch-footnote')),
    slide('outcomes', '06', 'LET’S BUILD IT',
      '<div class="pitch-heading" data-reveal>' + text('outcomes.tag','span','eyebrow') + text('outcomes.title','h2') + text('outcomes.copy') + '</div><div class="pitch-dome" data-decode><div class="dome-fallback" aria-label="All 10 AXIS event photographs"><a class="photo-plate" href="https://api.grove.storage/5f457e87af541cdca24ea7ec1783be78a43f65274d56b1686f2755ab4e30c5f1" data-photo-zoom aria-label="View AXIS event photograph 1"><img crossorigin="anonymous" src="https://api.grove.storage/5f457e87af541cdca24ea7ec1783be78a43f65274d56b1686f2755ab4e30c5f1" alt="Previous AXIS event 1" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/261201329e890d25800d2fab949687b9088f61026b29c825154c45af4cf2d89e" data-photo-zoom aria-label="View AXIS event photograph 2"><img crossorigin="anonymous" src="https://api.grove.storage/261201329e890d25800d2fab949687b9088f61026b29c825154c45af4cf2d89e" alt="Previous AXIS event 2" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/3ce3c9b96da927608669d492e076f908e4d045eec678c56b668a4a1ec239655c" data-photo-zoom aria-label="View AXIS event photograph 3"><img crossorigin="anonymous" src="https://api.grove.storage/3ce3c9b96da927608669d492e076f908e4d045eec678c56b668a4a1ec239655c" alt="Previous AXIS event 3" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/9031efc039d7c82a6efac056a80f7ea7f659d36cf39a0fa859a58b7b950702c9" data-photo-zoom aria-label="View AXIS event photograph 4"><img crossorigin="anonymous" src="https://api.grove.storage/9031efc039d7c82a6efac056a80f7ea7f659d36cf39a0fa859a58b7b950702c9" alt="Previous AXIS event 4" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/0960a676cb6b980f632b24f67142490da49c07036752d863a5a2e519bc787a0c" data-photo-zoom aria-label="View AXIS event photograph 5"><img crossorigin="anonymous" src="https://api.grove.storage/0960a676cb6b980f632b24f67142490da49c07036752d863a5a2e519bc787a0c" alt="Previous AXIS event 5" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/2ff621bebda03990dbe5af1065b28c2b127d68ed3a2f810501fa9b2924b10464" data-photo-zoom aria-label="View AXIS event photograph 6"><img crossorigin="anonymous" src="https://api.grove.storage/2ff621bebda03990dbe5af1065b28c2b127d68ed3a2f810501fa9b2924b10464" alt="Previous AXIS event 6" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/9cbd0d7ac2e65a5ee193666257985791fa2139c845c45253eaab89d0e10bcb4d" data-photo-zoom aria-label="View AXIS event photograph 7"><img crossorigin="anonymous" src="https://api.grove.storage/9cbd0d7ac2e65a5ee193666257985791fa2139c845c45253eaab89d0e10bcb4d" alt="Previous AXIS event 7" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/6eab2f1dae2b1e73faa7c1c494589cf15459efe1115e68f629e5b2ad644e1015" data-photo-zoom aria-label="View AXIS event photograph 8"><img crossorigin="anonymous" src="https://api.grove.storage/6eab2f1dae2b1e73faa7c1c494589cf15459efe1115e68f629e5b2ad644e1015" alt="Previous AXIS event 8" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/ffb3f181ac5401d1ce566b35e9511f3f39e46f8c47e016ed9b3dd90c8207eaeb" data-photo-zoom aria-label="View AXIS event photograph 9"><img crossorigin="anonymous" src="https://api.grove.storage/ffb3f181ac5401d1ce566b35e9511f3f39e46f8c47e016ed9b3dd90c8207eaeb" alt="Previous AXIS event 9" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/149d1281b77d0b4e6d61e2f311b9e1f296105c652246a804c2de0ea8d644af9f" data-photo-zoom aria-label="View AXIS event photograph 10"><img crossorigin="anonymous" src="https://api.grove.storage/149d1281b77d0b4e6d61e2f311b9e1f296105c652246a804c2de0ea8d644af9f" alt="Previous AXIS event 10" loading="lazy"></a></div><img class="dome-decode-source" crossorigin="anonymous" src="https://api.grove.storage/5f457e87af541cdca24ea7ec1783be78a43f65274d56b1686f2755ab4e30c5f1" alt="" aria-hidden="true"><iframe data-gallery-frame allowfullscreen src="/aicreativehackathon/gallery" title="Interactive Dome Gallery — all 10 previous AXIS event photographs" loading="lazy"></iframe></div><div class="pitch-photo-rail"><a class="photo-plate" href="https://api.grove.storage/5f457e87af541cdca24ea7ec1783be78a43f65274d56b1686f2755ab4e30c5f1" data-photo-zoom aria-label="View AXIS event photograph 1"><img crossorigin="anonymous" src="https://api.grove.storage/5f457e87af541cdca24ea7ec1783be78a43f65274d56b1686f2755ab4e30c5f1" alt="Previous AXIS event 1" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/261201329e890d25800d2fab949687b9088f61026b29c825154c45af4cf2d89e" data-photo-zoom aria-label="View AXIS event photograph 2"><img crossorigin="anonymous" src="https://api.grove.storage/261201329e890d25800d2fab949687b9088f61026b29c825154c45af4cf2d89e" alt="Previous AXIS event 2" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/3ce3c9b96da927608669d492e076f908e4d045eec678c56b668a4a1ec239655c" data-photo-zoom aria-label="View AXIS event photograph 3"><img crossorigin="anonymous" src="https://api.grove.storage/3ce3c9b96da927608669d492e076f908e4d045eec678c56b668a4a1ec239655c" alt="Previous AXIS event 3" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/9031efc039d7c82a6efac056a80f7ea7f659d36cf39a0fa859a58b7b950702c9" data-photo-zoom aria-label="View AXIS event photograph 4"><img crossorigin="anonymous" src="https://api.grove.storage/9031efc039d7c82a6efac056a80f7ea7f659d36cf39a0fa859a58b7b950702c9" alt="Previous AXIS event 4" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/0960a676cb6b980f632b24f67142490da49c07036752d863a5a2e519bc787a0c" data-photo-zoom aria-label="View AXIS event photograph 5"><img crossorigin="anonymous" src="https://api.grove.storage/0960a676cb6b980f632b24f67142490da49c07036752d863a5a2e519bc787a0c" alt="Previous AXIS event 5" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/2ff621bebda03990dbe5af1065b28c2b127d68ed3a2f810501fa9b2924b10464" data-photo-zoom aria-label="View AXIS event photograph 6"><img crossorigin="anonymous" src="https://api.grove.storage/2ff621bebda03990dbe5af1065b28c2b127d68ed3a2f810501fa9b2924b10464" alt="Previous AXIS event 6" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/9cbd0d7ac2e65a5ee193666257985791fa2139c845c45253eaab89d0e10bcb4d" data-photo-zoom aria-label="View AXIS event photograph 7"><img crossorigin="anonymous" src="https://api.grove.storage/9cbd0d7ac2e65a5ee193666257985791fa2139c845c45253eaab89d0e10bcb4d" alt="Previous AXIS event 7" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/6eab2f1dae2b1e73faa7c1c494589cf15459efe1115e68f629e5b2ad644e1015" data-photo-zoom aria-label="View AXIS event photograph 8"><img crossorigin="anonymous" src="https://api.grove.storage/6eab2f1dae2b1e73faa7c1c494589cf15459efe1115e68f629e5b2ad644e1015" alt="Previous AXIS event 8" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/ffb3f181ac5401d1ce566b35e9511f3f39e46f8c47e016ed9b3dd90c8207eaeb" data-photo-zoom aria-label="View AXIS event photograph 9"><img crossorigin="anonymous" src="https://api.grove.storage/ffb3f181ac5401d1ce566b35e9511f3f39e46f8c47e016ed9b3dd90c8207eaeb" alt="Previous AXIS event 9" loading="lazy"></a><a class="photo-plate" href="https://api.grove.storage/149d1281b77d0b4e6d61e2f311b9e1f296105c652246a804c2de0ea8d644af9f" data-photo-zoom aria-label="View AXIS event photograph 10"><img crossorigin="anonymous" src="https://api.grove.storage/149d1281b77d0b4e6d61e2f311b9e1f296105c652246a804c2de0ea8d644af9f" alt="Previous AXIS event 10" loading="lazy"></a></div>' + text('outcomes.archive','span','pitch-archive') + text('outcomes.deliverables','p','pitch-deliverables') + '<div class="pitch-close" data-reveal><div>' + text('outcomes.cta','h3') + text('outcomes.note') + '</div><a href="https://axis.show">AXIS.SHOW ↗</a></div>')
  ];

  var stage = document.getElementById('stage');
  if (stage) stage.innerHTML = slides.join('') + '<dialog class="room-detail-dialog" id="room-detail-dialog" aria-labelledby="room-detail-title"><button type="button" data-room-close aria-label="Close room details">×</button><h2 id="room-detail-title"></h2><p id="room-detail-copy"></p></dialog>';
})();
