export type Transaction = {
  id: string;
  type: 'revenue' | 'expense';
  category: string;
  amount: number;
  date: string;
  description: string;
};

export type Appointment = {
  id: string;
  title: string;
  date: string;
  time: string;
  details: string;
};
