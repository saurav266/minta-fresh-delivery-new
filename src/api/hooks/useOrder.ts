import { useInfiniteQuery, useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import api from "../api";
import { 
  DeliveryBroadcastApiResponse, 
  DeliveryBroadcastFilter, 
  DeliveryAssignmentApiResponse,
  AcceptOrderResponse,
  RejectOrderPayload,
  RejectOrderResponse,
  PickupOrderPayload,
  PickupOrderResponse,
  DeliverOrderPayload,
  DeliverOrderResponse,
  FullOrderDetails
} from "../../types/order.types";
import { ErrorMessage, SuccessMessage } from "../../utils/utils";

/**
 * Hook to fetch orders broadcasted to a delivery partner with infinite scrolling support.
 * 
 * @param filters - Filtering options (startDate, endDate, orderStatus, etc.)
 */
export const useDeliveryBroadcastedOrders = (filters: DeliveryBroadcastFilter) => {
  return useInfiniteQuery<DeliveryBroadcastApiResponse>({
    queryKey: ["deliveryBroadcastedOrders", filters],
    queryFn: async ({ pageParam = 1 }): Promise<DeliveryBroadcastApiResponse> => {
      const { data } = await api.get("/order/delivery/broadcasted-orders", {
        params: {
          ...filters,
          page: pageParam,
        },
      });
      return data;
    },
    getNextPageParam: (lastPage) => {
      const { currentPage, totalPage } = lastPage.data;
      return currentPage < totalPage ? currentPage + 1 : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

/**
 * Fetch a single order's full details by ID or Order Number
 */
export const useOrderDetails = (params: { id?: string; orderNumber?: string }) => {
    return useQuery<FullOrderDetails>({
        queryKey: ['order-details', params],
        queryFn: async () => {
            const { data } = await api.get('/order/details', { params });
            return data.data;
        },
        enabled: !!(params.id || params.orderNumber),
        refetchOnMount: 'always',
        staleTime: 0,
    });
};

/**
 * Hook to fetch order assignments for a delivery partner with infinite scrolling support.
 * 
 * @param filters - Filtering options (startDate, endDate, orderStatus)
 */
export const useDeliveryAssignments = (filters: Omit<DeliveryBroadcastFilter, 'broadcastStatus'>) => {
  return useInfiniteQuery<DeliveryAssignmentApiResponse>({
    queryKey: ["deliveryAssignments", filters],
    queryFn: async ({ pageParam = 1 }): Promise<DeliveryAssignmentApiResponse> => {
      const { data } = await api.get("/order/delivery/assignments", {
        params: {
          ...filters,
          page: pageParam,
        },
      });
      return data;
    },
    getNextPageParam: (lastPage) => {
      const { currentPage, totalPage } = lastPage.data;
      return currentPage < totalPage ? currentPage + 1 : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

/**
 * Mutation to accept a broadcasted order.
 */
export const useAcceptOrder = () => {
  const queryClient = useQueryClient();
  return useMutation<AcceptOrderResponse, Error, string>({
    mutationFn: async (orderId: string) => {
      const { data } = await api.post(`/order/delivery/${orderId}/accept`);
      return data;
    },
    onSuccess: () => {
      // Invalidate relevant queries to refresh lists
      SuccessMessage("Order accepted successfully")
      queryClient.invalidateQueries({ queryKey: ["deliveryBroadcastedOrders"] });
      queryClient.invalidateQueries({ queryKey: ["deliveryAssignments"] });
      queryClient.invalidateQueries({ queryKey: ["order-details"] });
      queryClient.invalidateQueries({ queryKey: ["deliveryTodayStats"] });
    },
    onError: (error) => {
      ErrorMessage(error)
    },
  });
};

/**
 * Mutation to reject a broadcasted order.
 */
export const useRejectOrder = () => {
  const queryClient = useQueryClient();
  return useMutation<RejectOrderResponse, Error, { orderId: string; payload: RejectOrderPayload }>({
    mutationFn: async ({ orderId, payload }) => {
      const { data } = await api.post(`/order/delivery/${orderId}/reject`, payload);
      return data;
    },
    onSuccess: () => {
      SuccessMessage("Order rejected successfully")
      queryClient.invalidateQueries({ queryKey: ["deliveryBroadcastedOrders"] });
      queryClient.invalidateQueries({ queryKey: ["order-details"] });
    },
    onError: (error) => {
      ErrorMessage(error)
    },
  });
};

/**
 * Mutation to mark an order as picked up / out for delivery.
 */
export const useMarkOrderOutForDelivery = () => {
  const queryClient = useQueryClient();
  return useMutation<PickupOrderResponse, Error, { orderId: string; payload: PickupOrderPayload }>({
    mutationFn: async ({ orderId, payload }) => {
      const { data } = await api.post(`/order/delivery/${orderId}/pickup`, payload);
      return data;
    },
    onSuccess: () => {
      SuccessMessage("Order marked as picked up successfully")
      queryClient.invalidateQueries({ queryKey: ["deliveryAssignments"] });
      queryClient.invalidateQueries({ queryKey: ["order-details"] });
    },
    onError: (error) => {
      ErrorMessage(error)
    },
  });
};

/**
 * Mutation to mark an order as delivered.
 */
export const useMarkOrderDelivered = () => {
  const queryClient = useQueryClient();
  return useMutation<DeliverOrderResponse, Error, { orderId: string; payload: DeliverOrderPayload }>({
    mutationFn: async ({ orderId, payload }) => {
      const { data } = await api.post(`/order/delivery/${orderId}/deliver`, payload);
      return data;
    },
    onSuccess: () => {
      SuccessMessage("Order marked as delivered successfully")
      queryClient.invalidateQueries({ queryKey: ["deliveryAssignments"] });
      queryClient.invalidateQueries({ queryKey: ["order-details"] });
      queryClient.invalidateQueries({ queryKey: ["deliveryTodayStats"] });
    },
    onError: (error) => {
      ErrorMessage(error)
    },
  });
};

/**
 * Fetch today's delivery stats (total earnings, total orders completed)
 */
export const useDeliveryTodayStats = () => {
  return useQuery({
    queryKey: ['deliveryTodayStats'],
    queryFn: async () => {
      const { data } = await api.get('/order/delivery/today-stats');
      return data.data;
    },
  });
};

/**
 * Mutation to claim a daily reward level.
 */
export const useClaimDeliveryReward = () => {
  const queryClient = useQueryClient();
  return useMutation<any, Error, number>({
    mutationFn: async (level: number) => {
      const { data } = await api.post('/order/delivery/claim-reward', { level });
      return data;
    },
    onSuccess: () => {
      SuccessMessage("Reward claimed successfully");
      queryClient.invalidateQueries({ queryKey: ["deliveryTodayStats"] });
    },
    onError: (error) => {
      ErrorMessage(error);
    },
  });
};
