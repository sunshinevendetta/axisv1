(function () {
  "use strict";
  var COPY = {
  "cover.tag": "A SPONSORSHIP INVITATION",
  "cover.title": "Five hours. One film. One winner.",
  "cover.copy": "A 60-second cinematic challenge built around Claude + Higgsfield, followed by an AXIS club night.",
  "cover.meta": "14 JAN 2027 · 17:00–22:00",
  "cover.targets": "SPONSOR TARGETS / ANTHROPIC · CLAUDE + HIGGSFIELD",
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
  "ask.claude": "ANTHROPIC / CLAUDE",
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
  "people.creatorJury": "+ content creators"
};
  var poster = "https://api.grove.storage/51ceebe39b6049042ba15c5862d86de45c08ae2cb04cca99f8463aaa452222a7";
  var mark = "https://api.grove.storage/f092748720fc54e3f432085cd227721b391058fd84b16479cba5677aa3877fd8";
  function text(key, tag, className) {
    return '<' + (tag || 'p') + (className ? ' class="' + className + '"' : '') + ' data-i18n="' + key + '">' + COPY[key] + '</' + (tag || 'p') + '>';
  }
  function frame(n, label) {
    return '<header class="fr-frame-top"><span class="pitch-brand"><img src="' + mark + '" alt="AXIS">AI CREATIVE HACKATHON</span><span class="fr-coordinate"><span>' + n + ' / 06</span><span>' + label + '</span></span></header>';
  }
  function slide(id, number, label, body, classes) {
    return '<section class="fr-slide pitch-slide ' + (classes || '') + '" data-slide-id="' + id + '" data-scene="structured" data-label="' + label + '">' + frame(number, label) + body + '</section>';
  }
  function card(title, copy, classes) { return '<article class="pitch-card ' + (classes || '') + '" data-reveal>' + text(title, 'h3') + text(copy) + '</article>'; }
  var slides = [
    slide('cover', '01', 'HACKATHON',
      '<div class="cover-poster" data-reveal><img src="' + poster + '" alt="AI Creative Club — Hackathon Edition, January 14, 2027" fetchpriority="high"></div>' +
      '<div class="pitch-cover-copy" data-reveal>' + text('cover.tag', 'span', 'eyebrow') + text('cover.title', 'h1') + text('cover.copy') + text('cover.meta', 'strong', 'pitch-date') + '<p class="pitch-address">AXIS Speakeasy Club<br>Álvaro Obregón 180 · Roma Norte · CDMX</p>' + text('cover.targets', 'span', 'pitch-targets') + '</div>', 'fr-cover'),
    slide('workflow', '02', 'CLAUDE → HIGGSFIELD',
      '<div class="pitch-heading" data-reveal>' + text('workflow.tag', 'span', 'eyebrow') + text('workflow.title', 'h2') + text('workflow.copy') + '</div><div class="pitch-workflow">' + card('workflow.claude','workflow.claudeCopy') + '<span class="pitch-arrow" aria-hidden="true">→</span>' + card('workflow.higgsfield','workflow.higgsfieldCopy') + '<span class="pitch-arrow" aria-hidden="true">→</span>' + card('workflow.finish','workflow.finishCopy') + '</div>' + text('workflow.note','p','pitch-footnote')),
    slide('experience', '03', 'MEXICO CITY',
      '<div class="pitch-heading" data-reveal>' + text('experience.tag','span','eyebrow') + text('experience.title','h2') + '</div><div class="pitch-metrics" data-reveal><div><b>120</b>' + text('experience.audience','span') + '</div><div><b>100</b>' + text('experience.seats','span') + '</div><div><b>+120</b>' + text('experience.party','span') + '</div></div><div class="pitch-experience-bottom"><div data-reveal>' + text('experience.copy') + '<p class="pitch-address">AXIS Speakeasy Club<br>Álvaro Obregón 180 · Roma Norte · CDMX</p></div><ol class="pitch-schedule" data-reveal>' + ['experience.start','experience.create','experience.screen','experience.after'].map(function(key){return text(key,'li');}).join('') + '</ol></div>'),
    slide('jury', '04', 'CINEMA + CREATORS',
      '<div class="pitch-heading" data-reveal>' + text('people.tag','span','eyebrow') + text('people.title','h2') + '</div><div class="pitch-talents" data-reveal><figure><a href="https://api.grove.storage/202997cebf076e85bb630da79354e85407e0b70160d48330066543aa9cebba0d" data-photo-zoom aria-label="View portrait of Luis R Conriquez"><img src="https://api.grove.storage/202997cebf076e85bb630da79354e85407e0b70160d48330066543aa9cebba0d" alt="Luis R Conriquez" loading="lazy"></a><figcaption>Luis R Conriquez</figcaption></figure><figure><a href="https://api.grove.storage/eae1367ead03bdba26c4156cb3f18d4caf40c056777e1e0fd5695dc5ec109bda" data-photo-zoom aria-label="View portrait of Natanael Cano"><img src="https://api.grove.storage/eae1367ead03bdba26c4156cb3f18d4caf40c056777e1e0fd5695dc5ec109bda" alt="Natanael Cano" loading="lazy"></a><figcaption>Natanael Cano</figcaption></figure><figure><a href="https://api.grove.storage/367f54c84e86a2b2e9fd358fc0f48f6a2fac3f48b570da57b265b635386a718f" data-photo-zoom aria-label="View portrait of Alemán"><img src="https://api.grove.storage/367f54c84e86a2b2e9fd358fc0f48f6a2fac3f48b570da57b265b635386a718f" alt="Alemán" loading="lazy"></a><figcaption>Alemán</figcaption></figure><figure><a href="https://api.grove.storage/908d3a3f249053536afcdd89c650d8020ed659867c496eb2a13a021d83fbabea" data-photo-zoom aria-label="View portrait of Gera MX"><img src="https://api.grove.storage/908d3a3f249053536afcdd89c650d8020ed659867c496eb2a13a021d83fbabea" alt="Gera MX" loading="lazy"></a><figcaption>Gera MX</figcaption></figure></div><div class="pitch-people"><article class="pitch-person pitch-jury" data-reveal>' + text('people.marcelaRole','span','eyebrow') + '<h3>Marcela Recio<br>' + text('people.creatorJury','span') + '</h3>' + text('people.marcelaCopy') + '<a class="pitch-source" href="https://2021.monterreyfilmfestival.com/wp-content/uploads/2021/08/CATALOGO_17ficmonterrey.pdf#page=127" target="_blank" rel="noopener noreferrer">' + text('people.source','span') + '</a>' + text('people.criteria','p','pitch-criteria') + '</article><div class="pitch-creative-team"><article class="pitch-person" data-reveal>' + text('people.ananaRole','span','eyebrow') + '<h3>Anana</h3>' + text('people.ananaCopy') + '</article><article class="pitch-person" data-reveal>' + text('people.sunshineRole','span','eyebrow') + '<h3>Sunshine Vendetta</h3>' + text('people.sunshineCopy') + '</article></div></div>'),
    slide('sponsor-ask', '05', 'SPONSORSHIP',
      '<div class="pitch-heading" data-reveal>' + text('ask.tag','span','eyebrow') + text('ask.title','h2') + '</div><div class="pitch-ask"><article class="pitch-prize" data-reveal><span class="pitch-prize-number">01</span>' + text('ask.prize','h3') + text('ask.prizeCopy') + text('ask.one','strong') + '</article><div class="pitch-tool-asks">' + card('ask.claude','ask.claudeCopy') + card('ask.higgsfield','ask.higgsfieldCopy') + '</div></div>' + text('ask.note','p','pitch-footnote')),
    slide('outcomes', '06', 'LET’S BUILD IT',
      '<div class="pitch-heading" data-reveal>' + text('outcomes.tag','span','eyebrow') + text('outcomes.title','h2') + text('outcomes.copy') + '</div><div class="pitch-proof" data-reveal>' + ['https://api.grove.storage/5f457e87af541cdca24ea7ec1783be78a43f65274d56b1686f2755ab4e30c5f1','https://api.grove.storage/0960a676cb6b980f632b24f67142490da49c07036752d863a5a2e519bc787a0c','https://api.grove.storage/9cbd0d7ac2e65a5ee193666257985791fa2139c845c45253eaab89d0e10bcb4d'].map(function(src){return '<a href="'+src+'" data-photo-zoom aria-label="View a photograph from a previous AXIS gathering"><img src="'+src+'" alt="Previous AXIS gathering" loading="lazy"></a>';}).join('') + '</div>' + text('outcomes.archive','span','pitch-archive') + text('outcomes.deliverables','p','pitch-deliverables') + '<div class="pitch-close" data-reveal><div>' + text('outcomes.cta','h3') + text('outcomes.note') + '</div><a href="https://axis.show">AXIS.SHOW ↗</a></div>')
  ];
  var stage = document.getElementById('stage');
  if (stage) stage.innerHTML = slides.join('');
})();
