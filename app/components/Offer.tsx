"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const WA_LINK =
  "https://wa.me/5500000000000?text=Quero%20ganhar%20dinheiro%20sendo%20Body%20Piercer";

const valueStack = [
  { label: "Formação Presencial Completa", value: "R$ 1.200" },
  { label: "Certificado de Conclusão", value: "R$ 150" },
  { label: "Apostila Exclusiva", value: "R$ 90" },
  { label: "Material de Apoio e Templates", value: "R$ 80" },
  { label: "Coffee Break Premium", value: "R$ 60" },
  { label: "Prática Supervisionada", value: "Incluso" },
  { label: "Grupo de Suporte no WhatsApp", value: "R$ 200" },
  { label: "Mentoria Pós-Formação", value: "R$ 350" },
  { label: "Brindes Exclusivos", value: "R$ 120" },
];

const totalValue = "R$ 2.250";

export default function Offer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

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
            Sua oferta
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
            Tudo isso por um investimento acessível.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-md mx-auto leading-relaxed"
            style={{ color: "var(--color-text-muted)", fontSize: "1rem" }}
          >
            Você está investindo em uma profissão — não em mais um curso que fica
            esquecido numa pasta. Cada centavo tem retorno real.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Value stack */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <p
              className="text-sm font-medium mb-5 tracking-wide uppercase"
              style={{ color: "var(--color-text-muted)" }}
            >
              O que você recebe
            </p>

            <div className="space-y-3">
              {valueStack.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.25 + i * 0.06 }}
                  className="flex items-center justify-between py-3 border-b"
                  style={{ borderColor: "var(--color-gray-mid)" }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] flex-shrink-0"
                      style={{ background: "var(--color-cta)" }}
                    >
                      ✓
                    </span>
                    <span
                      className="text-sm"
                      style={{ color: "var(--color-text)" }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span
                    className="text-sm font-medium flex-shrink-0 ml-4"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Total perceived */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="mt-5 flex items-center justify-between p-4 rounded-xl"
              style={{ background: "var(--color-gray-light)", border: "1px solid var(--color-gray-mid)" }}
            >
              <span className="font-medium" style={{ color: "var(--color-text)" }}>
                Valor total percebido
              </span>
              <span
                className="font-semibold line-through"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.2rem",
                  color: "var(--color-text-muted)",
                }}
              >
                {totalValue}
              </span>
            </motion.div>
          </motion.div>

          {/* Pricing card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl overflow-hidden sticky top-8"
            style={{
              border: "2px solid var(--color-cta)",
              boxShadow: "0 20px 60px rgba(198, 138, 103, 0.18)",
            }}
          >
            {/* Card top */}
            <div
              className="px-8 py-6 text-center"
              style={{ background: "var(--color-cta)" }}
            >
              <p
                className="text-white/80 text-sm tracking-widest uppercase font-medium"
              >
                Formação Body Piercer
              </p>
              <p
                className="text-white mt-1 font-light text-sm"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                com Luciana
              </p>
            </div>

            {/* Card body */}
            <div className="px-8 py-8" style={{ background: "#fff" }}>
              {/* Price options */}
              <div className="space-y-5">
                {/* À vista */}
                <div
                  className="p-5 rounded-2xl text-center"
                  style={{
                    background: "var(--color-gray-light)",
                    border: "2px solid var(--color-cta)",
                  }}
                >
                  <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--color-cta)" }}>
                    Melhor opção
                  </p>
                  <p
                    className="font-semibold"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "2.6rem",
                      color: "var(--color-text)",
                      lineHeight: 1,
                    }}
                  >
                    R$ 2.000
                  </p>
                  <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
                    à vista — economia de R$ 364
                  </p>
                </div>

                {/* Parcelado */}
                <div
                  className="p-5 rounded-2xl text-center"
                  style={{
                    background: "var(--color-gray-light)",
                    border: "1px solid var(--color-gray-mid)",
                  }}
                >
                  <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--color-text-muted)" }}>
                    Ou parcelado
                  </p>
                  <p
                    className="font-semibold"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.8rem",
                      color: "var(--color-text)",
                      lineHeight: 1,
                    }}
                  >
                    12× de R$ 197
                  </p>
                  <p className="text-sm mt-1" style={{ color: "var(--color-text-muted)" }}>
                    no cartão de crédito
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <motion.a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, backgroundColor: "var(--color-cta-hover)" }}
                whileTap={{ scale: 0.97 }}
                className="mt-7 w-full flex items-center justify-center gap-3 py-4 rounded-full text-white font-medium tracking-wide"
                style={{
                  background: "var(--color-cta)",
                  fontSize: "1rem",
                  boxShadow: "0 8px 30px rgba(198, 138, 103, 0.35)",
                  transition: "background-color 0.25s",
                  display: "flex",
                }}
              >
                <WhatsAppIcon />
                Quero ganhar dinheiro sendo Body Piercer
              </motion.a>

              {/* Reassurances */}
              <div className="mt-6 space-y-2">
                {[
                  "🔒 Ambiente seguro e acolhedor",
                  "📜 Certificado incluso",
                  "💬 Suporte pós-formação garantido",
                ].map((item) => (
                  <p
                    key={item}
                    className="text-center text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
