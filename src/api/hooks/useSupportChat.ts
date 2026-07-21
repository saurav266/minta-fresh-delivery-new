import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../api";

export interface ChatMessage {
    id: string;
    sessionId: string;
    senderType: 'USER' | 'VENDOR' | 'DELIVERY_PARTNER' | 'ADMIN' | 'SYSTEM_BOT';
    messageText: string;
    cardType?: string;
    cardData?: any;
    createdAt: string;
}

export interface SupportChatSession {
    id: string;
    sessionId: string;
    chatType: string;
    status: string;
    escalationCount: number;
    isEscalated: boolean;
    orderId?: string;
    messages: ChatMessage[];
    order?: any;
}

/**
 * Hook to initialize or retrieve delivery partner support chat session
 */
export const useInitDeliverySupportChatSession = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (params: { orderId?: string; partnerId?: string; chatType?: string }) => {
            const { data } = await api.post('/support/chat/session/init', {
                ...params,
                initiatorType: 'DELIVERY_PARTNER',
            });
            return data.data as SupportChatSession;
        },
        onSuccess: (session) => {
            queryClient.invalidateQueries({ queryKey: ['delivery-support-chat-history'] });
        },
    });
};

/**
 * Hook to fetch delivery partner support chat history
 */
export const useDeliverySupportChatHistory = (orderId?: string, sessionId?: string) => {
    const identifier = sessionId || orderId;

    return useQuery({
        queryKey: ['delivery-support-chat-history', identifier || 'DELIVERY_GENERAL'],
        queryFn: async () => {
            const { data } = await api.get('/support/chat/history', {
                params: { orderId, sessionId },
            });
            return data.data as SupportChatSession;
        },
        refetchInterval: 5000, // Poll for agent messages when escalated
    });
};

/**
 * Hook to send a message in delivery partner support chat
 */
export const useSendDeliverySupportChatMessage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (params: {
            sessionId: string;
            messageText: string;
            cardType?: string;
            cardData?: any;
        }) => {
            const { data } = await api.post('/support/chat/message/send', {
                ...params,
                senderType: 'DELIVERY_PARTNER',
            });
            return data.data as SupportChatSession;
        },
        onSuccess: (session) => {
            queryClient.setQueryData(['delivery-support-chat-history', session.sessionId], session);
            if (session.orderId) {
                queryClient.setQueryData(['delivery-support-chat-history', session.orderId], session);
            }
            queryClient.invalidateQueries({ queryKey: ['delivery-support-chat-history'] });
        },
    });
};

/**
 * Hook to resolve delivery partner support chat session
 */
export const useResolveDeliverySupportChatSession = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (params: { sessionId: string; feedbackRating?: number; feedbackComment?: string }) => {
            const { data } = await api.post('/support/chat/session/resolve', params);
            return data.data as SupportChatSession;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['delivery-support-chat-history'] });
        },
    });
};
