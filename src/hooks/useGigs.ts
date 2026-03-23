import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/api';
import { Gig, MyBooking } from '../types/type';

export const useGigs = () => {
    const queryClient = useQueryClient();

    const getAvailableGigs = useQuery({
        queryKey: ['availableGigs'],
        queryFn: async () => {
            const { data } = await api.get('/delivery/gigs/available');
            return data.data as Gig[];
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
        mutationFn: async (slotIds: string[]) => {
            const { data } = await api.post('/delivery/gigs/book', { slotIds });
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
