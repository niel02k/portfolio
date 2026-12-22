"use client";
import Image from "next/image";
import { useState } from "react";
import Icone from "./Icone";

// Para usar fotos reais: coloque-as em public/images, troque os dois `src`
// e apague o filtro da imagem "antes".
const antes = "/images/comparador.jpg";
const depois = "/images/comparador.jpg";

export default function AntesDepois() {
  const [posicao, setPosicao] = useState(50);

  function mover(e) {
    const caixa = e.currentTarget.getBoundingClientRect();
    const p = ((e.clientX - caixa.left) / caixa.width) * 100;
    setPosicao(Math.round(Math.min(100, Math.max(0, p))));
  }

  return (
    <figure>
      <div
        className="relative aspect-[4/3] cursor-ew-resize touch-pan-y overflow-hidden rounded select-none sm:aspect-video has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-acento"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); mover(e); }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && mover(e)}
      >
        <Image src={depois} alt="Exemplo de depois: carro azul com pintura limpa e brilhante"
          fill draggable={false} sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - posicao}% 0 0)` }}>
          <Image src={antes} alt="Exemplo de antes: o mesmo carro com aparência opaca (simulação)"
            fill draggable={false} sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover [filter:saturate(0.35)_contrast(0.75)_brightness(0.85)_sepia(0.35)_blur(1px)]" />
        </div>
        <span className="absolute top-3 left-3 rounded bg-black/75 px-3 py-1 text-xs font-bold">ANTES · exemplo</span>
        <span className="absolute top-3 right-3 rounded bg-black/75 px-3 py-1 text-xs font-bold">DEPOIS · exemplo</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-acento" style={{ left: `${posicao}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-acento text-fundo">
            <Icone nome="arrastar" />
          </span>
        </div>
        <input type="range" min="0" max="100" value={posicao}
          onChange={(e) => setPosicao(Number(e.target.value))}
          aria-label="Comparar antes e depois" className="sr-only" />
      </div>
      <figcaption className="mt-3 text-sm text-suave">
        Imagem ilustrativa: o “antes” é uma simulação digital e não representa um serviço realizado.
        [CONFIRMAR FOTOS REAIS]
      </figcaption>
    </figure>
  );
}
