"use client";

import { motion, type Variants } from "framer-motion";

const WA_LINK = "https://wa.me/5500000000000?text=Quero%20ganhar%20dinheiro%20sendo%20Body%20Piercer";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" },
  }),
};

const floatAnim = {
  y: [0, -10, 0] as number[],
  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const },
};

export default function Hero() {
  return (
    <section
      style={{ background: "var(--color-bg)" }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      {/* Decorative blobs */}
      <motion.div
        animate={floatAnim}
        className="absolute top-[-80px] right-[-60px] w-[420px] h-[420px] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #D9B8A0 0%, transparent 70%)" }}
      />
      <motion.div
        animate={{ y: [0, -10, 0] as number[], transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const, delay: 1 } }}
        className="absolute bottom-[-100px] left-[-80px] w-[360px] h-[360px] rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #C68A67 0%, transparent 70%)" }}
      />

      {/* Eyebrow */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex items-center gap-3 mb-8"
      >
        <div className="h-px w-10" style={{ background: "var(--color-accent)" }} />
        <span
          className="text-xs tracking-[0.2em] uppercase font-medium"
          style={{ color: "var(--color-cta)" }}
        >
          Formação Presencial
        </span>
        <div className="h-px w-10" style={{ background: "var(--color-accent)" }} />
      </motion.div>

      {/* Headline */}
      <motion.h1
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center max-w-3xl leading-tight font-normal"
        style={{
          fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
          color: "var(--color-text)",
          fontFamily: "'Playfair Display', serif",
        }}
      >
        Transforme sua paixão em{" "}
        <em style={{ color: "var(--color-cta)", fontStyle: "italic" }}>
          uma profissão valorizada.
        </em>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center max-w-xl mt-6 leading-relaxed"
        style={{
          fontSize: "clamp(1rem, 2vw, 1.125rem)",
          color: "var(--color-text-muted)",
        }}
      >
        Aprenda Body Piercing Humanizado com uma enfermeira especialista em biossegurança
        e descubra como construir uma nova fonte de renda com confiança.
      </motion.p>

      {/* CTA */}
      <motion.a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        custom={3}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        whileHover={{ scale: 1.03, backgroundColor: "var(--color-cta-hover)" }}
        whileTap={{ scale: 0.97 }}
        className="mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-medium tracking-wide shadow-lg"
        style={{
          backgroundColor: "var(--color-cta)",
          fontSize: "1rem",
          boxShadow: "0 8px 30px rgba(198, 138, 103, 0.35)",
          transition: "background-color 0.25s",
        }}
      >
        <WhatsAppIcon />
        Quero me tornar Body Piercer
      </motion.a>

      {/* Social proof strip */}
      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-14 flex flex-wrap items-center justify-center gap-8"
      >
        {[
          { value: "200+", label: "Alunas formadas" },
          { value: "5★", label: "Avaliação média" },
          { value: "3 anos", label: "Formando profissionais" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p
              className="font-semibold"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.6rem",
                color: "var(--color-cta)",
              }}
            >
              {stat.value}
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 2.2, duration: 1 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest" style={{ color: "var(--color-text-muted)" }}>
          ROLE PARA BAIXO
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 rounded-full"
          style={{ background: "var(--color-accent)" }}
        />
      </motion.div>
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
