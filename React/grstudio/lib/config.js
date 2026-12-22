// Todos os dados do negócio ficam aqui. Troque neste arquivo quando o cliente
// enviar o material oficial. Tudo que tiver [CONFIRMAR] é provisório.

export const negocio = {
  nome: "GR Studio Automotivo",
  cidade: "Tupã/SP",
  whatsapp: "5514996908590", // só números, com 55 + DDD
  whatsappExibicao: "(14) 99690-8590",
  instagramUsuario: "@grstudiooautomotivo",
  instagramUrl: "https://www.instagram.com/grstudiooautomotivo",
  endereco: "[CONFIRMAR ENDEREÇO]",
  horarios: ["[CONFIRMAR HORÁRIOS]"], // um item por linha
};

// `frase` entra na mensagem: "quero um orçamento de <frase> para meu carro."
export const servicos = [
  { nome: "Lavagem detalhada", frase: "lavagem detalhada", icone: "gota",
    descricao: "Limpeza cuidadosa de pintura, rodas, caixas de roda e vidros." },
  { nome: "Higienização interna", frase: "higienização interna", icone: "banco",
    descricao: "Limpeza de bancos, carpetes, teto, painel e forros das portas." },
  { nome: "Polimento", frase: "polimento", icone: "disco",
    descricao: "Correção de marcas superficiais para recuperar o brilho da pintura." },
  { nome: "Enceramento", frase: "enceramento", icone: "brilho",
    descricao: "Camada de cera que realça a cor e ajuda a proteger a pintura." },
  { nome: "Vitrificação", frase: "vitrificação", icone: "escudo",
    descricao: "Revestimento de proteção que facilita a limpeza no dia a dia." },
];

export const precoPadrao = "consultar";
export const avisoServicos =
  "[CONFIRMAR SERVIÇOS] Lista de exemplo, a ser substituída pela oficial.";

export const passos = [
  { titulo: "Chame no WhatsApp", texto: "Conte o modelo do carro e o que ele precisa." },
  { titulo: "Receba o orçamento", texto: "A equipe avalia o pedido e responde com o valor." },
  { titulo: "Agende o horário", texto: "Combine o melhor dia para levar o veículo." },
  { titulo: "Retire o carro pronto", texto: "Busque o carro no horário combinado." },
];

export const perguntas = [
  { pergunta: "Preciso agendar?",
    resposta: "Recomendamos agendar pelo WhatsApp para reservar o horário. [CONFIRMAR]" },
  { pergunta: "Quanto tempo demora o serviço?",
    resposta: "Depende do serviço e do estado do veículo. O prazo é informado junto com o orçamento. [CONFIRMAR PRAZOS]" },
  { pergunta: "Aceitam cartão e Pix?",
    resposta: "[CONFIRMAR FORMAS DE PAGAMENTO] Consulte pelo WhatsApp antes de agendar." },
  { pergunta: "Vocês buscam e entregam o veículo?",
    resposta: "[CONFIRMAR BUSCA E ENTREGA] Pergunte pelo WhatsApp se há essa opção." },
  { pergunta: "Como recebo o orçamento?",
    resposta: "Pelo WhatsApp. Envie o modelo do carro, o serviço desejado e, se puder, fotos. [CONFIRMAR]" },
];

export function linkWhatsApp(
  mensagem = "Olá! Vi o site da GR Studio e quero um orçamento para meu carro."
) {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const mensagemServico = (s) =>
  `Olá! Vi o site da GR Studio e quero um orçamento de ${s.frase} para meu carro.`;
