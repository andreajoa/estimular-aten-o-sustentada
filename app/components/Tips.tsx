"use client";

import Link from "next/link";
import { useState } from "react";

const guidance = [
  {
    number: "01",
    title: "Apresente como convite",
    text: "Mostre as opções e deixe a criança escolher o primeiro jogo. Participação funciona melhor do que imposição.",
    accent: "mint",
  },
  {
    number: "02",
    title: "Comece abaixo do limite",
    text: "Faça uma rodada no nível leve. Aumente somente quando houver compreensão, disponibilidade e pouca frustração.",
    accent: "rose",
  },
  {
    number: "03",
    title: "Observe antes de corrigir",
    text: "Note se a dificuldade está na regra, no tamanho dos estímulos, na linguagem, no toque ou na própria habilidade praticada.",
    accent: "amber",
  },
  {
    number: "04",
    title: "Pare com respeito",
    text: "Irritação crescente, fuga, choro, rigidez ou respostas aleatórias podem indicar que já foi suficiente por hoje.",
    accent: "blue",
  },
];

const faqs = [
  {
    question: "Este aplicativo é tratamento para TDAH?",
    answer: "Não. É uma ferramenta educativa de prática. Não diagnostica, não trata e não substitui avaliação ou intervenção individualizada.",
  },
  {
    question: "Como escolho o nível?",
    answer: "Comece no leve. O nível está adequado quando a criança entende o que fazer, consegue participar e termina sem sobrecarga importante. Aumentar a dificuldade não é uma obrigação.",
  },
  {
    question: "Quanto tempo a criança deve jogar?",
    answer: "Use a resposta da própria criança como referência. Uma rodada curta pode ser suficiente. Qualidade e disponibilidade importam mais do que permanecer por um tempo fixo.",
  },
  {
    question: "E se ela errar muito?",
    answer: "Verifique primeiro se a regra foi compreendida. Depois reduza o nível, modele uma resposta e tente novamente em outro momento. O erro é informação, não motivo para repreensão.",
  },
  {
    question: "O histórico mostra melhora da atenção?",
    answer: "Não sozinho. Ele mostra tempo e precisão nos jogos. Sono, familiaridade, motivação, dispositivo e ajuda do adulto também alteram o resultado.",
  },
  {
    question: "Onde ficam os dados?",
    answer: "Somente no navegador deste aparelho. O app não exige nome, conta ou e-mail e não envia o histórico para um servidor.",
  },
];

export default function Tips() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <main className="page">
      <header className="page-hero adult-hero">
        <div className="shell adult-hero-grid">
          <div>
            <p className="eyebrow">ORIENTAÇÃO PARA ADULTOS</p>
            <h1>O jogo ajuda mais quando a criança se sente segura para tentar.</h1>
            <p>Use o aplicativo como uma experiência compartilhada, não como prova, prêmio ou obrigação.</p>
          </div>
          <div className="adult-note">
            <span aria-hidden="true">♡</span>
            <strong>Regra principal</strong>
            <p>Pare antes que o desafio vire sofrimento. É possível voltar mais leve e tentar em outro momento.</p>
          </div>
        </div>
      </header>

      <section className="shell section">
        <div className="section-heading narrow-heading">
          <div><p className="eyebrow">ANTES DE COMEÇAR</p><h2>Quatro decisões que melhoram a experiência</h2></div>
        </div>
        <div className="guidance-grid">
          {guidance.map((item) => (
            <article key={item.number} className={`guidance-card guidance-${item.accent}`}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell observation-grid">
          <div>
            <p className="eyebrow">OBSERVE O PROCESSO</p>
            <h2>O que vale anotar depois de uma rodada</h2>
            <p>Uma observação curta pode ser mais útil do que repetir o jogo muitas vezes.</p>
          </div>
          <ul className="observation-list">
            <li><span>✓</span><div><strong>Compreensão</strong><p>Entendeu a regra com explicação oral ou precisou de demonstração?</p></div></li>
            <li><span>✓</span><div><strong>Participação</strong><p>Jogou por escolha, aceitou ajuda e conseguiu terminar?</p></div></li>
            <li><span>✓</span><div><strong>Estratégia</strong><p>Olhou por partes, respondeu rápido, voltou para conferir ou pediu pausa?</p></div></li>
            <li><span>✓</span><div><strong>Contexto</strong><p>Como estavam sono, fome, barulho, dispositivo e motivação?</p></div></li>
          </ul>
        </div>
      </section>

      <section className="shell section faq-section">
        <div className="faq-intro">
          <p className="eyebrow">PERGUNTAS IMPORTANTES</p>
          <h2>Use com clareza e sem promessas que o jogo não pode cumprir</h2>
          <p>Se houver preocupação com aprendizagem, desenvolvimento ou comportamento, reúna observações de diferentes contextos e procure avaliação qualificada.</p>
          <Link href="/jogos" className="button button-primary">Escolher um jogo</Link>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <article key={item.question} className={open === index ? "is-open" : ""}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                aria-expanded={open === index}
              >
                <span>{item.question}</span>
                <b aria-hidden="true">{open === index ? "−" : "+"}</b>
              </button>
              {open === index && <p>{item.answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="shell section">
        <div className="safety-callout">
          <div aria-hidden="true">!</div>
          <p><strong>Importante:</strong> mudança súbita, perda de habilidades, dor, sofrimento intenso ou risco exigem atenção profissional. Não use o aplicativo para insistir em desempenho nesses momentos.</p>
        </div>
      </section>
    </main>
  );
}
