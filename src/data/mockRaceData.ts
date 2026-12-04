export interface BetSummaryItem {
  label: string;
  value: number;
}

export interface SnailWinItem {
  snail: string;
  wins: number;
}

export const betsDonutData: BetSummaryItem[] = [
  { label: 'Ganadas', value: 6 },
  { label: 'Perdidas', value: 4 },
];

// Total de victorias = 6 carreras simuladas en el día
export const snailWinsBarData: SnailWinItem[] = [
  { snail: 'Turbo Caracol', wins: 2 },
  { snail: 'Rayo Baboso', wins: 1 },
  { snail: 'Don Concha', wins: 1 },
  { snail: 'Flash Verde', wins: 1 },
  { snail: 'Baba Veloz', wins: 1 },
  { snail: 'Lento Seguro', wins: 0 },
];