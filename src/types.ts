export interface Market {
  id: string;
  title: string;
  description: string;
  category: string;
  yes_price: number;
  no_price: number;
  volume: number;
  closes_at: string;
  resolved: boolean;
  outcome?: boolean;
}
export interface Position {
  id: string;
  market_id: string;
  user_id: string;
  side: 'YES' | 'NO';
  shares: number;
  avg_price: number;
}
