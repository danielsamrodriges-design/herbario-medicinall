const plants = [
  {
    id: "erva-doce", name: "Erva-doce", scientific: "Foeniculum vulgare Mill.", family: "Apiaceae", origin: "Região mediterrânea até a Etiópia e o oeste do Nepal", habit: "Herbácea perene", group: "herb",
    description: "Erva aromática de folhas muito divididas e inflorescências amarelas em forma de umbela.",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/28/Foeniculum_vulgare.jpg",
    alt: "Foeniculum vulgare com folhas finas e pequenas flores amarelas agrupadas em umbelas.",
    imageCredit: "Euryops — Wikimedia Commons, CC BY-SA 3.0 / GFDL",
    imagePage: "https://commons.wikimedia.org/wiki/File:Foeniculum_vulgare.jpg",
    physical: "Erva robusta, com caule ereto e estriado, folhas verde-azuladas finamente recortadas e pequenas flores amarelas reunidas em umbelas compostas. Os frutos secos são aromáticos.",
    history: "Associada historicamente à região mediterrânea, a espécie se espalhou por cultivo e naturalização para diferentes continentes. É reconhecida tanto na alimentação quanto em tradições herbais. O nome popular “erva-doce” pode designar outras espécies em diferentes regiões; nesta ficha, a identificação é especificamente Foeniculum vulgare.",
    tradition: "Em tradições populares e em monografias de uso herbal tradicional, frutos de funcho aparecem associados ao alívio de desconfortos digestivos leves. Esse registro histórico não equivale, por si só, a comprovação clínica de eficácia para uma condição médica.",
    compounds: "A literatura descreve compostos voláteis como trans-anetol e fenchona, além de outros constituintes cuja proporção varia conforme variedade, origem e processamento.",
    evidence: "Revisões recentes reúnem estudos laboratoriais, animais e alguns dados em humanos sobre composição e possíveis atividades biológicas. Os resultados são heterogêneos; não permitem tratar a planta como substituta de diagnóstico ou tratamento. A qualidade e a quantidade de evidência variam por indicação e preparação.",
    safety: "Pode causar reação alérgica, especialmente em pessoas sensíveis a plantas da família Apiaceae. Preparações concentradas e óleos essenciais não são equivalentes ao uso culinário. Dados sobre interações, gestação, lactação e condições sensíveis a hormônios exigem cautela; não use a planta para automedicação.",
    categoryLabel: "ERVA AROMÁTICA", refs: ["kew-fennel", "fennel-review", "anvisa-guide"]
  },
  {
    id: "mastruz", name: "Mastruz", scientific: "Dysphania ambrosioides (L.) Mosyakin & Clemants", family: "Amaranthaceae", origin: "Américas; espécie nativa em áreas das Américas", habit: "Herbácea", group: "herb",
    description: "Planta de odor marcante, folhas alternas e bordas irregulares, com pequenas flores esverdeadas.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Dysphania_ambrosioides_habit.jpg",
    alt: "Exemplar de Dysphania ambrosioides crescendo em meio à vegetação, com folhas verdes e pequenas inflorescências.",
    imageCredit: "Mark Marathon — Wikimedia Commons, CC BY-SA 4.0",
    imagePage: "https://commons.wikimedia.org/wiki/File:Dysphania_ambrosioides_habit.jpg",
    physical: "Erva de crescimento variável, caule ramificado, folhas alternas de formato variável e margens frequentemente dentadas ou sinuadas. As flores são pequenas, esverdeadas e agrupadas em inflorescências discretas.",
    history: "A espécie tem distribuição nativa nas Américas e aparece em diferentes tradições culturais e alimentares regionais. O nome “mastruz” é regional e pode ser aplicado a plantas diferentes; por isso, a identificação científica é indispensável para qualquer estudo botânico.",
    tradition: "Registros etnobotânicos descrevem usos tradicionais variados, inclusive como planta associada a práticas populares contra parasitas. A presença de uma tradição de uso não comprova segurança ou eficácia, e não deve ser interpretada como orientação de consumo.",
    compounds: "Óleos essenciais estudados podem conter ascaridol, α-terpineno, p-cimeno e outros componentes em proporções variáveis. A composição depende de fatores ambientais e do material analisado.",
    evidence: "Boa parte da literatura investiga extratos e óleos em laboratório ou modelos animais. Esses resultados não demonstram benefício clínico em pessoas. Há relatos clínicos de intoxicação grave associados à espécie, incluindo um caso fatal publicado; portanto, o risco toxicológico é um aspecto central da ficha.",
    safety: "<strong>Alerta importante:</strong> a espécie e, especialmente, seus óleos essenciais podem apresentar toxicidade relevante. A literatura descreve efeitos neurológicos e comprometimento de órgãos em intoxicações. Não use preparações caseiras, extratos concentrados ou óleo essencial. Crianças são particularmente vulneráveis. Em caso de exposição ou ingestão acidental, procure atendimento de saúde e orientação toxicológica imediatamente.",
    categoryLabel: "ERVA • ATENÇÃO TOXICOLÓGICA", refs: ["kew-mastruz", "mastruz-tox", "mastruz-review", "anvisa-guide"]
  },
  {
    id: "capim-santo", name: "Capim-santo", scientific: "Cymbopogon citratus (DC.) Stapf", family: "Poaceae", origin: "Sul da Índia e Sri Lanka", habit: "Gramínea perene em touceiras", group: "grass",
    description: "Gramínea tropical com folhas longas, estreitas e aromáticas, que crescem em touceiras densas.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cymbopogon_citratus.jpg",
    alt: "Touceira de Cymbopogon citratus com folhas longas, lineares e verdes saindo da base.",
    imageCredit: "Nativeplants garden — Wikimedia Commons, CC BY-SA 4.0",
    imagePage: "https://commons.wikimedia.org/wiki/File:Cymbopogon_citratus.jpg",
    physical: "Gramínea perene que forma touceiras; apresenta folhas lineares, compridas e aromáticas, com margens cortantes ao toque. As hastes florais podem ser altas e ramificadas.",
    history: "Originária do sul da Índia e do Sri Lanka, foi amplamente cultivada em regiões tropicais. Tem importância culinária e cultural em diferentes países da Ásia, África e América Latina, inclusive no Brasil.",
    tradition: "Em várias tradições populares, folhas aromáticas da espécie são associadas a práticas de bem-estar e a desconfortos digestivos leves. O portal registra esse contexto cultural sem sugerir preparo, dose ou consumo.",
    compounds: "Entre os componentes investigados estão citral — mistura dos isômeros geranial e neral —, geraniol e mirceno. A composição do óleo varia conforme origem, clima e processo de extração.",
    evidence: "Há estudos laboratoriais e pré-clínicos sobre atividade antimicrobiana e outras propriedades. Uma revisão sistemática sobre candidíase oral encontrou evidência limitada e destacou a necessidade de estudos clínicos melhores. Resultados in vitro não comprovam eficácia terapêutica em pessoas.",
    safety: "Pode provocar irritação ou sensibilização em pessoas suscetíveis; óleos essenciais são concentrados e não devem ser tratados como equivalentes à planta fresca. A segurança em gestação, lactação, crianças e em combinação com medicamentos não está suficientemente estabelecida para automedicação.",
    categoryLabel: "GRAMÍNEA AROMÁTICA", refs: ["kew-capim", "capim-review", "anvisa-guide"]
  },
  {
    id: "louro", name: "Louro", scientific: "Laurus nobilis L.", family: "Lauraceae", origin: "Região mediterrânea", habit: "Árvore perene", group: "tree",
    description: "Árvore perene de folhas firmes, brilhantes e aromáticas, muito conhecida na tradição culinária mediterrânea.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/38/2010-08-01_Laurus_nobilis.jpg",
    alt: "Árvore adulta de Laurus nobilis, com copa verde e folhas persistentes.",
    imageCredit: "Wo st 01 — Wikimedia Commons, CC BY-SA 3.0 DE",
    imagePage: "https://commons.wikimedia.org/wiki/File:2010-08-01_Laurus_nobilis.jpg",
    physical: "Árvore ou arbusto lenhoso perene, com folhas alternas, coriáceas, verde-escuras e aromáticas. As flores são pequenas e claras; os frutos são drupas escuras quando maduros.",
    history: "Nativo da região mediterrânea, o loureiro tem longa presença na alimentação e na cultura clássica. Ramos e folhas aparecem em símbolos históricos de honra e reconhecimento; as folhas também se difundiram como condimento.",
    tradition: "Além do uso culinário, folhas de louro aparecem em registros de práticas tradicionais relacionadas a desconfortos digestivos. Esses relatos são parte da história cultural da espécie e não constituem prova de tratamento eficaz.",
    compounds: "Estudos fitoquímicos descrevem compostos voláteis como 1,8-cineol, linalol e eugenol, além de outros constituintes. A composição varia entre folhas, frutos, origem e métodos de análise.",
    evidence: "A pesquisa sobre Laurus nobilis inclui experimentos laboratoriais e com animais sobre extratos e componentes. A evidência clínica é limitada e não sustenta alegações amplas de prevenção ou cura de doenças.",
    safety: "O nome “louro” pode ser confundido com outras plantas ornamentais ou espécies não comestíveis. A identificação correta importa. Óleos essenciais e extratos concentrados podem causar irritação ou reações adversas; não faça uso medicinal por conta própria. Interações clínicas permanecem insuficientemente caracterizadas.",
    categoryLabel: "ÁRVORE AROMÁTICA", refs: ["kew-louro", "anvisa-guide"]
  },
  {
    id: "alecrim", name: "Alecrim", scientific: "Salvia rosmarinus Spenn.", family: "Lamiaceae", origin: "Região mediterrânea", habit: "Arbusto perene", group: "shrub",
    description: "Arbusto aromático de ramos lenhosos, folhas estreitas e flores pequenas que variam entre tons azulados e lilases.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Rosmarinus_officinalis_0943.jpg",
    alt: "Alecrim (Salvia rosmarinus) em ambiente natural, com folhas estreitas e ramos lenhosos.",
    imageCredit: "Assianir — Wikimedia Commons, CC BY-SA 4.0",
    imagePage: "https://commons.wikimedia.org/wiki/File:Rosmarinus_officinalis_0943.jpg",
    physical: "Arbusto perene e ramificado, com caules lenhosos, folhas opostas, estreitas e coriáceas. A face inferior das folhas costuma ser mais clara; flores bilabiadas aparecem em tons azulados, lilases ou esbranquiçados.",
    history: "Nativo da região mediterrânea, o alecrim tornou-se conhecido em jardins, culinária e tradições culturais de diferentes países. O nome científico atualmente aceito é Salvia rosmarinus; Rosmarinus officinalis é um sinônimo histórico ainda muito encontrado em rótulos e literatura.",
    tradition: "A Agência Europeia de Medicamentos reconhece, para a folha de alecrim, determinadas indicações de uso tradicional relacionadas a sintomas digestivos leves e desconfortos musculares menores. A classificação como uso tradicional se baseia em longa utilização e não equivale a comprovação clínica robusta.",
    compounds: "Entre os compostos estudados estão ácido rosmarínico, ácido carnósico, carnosol e 1,8-cineol. Concentrações variam conforme quimiotipo, cultivo e processamento.",
    evidence: "A EMA publicou monografia europeia para folhas de alecrim. A avaliação distingue o uso tradicional da comprovação de eficácia clínica bem estabelecida. Muitos estudos sobre antioxidantes e outros mecanismos são laboratoriais ou pré-clínicos e não podem ser extrapolados diretamente para tratamentos em pessoas.",
    safety: "Pode causar hipersensibilidade ou desconforto gastrointestinal. A EMA recomenda atenção a pessoas com determinadas condições biliares e não considera o uso tradicional apropriado para todos os grupos etários. Gestantes, lactantes, crianças e pessoas que utilizam medicamentos devem obter orientação profissional; óleo essencial concentrado não é equivalente ao uso culinário.",
    categoryLabel: "ARBUSTO AROMÁTICO", refs: ["kew-alecrim", "ema-rosemary", "anvisa-guide"]
  },
  {
    id: "cannabis-regulatorio", name: "Cannabis", scientific: "Seção de informação regulatória", family: "Conteúdo legal e sanitário", origin: "Brasil • atualização regulatória 2026", habit: "Consulta informativa", group: "regulatory",
    description: "Esta seção apresenta somente um panorama geral de segurança e regulamentação sanitária brasileira.",
    image: null, alt: "",
    categoryLabel: "INFORMAÇÃO REGULATÓRIA", refs: ["anvisa-cannabis-2026", "anvisa-cultivo-2026"]
  }
];

const references = [
  { id: "kew-fennel", title: "Plants of the World Online — Foeniculum vulgare", org: "Royal Botanic Gardens, Kew • Taxonomia e distribuição", url: "https://powo.science.kew.org/taxon/842680-1" },
  { id: "kew-mastruz", title: "Plants of the World Online — Dysphania ambrosioides", org: "Royal Botanic Gardens, Kew • Taxonomia e distribuição", url: "https://powo.science.kew.org/taxon/1198060-2" },
  { id: "kew-capim", title: "Plants of the World Online — Cymbopogon citratus", org: "Royal Botanic Gardens, Kew • Taxonomia, origem e morfologia", url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:396896-1" },
  { id: "kew-louro", title: "Plants of the World Online — Laurus nobilis", org: "Royal Botanic Gardens, Kew • Taxonomia e distribuição", url: "https://powo.science.kew.org/taxon/465049-1" },
  { id: "kew-alecrim", title: "Plants of the World Online — Salvia rosmarinus", org: "Royal Botanic Gardens, Kew • Nome aceito e sinônimos", url: "https://powo.science.kew.org/taxon/457138-1" },
  { id: "fennel-review", title: "Exploring fennel: composition, properties and safety", org: "Critical Reviews in Food Science and Nutrition • 2024", url: "https://pubmed.ncbi.nlm.nih.gov/36803269/" },
  { id: "mastruz-tox", title: "A Fatal Case Report of Chenopodium ambrosioides Intoxication", org: "Cureus / PubMed • 2024 • Relato clínico de intoxicação", url: "https://pubmed.ncbi.nlm.nih.gov/38883026/" },
  { id: "mastruz-review", title: "Essential oils from Dysphania genus: traditional uses, composition and toxicology", org: "Plants • revisão científica em acesso aberto", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9773091/" },
  { id: "capim-review", title: "Effectiveness of Cymbopogon citratus in oral candidiasis: a systematic review", org: "PubMed • Revisão sistemática • evidência limitada", url: "https://pubmed.ncbi.nlm.nih.gov/39286661/" },
  { id: "ema-rosemary", title: "Rosmarini folium — monografia e avaliação pública", org: "European Medicines Agency • referência regulatória herbal", url: "https://www.ema.europa.eu/en/medicines/herbal/rosmarini-folium" },
  { id: "anvisa-guide", title: "Cartilha de orientações sobre fitoterápicos e plantas medicinais", org: "ANVISA • segurança, identificação e uso racional", url: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/orientacoes-sobre-o-uso-de-fitoterapicos-e-plantas-medicinais.pdf" },
  { id: "min-saude", title: "Plantas medicinais e fitoterápicos", org: "Ministério da Saúde • alerta sobre riscos e automedicação", url: "https://www.gov.br/saude/pt-br/composicao/sectics/plantas-medicinais-e-fitoterapicos" },
  { id: "anvisa-cannabis-2026", title: "Perguntas e respostas sobre a autorização sanitária de produtos de Cannabis", org: "ANVISA • atualização regulatória publicada em 2026", url: "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-publica-perguntas-e-respostas-sobre-a-autorizacao-sanitaria-de-produtos-de-cannabis" },
  { id: "anvisa-cultivo-2026", title: "Regras sanitárias para cultivo em hipóteses específicas", org: "ANVISA • RDCs 1.012/2026 e 1.013/2026", url: "https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/rdcs-no-1-012-2026-e-no-1-013-2026" }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

function renderCard(plant, index) {
  const media = plant.image
    ? `<img class="card-image" src="${plant.image}" alt="${safe(plant.alt)}" loading="lazy" decoding="async"><span class="card-image-overlay"></span>`
    : `<div class="regulatory-emblem" aria-hidden="true">§</div><span class="card-image-overlay"></span>`;
  const scientific = plant.group === "regulatory" ? "Enquadramento sanitário brasileiro" : plant.scientific;
  return `<article class="plant-card ${plant.group === "regulatory" ? "regulatory-card" : ""}" data-group="${plant.group}">
    <a href="#planta/${plant.id}" aria-label="Conhecer ${safe(plant.name)}">
      <div class="card-image-wrap">${media}<span class="card-index">0${index + 1}</span><span class="card-category">${safe(plant.categoryLabel)}</span></div>
    </a>
    <div class="card-copy"><h3 class="card-common">${safe(plant.name)}</h3><p class="card-scientific">${safe(scientific)}</p><p class="card-description">${safe(plant.description)}</p>
      <a class="card-link" href="#planta/${plant.id}"><span>${plant.group === "regulatory" ? "Consultar seção" : "Conhecer planta"}</span><span aria-hidden="true">→</span></a>
    </div>
  </article>`;
}

function renderCatalog(list = plants) {
  const grid = $("#plantGrid");
  if (!grid) return;
  grid.innerHTML = list.length ? list.map(plant => renderCard(plant, plants.indexOf(plant))).join("") : `<div class="empty-state"><strong>Nenhuma espécie encontrada</strong><span>Tente outro nome ou altere o filtro para ampliar a pesquisa.</span></div>`;
  $("#visibleCount").textContent = String(list.length).padStart(2, "0");
}

function filterCatalog() {
  const query = $("#plantSearch").value.trim().toLocaleLowerCase("pt-BR");
  const group = $("#plantFilter").value;
  const filtered = plants.filter(plant => {
    const searchable = `${plant.name} ${plant.scientific} ${plant.family} ${plant.description}`.toLocaleLowerCase("pt-BR");
    return searchable.includes(query) && (group === "all" || plant.group === group);
  });
  renderCatalog(filtered);
  $("#searchStatus").textContent = query || group !== "all" ? `${filtered.length} resultado(s) encontrado(s).` : "";
}

function renderGallery() {
  const gallery = $("#galleryGrid");
  if (!gallery) return;
  gallery.innerHTML = plants.filter(p => p.image).map((plant) => `<button class="gallery-item" type="button" data-image="${safe(plant.image)}" data-title="${safe(plant.name)}" data-credit="${safe(plant.imageCredit)}" aria-label="Ampliar fotografia de ${safe(plant.name)}"><img src="${plant.image}" alt="${safe(plant.alt)}" loading="lazy" decoding="async"><span class="gallery-label">${safe(plant.name)}</span></button>`).join("");
}

function renderReferences() {
  $("#referenceList").innerHTML = references.map(ref => `<a class="reference-item" href="${safe(ref.url)}" target="_blank" rel="noopener noreferrer"><span><strong>${safe(ref.title)}</strong><small>${safe(ref.org)}</small></span><span class="reference-arrow" aria-hidden="true">↗</span></a>`).join("");
}

function renderRefLinks(ids) {
  return ids.map(id => {
    const ref = references.find(item => item.id === id);
    return ref ? `<a href="${safe(ref.url)}" target="_blank" rel="noopener noreferrer">${safe(ref.org.split(" • ")[0])} ↗</a>` : "";
  }).join("");
}

function renderPlantDetail(plant) {
  if (plant.group === "regulatory") return renderRegulatoryDetail(plant);
  const view = $("#detailView");
  const tabs = ["Identificação", "História e origem", "Tradição", "Evidências", "Cuidados", "Referências"];
  const content = `
    <div class="detail-topbar"><div class="container"><a class="back-link" href="#catalogo"><span>←</span> Voltar ao catálogo</a><span class="detail-breadcrumb">Acervo botânico / ${safe(plant.name)}</span></div></div>
    <section class="detail-hero"><div class="container detail-hero-grid"><div class="detail-hero-copy"><p class="eyebrow light"><span></span> FICHA BOTÂNICA</p><h1>${safe(plant.name)}<br><em>em detalhes.</em></h1><p class="detail-scientific">${safe(plant.scientific)}</p><p class="detail-summary">${safe(plant.description)}</p><div class="detail-meta"><span>Família<strong>${safe(plant.family)}</strong></span><span>Hábito<strong>${safe(plant.habit)}</strong></span></div></div><div class="detail-hero-image"><img src="${plant.image}" alt="${safe(plant.alt)}"></div></div></section>
    <div class="container detail-layout"><aside class="detail-sidebar"><strong>Nesta ficha</strong>${tabs.map((t,i)=>`<a href="#detail-section-${i+1}">${t}</a>`).join("")}</aside>
    <div class="detail-content">
      <section class="detail-section" id="detail-section-1"><p class="eyebrow"><span></span> 01 / TAXONOMIA</p><h2>Identificação <em>botânica</em></h2><p>${safe(plant.physical)}</p><div class="fact-grid"><div class="fact-card"><small>Nome popular</small><strong>${safe(plant.name)}</strong></div><div class="fact-card"><small>Nome científico</small><strong><i>${safe(plant.scientific)}</i></strong></div><div class="fact-card"><small>Família</small><strong>${safe(plant.family)}</strong></div><div class="fact-card"><small>Origem nativa</small><strong>${safe(plant.origin)}</strong></div></div></section>
      <section class="detail-section" id="detail-section-2"><p class="eyebrow"><span></span> 02 / CONTEXTO</p><h2>História <em>e origem</em></h2><p>${safe(plant.history)}</p></section>
      <section class="detail-section" id="detail-section-3"><p class="eyebrow"><span></span> 03 / ETNOBOTÂNICA</p><h2>Usos <em>tradicionais</em></h2><p>${safe(plant.tradition)}</p><div class="status-note"><strong>Importante distinguir</strong><p>Uso tradicional é um registro histórico e cultural. Não demonstra, isoladamente, que a planta previne, trata ou cura doenças.</p></div></section>
      <section class="detail-section" id="detail-section-4"><p class="eyebrow"><span></span> 04 / PESQUISA</p><h2>Compostos <em>e evidências</em></h2><p>${safe(plant.compounds)}</p><p>${safe(plant.evidence)}</p><div class="detail-sources">${renderRefLinks(plant.refs)}</div></section>
      <section class="detail-section" id="detail-section-5"><p class="eyebrow"><span></span> 05 / SEGURANÇA</p><h2>Cuidados <em>e contraindicações</em></h2><p>${plant.safety}</p><div class="status-note alert-note"><strong>Portal educativo — não é orientação de uso</strong><p>Não utilize plantas, extratos ou óleos essenciais para se automedicar. Converse com um profissional de saúde e informe todos os produtos que utiliza.</p></div></section>
      <section class="detail-section" id="detail-section-6"><p class="eyebrow"><span></span> 06 / CONSULTA</p><h2>Referências <em>da ficha</em></h2><p>Consulte as fontes abaixo para conferir a taxonomia, a literatura e os alertas sanitários.</p><div class="detail-sources">${renderRefLinks(plant.refs)}</div><p class="image-credit-line">Crédito da fotografia: <a href="${safe(plant.imagePage)}" target="_blank" rel="noopener noreferrer">${safe(plant.imageCredit)}</a>.</p></section>
    </div></div>`;
  view.innerHTML = content;
  view.hidden = false;
  $("#homeView").hidden = true;
  window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
}

function renderRegulatoryDetail(plant) {
  const view = $("#detailView");
  view.classList.add("cannabis-legal-page");
  view.innerHTML = `
    <div class="detail-topbar"><div class="container"><a class="back-link" href="#catalogo"><span>←</span> Voltar ao catálogo</a><span class="detail-breadcrumb">Acervo / informação regulatória</span></div></div>
    <section class="detail-hero"><div class="container detail-hero-grid"><div class="detail-hero-copy"><p class="eyebrow light"><span></span> INFORMAÇÃO REGULATÓRIA</p><h1>Cannabis<br><em>e legislação.</em></h1><p class="detail-summary">Esta página contém somente um panorama geral sobre a regulamentação sanitária brasileira e alertas de segurança. Não oferece identificação botânica, orientação de uso ou acesso a produtos.</p></div></div></section>
    <div class="container detail-layout"><aside class="detail-sidebar"><strong>Nesta seção</strong><a href="#legal-1">Regulamentação</a><a href="#legal-2">Limites e segurança</a><a href="#legal-3">Fontes oficiais</a></aside><div class="detail-content">
      <div class="legal-banner"><strong>Conteúdo limitado a informação legal e sanitária</strong><p>Não é orientação médica ou jurídica. O cumprimento da legislação deve ser verificado junto às autoridades competentes.</p></div>
      <section class="detail-section" id="legal-1"><p class="eyebrow"><span></span> 01 / MARCO REGULATÓRIO</p><h2>Panorama <em>brasileiro</em></h2><p>Em 2026, a Anvisa atualizou regras sobre a autorização sanitária de produtos farmacêuticos industrializados derivados de Cannabis para fins medicinais humanos. A RDC 1.015/2026 entrou em vigor em 4 de maio de 2026 e substituiu o marco anterior da RDC 327/2019.</p><p>Também foram publicadas normas específicas que tratam de hipóteses controladas de cultivo por pessoas jurídicas e para finalidades expressamente previstas, como pesquisa e fins medicinais/farmacêuticos, sempre sujeitas às autorizações e exigências sanitárias aplicáveis.</p><p>Essas normas não equivalem a uma liberação geral de cultivo, comércio ou uso. A situação regulatória é específica e pode mudar; consulte os textos oficiais atualizados.</p><div class="detail-sources">${renderRefLinks(plant.refs)}</div></section>
      <section class="detail-section" id="legal-2"><p class="eyebrow"><span></span> 02 / SAÚDE PÚBLICA</p><h2>Limites <em>e segurança</em></h2><p>Produtos derivados de plantas podem apresentar riscos, efeitos adversos e interações. A existência de pesquisa científica ou de uma via regulatória medicinal não autoriza automedicação nem permite concluir que qualquer produto seja seguro ou adequado para qualquer pessoa.</p><p>Este portal não publica instruções de obtenção, preparo, consumo, dosagem ou cultivo. Questões individuais de saúde devem ser discutidas com profissionais habilitados e responsáveis.</p><div class="status-note alert-note"><strong>Para lembrar</strong><p>Não confunda a autorização sanitária de um produto específico com autorização irrestrita para a planta ou seus derivados. Consulte sempre a legislação vigente e fontes oficiais.</p></div></section>
      <section class="detail-section" id="legal-3"><p class="eyebrow"><span></span> 03 / FONTES OFICIAIS</p><h2>Documentos <em>de referência</em></h2><p>As informações regulatórias desta seção foram resumidas a partir de publicações oficiais da Agência Nacional de Vigilância Sanitária.</p><div class="detail-sources">${renderRefLinks(plant.refs)}</div><p class="reference-disclaimer">Última conferência editorial desta seção: 2 de dezembro de 2026. Verifique atualizações diretamente nos órgãos competentes antes de tomar decisões.</p></section>
    </div></div>`;
  view.hidden = false;
  $("#homeView").hidden = true;
  window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
}

function reducedMotion() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
function route() {
  const hash = decodeURIComponent(location.hash || "#inicio");
  const match = hash.match(/^#planta\/([a-z0-9-]+)$/i);
  if (match) {
    const plant = plants.find(item => item.id === match[1]);
    if (plant) renderPlantDetail(plant);
    else { $("#detailView").hidden = true; $("#homeView").hidden = false; location.hash = "#catalogo"; }
  } else {
    $("#detailView").hidden = true;
    $("#detailView").classList.remove("cannabis-legal-page");
    $("#homeView").hidden = false;
    if (hash === "#inicio" || hash === "") window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    else requestAnimationFrame(() => { const target = document.querySelector(hash); if (target) target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" }); });
  }
  closeMobileMenu();
}

function closeMobileMenu() {
  const nav = $("#primaryNav"), button = $("#mobileMenuToggle");
  nav.classList.remove("open"); button.setAttribute("aria-expanded", "false"); button.setAttribute("aria-label", "Abrir menu"); document.body.classList.remove("menu-open");
}

function openImageDialog(src, title, credit) {
  const dialog = $("#imageDialog");
  $("#dialogImage").src = src; $("#dialogImage").alt = `Imagem ampliada: ${title}`;
  $("#dialogTitle").textContent = title; $("#dialogCredit").textContent = credit || "";
  if (typeof dialog.showModal === "function") dialog.showModal();
  else window.open(src, "_blank", "noopener");
}

function initReveal() {
  const items = $$(".reveal");
  if (reducedMotion() || !("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("is-visible")); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  items.forEach(el => observer.observe(el));
}

function initProgress() {
  const bar = $("#readingProgress");
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    bar.style.width = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
  };
  window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); update();
}

function init() {
  renderCatalog(); renderGallery(); renderReferences();
  $("#plantSearch").addEventListener("input", filterCatalog);
  $("#plantFilter").addEventListener("change", filterCatalog);
  $("#mobileMenuToggle").addEventListener("click", () => {
    const nav = $("#primaryNav"), open = !nav.classList.contains("open");
    nav.classList.toggle("open", open); $("#mobileMenuToggle").setAttribute("aria-expanded", String(open));
    $("#mobileMenuToggle").setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); document.body.classList.toggle("menu-open", open);
  });
  $("#primaryNav").addEventListener("click", event => { if (event.target.closest("a")) closeMobileMenu(); });
  document.addEventListener("click", event => {
    const item = event.target.closest(".gallery-item");
    if (item) openImageDialog(item.dataset.image, item.dataset.title, item.dataset.credit);
  });
  $("#dialogClose").addEventListener("click", () => $("#imageDialog").close());
  $("#imageDialog").addEventListener("click", event => { if (event.target === $("#imageDialog")) $("#imageDialog").close(); });
  window.addEventListener("hashchange", route);
  $("#year").textContent = new Date().getFullYear();
  initProgress(); initReveal(); route();
  window.addEventListener("load", () => setTimeout(() => $("#preloader").classList.add("hidden"), 250));
  setTimeout(() => $("#preloader")?.classList.add("hidden"), 2200);
}

document.addEventListener("DOMContentLoaded", init);
