import { useEffect, useRef } from "react";

const WA =
  "https://wa.me/5524998351032?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20seus%20trabalhos%20para%20campanhas%20eleitorais.";

// ─── FOTOS: salve cada arquivo na pasta /public/fotos/ ──────────────────────
// julio-lopes.jpg    → foto do homem mais velho (terno, sorrindo)
// rosi-silva.jpg     → foto da mulher (blusa branca)
// julinho-avelino.jpg→ foto do jovem com jaleco Universidade de Vassouras
// ─────────────────────────────────────────────────────────────────────────────

function TrustCard({
  photo,
  name,
  role,
  city,
  fallback,
  delay = 0,
}: {
  photo: string;
  name: string;
  role: string;
  city: string;
  fallback: string;
  delay?: number;
}) {
  return (
    <div className={`trust-card fade-in${delay ? ` fd-${delay}` : ""}`}>
      <div className="avatar">
        <img
          src={photo}
          alt={name}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
            const fb = e.currentTarget.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
        <div className="avatar-fb" style={{ display: "none" }}>
          {fallback}
        </div>
      </div>
      <h3>{name}</h3>
      <p className="role">{role}</p>
      <span className="city-tag">{city}</span>
    </div>
  );
}

export default function PoliticalPortfolio() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".fade-in").forEach((el) => io.observe(el));
    const onScroll = () => {
      if (navRef.current)
        navRef.current.style.boxShadow =
          window.scrollY > 60 ? "0 4px 24px rgba(0,0,0,.4)" : "none";
    };
    window.addEventListener("scroll", onScroll);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const toggle = () => document.getElementById("nl")?.classList.toggle("open");
  const close  = () => document.getElementById("nl")?.classList.remove("open");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --dk:#0A1628;--mid:#162544;--g:#C8A84E;--gl:#e0c070;
          --w:#fff;--gr:#a8b4c4;--sp:96px 24px;
        }
        html{scroll-behavior:smooth}
        body{font-family:'Roboto',sans-serif;background:var(--dk);color:var(--w);line-height:1.6;overflow-x:hidden}

        /* NAV */
        nav{position:fixed;top:0;left:0;right:0;z-index:1000;height:68px;
          background:rgba(10,22,40,.96);backdrop-filter:blur(12px);
          border-bottom:1px solid rgba(200,168,78,.15);
          display:flex;align-items:center;justify-content:space-between;padding:0 24px}
        .logo{text-decoration:none;font-size:1rem;font-weight:700;color:var(--w)}
        .logo strong{color:var(--g)}
        .nl{display:flex;align-items:center;gap:28px;list-style:none}
        .nl a{color:var(--gr);text-decoration:none;font-size:.875rem;font-weight:500;transition:color .2s}
        .nl a:hover{color:var(--w)}
        .nl .cta{background:var(--g)!important;color:var(--dk)!important;padding:10px 20px;
          border-radius:6px;font-weight:700!important;font-size:.85rem!important;transition:background .2s!important}
        .nl .cta:hover{background:var(--gl)!important}
        .hbg{display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:4px}
        .hbg span{width:22px;height:2px;background:var(--w);border-radius:2px;display:block}

        /* HERO */
        .hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;
          justify-content:center;text-align:center;padding:120px 24px 80px;
          background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(200,168,78,.1) 0%,transparent 70%),
            linear-gradient(180deg,var(--dk) 0%,var(--mid) 100%)}
        .badge{display:inline-flex;align-items:center;gap:8px;background:rgba(200,168,78,.12);
          border:1px solid rgba(200,168,78,.35);color:var(--g);padding:8px 18px;border-radius:100px;
          font-size:.8rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;margin-bottom:28px}
        .hero h1{font-family:'Paralucent',sans-serif;font-size:clamp(2.2rem,5vw,3.8rem);
          font-weight:700;line-height:1.18;max-width:860px;margin-bottom:24px}
        .hero h1 em{color:var(--g);font-style:italic}
        .hero p{font-size:clamp(1rem,2vw,1.15rem);color:var(--gr);max-width:640px;margin-bottom:40px;line-height:1.75}
        .actions{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}

        /* BTNS */
        .btn{display:inline-flex;align-items:center;gap:10px;padding:16px 32px;
          border-radius:8px;font-weight:700;font-size:1rem;text-decoration:none;transition:all .2s}
        .btn-gold{background:var(--g);color:var(--dk);box-shadow:0 4px 20px rgba(200,168,78,.3)}
        .btn-gold:hover{background:var(--gl);transform:translateY(-2px);box-shadow:0 8px 32px rgba(200,168,78,.45)}
        .btn-outline{background:transparent;color:var(--g);border:1.5px solid rgba(200,168,78,.5)}
        .btn-outline:hover{background:rgba(200,168,78,.08);border-color:var(--g)}

        /* STATS */
        .stats{background:var(--mid);border-top:1px solid rgba(200,168,78,.15);border-bottom:1px solid rgba(200,168,78,.15)}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);max-width:1100px;margin:0 auto}
        .stat{padding:32px 24px;text-align:center;border-right:1px solid rgba(200,168,78,.12)}
        .stat:last-child{border-right:none}
        .stat-v{font-family:'Paralucent',sans-serif;font-size:clamp(2rem,3.5vw,2.8rem);
          font-weight:700;color:var(--g);line-height:1;margin-bottom:8px}
        .stat-l{font-size:.82rem;color:var(--gr);font-weight:500}

        /* SECTION */
        section{padding:var(--sp)}
        .inner{max-width:1100px;margin:0 auto}
        .stag{display:inline-block;background:rgba(200,168,78,.1);border:1px solid rgba(200,168,78,.25);
          color:var(--g);padding:5px 14px;border-radius:100px;font-size:.75rem;font-weight:600;
          letter-spacing:.08em;text-transform:uppercase;margin-bottom:16px}
        .stitle{font-family:'Paralucent',sans-serif;font-size:clamp(1.8rem,3.5vw,2.8rem);
          font-weight:700;line-height:1.2;margin-bottom:20px}
        .stitle em{color:var(--g);font-style:italic}
        .slead{font-size:clamp(1rem,1.8vw,1.1rem);color:var(--gr);line-height:1.8;max-width:680px}

        /* TRUST CARDS */
        #cases{background:var(--dk)}
        .trust-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:48px}
        .trust-card{background:var(--mid);border:1px solid rgba(200,168,78,.12);border-radius:16px;
          padding:36px 20px;text-align:center;transition:border-color .25s,transform .25s,box-shadow .25s;
          position:relative;overflow:hidden}
        .trust-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--g)}
        .trust-card:hover{border-color:rgba(200,168,78,.4);transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,.3)}
        .avatar{width:96px;height:96px;border-radius:50%;overflow:hidden;margin:0 auto 18px;
          border:2.5px solid rgba(200,168,78,.35);background:rgba(200,168,78,.08)}
        .avatar img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
        .avatar-fb{width:100%;height:100%;display:flex;align-items:center;justify-content:center;
          font-family:'Paralucent',sans-serif;font-size:1.7rem;font-weight:700;color:var(--g)}
        .trust-card h3{font-size:1.05rem;font-weight:700;color:var(--w);margin-bottom:6px}
        .role{font-size:.82rem;color:var(--g);font-weight:600;margin-bottom:12px;line-height:1.4}
        .city-tag{display:inline-block;background:rgba(200,168,78,.08);border:1px solid rgba(200,168,78,.2);
          color:var(--gr);padding:4px 12px;border-radius:100px;font-size:.75rem;font-weight:500}

        /* LOGO CARD (sem foto, só logo) */
        .logo-card{background:var(--mid);border:1px solid rgba(200,168,78,.12);border-radius:16px;
          padding:36px 20px;text-align:center;transition:border-color .25s,transform .25s,box-shadow .25s;
          position:relative;overflow:hidden}
        .logo-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--g)}
        .logo-card:hover{border-color:rgba(200,168,78,.4);transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,.3)}
        .logo-wrap{width:96px;height:96px;border-radius:50%;overflow:hidden;margin:0 auto 18px;
          border:2.5px solid rgba(200,168,78,.35);background:#fff;
          display:flex;align-items:center;justify-content:center}
        .logo-wrap img{width:80%;height:80%;object-fit:contain;display:block}
        .logo-card h3{font-size:1.05rem;font-weight:700;color:var(--w);margin-bottom:6px}

        /* SERVICES */
        #servicos{background:var(--mid)}
        .sv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:24px;margin-top:48px}
        .sv-card{background:var(--dk);border:1px solid rgba(200,168,78,.1);border-radius:12px;padding:28px;
          transition:border-color .25s,transform .25s,box-shadow .25s}
        .sv-card:hover{border-color:rgba(200,168,78,.4);transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,.3)}
        .sv-icon{display:none}
        .sv-card h3{font-size:1.05rem;font-weight:700;margin-bottom:10px;color:var(--w)}
        .sv-card p{font-size:.88rem;color:var(--gr);line-height:1.75;margin-bottom:16px}
        .sv-res{display:flex;align-items:flex-start;gap:8px;background:rgba(200,168,78,.07);
          border-radius:6px;padding:10px 14px;font-size:.82rem;color:var(--gl);font-weight:500}
        .sv-res::before{content:'\\2192';flex-shrink:0}

        /* PROCESS */
        #processo{background:var(--dk)}
        .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:32px;margin-top:56px;position:relative}
        .steps::before{content:'';position:absolute;top:36px;left:calc(12.5% + 20px);
          right:calc(12.5% + 20px);height:1px;background:linear-gradient(90deg,var(--g),rgba(200,168,78,.3))}
        .step{text-align:center;position:relative}
        .step-n{width:72px;height:72px;border-radius:50%;background:var(--mid);border:2px solid var(--g);
          display:flex;align-items:center;justify-content:center;font-family:'Paralucent',sans-serif;
          font-size:1.6rem;font-weight:700;color:var(--g);margin:0 auto 20px;position:relative;z-index:1}
        .step h4{font-size:.95rem;font-weight:700;margin-bottom:8px;color:var(--w)}
        .step p{font-size:.84rem;color:var(--gr);line-height:1.65}

        /* DIFF */
        #diferenciais{background:var(--mid)}
        .diff-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:48px}
        .diff{display:flex;align-items:flex-start;gap:14px;padding:20px;background:var(--dk);
          border-radius:10px;border:1px solid rgba(200,168,78,.1);transition:border-color .2s}
        .diff:hover{border-color:rgba(200,168,78,.3)}
        .dck{width:28px;height:28px;border-radius:50%;background:rgba(200,168,78,.15);
          display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:.9rem;margin-top:2px}
        .diff p{font-size:.9rem;color:var(--gr);line-height:1.6}
        .diff p strong{color:var(--w);font-weight:600;display:block;margin-bottom:2px}

        /* CTA */
        #cta{background:linear-gradient(135deg,#0A1628 0%,#162544 50%,#0A1628 100%);
          text-align:center;padding:100px 24px;position:relative;overflow:hidden}
        #cta::before{content:'';position:absolute;inset:0;
          background:radial-gradient(ellipse 70% 60% at 50% 50%,rgba(200,168,78,.08) 0%,transparent 70%);
          pointer-events:none}
        .cta-inner{position:relative;max-width:700px;margin:0 auto}
        #cta h2{font-family:'Paralucent',sans-serif;font-size:clamp(2rem,4vw,3rem);
          font-weight:700;margin-bottom:16px;line-height:1.2}
        #cta h2 em{color:var(--g);font-style:italic}
        #cta p{font-size:1.1rem;color:var(--gr);margin-bottom:40px;line-height:1.7}
        .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-bottom:40px}
        .cta-links{display:flex;gap:24px;justify-content:center;flex-wrap:wrap}
        .cta-links a{color:var(--gr);text-decoration:none;font-size:.9rem;
          border-bottom:1px solid rgba(168,180,196,.3);padding-bottom:2px;transition:color .2s}
        .cta-links a:hover{color:var(--g)}

        footer{background:rgba(5,10,20,.95);border-top:1px solid rgba(200,168,78,.1);padding:24px;text-align:center}
        footer p{font-size:.82rem;color:var(--gr)}
        footer a{color:var(--g);text-decoration:none}

        /* ANIM */
        .fade-in{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease}
        .fade-in.visible{opacity:1;transform:translateY(0)}
        .fd-1{transition-delay:.1s}.fd-2{transition-delay:.2s}.fd-3{transition-delay:.3s}

        /* RESP */
        @media(max-width:1024px){.trust-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:900px){
          .nl{display:none}.hbg{display:flex}
          .nl.open{display:flex;flex-direction:column;position:fixed;top:68px;left:0;right:0;
            background:var(--dk);padding:24px;border-bottom:1px solid rgba(200,168,78,.15);gap:16px;z-index:999}
          .steps{grid-template-columns:1fr 1fr}.steps::before{display:none}
          .diff-grid{grid-template-columns:1fr}
          .stats-grid{grid-template-columns:repeat(2,1fr)}
          .stat:nth-child(2){border-right:none}
        }
        @media(max-width:580px){
          :root{--sp:64px 16px}
          .trust-grid,.steps,.sv-grid{grid-template-columns:1fr}
          .actions{flex-direction:column;align-items:center}
        }
      `}</style>

      {/* NAV */}
      <nav ref={navRef}>
        <a className="logo" href="#"><strong>Push Media</strong> + Eva Holding</a>
        <ul className="nl" id="nl">
          <li><a href="#cases"      onClick={close}>Cases</a></li>
          <li><a href="#servicos"   onClick={close}>Serviços</a></li>
          <li><a href="#processo"   onClick={close}>Processo</a></li>
          <li><a href="#diferenciais" onClick={close}>Diferenciais</a></li>
          <li><a href={WA} target="_blank" rel="noreferrer" className="cta" onClick={close}>Fale com nosso time</a></li>
        </ul>
        <button className="hbg" onClick={toggle} aria-label="Menu"><span/><span/><span/></button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="badge">Eleições Outubro 2026</div>
        <h1>Estratégia Digital para Candidatos que Querem <em>Vencer</em></h1>
        <p>Mais de R$72 milhões em faturamento movimentado, R$10 milhões investidos em tráfego pago e 90% de eleitos entre os candidatos que passaram pela nossa operação.</p>
        <div className="actions">
          <a href={WA} target="_blank" rel="noreferrer" className="btn btn-gold">Fale com nosso time</a>
          <a href="#cases" className="btn btn-outline">Ver quem confiou em nós</a>
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        <div className="stats-grid">
          {[
            {v:"R$72M+", l:"Em faturamento movimentado"},
            {v:"R$10M+", l:"Investidos em tráfego pago"},
            {v:"90%",    l:"Taxa de eleitos"},
            {v:"15+",   l:"Campanhas de vereadores"},
          ].map((s,i)=>(
            <div className={`stat fade-in${i?` fd-${i}`:""}`} key={i}>
              <div className="stat-v">{s.v}</div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* QUEM CONFIOU EM NÓS */}
      <section id="cases">
        <div className="inner">
          <div className="stag">Quem confiou em nós</div>
          <h2 className="stitle fade-in">Candidatos que <em>venceram</em> com nossa operação</h2>
          <div className="trust-grid">

            <TrustCard
              photo="/fotos/julio-lopes.jpg"
              name="Julio Lopes"
              role="Deputado Federal"
              city="Rio de Janeiro — RJ"
              fallback="JL"
              delay={0}
            />

            <TrustCard
              photo="/fotos/rosi-silva.jpg"
              name="Rosi Silva"
              role="Prefeita eleita de Vassouras"
              city="Vassouras — RJ"
              fallback="RS"
              delay={1}
            />

            <TrustCard
              photo="/fotos/julinho-avelino.jpg"
              name="Julinho Avelino"
              role="Prefeito eleito de Paty do Alferes"
              city="Paty do Alferes — RJ"
              fallback="JA"
              delay={2}
            />

            {/* +15 Vereadores — sem foto individual */}
            <div className="trust-card fade-in fd-3">
              <div className="avatar">
                <div className="avatar-fb" style={{display:"flex"}}>15+</div>
              </div>
              <h3>+15 Vereadores</h3>
              <p className="role">90% de taxa de eleitos</p>
              <span className="city-tag">Diferentes municípios — RJ</span>
            </div>

          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos">
        <div className="inner">
          <div className="stag">O que entregamos</div>
          <h2 className="stitle fade-in">Serviços para <em>Candidatos</em></h2>
          <p className="slead fade-in">Uma operação completa — do tráfego pago à automação de WhatsApp — para que sua campanha chegue ao eleitor certo, pelo canal certo.</p>
          <div className="sv-grid">
            {[
              {t:"Tráfego Pago Eleitoral",
               d:"Campanhas no Meta Ads, Google Ads e YouTube segmentadas por bairro, faixa etária e interesse político. A mensagem certa para o eleitor certo.",
               r:"Mais alcance com menos verba desperdiçada."},
              {t:"Impulsionamento Estratégico de Redes Sociais",
               d:"Direcionamos os conteúdos que o candidato já posta para o público certo via tráfego pago segmentado. Engajamento real, alcance qualificado — sem criar conteúdo por você.",
               r:"Seus posts chegam a quem precisa ver."},
              {t:"Automação de WhatsApp",
               d:"Disparos em massa segmentados, respostas automáticas, jornadas de nutrição de eleitores, confirmação de eventos e mobilização de base.",
               r:"Comunicação direta com milhares de eleitores."},
              {t:"Pesquisas com Eleitores (Automatizadas)",
               d:"Pesquisas por WhatsApp ou e-mail segmentadas por bairro e perfil. Dados em tempo real sobre intenção de voto, temas relevantes e rejeição.",
               r:"Decisões baseadas em dados, não em achismo."},
              {t:"Disparos de E-mail Político",
               d:"Newsletters segmentadas por perfil de eleitor com automação de sequências para cada fase da campanha.",
               r:"Engajamento contínuo ao longo de toda a campanha."},
              {t:"Ligações Automatizadas e Robôs de Voz",
               d:"Mensagens de voz personalizadas em escala para mobilização de base e confirmação de eventos nos momentos decisivos.",
               r:"Mobilização massiva com toque pessoal."},
              {t:"CRM de Campanha",
               d:"Base de dados com nome, bairro, telefone, e-mail e histórico de interação de cada eleitor. Gestão centralizada de toda a comunicação.",
               r:"Controle total da base eleitoral."},
            ].map((s,i)=>(
              <div className={`sv-card fade-in${i%3?` fd-${i%3}`:""}`} key={i}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <div className="sv-res">{s.r}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSO */}
      <section id="processo">
        <div className="inner">
          <div className="stag">Como trabalhamos</div>
          <h2 className="stitle fade-in" style={{textAlign:"center"}}>Processo em <em>4 etapas</em></h2>
          <div className="steps">
            {[
              {n:"1",t:"Diagnóstico",    d:"Mapeamento da candidatura, do eleitorado e do território. Entendemos onde estão os votos e onde estão as barreiras."},
              {n:"2",t:"Estratégia",     d:"Plano digital personalizado: canais, mensagens, segmentações e cronograma de campanha."},
              {n:"3",t:"Execução",       d:"Campanhas ativas com monitoramento diário e equipe dedicada acompanhando cada métrica em tempo real."},
              {n:"4",t:"Otimização",     d:"Ajustes contínuos baseados nos dados. O que funciona, amplia. O que não funciona, muda imediatamente."},
            ].map((s,i)=>(
              <div className={`step fade-in${i?` fd-${i}`:""}`} key={i}>
                <div className="step-n">{s.n}</div>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section id="diferenciais">
        <div className="inner">
          <div className="stag">Por que nós</div>
          <h2 className="stitle fade-in">Nossos <em>Diferenciais</em></h2>
          <div className="diff-grid">
            {[
              {t:"Experiência real em campanhas vencedoras",      d:"Histórico comprovado — não é teoria, é execução com resultado."},
              {t:"Tráfego pago + automação em uma só operação",   d:"Não precisa contratar várias empresas. Uma operação integrada cuida de tudo."},
              {t:"CRM próprio de eleitores",                      d:"Sua base construída, organizada e gerenciada com tecnologia própria."},
              {t:"Relatórios semanais",                           d:"Transparência total. O candidato sempre sabe o que está acontecendo."},
              {t:"Equipe dedicada à campanha",                    d:"Profissionais alocados exclusivamente para a sua candidatura durante todo o período."},
              {t:"R$10M+ investidos em tráfego",                  d:"Capital alocado real, metodologia testada em dezenas de campanhas."},
            ].map((d,i)=>(
              <div className={`diff fade-in${i%3?` fd-${i%3}`:""}`} key={i}>
                <div className="dck">→</div>
                <p><strong>{d.t}</strong>{d.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="cta">
        <div className="cta-inner">
          <div className="stag">Comece agora</div>
          <h2 className="fade-in">A eleição de outubro de 2026 <em>começa agora.</em></h2>
          <p className="fade-in">Cada semana que passa é alcance perdido, eleitor não mapeado, oportunidade desperdiçada. Entre em contato e vamos montar a estratégia da sua campanha.</p>
          <div className="cta-btns fade-in">
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-gold" style={{fontSize:"1.05rem",padding:"18px 36px"}}>
              Comece agora pelo WhatsApp
            </a>
          </div>
          <div className="cta-links fade-in">
            <a href="https://pushmedia.com.br" target="_blank" rel="noreferrer">pushmedia.com.br</a>
            <a href="https://evaholding.vercel.app" target="_blank" rel="noreferrer">evaholding.vercel.app</a>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 <a href="https://pushmedia.com.br" target="_blank" rel="noreferrer">Push Media</a> + <a href="https://evaholding.vercel.app" target="_blank" rel="noreferrer">Eva Holding</a>. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
