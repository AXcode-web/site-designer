
"use client";

import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenuRef = useRef<HTMLButtonElement>(null);

  function fecharMenu() {
    setMenuAberto(false);
  }

  // Fecha o menu ao pressionar Esc
  useEffect(() => {
    if (!menuAberto) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        fecharMenu();
        botaoMenuRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuAberto]);

  // Fecha o menu ao voltar para desktop
  useEffect(() => {
    function verificarTamanhoTela() {
      if (window.innerWidth > 600) {
        setMenuAberto(false);
      }
    }

    window.addEventListener("resize", verificarTamanhoTela);

    return () => {
      window.removeEventListener("resize", verificarTamanhoTela);
    };
  }, []);

  return (
    <header className="site-header">
      <h1>Site Designer</h1>

      <button
        ref={botaoMenuRef}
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
