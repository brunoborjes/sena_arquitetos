/**
 * SENA ARQUITETOS ASSOCIADOS
 * Experiência Interativa de Galeria, Acervo Dinâmico, Tema & Idioma (PT/EN)
 */

// 1. CONFIGURAÇÃO DO SUPABASE
const SUPABASE_URL = "https://ndzwmtmsuzwbpdgghrio.supabase.co";
const SUPABASE_KEY = "sb_publishable_8DQ6EkosZfE7TNy1B6E21A_2NEld9vf";
const supabasePublic = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

const STATIC_PROJECTS_DATA = [
  {
    id: "residencial-terrazo",
    title: "Residencial Terrazo",
    category: "residencial",
    categoryLabel: "Residencial",
    location: "Divinópolis, MG",
    year: "2024",
    area: "680 m²",
    typology: "Residência Unifamiliar",
    mediaType: "imagem",
    cover:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85",
    narrative:
      "Volumes horizontais pousam sobre o relevo mineiro em diálogo contínuo com o jardim. A pedra natural, a madeira ripada e os grandes vãos envidraçados dissolvem a fronteira entre abrigo e paisagem.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85",
        caption: "01 / Fachada posterior e integração com o espelho d’água",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",
        caption: "02 / Eixo social permeado pela luz natural da tarde",
      },
      {
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=85",
        caption: "03 / Detalhe de marcenaria autoral e planos em pedra bruta",
      },
    ],
  },
  {
    id: "casa-bonita",
    title: "Casa Bonita",
    category: "residencial",
    categoryLabel: "Residencial",
    location: "Juiz de Fora, MG",
    year: "2023",
    area: "540 m²",
    typology: "Residência Contemporânea",
    mediaType: "imagem",
    cover:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
    narrative:
      "Concebida para acolher o tempo sem pressa. A planta organiza-se em torno de um pátio interno silencioso, onde a ventilação cruzada e a textura tátil dos revestimentos criam uma atmosfera serena e atemporal.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85",
        caption: "01 / Abertura zenital e continuidade espacial do estar",
      },
      {
        src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=2000&q=85",
        caption: "02 / Cozinha integrada e paleta mineral em tons terrosos",
      },
    ],
  },
  {
    id: "casa-cubo",
    title: "Casa Cubo",
    category: "residencial",
    categoryLabel: "Residencial",
    location: "Divinópolis, MG",
    year: "2023",
    area: "490 m²",
    typology: "Arquitetura Residencial",
    mediaType: "imagem",
    cover:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85",
    narrative:
      "Geometria pura esculpida pela incidência solar. O balanço estrutural protege a intimidade da família enquanto emoldura a linha do horizonte com leveza e rigor construtivo.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=85",
        caption: "01 / Pureza volumétrica e jogos de sombra ao entardecer",
      },
      {
        src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85",
        caption: "02 / Varanda contemplativa e deck em madeira natural",
      },
    ],
  },
  {
    id: "apartamento-panoramico",
    title: "Apartamento Panorâmico",
    category: "residencial",
    categoryLabel: "Residencial & Interiores",
    location: "Juiz de Fora, MG",
    year: "2024",
    area: "320 m²",
    typology: "Arquitetura de Interiores",
    mediaType: "imagem",
    cover:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
    narrative:
      "Nas alturas da cidade, a arquitetura interior silencia excessos para privilegiar a vista aberta. Superfícies contínuas, iluminação indireta e mobiliário brasileiro desenham um refúgio urbano de elegância discreta.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",
        caption: "01 / Galeria de estar integrada à paisagem urbana",
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85",
        caption: "02 / Suíte master com painéis acústicos e tecidos naturais",
      },
    ],
  },
  {
    id: "apartamento-garage-studio",
    title: "Apartamento Garage Studio",
    category: "comercial",
    categoryLabel: "Comercial & Construtoras",
    location: "Juiz de Fora, MG",
    year: "2022",
    area: "195 m²",
    typology: "Conceito & Incorporação",
    mediaType: "imagem",
    cover:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=85",
    narrative:
      "Um manifesto de morar contemporâneo onde o automóvel, a arte e o cotidiano coexistem no mesmo plano visual. Concreto aparente, aço escovado e luz cênica traduzem identidade forte e alto valor percebido.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2000&q=85",
        caption:
          "01 / Integração entre galeria expositiva e estar contemporâneo",
      },
      {
        src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=2000&q=85",
        caption:
          "02 / Contraste entre concreto aparente e iluminação arquitetural",
      },
    ],
  },
];

let PROJECTS_DATA = [...STATIC_PROJECTS_DATA];

const STUDIO_LOCATIONS = {
  divinopolis: {
    pt: "Divinópolis, Minas Gerais — Atendimento presencial mediante agendamento e consultoria remota para todo o Brasil.",
    en: "Divinópolis, Minas Gerais — In-person consultations by appointment and remote consulting across Brazil.",
    mapUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-44.915%2C-20.165%2C-44.865%2C-20.125&layer=mapnik",
  },
  jf: {
    pt: "Juiz de Fora, Minas Gerais — Atendimento presencial mediante agendamento e projetos em âmbito nacional.",
    en: "Juiz de Fora, Minas Gerais — In-person consultations by appointment and nationwide architectural projects.",
    mapUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-43.375%2C-21.785%2C-43.325%2C-21.745&layer=mapnik",
  },
};

const TRANSLATIONS = {
  pt: {
    skip_link: "Pular para as obras",
    nav_works: "Obras",
    nav_studio: "O Escritório",
    nav_services: "Serviços",
    nav_recognition: "Reconhecimento",
    nav_contact: "Contato",
    hero_eyebrow: "Divinópolis — Juiz de Fora — Brasil",
    hero_title:
      "Três décadas esculpindo<br /><em>luz, matéria e permanência.</em>",
    hero_caption:
      "Arquitetura autoral entre o silêncio da forma e a vitalidade de quem habita.",
    hero_scroll: "Iniciar percurso",
    sec1_eyebrow: "Essência",
    sec1_quote:
      "Acreditamos em uma arquitetura silenciosa, onde a pedra natural, a madeira e a luz da tarde constroem abrigos que envelhecem com dignidade e significado.",
    sec2_eyebrow: "Acervo Selecionado",
    sec2_title: "Obras & Projetos",
    filter_all: "Todas",
    filter_res: "Residencial",
    filter_com: "Comercial & Construtoras",
    sec3_eyebrow: "O Escritório",
    sec3_title: "Tradição mineira e olhar contemporâneo.",
    sec3_lead:
      "Fundado pela arquiteta Miriam Sena há mais de 30 anos, o Sena Arquitetos Associados une rigor técnico, sensibilidade material e atendimento próximo em projetos residenciais, comerciais e de interiores em todo o país.",
    role_founder: "Arquiteta Fundadora",
    role_arch: "Arquiteta(o)",
    role_team: "Gestão & Arquitetura",
    sec4_eyebrow: "Disciplinas",
    sec4_title: "Escopo de Atuação",
    srv1_title: "Viabilidade de Terreno",
    srv1_desc:
      "Estudos técnicos e de potencial construtivo voltados a investidores, construtoras e incorporadoras.",
    srv2_title: "Escolha do Terreno",
    srv2_desc:
      "Consultoria arquitetônica prévia avaliando insolação, topografia, ventilação e enquadramento urbano.",
    srv3_title: "Projeto Arquitetônico Executivo",
    srv3_desc:
      "Detalhamento completo de planta, volumetria, materiais e compatibilização construtiva para execução precisa.",
    srv4_title: "Projeto Legal",
    srv4_desc:
      "Aprovação e adequação técnica junto a prefeituras, órgãos competentes e vigilância sanitária.",
    srv5_title: "Design de Interiores",
    srv5_desc:
      "Marcenaria autoral, iluminação cênica, curadoria de mobiliário e revestimentos naturais.",
    srv6_title: "Acompanhamento de Obra",
    srv6_desc:
      "Visitas técnicas e direção estética garantindo fidelidade absoluta ao projeto durante a construção.",
    sec5_eyebrow: "Trajetória",
    sec5_title: "Reconhecimento & Publicações",
    rec1_title: "Anuário de Arquitetura Mineira — Destaque Residencial",
    rec2_title: "Mostra Casa & Contemporaneidade",
    rec3_title: "Homenagem 30 Anos de Contribuição à Arquitetura Regional",
    sec6_eyebrow: "Atendimento",
    sec6_title: "Inicie uma conversa.",
    addr_div: STUDIO_LOCATIONS.divinopolis.pt,
    form_name: "Nome",
    form_email: "E-mail",
    form_msg: "Sobre o seu projeto",
    form_submit: "Enviar mensagem",
    form_wa: "Continuar no WhatsApp",
    footer_note:
      "Sena Arquitetos Associados — Mais de 30 anos de arquitetura e design de interiores.",
    footer_loc: "Divinópolis • Juiz de Fora • Atuação Nacional",
    footer_copy: "© 2026 Todos os direitos reservados.",
    footer_admin: "Área do Ateliê",
    btn_lang: "EN",
  },
  en: {
    skip_link: "Skip to works",
    nav_works: "Works",
    nav_studio: "The Studio",
    nav_services: "Services",
    nav_recognition: "Recognition",
    nav_contact: "Contact",
    hero_eyebrow: "Divinópolis — Juiz de Fora — Brazil",
    hero_title:
      "Three decades sculpting<br /><em>light, matter, and permanence.</em>",
    hero_caption:
      "Signature architecture between the silence of form and the vitality of those who inhabit it.",
    hero_scroll: "Begin the journey",
    sec1_eyebrow: "Essence",
    sec1_quote:
      "We believe in quiet architecture, where natural stone, timber, and afternoon light shape shelters that age with dignity and meaning.",
    sec2_eyebrow: "Selected Archive",
    sec2_title: "Works & Projects",
    filter_all: "All",
    filter_res: "Residential",
    filter_com: "Commercial & Developers",
    sec3_eyebrow: "The Studio",
    sec3_title: "Mineiro heritage with a contemporary gaze.",
    sec3_lead:
      "Founded by architect Miriam Sena over 30 years ago, Sena Arquitetos Associados combines technical rigor, material sensitivity, and close collaboration across residential, commercial, and interior projects nationwide.",
    role_founder: "Founding Architect",
    role_arch: "Architect",
    role_team: "Management & Architecture",
    sec4_eyebrow: "Disciplines",
    sec4_title: "Scope of Work",
    srv1_title: "Land Feasibility",
    srv1_desc:
      "Technical and zoning studies tailored for investors, builders, and real estate developers.",
    srv2_title: "Site Selection",
    srv2_desc:
      "Pre-purchase architectural consulting evaluating sunlight, topography, ventilation, and urban context.",
    srv3_title: "Executive Architectural Design",
    srv3_desc:
      "Complete floor plans, massing, materials, and technical coordination for precise construction.",
    srv4_title: "Legal Approval Design",
    srv4_desc:
      "Technical compliance and permitting before city halls, regulatory bodies, and health authorities.",
    srv5_title: "Interior Design",
    srv5_desc:
      "Bespoke millwork, architectural lighting, furniture curation, and natural finishes.",
    srv6_title: "Construction Supervision",
    srv6_desc:
      "Site visits and aesthetic direction ensuring absolute fidelity to the design throughout the build.",
    sec5_eyebrow: "History",
    sec5_title: "Recognition & Publications",
    rec1_title: "Minas Gerais Architecture Yearbook — Residential Highlight",
    rec2_title: "Casa & Contemporaneidade Exhibition",
    rec3_title: "30-Year Tribute to Regional Architecture",
    sec6_eyebrow: "Inquiries",
    sec6_title: "Start a conversation.",
    addr_div: STUDIO_LOCATIONS.divinopolis.en,
    form_name: "Name",
    form_email: "Email",
    form_msg: "About your project",
    form_submit: "Send message",
    form_wa: "Continue on WhatsApp",
    footer_note:
      "Sena Arquitetos Associados — Over 30 years of architecture and interior design.",
    footer_loc: "Divinópolis • Juiz de Fora • Nationwide",
    footer_copy: "© 2026 All rights reserved.",
    footer_admin: "Studio Area",
    btn_lang: "PT",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const portfolioGrid = document.getElementById("portfolioGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const exhibitionView = document.getElementById("exhibitionView");
  const projectDetailView = document.getElementById("projectDetailView");
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");

  let activeFilter = "all";
  let activeCity = "divinopolis";

  // Helper para renderizar imagem ou vídeo
  function renderMediaElement(mediaType, src, alt, loading = "lazy") {
    if (mediaType === "video") {
      return `<video src="${src}" muted loop playsinline preload="metadata" onmouseover="this.play()" onmouseout="this.pause()" style="width:100%; height:100%; object-fit:cover; display:block;"></video>`;
    }
    return `<img src="${src}" alt="${alt}" loading="${loading}" style="width:100%; height:100%; object-fit:cover; display:block;" />`;
  }

  // 1. Renderizar Grade de Projetos
  function renderPortfolio(filter = activeFilter) {
    activeFilter = filter;
    const filtered =
      filter === "all"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === filter);

    portfolioGrid.innerHTML = filtered
      .map(
        (project, idx) => `
      <article class="project-card reveal-step" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Explorar obra ${project.title}">
        <div class="project-frame">
          ${renderMediaElement(
            project.mediaType || "imagem",
            project.cover,
            `${project.title} — ${project.categoryLabel} em ${project.location}`,
            idx === 0 ? "eager" : "lazy",
          )}
        </div>
        <div class="project-meta-row">
          <h3 class="project-card-title">${project.title}</h3>
          <span class="project-card-loc">${project.categoryLabel} &bull; ${project.location}</span>
        </div>
      </article>
    `,
      )
      .join("");

    observeReveals();
    attachProjectListeners();
  }

  // 2. Abrir Página Individual da Obra
  function openProjectDetail(projectId) {
    const index = PROJECTS_DATA.findIndex((p) => p.id === projectId);
    if (index === -1) return;

    const project = PROJECTS_DATA[index];
    const prevProject =
      PROJECTS_DATA[(index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
    const nextProject = PROJECTS_DATA[(index + 1) % PROJECTS_DATA.length];

    projectDetailView.innerHTML = `
      <div class="detail-topbar">
        <div class="container">
          <button type="button" class="back-to-gallery" id="backToGalleryBtn">
            &larr; Voltar para a galeria de obras
          </button>
        </div>
      </div>

      <header class="detail-hero-header container">
        <span class="eyebrow">${project.categoryLabel} &mdash; ${project.location}</span>
        <h1 class="detail-title">${project.title}</h1>

        <div class="detail-summary-grid">
          <p class="detail-narrative">${project.narrative}</p>
          <dl class="ficha-tecnica">
            <div class="ficha-item">
              <dt>Localização</dt>
              <dd>${project.location}</dd>
            </div>
            <div class="ficha-item">
              <dt>Ano</dt>
              <dd>${project.year}</dd>
            </div>
            <div class="ficha-item">
              <dt>Área Construída</dt>
              <dd>${project.area}</dd>
            </div>
            <div class="ficha-item">
              <dt>Tipologia</dt>
              <dd>${project.typology}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section class="detail-sequence container" aria-label="Sequência fotográfica da obra">
        ${project.gallery
          .map((item) => {
            const isVideo =
              item.type === "video" || project.mediaType === "video";
            return `
          <figure class="detail-photo-frame reveal-step" ${!isVideo ? `data-zoom-src="${item.src}" data-zoom-caption="${project.title} — ${item.caption}"` : ""}>
            ${
              isVideo
                ? `<video src="${item.src}" controls playsinline style="width:100%; max-height:80vh; display:block; background:#141312;"></video>`
                : `<img src="${item.src}" alt="${project.title} — ${item.caption}" loading="lazy" />`
            }
            <figcaption class="detail-photo-caption">
              <span>${item.caption}</span>
              ${!isVideo ? `<span>Ampliar +</span>` : `<span>Vídeo da Obra</span>`}
            </figcaption>
          </figure>
        `;
          })
          .join("")}
      </section>

      <nav class="project-pagination" aria-label="Navegação entre obras">
        <div class="container" style="display:flex; justify-content:space-between; align-items:center; width:100%;">
          <button type="button" class="page-nav-btn prev" data-nav-project="${prevProject.id}">
            <span class="page-nav-label">&larr; Obra Anterior</span>
            <span class="page-nav-title">${prevProject.title}</span>
          </button>

          <button type="button" class="page-nav-btn next" data-nav-project="${nextProject.id}">
            <span class="page-nav-label">Próxima Obra &rarr;</span>
            <span class="page-nav-title">${nextProject.title}</span>
          </button>
        </div>
      </nav>
    `;

    exhibitionView.hidden = true;
    projectDetailView.hidden = false;
    siteHeader.classList.add("light-mode");
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", `#obra/${project.id}`);

    observeReveals();

    document
      .getElementById("backToGalleryBtn")
      .addEventListener("click", () => closeProjectDetail("obras"));

    projectDetailView.querySelectorAll("[data-nav-project]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openProjectDetail(btn.dataset.navProject),
      );
    });

    projectDetailView.querySelectorAll("[data-zoom-src]").forEach((frame) => {
      frame.addEventListener("click", () => {
        openLightbox(frame.dataset.zoomSrc, frame.dataset.zoomCaption);
      });
    });
  }

  function closeProjectDetail(targetHash = "") {
    projectDetailView.hidden = true;
    exhibitionView.hidden = false;
    siteHeader.classList.remove("light-mode");
    updateHeaderOnScroll();

    if (targetHash) {
      const targetEl = document.getElementById(targetHash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", `#${targetHash}`);
      }
    }
  }

  function attachProjectListeners() {
    document.querySelectorAll(".project-card").forEach((card) => {
      const id = card.dataset.projectId;
      card.addEventListener("click", () => openProjectDetail(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectDetail(id);
        }
      });
    });
  }

  // 3. Filtros
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderPortfolio(btn.dataset.filter);
    });
  });

  // 4. Drawer Mobile
  document
    .querySelectorAll(".nav-link, .mobile-link, .brand")
    .forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          const targetId = href.slice(1);
          if (!projectDetailView.hidden) {
            e.preventDefault();
            closeProjectDetail(targetId);
          }
        }
        if (mobileDrawer.classList.contains("open")) {
          toggleMobileMenu(false);
        }
      });
    });

  function toggleMobileMenu(forceState) {
    const isOpen =
      typeof forceState === "boolean"
        ? forceState
        : !mobileDrawer.classList.contains("open");
    mobileDrawer.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  menuToggle.addEventListener("click", () => toggleMobileMenu());

  // 5. Cabeçalho ao Scroll
  function updateHeaderOnScroll() {
    if (!projectDetailView.hidden || window.scrollY > 60) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

  // 6. Reveal
  function observeReveals() {
    const elements = document.querySelectorAll(".reveal-step:not(.is-visible)");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    elements.forEach((el) => observer.observe(el));
  }

  // 7. Lightbox
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightboxModal.hidden) closeLightbox();
  });

  // 8. Sedes
  const studioTabs = document.querySelectorAll(".studio-tab");
  const studioAddress = document.getElementById("studioAddress");
  const studioMap = document.getElementById("studioMap");

  studioTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      studioTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeCity = tab.dataset.city;

      const lang = localStorage.getItem("sena_lang") || "pt";
      const data = STUDIO_LOCATIONS[activeCity];
      if (data) {
        studioAddress.textContent = data[lang] || data.pt;
        studioMap.src = data.mapUrl;
      }
    });
  });

  // 9. Formulário & WhatsApp
  const contactForm = document.getElementById("contactForm");
  const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");
  const formFeedback = document.getElementById("formFeedback");

  function buildWhatsAppUrl() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const text = [
      "Olá, Sena Arquitetos Associados.",
      nome ? `Nome: ${nome}` : "",
      email ? `E-mail: ${email}` : "",
      whatsapp ? `WhatsApp: ${whatsapp}` : "",
      mensagem ? `Sobre o projeto: ${mensagem}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/5537988511549?text=${encodeURIComponent(text)}`;
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      formFeedback.textContent =
        "Por favor, preencha os campos essenciais para iniciarmos o diálogo.";
      contactForm.reportValidity();
      return;
    }
    formFeedback.textContent =
      'Mensagem registrada com sucesso. Nossa equipe retornará em breve — ou clique em "Continuar no WhatsApp".';
    contactForm.reset();
  });

  sendWhatsappBtn.addEventListener("click", () => {
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
  });

  // 10. Carregar Obras Publicadas no Painel Admin (Supabase)
  async function carregarNovosProjetos() {
    if (!supabasePublic) return;

    const { data, error } = await supabasePublic
      .from("projetos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return;

    const projetosFormatados = data.map((item) => {
      const catNormalizada = item.categoria
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      const filtroSlug = catNormalizada.includes("comercial")
        ? "comercial"
        : "residencial";

      return {
        id: `obra-${item.id}`,
        title: item.titulo,
        category: filtroSlug,
        categoryLabel: item.categoria,
        location: item.localizacao,
        year: new Date(item.created_at).getFullYear().toString(),
        area: "Projeto Autoral",
        typology: item.categoria,
        mediaType: item.tipo_midia,
        cover: item.midia_url,
        narrative:
          item.descricao && item.descricao.trim() !== ""
            ? item.descricao.trim()
            : `Projeto ${item.categoria.toLowerCase()} desenvolvido por Sena Arquitetos Associados em ${item.localizacao}, equilibrando materialidade natural, proporção e conforto sensorial.`,
        gallery: [
          {
            src: item.midia_url,
            type: item.tipo_midia,
            caption: `01 / ${item.titulo} — ${item.localizacao}`,
          },
        ],
      };
    });

    PROJECTS_DATA = [...projetosFormatados, ...STATIC_PROJECTS_DATA];
    renderPortfolio(activeFilter);

    if (window.location.hash.startsWith("#obra/")) {
      openProjectDetail(window.location.hash.replace("#obra/", ""));
    }
  }

  // 11. Tema Claro / Escuro (Persistente)
  const themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sena_theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro",
      );
    }
  }

  const savedTheme =
    localStorage.getItem("sena_theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // 12. Idioma PT / EN (Persistente)
  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.pt;
    document.documentElement.setAttribute(
      "lang",
      lang === "en" ? "en" : "pt-BR",
    );
    localStorage.setItem("sena_lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    const locData = STUDIO_LOCATIONS[activeCity];
    if (locData && studioAddress) {
      studioAddress.textContent = locData[lang] || locData.pt;
    }

    if (langToggle) {
      langToggle.textContent = dict.btn_lang;
      langToggle.setAttribute(
        "aria-label",
        lang === "en"
          ? "Mudar idioma para Português"
          : "Switch language to English",
      );
    }
  }

  const savedLang = localStorage.getItem("sena_lang") || "pt";
  applyLanguage(savedLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const current = localStorage.getItem("sena_lang") || "pt";
      applyLanguage(current === "pt" ? "en" : "pt");
    });
  }

  // Inicialização
  renderPortfolio("all");
  updateHeaderOnScroll();
  carregarNovosProjetos();

  if (window.location.hash.startsWith("#obra/")) {
    openProjectDetail(window.location.hash.replace("#obra/", ""));
  }
});