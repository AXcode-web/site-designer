
"use client";

import { useState } from "react";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="site-header">
      <h1>Site Designer</h1>

      <button
        className={`menu-toggle ${menuAberto ? "menu-open" : ""}`}
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuAberto}
        aria-controls="menu-principal"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        id="menu-principal"
        className={menuAberto ? "nav-open" : ""}
      >
        <a href="#servicos" onClick={fecharMenu}>Serviços</a>
        <a href="#portfolio" onClick={fecharMenu}>Portfólio</a>
        <a href="#loja" onClick={fecharMenu}>Loja</a>
      </nav>
    </header>
  );
}
