import { Suspense } from "react";
import Confetti from "./confetti";
import TotalContents from "./total-contents";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "1.5rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confetti />

      <h1>🚧 Quebrada de propósito 🚧</h1>

      <p style={{ maxWidth: "40rem", fontSize: "1.25rem", lineHeight: 1.5 }}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>

      <Suspense fallback={<p>Carregando o total de conteúdos do TabNews…</p>}>
        <TotalContents />
      </Suspense>

      <a href="https://www.tabnews.com.br" target="_blank" rel="noreferrer">
        Visite o site oficial do TabNews
      </a>
    </main>
  );
}
