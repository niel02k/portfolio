"use client";
import { useState } from "react";
import { linkWhatsApp, servicos } from "@/lib/config";
import Icone from "./Icone";

const vazio = { nome: "", veiculo: "", servico: "", data: "", observacao: "" };

function hoje() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function Campo({ id, rotulo, erro, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{rotulo}</label>
      {children}
      {erro && <p id={`${id}-erro`} className="mt-1 text-sm text-[#ff8a80]">{erro}</p>}
    </div>
  );
}

export default function Formulario() {
  const [dados, setDados] = useState(vazio);
  const [erros, setErros] = useState({});
  const [link, setLink] = useState("");

  const props = (id) => ({
    id,
    name: id,
    value: dados[id],
    className: "campo",
    "aria-invalid": Boolean(erros[id]),
    "aria-describedby": erros[id] ? `${id}-erro` : undefined,
    onChange: (e) => {
      setDados({ ...dados, [id]: e.target.value });
      setErros({ ...erros, [id]: undefined });
      setLink("");
    },
  });

  function enviar(e) {
    e.preventDefault();
    const novos = {};
    if (!dados.nome.trim()) novos.nome = "Informe seu nome.";
    if (!dados.veiculo.trim()) novos.veiculo = "Informe o modelo do veículo.";
    if (!dados.servico) novos.servico = "Escolha o serviço desejado.";
    if (dados.data && dados.data < hoje()) novos.data = "Escolha uma data a partir de hoje.";
    setErros(novos);

    const primeiro = Object.keys(novos)[0];
    if (primeiro) {
      e.currentTarget.elements[primeiro].focus();
      return;
    }

    const linhas = [
      "Olá! Vi o site da GR Studio e quero um orçamento.",
      "",
      `*Nome:* ${dados.nome.trim()}`,
      `*Veículo:* ${dados.veiculo.trim()}`,
      `*Serviço:* ${dados.servico}`,
    ];
    if (dados.data) linhas.push(`*Data preferida:* ${dados.data.split("-").reverse().join("/")}`);
    if (dados.observacao.trim()) linhas.push(`*Observação:* ${dados.observacao.trim()}`);

    const url = linkWhatsApp(linhas.join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={enviar} noValidate className="grid gap-4 rounded border border-linha bg-painel p-4 sm:grid-cols-2 sm:p-6">
      <Campo id="nome" rotulo="Nome *" erro={erros.nome}>
        <input {...props("nome")} autoComplete="name" required />
      </Campo>
      <Campo id="veiculo" rotulo="Modelo do veículo *" erro={erros.veiculo}>
        <input {...props("veiculo")} placeholder="Ex.: Onix 2021" required />
      </Campo>
      <Campo id="servico" rotulo="Serviço desejado *" erro={erros.servico}>
        <select {...props("servico")} required>
          <option value="">Selecione</option>
          {servicos.map((s) => <option key={s.nome}>{s.nome}</option>)}
          <option>Outro / não sei</option>
        </select>
      </Campo>
      <Campo id="data" rotulo="Data preferida (opcional)" erro={erros.data}>
        <input type="date" {...props("data")} onFocus={(e) => (e.target.min = hoje())} />
      </Campo>
      <div className="sm:col-span-2">
        <Campo id="observacao" rotulo="Observação (opcional)">
          <textarea {...props("observacao")} rows={3} maxLength={500} />
        </Campo>
      </div>
      <div className="sm:col-span-2">
        {Object.values(erros).some(Boolean) && (
          <p role="alert" className="mb-3 text-[#ff8a80]">Falta pouco: revise os campos destacados.</p>
        )}
        <button type="submit" className="botao botao-principal w-full">
          <Icone nome="whatsapp" /> Enviar pelo WhatsApp
        </button>
        <p role="status" className="mt-3 text-sm text-suave">
          {link ? (
            <>Sua mensagem está pronta; falta tocar em enviar no WhatsApp. Não abriu?{" "}
              <a href={link} target="_blank" rel="noopener noreferrer" className="text-acento underline">Abrir WhatsApp</a>
            </>
          ) : "O site não guarda seus dados: eles vão apenas na mensagem do WhatsApp."}
        </p>
      </div>
    </form>
  );
}
