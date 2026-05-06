import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { ErrorMessage, SuccessMessage } from '../../utils/utils';

export interface BankAccount {
  id: string;
  deliveryPartnerId: string;
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  branch: string | null;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'BLOCKED';
  isVerified: boolean;
  rejectReason: string | null;
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface BankResponse {
  success: boolean;
  message: string;
  data: BankAccount[];
}

interface SingleBankResponse {
  success: boolean;
  message: string;
  data: BankAccount;
}

export interface CreateBankData {
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  branch?: string;
}

export interface UpdateBankData extends Partial<CreateBankData> {
  status?: string;
  rejectReason?: string;
}

// ---- API functions ----

const fetchBankAccounts = async (): Promise<BankResponse> => {
  const response = await api.get<BankResponse>('/delivery/bank/all');
  return response.data;
};

const createBankAccount = async (data: CreateBankData): Promise<SingleBankResponse> => {
  const response = await api.post<SingleBankResponse>('/delivery/bank/create', data);
  return response.data;
};

const updateBankAccount = async ({
  bankId,
  data,
}: {
  bankId: string;
  data: UpdateBankData;
}): Promise<SingleBankResponse> => {
  const response = await api.put<SingleBankResponse>(`/delivery/bank/${bankId}`, data);
  return response.data;
};

// ---- TanStack Query hooks ----

export const useBankAccounts = () => {
  return useQuery<BankResponse, Error>({
    queryKey: ['bank-accounts'],
    queryFn: fetchBankAccounts,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
};

export const useCreateBankAccount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateBankData) => createBankAccount(data),
    onSuccess: () => {
      SuccessMessage("Bank account created successfully")
      queryClient.invalidateQueries({ queryKey: ['bank-accounts'] });
      },
    onError: (error) => {
      ErrorMessage(error);
    },
  });
};

export const useUpdateBankAccount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ bankId, data }: { bankId: string; data: UpdateBankData }) => updateBankAccount({ bankId, data }),
    onSuccess: (response) => {
      SuccessMessage("Bank account updated successfully")
      queryClient.invalidateQueries({ queryKey: ['bank-accounts'] });
      queryClient.invalidateQueries({ queryKey: ['bank-account', response.data.id] });
      },
    onError: (error) => {
      ErrorMessage(error);
    },
  });
};
