import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import { getApp } from '@react-native-firebase/app';
import {
  getMessaging,
  getToken,
  onMessage,
  onTokenRefresh,
  requestPermission,
  setBackgroundMessageHandler,
  onNotificationOpenedApp,
  getInitialNotification,
} from '@react-native-firebase/messaging';
import { navigationRef } from '../../helpers/navigationService';

export let isNotificationRedirectHandled = false;

export const createNotificationChannels = async () => {
  await notifee.createChannel({
    id: 'new_order_channel',
    name: 'New Order Channel',
    importance: AndroidImportance.HIGH,
    sound: 'new_order',
    vibration: true,
  });

  await notifee.createChannel({
    id: 'custom_sound_channel',
    name: 'Custom Sound Channel',
    importance: AndroidImportance.HIGH,
    sound: 'new_order',
    vibration: true,
  });

  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
    sound: 'default',
    vibration: true,
  });
};

// Register notification channels immediately at module import
createNotificationChannels().catch(err => console.error('Error initializing notification channels:', err));

export const displayForegroundNotification = async (remoteMessage: any) => {
  try {
    console.log('📦 ====================================================');
    console.log('📦 [Delivery Notification Payload Received]:');
    console.log(JSON.stringify(remoteMessage, null, 2));
    console.log('📦 Extracted Notification Info:', {
      title: remoteMessage.notification?.title || remoteMessage.data?.title,
      body: remoteMessage.notification?.body || remoteMessage.data?.body,
      data: remoteMessage.data,
    });
    console.log('📦 ====================================================');

    const rawType = (remoteMessage.data?.type || '').toString().toLowerCase();
    const rawChannelId = (
      remoteMessage.data?.channelId ||
      remoteMessage.notification?.android?.channelId ||
      ''
    ).toString().toLowerCase();
    const rawTitle = (
      remoteMessage.notification?.title ||
      remoteMessage.data?.title ||
      ''
    ).toString().toLowerCase();

    const isNewOrder =
      rawType === 'new_order' ||
      rawType === 'delivery_order_request' ||
      rawChannelId === 'new_order_channel' ||
      rawChannelId === 'custom_sound_channel' ||
      rawTitle.includes('new delivery') ||
      rawTitle.includes('new order');

    const channelId = isNewOrder ? 'new_order_channel' : 'default';
    const sound = isNewOrder ? 'new_order' : 'default';

    console.log(`🔔 [Delivery Notification] Resolved channelId: "${channelId}", sound: "${sound}", isNewOrder: ${isNewOrder}`);

    const title =
      remoteMessage.notification?.title ||
      (remoteMessage.data?.title as string) ||
      (isNewOrder ? 'New Delivery Request' : 'Notification');

    const body =
      remoteMessage.notification?.body ||
      (remoteMessage.data?.body as string) ||
      (isNewOrder ? 'New delivery notification received' : 'You have a new notification');

    await notifee.displayNotification({
      title,
      body,
      data: remoteMessage.data,
      android: {
        channelId,
        importance: AndroidImportance.HIGH,
        sound,
        smallIcon: 'ic_launcher',
        pressAction: {
          id: 'default',
          launchActivity: 'default',
        },
      },
    });
  } catch (err) {
    console.error('🔥 Error displaying foreground notification:', err);
  }
};

export const handleNotificationNavigation = (data?: Record<string, any>) => {
  if (!data) return;
  const rawOrderId = data.orderId || data.order_id;
  if (!rawOrderId) return;

  const orderId = String(rawOrderId);
  console.log('🔔 [Delivery Notification] Redirecting to OrderDetails for orderId:', orderId);
  isNotificationRedirectHandled = true;

  const doNavigate = () => {
    if (!navigationRef.isReady()) return false;

    try {
      const currentRoute = navigationRef.getCurrentRoute();
      console.log('🔔 [Delivery Notification] Current route name:', currentRoute?.name);

      // If app is currently on Splash or cold started, replace Splash with [BottomTab, OrderDetails]
      if (currentRoute?.name === 'Splash' || currentRoute?.name === undefined) {
        navigationRef.reset({
          index: 1,
          routes: [
            { name: 'BottomTab' },
            { name: 'OrderDetails', params: { orderId } },
          ],
        });
      } else {
        // App is already open -> navigate directly
        navigationRef.navigate('OrderDetails', { orderId });
      }
      return true;
    } catch (err) {
      console.error('🔔 [Delivery Notification] Navigation error, resetting stack:', err);
      navigationRef.reset({
        index: 1,
        routes: [
          { name: 'BottomTab' },
          { name: 'OrderDetails', params: { orderId } },
        ],
      });
      return true;
    }
  };

  if (navigationRef.isReady()) {
    doNavigate();
  }

  let attempts = 0;
  const interval = setInterval(() => {
    attempts++;
    const success = doNavigate();
    if (success || attempts > 20) {
      clearInterval(interval);
    }
  }, 300);
};

// ----------------------------------------------------------------------
// NOTIFEE BACKGROUND EVENT HANDLER (Top-level)
// ----------------------------------------------------------------------
notifee.onBackgroundEvent(async ({ type, detail }) => {
  console.log('🔔 Notifee Background Event (Delivery):', type, detail);
  if (
    (type === EventType.PRESS || type === EventType.ACTION_PRESS) &&
    detail.notification?.data
  ) {
    handleNotificationNavigation(detail.notification.data);
  }
});

// ----------------------------------------------------------------------
// FCM BACKGROUND MESSAGE HANDLER (Top-level)
// ----------------------------------------------------------------------
try {
  const app = getApp();
  const messagingInstance = getMessaging(app);
  setBackgroundMessageHandler(messagingInstance, async (remoteMessage) => {
    console.log('📩 Notification Payload (Background/Killed Delivery):', remoteMessage);
    await createNotificationChannels();
    if (!remoteMessage?.notification) {
      await displayForegroundNotification(remoteMessage);
    }
  });
} catch (e) {
  // Ignored if firebase not ready at import time
}

// ----------------------------------------------------------------------
// INITIALIZE ACTIVE LISTENERS (Foreground, Background, Cold Start)
// ----------------------------------------------------------------------
export const initNotificationListeners = () => {
  // Create channels immediately (including new_order_channel with custom sound new_order)
  createNotificationChannels();

  // 1. Notifee Foreground Event Listener
  const unsubscribeNotifee = notifee.onForegroundEvent(({ type, detail }) => {
    console.log('🔔 Notifee Foreground Event (Delivery):', type, detail);
    if (
      (type === EventType.PRESS || type === EventType.ACTION_PRESS) &&
      detail.notification?.data
    ) {
      handleNotificationNavigation(detail.notification.data);
    }
  });

  // 2. FCM Foreground Message Listener
  let unsubscribeFcmOnMessage: (() => void) | undefined;
  try {
    const app = getApp();
    const messagingInstance = getMessaging(app);

    unsubscribeFcmOnMessage = onMessage(messagingInstance, async (remoteMessage) => {
      console.log('📩 FCM Foreground Message received (Delivery OPEN):', remoteMessage);
      await displayForegroundNotification(remoteMessage);
    });

    onNotificationOpenedApp(messagingInstance, (remoteMessage) => {
      console.log('🔔 FCM Notification opened delivery app from background:', remoteMessage);
      if (remoteMessage?.data) {
        handleNotificationNavigation(remoteMessage.data);
      }
    });

    getInitialNotification(messagingInstance).then((remoteMessage) => {
      if (remoteMessage?.data) {
        console.log('🔔 FCM Notification opened delivery app from quit state:', remoteMessage);
        handleNotificationNavigation(remoteMessage.data);
      }
    });
  } catch (err) {
    console.error('Error setting up FCM foreground/click listeners in delivery app:', err);
  }

  // 3. Notifee Initial Notification (Cold Start Launch)
  notifee.getInitialNotification().then((initialNotification) => {
    if (initialNotification?.notification?.data) {
      console.log('🔔 Notifee Initial Notification (Delivery):', initialNotification);
      handleNotificationNavigation(initialNotification.notification.data);
    }
  });

  return () => {
    unsubscribeNotifee();
    if (unsubscribeFcmOnMessage) {
      unsubscribeFcmOnMessage();
    }
  };
};

// ----------------------------------------------------------------------
// SETUP FIREBASE MESSAGING & PERMISSIONS
// ----------------------------------------------------------------------
export const setupFirebaseMessaging = async (
  deliveryId?: string | null,
  fcmToken?: string | null,
  setFcmToken?: (token: string) => Promise<void> | void,
  updateDeliveryPartnerFn?: (id: string, data: any) => Promise<any>
) => {
  try {
    const app = getApp();
    const messagingInstance = getMessaging(app);

    const authStatus = await requestPermission(messagingInstance);
    console.log('🔐 FCM permission status (Delivery):', authStatus);

    const freshFcmToken = await getToken(messagingInstance);
    console.log('🔔 FCM Token (Delivery):', freshFcmToken);

    await createNotificationChannels();

    if (freshFcmToken && (!fcmToken || fcmToken !== freshFcmToken)) {
      if (deliveryId && updateDeliveryPartnerFn && setFcmToken) {
        try {
          await updateDeliveryPartnerFn(deliveryId, { fcmToken: freshFcmToken });
          await setFcmToken(freshFcmToken);
          console.log('✅ New FCM token saved to DB and AuthContext (Delivery)');
        } catch (err) {
          console.error('❌ Failed to save initial FCM token to DB (Delivery):', err);
        }
      }
    }

    onTokenRefresh(messagingInstance, async (refreshedToken: string) => {
      console.log('🔄 FCM Token Refreshed (Delivery):', refreshedToken);
      if (refreshedToken && (!fcmToken || fcmToken !== refreshedToken)) {
        if (deliveryId && updateDeliveryPartnerFn && setFcmToken) {
          try {
            await updateDeliveryPartnerFn(deliveryId, { fcmToken: refreshedToken });
            await setFcmToken(refreshedToken);
            console.log('✅ Refreshed FCM token saved to DB and AuthContext (Delivery)');
          } catch (err) {
            console.error('❌ Failed to save refreshed FCM token to DB (Delivery):', err);
          }
        }
      }
    });
  } catch (err) {
    console.error('🔥 FCM setup error (Delivery):', err);
  }
};
