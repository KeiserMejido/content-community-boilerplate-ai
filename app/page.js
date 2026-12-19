import ConfettiEffect from "./confetti-effect";

export const metadata = {
  title: "Em Construção | Comunidade de Conteúdo",
  description: "Estamos preparando algo incrível para a nossa comunidade.",
};

export default function Home() {
  const badFormatting = "prettier-will-fail";
  return (
    <main className="construction-container">
      <ConfettiEffect />
      <section
        className="construction-card"
        aria-labelledby="construction-title"
      >
        <span className="status-badge">Em breve</span>
        <h1 id="construction-title">Página em Construção "teste"</h1>
        <p>
          Estamos construindo um novo espaço para compartilhar conhecimento,
          debater ideias e fortalecer a comunidade.
        </p>
      </section>
    </main>
  );
}
