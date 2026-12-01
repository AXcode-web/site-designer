
export default function ContactSection() {
  return (
    <section id="contato" className="contact-section">
      <span className="contact-label">
        VAMOS CRIAR ALGO JUNTOS?
      </span>

      <h2>
        Sua próxima grande ideia
        <br />
        começa aqui.
      </h2>

      <p>
        Vamos conversar sobre seu projeto e descobrir
        como transformar suas ideias em uma identidade
        visual marcante.
      </p>

      <a
        href="https://wa.me/SEUNUMERO"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-button"
      >
        Entre em contato
        <span aria-hidden="true">↗</span>
      </a>

      <div className="contact-decoration" aria-hidden="true">
        ✳
      </div>
    </section>
  );
}
