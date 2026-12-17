import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  CircleDot,
  Code2,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

const email = "miranda_erica@yahoo.com.br";
const linkedin = "https://www.linkedin.com/in/ericamiranda1";

const expertise = [
  {
    number: "01",
    title: "Engenharia de IA",
    description:
      "LLMs, agentes, Skills, RAG e observabilidade em estudo e aplicação, sempre conectados a critérios de avaliação e uso real.",
    tags: ["LLMs", "Agents", "RAG", "Evaluation"],
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Dados que sustentam decisões",
    description:
      "Pipelines, ETLs, qualidade, governança e linhagem para transformar dados em uma base confiável para produtos inteligentes.",
    tags: ["Python", "SQL", "ETL", "Data Quality"],
    icon: Database,
  },
  {
    number: "03",
    title: "Arquitetura que pode evoluir",
    description:
      "Soluções integradas, padrões compartilhados e escolhas técnicas pensadas para manutenção, escala e continuidade.",
    tags: ["Medallion", "APIs", "Kubernetes", "Git"],
    icon: Layers3,
  },
];

const projects = [
  {
    index: "A / 01",
    eyebrow: "Dados & arquitetura",
    title: "Arquitetura Medalhão",
    description:
      "Concepção e implementação das camadas Bronze, Silver e Gold, com migração integral e descontinuação da arquitetura anterior.",
    detail: "Bronze → Silver → Gold",
    icon: Layers3,
    accent: "terra",
  },
  {
    index: "A / 02",
    eyebrow: "Engenharia de software",
    title: "Framework Python para ETLs",
    description:
      "Framework adotado como padrão da equipe para reduzir repetição, organizar decisões recorrentes e acelerar a construção de pipelines.",
    detail: "Padrão compartilhado",
    icon: Braces,
    accent: "dark",
  },
  {
    index: "A / 03",
    eyebrow: "IA aplicada",
    title: "IA para processos logísticos",
    description:
      "Projeto final da pós-graduação com engenharia de dados, modelagem preditiva e uma arquitetura escalável para apoio à decisão.",
    detail: "Dados + previsão + produção",
    icon: Activity,
    accent: "green",
  },
  {
    index: "A / 04",
    eyebrow: "IA generativa",
    title: "Agentes e Skills",
    description:
      "Exploração de agentes baseados em LLMs para orientar desenvolvimento, manutenção e análise de pipelines com contexto e limites.",
    detail: "Contexto → ferramenta → avaliação",
    icon: GitBranch,
    accent: "soft",
  },
];

const timeline = [
  {
    year: "2000—2004",
    title: "Os primeiros sistemas",
    text: "Desenvolvimento e manutenção de sistemas corporativos, rotinas de negócio e integrações com bancos de dados.",
    tag: "software",
  },
  {
    year: "2005—2011",
    title: "Arquitetura e escala",
    text: "Projetos Java corporativos em contextos de alto volume, integrações heterogêneas, padrões de projeto e liderança técnica.",
    tag: "arquitetura",
  },
  {
    year: "2011—2024",
    title: "Pausa com propósito",
    text: "Dedicação à maternidade e desenvolvimento de competências em planejamento, priorização, negociação e resolução de problemas.",
    tag: "vida",
  },
  {
    year: "2024—agora",
    title: "Dados como base",
    text: "Engenharia e arquitetura de dados, pipelines, qualidade, integrações, Kubernetes e liderança técnica na Vivo.",
    tag: "dados",
  },
  {
    year: "2025—agora",
    title: "A próxima camada",
    text: "Pós-graduação em Engenharia de Inteligência Artificial e aprofundamento em IA generativa, LLMs, agentes e RAG.",
    tag: "IA",
  },
];

const insights = [
  {
    title: "IA em produção começa antes do modelo",
    category: "fundamentos",
    number: "01",
    text: "Dados bem tratados, contratos, observabilidade e critérios de avaliação são parte do produto, não uma etapa posterior.",
  },
  {
    title: "RAG começa antes da recuperação",
    category: "IA generativa",
    number: "02",
    text: "A qualidade da resposta depende da base: documentos, chunking, metadados, versões, permissões e relevância.",
  },
  {
    title: "Um agente não é só um chatbot maior",
    category: "IA generativa",
    number: "03",
    text: "Agentes precisam receber contexto, usar ferramentas com controle, registrar o que fizeram e ter um critério de sucesso.",
  },
  {
    title: "Qualidade não pode ser a última etapa",
    category: "dados",
    number: "04",
    text: "Gate de qualidade e validações no fluxo reduzem erros, retrabalho e a distância entre entrega e confiança.",
  },
  {
    title: "Um framework deve tornar o trabalho previsível",
    category: "engenharia",
    number: "05",
    text: "Padrões internos são valiosos quando respondem às decisões repetidas que a equipe enfrenta todos os dias.",
  },
  {
    title: "Uma carreira também pode ganhar camadas",
    category: "trajetória",
    number: "06",
    text: "A pausa profissional não apaga a experiência anterior. Ela pode ampliar a forma de priorizar, colaborar e decidir.",
  },
];

const filters = ["todos", "IA generativa", "dados", "engenharia", "fundamentos", "trajetória"];

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label">// {children}</p>;
}

function ScrollLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <a href={href} onClick={onClick} className="nav-link">
      {children}
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("todos");
  const [copied, setCopied] = useState(false);

  const visibleInsights = useMemo(
    () => activeFilter === "todos" ? insights : insights.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Voltar ao início">
            <span className="wordmark-mark"><span>E</span><span>M</span></span>
            <span className="wordmark-name">Érica Miranda</span>
          </a>

          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            <ScrollLink href="#sobre" onClick={closeMenu}>Sobre</ScrollLink>
            <ScrollLink href="#experiencia" onClick={closeMenu}>Experiência</ScrollLink>
            <ScrollLink href="#projetos" onClick={closeMenu}>Projetos</ScrollLink>
            <ScrollLink href="#aprendizados" onClick={closeMenu}>Aprendizados</ScrollLink>
            <a className="nav-cta" href="#contato" onClick={closeMenu}>Vamos conversar <ArrowUpRight size={15} /></a>
          </nav>

          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> aberta a oportunidades em Engenharia de IA</div>
            <p className="hero-kicker">engenharia de dados <span>/</span> arquitetura <span>/</span> IA aplicada</p>
            <h1>IA em produção começa <em>antes</em> do modelo.</h1>
            <p className="hero-intro">Sou Érica Miranda. Engenheira de software e dados, com experiência em arquitetura, qualidade e liderança técnica. Estou direcionando essa base para construir soluções de IA úteis, integráveis e sustentáveis.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contato">Conheça meu trabalho <ArrowRight size={17} /></a>
              <a className="button button-secondary" href="/CV_Erica_Miranda_PT.pdf" download>Baixar currículo <Download size={16} /></a>
            </div>
            <div className="hero-meta">
              <span>Lisboa, Portugal</span>
              <span className="meta-divider" />
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={13} /></a>
            </div>
          </div>

          <div className="signal-card" aria-label="Painel de foco profissional">
            <div className="signal-top"><span>signal / 2026</span><span className="signal-status"><span className="pulse-dot" /> online</span></div>
            <div className="signal-grid" />
            <div className="signal-orbit orbit-one" />
            <div className="signal-orbit orbit-two" />
            <div className="signal-center"><span>EM</span><small>AI</small></div>
            <div className="signal-node node-one"><span /> dados</div>
            <div className="signal-node node-two"><span /> arquitetura</div>
            <div className="signal-node node-three"><span /> avaliação</div>
            <div className="signal-footer"><span>focus</span><strong>construir o caminho completo</strong><span className="signal-arrow">↗</span></div>
          </div>
        </section>

        <div className="proof-strip">
          <div className="section-wrap proof-inner">
            <span className="proof-lead">uma base construída em</span>
            <span>software corporativo</span><span className="proof-mark">✦</span>
            <span>engenharia de dados</span><span className="proof-mark">✦</span>
            <span>liderança técnica</span><span className="proof-mark">✦</span>
            <span>inteligência artificial</span>
          </div>
        </div>

        <section id="sobre" className="section-wrap about-section section-pad">
          <div className="section-rail"><span>01</span><span className="rail-line" /><span>sobre</span></div>
          <div className="about-layout">
            <div className="about-heading">
              <SectionLabel>uma trajetória em camadas</SectionLabel>
              <h2>Não estou começando de novo. Estou <em>conectando</em> experiências.</h2>
            </div>
            <div className="about-body">
              <p className="lead-paragraph">Minha carreira começou no desenvolvimento de sistemas. Passou por integrações, arquitetura de software, qualidade e liderança técnica. Hoje, trabalho com engenharia e arquitetura de dados e direciono meu próximo passo para a Engenharia de IA.</p>
              <p>O fio condutor sempre foi o mesmo: entender um problema, construir uma solução que funcione e criar condições para que ela continue funcionando quando o contexto muda.</p>
              <div className="about-note"><span className="note-mark">“</span><p>Modelos são parte da solução. Eles não substituem engenharia.</p></div>
            </div>
          </div>
        </section>

        <section id="experiencia" className="section-wrap experience-section section-pad section-dark">
          <div className="dark-header">
            <div><SectionLabel>o que eu trago</SectionLabel><h2>Competência técnica com visão de sistema.</h2></div>
            <span className="dark-index">/ 03 áreas de foco</span>
          </div>
          <div className="expertise-grid">
            {expertise.map((item) => {
              const Icon = item.icon;
              return <article className="expertise-card" key={item.number}><div className="card-topline"><span>{item.number}</span><Icon size={21} strokeWidth={1.6} /></div><h3>{item.title}</h3><p>{item.description}</p><div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>;
            })}
          </div>
        </section>

        <section id="projetos" className="section-wrap projects-section section-pad">
          <div className="section-heading-row"><div><SectionLabel>projetos & estudos</SectionLabel><h2>Ideias que viram <em>estrutura.</em></h2></div><p className="heading-aside">Alguns dos problemas que venho transformando em arquitetura, padrões e experimentos aplicáveis.</p></div>
          <div className="projects-grid">
            {projects.map((project) => { const Icon = project.icon; return <article className={`project-card ${project.accent}`} key={project.index}><div className="project-card-head"><span>{project.index}</span><Icon size={20} /></div><p className="project-eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-detail"><span>{project.detail}</span><ArrowUpRight size={15} /></div></article>; })}
          </div>
        </section>

        <section className="principles-section section-dark">
          <div className="section-wrap principles-inner">
            <div className="principles-statement"><SectionLabel>minha visão</SectionLabel><h2>Uma solução de IA só está pronta quando pode ser <em>usada, medida e mantida.</em></h2></div>
            <div className="principles-list"><div className="principle"><span>01</span><div><strong>Dados confiáveis</strong><p>Origem, qualidade e contexto fazem parte do produto.</p></div></div><div className="principle"><span>02</span><div><strong>Avaliação contínua</strong><p>O que não tem critério de sucesso não tem como evoluir.</p></div></div><div className="principle"><span>03</span><div><strong>Observabilidade</strong><p>Decisões precisam deixar rastros que a equipe consiga entender.</p></div></div><div className="principle"><span>04</span><div><strong>Manutenção</strong><p>Arquitetura boa é aquela que continua cabendo na realidade.</p></div></div></div>
          </div>
        </section>

        <section className="section-wrap journey-section section-pad">
          <div className="section-heading-row journey-heading"><div><SectionLabel>linha do tempo</SectionLabel><h2>Uma carreira que ganhou novas <em>camadas.</em></h2></div><p className="heading-aside">Cada fase trouxe uma lente diferente para olhar problemas complexos.</p></div>
          <div className="timeline">{timeline.map((item, index) => <div className="timeline-item" key={item.year}><div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span><span className="timeline-dot" /></div><div className="timeline-content"><span className="timeline-year">{item.year}</span><h3>{item.title}</h3><p>{item.text}</p><span className={`timeline-tag ${item.tag}`}>{item.tag}</span></div></div>)}</div>
        </section>

        <section id="aprendizados" className="section-wrap insights-section section-pad">
          <div className="section-heading-row"><div><SectionLabel>anotações de percurso</SectionLabel><h2>O que estou pensando <em>em voz alta.</em></h2></div><a className="text-link" href={linkedin} target="_blank" rel="noreferrer">Acompanhar no LinkedIn <ArrowUpRight size={16} /></a></div>
          <div className="filter-row" role="tablist" aria-label="Filtrar aprendizados">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter-button active" : "filter-button"} type="button" role="tab" aria-selected={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
          <div className="insights-list">{visibleInsights.map((item) => <article className="insight-row" key={item.number}><span className="insight-number">{item.number}</span><div className="insight-main"><span className="insight-category">{item.category}</span><h3>{item.title}</h3></div><p>{item.text}</p><ArrowUpRight className="insight-arrow" size={18} /></article>)}</div>
        </section>

        <section className="section-wrap education-section section-pad"><div className="education-card"><div className="education-mark"><Sparkles size={27} /></div><div className="education-copy"><SectionLabel>formação em movimento</SectionLabel><h2>Pós-graduação em Engenharia de Inteligência Artificial</h2><p>Faculdade Facint · 2025—2026</p></div><div className="education-project"><span>projeto final</span><strong>IA aplicada à otimização de processos logísticos</strong><small>engenharia de dados · modelagem preditiva · arquitetura escalável</small></div></div></section>

        <section id="contato" className="contact-section section-dark"><div className="section-wrap contact-inner"><div className="contact-kicker"><span className="pulse-dot" /> próxima conversa</div><h2>Vamos conversar sobre o problema por trás da tecnologia?</h2><p>Estou aberta a oportunidades em Engenharia de IA, colaborações e trocas com pessoas que também estão construindo essa ponte entre dados e inteligência.</p><div className="contact-actions"><button className="button button-light" type="button" onClick={copyEmail}>{copied ? <>E-mail copiado <Check size={16} /></> : <>Copiar meu e-mail <Mail size={16} /></>}</button><a className="button button-outline-light" href={linkedin} target="_blank" rel="noreferrer">Abrir LinkedIn <Linkedin size={16} /></a></div><div className="contact-email"><Mail size={15} /> {email}</div></div></section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="wordmark" href="#top"><span className="wordmark-mark"><span>E</span><span>M</span></span><span className="wordmark-name">Érica Miranda</span></a><span>engenharia de dados <span className="footer-slash">/</span> IA aplicada</span><span>© 2026</span></div></footer>
      <button className="back-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Voltar ao topo"><ChevronDown size={17} /></button>
    </div>
  );
}
