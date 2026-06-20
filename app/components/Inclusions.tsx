"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const inclusions = [
  {
    icon: "🎓",
    title: "Formação Presencial Completa",
    description: "Um dia inteiro de imersão com conteúdo técnico e prático, em pequenos grupos para atenção personalizada.",
  },
  {
    icon: "📜",
    title: "Certificado de Conclusão",
    description: "Certificado profissional para você apresentar a clientes e construir sua credibilidade desde o primeiro dia.",
  },
  {
    icon: "📖",
    title: "Apostila Exclusiva",
    description: "Material didático completo com protocolos, fichas de anamnese e guias de pós-perfuração para entregar às clientes.",
  },
  {
    icon: "🧰",
    title: "Material de Apoio",
    description: "Guias de referência, listas de fornecedores confiáveis e templates de precificação para começar com o pé direito.",
  },
  {
    icon: "☕",
    title: "Coffee Break Premium",
    description: "Pausas com coffee break incluído. Porque você merece aprender em um ambiente acolhedor e bem cuidado.",
  },
  {
    icon: "💉",
    title: "Aplicação Prática Supervisionada",
    description: "Você perfura de verdade, com orientação direta. A prática é o coração da formação — não saberá apenas na teoria.",
  },
  {
    icon: "💬",
    title: "Grupo de Suporte no WhatsApp",
    description: "Acesso a um grupo exclusivo de alunas formadas pela Luciana, com trocas, dúvidas e suporte contínuo.",
  },
  {
    icon: "🌟",
    title: "Mentoria Pós-Formação",
    description: "Um encontro online após a formação para tirar dúvidas da prática real, quando você já está atendendo.",
  },
  {
    icon: "🎁",
    title: "Brindes Exclusivos",
    description: "Surpresas selecionadas pela Luciana para as alunas da formação. Nada de brindes genéricos.",
  },
];

export default function Inclusions() {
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
            O que está incluído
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
            Tudo o que você precisa para começar.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-md mx-auto leading-relaxed"
            style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
          >
            Cada detalhe foi pensado para que você saia da formação preparada
            — técnica, mentalmente e com os recursos certos.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {inclusions.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.08)" }}
              className="p-6 rounded-2xl"
              style={{
                background: "#fff",
                border: "1px solid var(--color-gray-mid)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transition: "box-shadow 0.3s, transform 0.3s",
              }}
            >
              <span className="text-2xl mb-3 block">{item.icon}</span>
              <h3
                className="font-medium mb-2"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1rem",
                  color: "var(--color-text)",
                }}
              >
                {item.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-text-muted)" }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
