export interface UserState {
  balance: number;
  adsWatchedToday: number;
  lastAdWatchDate: string; // ISO Date string
}

export enum ViewState {
  HOME = 'HOME',
  EARN = 'EARN',
  WALLET = 'WALLET',
  ANALYZER = 'ANALYZER',
  QUIZ = 'QUIZ'
}

export interface Transaction {
  id: string;
  amount: number;
  method: string;
  number: string;
  date: string;
  status: 'Pending' | 'Paid';
}