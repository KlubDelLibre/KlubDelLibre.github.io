(() => {
  const storageKey = "kdl-language-v1";

  const mainEntries = [
    {
      selector: 'meta[name="description"]',
      attrs: { content: "KLUB DEL LIBRE presents an experimental universe based on Conway's Game of Life." },
    },
    {
      selector: 'meta[name="keywords"]',
      attrs: {
        content: "Klub del Libre, book club, Valencia, accelerationism, free software, technopolitics, cyberfeminism, reading, research, collective creation",
      },
    },
    {
      selector: 'meta[property="og:description"]',
      attrs: {
        content: "A book club and collective research and creation laboratory for redirecting the acceleration of our technosocial present.",
      },
    },
    { selector: ".skip-link", text: "Skip to content" },
    { selector: ".site-header", attrs: { "aria-label": "Main header" } },
    { selector: ".site-nav", attrs: { "aria-label": "Sections" } },
    { selector: '.site-nav a[href="#manifiesto"]', text: "About KDL" },
    { selector: '.site-nav a[href="#en-curso"]', text: "Open enrolment" },
    { selector: '.site-nav a[href="#ciclos"]', text: "Record" },
    { selector: '.site-nav a[href="#publicaciones"]', text: "Publications" },
    { selector: '.site-nav a[href="#curaduria"]', text: "Curation" },
    {
      selector: "[data-life-canvas]",
      attrs: { "aria-label": "Interactive Game of Life universe" },
    },
    {
      selector: "[data-neon-toggle]",
      attrs: {
        "aria-label": "Enable dark neon mode",
        title: "Enable dark neon mode",
      },
    },
    {
      selector: "[data-life-toolbar]",
      attrs: { "aria-label": "Universe controls" },
    },
    {
      selector: "[data-life-drag-handle]",
      attrs: { title: "Drag panel" },
    },
    {
      selector: "[data-life-info-button]",
      attrs: { "aria-label": "About the Game of Life", title: "About the Game of Life" },
    },
    { selector: "[data-life-info-panel]", attrs: { "aria-label": "About the Game of Life" } },
    {
      selector: "[data-life-info-panel] p:nth-child(1)",
      text: "The Game of Life was devised in 1970 by British mathematician John Horton Conway. It has no players: it is a cellular automaton in which each cell lives or dies according to the state of its eight neighbours.",
    },
    {
      selector: "[data-life-info-panel] p:nth-child(2)",
      text: "This website faithfully borrows its classic B3/S23 rules. A cell is born with three neighbours, survives with two or three, and disappears in every other case. Minimal rules give rise to stable forms, cycles, moving patterns and structures capable of self-replication.",
    },
    {
      selector: "[data-life-info-panel] p:nth-child(3)",
      text: "This is where its strangeness lies: it suggests that life, depending on how we understand it, could be a succession of organisms replicating and transforming within a universe governed by preset rules. Conway turned a grid into an experiment about the boundaries of our existence and a question that remains open: what is life?",
    },
    { selector: "[data-life-launch]", attrs: { "aria-label": "Game of Life", title: "Game of Life" } },
    { selector: "[data-life-close]", attrs: { "aria-label": "Close panel", title: "Close panel" } },
    {
      selector: ".life-tool-row",
      attrs: { "aria-label": "Drawing tools" },
    },
    {
      selector: '[data-life-tool="pencil"]',
      attrs: { "aria-label": "Draw cells", title: "Draw cells" },
    },
    {
      selector: '[data-life-tool="eraser"]',
      attrs: { "aria-label": "Erase cells", title: "Erase cells" },
    },
    {
      selector: "[data-life-color-trigger]",
      attrs: { "aria-label": "Choose cell colour", title: "Choose cell colour" },
    },
    {
      selector: "[data-life-color-surface]",
      attrs: { "aria-label": "Saturation and brightness" },
    },
    { selector: ".life-hue-control span", text: "HUE" },
    { selector: "[data-life-hue]", attrs: { "aria-label": "Hue" } },
    { selector: ".life-color-value > span", text: "COLOUR" },
    {
      selector: ".life-action-row",
      attrs: { "aria-label": "Simulation controls" },
    },
    {
      selector: '[data-life-action="play"]',
      attrs: { "aria-label": "Start", title: "Start" },
    },
    {
      selector: '[data-life-action="pause"]',
      attrs: { "aria-label": "Pause", title: "Pause" },
    },
    {
      selector: '[data-life-action="randomize"]',
      attrs: { "aria-label": "Random universe", title: "Random universe" },
    },
    {
      selector: '[data-life-action="reset"]',
      attrs: { "aria-label": "Reset", title: "Reset" },
    },
    {
      selector: '[data-life-action="clear"]',
      attrs: { "aria-label": "Clear universe", title: "Clear universe" },
    },
    { selector: ".life-population-label", text: "POP" },
    {
      selector: ".hero-wordmark",
      attrs: { alt: "KDL, Klub del Libre. Back to home" },
    },
    {
      selector: ".manifesto-unified",
      attrs: { "aria-label": "Klub del Libre manifesto" },
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(1)",
      html: '<strong>KLUB DEL LIBRE</strong> is a book club hosted at <a href="https://www.instagram.com/cc.juby/" target="_blank" rel="noopener noreferrer">Centro Cultural Proyecto Juby</a>, a self-managed space in Valencia\'s La Petxina neighbourhood dedicated to counterculture and communal learning. <strong>KLUB DEL LIBRE</strong> is also a citizen activation initiative. In addition, <strong>KLUB DEL LIBRE</strong> is a collective research and creation laboratory devoted to analysing technosocial phenomena and their political, economic and cultural implications. Finally, <strong>KLUB DEL LIBRE</strong> is a symptom of postmodernity, a response to the future emerging on the horizon for which we want to be prepared.',
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(2)",
      html: 'This project follows the path opened more than a decade ago by <a href="https://es.wikipedia.org/wiki/Nick_Srnicek" target="_blank" rel="noopener noreferrer">Nick Srnicek</a> and <a href="https://www.versobooks.com/blogs/authors/williams-alex" target="_blank" rel="noopener noreferrer">Alex Williams</a> in their <a class="ref-link" href="https://archive.org/details/accelerate_201809/page/n3/mode/2up" target="_blank" rel="noopener noreferrer"><em>Manifesto for an Accelerationist Politics</em></a> (2013). Many of the ideas condensed in this web manifesto result from connections drawn between their proposals and later developments by other authors. References to these works can be found throughout the text that follows.',
    },
    { selector: ".manifesto-copy > p:nth-of-type(3)", text: "We are witnessing the dawn of a new regime." },
    {
      selector: ".manifesto-copy > p:nth-of-type(4)",
      html: 'Public authorities are paralysed by the present\'s rapid mutability and are abandoning their duty to protect us, outsourcing their most essential functions, including their responsibility to guarantee our <a class="crisis-link" href="https://www.euronews.com/my-europe/2025/05/25/tens-of-thousands-protest-in-madrid-against-healthcare-privatisation?utm_source=chatgpt.com" target="_blank" rel="noopener noreferrer">healthcare</a>, our <a class="crisis-link" href="https://brokenchalk.org/educational-challenges-in-spain/?utm_source=chatgpt.com" target="_blank" rel="noopener noreferrer">education</a> and our <a class="crisis-link" href="https://www.npr.org/2025/05/05/nx-s1-5387514/palantir-workers-letter-trump" target="_blank" rel="noopener noreferrer">security</a>.',
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(5)",
      text: "Major corporations and technology platforms are progressively entering the resulting vacuum, consolidating themselves as the new empires of the twenty-first century.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(6)",
      text: "The public realm is retreating while the private realm expands; as a result, we are enveloped by technological capital wielding unprecedented power.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(7)",
      text: "Technological developments, automatically captured by the privatisation of the capitalist axiom, are rendered incapable of operating as neutral, free instruments at the service of the majority.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(8)",
      html: 'As legal scholar and geoeconomic strategist <a href="https://www.geoeconomics.fi/jens-hillebrand-pohl/" target="_blank" rel="noopener noreferrer">Dr Jens Hillebrand Pohl</a>, director of the Helsinki Geoeconomics Consortium, argues in his report for 032c, <a class="ref-link" href="https://032c.com/magazine/issue-47-techno-feudalism-summer-2025" target="_blank" rel="noopener noreferrer">Techno-Feudalism: I’m Sorry, But You Do Not Have Enough Coins for Democracy</a>, the liberating potential of technological innovation is reduced, <em>“through control over digital infrastructure, data and algorithms”</em>, to a network of infrastructures serving the accumulation of power and influence by a tiny minority now capable of bending the thoughts and desires of the peoples of the Earth.',
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(9)",
      text: "The tools that could change the world are hoarded and corrupted, devoted exclusively to mass surveillance, ideological manipulation, the infantilisation of life and the commodification of people.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(10)",
      html: 'Artist and technologist <a href="https://mindyseu.com/" target="_blank" rel="noopener noreferrer">Mindy Seu</a>, in her <a class="ref-link" href="https://cyberfeminismindex.com/" target="_blank" rel="noopener noreferrer">Cyberfeminism Index</a> (2023), sums up the present situation so clearly and efficiently that her own words are worth repeating: <em>“[the Cyberfeminism Index] is being operated in a specific context, one in which platform oligopolies reign supreme, surveillance capitalism commodifies us, and techno-dystopia looms. Its existence reflects that reality.”</em>',
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(11)",
      text: "Like Seu's work, the existence of this project also reflects that same situation, one we all share.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(12)",
      text: "And yet, how different might a world be in which technical developments were understood as genuine achievements of humankind as a whole?",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(13)",
      html: 'A world in which technology, as the common heritage of humanity, gave us the key to a door never opened before, leading towards <em>“futures of space exploration, futurist shock and revolutionary potential”</em>.',
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(14)",
      html: 'As Srnicek and Williams wrote, <em>“we still do not know what a modern technosocial body can do”</em>, and the day is yet to come when mastering and overcoming the limits of reality brings about a genuine <em>“change in the very essence of the human”</em>.',
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(15)",
      text: "We must therefore remember that technology belongs to no one and denaturalise it, breaking the bond that keeps it tied to its captors.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(16)",
      text: "We must reclaim its true nature as a neutral medium, a mere tool whose outcomes depend largely on the collective conditions and power relations under which it is used.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(17)",
      text: "What truly matters is who uses technological tools, how they use them and to what ends.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(18)",
      html: 'As <a href="https://edicionesholobionte.com/armen-avanessian/" target="_blank" rel="noopener noreferrer">Armen Avanessian</a> and <a href="https://cajanegraeditora.com.ar/tags/mauro-reis/" target="_blank" rel="noopener noreferrer">Mauro Reis</a> observed in their introduction to the anthology <a class="ref-link" href="https://cajanegraeditora.com.ar/libros/aceleracionismo/" target="_blank" rel="noopener noreferrer">Accelerationism: Strategies for a Transition towards Post-Capitalism</a> (2017), <em>“contemporary acceleration appears ambivalently: as a process inherent to globalisation and technological advance, and as a possible emancipatory praxis.”</em>',
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(19)",
      html: "<strong>Far from being merely a system to demolish, technological infrastructures can act as a lever for transformation, a launch pad towards a future freed from the value system, the structures of control and the limiting pathologies of the late capitalism we inhabit</strong>.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(20)",
      html: "Faced with this situation, KDL focuses on <strong>technopolitical literacy</strong>. We defend the importance of gaining sociotechnical knowledge about the infrastructures of contemporary society so that we can reclaim and subvert them, placing them at the service of cooperation, emancipation and the creation of common futures. Beyond this, we believe in the transformative power of strengthening bonds between people and the communities to which we belong. Only through this collective process can we become less vulnerable to the manipulation, fragmentation and narcissistic exploitation imposed by the contemporary techno-industrial complex, thereby gaining genuine agency over our destiny as a species.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(21)",
      html: "With this mission, KDL understands itself as one more node in the ecology of organisations imagined by Srnicek and Williams over a decade ago. <strong>A network of networks, made up of initiatives operating in unison towards the shared goal of strengthening the distributed collective intelligence needed to redirect the acceleration of the present towards freedom and social justice</strong>. Within that strategic whole, we are one more contribution, with a distinctly cooperative and creative vocation.",
    },
    {
      selector: ".manifesto-copy > p:nth-of-type(22)",
      html: '<strong>ETHOS</strong> - Situated within the sociopolitical and ethical dimension of technological development, we are connected to the principles of freedom and democratisation upheld by the <a class="ref-link" href="https://www.gnu.org/philosophy/free-sw.es.html#mission-statement" target="_blank" rel="noopener noreferrer">Free Software</a> movement, as well as to the practical, collaborative philosophies of DIY (Do It Yourself) and DIWO (Do It With Others).',
    },
    {
      selector: ".manifesto-refrain",
      html: "We want to read and learn.<br>We want to play, explore, reclaim and subvert.<br>We want to help.<br>We want to open our time to cooperation, care and affection.<br>We want to have fun.",
    },
    { selector: "#en-curso h2", text: "Open enrolment 2027" },
    {
      selector: "#en-curso .archive-intro .prose p",
      html: 'These cycles are open for 2027. You can request a place in the call that interests you or <a class="inline-button is-last" href="https://ig.me/m/klub.del.libre" target="_blank" rel="noopener noreferrer">propose a cycle</a>.',
    },
    { selector: "#en-curso .cycle-register", attrs: { "aria-label": "Cycles currently open for enrolment" } },
    { selector: "#en-curso .cycle-register-row:nth-child(1) h3", text: "Solarpunk and common futures" },
    { selector: "#en-curso .cycle-register-row:nth-child(2) h3", html: "Artificial superintelligence: <em>Silicon Empires</em> by Nick Srnicek" },
    { selector: "#en-curso .cycle-register-row:nth-child(3) h3", text: "Speculative thought" },
    { selector: "#en-curso .cycle-register-period", text: "Spring 2027" },
    { selector: "#en-curso .cycle-register-action a", text: "Open enrolment" },
    { selector: "#ciclos h2", text: "Record" },
    {
      selector: "#ciclos .archive-intro .prose p",
      text: "Below is a record of the cycles and activities organised by our study groups. Open each one to see the details.",
    },
    { selector: "#ciclos .cycle-register", attrs: { "aria-label": "Record of KDL cycles and activities" } },
    { selector: "#ciclos .cycle-register-row:nth-child(1) h3", text: "Inaugural cycle: accelerationism and common futures" },
    { selector: "#ciclos .cycle-register-row:nth-child(1) .cycle-register-period", text: "Winter 2025 - Summer 2026" },
    { selector: "#ciclos .cycle-register-row:nth-child(2) h3", text: "Conference on accelerationism and speculative thought" },
    { selector: "#ciclos .cycle-register-row:nth-child(2) .cycle-register-period", text: "2-3 October 2026" },
    { selector: "#ciclos .cycle-register-action a", text: "View contents" },
    { selector: "#publicaciones h2", text: "Publications" },
    { selector: "#publicaciones .title-action a", text: "Propose a publication", attrs: { href: "mailto:info.klubdellibre@gmail.com?subject=Publication%20proposal%20for%20KDL&body=Hi!%20%3A)%0D%0AThanks%20so%20much%20for%20wanting%20to%20send%20us%20your%20work%2C%20we%20can't%20wait%20to%20see%20it.%0D%0AWith%20this%20email%20we%20promise%3A%0D%0A-%20Your%20material%20stays%20between%20us.%0D%0A-%20We%20don't%20change%20anything%20without%20your%20OK.%0D%0A-%20We'll%20look%20at%20it%20as%20soon%20as%20we%20can%20and%20write%20to%20you%20if%20we%20need%20anything.%0D%0A-%20We%20only%20keep%20copies%20if%20we%20end%20up%20publishing%20it.%0D%0A%0D%0APlease%20fill%20in%20these%20details%20and%20attach%20your%20work.%0D%0A%0D%0A%0D%0ANAME%3A%0D%0A%0D%0A%0D%0ATITLE%3A%0D%0A%0D%0A%0D%0AWHAT%20IT'S%20ABOUT%20(tell%20us%20as%20much%20as%20you%20like)%3A%0D%0A%0D%0A%0D%0AFORMAT%20(text%2C%20video%2C%20images%2C%20audio%E2%80%A6)%3A%0D%0A%0D%0A%0D%0AEXTRAS%20(anything%20else%20you%20think%20matters)%3A%0D%0A%0D%0A" } },
    {
      selector: "#publicaciones .archive-intro .prose p:nth-child(1)",
      text: "This archive brings together pieces born from our collective work. The collection will grow as a collaborative press and a public memory.",
    },
    { selector: "#publicaciones .publication-index-list", attrs: { "aria-label": "KDL publications" } },
    { selector: "#publicaciones .publication-index-list > li:nth-child(1) img", attrs: { alt: "Cover of KDL's inaugural-cycle zine" } },
    { selector: "#publicaciones .publication-index-list > li:nth-child(1) .publication-card-name", text: "Inaugural cycle zine" },
    {
      selector: "#publicaciones .publication-index-list > li:nth-child(1) .publication-card-description",
      text: "The dossier-zine from the first cycle: a meeting point for texts, references, images, ideas and people.",
    },
    { selector: "#publicaciones .publication-index-list > li:nth-child(2) img", attrs: { alt: "First page of the essay Bodies and minds in the city of things" } },
    { selector: "#publicaciones .publication-index-list > li:nth-child(2) .publication-card-name", text: "Bodies and minds in the city of things" },
    {
      selector: "#publicaciones .publication-index-list > li:nth-child(2) .publication-card-description",
      text: "An essay by Joan Carbonell on the contemporary city, material culture and the opaque infrastructures of consumption.",
    },
    { selector: "#publicaciones .publication-card-action a", text: "Download" },
    { selector: "#curaduria h2", text: "Curation - Connecting ideas, practices and infrastructures" },
    {
      selector: "#curaduria .archive-intro .prose p:nth-child(1)",
      html: 'We understand curation as a practice of shared orientation. We select and connect tools, interventions, initiatives and experiments; and we use <a class="inline-button" href="https://www.are.na/klub-del-libre-research-creation" target="_blank" rel="noopener noreferrer">Are.na</a> as the public infrastructure for this memory.',
    },
    { selector: "[data-arena-strip]", attrs: { "aria-label": "KDL curation on Are.na" } },
    { selector: "[data-arena-status]", text: "Loading Are.na…" },
    {
      selector: ".life-page .site-footer p",
      html: 'This website is constantly evolving. This version was updated on 31 July 2026; you can also <a href="archive/2025-10-27/">view the previous version from 27 October 2025</a>. All its content is protected under the <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en" target="_blank" rel="noopener noreferrer">Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International licence</a>. You do not need permission to use its content, but please remember to give appropriate credit to its authors. For more information, you can write to us at <a href="mailto:info.klubdellibre@gmail.com">info.klubdellibre@gmail.com</a>.',
    },
  ];

  const jornadasEntries = [
    {
      selector: 'meta[name="description"]',
      attrs: {
        content: "Programme for the 1st Conference on Accelerationism and Speculative Thought organised by KLUB DEL LIBRE, 2 and 3 October 2026.",
      },
    },
    { selector: "title", text: "1st Conference on Accelerationism and Speculative Thought — KLUB DEL LIBRE" },
    { selector: ".skip-link", text: "Skip to content" },
    {
      selector: ".j-actividades",
      html: 'talks, symposia, open mic,<br>dj set &amp; performance',
    },
    {
      selector: ".j-titulo",
      html: '<span class="j-l1">conference on</span> <span class="j-l2">accelerationism</span> <span class="j-l3"><span class="j-y">and</span> speculative</span> <span class="j-l4">thought</span>',
    },
    {
      selector: ".jornadas-lead p:nth-child(1)",
      text: "The conference emerges as an urgent laboratory for theoretical inquiry: a space for radical creativity designed to speculate on the contingent futures already operating in our present.",
    },
    {
      selector: ".jornadas-lead p:nth-child(2)",
      text: "Its aim is to move beyond the formal constraints of academicism and make room for nomadic, dispersed and avant-garde thinking from every field of knowledge.",
    },
    { selector: ".j-propuesta a", text: "Submit a proposal" },
    {
      selector: ".j-dia-1 .j-cab",
      html: 'FRI 02.10.26 · 17-21 H @',
    },
    { selector: ".j-entrada", html: 'free entry' },
    { selector: ".j-ponencias li:nth-child(1) .talk-title", text: "Intelligence, spirit and anonymity: pedagogical implications" },
    { selector: ".j-ponencias li:nth-child(2) .talk-title", text: "Technocapitalism as the matrix for configuring the Real" },
    { selector: ".j-ponencias li:nth-child(3) .talk-title", text: "Ascetic accelerationism" },
    { selector: ".j-ponencias li:nth-child(4) .talk-title", text: "Acceleration movement for a lost cause" },
    { selector: ".j-ponencias li:nth-child(5) .talk-title", text: "Robotina will be a whore too" },
    { selector: ".j-ponencias li:nth-child(6) .talk-title", text: "Manifesto for a disintegrationist aesthetics" },
    {
      selector: ".j-dia-2 .j-cab",
      html: 'SAT 03.10.26 · 10-13 / 18-22 H @',
    },
    {
      selector: ".j-franjas p:nth-child(1)",
      html: '<span class="j-hora">10-13 H</span> Presentation of the proposals received and an open mic for anyone who wishes to take part, with no formal, academic or structural requirements.',
    },
    {
      selector: ".j-franjas p:nth-child(2)",
      html: '<span class="j-hora">18-22 H · closing session</span> Because speculative thought cannot be separated from sensitive, embodied experience, the conference closes by crossing the line between theory and flesh through bodily dispersion and sonic excess: an afternoon session with DJ set and performance.',
    },
    { selector: ".jornadas-partners", attrs: { "aria-label": "Collaborating institutions" } },
    { selector: ".jornadas-partners a:nth-child(1)", attrs: { "aria-label": "Universitat de València" } },
    { selector: ".jornadas-partners a:nth-child(2)", attrs: { "aria-label": "Centro Cultural Proyecto Juby" } },
    {
      selector: ".jornadas-footer .footer-copy",
      html: 'This website is constantly evolving. This version was updated on 31 July 2026; you can also <a href="../../archive/2025-10-27/">view the previous version from 27 October 2025</a>. All its content is protected under the <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en" target="_blank" rel="noopener noreferrer">Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International licence</a>. You do not need permission to use its content, but please remember to give appropriate credit to its authors.',
    },
    { selector: ".jornadas-back", text: "← Back to the record" },
  ];

  const cyclePhase = (number, title, summary, readings) => {
    const base = `.cycle-phase:nth-child(${number})`;
    return [
      { selector: `${base} .card-label`, text: `Phase 0${number}` },
      { selector: `${base} h3`, text: title },
      { selector: `${base} .phase-body > p`, text: summary },
      ...readings.flatMap(([name, source], index) => [
        { selector: `${base} .cycle-reading-list li:nth-child(${index + 1}) span`, html: name },
        { selector: `${base} .cycle-reading-list li:nth-child(${index + 1}) small`, text: source },
      ]),
    ];
  };

  const cycleEntries = [
    {
      selector: 'meta[name="description"]',
      attrs: { content: "Archive of KLUB DEL LIBRE's inaugural cycle: accelerationism and common futures." },
    },
    { selector: "title", text: "Cycle 01 — Accelerationism and common futures — KLUB DEL LIBRE" },
    { selector: ".skip-link", text: "Skip to content" },
    { selector: ".cycle-page-header > a", text: "← Back to the cycle archive" },
    { selector: ".cycle-detail-heading .card-label", text: "Cycle 01 · 2026" },
    { selector: ".cycle-detail-heading h1", text: "Inaugural cycle: accelerationism and common futures" },
    {
      selector: ".cycle-detail-heading > p:nth-of-type(2)",
      text: "An introductory journey to place the contemporary technopolitical mutation within an intelligible trajectory and to rehearse strategies capable of making the futures we desire more likely.",
    },
    { selector: ".cycle-foundation .card-label", text: "Core book" },
    { selector: ".cycle-foundation h3", html: "<em>Accelerationism: Strategies for a Transition towards Post-Capitalism</em>" },
    { selector: ".cycle-foundation > p:nth-of-type(2)", text: "Armen Avanessian and Mauro Reis (eds.), 2017." },
    {
      selector: ".cycle-foundation > p:nth-of-type(3)",
      text: "The anthology brings together debates on capitalism and technics, the reorganisation of the economy, the crisis of political imagination and possible emancipatory paths through technological development.",
    },
    ...cyclePhase(
      1,
      "Folk archaeology",
      "Tracing an exhausted present in popular culture alongside Fisher and Noys: there the first interruptions of late capitalism appear.",
      [
        ["A social and psychic revolution of almost inconceivable magnitude: popular culture's interrupted accelerationist dreams", "Mark Fisher · 2013 · 14 pp."],
        ["Dance and die: obsolescence and acceleration", "Benjamin Noys · 2014 · 20 pp."],
      ],
    ),
    ...cyclePhase(
      2,
      "Body and capital",
      "A transversal reading of the state of things, inside and outside bodies, drawing on the accelerationist manifesto and Berardi's somatic critique.",
      [
        ["Manifesto for an accelerationist politics <em>(first half)</em>", "Alex Williams and Nick Srnicek · 2013 · 16 pp."],
        ["Accelerationism questioned from the point of view of the body", "Franco “Bifo” Berardi · 2013 · 8 pp."],
      ],
    ),
    ...cyclePhase(
      3,
      "Sketching the programme",
      "Imagining the accelerationist programme and exploring its conflicts of subject, scale and composition alongside Negri, Terranova, Srnicek and Williams.",
      [
        ["Manifesto for an accelerationist politics <em>(second half)</em>", "Alex Williams and Nick Srnicek · 2013 · 16 pp."],
        ["Reflections on the “Manifesto for an accelerationist politics”", "Antonio Negri · 2014 · 14 pp."],
        ["Red Stack Attack! Algorithms, capital and the automation of the common", "Tiziana Terranova · 2014 · 20 pp."],
      ],
    ),
    ...cyclePhase(
      4,
      "Futures",
      "An imaginative turn towards post-industrialism and Promethean xenofeminism, turning bodies and identities into a terrain for political design.",
      [
        ["Postcapitalism will be postindustrial", "Nick Srnicek · 2014 · 6 pp."],
        ["Xenofeminism: a politics for alienation", "Laboria Cuboniks · 2015 · 18 pp."],
      ],
    ),
    ...cyclePhase(
      5,
      "Training and commitment",
      "An open ending that confronts Prometheanism with its critiques and understands learning as a practice of elaborating, twisting and renouncing ideas.",
      [
        ["Prometheanism and its critics", "Ray Brassier · 2014 · 20 pp."],
        ["The labor of the inhuman", "Reza Negarestani · 2014 · 46 pp."],
      ],
    ),
    {
      selector: ".cycle-page-footer p",
      html: '<a href="../../#ciclos">Back to the cycle archive</a>. The content of this website is under the <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en" target="_blank" rel="noopener noreferrer">Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International licence</a>.',
    },
  ];

  const dynamicEnglish = {
    "neon.enable": "Enable dark neon mode",
    "neon.disable": "Disable dark neon mode",
    "neon.return": "Return to light mode",
    "arena.untitled": "Untitled archive item",
    "arena.file": "File",
    "arena.link": "Link",
    "arena.block": "Block",
    "arena.open": "Open in Are.na",
    "arena.unavailable": "Are.na is currently unavailable. You can open it from the button above.",
  };

  const pageEntries = {
    main: mainEntries,
    jornadas: jornadasEntries,
    cycle: cycleEntries,
  };

  // el castellano es lo que ya está escrito en la página; el catalán viene de language-ca.js
  const catalan = window.KDLCatalan || { pages: {}, dynamic: {} };
  const page = document.body.dataset.page || "main";
  const translations = {
    en: { name: "[ENGLISH]", label: "Switch the website to English", entries: pageEntries[page] || [], dynamic: dynamicEnglish },
    ca: { name: "[CATALÀ]", label: "Canvia la web al català", entries: catalan.pages[page] || [], dynamic: catalan.dynamic },
  };
  const originals = new Map();
  let currentLanguage = "es";

  // se guarda el original de todo lo que algún idioma cambia y, de paso, qué elementos toca cada uno
  Object.values(translations).forEach((translation) => {
    translation.records = [];
    translation.entries.forEach((entry) => {
      document.querySelectorAll(entry.selector).forEach((element) => {
        const original = originals.get(element) || { html: null, attrs: {} };
        if (Object.hasOwn(entry, "html") || Object.hasOwn(entry, "text")) original.html = element.innerHTML;
        Object.keys(entry.attrs || {}).forEach((name) => {
          original.attrs[name] = element.getAttribute(name);
        });
        originals.set(element, original);
        translation.records.push({ element, entry });
      });
    });
  });

  const translate = (key, spanishFallback = "") =>
    translations[currentLanguage]?.dynamic[key] || spanishFallback;

  const applyLanguage = (language, remember = true) => {
    currentLanguage = Object.hasOwn(translations, language) ? language : "es";
    document.documentElement.lang = currentLanguage;
    document.body.classList.toggle("is-english", currentLanguage === "en");
    document.body.classList.toggle("is-catalan", currentLanguage === "ca");

    originals.forEach(({ html, attrs }, element) => {
      if (html !== null) element.innerHTML = html;
      Object.entries(attrs).forEach(([name, value]) => {
        if (value === null) element.removeAttribute(name);
        else element.setAttribute(name, value);
      });
    });

    (translations[currentLanguage]?.records || []).forEach(({ element, entry }) => {
      if (Object.hasOwn(entry, "html")) element.innerHTML = entry.html;
      else if (Object.hasOwn(entry, "text")) element.textContent = entry.text;

      Object.entries(entry.attrs || {}).forEach(([name, value]) => {
        element.setAttribute(name, value);
      });
    });

    // cada botón ofrece su idioma; el del idioma que se está viendo devuelve al castellano
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      const translation = translations[button.dataset.languageToggle];
      const active = button.dataset.languageToggle === currentLanguage;
      button.textContent = active ? "[ESPAÑOL]" : translation.name;
      button.setAttribute("aria-label", active ? "Cambiar la web a español" : translation.label);
      button.lang = active ? "es" : button.dataset.languageToggle;
      button.setAttribute("aria-pressed", String(active));
    });

    if (remember) {
      try {
        window.localStorage.setItem(storageKey, currentLanguage);
      } catch {
        // Language switching still works when storage is unavailable.
      }
    }

    window.dispatchEvent(
      new CustomEvent("kdl:languagechange", { detail: { language: currentLanguage } }),
    );
  };

  window.KDLI18n = {
    get language() {
      return currentLanguage;
    },
    setLanguage: applyLanguage,
    t: translate,
  };

  let savedLanguage = "es";
  try {
    savedLanguage = window.localStorage.getItem(storageKey) || "es";
  } catch {
    savedLanguage = "es";
  }

  applyLanguage(savedLanguage, false);

  document.querySelectorAll("[data-language-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.languageToggle;
      applyLanguage(currentLanguage === language ? "es" : language);
    });
  });
})();
