import React from "react";
import logo from "./assets/logo.jpg";

const WHATSAPP_NUMBER = "5532991182296";
const WHATSAPP_MESSAGE =
  "Olá, vi o site da Marcenaria Zona Sul JF e gostaria de um orçamento.";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const App: React.FC = () => {
  return (
    <div className="page-root">
      <header className="top-bar">
        <div className="container top-bar-inner">
          <div className="brand">
            <img src={logo} alt="Marcenaria Zona Sul JF" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-title">Marcenaria Zona Sul JF</span>
              <span className="brand-subtitle">Móveis planejados em Juiz de Fora - MG</span>
            </div>
          </div>
          <nav className="nav-links">
            <a href="#home">Início</a>
            <a href="#services">Serviços</a>
            <a href="#portfolio">Portfólio</a>
            <a href="#about">Sobre</a>
            <a href="#contact">Contato</a>
          </nav>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="nav-cta">
            Orçamento no WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* Hero / Home */}
        <section id="home" className="section hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <h1>
                Móveis sob medida com{" "}
                <span className="highlight">qualidade, design</span> e{" "}
                <span className="highlight">acabamento profissional</span>.
              </h1>
              <p>
                Marcenaria especializada em móveis planejados em Juiz de Fora. Cozinhas,
                guarda-roupas, painéis, escritórios e projetos totalmente personalizados
                para o seu espaço.
              </p>
              <div className="hero-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Solicitar orçamento no WhatsApp
                </a>
                <a href="#portfolio" className="btn btn-outline">
                  Ver portfólio
                </a>
              </div>
              <div className="hero-badges">
                <span>✅ Móveis sob medida</span>
                <span>✅ Materiais de qualidade</span>
                <span>✅ Entrega no prazo</span>
              </div>
            </div>
            <div className="hero-image">
              <div className="image-placeholder">
                <span>Foto dos seus projetos aqui</span>
              </div>
              <p className="hero-image-caption">
                Substitua por fotos reais da sua marcenaria (cozinhas, quartos, salas).
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section section-alt">
          <div className="container">
            <h2>Serviços</h2>
            <p className="section-intro">
              Projetos completos de móveis planejados com foco em funcionalidade,
              durabilidade e acabamento de alto padrão.
            </p>
            <div className="grid grid-3">
              <div className="card">
                <h3>Móveis planejados</h3>
                <p>
                  Planejamento completo de ambientes residenciais e comerciais, com móveis
                  sob medida para aproveitar cada centímetro.
                </p>
              </div>
              <div className="card">
                <h3>Cozinhas sob medida</h3>
                <p>
                  Cozinhas planejadas com excelente aproveitamento de espaço, ferragens de
                  qualidade e acabamento resistente ao dia a dia.
                </p>
              </div>
              <div className="card">
                <h3>Guarda-roupas e closets</h3>
                <p>
                  Armários inteligentes, com divisórias, gavetas e cabideiros pensados para
                  a sua rotina.
                </p>
              </div>
              <div className="card">
                <h3>Painéis e salas</h3>
                <p>
                  Painéis para TV, estantes e racks que valorizam a sala e deixam o ambiente
                  mais organizado.
                </p>
              </div>
              <div className="card">
                <h3>Escritórios planejados</h3>
                <p>
                  Estações de trabalho, home office e móveis corporativos com ergonomia e
                  praticidade.
                </p>
              </div>
              <div className="card">
                <h3>Projetos personalizados</h3>
                <p>
                  Desenvolvimento de soluções exclusivas de acordo com seu projeto ou ideia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="section">
          <div className="container">
            <h2>Portfólio</h2>
            <p className="section-intro">
              Veja alguns exemplos de tipos de projetos que você pode destacar. Troque
              essas imagens por fotos reais dos seus trabalhos.
            </p>

            <div className="portfolio-filters">
              <span className="tag tag-active">Todos</span>
              <span className="tag">Cozinhas</span>
              <span className="tag">Quartos</span>
              <span className="tag">Painéis</span>
              <span className="tag">Escritórios</span>
            </div>

            <div className="grid grid-3 portfolio-grid">
              {["Cozinha planejada", "Guarda-roupa sob medida", "Painel para sala", "Home office", "Armário área de serviço", "Projeto personalizado"].map(
                (title) => (
                  <div key={title} className="portfolio-card">
                    <div className="portfolio-image-placeholder" />
                    <div className="portfolio-info">
                      <h3>{title}</h3>
                      <p>Substituir por foto real deste tipo de projeto.</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section section-alt">
          <div className="container about-grid">
            <div>
              <h2>Sobre a Marcenaria Zona Sul JF</h2>
              <p>
                Atuamos em Juiz de Fora e região com foco em móveis planejados sob medida,
                unindo experiência em marcenaria, bom gosto e responsabilidade com prazos.
              </p>
              <p>
                Cada projeto é pensado junto com o cliente, buscando funcionalidade,
                durabilidade e um acabamento que realmente valorize o ambiente.
              </p>
            </div>
            <div className="about-highlights">
              <div className="about-item">
                <span className="about-label">Atendimento</span>
                <span className="about-value">Personalizado</span>
              </div>
              <div className="about-item">
                <span className="about-label">Materiais</span>
                <span className="about-value">Alta qualidade</span>
              </div>
              <div className="about-item">
                <span className="about-label">Projeto</span>
                <span className="about-value">Sob medida</span>
              </div>
              <div className="about-item">
                <span className="about-label">Pagamento</span>
                <span className="about-value">Aceitamos cartões 💳</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container contact-grid">
            <div>
              <h2>Contato</h2>
              <p className="section-intro">
                Envie uma mensagem pelo WhatsApp ou preencha o formulário rápido de
                orçamento.
              </p>

              <ul className="contact-list">
                <li>
                  <strong>WhatsApp:</strong>{" "}
                  <a href={whatsappLink} target="_blank" rel="noreferrer">
                    (32) 9 9118-2296
                  </a>
                </li>
                <li>
                  <strong>Endereço:</strong> Rua Professora Etelvina Faro, 233 - Teixeiras -
                  36033-150
                </li>
                <li>
                  <strong>Cidade:</strong> Juiz de Fora - Minas Gerais
                </li>
                <li>
                  <strong>Atendimento:</strong> Segunda a sábado (horário a combinar)
                </li>
              </ul>

              <div className="map-placeholder">
                <iframe
                  title="Mapa Marcenaria Zona Sul JF"
                  src="https://www.google.com/maps?q=Rua%20Professora%20Etelvina%20Faro%20233%2C%20Teixeiras%2C%20Juiz%20de%20Fora%20-%20MG%2036033-150&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0, borderRadius: "0.9rem" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>Solicitar orçamento rápido</h3>
              <p>Preencha os campos abaixo e envie direto para o WhatsApp.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get("name") || "";
                  const phone = formData.get("phone") || "";
                  const type = formData.get("type") || "";
                  const measures = formData.get("measures") || "";
                  const message = `Olá, vi o site da marcenaria e gostaria de um orçamento.

Nome: ${name}
Telefone: ${phone}
Tipo de móvel: ${type}
Medidas aproximadas: ${measures}
`;
                  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    message
                  )}`;
                  window.open(link, "_blank");
                }}
              >
                <label className="field">
                  <span>Nome</span>
                  <input name="name" type="text" required placeholder="Seu nome" />
                </label>
                <label className="field">
                  <span>Telefone</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="(32) 9 0000-0000"
                  />
                </label>
                <label className="field">
                  <span>Tipo de móvel</span>
                  <input
                    name="type"
                    type="text"
                    required
                    placeholder="Cozinha, guarda-roupa, painel..."
                  />
                </label>
                <label className="field">
                  <span>Medidas aproximadas</span>
                  <textarea
                    name="measures"
                    rows={3}
                    placeholder="Ex: parede 3,00m x 2,60m de altura"
                  />
                </label>
                <button type="submit" className="btn btn-primary btn-full">
                  Enviar para WhatsApp
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Marcenaria Zona Sul JF - Juiz de Fora / MG</span>
          <span>@marcenariazonasuljfmg</span>
        </div>
      </footer>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Falar no WhatsApp"
      >
        💬
      </a>
    </div>
  );
};

export default App;


