"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const scenarios = [
  {
    phase: "Primeiras semanas",
    title: "Seus primeiros atendimentos",
    description:
      "Você começa com amigos, familiares e conhecidas. Pratica, ganha confiança e começa a coletar seus primeiros feedbacks reais. A curva de aprendizado acontece de forma segura.",
    income: "R$ 150–600 extras",
    icon: "🌱",
  },
  {
    phase: "1–3 meses",
    title: "Renda extra consolidada",
    description:
      "Com divulgação estratégica e as indicações chegando, você já tem uma agenda parcial. Atende nos fins de semana ou em horários alternativos e complementa sua renda atual.",
    income: "R$ 800–2.500/mês",
    icon: "🌸",
  },
  {
    phase: "3–6 meses",
    title: "Transição de carreira",
    description:
      "Agenda cheia, clientes fidelizadas, preços reposicionados. Muitas alunas passam a viver exclusivamente da profissão — com mais liberdade e mais satisfação do que no emprego anterior.",
    income: "R$ 4.000–10.000+/mês",
    icon: "🌺",
  },
];

export default function Results() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      style={{ background: "var(--color-gray-light)" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.2em] uppercase font-medium"
            style={{ color: "var(--color-cta)" }}
          >
            Resultados possíveis
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-4 font-normal leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "var(--color-text)",
            }}
          >
            O que pode acontecer após sua formação.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-md mx-auto leading-relaxed text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            Estes cenários são baseados em experiências reais de alunas. Os resultados
            variam conforme dedicação, localidade e esforço individual — mas o caminho
            é real e já foi trilhado.
          </motion.p>
        </div>

        {/* Journey cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scenarios.map((s, i) => (
            <motion.div
              key={s.phase}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: "#fff",
                border: "1px solid var(--color-gray-mid)",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
              }}
            >
              {/* Card header */}
              <div
                className="px-6 py-4"
                style={{ background: i === 2 ? "var(--color-cta)" : "var(--color-accent)" }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{s.icon}</span>
                  <span
                    className="text-xs tracking-widest uppercase font-medium"
                    style={{ color: i === 2 ? "#fff" : "var(--color-text)" }}
                  >
                    {s.phase}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-6">
                <h3
                  className="font-medium mb-3"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.1rem",
                    color: "var(--color-text)",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {s.description}
                </p>

                {/* Income range */}
                <div
                  className="flex items-center gap-2 p-3 rounded-xl"
                  style={{ background: "var(--color-gray-light)" }}
                >
                  <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                    Potencial:
                  </span>
                  <span
                    className="font-semibold"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: "var(--color-cta)",
                    }}
                  >
                    {s.income}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-8 text-xs"
          style={{ color: "var(--color-text-muted)" }}
        >
          * Os valores apresentados são estimativas baseadas em relatos de alunas.
          Resultados individuais dependem de fatores como dedicação, localidade e mercado.
        </motion.p>
      </div>
    </section>
  );
}
