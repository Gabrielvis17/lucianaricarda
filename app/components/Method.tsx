"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Biossegurança",
    description:
      "Base de tudo. Aprenda a esterilização correta, controle de infecções, uso de EPIs e todos os protocolos que protegem você e sua cliente.",
    icon: "🛡️",
  },
  {
    number: "02",
    title: "Técnica de Perfuração",
    description:
      "Método correto de posicionamento, angulação e perfuração para os principais tipos de piercing. Precisão que vem de prática supervisionada.",
    icon: "💎",
  },
  {
    number: "03",
    title: "Prática Supervisionada",
    description:
      "Horas de aplicação real com orientação direta da Luciana. Você sai da formação com mãos treinadas e confiança para atender.",
    icon: "🎯",
  },
  {
    number: "04",
    title: "Atendimento Humanizado",
    description:
      "Como acolher a cliente, comunicar o procedimento e criar uma experiência memorável que gera indicações e fidelização.",
    icon: "🤝",
  },
  {
    number: "05",
    title: "Posicionamento Profissional",
    description:
      "Como precificar seus serviços, montar seu espaço, criar sua presença digital e construir uma clientela sólida desde o início.",
    icon: "📈",
  },
];

export default function Method() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 px-6" style={{ background: "#fff" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.2em] uppercase font-medium"
            style={{ color: "var(--color-cta)" }}
          >
            Metodologia exclusiva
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
            O Método{" "}
            <span style={{ color: "var(--color-cta)", fontStyle: "italic" }}>
              Body Piercer Humanizado
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-lg mx-auto leading-relaxed"
            style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
          >
            Cinco pilares que transformam iniciantes em profissionais completas —
            do primeiro piercing ao primeiro cliente pagando.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line on desktop */}
          <div
            className="hidden lg:block absolute left-[52px] top-12 bottom-12 w-px"
            style={{ background: "var(--color-gray-mid)" }}
          />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-6 items-start p-6 rounded-2xl group"
                style={{
                  background: "var(--color-gray-light)",
                  border: "1px solid var(--color-gray-mid)",
                }}
              >
                {/* Number */}
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center font-semibold text-white text-sm relative z-10"
                  style={{ background: "var(--color-cta)" }}
                >
                  {step.number}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{step.icon}</span>
                    <h3
                      className="font-medium"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.15rem",
                        color: "var(--color-text)",
                      }}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p
                    className="leading-relaxed text-sm"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12 text-sm"
          style={{ color: "var(--color-text-muted)" }}
        >
          Formação presencial de 1 dia intensivo. Certificado incluso.
        </motion.p>
      </div>
    </section>
  );
}
