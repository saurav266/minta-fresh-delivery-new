import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { NotificationQueryParams } from "../types/notification.type";
import { fetchNotification, markNotificationAsRead } from "../services/notification.service";

export const useNotification = (queryParams: NotificationQueryParams) => {
    return useInfiniteQuery({
        queryKey: ['notifications', queryParams],
        initialPageParam: 1,
        queryFn: ({ pageParam = 1, }) => fetchNotification({ ...queryParams, page: pageParam }),
        getNextPageParam: (lastPage) => {
            if (lastPage.data.currentPage < lastPage.data.totalPages) {
                return lastPage.data.currentPage + 1;
            }
            return undefined;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        retry: 3,
        refetchOnWindowFocus: false,
    });
};

export const useMarkNotificationRead = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => markNotificationAsRead(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });
};