
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getDeliveryById as fetchDeliveryPartner,
  updateDeliveryPartner,
} from "../services/delivery.service";
import {
  GetDeliveryByIdResponse as DeliveryPartnerResponse,
  UpdateDeliveryPartnerData,
} from "../types/delivery.types";

export const useDeliveryPartner = (id: string | undefined) => {
  return useQuery<DeliveryPartnerResponse, Error>({
    queryKey: ['delivery-partner', id],
    queryFn: () => fetchDeliveryPartner(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 3,
    refetchOnWindowFocus: false,
  });
};

export const useUpdateDelivery = (id: string | number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<UpdateDeliveryPartnerData>) => {
      try {
        const response = await updateDeliveryPartner(id.toString(), data);
        console.log(response.data);
        return response;
      } catch (error) {
        console.log(error);
        throw error;
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['delivery-partner', id],
      });
    },

    onError: (error) => {
      console.log(error);
    },
  });
};
