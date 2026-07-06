import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { ErrorMessage, SuccessMessage } from '../../utils/utils';

export interface DeliveryPayout {
  id: string;
  deliveryPartnerId: string;
  bankAccountId: string | null;
  amount: number | string;
  currency: string;
  status: 'PENDING' | 'SUCCESS' | 'REJECTED' | 'FAILED' | 'REFUNDED';
  rejectReason: string | null;
  failureReason: string | null;
  refundReason: string | null;
  initiatedAt: string;
  completedAt: string | null;
  reference: string | null;
  createdAt: string;
  updatedAt: string;
  bankAccount?: {
    bankName: string;
    accountNumber: string;
    accountHolder: string;
    ifsc?: string;
  };
}

export interface PayoutResponse {
  success: boolean;
  message: string;
  data: {
    payouts: DeliveryPayout[];
    totalPayouts: number;
    totalPages: number;
    currentPage: number;
    count: number;
  };
}

export interface SinglePayoutResponse {
  success: boolean;
  message: string;
  data: DeliveryPayout;
}

const fetchDeliveryPayouts = async (page = 1, limit = 100, status?: string): Promise<PayoutResponse['data']> => {
  const query = new URLSearchParams();
  query.append('page', String(page));
  query.append('limit', String(limit));
  if (status && status !== 'all') {
    query.append('status', status);
  }
  const response = await api.get<PayoutResponse>(`/delivery/payout/all?${query.toString()}`);
  return response.data.data;
};

const requestDeliveryPayout = async (payload: { bankAccountId: string | number; amount: number }): Promise<any> => {
  const response = await api.post('/delivery/payout/request', payload);
  return response.data;
};

const cancelDeliveryPayout = async (id: string | number): Promise<any> => {
  const response = await api.post(`/delivery/payout/${id}/cancel`);
  return response.data;
};

export const useDeliveryPayouts = (page = 1, limit = 100, status?: string) => {
  return useQuery({
    queryKey: ['delivery-payouts', page, limit, status],
    queryFn: () => fetchDeliveryPayouts(page, limit, status),
  });
};

export const useRequestDeliveryPayout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: requestDeliveryPayout,
    onSuccess: (response) => {
      SuccessMessage(response.message || "Payout requested successfully");
      queryClient.invalidateQueries({ queryKey: ['delivery-payouts'] });
      queryClient.invalidateQueries({ queryKey: ['wallet-transactions'] });
    },
    onError: (error) => {
      ErrorMessage(error);
    },
  });
};

export const useCancelDeliveryPayout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cancelDeliveryPayout,
    onSuccess: (response) => {
      SuccessMessage(response.message || "Payout request cancelled successfully");
      queryClient.invalidateQueries({ queryKey: ['delivery-payouts'] });
      queryClient.invalidateQueries({ queryKey: ['wallet-transactions'] });
    },
    onError: (error) => {
      ErrorMessage(error);
    },
  });
};
