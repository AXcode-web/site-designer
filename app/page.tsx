import Header from "./components/Header";
import ProjectCard from "./components/ProjectCard";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import DigitalProductCard from "./components/DigitalProductCard";
import Reveal from "./components/Reveal";

type ServiceCardProps = {
  number: string;
  title: string;
  description: string;
};

function ServiceCard({
  number, title, description,
}: ServiceCardProps) {
  return (
    <article className="service-card">
      <span className="service-number">{number}</span>

      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <span className="service-arrow" aria-hidden="true">
        ↗
      </span>
    </article>
  );
}


export default function Home() {
  return (
    <>
      <Header />

      <main className="site-main">
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-label">
              DESIGN GRÁFICO & IDENTIDADE VISUAL
            </span>

            <h2>
              Sua marca merece
              <br />
              <span>ser inesquecível.</span>
            </h2>

            <p>
              Transformo ideias em experiências visuais
              que conectam marcas e pessoas.
            </p>

            <a href="#portfolio" className="hero-button">
              Conheça meu trabalho
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-visual">
            <div className="visual-circle"></div>

            <div className="visual-card">
              <span className="visual-card-label">
                BRANDING / 2026
              </span>

              <div className="visual-art">
                <div className="art-shape art-shape-one"></div>
                <div className="art-shape art-shape-two"></div>
                <div className="art-shape art-shape-three"></div>
              </div>

              <div className="visual-card-footer">
                <span>CRIATIVIDADE</span>
                <span>01 — 03</span>
              </div>
            </div>

            <span className="visual-note">
              Feito com intenção.
            </span>
          </div>
        </section>

        <Reveal>
          <section id="servicos" className="content-section services-section">
            <span className="section-label">O QUE EU FAÇO</span>

            <div className="services-heading">
              <div>
                <h2>Design para destacar sua marca.</h2>
              </div>

              <p>
                Soluções visuais pensadas para comunicar,
                conectar e valorizar o seu negócio.
              </p>
            </div>

            <div className="services-grid">
              <ServiceCard
                number="01"
                title="Identidade Visual"
                description="Criação de marcas com personalidade, propósito e uma presença visual marcante."
              />

              <ServiceCard
                number="02"
                title="Design para Social Media"
                description="Artes para redes sociais que ajudam sua marca a se comunicar e se destacar."
              />

              <ServiceCard
                number="03"
                title="Materiais Digitais"
                description="Apresentações, documentos e materiais gráficos com visual profissional."
              />
            </div>
          </section>
        </Reveal>


        <Reveal>
          <section
            id="portfolio" className="content-section portfolio-section">

            <span className="section-label">
              MEUS PROJETOS
            </span>

            <div className="portfolio-heading">
              <div>
                <h2>Um pouco do meu trabalho.</h2>
              </div>

              <p>
                Projetos criados com criatividade,
                estratégia e atenção aos detalhes.
              </p>
            </div>

            <div className="portfolio-grid">
              <ProjectCard
                title="Anallux"
                category="Design & Desenvolvimento Web"
                image="/anallux.png"
                link="https://axcode-web.github.io/Anallux-site/"
              />

              <ProjectCard
                title="Projeto em breve"
                category="Identidade Visual"
                image="/projeto-em-breve.png"
                link="#portfolio"
              />
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="loja" className="content-section shop-section">
            <span className="section-label">LOJA DIGITAL</span>

            <div className="shop-heading">
              <h2>Recursos criativos para sua marca.</h2>

              <p>
                Materiais práticos para facilitar sua rotina
                e deixar suas ideias ainda mais profissionais.
              </p>
            </div>

            <div className="digital-products-grid">
              <DigitalProductCard
                number="01"
                category="REDES SOCIAIS"
                title="Templates para Instagram"
                description="Modelos editáveis para criar publicações com mais personalidade."
              />

              <DigitalProductCard
                number="02"
                category="IDENTIDADE VISUAL"
                title="Kit para sua marca"
                description="Recursos para organizar e apresentar a identidade visual do seu negócio."
              />

              <DigitalProductCard
                number="03"
                category="ORGANIZAÇÃO"
                title="Planner criativo"
                description="Um material para planejar conteúdos e organizar suas ideias."
              />
            </div>
          </section>
        </Reveal>
        <Reveal>
          <ContactSection />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
