
"use client";

import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenuRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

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
        fecharMenu();
      }
    }

    window.addEventListener("resize", verificarTamanhoTela);

    return () => {
      window.removeEventListener("resize", verificarTamanhoTela);
    };
  }, []);

  // Fecha o menu ao clicar fora do cabeçalho
  useEffect(() => {
    if (!menuAberto) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        fecharMenu();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuAberto]);

  return (
    <header className="site-header" ref={headerRef}>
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
