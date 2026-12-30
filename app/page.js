import { Suspense } from "react";
import WelcomeConfetti from "./welcome-confetti";

const contentsEndpoint =
  "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new";
const numberFormat = new Intl.NumberFormat("pt-BR");

async function PublishedContents() {
  try {
    const response = await fetch(contentsEndpoint, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    const total = response.headers.get("x-pagination-total-rows");

    if (response.ok && total && /^\d+$/.test(total)) {
      return (
        <p className="publication-count">
          <strong>{numberFormat.format(Number(total))}</strong> conteúdos
          publicados no TabNews
        </p>
      );
    }
  } catch {
    // The page and official link stay available if the API cannot be reached.
  }

  return (
    <p className="publication-count">Total de publicações indisponível no momento.</p>
  );
}

export default function Home() {
  return (
    <main>
      <WelcomeConfetti />
      <h1>Em Construção</h1>
      <p className="description">
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na internet
        para quem trabalha com tecnologia e precisa consumir conteúdos com valor
        concreto
      </p>
      <Suspense
        fallback={<p className="publication-count">Consultando o total de publicações…</p>}
      >
        <PublishedContents />
      </Suspense>
      <a href="https://www.tabnews.com.br/">Visitar o TabNews oficial</a>
    </main>
  );
}
