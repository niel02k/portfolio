"use client";
import { useEffect, useRef } from "react";

// Animação de entrada. Sem JavaScript o conteúdo aparece normalmente.
export default function Revelar({ children, className = "", ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("revelar-oculto");
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      el.classList.add("revelar");
      el.classList.remove("revelar-oculto");
      observador.disconnect();
    });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);
  return <div ref={ref} className={className} {...props}>{children}</div>;
}
