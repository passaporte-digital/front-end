import type { MaquinaRequest, MaquinaResponse } from "./maquina";
import { getToken } from "./auth";

const API_BASE = "/api/backend";

async function mensagemErroDaApi(resposta: Response, operacao: "cadastro" | "upload"): Promise<string> {
  let corpo: unknown;
  try {
    corpo = await resposta.json();
  } catch {
    corpo = null;
  }

  if (
    resposta.status === 400 &&
    typeof corpo === "object" && corpo !== null &&
    "errors" in corpo && typeof corpo.errors === "object" && corpo.errors !== null
  ) {
    const campos = corpo.errors as Record<string, unknown>;
    if ("nome" in campos) return "Informe o nome da máquina.";
    if ("descricao" in campos) return "Revise a descrição da máquina.";
    if ("urlFoto" in campos || "url_foto" in campos) return "Verifique a imagem selecionada.";
    return "Verifique os dados da máquina.";
  }

  if (resposta.status === 401) return "Sua sessão expirou. Entre novamente.";
  if (resposta.status === 403) return "Você não tem permissão para realizar esta ação.";
  if (resposta.status === 409) return "Já existe uma máquina com esses dados.";
  if (resposta.status === 413) return "A imagem excede o tamanho permitido.";
  if (resposta.status >= 500) return "O serviço está indisponível. Tente novamente.";
  return operacao === "cadastro"
    ? "Não foi possível cadastrar a máquina. Confira os dados e tente novamente."
    : "Não foi possível enviar a imagem. Tente novamente.";
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function cadastrarMaquina(request: MaquinaRequest): Promise<MaquinaResponse> {
  const resposta = await fetch(`${API_BASE}/maquinas`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      nome: request.nome,
      descricao: request.descricao ?? null,
      urlFoto: request.urlFoto ?? null,
    }),
  });

  if (!resposta.ok) {
    throw new Error(await mensagemErroDaApi(resposta, "cadastro"));
  }

  return resposta.json();
}

async function uploadImagem(arquivo: File): Promise<string> {
  const formData = new FormData();
  formData.append("arquivo", arquivo);

  const headers = new Headers();
  const token = getToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const resposta = await fetch(`${API_BASE}/maquinas/upload`, {
    method: "POST",
    headers,
    body: formData,
  });

  if (!resposta.ok) {
    throw new Error(await mensagemErroDaApi(resposta, "upload"));
  }

  const dados = await resposta.json();
  const url = dados.url as string;

  // A API pode devolver caminho relativo (ex.: /uploads/foto.jpg)
  return /^https?:\/\//i.test(url) ? url : `${API_BASE}${url.startsWith("/") ? "" : "/"}${url}`;
}

export const maquinaService = {
  cadastrarMaquina,
  uploadImagem,
};
