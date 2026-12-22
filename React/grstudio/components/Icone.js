const caminhos = {
  gota: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z",
  banco: "M8 3h5l1 10h4a2 2 0 0 1 2 2v2H8L6 5a2 2 0 0 1 2-2Zm1 14v4m9-4v4",
  disco: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  brilho: "M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm8 12v6m-3-3h6",
  escudo: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3Zm-3.500 9 2.500 2.500 4.500-5",
  whatsapp: "M3 21l1.700-4.800A9 9 0 1 1 8 19.400L3 21Zm6-13c-1 1-.5 3 1.500 5s4 2.500 5 1.500l.5-1.500-2.500-1-1 1c-1-.3-2.200-1.500-2.500-2.500l1-1-1-2.500L9 8Z",
  instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5.500-9.500h.01",
  local: "M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11Zm0-8.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  relogio: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2",
  menu: "M4 7h16M4 12h16M4 17h16",
  fechar: "M6 6l12 12M18 6 6 18",
  arrastar: "M9 7l-5 5 5 5M15 7l5 5-5 5",
};

export default function Icone({ nome, className = "size-6" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <path d={caminhos[nome]} />
    </svg>
  );
}
