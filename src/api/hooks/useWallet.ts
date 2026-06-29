import { useQuery } from '@tanstack/react-query';
import api from '../api';

export interface WalletTransaction {
  id: string;
  amount: number | string;
  type: 'CREDIT' | 'DEBIT';
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
  description: string | null;
  referenceId: string | null;
  orderId: string | null;
  bankAccountId: string | null;
  initiatedBy: string;
  createdAt: string;
}

export interface WalletResponse {
  success: boolean;
  message: string;
  data: {
    totalBalance: number | string;
    currency: string;
    transactions: WalletTransaction[];
    totalTransactions: number;
    totalPages: number;
    currentPage: number;
    count: number;
  };
}

const fetchWalletTransactions = async (page = 1, limit = 20): Promise<WalletResponse['data']> => {
  const response = await api.get<WalletResponse>(`/delivery/wallet/all?page=${page}&limit=${limit}`);
  return response.data.data;
};

export const useWalletTransactions = (page = 1, limit = 20) => {
  return useQuery({
    queryKey: ['wallet-transactions', page, limit],
    queryFn: () => fetchWalletTransactions(page, limit),
  });
};
