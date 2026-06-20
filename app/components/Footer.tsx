export default function Footer() {
  return (
    <footer
      className="py-10 px-6 text-center"
      style={{ background: "var(--color-gray-light)", borderTop: "1px solid var(--color-gray-mid)" }}
    >
      <p
        className="font-medium"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.1rem",
          color: "var(--color-text)",
        }}
      >
        Formação Body Piercer Humanizado
      </p>
      <p className="mt-1 text-sm" style={{ color: "var(--color-text-muted)" }}>
        com Luciana · Enfermeira &amp; Especialista em Biossegurança
      </p>
      <p className="mt-4 text-xs" style={{ color: "var(--color-text-muted)" }}>
        © {new Date().getFullYear()} · Todos os direitos reservados
      </p>
      <p className="mt-2 text-xs max-w-lg mx-auto leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
        Os resultados financeiros apresentados são baseados em relatos de alunas e não constituem garantia de renda.
        Resultados individuais dependem de dedicação, localidade e esforço de cada aluna.
      </p>
    </footer>
  );
}
