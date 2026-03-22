import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { ToastAndroid } from 'react-native';

export const useOnlineStatusMutation = (deliveryPartnerId: string | undefined) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (isOnline: boolean) => {
      const response = await api.put(`/delivery/toggle-status`, { isOnline });
      return response.data;
    },
    onSuccess: (data) => {
      if (deliveryPartnerId) {
        queryClient.invalidateQueries({ queryKey: ['delivery-partner', deliveryPartnerId] });
      }
      ToastAndroid.show(data.message || 'Status updated', ToastAndroid.SHORT);
    },
    onError: (error: any) => {
      const msg = error.response?.data?.message || 'Failed to update status';
      ToastAndroid.show(msg, ToastAndroid.SHORT);
    },
  });
};
