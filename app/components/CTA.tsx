"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const WA_LINK =
  "https://wa.me/5500000000000?text=Quero%20ganhar%20dinheiro%20sendo%20Body%20Piercer";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: "#fff" }}
    >
      {/* Decorative background blobs */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-60px] right-[-80px] w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #C68A67 0%, transparent 70%)" }}
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-80px] left-[-60px] w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #D9B8A0 0%, transparent 70%)" }}
      />

      <div className="max-w-3xl mx-auto relative text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-10" style={{ background: "var(--color-accent)" }} />
          <span
            className="text-xs tracking-[0.2em] uppercase font-medium"
            style={{ color: "var(--color-cta)" }}
          >
            Sua próxima decisão
          </span>
          <div className="h-px w-10" style={{ background: "var(--color-accent)" }} />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-normal leading-tight"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3.4rem)",
            color: "var(--color-text)",
          }}
        >
          Talvez essa seja a oportunidade que você{" "}
          <em style={{ color: "var(--color-cta)", fontStyle: "italic" }}>
            estava esperando
          </em>{" "}
          para mudar sua história profissional.
        </motion.h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="mt-7 leading-relaxed max-w-xl mx-auto"
          style={{
            color: "var(--color-text-muted)",
            fontSize: "clamp(1rem, 2vw, 1.125rem)",
          }}
        >
          Você chegou até aqui por algum motivo. Talvez seja a insatisfação com o
          trabalho atual. Talvez seja a vontade de ter mais liberdade. Seja o que
          for — o próximo passo é simples.
        </motion.p>

        {/* CTA button */}
        <motion.a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.35 }}
          whileHover={{ scale: 1.03, backgroundColor: "var(--color-cta-hover)" }}
          whileTap={{ scale: 0.97 }}
          className="mt-10 inline-flex items-center gap-3 px-10 py-5 rounded-full text-white font-medium tracking-wide"
          style={{
            backgroundColor: "var(--color-cta)",
            fontSize: "1.0625rem",
            boxShadow: "0 12px 40px rgba(198, 138, 103, 0.40)",
            transition: "background-color 0.25s",
          }}
        >
          <WhatsAppIcon />
          Quero ganhar dinheiro sendo Body Piercer
        </motion.a>

        {/* Sub-note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-5 text-sm"
          style={{ color: "var(--color-text-muted)" }}
        >
          Fale com a Luciana agora e garanta sua vaga na próxima turma.
        </motion.p>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-4"
        >
          {[
            { icon: "👩‍⚕️", label: "Formada por enfermeira especialista" },
            { icon: "🛡️", label: "Biossegurança rigorosa" },
            { icon: "💬", label: "Suporte pós-formação incluso" },
            { icon: "📜", label: "Certificado profissional" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 text-sm"
              style={{ color: "var(--color-text-muted)" }}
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

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
