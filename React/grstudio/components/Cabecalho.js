"use client";
import { useEffect, useState } from "react";
import { linkWhatsApp } from "@/lib/config";
import Icone from "./Icone";

const links = [
  ["#servicos", "Serviços"],
  ["#antes-depois", "Antes e depois"],
  ["#como-funciona", "Como funciona"],
  ["#orcamento", "Orçamento"],
  ["#perguntas", "Perguntas"],
  ["#contato", "Contato"],
];

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-linha bg-fundo/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#inicio" className="titulo text-xl whitespace-nowrap">
          GR Studio <span className="text-acento">Automotivo</span>
        </a>
        <nav aria-label="Seções" className="hidden gap-5 text-sm text-suave lg:flex">
          {links.map(([href, rotulo]) => (
            <a key={href} href={href} className="py-2 hover:text-texto">{rotulo}</a>
          ))}
        </nav>
        <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer"
          className="botao botao-principal hidden text-sm sm:inline-flex">
          Pedir orçamento
        </a>
        <button type="button" onClick={() => setAberto(!aberto)} aria-expanded={aberto}
          aria-controls="menu-celular" aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className="-mr-2 grid size-12 place-items-center lg:hidden">
          <Icone nome={aberto ? "fechar" : "menu"} />
        </button>
      </div>
      {aberto && (
        <nav id="menu-celular" aria-label="Menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-linha bg-fundo px-4 pb-4 lg:hidden">
          {links.map(([href, rotulo]) => (
            <a key={href} href={href} onClick={() => setAberto(false)}
              className="block border-b border-linha py-4">{rotulo}</a>
          ))}
          <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer"
            onClick={() => setAberto(false)} className="botao botao-principal mt-4 w-full">
            Pedir orçamento
          </a>
        </nav>
      )}
    </header>
  );
}
