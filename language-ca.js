// Traducción al catalán de toda la web. language.js la recoge y la aplica; va siempre antes que él.
(() => {
  const mail = "info.klubdellibre@gmail.com";
  const proposalMail = `mailto:${mail}?subject=${encodeURIComponent("Proposta de publicació per a KDL")}&body=${encodeURIComponent(
    [
      "Hola! :)",
      "Moltes gràcies per voler enviar-nos el teu treball, ens fa molta il·lusió veure'l.",
      "Amb aquest correu ens comprometem a això:",
      "- El teu material queda entre nosaltrxs.",
      "- No toquem res sense el teu permís.",
      "- El mirem tan aviat com puguem i t'escrivim si necessitem alguna cosa.",
      "- Només guardem còpies si al final ho publiquem.",
      "",
      "Sisplau, emplena aquestes dades i adjunta-hi el teu treball.",
      "",
      "",
      "NOM:",
      "",
      "",
      "TÍTOL:",
      "",
      "",
      "DE QUÈ VA (explica'ns tot el que vulguis):",
      "",
      "",
      "FORMAT (text, vídeo, imatges, àudio…):",
      "",
      "",
      "EXTRES (qualsevol altra cosa que et sembli important):",
      "",
      "",
    ].join("\r\n"),
  )}`;

  const link = (href, text, className = "") =>
    `<a${className ? ` class="${className}"` : ""} href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  const license = link(
    "https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca",
    "llicència Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International",
  );
  const titled = (text) => ({ "aria-label": text, title: text });

  const main = [
    { selector: 'meta[name="description"]', attrs: { content: "KLUB DEL LIBRE presenta un univers experimental basat en el Joc de la Vida." } },
    {
      selector: 'meta[name="keywords"]',
      attrs: {
        content:
          "Klub del Libre, club de lectura, València, acceleracionisme, programari lliure, tecnopolítica, ciberfeminisme, lectura, recerca, creació col·lectiva",
      },
    },
    {
      selector: 'meta[property="og:description"]',
      attrs: { content: "Club de lectura, laboratori de recerca i creació col·lectiva per reorientar l'acceleració del present tecnosocial." },
    },
    { selector: ".skip-link", text: "Salta al contingut" },
    { selector: ".site-header", attrs: { "aria-label": "Capçalera principal" } },
    { selector: ".site-nav", attrs: { "aria-label": "Seccions" } },
    { selector: '.site-nav a[href="#manifiesto"]', text: "Sobre KDL" },
    { selector: '.site-nav a[href="#en-curso"]', text: "Inscripcions obertes" },
    { selector: '.site-nav a[href="#ciclos"]', text: "Registre" },
    { selector: '.site-nav a[href="#publicaciones"]', text: "Publicacions" },
    { selector: '.site-nav a[href="#curaduria"]', text: "Curadoria" },
    { selector: ".nav-social:nth-child(1)", attrs: { "aria-label": "KDL a Instagram: @klub.del.libre" } },
    { selector: ".nav-social:nth-child(2)", attrs: { "aria-label": "Proyecto Juby a Instagram: @cc.juby" } },
    { selector: "[data-life-canvas]", attrs: { "aria-label": "Univers interactiu del Joc de la Vida" } },
    { selector: "[data-neon-toggle]", attrs: titled("Activa el mode neó fosc") },
    { selector: "[data-life-toolbar]", attrs: { "aria-label": "Controls de l'univers" } },
    { selector: "[data-life-drag-handle]", attrs: { title: "Arrossega el panell" } },
    { selector: "[data-life-info-button]", attrs: titled("Informació sobre el Joc de la Vida") },
    { selector: "[data-life-info-panel]", attrs: { "aria-label": "Informació sobre el Joc de la Vida" } },
    {
      selector: "[data-life-info-panel] p:nth-child(1)",
      text: "El Joc de la Vida va ser ideat el 1970 pel matemàtic britànic John Horton Conway. No té jugadors: és un autòmat cel·lular en què cada casella viu o mor segons l'estat de les seves vuit veïnes.",
    },
    {
      selector: "[data-life-info-panel] p:nth-child(2)",
      text: "Aquesta web en manlleva fidelment les regles clàssiques B3/S23. Una cèl·lula neix amb tres veïnes; sobreviu amb dues o tres; en qualsevol altre cas desapareix. A partir de regles mínimes sorgeixen formes estables, cicles, desplaçaments i estructures capaces d'autoreplicar-se.",
    },
    {
      selector: "[data-life-info-panel] p:nth-child(3)",
      text: "Aquí rau la seva estranyesa: suggereix que la vida, segons com l'entenguem, podria ser una successió d'organismes que es repliquen i es transformen dins d'un univers governat per regles prefixades. Conway va convertir una quadrícula en un experiment sobre els marges de la nostra existència i sobre una pregunta que continua oberta: què és la vida?",
    },
    { selector: "[data-life-launch]", attrs: titled("Joc de la Vida") },
    { selector: "[data-life-close]", attrs: titled("Tanca el panell") },
    { selector: ".life-tool-row", attrs: { "aria-label": "Eines de dibuix" } },
    { selector: '[data-life-tool="pencil"]', attrs: titled("Dibuixa cèl·lules") },
    { selector: '[data-life-tool="eraser"]', attrs: titled("Esborra cèl·lules") },
    { selector: "[data-life-color-trigger]", attrs: titled("Tria el color de la cèl·lula") },
    { selector: "[data-life-color-surface]", attrs: { "aria-label": "Saturació i lluminositat" } },
    { selector: ".life-hue-control span", text: "TO" },
    { selector: "[data-life-hue]", attrs: { "aria-label": "To" } },
    { selector: ".life-color-value > span", text: "COLOR" },
    { selector: ".life-action-row", attrs: { "aria-label": "Controls de simulació" } },
    { selector: '[data-life-action="play"]', attrs: titled("Inicia") },
    { selector: '[data-life-action="pause"]', attrs: titled("Pausa") },
    { selector: '[data-life-action="randomize"]', attrs: titled("Univers aleatori") },
    { selector: '[data-life-action="reset"]', attrs: titled("Reinicia") },
    { selector: '[data-life-action="clear"]', attrs: titled("Buida l'univers") },
    { selector: ".hero-wordmark", attrs: { alt: "KDL, Klub del Libre. Torna a l'inici" } },
    { selector: ".manifesto-unified", attrs: { "aria-label": "Manifest de Klub del Libre" } },
    {
      selector: ".manifesto-copy > p:nth-of-type(1)",
      html: `<strong>KLUB DEL LIBRE</strong> és un club de lectura organitzat al ${link("https://www.instagram.com/cc.juby/", "Centro Cultural Proyecto Juby")}, un espai autogestionat situat al barri de La Petxina dedicat a la contracultura i a l'aprenentatge comunal. <strong>KLUB DEL LIBRE</strong> també és una iniciativa d'activació ciutadana. A més, <strong>KLUB DEL LIBRE</strong> és un laboratori de recerca i creació col·lectiva dedicat a l'anàlisi de la fenomenologia tecnosocial i les seves implicacions polítiques, econòmiques i culturals. Finalment, <strong>KLUB DEL LIBRE</strong> és un símptoma de la postmodernitat, una resposta a l'esdevenidor que despunta a l'horitzó i per al qual ens volem preparar.`,
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(2)",
      html: `Aquest projecte segueix l'itinerari obert fa més d'una dècada per ${link("https://es.wikipedia.org/wiki/Nick_Srnicek", "Nick Srnicek")} i ${link("https://www.versobooks.com/blogs/authors/williams-alex", "Alex Williams")} al seu ${link("https://archive.org/details/accelerate_201809/page/n3/mode/2up", "<em>Manifesto for an Accelerationist Politics</em>", "ref-link")} (2013). Moltes de les idees condensades en aquest manifest web són fruit de connexions elaborades entre les seves propostes i els desenvolupaments posteriors d'altrxs autorxs. En el text que segueix s'hi podran trobar les referències a aquestes obres.`,
    },
    { selector: ".manifesto-copy > p:nth-of-type(3)", text: "Assistim a l'alba d'un nou règim." },
    {
      selector: ".manifesto-copy > p:nth-of-type(4)",
      html: `Els poders públics estan paralitzats davant l'alta mutabilitat del present i abdiquen del seu deure de protegir-nos, tot externalitzant les seves funcions més essencials (com el deure de garantir la nostra ${link("https://www.euronews.com/my-europe/2025/05/25/tens-of-thousands-protest-in-madrid-against-healthcare-privatisation?utm_source=chatgpt.com", "salut", "crisis-link")}, la nostra ${link("https://brokenchalk.org/educational-challenges-in-spain/?utm_source=chatgpt.com", "educació", "crisis-link")} o la nostra ${link("https://www.npr.org/2025/05/05/nx-s1-5387514/palantir-workers-letter-trump", "seguretat", "crisis-link")}...).`,
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(5)",
      text: "En el buit resultant s'endinsen progressivament grans corporacions i plataformes tecnològiques, que es consoliden com els nous imperis del segle XXI.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(6)",
      text: "Allò públic es replega mentre allò privat s'expandeix i, com a resultat, ens envolta un capital tecnològic amb un poder sense precedents.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(7)",
      text: "Els desenvolupaments tecnològics, segrestats automàticament per la privatització de l'axiomàtica capitalista, queden incapacitats per operar com un instrument neutre, lliure i al servei de la majoria.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(8)",
      html: `Tal com ho exposa el jurista i estrateg geoeconòmic, director del Consorci de Geoeconomia d'Hèlsinki, el ${link("https://www.geoeconomics.fi/jens-hillebrand-pohl/", "Dr. Jens Hillebrand Pohl")}, en el seu informe per a la revista 032c ${link("https://032c.com/magazine/issue-47-techno-feudalism-summer-2025", "Techno-Feudalism: I’m Sorry, But You Do Not Have Enough Coins for Democracy", "ref-link")}: <em>“mitjançant el control sobre la infraestructura digital, les dades i els algoritmes”</em>, el potencial alliberador de la innovació tecnològica queda reduït a una xarxa d'infraestructures posades al servei de l'acumulació de poder i influència d'una ínfima minoria capaç ara de doblegar el pensament i els desitjos dels pobles de la Terra.`,
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(9)",
      text: "Les eines que podrien canviar el món s'acaparen i es perverteixen, i queden dedicades exclusivament a la vigilància massiva, la manipulació ideològica, la infantilització de la vida i la mercantilització de les persones.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(10)",
      html: `L'artista i tecnòloga ${link("https://mindyseu.com/", "Mindy Seu")}, al seu ${link("https://cyberfeminismindex.com/", "Cyberfeminism Index", "ref-link")} (2023), resumeix la situació actual d'una manera tan clara i eficient que val la pena traslladar-la amb les seves mateixes paraules: <em>“</em>[the Cyberfeminism Index] <em>is being operated in a specific context, one in which platform oligopolies reign supreme, surveillance capitalism commodifies us, and techno-dystopia looms. Its existence reflects that reality”</em>.`,
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(11)",
      text: "Igual que l'obra de Seu, l'existència d'aquest projecte també reflecteix el mateix escenari, que totxs compartim.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(12)",
      text: "Tanmateix, que diferent podria ser un món en què els desenvolupaments de la tècnica es tinguessin com a veritables conquestes de la raça humana en el seu conjunt.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(13)",
      html: "Un en què la tecnologia, com a patrimoni de la humanitat, ens oferís la clau d'una porta mai abans oberta, cap a <em>“futurs d'exploració espacial, commoció futurista i potencial revolucionari”</em>.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(14)",
      html: "Com van afirmar Srnicek i Williams, <em>“certament, encara no sabem el que un cos tecnosocial modern pot fer”</em>, i encara ha d'arribar el dia en què el domini i la superació de les limitacions de la realitat propiciïn un veritable <em>“canvi en l'essència mateixa d'allò ‘humà’”</em>.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(15)",
      text: "Per això, hem de recordar que la tecnologia no pertany a ningú i desnaturalitzar-la, trencant el vincle que la manté lligada als seus segrestadors.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(16)",
      text: "Hem de reivindicar-ne la veritable naturalesa, com a mitjà neutral, com una mera eina els resultats de la qual dependran en gran mesura de les condicions col·lectives i de poder sota les quals s'utilitzi.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(17)",
      text: "El que serà veritablement rellevant és qui fa servir les eines tecnològiques, com i per a què.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(18)",
      html: `Tal com van apuntar ${link("https://edicionesholobionte.com/armen-avanessian/", "Armen Avanessian")} i ${link("https://cajanegraeditora.com.ar/tags/mauro-reis/", "Mauro Reis")} a la <em>Introducció</em> de la seva antologia ${link("https://cajanegraeditora.com.ar/libros/aceleracionismo/", "Acceleracionisme: Estratègies per a una Transició cap al Postcapitalisme", "ref-link")} (2017), <em>“l'acceleració contemporània es presenta de forma ambivalent: com a procés inherent a la globalització i a l'avenç tecnològic, i com a possible praxi emancipadora”</em>.`,
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(19)",
      html: "<strong>Les infraestructures tecnològiques, lluny de ser únicament un sistema a enderrocar, poden actuar com a palanca de transformació, com una plataforma de llançament cap a un esdevenidor alliberat del sistema de valor, de les estructures de control i de les patologies limitadores del Capitalisme tardà al qual assistim</strong>.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(20)",
      html: "Davant d'aquest escenari, a KDL ens centrem en l'<strong>alfabetització tecnopolítica</strong>. Defensem la importància d'adquirir els coneixements sociotècnics relatius a les infraestructures de la societat contemporània amb l'objectiu de reapropiar-nos-en i subvertir-les, posant-les al servei de la cooperació, l'emancipació i la creació de futurs comuns. Més enllà d'això, creiem en el poder transformador que té estrènyer llaços entre les persones i enfortir les comunitats de què formem part. Només mitjançant aquest procés col·lectiu aconseguirem ser menys vulnerables a la manipulació, la fragmentació i l'explotació narcisista a què estem sotmesxs sota el complex tecnoindustrial contemporani, i guanyar així veritable agència sobre el nostre destí com a espècie.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(21)",
      html: "Amb aquesta missió, KDL es concep com un node més d'aquella ecologia de les organitzacions que van imaginar Srnicek i Williams fa més d'una dècada. <strong>Una xarxa de xarxes, composta per iniciatives que operen a l'uníson amb l'objectiu comú d'enfortir la intel·ligència col·lectiva distribuïda necessària per redirigir l'acceleració del present cap a objectius de llibertat i justícia social</strong>. Per a aquesta totalitat estratègica som una contribució més, amb una marcada vocació cooperativa i creativa.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(22)",
      html: `<strong>ETHOS</strong> - Situadxs en la dimensió sociopolítica i ètica dels desenvolupaments tecnològics, estem vinculadxs als principis de llibertat i democratització propis del moviment del ${link("https://www.gnu.org/philosophy/free-sw.es.html#mission-statement", "Programari Lliure", "ref-link")}, així com a la filosofia pràctica i col·laborativa del DIY (Do It Yourself) i del DIWO (Do It With Others).`,
    },
    {
      selector: ".manifesto-refrain",
      html: "Volem llegir i aprendre.<br>Volem jugar, explorar, reapropiar i subvertir.<br>Volem ajudar.<br>Volem obrir el nostre temps a la cooperació, a la cura i a l'afecte.<br>Volem divertir-nos.",
    },
    { selector: "#en-curso h2", text: "Inscripcions obertes 2027" },
    {
      selector: "#en-curso .archive-intro .prose p",
      html: `Aquests són els cicles oberts per al 2027. Podeu sol·licitar la plaça a la convocatòria que us interessi o ${link("https://ig.me/m/klub.del.libre", "proposar un cicle", "inline-button is-last")}.`,
    },
    { selector: "#en-curso .cycle-register", attrs: { "aria-label": "Cicles amb inscripcions obertes" } },
    { selector: "#en-curso .cycle-register-row:nth-child(1) h3", text: "Solarpunk i futurs comuns" },
    { selector: "#en-curso .cycle-register-row:nth-child(2) h3", html: "Superintel·ligència artificial: <em>Imperis de silici</em> de Nick Srnicek" },
    { selector: "#en-curso .cycle-register-row:nth-child(3) h3", text: "Pensament especulatiu" },
    { selector: "#en-curso .cycle-register-period", text: "Primavera 2027" },
    { selector: "#en-curso .cycle-register-action a", text: "Inscripcions obertes" },
    { selector: "#ciclos h2", text: "Registre" },
    {
      selector: "#ciclos .archive-intro .prose p",
      text: "A continuació trobareu un registre dels cicles i activitats organitzats pels nostres grups d'estudi. Podeu entrar a cadascun per consultar-ne els detalls.",
    },
    { selector: "#ciclos .cycle-register", attrs: { "aria-label": "Registre de cicles i activitats de KDL" } },
    { selector: "#ciclos .cycle-register-row:nth-child(1) h3", text: "Cicle inaugural: acceleracionisme i futurs comuns" },
    { selector: "#ciclos .cycle-register-row:nth-child(1) .cycle-register-period", text: "Hivern 2025 - Estiu 2026" },
    { selector: "#ciclos .cycle-register-row:nth-child(2) h3", text: "Jornades d'acceleracionisme i pensament especulatiu" },
    { selector: "#ciclos .cycle-register-row:nth-child(2) .cycle-register-period", text: "2-3 octubre 2026" },
    { selector: "#ciclos .cycle-register-action a", text: "Veure els continguts" },
    { selector: "#publicaciones h2", text: "Publicacions" },
    { selector: "#publicaciones .title-action a", text: "Proposar una publicació", attrs: { href: proposalMail } },
    {
      selector: "#publicaciones .archive-intro .prose p:nth-child(1)",
      text: "Aquest arxiu reuneix peces nascudes del nostre treball col·lectiu. La col·lecció creixerà com una editorial col·laborativa i una memòria pública.",
    },
    { selector: "#publicaciones .publication-index-list", attrs: { "aria-label": "Publicacions de KDL" } },
    { selector: "#publicaciones .publication-index-list > li:nth-child(1) img", attrs: { alt: "Portada del Fanzine del cicle inaugural de KDL" } },
    { selector: "#publicaciones .publication-index-list > li:nth-child(1) .publication-card-name", text: "Fanzine cicle inaugural" },
    {
      selector: "#publicaciones .publication-index-list > li:nth-child(1) .publication-card-description",
      text: "El dossier-fanzine del primer cicle: un punt de trobada entre textos, referències, imatges, idees i persones.",
    },
    { selector: "#publicaciones .publication-index-list > li:nth-child(2) img", attrs: { alt: "Primera pàgina de l'assaig Cossos i ments a la ciutat de les coses" } },
    { selector: "#publicaciones .publication-index-list > li:nth-child(2) .publication-card-name", text: "Cossos i ments a la ciutat de les coses" },
    {
      selector: "#publicaciones .publication-index-list > li:nth-child(2) .publication-card-description",
      text: "Assaig de Joan Carbonell sobre la ciutat contemporània, la cultura material i les infraestructures opaques del consum.",
    },
    { selector: "#publicaciones .publication-card-action a", text: "Descarregar" },
    { selector: "#curaduria h2", text: "Curadoria - Connectar idees, pràctiques i infraestructures" },
    {
      selector: "#curaduria .archive-intro .prose p:nth-child(1)",
      html: `Entenem la curadoria com una pràctica d'orientació compartida. Seleccionem i connectem eines, intervencions, iniciatives i experiments; i fem servir ${link("https://www.are.na/klub-del-libre-research-creation", "Are.na", "inline-button")} com a infraestructura pública d'aquesta memòria.`,
    },
    { selector: "[data-arena-strip]", attrs: { "aria-label": "Curadoria de KDL a Are.na" } },
    { selector: "[data-arena-status]", text: "Carregant Are.na…" },
    {
      selector: ".life-page .site-footer p",
      html: `Aquesta web està en constant evolució. Aquesta versió es va actualitzar el 31 de juliol de 2026; també pots <a href="archive/2025-10-27/">veure la versió anterior del 27 d'octubre de 2025</a>. Tot el seu contingut està protegit sota la ${license}. No cal demanar permís per utilitzar-ne el contingut, però, sisplau, recorda donar el crèdit corresponent a lxs seus autorxs. Per a més informació, pots escriure'ns a <a href="mailto:${mail}">${mail}</a>.`,
    },
  ];

  const jornadas = [
    {
      selector: 'meta[name="description"]',
      attrs: { content: "Programa de les I Jornades d'Acceleracionisme i Pensament Especulatiu de KLUB DEL LIBRE, 2 i 3 d'octubre de 2026." },
    },
    { selector: "title", text: "I Jornades d'Acceleracionisme i Pensament Especulatiu — KLUB DEL LIBRE" },
    { selector: ".skip-link", text: "Salta al contingut" },
    { selector: ".j-actividades", html: "ponències, simposis, micro obert,<br>dj set &amp; performance" },
    {
      selector: ".j-titulo",
      html: '<span class="j-l1">jornades d’</span> <span class="j-l2">acceleracionisme</span> <span class="j-l3"><span class="j-y">i</span> pensament</span> <span class="j-l4">especulatiu</span>',
    },
    {
      selector: ".jornadas-lead p:nth-child(1)",
      text: "Les jornades sorgeixen com un laboratori d'urgència teòrica: un espai de creativitat radical dissenyat per especular sobre els futurs contingents que ja estan operant en el nostre present.",
    },
    {
      selector: ".jornadas-lead p:nth-child(2)",
      text: "L'objectiu és superar les restriccions formals de l'academicisme per donar pas a un pensament nòmada, dispers i d'avantguarda des de qualsevol àmbit del coneixement.",
    },
    { selector: ".j-propuesta a", text: "Enviar una proposta" },
    { selector: ".j-dia-1 .j-cab", html: "DIV 02.10.26 · 17-21 H @" },
    { selector: ".j-entrada", html: "entrada lliure" },
    { selector: ".j-ponencias li:nth-child(1) .talk-title", text: "Intel·ligència, esperit i anonimat: implicacions pedagògiques" },
    { selector: ".j-ponencias li:nth-child(2) .talk-title", text: "El tecnocapitalisme com a matriu de configuració del Real" },
    { selector: ".j-ponencias li:nth-child(3) .talk-title", text: "Acceleracionisme ascètic" },
    { selector: ".j-ponencias li:nth-child(4) .talk-title", text: "Moviment d'acceleració per una causa perduda" },
    { selector: ".j-ponencias li:nth-child(5) .talk-title", text: "Robotina també serà puta" },
    { selector: ".j-ponencias li:nth-child(6) .talk-title", text: "Manifest per a una estètica desintegracionista" },
    { selector: ".j-dia-2 .j-cab", html: "DIS 03.10.26 · 10-13 / 18-22 H @" },
    {
      selector: ".j-franjas p:nth-child(1)",
      html: '<span class="j-hora">10-13 H</span> Presentació de les propostes rebudes i micro obert per a qualsevol persona que vulgui participar-hi, sense requisits de forma, titulació o estructura prèvia.',
    },
    {
      selector: ".j-franjas p:nth-child(2)",
      html: '<span class="j-hora">18-22 H · tancament de les jornades</span> Com que el pensament especulatiu no es pot dissociar de l\'experiència sensible i corpòria, les jornades tanquen creuant la línia entre la teoria i la carn mitjançant la dispersió corporal i l\'excés sonor: tardeig amb sessió de DJ i performance.',
    },
    { selector: ".jornadas-partners", attrs: { "aria-label": "Institucions col·laboradores" } },
    {
      selector: ".jornadas-footer .footer-copy",
      html: `Aquesta web està en constant evolució. Aquesta versió es va actualitzar el 31 de juliol de 2026; també pots <a href="../../archive/2025-10-27/">veure la versió anterior del 27 d'octubre de 2025</a>. Tot el seu contingut està protegit sota la ${license}. No cal demanar permís per utilitzar-ne el contingut, però, sisplau, recorda donar el crèdit corresponent a lxs seus autorxs.`,
    },
    { selector: ".jornadas-back", text: "← Tornar al registre" },
  ];

  const phase = (number, title, summary, readings) => {
    const base = `.cycle-phase:nth-child(${number})`;
    return [
      { selector: `${base} .card-label`, text: `Fase 0${number}` },
      { selector: `${base} h3`, text: title },
      { selector: `${base} .phase-body > p`, text: summary },
      ...readings.flatMap(([name, source], index) => [
        { selector: `${base} .cycle-reading-list li:nth-child(${index + 1}) span`, html: name },
        { selector: `${base} .cycle-reading-list li:nth-child(${index + 1}) small`, text: source },
      ]),
    ];
  };

  const cycle = [
    { selector: 'meta[name="description"]', attrs: { content: "Arxiu del cicle inaugural de KLUB DEL LIBRE: acceleracionisme i futurs comuns." } },
    { selector: "title", text: "Cicle 01 — Acceleracionisme i futurs comuns — KLUB DEL LIBRE" },
    { selector: ".skip-link", text: "Salta al contingut" },
    { selector: ".cycle-page-header > a", text: "← Tornar a l'arxiu de cicles" },
    { selector: ".cycle-detail-heading .card-label", text: "Cicle 01 · 2026" },
    { selector: ".cycle-detail-heading h1", text: "Cicle inaugural: acceleracionisme i futurs comuns" },
    {
      selector: ".cycle-detail-heading > p:nth-of-type(2)",
      text: "Un recorregut introductori per situar la mutació tecnopolítica contemporània dins d'una trajectòria intel·ligible i assajar estratègies capaces de fer més probables els futurs que desitgem.",
    },
    { selector: ".cycle-foundation .card-label", text: "Llibre base" },
    { selector: ".cycle-foundation h3", html: "<em>Acceleracionisme. Estratègies per a una transició cap al postcapitalisme</em>" },
    { selector: ".cycle-foundation > p:nth-of-type(2)", text: "Armen Avanessian i Mauro Reis (comps.), 2017." },
    {
      selector: ".cycle-foundation > p:nth-of-type(3)",
      text: "L'antologia reuneix debats sobre capitalisme i tècnica, reorganització de l'economia, crisi d'imaginació política i possibles vies emancipadores a través del desenvolupament tecnològic.",
    },
    ...phase(
      1,
      "Arqueologia folk",
      "Rastreig d'un present esgotat en la cultura popular amb Fisher i Noys: allà apareixen les primeres interrupcions del capitalisme tardà.",
      [
        ["Una revolució social i psíquica de magnitud gairebé inconcebible: els interromputs somnis acceleracionistes de la cultura popular", "Mark Fisher · 2013 · 14 pàgs."],
        ["Balla i mor: obsolescència i acceleració", "Benjamín Noys · 2014 · 20 pàgs."],
      ],
    ),
    ...phase(
      2,
      "Cos i capital",
      "Lectura transversal de l'estat de les coses, dins i fora dels cossos, a partir del manifest acceleracionista i la crítica somàtica de Berardi.",
      [
        ["Manifest per una política acceleracionista <em>(primera meitat)</em>", "Alex Williams i Nick Srnicek · 2013 · 16 pàgs."],
        ["L'acceleracionisme qüestionat des del punt de vista del cos", "Franco “Bifo” Berardi · 2013 · 8 pàgs."],
      ],
    ),
    ...phase(
      3,
      "Esbossar el programa",
      "Imaginació del programa acceleracionista i exploració dels seus conflictes de subjecte, escala i composició amb Negri, Terranova, Srnicek i Williams.",
      [
        ["Manifest per una política acceleracionista <em>(segona meitat)</em>", "Alex Williams i Nick Srnicek · 2013 · 16 pàgs."],
        ["Reflexions sobre el «Manifest per una política acceleracionista»", "Antonio Negri · 2014 · 14 pàgs."],
        ["Red Stack Attack! Algoritmes, capital i l'automatització del comú", "Tiziana Terranova · 2014 · 20 pàgs."],
      ],
    ),
    ...phase(
      4,
      "Futurs",
      "Gir imaginatiu cap al postindustrialisme i el xenofeminisme prometeic, que converteix cossos i identitats en terreny de disseny polític.",
      [
        ["El postcapitalisme serà postindustrial", "Nick Srnicek · 2014 · 6 pàgs."],
        ["Xenofeminisme: una política per l'alienació", "Laboria Cuboniks · 2015 · 18 pàgs."],
      ],
    ),
    ...phase(
      5,
      "Formació i compromís",
      "Tancament obert per enfrontar el prometeisme a les seves crítiques i entendre l'aprenentatge com una pràctica d'elaboració, torsió i renúncia d'idees.",
      [
        ["El prometeisme i els seus crítics", "Ray Brassier · 2014 · 20 pàgs."],
        ["La tasca de l'inhumà", "Reza Negarestani · 2014 · 46 pàgs."],
      ],
    ),
    {
      selector: ".cycle-page-footer p",
      html: `<a href="../../#ciclos">Tornar a l'arxiu de cicles</a>. El contingut d'aquesta web està sota la ${license}.`,
    },
  ];

  window.KDLCatalan = {
    pages: { main, jornadas, cycle },
    dynamic: {
      "neon.enable": "Activa el mode neó fosc",
      "neon.disable": "Desactiva el mode neó fosc",
      "neon.return": "Torna al mode clar",
      "arena.untitled": "Arxiu sense títol",
      "arena.file": "Arxiu",
      "arena.link": "Enllaç",
      "arena.block": "Bloc",
      "arena.open": "Obre a Are.na",
      "arena.unavailable": "Are.na no està disponible ara. Pots obrir-lo des del botó de dalt.",
    },
  };
})();
