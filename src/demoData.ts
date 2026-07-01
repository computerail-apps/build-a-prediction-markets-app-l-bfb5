import { Market } from './types';
export const DEMO_MARKETS: Market[] = [
  { id:'1', title:'Will the Fed cut rates in Q1 2025?', description:'', category:'Finance',
    yes_price:0.62, no_price:0.38, volume:245000, closes_at:'2025-03-31', resolved:false },
  { id:'2', title:'Will Bitcoin exceed $100k by end of 2025?', description:'', category:'Crypto',
    yes_price:0.55, no_price:0.45, volume:890000, closes_at:'2025-12-31', resolved:false },
  { id:'3', title:'Will AI pass the bar exam by 2025?', description:'', category:'Technology',
    yes_price:0.78, no_price:0.22, volume:120000, closes_at:'2025-06-30', resolved:false },
  { id:'4', title:'Will SpaceX land on Mars before 2030?', description:'', category:'Science',
    yes_price:0.31, no_price:0.69, volume:67000, closes_at:'2029-12-31', resolved:false },
  { id:'5', title:'Will the S&P 500 hit 6000 in 2025?', description:'', category:'Finance',
    yes_price:0.71, no_price:0.29, volume:430000, closes_at:'2025-12-31', resolved:false },
  { id:'6', title:'Will a new US state be admitted by 2030?', description:'', category:'Politics',
    yes_price:0.12, no_price:0.88, volume:34000, closes_at:'2030-01-01', resolved:false },
];
