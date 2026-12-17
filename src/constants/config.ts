
/**
 * ============================================
 * 🌐 Application Configuration
 * ============================================
 * Centralized environment management for API
 * and WebSocket endpoints.
 */

const IS_PRODUCTION = true;

const LOCAL_IP = "192.168.1.7";
const PROD_DOMAIN = "api.mintafresh.com";

// API BASE URL
export const API_BASE_URL = IS_PRODUCTION
  ? `https://${PROD_DOMAIN}/api/v1/minta-fresh`
  : `http://${LOCAL_IP}:4000/api/v1/minta-fresh`;

// WEBSOCKET BASE URL
export const WS_BASE_URL = IS_PRODUCTION
  ? `wss://${PROD_DOMAIN}/ws`
  : `ws://${LOCAL_IP}:4000/ws`;

// Minta Restro API
export const RESTRO_API_BASE_URL = __DEV__
  ? "http://192.168.1.7:4001/api/v1/minta-fresh"
  : "https://YOUR-RESTRO-API-DOMAIN/api/v1/minta-fresh";

// Common Identity Service
const COMMON_IDENTITY_USE_EMULATOR = false;

const COMMON_IDENTITY_DEV_HOST = COMMON_IDENTITY_USE_EMULATOR
  ? "10.0.2.2"
  : "10.165.226.17";

export const COMMON_IDENTITY_API_BASE_URL = __DEV__
  ? `http://${COMMON_IDENTITY_DEV_HOST}:5000/api/v1`
  : "https://YOUR-COMMON-IDENTITY-DOMAIN/api/v1";
