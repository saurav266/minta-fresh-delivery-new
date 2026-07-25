import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/api';
import { AvailableGigsResponse, MyBooking } from '../types/type';

export const useGigs = (selectedAreaId?: string) => {
    const queryClient = useQueryClient();

    const getAvailableGigs = useQuery({
        queryKey: ['availableGigs', selectedAreaId],
        queryFn: async () => {
            const url = selectedAreaId
                ? `/delivery/gigs/available?areaId=${selectedAreaId}`
                : '/delivery/gigs/available';
            const { data } = await api.get(url);
            return data.data as AvailableGigsResponse;
        },
    });

    const getMyGigs = useQuery({
        queryKey: ['myGigs'],
        queryFn: async () => {
            const { data } = await api.get('/delivery/gigs/my-gigs');
            return data.data as MyBooking[];
        },
    });

    const bookGigs = useMutation({
        mutationFn: async (payload: { slotIds: string[]; areaId?: string }) => {
            const { data } = await api.post('/delivery/gigs/book', payload);
            return data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['availableGigs'] });
            queryClient.invalidateQueries({ queryKey: ['myGigs'] });
        },
    });

    const cancelGig = useMutation({
        mutationFn: async (slotId: string) => {
            const { data } = await api.post('/delivery/gigs/cancel-booking', { slotId });
            return data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['availableGigs'] });
            queryClient.invalidateQueries({ queryKey: ['myGigs'] });
        },
    });

    return {
        getAvailableGigs,
        getMyGigs,
        bookGigs,
        cancelGig
    };
};
