(function () {
  "use strict";

  var SUPPORTED = ["en", "es", "zh"];
  var LABELS = { en: "EN", es: "ES", zh: "中文" };
  var TEXT = {
  "en": {
    "brand.artWeek": "AI CREATIVE HACKATHON · 14 JAN 2027",
    "event.status": "14 JANUARY 2027 · AXIS SPEAKEASY CLUB",
    "event.programTitle": "5-hour cinematic hackathon",
    "event.programCopy": "17:00–22:00. Create a 60-second cinematic video with different tools. Anana leads creation; Sunshine Vendetta talks open-source models and ComfyUI.",
    "event.programLabel": "CREATE + SCREEN",
    "idea.humanTitle": "5-HOUR HACKATHON",
    "idea.human": "Develop a cinematic idea with Anana. Explore open-source models and ComfyUI.",
    "idea.machineTitle": "60-SECOND VIDEO",
    "idea.machine": "Create one 60-second cinematic video using different tools.",
    "idea.publicTitle": "SCREEN + CONNECT",
    "idea.public": "Screen the films, explore the gallery and join the after party from 22:00.",
    "idea.copy": "Five hours. Different tools. One 60-second cinematic video.",
    "idea.code": "Idea → images → motion → 60-second film → screening",
    "event.liveCodingName": "CINEMATIC CHALLENGE",
    "event.liveCodingNote": "60 seconds · different tools",
    "event.mainRoomCount": "HACKATHON + AFTER PARTY",
    "workshop.title": "5 HOURS. ONE CINEMATIC VIDEO.",
    "workshop.copy": "From 17:00 to 22:00, create a 60-second cinematic video using different tools, with creative guidance from Anana and a talk on open-source models and ComfyUI by Sunshine Vendetta.",
    "workshop.phaseSeated": "5-HOUR HACKATHON",
    "workshop.phaseSeatedNote": "100 seats · 17:00–22:00 · talks, creation and screenings",
    "workshop.phaseNightNote": "After party from 22:00 to 02:00; 120 additional guests plus attendees who stay.",
    "speakers.anana.role": "CREATIVE LEAD · OFFICIAL CHATGPT MEXICO CREATOR",
    "speakers.anana.copy": "Anana leads the creative process: build a cinematic concept, develop images and bring a 60-second film to life using different tools.",
    "speakers.anana.result": "THE CHALLENGE / One 60-second cinematic video.",
    "speakers.sunshine.role": "OPEN-SOURCE MODELS + COMFYUI",
    "speakers.sunshine.copy": "Sunshine Vendetta gives a talk on open-source models and ComfyUI for cinematic image and video workflows.",
    "speakers.sunshine.result": "EXPLORE / Open-source models and ComfyUI workflows.",
    "creative-ai.organizers": "ANANA / CREATIVE LEAD · SUNSHINE VENDETTA / OPEN SOURCE + COMFYUI",
    "creative-ai.title": "CREATE A 60-SECOND CINEMATIC VIDEO.",
    "event.afterCopy": "After the 17:00–22:00 hackathon, stay for an AXIS club night with music, art and 120 additional guests, until 02:00.",
    "event.arcClub": "SCREEN",
    "event.arcAllNight": "CONNECT",
    "continuation.liveCopy": "Cinematic creation · open-source models · ComfyUI · culture",
    "loop.title": "FROM IDEA TO FILM.",
    "loop.hubCopy": "Create and screen a 60-second cinematic video.",
    "nav.challenge": "THE CHALLENGE",
    "challenge.kicker": "THE CHALLENGE",
    "challenge.title": "5 HOURS. 60 SECONDS OF CINEMA."
  },
  "es": {
    "past-events.kicker": "EVENTOS ANTERIORES DE AXIS",
    "past-events.title": "LO QUE CONSTRUIMOS JUNTOS.",
    "past-events.copy": "Workshops, demostraciones en vivo, presentaciones y comunidad. Una mirada a encuentros anteriores de AXIS.",
    "past-events.photo-01": "EN EL ESPACIO",
    "past-events.photo-02": "MÚSICA",
    "past-events.photo-03": "CONEXIONES",
    "past-events.photo-04": "COMUNIDAD",
    "past-events.photo-05": "DEMOSTRACIONES",
    "past-events.photo-06": "CONVERSACIONES",
    "past-events.photo-07": "PRÁCTICA",
    "past-events.photo-08": "PARTICIPACIÓN",
    "past-events.photo-09": "APRENDIZAJE COMPARTIDO",
    "past-events.photo-10": "DESPUÉS DE LA SESIÓN",
    "close.details": "DETALLES",
    "sponsorship.per-brand": "POR MARCA PATROCINADORA",
    "nav.speakers": "PONENTES",
    "speakers.kicker": "LOS PONENTES",
    "speakers.title": "DOS PRÁCTICAS. POSIBILIDADES COMPARTIDAS.",
    "speakers.anana.role": "LÍDER CREATIVA · CREADORA OFICIAL DE CHATGPT MÉXICO",
    "speakers.anana.copy": "Anana lidera la creación: desarrolla un concepto cinematográfico, crea imágenes y da vida a un video de 60 segundos usando distintas herramientas.",
    "speakers.anana.result": "EL RETO / Un video cinematográfico de 60 segundos.",
    "speakers.sunshine.role": "MODELOS OPEN SOURCE + COMFYUI",
    "speakers.sunshine.copy": "Sunshine Vendetta da una charla sobre modelos open source y ComfyUI para flujos de imagen y video cinematográfico.",
    "speakers.sunshine.result": "EXPLORA / Modelos open source y flujos con ComfyUI.",
    "nav.past-events": "EVENTOS ANTERIORES",
    "nav.axis-operates": "QUÉ OPERA AXIS",
    "creative-ai.host": "SEDE ANFITRIONA: AXIS SPEAKEASY CLUB",
    "creative-ai.organizers": "ANANA / LÍDER CREATIVA · SUNSHINE VENDETTA / OPEN SOURCE + COMFYUI",
    "workshop.asksLabel": "LO QUE EL WORKSHOP NECESITA DEL VENUE",
    "workshop.runOfShow": "ORDEN DE LA NOCHE",
    "workshop.phaseNightNote": "After party de 22:00 a 02:00; 120 invitados adicionales más quienes se quedan.",
    "workshop.phaseNight": "AFTER PARTY",
    "workshop.phaseSeatedNote": "100 lugares · 17:00–22:00 · charlas, creación y proyecciones",
    "workshop.phaseSeated": "HACKATHON DE 5 HORAS",
    "workshop.copy": "De 17:00 a 22:00, crea un video cinematográfico de 60 segundos con distintas herramientas, la guía creativa de Anana y una charla de Sunshine Vendetta sobre modelos open source y ComfyUI.",
    "workshop.title": "5 HORAS. UN VIDEO CINEMATOGRÁFICO.",
    "workshop.kicker": "EVENTO DE LA COMUNIDAD DE CREATIVE AI",
    "event.afterParty": "AFTER PARTY",
    "event.seatedWorkshop": "WORKSHOP SENTADO",
    "nav.workshop": "EL WORKSHOP",
    "brand.artWeek": "AI CREATIVE HACKATHON · 14 ENE 2027",
    "nav.idea": "LA IDEA",
    "nav.event": "EL EVENTO",
    "nav.audience": "LA AUDIENCIA",
    "nav.event-format": "FORMATO DEL EVENTO",
    "nav.how-it-works": "CÓMO FUNCIONA",
    "nav.experience-components": "COMPONENTES",
    "nav.creative-ai-to-screen": "DE CREATIVE AI A PANTALLA",
    "nav.measurement": "MEDICIÓN",
    "nav.activity-layer": "CAPA DE ACTIVIDADES",
    "nav.creative-ai": "CREATIVE AI",
    "nav.venue": "EL VENUE",
    "nav.production": "PRODUCCIÓN",
    "cover.poweredBy": "PRESENTADO POR: AXIS",
    "idea.kicker": "LA IDEA",
    "loop.kicker": "CÓMO FUNCIONA EL WORKSHOP",
    "loop.title": "DE LA IDEA AL VIDEO.",
    "loop.hub": "PRÁCTICO",
    "loop.hubCopy": "Crea y proyecta un video cinematográfico de 60 segundos.",
    "idea.title": "CREA. COMPITE. CONECTA.",
    "idea.humanTitle": "HACKATHON DE 5 HORAS",
    "idea.machineTitle": "VIDEO DE 60 SEGUNDOS",
    "idea.publicTitle": "PROYECTA + CONECTA",
    "idea.human": "Desarrolla una idea cinematográfica con Anana. Explora modelos open source y ComfyUI.",
    "idea.machine": "Crea un video cinematográfico de 60 segundos con distintas herramientas.",
    "idea.public": "Proyecta los videos, descubre la galería y sigue en el after party desde las 22:00.",
    "idea.copy": "Cinco horas. Distintas herramientas. Un video cinematográfico de 60 segundos.",
    "idea.code": "Idea → imágenes → movimiento → video de 60 segundos → proyección",
    "event.kicker": "EL EVENTO",
    "event.attendees": "INVITADOS ESPERADOS",
    "event.status": "14 DE ENERO DE 2027 · AXIS SPEAKEASY CLUB",
    "event.mainRoom": "SALÓN PRINCIPAL",
    "event.gallery": "LA GALERÍA",
    "event.mainRoomCount": "HACKATHON + AFTER PARTY",
    "event.galleryCount": "1 ESPACIO",
    "event.galleryRow": "ARTE ONCHAIN · TODA LA NOCHE",
    "event.digitalCount": "ARTISTAS CURADOS",
    "event.arcCreation": "CREA",
    "event.arcClub": "PROYECTA",
    "event.arcAllNight": "CONECTA",
    "event.liveCodingName": "RETO CINEMATOGRÁFICO",
    "event.liveCodingNote": "60 segundos · distintas herramientas",
    "event.closingName": "AFTER PARTY",
    "event.closingNote": "Convivencia después del workshop",
    "event.galleryName": "ARTE ONCHAIN",
    "event.galleryNote": "Artistas locales, internacionales y creadores en el sitio",
    "event.digitalLineup": "ARTE ONCHAIN",
    "program.art": "ARTE",
    "program.music": "AFTER PARTY",
    "program.technology": "TECNOLOGÍA",
    "program.culture": "CULTURA",
    "program.hospitality": "HOSPITALIDAD",
    "program.missions": "ACTIVIDADES",
    "program.creative-ai": "CREATIVE AI",
    "audience.kicker": "LA AUDIENCIA",
    "audience.title": "INVITADOS ESPERADOS.",
    "audience.copy": "Artistas, creadores de contenido, negocios, fundadores, builders, coleccionistas y personas curiosas que exploran IA, flujos prácticos y blockchain.",
    "audience.openCopy": "Esta es la audiencia esperada de AI Creative Hackathon, no el aforo total del venue. Donde se acuerde operativamente, el venue puede seguir recibiendo a su clientela habitual, y esos invitados pueden descubrir y participar en actividades seleccionadas.",
    "audience.accessState": "AUDIENCIA OBJETIVO",
    "creative-ai.kicker": "CIUDAD DE MÉXICO | CREA + DELEGA",
    "creative-ai.title": "CREA UN VIDEO CINEMATOGRÁFICO DE 60 SEGUNDOS.",
    "venue.kicker": "INTEGRACIÓN CON EL VENUE",
    "venue.definition": "Un flujo de experiencia propuesto para la noche. Las zonas son conceptuales hasta confirmar el inventario técnico del venue.",
    "venue.note": "Los invitados de AI Creative Hackathon y la clientela habitual del venue pueden compartir el mismo entorno donde se acuerde. Es una capa de evento dentro del venue, no una burbuja cerrada.",
    "continuation.kicker": "ANTES / EN VIVO / DESPUÉS",
    "continuation.title": "QUÉ OPERA AXIS. QUÉ PROVEE EL VENUE.",
    "continuation.world": "ANTES",
    "continuation.before": "MONTAJE",
    "continuation.beforeCopy": "Acceso técnico · ensayo · prueba de sonido · ruteo de pantallas",
    "continuation.people": "EN VIVO",
    "continuation.live": "LA NOCHE",
    "continuation.liveCopy": "Creación cinematográfica · modelos open source · ComfyUI · cultura",
    "continuation.systems": "DESPUÉS",
    "continuation.after": "DOCUMENTACIÓN",
    "continuation.afterCopy": "Contenido · material de recap · resumen de participación",
    "continuation.proof": "REQUERIDO",
    "continuation.screens": "SE REQUIERE INFRAESTRUCTURA DE PANTALLAS DEL VENUE",
    "close.kicker": "AI CREATIVE HACKATHON EN AXIS SPEAKEASY CLUB",
    "close.budget": "LO QUE CUBRE EL PRESUPUESTO",
    "close.official": "PROGRAMACIÓN INDEPENDIENTE DE AI CREATIVE HACKATHON",
    "close.hospitality": "HOSPITALIDAD DE CORTESÍA",
    "close.hospitalityValue": "FINANCIADA POR AXIS",
    "ask-screen.title": "ACCESO A PANTALLA",
    "ask-screen.copy": "Pantalla del venue para demos en vivo.",
    "ask-registration.title": "UNA SOLA LISTA",
    "ask-registration.copy": "Gestionada por organizadores. Incluye invitados del cliente.",
    "ask-client-passes.title": "PASES DEL CLIENTE",
    "ask-client-passes.copy": "Invita asistentes de parte del cliente.",
    "event.creators": "LOS CREADORES",
    "event.creatorGroups": "LOCALES + INTERNACIONALES + EN EL SITIO",
    "event.programLabel": "CREA + PROYECTA",
    "event.programTitle": "Hackathon cinematográfico de 5 horas",
    "event.programCopy": "17:00–22:00. Crea un video cinematográfico de 60 segundos con distintas herramientas. Anana lidera la creación; Sunshine Vendetta presenta modelos open source y ComfyUI.",
    "event.galleryCopy": "Descubre una selección curada de arte onchain local e internacional junto a obras de quienes crean en el sitio. La galería acompaña la experiencia durante toda la noche.",
    "event.afterCopy": "Tras el hackathon de 17:00 a 22:00, sigue en una noche AXIS con música, arte y 120 invitados adicionales, hasta las 02:00.",
    "nav.challenge": "EL RETO",
    "challenge.kicker": "EL RETO",
    "challenge.title": "5 HORAS. 60 SEGUNDOS DE CINE.",
    "challenge.output": "Un video cinematográfico",
    "challenge.copy": "Crea un video cinematográfico de exactamente 60 segundos usando distintas herramientas. Desarrolla la idea, crea imágenes, genera movimiento y edita el video durante el hackathon.",
    "challenge.screen": "Charlas y creación desde las 17:00. Las proyecciones cierran las cinco horas del hackathon. A las 22:00 empieza el after party."
  },
  "zh": {
    "past-events.kicker": "AXIS 往期活动",
    "past-events.title": "我们共同创造的体验。",
    "past-events.copy": "工作坊、现场演示、表演与社区。回顾 AXIS 以往的聚会。",
    "past-events.photo-01": "相聚现场",
    "past-events.photo-02": "音乐",
    "past-events.photo-03": "交流",
    "past-events.photo-04": "社区",
    "past-events.photo-05": "现场演示",
    "past-events.photo-06": "讨论",
    "past-events.photo-07": "动手实践",
    "past-events.photo-08": "参与",
    "past-events.photo-09": "共同学习",
    "past-events.photo-10": "课后交流",
    "close.details": "详情",
    "sponsorship.per-brand": "每个赞助品牌",
    "nav.speakers": "讲者",
    "speakers.kicker": "讲者",
    "speakers.title": "两种实践，共同探索可能性。",
    "speakers.anana.role": "创作负责人 · ChatGPT墨西哥官方创作者",
    "speakers.anana.copy": "Anana带领创作：构思电影概念，制作图像，使用不同工具完成60秒短片。",
    "speakers.anana.result": "挑战 / 一部60秒电影短片。",
    "speakers.sunshine.role": "开源模型 + COMFYUI",
    "speakers.sunshine.copy": "Sunshine Vendetta分享用于电影图像和视频工作流的开源模型与ComfyUI。",
    "speakers.sunshine.result": "探索 / 开源模型与ComfyUI工作流。",
    "nav.past-events": "往期活动",
    "nav.axis-operates": "AXIS 负责什么",
    "creative-ai.host": "主办场地：AXIS SPEAKEASY CLUB",
    "creative-ai.organizers": "ANANA / 创作负责人 · SUNSHINE VENDETTA / 开源 + COMFYUI",
    "workshop.asksLabel": "工作坊需要场地配合的事项",
    "workshop.runOfShow": "当晚流程",
    "workshop.phaseNightNote": "22:00至02:00派对，另有120位宾客及留下的参与者。",
    "workshop.phaseNight": "派对环节",
    "workshop.phaseSeatedNote": "100个座位 · 17:00–22:00 · 分享、创作与放映",
    "workshop.phaseSeated": "5小时黑客松",
    "workshop.copy": "17:00至22:00使用不同工具创作60秒短片，Anana指导创作，Sunshine Vendetta分享开源模型与ComfyUI。",
    "workshop.title": "5小时，一部电影短片。",
    "workshop.kicker": "CREATIVE AI 社区活动",
    "event.afterParty": "派对环节",
    "event.seatedWorkshop": "坐式工作坊",
    "nav.workshop": "工作坊",
    "brand.artWeek": "AI CREATIVE HACKATHON · 2027年1月14日",
    "nav.idea": "理念",
    "nav.event": "活动",
    "nav.audience": "观众",
    "nav.event-format": "活动形式",
    "nav.how-it-works": "运作方式",
    "nav.experience-components": "体验模块",
    "nav.creative-ai-to-screen": "从 CREATIVE AI 到屏幕",
    "nav.measurement": "衡量",
    "nav.activity-layer": "活动层",
    "nav.creative-ai": "CREATIVE AI",
    "nav.venue": "场地",
    "nav.production": "制作",
    "cover.poweredBy": "呈现方：AXIS",
    "idea.kicker": "理念",
    "loop.kicker": "工作坊如何进行",
    "loop.title": "从构思到短片。",
    "loop.hub": "动手实践",
    "loop.hubCopy": "创作并放映一部60秒电影短片。",
    "idea.title": "创作。竞技。链上连接。",
    "idea.humanTitle": "5小时黑客松",
    "idea.machineTitle": "60秒短片",
    "idea.publicTitle": "放映与交流",
    "idea.human": "与Anana构思电影，探索开源模型与ComfyUI。",
    "idea.machine": "使用不同工具创作一部60秒电影短片。",
    "idea.public": "放映短片、参观画廊，22:00起参加派对。",
    "idea.copy": "五小时，不同工具，一部60秒电影短片。",
    "idea.code": "构思 → 图像 → 动态 → 60秒短片 → 放映",
    "event.kicker": "活动",
    "event.attendees": "预计宾客",
    "event.status": "2027年1月14日 · AXIS SPEAKEASY CLUB",
    "event.musicProgram": "现场节目",
    "event.mainRoom": "主厅阵容",
    "event.mainRoomLive": "现场交易锦标赛：4 位交易者，相同起始资金，盈利最高者获奖",
    "event.mainRoomClosing": "课后派对：工作坊之后的次要社交环节",
    "event.gallery": "画廊",
    "event.mainRoomCount": "HACKATHON + AFTER PARTY",
    "event.galleryCount": "1 个空间",
    "event.galleryRow": "链上艺术 · 整晚",
    "event.digitalCount": "策展艺术家",
    "event.arcCreation": "创作",
    "event.arcClub": "放映",
    "event.arcAllNight": "交流",
    "event.liveCodingName": "电影创作挑战",
    "event.liveCodingNote": "60秒 · 不同工具",
    "event.closingName": "课后派对",
    "event.closingNote": "工作坊之后的社交",
    "event.galleryName": "链上艺术",
    "event.galleryNote": "本地与国际艺术家与现场创作者",
    "event.digitalLineup": "链上艺术",
    "program.art": "艺术",
    "program.music": "课后派对",
    "program.technology": "技术",
    "program.culture": "文化",
    "program.hospitality": "款待",
    "program.missions": "活动",
    "program.creative-ai": "CREATIVE AI",
    "audience.kicker": "观众",
    "audience.title": "预计宾客。",
    "audience.copy": "艺术家、内容创作者、商家、创始人、开发者、收藏家，以及探索 AI、实用工作流和区块链的新参与者。",
    "audience.openCopy": "这是 AI Creative Hackathon 的预计观众人数，而非场地的绝对容量。在双方同意的运营范围内，场地可以继续接待其常客，这些客人也可以发现并参与部分活动。",
    "audience.accessState": "目标受众",
    "creative-ai.kicker": "墨西哥城 | 创作 + 委托",
    "creative-ai.title": "创作一部60秒电影短片。",
    "venue.kicker": "场地整合",
    "venue.definition": "这是当晚的体验流程提案。在确认场地技术清单之前，各区域仅为概念性安排。",
    "venue.note": "在双方同意的情况下，AI Creative Hackathon 的宾客与场地常客可以共处同一空间。这是场地之内的一层活动，而不是封闭的孤立空间。",
    "continuation.kicker": "之前 / 现场 / 之后",
    "continuation.title": "AXIS 负责什么。场地提供什么。",
    "continuation.world": "之前",
    "continuation.before": "进场",
    "continuation.beforeCopy": "技术进入 · 彩排 · 试音 · 屏幕信号路由",
    "continuation.people": "现场",
    "continuation.live": "当晚",
    "continuation.liveCopy": "电影创作 · 开源模型 · ComfyUI · 文化",
    "continuation.systems": "之后",
    "continuation.after": "记录",
    "continuation.afterCopy": "内容 · 回顾素材 · 参与情况总结",
    "continuation.proof": "必需",
    "continuation.screens": "必须由场地提供显示设备",
    "close.kicker": "AI CREATIVE HACKATHON · AXIS SPEAKEASY CLUB",
    "close.budget": "预算涵盖内容",
    "close.official": "AI CREATIVE HACKATHON 独立活动",
    "close.hospitality": "免费款待",
    "close.hospitalityValue": "由 AXIS 提供",
    "ask-screen.title": "屏幕使用权限",
    "ask-screen.copy": "场地屏幕用于现场演示。",
    "ask-registration.title": "统一宾客名单",
    "ask-registration.copy": "主办方管理，含客户宾客。",
    "ask-client-passes.title": "客户宾客通行证",
    "ask-client-passes.copy": "代表客户邀请宾客。",
    "event.creators": "创作者",
    "event.creatorGroups": "本地 + 国际 + 现场",
    "event.programLabel": "创作与放映",
    "event.programTitle": "5小时电影创作黑客松",
    "event.programCopy": "17:00–22:00。使用不同工具创作60秒电影短片。Anana带领创作；Sunshine Vendetta分享开源模型和ComfyUI。",
    "event.galleryCopy": "欣赏精选的本地与国际链上艺术，以及现场创作者的作品。画廊贯穿整晚的活动体验。",
    "event.afterCopy": "17:00–22:00黑客松之后，与另120位宾客共度音乐艺术派对至02:00。",
    "nav.challenge": "创作挑战",
    "challenge.kicker": "创作挑战",
    "challenge.title": "5小时，60秒电影。",
    "challenge.output": "一部电影短片",
    "challenge.copy": "使用不同工具创作一部恰好60秒的电影短片。在黑客松期间构思、生成图像、制作动态并完成剪辑。",
    "challenge.screen": "17:00开始分享与创作。最终放映结束五小时黑客松。22:00开始派对。"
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
  style.textContent = "#fr-language{position:fixed;z-index:110;top:12px;right:12px;display:flex;padding:3px;border:1px solid rgba(245,239,228,.25);background:rgba(0,0,0,.78);backdrop-filter:blur(10px)}#fr-language button{height:28px;min-width:35px;padding:0 8px;border:0;background:transparent;color:#C5B69C;font:600 10px/1 Bingo,sans-serif;cursor:pointer}#fr-language button[aria-pressed=true]{background:#C9A05B;color:#000000}";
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
