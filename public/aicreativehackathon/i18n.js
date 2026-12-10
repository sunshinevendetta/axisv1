(function () {
  "use strict";

  var SUPPORTED = ["en", "es", "zh"];
  var LABELS = { en: "EN", es: "ES", zh: "中文" };
  var TEXT = {
  "en": {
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
    "people.decision": "ONE JURY. ONE WINNING FILM.",
    "people.community": "HOST + CREATIVE COMMUNITY",
    "people.credits": "Artists Marcela has worked with",
    "people.title": "A filmmaker?s eye. A creator?s perspective.",
    "people.marcelaRole": "JURY / DIRECTOR + PRODUCTION DESIGNER",
    "people.marcelaCopy": "Director, production designer and founder of Please Moment Films. Judges the films alongside content creators.",
    "people.source": "FILM BACKGROUND ↗",
    "people.criteria": "Story ? Visual direction ? Execution. Marcela and the creator jury select the US$1,000 winner.",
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
  },
  "es": {
    "cover.tag": "UNA INVITACIÓN A PATROCINAR",
    "cover.title": "Cinco horas. Un video. Un ganador.",
    "cover.copy": "Un reto cinematográfico de 60 segundos con Claude + Higgsfield, seguido por una noche de club AXIS.",
    "cover.meta": "14 ENE 2027 · 17:00–22:00",
    "cover.targets": "PATROCINADORES OBJETIVO / CLAUDE COMMUNITY + HIGGSFIELD",
    "workflow.tag": "01 / EL RETO",
    "workflow.title": "De la página en blanco a un minuto de cine.",
    "workflow.copy": "Un video terminado de exactamente 60 segundos. La dirección creativa humana conecta las herramientas, de la historia a la pantalla.",
    "workflow.claude": "CLAUDE / CONSTRUYE LA HISTORIA",
    "workflow.claudeCopy": "Desarrolla el concepto, guion, lista de planos y prompts visuales.",
    "workflow.higgsfield": "HIGGSFIELD / DALE MOVIMIENTO",
    "workflow.higgsfieldCopy": "Lleva la dirección visual a la generación de imagen y video; itera los planos cinematográficos.",
    "workflow.finish": "EDICIÓN HUMANA / EL VIDEO FINAL",
    "workflow.finishCopy": "Selecciona, edita, diseña el sonido y entrega el video de 60 segundos para la proyección.",
    "workflow.note": "Flujo propuesto para el evento: Claude → Higgsfield → edición final.",
    "experience.tag": "02 / LA COMUNIDAD + LA NOCHE",
    "experience.title": "Crear juntos. Proyectar juntos. Seguir la noche.",
    "experience.audience": "INVITADOS ESPERADOS",
    "experience.seats": "LUGARES EN EL HACKATHON",
    "experience.party": "INVITADOS ADICIONALES AL AFTER",
    "experience.copy": "Creadores, cineastas, artistas y builders curiosos por la IA. Conservamos la dinámica de galería, música, hospitalidad y comunidad.",
    "experience.start": "17:00 / BRIEF + CHARLAS",
    "experience.create": "CREA + ITERA",
    "experience.screen": "21:30 / PROYECCIÓN + JURADO",
    "experience.after": "22:00–02:00 / AFTER PARTY",
    "people.tag": "03 / JURADO + COMUNIDAD CREATIVA",
    "people.decision": "UN JURADO. UNA PEL?CULA GANADORA.",
    "people.community": "HOST + COMUNIDAD CREATIVA",
    "people.credits": "Artistas con quienes ha trabajado Marcela",
    "people.title": "Mirada de cine. Visi?n creadora.",
    "people.marcelaRole": "JURADO / DIRECTORA + DISEÑADORA DE PRODUCCIÓN",
    "people.marcelaCopy": "Directora, dise?adora de producci?n y fundadora de Please Moment Films. Eval?a las pel?culas junto a creadores de contenido.",
    "people.source": "TRAYECTORIA EN CINE ↗",
    "people.criteria": "Historia ? Direcci?n visual ? Ejecuci?n. Marcela y el jurado de creadores eligen al ganador de US$1,000.",
    "people.ananaRole": "REFERENTE CREATIVA",
    "people.ananaCopy": "Creadora oficial de ChatGPT México. Parte de la comunidad creativa detrás del evento.",
    "people.sunshineRole": "HOST / FLUJO CLAUDE + HIGGSFIELD",
    "people.sunshineCopy": "Una sesión práctica que conecta desarrollo narrativo, prompts visuales y producción de video con IA.",
    "ask.tag": "04 / LO QUE QUEREMOS CONSTRUIR CONTIGO",
    "ask.title": "Financia el premio. Haz posibles los videos.",
    "ask.prize": "US$1,000 EN EFECTIVO PARA EL PRIMER LUGAR",
    "ask.prizeCopy": "Buscamos US$1,000 de financiamiento en efectivo. Un único ganador de primer lugar recibe el premio completo.",
    "ask.one": "UN GANADOR. UN PREMIO EN EFECTIVO.",
    "ask.claude": "CLAUDE COMMUNITY",
    "ask.claudeCopy": "Acceso para participantes y apoyo al workshop para historias, guiones y desarrollo de prompts.",
    "ask.higgsfield": "HIGGSFIELD",
    "ask.higgsfieldCopy": "Créditos de generación de imagen/video, acceso para participantes y apoyo creativo.",
    "ask.note": "Apoyo adicional: producción del evento, proyección y documentación. El premio mantiene una solicitud de efectivo separada.",
    "outcomes.tag": "05 / LO QUE HACE POSIBLE EL APOYO",
    "outcomes.title": "Videos reales. Herramientas en uso. Una comunidad creando.",
    "outcomes.copy": "Un caso creativo en vivo para Claude + Higgsfield: videos terminados, una proyección y un ganador elegido por el jurado.",
    "outcomes.deliverables": "RECAP PARA SOCIOS / Videos compartidos con permiso de sus creadores · flujos documentados · fotos + video del evento · resultados de participación",
    "outcomes.cta": "HAGAMOS POSIBLE EL VIDEO GANADOR.",
    "outcomes.note": "Siguiente paso: acordar el premio en efectivo, acceso para participantes y créditos de generación.",
    "outcomes.archive": "DE ENCUENTROS ANTERIORES DE AXIS",
    "people.creatorJury": "+ creadores de contenido",
    "nav.replay": "REPETIR",
    "challenge.winner": "1 GANADOR",
    "room.create": "CREA / 17:00–22:00",
    "room.createCopy": "Cinco horas de brief, charlas y creación práctica. Desarrolla la historia con Claude, produce planos en Higgsfield, edita y entrega un video de 60 segundos.",
    "room.film": "RETO DE 60 SEGUNDOS",
    "room.filmCopy": "Un video cinematográfico terminado de exactamente 60 segundos. Proyecciones desde las 21:30; Marcela Recio y creadores de contenido eligen un único primer lugar para el premio de US$1,000.",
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
    "cover.copy": "围绕Claude与Higgsfield的60秒电影创作挑战，随后是AXIS派对。",
    "cover.meta": "2027年1月14日 · 17:00–22:00",
    "cover.targets": "目标赞助方 / CLAUDE COMMUNITY + HIGGSFIELD",
    "workflow.tag": "01 / 创作挑战",
    "workflow.title": "从空白页面到一分钟电影。",
    "workflow.copy": "一部恰好60秒的完整短片。人类创意指导将工具从故事连接到银幕。",
    "workflow.claude": "CLAUDE / 构建故事",
    "workflow.claudeCopy": "发展概念、剧本、镜头清单与视觉提示词。",
    "workflow.higgsfield": "HIGGSFIELD / 赋予动态",
    "workflow.higgsfieldCopy": "将视觉指导转化为图像与视频生成，迭代电影镜头。",
    "workflow.finish": "人工剪辑 / 最终短片",
    "workflow.finishCopy": "选择、剪辑、设计声音，提交60秒短片参加放映。",
    "workflow.note": "活动工作流提案：Claude → Higgsfield → 最终剪辑。",
    "experience.tag": "02 / 社区与夜晚",
    "experience.title": "共同创作，共同放映，共度夜晚。",
    "experience.audience": "预计活动宾客",
    "experience.seats": "黑客松座位",
    "experience.party": "另增派对宾客",
    "experience.copy": "创作者、电影人、艺术家与AI探索者。保留画廊、音乐、款待与社区体验。",
    "experience.start": "17:00 / 任务说明与分享",
    "experience.create": "创作与迭代",
    "experience.screen": "21:30 / 放映与评审",
    "experience.after": "22:00–02:00 / 派对",
    "people.tag": "03 / 评审与创作社区",
    "people.decision": "?????????????",
    "people.community": "??? + ????",
    "people.credits": "Marcela??????",
    "people.title": "??????????????",
    "people.marcelaRole": "评审 / 导演与美术指导",
    "people.marcelaCopy": "????????Please Moment Films???????????????????",
    "people.source": "电影经历 ↗",
    "people.criteria": "?? ? ???? ? ???Marcela?????????US$1,000?????",
    "people.ananaRole": "创作参考",
    "people.ananaCopy": "ChatGPT墨西哥官方创作者，活动创作社区的一员。",
    "people.sunshineRole": "主持 / CLAUDE + HIGGSFIELD工作流",
    "people.sunshineCopy": "连接故事开发、视觉提示词与AI视频制作的实践分享。",
    "ask.tag": "04 / 我们希望共同实现什么",
    "ask.title": "资助奖金，支持短片创作。",
    "ask.prize": "1,000美元冠军现金奖",
    "ask.prizeCopy": "我们寻求1,000美元现金资金，唯一冠军获得全部奖金。",
    "ask.one": "一位赢家，一份现金奖。",
    "ask.claude": "CLAUDE COMMUNITY",
    "ask.claudeCopy": "为故事、剧本与提示词开发提供参与者访问和工作坊支持。",
    "ask.higgsfield": "HIGGSFIELD",
    "ask.higgsfieldCopy": "图像与视频生成额度、参与者访问和创作支持。",
    "ask.note": "额外支持：活动制作、放映与记录。奖金作为独立现金资金需求。",
    "outcomes.tag": "05 / 支持带来的成果",
    "outcomes.title": "真实短片，真实工具使用，创作者齐聚。",
    "outcomes.copy": "Claude与Higgsfield的现场创作案例：完整短片、公开放映与一位评审选出的赢家。",
    "outcomes.deliverables": "合作方回顾 / 经创作者许可分享的短片 · 工作流记录 · 活动照片与视频 · 参与成果",
    "outcomes.cta": "共同支持获胜短片。",
    "outcomes.note": "下一步：确定现金奖金、参与者访问与生成额度。",
    "outcomes.archive": "来自往届AXIS聚会",
    "people.creatorJury": "+ 内容创作者",
    "nav.replay": "重播",
    "challenge.winner": "1位赢家",
    "room.create": "创作 / 17:00–22:00",
    "room.createCopy": "五小时完成任务说明、分享与实操。使用Claude开发故事、在Higgsfield制作电影镜头，剪辑并提交60秒短片。",
    "room.film": "60秒电影挑战",
    "room.filmCopy": "一部恰好60秒的电影短片。21:30开始放映，Marcela Recio与内容创作者选出唯一冠军，获得1,000美元现金奖。",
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
