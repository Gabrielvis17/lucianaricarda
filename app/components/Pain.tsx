"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const pains = [
  {
    icon: "💸",
    headline: "Você trabalha muito e ainda assim o dinheiro nunca sobra.",
    body: "Horas a fio de esforço, mas no fim do mês a conta não fecha. A sensação de que o seu tempo vale mais do que você está recebendo é real — e merecida.",
  },
  {
    icon: "🚪",
    headline: "Parece que as oportunidades são para todo mundo, menos para você.",
    body: "Você vê pessoas ao seu redor construindo carreiras que admiram, enquanto sente que as portas que importam nunca se abrem do seu lado.",
  },
  {
    icon: "💭",
    headline: "O medo de recomeçar parece maior que a vontade de mudar.",
    body: "E se não der certo? E se eu não tiver talento? Essas perguntas ficam em loop e impedem você de dar o primeiro passo rumo a algo novo.",
  },
];

function useScrollReveal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return { ref, inView };
}

export default function Pain() {
  const { ref, inView } = useScrollReveal();

  return (
    <section
      ref={ref}
      style={{ background: "var(--color-gray-light)" }}
      className="py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs tracking-[0.2em] uppercase font-medium"
            style={{ color: "var(--color-cta)" }}
          >
            Você se identifica com isso?
          </span>
          <h2
            className="mt-4 font-normal leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "var(--color-text)",
            }}
          >
            Você não está sozinha nessa sensação.
          </h2>
          <p
            className="mt-4 max-w-lg mx-auto leading-relaxed"
            style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
          >
            Milhares de mulheres passam exatamente pelo que você está sentindo agora.
            Mas algumas delas decidiram que chega — e mudaram.
          </p>
        </motion.div>

        {/* Pain cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pains.map((pain, i) => (
            <motion.div
              key={pain.headline}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8"
              style={{
                background: "#fff",
                border: "1px solid var(--color-gray-mid)",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
              }}
            >
              <span className="text-3xl mb-4 block">{pain.icon}</span>
              <h3
                className="mb-3 font-medium leading-snug"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.1rem",
                  color: "var(--color-text)",
                }}
              >
                {pain.headline}
              </h3>
              <p
                className="leading-relaxed text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {pain.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Transition line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-14 font-medium"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
            color: "var(--color-text)",
            fontStyle: "italic",
          }}
        >
          "E se existisse uma profissão que pudesse mudar tudo isso para você?"
        </motion.p>
      </div>
    </section>
  );
}
