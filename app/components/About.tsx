"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  "Enfermeira com especialização em biossegurança",
  "Método próprio de Body Piercing Humanizado",
  "Mais de 3 anos formando profissionais",
  "Técnica baseada em saúde e acolhimento",
  "Mais de 200 alunas transformadas",
  "Referência regional na área de piercing profissional",
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      style={{ background: "var(--color-gray-light)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: photo placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div
              className="w-full aspect-[3/4] rounded-3xl overflow-hidden relative"
              style={{
                background: "linear-gradient(135deg, #D9B8A0 0%, #C68A67 100%)",
              }}
            >
              {/* Placeholder for photo - in production, replace with <Image> */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/60">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="text-sm">Foto da Luciana</span>
              </div>

              {/* Floating credential badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.95)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                }}
              >
                <p
                  className="font-semibold"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "var(--color-text)",
                    fontSize: "1rem",
                  }}
                >
                  Luciana
                </p>
                <p className="text-sm mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                  Enfermeira · Body Piercer · Formadora
                </p>
                <div
                  className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: "var(--color-gray-light)", color: "var(--color-cta)" }}
                >
                  ✦ Especialista em Biossegurança
                </div>
              </motion.div>
            </div>

            {/* Decorative circle */}
            <div
              className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-30 pointer-events-none"
              style={{ background: "var(--color-accent)" }}
            />
          </motion.div>

          {/* Right: text */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs tracking-[0.2em] uppercase font-medium"
              style={{ color: "var(--color-cta)" }}
            >
              Sua mentora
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
              Conhecimento técnico com olhar humano.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-5 leading-relaxed"
              style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
            >
              Luciana é enfermeira apaixonada por body piercing. A combinação da sua
              formação na área da saúde com a prática artística resultou em um método
              único — que prioriza a segurança da cliente sem abrir mão da experiência
              acolhedora.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-4 leading-relaxed"
              style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
            >
              Ao longo dos anos formando novas profissionais, Luciana percebeu que
              técnica sozinha não basta. Por isso sua formação vai muito além do piercing:
              ela ensina como se posicionar, como precificar e como criar uma carreira sólida.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 space-y-3"
            >
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.4 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span
                    className="mt-1 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-white text-[10px]"
                    style={{ background: "var(--color-cta)" }}
                  >
                    ✓
                  </span>
                  <span style={{ color: "var(--color-text)", fontSize: "0.9375rem" }}>
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
