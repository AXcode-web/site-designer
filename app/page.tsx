
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0c0c0f] text-white">
      <header className="flex items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-bold">
          Studio<span className="text-pink-500">.</span>
        </h1>

        <nav className="flex gap-6">
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#loja">Loja</a>
        </nav>
      </header>

      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-pink-400">
          Design gráfico e criatividade
        </p>

        <h2 className="max-w-3xl text-5xl font-bold">
          Transformando ideias em
          <span className="text-pink-500"> identidade visual.</span>
        </h2>

        <p className="mt-6 max-w-xl text-gray-400">
          Serviços de design, projetos criativos e materiais
          digitais para designers que querem evoluir.
        </p>

        <a
          href="#servicos"
          className="mt-8 rounded-full bg-pink-500 px-8 py-3 font-semibold text-white transition hover:bg-pink-600"
        >
          Conheça meus serviços
        </a>
      </section>

      <section
        id="servicos"
        className="px-8 py-16 text-center"
      >
        <h2 className="text-3xl font-bold">
          Meus serviços
        </h2>

        <p className="mt-4 text-gray-400">
          Identidade visual, social media e design gráfico.
        </p>
      </section>

      <section
        id="portfolio"
        className="px-8 py-16 text-center"
      >
        <h2 className="text-3xl font-bold">
          Portfólio
        </h2>

        <p className="mt-4 text-gray-400">
          Conheça alguns dos meus projetos criativos.
        </p>
      </section>

      <section
        id="loja"
        className="px-8 py-16 text-center"
      >
        <h2 className="text-3xl font-bold">
          Loja de documentos digitais
        </h2>

        <p className="mt-4 text-gray-400">
          Templates, contratos e materiais para designers.
        </p>
      </section>
    </main>
  );
}
