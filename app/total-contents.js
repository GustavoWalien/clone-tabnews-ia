const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

async function fetchTotalContents() {
  try {
    const response = await fetch(CONTENTS_URL, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function TotalContents() {
  const totalContents = await fetchTotalContents();

  return (
    <p>
      {totalContents === null
        ? "Não foi possível carregar o total de conteúdos do TabNews agora."
        : `O TabNews já tem ${totalContents.toLocaleString("pt-BR")} conteúdos públicos.`}
    </p>
  );
}
