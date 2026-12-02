export async function mensagemErroHttp(resposta: Response, fallback: string): Promise<string> {
  let corpo: unknown = null;
  try {
    corpo = await resposta.json();
  } catch {
    // Respostas de erro de proxy ou sem corpo podem não conter JSON.
  }

  const dados = corpo && typeof corpo === "object" ? corpo as Record<string, unknown> : {};
  const erros = dados.errors && typeof dados.errors === "object"
    ? Object.values(dados.errors as Record<string, unknown>).filter((valor): valor is string => typeof valor === "string")
    : [];
  const detalhe = erros[0] ?? (typeof dados.detail === "string" ? dados.detail : undefined);

  if (resposta.status === 400 || resposta.status === 422) return detalhe || "Confira os dados informados e tente novamente.";
  if (resposta.status === 401) return "Sua sessão expirou. Entre novamente.";
  if (resposta.status === 403) return "Você não tem permissão para realizar esta ação.";
  if (resposta.status === 404) return "O item solicitado não foi encontrado. Atualize a página e tente novamente.";
  if (resposta.status === 409) return detalhe || "Esta ação não pode ser concluída porque os dados foram alterados. Atualize a página e tente novamente.";
  if (resposta.status === 413) return "O arquivo enviado excede o tamanho permitido.";
  if (resposta.status >= 500) return "O serviço está temporariamente indisponível. Tente novamente mais tarde.";
  return fallback;
}
