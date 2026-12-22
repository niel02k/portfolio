import Image from "next/image";
import AntesDepois from "@/components/AntesDepois";
import Cabecalho from "@/components/Cabecalho";
import Formulario from "@/components/Formulario";
import Icone from "@/components/Icone";
import Revelar from "@/components/Revelar";
import {
  avisoServicos, linkWhatsApp, mensagemServico, negocio, passos, perguntas, precoPadrao, servicos,
} from "@/lib/config";

const externo = { target: "_blank", rel: "noopener noreferrer" };

function Secao({ id, etiqueta, titulo, children, estreita }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="border-t border-linha py-16 sm:py-24">
      <Revelar className={`mx-auto px-4 ${estreita ? "max-w-3xl" : "max-w-6xl"}`}>
        <p className="mb-2 text-xs font-bold tracking-[0.2em] text-acento uppercase">{etiqueta}</p>
        <h2 id={`${id}-titulo`} className="titulo mb-8 text-4xl sm:text-5xl">{titulo}</h2>
        {children}
      </Revelar>
    </section>
  );
}

export default function Pagina() {
  return (
    <>
      <Cabecalho />
      <main id="inicio">
        <section className="relative flex min-h-[90svh] items-end overflow-hidden pt-16">
          <Image src="/images/hero.jpg" alt="Carro esportivo cinza com pintura brilhante em uma garagem escura"
            fill preload sizes="100vw" className="object-cover object-[68%_center]" />
          <div className="absolute inset-0 bg-gradient-to-t from-fundo via-fundo/70 to-fundo/10" />
          <div className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:pb-20">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-acento uppercase">
              Estética automotiva · {negocio.cidade}
            </p>
            <h1 className="titulo max-w-3xl text-5xl sm:text-7xl lg:text-8xl">
              Seu carro merece <span className="text-acento">atenção aos detalhes</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-suave">
              Estética automotiva em Tupã: cuidado com a pintura e o interior. Peça seu orçamento pelo WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={linkWhatsApp()} {...externo} className="botao botao-principal">
                <Icone nome="whatsapp" /> Pedir orçamento
              </a>
              <a href="#servicos" className="botao botao-secundario bg-fundo/60">Ver serviços</a>
            </div>
          </div>
        </section>

        <Secao id="servicos" etiqueta="O que fazemos" titulo="Serviços">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicos.map((s) => (
              <li key={s.nome} className="flex flex-col rounded border border-linha bg-painel p-6">
                <Icone nome={s.icone} className="size-8 text-acento" />
                <h3 className="titulo mt-4 text-2xl">{s.nome}</h3>
                <p className="mt-2 flex-1 text-suave">{s.descricao}</p>
                <p className="my-4 text-sm">Preço: <strong>{precoPadrao}</strong></p>
                <a href={linkWhatsApp(mensagemServico(s))} {...externo} className="botao botao-secundario"
                  aria-label={`Pedir orçamento de ${s.frase} pelo WhatsApp`}>
                  Pedir orçamento
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-suave">{avisoServicos}</p>
        </Secao>

        <Secao id="antes-depois" etiqueta="Arraste para comparar" titulo="Antes e depois">
          <AntesDepois />
        </Secao>

        <Secao id="como-funciona" etiqueta="Simples assim" titulo="Como funciona">
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map((p, i) => (
              <li key={p.titulo} className="border-t-2 border-acento pt-4">
                <span className="titulo text-5xl text-acento" aria-hidden="true">0{i + 1}</span>
                <h3 className="titulo mt-3 text-2xl">{p.titulo}</h3>
                <p className="mt-2 text-suave">{p.texto}</p>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao id="orcamento" etiqueta="Leva menos de um minuto" titulo="Peça seu orçamento" estreita>
          <Formulario />
        </Secao>

        <Secao id="perguntas" etiqueta="Dúvidas" titulo="Perguntas frequentes" estreita>
          {perguntas.map((q) => (
            <details key={q.pergunta} name="faq" className="group border-b border-linha">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {q.pergunta}
                <span aria-hidden="true" className="text-2xl text-acento transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 text-suave">{q.resposta}</p>
            </details>
          ))}
        </Secao>

        <Secao id="contato" etiqueta="Venha conhecer" titulo="Localização e contato">
          <div className="grid gap-8 md:grid-cols-2">
            <address className="space-y-6 not-italic">
              <div className="flex gap-3">
                <Icone nome="local" className="size-6 text-acento" />
                <p><strong className="block">Endereço</strong>{negocio.endereco}<br />{negocio.cidade}</p>
              </div>
              <div className="flex gap-3">
                <Icone nome="relogio" className="size-6 text-acento" />
                <p>
                  <strong className="block">Horários</strong>
                  {negocio.horarios.map((h) => <span key={h} className="block">{h}</span>)}
                </p>
              </div>
            </address>
            <div className="flex flex-col justify-center gap-3">
              <a href={linkWhatsApp()} {...externo} className="botao botao-principal">
                <Icone nome="whatsapp" /> WhatsApp {negocio.whatsappExibicao}
              </a>
              <a href={negocio.instagramUrl} {...externo} className="botao botao-secundario">
                <Icone nome="instagram" /> Instagram
              </a>
            </div>
          </div>
        </Secao>
      </main>

      <footer className="border-t border-linha px-4 pt-10 pb-28 text-center text-sm text-suave">
        <p className="titulo text-xl text-texto">{negocio.nome}</p>
        <p className="mt-2">{negocio.cidade}</p>
        <a href={negocio.instagramUrl} {...externo} className="inline-block py-3 break-all hover:text-texto">
          {negocio.instagramUsuario}
        </a>
        <p className="text-xs">Site por Marcos</p>
      </footer>

      <a href={linkWhatsApp()} {...externo} aria-label="Conversar pelo WhatsApp"
        className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-acento text-fundo shadow-lg shadow-black/50">
        <Icone nome="whatsapp" className="size-8" />
      </a>
    </>
  );
}
