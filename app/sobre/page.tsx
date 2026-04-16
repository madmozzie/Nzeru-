import type { Metadata } from "next";

import { HeroSection } from "@/components/hero-section";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Sobre",
};

export default function SobrePage() {
  return (
    <>
      <HeroSection
        eyebrow="Sobre o Nzeru"
        title="Uma plataforma aberta para literacia em IA, integridade académica e prática responsável."
        description="Nzeru existe para ajudar o mundo académico a compreender IA sem exagero, usá-la com mais critério e criar decisões mais maduras sobre autoria, verificação e adoção institucional."
        actions={[
          { href: "/#orientacao", label: "Início" },
          { href: "/integridade", label: "Ver princípios", tone: "secondary" },
        ]}
        aside={
          <div>
            <p className="eyebrow">O que o Nzeru não é</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
              <li>Não é um projeto centrado numa pessoa</li>
              <li>Não é um agregador genérico de notícias de IA</li>
              <li>Não é uma vitrine de hype tecnológico</li>
            </ul>
          </div>
        }
      />

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Porque existe"
            title="Porque o ambiente académico precisa de mais clareza prática e menos ruído em torno da IA."
            description="Entre entusiasmo acrítico e proibições vagas, existe um espaço de trabalho mais útil: aquele em que IA é tratada como ferramenta situada, com critérios, contexto e responsabilidade."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="card-base">
              <h3 className="font-serif text-3xl text-[var(--ink)]">Aberto e coletivo</h3>
              <p className="mt-5 text-base leading-7 text-[var(--muted)]">
                Nzeru foi pensado para servir comunidades académicas e não para promover uma marca pessoal ou narrativa heroica de fundador.
              </p>
            </article>
            <article className="card-base">
              <h3 className="font-serif text-3xl text-[var(--ink)]">Prático e responsável</h3>
              <p className="mt-5 text-base leading-7 text-[var(--muted)]">
                A prioridade é ajudar pessoas a entender o que fazer, o que evitar e o que verificar quando a IA entra no trabalho académico.
              </p>
            </article>
            <article className="card-base">
              <h3 className="font-serif text-3xl text-[var(--ink)]">Modular e escalável</h3>
              <p className="mt-5 text-base leading-7 text-[var(--muted)]">
                A estrutura desta versão já prepara expansão futura para mais recursos, ferramentas, exercícios e apoio institucional sem perder coerência.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
