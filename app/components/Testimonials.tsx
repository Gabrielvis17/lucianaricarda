"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const testimonials = [
  {
    name: "Ana Paula S.",
    location: "São Paulo, SP",
    initials: "AP",
    text: "Eu estava desempregada há 8 meses quando decidi fazer a formação da Luciana. Em menos de 1 mês após a formação, fiz meus primeiros 12 atendimentos e já cobri o investimento. Hoje tenho minha própria agenda e clientes fidelizadas.",
    highlight: "Cobri o investimento em menos de 1 mês",
  },
  {
    name: "Carla M.",
    location: "Rio de Janeiro, RJ",
    initials: "CM",
    text: "O que me surpreendeu foi a atenção da Luciana com cada detalhe. Eu tinha muito medo de piercings antes — de errar, de machucar. Depois da formação essa insegurança foi embora. Ela não só ensina técnica, ela te dá confiança.",
    highlight: "A insegurança foi embora completamente",
  },
  {
    name: "Fernanda L.",
    location: "Belo Horizonte, MG",
    initials: "FL",
    text: "Sou enfermeira como a Luciana e pensei que seria mais do mesmo. Me enganei. O foco em humanização e o método dela são únicos. Em 3 meses construí uma clientela sólida com a base que ela me deu.",
    highlight: "Clientela sólida em 3 meses",
  },
  {
    name: "Mariana T.",
    location: "Curitiba, PR",
    initials: "MT",
    text: "Estava na dúvida se valia o investimento. Hoje olho pra trás e percebo que foi a melhor decisão profissional que tomei. A formação é muito mais completa do que eu esperava. Inclui tudo mesmo.",
    highlight: "A melhor decisão profissional que tomei",
  },
  {
    name: "Priscila R.",
    location: "Goiânia, GO",
    initials: "PR",
    text: "A Luciana explica cada passo com tanta calma e clareza. Nunca me senti burra ou incapaz. Pelo contrário — saí da formação sentindo que conseguiria. E consegui. Já estou com agenda cheia nos fins de semana.",
    highlight: "Agenda cheia nos fins de semana",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  const next = () => setActive((p) => (p + 1) % testimonials.length);
  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[active];

  return (
    <section ref={ref} className="py-24 px-6" style={{ background: "#fff" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.2em] uppercase font-medium"
            style={{ color: "var(--color-cta)" }}
          >
            Quem já transformou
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
            Histórias reais de mulheres como você.
          </motion.h2>
        </div>

        {/* Main testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div
            className="p-8 md:p-12 rounded-3xl relative overflow-hidden"
            style={{
              background: "var(--color-gray-light)",
              border: "1px solid var(--color-gray-mid)",
            }}
          >
            {/* Quote mark */}
            <div
              className="absolute top-6 left-8 text-7xl leading-none font-serif opacity-15 pointer-events-none select-none"
              style={{ color: "var(--color-cta)", fontFamily: "'Playfair Display', serif" }}
            >
              "
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Highlight badge */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
                  style={{ background: "var(--color-cta)", color: "#fff" }}
                >
                  ✦ {t.highlight}
                </div>

                <p
                  className="leading-relaxed mb-8"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
                    color: "var(--color-text)",
                    fontStyle: "italic",
                  }}
                >
                  {t.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-medium text-sm flex-shrink-0"
                    style={{ background: "var(--color-accent)" }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: "var(--color-text)" }}>
                      {t.name}
                    </p>
                    <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                      {t.location}
                    </p>
                  </div>
                  {/* Stars */}
                  <div className="ml-auto flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ color: "var(--color-cta)" }}>★</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                border: "1px solid var(--color-gray-mid)",
                color: "var(--color-text-muted)",
              }}
              aria-label="Anterior"
            >
              ←
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? "24px" : "8px",
                    height: "8px",
                    background: i === active ? "var(--color-cta)" : "var(--color-gray-mid)",
                  }}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                border: "1px solid var(--color-gray-mid)",
                color: "var(--color-text-muted)",
              }}
              aria-label="Próximo"
            >
              →
            </button>
          </div>
        </motion.div>

        {/* Proof strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 flex flex-wrap justify-center gap-8"
        >
          {[
            { icon: "📸", label: "Fotos de alunas em prática" },
            { icon: "🎥", label: "Vídeos de depoimentos" },
            { icon: "💬", label: "Prints de resultados reais" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2.5 px-5 py-3 rounded-full text-sm"
              style={{
                border: "1px solid var(--color-gray-mid)",
                color: "var(--color-text-muted)",
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
