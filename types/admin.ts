
export type AdminUser = {
  id: string;
  email: string;
  username: string;
  created_at: string;
  downPaymentCount: number;
  mortgageCount: number;
};

export type AdminData = {
  totalUsers: number;
  totalDownPayments: number;
  totalMortgages: number;
  users: AdminUser[];
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
};
