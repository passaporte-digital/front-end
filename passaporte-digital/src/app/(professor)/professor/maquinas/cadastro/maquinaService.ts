import type { MaquinaRequest, MaquinaResponse } from "./maquina";
import { getToken } from "./auth";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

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
    const corpo = await resposta.text();
    throw new Error(`Erro ao cadastrar máquina: ${resposta.status} ${corpo}`);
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
    const corpo = await resposta.text();
    throw new Error(`Erro ao fazer upload da imagem: ${resposta.status} ${corpo}`);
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