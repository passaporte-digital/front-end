/** Quantidade de divisões do eixo Y (0 até o máximo). */
export const DIVISOES_EIXO = 4;

/**
 * Topo do eixo Y sempre em múltiplo de 4 e com folga acima do maior valor,
 * para nenhuma barra/ponto encostar na borda superior do gráfico.
 */
export function calcularMaximoEixo(valores: readonly number[]): number {
  const maior = valores.reduce((atual, valor) => Math.max(atual, valor), 0);

  let maximo = Math.max(
    DIVISOES_EIXO,
    Math.ceil(maior / DIVISOES_EIXO) * DIVISOES_EIXO
  );

  if (maximo === maior) maximo += DIVISOES_EIXO;

  return maximo;
}

/** Valores exibidos no eixo Y, do topo (máximo) até a base (zero). */
export function marcasDoEixo(maximo: number): number[] {
  return Array.from({ length: DIVISOES_EIXO + 1 }, (_, indice) =>
    Math.round(maximo - (maximo / DIVISOES_EIXO) * indice)
  );
}

/** Converte um valor em posição percentual vertical (0% = topo). */
export function posicaoVertical(valor: number, maximo: number): number {
  if (maximo <= 0) return 100;
  return 100 - (valor / maximo) * 100;
}
