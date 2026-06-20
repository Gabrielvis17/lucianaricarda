"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "R$ 150–400", label: "por atendimento" },
  { value: "3–5h", label: "de trabalho por dia" },
  { value: "Zero", label: "experiência necessária" },
];

export default function Opportunity() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 px-6" style={{ background: "#fff" }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs tracking-[0.2em] uppercase font-medium"
              style={{ color: "var(--color-cta)" }}
            >
              A oportunidade
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mt-4 font-normal leading-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                color: "var(--color-text)",
              }}
            >
              O mercado de body piercing cresce todo ano — e ainda tem espaço para você.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-5 leading-relaxed"
              style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
            >
              A cultura do piercing deixou de ser nicho. Hoje, ele é moda, é arte, é expressão
              pessoal. E profissionais qualificadas com foco em saúde e humanização são cada
              vez mais valorizadas — e escassas.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-4 leading-relaxed"
              style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
            >
              Você não precisa de experiência prévia. Não precisa de curso universitário.
              Precisa de <strong style={{ color: "var(--color-text)" }}>técnica certa, postura profissional e a formação adequada.</strong>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {["Horário flexível", "Alta demanda", "Baixo investimento inicial", "Alta margem"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm"
                  style={{
                    background: "var(--color-gray-light)",
                    color: "var(--color-text)",
                    border: "1px solid var(--color-gray-mid)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: stats */}
          <div className="grid grid-cols-1 gap-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-5 p-6 rounded-2xl"
                style={{
                  background: "var(--color-gray-light)",
                  border: "1px solid var(--color-gray-mid)",
                }}
              >
                <div
                  className="w-1 self-stretch rounded-full flex-shrink-0"
                  style={{ background: "var(--color-cta)" }}
                />
                <div>
                  <p
                    className="font-semibold leading-none"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "2rem",
                      color: "var(--color-cta)",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.56 }}
              className="p-6 rounded-2xl text-center"
              style={{
                background: "var(--color-cta)",
                color: "#fff",
              }}
            >
              <p
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem" }}
              >
                Uma Body Piercer com agenda cheia pode faturar entre
              </p>
              <p
                className="mt-1 font-bold"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem" }}
              >
                R$ 5.000 – R$ 12.000/mês
              </p>
              <p className="text-sm mt-1 opacity-80">sem promessas, com realidade</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
