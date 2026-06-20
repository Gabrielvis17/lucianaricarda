"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const faqs = [
  {
    q: "Preciso ter experiência prévia com piercing para participar?",
    a: "Não. A formação foi desenvolvida especialmente para iniciantes. Você não precisa de nenhuma experiência anterior — o método da Luciana parte do zero e conduz você até estar preparada para atender com confiança e segurança.",
  },
  {
    q: "Vou receber certificado ao final?",
    a: "Sim. Ao concluir a formação, você recebe um certificado de conclusão que comprova sua capacitação profissional. Ele é parte da construção da sua credibilidade como Body Piercer.",
  },
  {
    q: "Terei suporte depois da formação?",
    a: "Sim. Você entra para o grupo exclusivo de alunas no WhatsApp, tem acesso à mentoria pós-formação com a Luciana e pode continuar tirando dúvidas mesmo depois que já estiver atendendo.",
  },
  {
    q: "Posso começar a atender clientes logo após a formação?",
    a: "Sim. A formação é pensada justamente para que você saia pronta para atender. Você pratica durante o dia de imersão sob orientação direta da Luciana — e sai com a técnica, o protocolo e a confiança necessários.",
  },
  {
    q: "Preciso ser da área da saúde para fazer a formação?",
    a: "De forma alguma. Pessoas de qualquer área podem participar. O conteúdo de biossegurança é ensinado do zero pela Luciana, de forma clara e acessível para quem não tem formação na saúde.",
  },
  {
    q: "Como é a dinâmica do dia de formação?",
    a: "É uma imersão presencial de um dia completo. Você começa pela teoria de biossegurança, avança para as técnicas de perfuração, realiza a prática supervisionada e termina com orientações de posicionamento e atendimento humanizado. Inclui coffee break.",
  },
  {
    q: "Onde acontece a formação?",
    a: "A formação acontece presencialmente. Ao entrar em contato pelo WhatsApp, você recebe todas as informações sobre local, data e horário das próximas turmas disponíveis.",
  },
  {
    q: "As turmas são grandes? Vou ter atenção individualizada?",
    a: "As turmas são intencionalmente pequenas. Isso é parte do método da Luciana: garantir que cada aluna tenha atenção real durante a prática, sem se sentir perdida em meio a um grupo grande.",
  },
  {
    q: "Posso parcelar o investimento?",
    a: "Sim. Você pode parcelar em até 12× de R$ 197 no cartão de crédito. Ou, se preferir pagar à vista, o valor é de R$ 2.000 — com uma economia de R$ 364 em relação ao parcelado.",
  },
  {
    q: "E se eu me arrepender depois de comprar?",
    a: "Converse com a Luciana diretamente pelo WhatsApp antes de confirmar. Ela tira todas as suas dúvidas pessoalmente, para que você tome a decisão com clareza e sem pressa.",
  },
  {
    q: "Qual o retorno financeiro esperado?",
    a: "Isso varia conforme dedicação, localidade e esforço de divulgação — mas muitas alunas recuperam o investimento nos primeiros atendimentos. O potencial real a médio prazo fica entre R$ 5.000 e R$ 12.000 por mês para uma profissional com agenda estruturada.",
  },
];

function FAQItem({ q, a, index, inView }: { q: string; a: string; index: number; inView: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="border-b"
      style={{ borderColor: "var(--color-gray-mid)" }}
    >
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span
          className="font-medium leading-snug"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(0.95rem, 1.8vw, 1.05rem)",
            color: "var(--color-text)",
          }}
        >
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-lg leading-none"
          style={{ background: open ? "var(--color-cta)" : "var(--color-gray-mid)" }}
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="pb-5 leading-relaxed pr-10"
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.9375rem",
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      style={{ background: "var(--color-gray-light)" }}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.2em] uppercase font-medium"
            style={{ color: "var(--color-cta)" }}
          >
            Dúvidas frequentes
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
            Respondemos antes que você precise perguntar.
          </motion.h2>
        </div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-2xl overflow-hidden px-6"
          style={{
            background: "#fff",
            border: "1px solid var(--color-gray-mid)",
            boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
          }}
        >
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} inView={inView} />
          ))}
        </motion.div>

        {/* Still have questions */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mt-10 text-sm"
          style={{ color: "var(--color-text-muted)" }}
        >
          Ainda tem dúvidas?{" "}
          <a
            href="https://wa.me/5500000000000?text=Tenho%20uma%20d%C3%BAvida%20sobre%20a%20forma%C3%A7%C3%A3o"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-2"
            style={{ color: "var(--color-cta)" }}
          >
            Fale com a Luciana no WhatsApp
          </a>
        </motion.p>
      </div>
    </section>
  );
}
