(function () {
  "use strict";

  var SUPPORTED = ["en", "es", "zh"];
  var LABELS = { en: "EN", es: "ES", zh: "中文" };
  var TEXT = {
  "en": {
    "cover.tag": "A SPONSORSHIP INVITATION",
    "cover.title": "Five hours. One film. One winner.",
    "cover.copy": "A cinematic idea challenge by Marcela Recio. Build an original 60-second film with Claude + ElevenLabs, then celebrate at AXIS.",
    "cover.meta": "21 JAN 2027 · 17:00–22:00",
    "cover.targets": "PARTNERSHIP PROPOSAL / CLAUDE COMMUNITY + ELEVENLABS",
    "workflow.tag": "01 / THE CHALLENGE",
    "workflow.title": "Build a cinematic universe. Bring one minute to life.",
    "workflow.copy": "Marcela Recio creates the challenge. In five hours, turn her creative brief into an original 60-second cinematic film.",
    "workflow.claude": "CLAUDE / BUILD THE UNIVERSE",
    "workflow.claudeCopy": "Develop the concept, characters, script, storyboard, shot list and production prompts.",
    "workflow.higgsfield": "ELEVENLABS / IMAGE + SOUND",
    "workflow.higgsfieldCopy": "Use ElevenCreative for images and cinematic shots, character voices, dialogue, music and sound effects.",
    "workflow.finish": "STUDIO / CUT + SCREEN",
    "workflow.finishCopy": "Assemble and synchronize the visual and sonic worlds in Studio. Submit one finished 60-second film.",
    "workflow.note": "Marcela’s brief → Claude story + direction → ElevenCreative image + sound → Studio → jury screening.",
    "experience.tag": "02 / THE ROOM + THE NIGHT",
    "experience.title": "Create together. Screen together. Stay for the night.",
    "experience.audience": "EXPECTED EVENT GUESTS",
    "experience.seats": "HACKATHON SEATS",
    "experience.party": "ADDITIONAL PARTY GUESTS",
    "experience.copy": "Creators, filmmakers, artists and AI-curious builders. Keep the existing gallery, music, hospitality and community dynamic.",
    "experience.start": "17:00 / MARCELA’S BRIEF + ORIENTATION",
    "experience.create": "CREATE + ITERATE",
    "experience.screen": "21:15 / SCREEN + JUDGE",
    "experience.after": "22:00–02:00 / AFTER PARTY",
    "people.tag": "03 / JURY + CREATIVE COMMUNITY",
    "people.decision": "ONE JURY. ONE WINNING FILM.",
    "people.community": "JURY + CREATIVE TEAM",
    "people.credits": "Artists Marcela has worked with",
    "people.title": "The challenge creator. The creative jury.",
    "people.marcelaRole": "CHALLENGE CREATOR + JUDGE",
    "people.marcelaCopy": "Director, production designer and founder of Please Moment Films. Creates the cinematic challenge and judges the films with Anana and Sunshine.",
    "people.source": "FILM BACKGROUND ↗",
    "people.criteria": "Originality 25% · Visuals 25% · Story 20% · Music, voice + sound 20% · Technical execution 10%.",
    "people.ananaRole": "JUDGE / CHATGPT MEXICO CREATOR",
    "people.ananaCopy": "Official ChatGPT Mexico creator. Brings a creator’s perspective to the jury and the creative community.",
    "people.sunshineRole": "JUDGE + HOST / CLAUDE + ELEVENLABS",
    "people.sunshineCopy": "Hosts the workflow session and joins Marcela and Anana to select the winning cinematic idea.",
    "ask.tag": "04 / WHAT WE WANT TO BUILD WITH YOU",
    "ask.title": "Fund the prize. Enable the films.",
    "ask.prize": "US$1,000 FIRST-PLACE CASH PRIZE",
    "ask.prizeCopy": "We are seeking US$1,000 in cash funding. One first-place winner receives the entire award.",
    "ask.one": "ONE WINNER. ONE CASH AWARD.",
    "ask.claude": "CLAUDE COMMUNITY",
    "ask.claudeCopy": "Participant access and workshop support for story, scripting and prompt development.",
    "ask.higgsfield": "ELEVENLABS / CREATIVE PRODUCTION PARTNER",
    "ask.higgsfieldCopy": "Creator access for 100 participants, image/video and audio credits, and ElevenCreative onboarding support.",
    "ask.note": "Partner activation: onboarding, live demos, venue visibility and a creator-approved recap. Explore recurring workshops in 2027.",
    "outcomes.tag": "05 / WHAT THE SUPPORT CREATES",
    "outcomes.title": "Real films. Real tool use. A room full of creators.",
    "outcomes.copy": "A live Claude + ElevenLabs use case: cinematic ideas become complete films with original visuals, voices, music and sound.",
    "outcomes.deliverables": "PARTNER RECAP / Films shared with creator permission · documented workflows · event photos + video · participation results",
    "outcomes.cta": "LET’S FUND THE WINNING FILM.",
    "outcomes.note": "Next step: agree the US$1,000 prize, access for 100 participants and production credits.",
    "outcomes.archive": "FROM PREVIOUS AXIS GATHERINGS",
    "people.creatorJury": "Marcela Recio + Anana + Sunshine",
    "nav.replay": "REPLAY",
    "challenge.winner": "1 WINNER",
    "room.create": "CREATE / 17:00–22:00",
    "room.createCopy": "17:00 brief and orientation; 17:30 story and planning with Claude; 18:15 visual and sonic production in ElevenCreative; 20:30 final assembly; 21:15 screening and judging.",
    "room.film": "60-SECOND CHALLENGE",
    "room.filmCopy": "Marcela Recio creates the cinematic idea challenge. Deliver one original 60-second film using Claude and ElevenLabs. Marcela, Anana and Sunshine select the single US$1,000 winner.",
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
  },
  "es": {
    "cover.tag": "UNA INVITACIÓN A PATROCINAR",
    "cover.title": "Cinco horas. Un video. Un ganador.",
    "cover.copy": "Un reto de ideas cinematográficas creado por Marcela Recio. Crea una película original de 60 segundos con Claude + ElevenLabs y celebra en AXIS.",
    "cover.meta": "21 ENE 2027 · 17:00–22:00",
    "cover.targets": "PROPUESTA DE ALIANZA / CLAUDE COMMUNITY + ELEVENLABS",
    "workflow.tag": "01 / EL RETO",
    "workflow.title": "Crea un universo cinematográfico. Dale vida en un minuto.",
    "workflow.copy": "Marcela Recio crea el reto. En cinco horas, transforma su brief creativo en una película original de 60 segundos.",
    "workflow.claude": "CLAUDE / CREA EL UNIVERSO",
    "workflow.claudeCopy": "Desarrolla el concepto, personajes, guion, storyboard, lista de planos y prompts de producción.",
    "workflow.higgsfield": "ELEVENLABS / IMAGEN + SONIDO",
    "workflow.higgsfieldCopy": "Usa ElevenCreative para imágenes y planos cinematográficos, voces de personajes, diálogos, música y efectos sonoros.",
    "workflow.finish": "STUDIO / EDITA + EXHIBE",
    "workflow.finishCopy": "Monta y sincroniza el universo visual y sonoro en Studio. Entrega una película terminada de 60 segundos.",
    "workflow.note": "Brief de Marcela → historia y dirección con Claude → imagen y sonido en ElevenCreative → Studio → exhibición al jurado.",
    "experience.tag": "02 / LA COMUNIDAD + LA NOCHE",
    "experience.title": "Crear juntos. Proyectar juntos. Seguir la noche.",
    "experience.audience": "INVITADOS ESPERADOS",
    "experience.seats": "LUGARES EN EL HACKATHON",
    "experience.party": "INVITADOS ADICIONALES AL AFTER",
    "experience.copy": "Creadores, cineastas, artistas y builders curiosos por la IA. Conservamos la dinámica de galería, música, hospitalidad y comunidad.",
    "experience.start": "17:00 / BRIEF DE MARCELA + INTRODUCCIÓN",
    "experience.create": "CREA + ITERA",
    "experience.screen": "21:15 / EXHIBICIÓN + JURADO",
    "experience.after": "22:00–02:00 / AFTER PARTY",
    "people.tag": "03 / JURADO + COMUNIDAD CREATIVA",
    "people.decision": "UN JURADO. UNA PEL?CULA GANADORA.",
    "people.community": "JURADO + EQUIPO CREATIVO",
    "people.credits": "Artistas con quienes ha trabajado Marcela",
    "people.title": "La creadora del reto. El jurado creativo.",
    "people.marcelaRole": "CREADORA DEL RETO + JUEZA",
    "people.marcelaCopy": "Directora, diseñadora de producción y fundadora de Please Moment Films. Crea el reto cinematográfico y evalúa las películas junto a Anana y Sunshine.",
    "people.source": "TRAYECTORIA EN CINE ↗",
    "people.criteria": "Originalidad 25% · Imagen 25% · Historia 20% · Música, voz y sonido 20% · Ejecución técnica 10%.",
    "people.ananaRole": "JUEZA / CREADORA CHATGPT MÉXICO",
    "people.ananaCopy": "Creadora oficial de ChatGPT México. Aporta su visión como creadora al jurado y a la comunidad creativa.",
    "people.sunshineRole": "JUEZ + HOST / CLAUDE + ELEVENLABS",
    "people.sunshineCopy": "Guía la sesión de trabajo y, junto a Marcela y Anana, elige la idea cinematográfica ganadora.",
    "ask.tag": "04 / LO QUE QUEREMOS CONSTRUIR CONTIGO",
    "ask.title": "Financia el premio. Haz posibles los videos.",
    "ask.prize": "US$1,000 EN EFECTIVO PARA EL PRIMER LUGAR",
    "ask.prizeCopy": "Buscamos US$1,000 de financiamiento en efectivo. Un único ganador de primer lugar recibe el premio completo.",
    "ask.one": "UN GANADOR. UN PREMIO EN EFECTIVO.",
    "ask.claude": "CLAUDE COMMUNITY",
    "ask.claudeCopy": "Acceso para participantes y apoyo al workshop para historias, guiones y desarrollo de prompts.",
    "ask.higgsfield": "ELEVENLABS / ALIADO DE PRODUCCIÓN CREATIVA",
    "ask.higgsfieldCopy": "Acceso Creator para 100 participantes, créditos de imagen, video y audio, y apoyo de introducción a ElevenCreative.",
    "ask.note": "Activación: introducción, demos, presencia en el recinto y recap con permiso de los creadores. Explorar talleres recurrentes en 2027.",
    "outcomes.tag": "05 / LO QUE HACE POSIBLE EL APOYO",
    "outcomes.title": "Videos reales. Herramientas en uso. Una comunidad creando.",
    "outcomes.copy": "Un caso real de Claude + ElevenLabs: ideas cinematográficas convertidas en películas con imagen, voces, música y sonido originales.",
    "outcomes.deliverables": "RECAP PARA SOCIOS / Videos compartidos con permiso de sus creadores · flujos documentados · fotos + video del evento · resultados de participación",
    "outcomes.cta": "HAGAMOS POSIBLE EL VIDEO GANADOR.",
    "outcomes.note": "Siguiente paso: acordar el premio de US$1,000, acceso para 100 participantes y créditos de producción.",
    "outcomes.archive": "DE ENCUENTROS ANTERIORES DE AXIS",
    "people.creatorJury": "Marcela Recio + Anana + Sunshine",
    "nav.replay": "REPETIR",
    "challenge.winner": "1 GANADOR",
    "room.create": "CREA / 17:00–22:00",
    "room.createCopy": "17:00 brief e introducción; 17:30 historia y planificación con Claude; 18:15 producción visual y sonora en ElevenCreative; 20:30 montaje final; 21:15 exhibición y evaluación.",
    "room.film": "RETO DE 60 SEGUNDOS",
    "room.filmCopy": "Marcela Recio crea el reto de ideas cinematográficas. Entrega una película original de 60 segundos con Claude y ElevenLabs. Marcela, Anana y Sunshine eligen al único ganador de US$1,000.",
    "room.gallery": "GALERÍA / TODA LA NOCHE",
    "room.galleryCopy": "Arte digital y onchain curado, local e internacional, junto a obras creadas en el sitio. Las pantallas conectan galería, demostraciones y proyecciones finales.",
    "room.party": "AFTER / 22:00–02:00",
    "room.partyCopy": "120 invitados adicionales se suman a quienes se quedan del hackathon. Música, galería, hospitalidad, actividades y comunidad continúan hasta las 02:00.",
    "room.hint": "SELECCIONA UN NODO PARA EXPLORAR",
    "room.screens": "PANTALLAS + VISUALES",
    "room.hospitality": "BAR + HOSPITALIDAD",
    "room.activities": "ACTIVIDADES CREATIVAS",
    "room.artists": "ARTISTAS",
    "room.creators": "CREADORES",
    "room.builders": "BUILDERS",
    "room.collectors": "COLECCIONISTAS",
    "room.partners": "SOCIOS",
    "room.guests": "INVITADOS",
    "room.local": "ARTISTAS LOCALES",
    "room.localCopy": "Una selección curada de arte digital y onchain local acompaña el hackathon y la galería durante la noche.",
    "room.international": "ARTISTAS INTERNACIONALES",
    "room.internationalCopy": "Arte digital internacional comparte las pantallas con la selección local y la comunidad que crea en el sitio.",
    "room.onsite": "CREADORES EN EL SITIO",
    "room.onsiteCopy": "Quienes crean en el sitio aportan a la experiencia visual compartida, junto al reto cinematográfico y las proyecciones finales.",
    "cover.line1": "Cinco horas.",
    "cover.line2": "Un video.",
    "cover.line3": "Un ganador."
  },
  "zh": {
    "cover.tag": "赞助邀请",
    "cover.title": "五小时，一部短片，一位赢家。",
    "cover.copy": "Marcela Recio设计的电影创意挑战。用Claude与ElevenLabs创作60秒原创影片，随后在AXIS庆祝。",
    "cover.meta": "2027年1月21日 · 17:00–22:00",
    "cover.targets": "合作提案 / CLAUDE COMMUNITY + ELEVENLABS",
    "workflow.tag": "01 / 创作挑战",
    "workflow.title": "构建电影宇宙，让一分钟的故事鲜活起来。",
    "workflow.copy": "Marcela Recio设计挑战。在五小时内，将她的创意命题转化为60秒原创影片。",
    "workflow.claude": "CLAUDE / 构建故事宇宙",
    "workflow.claudeCopy": "开发概念、角色、剧本、分镜、镜头清单与制作提示词。",
    "workflow.higgsfield": "ELEVENLABS / 影像 + 声音",
    "workflow.higgsfieldCopy": "通过ElevenCreative制作图像、电影镜头、角色声音、对白、音乐与音效。",
    "workflow.finish": "STUDIO / 剪辑 + 放映",
    "workflow.finishCopy": "在Studio中组装并同步视听素材，提交一部完整的60秒影片。",
    "workflow.note": "Marcela命题 → Claude故事与创意指导 → ElevenCreative影像与声音 → Studio → 评审放映。",
    "experience.tag": "02 / 社区与夜晚",
    "experience.title": "共同创作，共同放映，共度夜晚。",
    "experience.audience": "预计活动宾客",
    "experience.seats": "黑客松座位",
    "experience.party": "另增派对宾客",
    "experience.copy": "创作者、电影人、艺术家与AI探索者。保留画廊、音乐、款待与社区体验。",
    "experience.start": "17:00 / MARCELA命题 + 平台介绍",
    "experience.create": "创作与迭代",
    "experience.screen": "21:15 / 放映 + 评审",
    "experience.after": "22:00–02:00 / 派对",
    "people.tag": "03 / 评审与创作社区",
    "people.decision": "?????????????",
    "people.community": "评审团 + 创意团队",
    "people.credits": "Marcela??????",
    "people.title": "挑战设计者，创意评审团。",
    "people.marcelaRole": "挑战设计者 + 评审",
    "people.marcelaCopy": "导演、美术指导及Please Moment Films创始人。设计电影挑战，并与Anana和Sunshine共同评审影片。",
    "people.source": "电影经历 ↗",
    "people.criteria": "原创性25% · 视觉25% · 故事20% · 音乐、声音与音效20% · 技术执行10%。",
    "people.ananaRole": "评审 / CHATGPT墨西哥创作者",
    "people.ananaCopy": "ChatGPT墨西哥官方创作者，为评审团与创意社区带来创作者视角。",
    "people.sunshineRole": "评审 + 主持 / CLAUDE + ELEVENLABS",
    "people.sunshineCopy": "主持工作流分享，并与Marcela和Anana共同选出获奖电影创意。",
    "ask.tag": "04 / 我们希望共同实现什么",
    "ask.title": "资助奖金，支持短片创作。",
    "ask.prize": "1,000美元冠军现金奖",
    "ask.prizeCopy": "我们寻求1,000美元现金资金，唯一冠军获得全部奖金。",
    "ask.one": "一位赢家，一份现金奖。",
    "ask.claude": "CLAUDE COMMUNITY",
    "ask.claudeCopy": "为故事、剧本与提示词开发提供参与者访问和工作坊支持。",
    "ask.higgsfield": "ELEVENLABS / 创意制作合作伙伴",
    "ask.higgsfieldCopy": "为100位参与者提供Creator访问权限、图像视频与音频额度，以及ElevenCreative入门支持。",
    "ask.note": "合作激活：入门介绍、现场演示、场地品牌展示与经创作者授权的回顾。探索2027年定期工作坊。",
    "outcomes.tag": "05 / 支持带来的成果",
    "outcomes.title": "真实短片，真实工具使用，创作者齐聚。",
    "outcomes.copy": "Claude与ElevenLabs的真实应用：将电影创意变为包含原创影像、声音、音乐与音效的完整影片。",
    "outcomes.deliverables": "合作方回顾 / 经创作者许可分享的短片 · 工作流记录 · 活动照片与视频 · 参与成果",
    "outcomes.cta": "共同支持获胜短片。",
    "outcomes.note": "下一步：确定US$1,000奖金、100位参与者的访问权限与制作额度。",
    "outcomes.archive": "来自往届AXIS聚会",
    "people.creatorJury": "Marcela Recio + Anana + Sunshine",
    "nav.replay": "重播",
    "challenge.winner": "1位赢家",
    "room.create": "创作 / 17:00–22:00",
    "room.createCopy": "17:00命题与介绍；17:30用Claude开发故事与计划；18:15在ElevenCreative制作视听素材；20:30最终剪辑；21:15放映与评审。",
    "room.film": "60秒电影挑战",
    "room.filmCopy": "Marcela Recio设计电影创意挑战。用Claude与ElevenLabs提交60秒原创影片。Marcela、Anana与Sunshine选出唯一US$1,000获奖者。",
    "room.gallery": "画廊 / 整晚",
    "room.galleryCopy": "精选本地与国际数字及链上艺术，并展示现场创作。场地屏幕连接画廊、演示与最终短片放映。",
    "room.party": "派对 / 22:00–02:00",
    "room.partyCopy": "另有120位宾客加入留下的黑客松参与者。音乐、画廊、款待、创作活动与社区体验持续至02:00。",
    "room.hint": "选择节点探索空间",
    "room.screens": "屏幕与现场视觉",
    "room.hospitality": "酒吧与款待",
    "room.activities": "创作活动",
    "room.artists": "艺术家",
    "room.creators": "创作者",
    "room.builders": "开发者",
    "room.collectors": "收藏者",
    "room.partners": "合作伙伴",
    "room.guests": "宾客",
    "room.local": "本地艺术家",
    "room.localCopy": "精选本地数字与链上艺术，伴随黑客松与夜间画廊体验。",
    "room.international": "国际艺术家",
    "room.internationalCopy": "国际数字艺术与本地作品及现场创作社区共同呈现在场地屏幕上。",
    "room.onsite": "现场创作者",
    "room.onsiteCopy": "现场参与者共同贡献视觉体验，并参加电影创作挑战与最终短片放映。",
    "cover.line1": "五小时。",
    "cover.line2": "一部短片。",
    "cover.line3": "一位赢家。"
  }
};

  function normalize(value) {
    var lang = String(value || "").toLowerCase();
    if (lang.indexOf("zh") === 0) return "zh";
    if (lang.indexOf("es") === 0) return "es";
    if (lang.indexOf("en") === 0) return "en";
    return null;
  }

  function parentLanguage() {
    try {
      var url = window.parent && window.parent !== window ? new URL(window.parent.location.href) : new URL(window.location.href);
      return normalize(url.searchParams.get("lang"));
    } catch { return null; }
  }

  var originals = new WeakMap();
  var activeLanguage = "en";
  window.__aiCreativeClubGetLanguage = function () { return activeLanguage; };




  function translate(language) {
    var lang = normalize(language) || "en";
    activeLanguage = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var key = element.dataset.i18n;
      if (!originals.has(element)) originals.set(element, element.textContent);
      var value = TEXT[lang] && TEXT[lang][key];
      element.textContent = value === undefined ? originals.get(element) : value;
    });
    document.querySelectorAll("#fr-language button").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.lang === lang ? "true" : "false");
    });
    window.dispatchEvent(new CustomEvent("axis:languagechange", { detail: { language: lang } }));
  }

  function injectControl() {
    if (window.parent && window.parent !== window) return;
    var control = document.createElement("div");
    control.id = "fr-language";
    control.setAttribute("aria-label", "Language");
    SUPPORTED.forEach(function (language) {
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.lang = language;
      button.textContent = LABELS[language];
      button.addEventListener("click", function () {
        translate(language);
        try {
          var url = new URL(window.location.href);
          if (language === "en") url.searchParams.delete("lang");
          else url.searchParams.set("lang", language);
          window.history.replaceState(null, "", url.toString());
        } catch {}
      });
      control.appendChild(button);
    });
    document.body.appendChild(control);
  }

  var style = document.createElement("style");
  style.textContent = "#fr-language{position:fixed;z-index:110;top:12px;right:12px;display:flex;padding:3px;border:1px solid #cbd5e1;background:rgba(255,255,255,.96);backdrop-filter:blur(10px)}#fr-language button{height:28px;min-width:35px;padding:0 8px;border:0;background:transparent;color:#1845b8;font:600 10px/1 Bingo,sans-serif;cursor:pointer}#fr-language button[aria-pressed=true]{background:#1845b8;color:#ffffff}";
  document.head.appendChild(style);
  injectControl();
  translate(parentLanguage() || normalize(document.documentElement.lang) || "en");

  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin) return;
    var data = event.data || {};
    if (data.type !== "axis:language") return;
    var language = normalize(data.language);
    if (language && language !== activeLanguage) translate(language);
  });

  window.__aiCreativeClubSetLanguage = translate;
})();
