import React, { createContext, useContext, useEffect, useState } from "react";
import { wsService } from "../socket/websocket.service";
import { useAuth } from "./AuthContext"; // if you have auth
import { WS_BASE_URL } from "../constants/config";

interface WebSocketContextValue {
    send: (data: any) => void;
    connected: boolean;
}

const WebSocketContext = createContext<WebSocketContextValue>({
    send: () => { },
    connected: false,
});

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [connected, setConnected] = useState(false);
    const { deliveryId, token } = useAuth();

    useEffect(() => {
        if (deliveryId && token) {
            const url = `${WS_BASE_URL}?role=delivery&deliveryId=${deliveryId}&token=${token}`;
            wsService.connect(url);

            wsService.on("system", (msg) => {
                if (msg.type === "connected") setConnected(true);
                if (msg.type === "disconnected") setConnected(false);
            });

            return () => wsService.close();
        }
    }, [deliveryId, token]);

    return (
        <WebSocketContext.Provider value={{ send: wsService.send.bind(wsService), connected }}>
            {children}
        </WebSocketContext.Provider>
    );
};

export const useWebSocket = () => useContext(WebSocketContext);
