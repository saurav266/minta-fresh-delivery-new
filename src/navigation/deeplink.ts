import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from '../types/type';

export const deeplink: LinkingOptions<RootStackParamList> = {
  prefixes: [
    'mintafresh-delivery://',
    'mintafreshdelivery://',
    'https://delivery.mintafresh.com',
    'https://mintafresh.com/delivery',
    'https://mintafresh-delivery.com',
  ],
  config: {
    initialRouteName: 'BottomTab',
    screens: {
      Splash: 'splash',
      Login: 'login',
      Otp: 'otp',

      ProfileStatus: 'profile-status',
      Notification: 'notification',

      CitySelection: 'city-selection',
      PersonalDetails: 'personal-details',
      Documents: 'documents',
      VehicleSelection: 'vehicle-selection',
      AddAddress: 'address/add',
      Address: 'address',
      DeliveryBagPurchase: 'bag-purchase',

      BottomTab: {
        initialRouteName: 'Home' as any,
        screens: {
          Home: 'home',
          Pockets: 'pockets',
          Gigs: 'gigs',
          Deliveryies: 'deliveries',
          Profile: 'profile',
        },
      },

      OrderDetails: 'order/:orderId',
      BrodcastedOrder: 'broadcasted-order',

      GigSlots: 'gigs/slots/:gigId',

      Wallet: 'wallet',
      Earnings: 'earnings',
      PocketBalance: 'pocket-balance',
      JoiningFees: 'joining-fees',
      CustomerTips: 'customer-tips',
      BankDetails: 'bank-details',
      Payout: 'payout',

      HelpSupport: 'help-support',
      HowToTrackOrder: 'track-order',
      SupportHistory: 'support-history',
      ChatWithSupport: 'chat-support',
      ReportIssue: 'report-issue',
      AiAssistant: 'ai-assistant',

      TermsAndConditions: 'terms',
      PrivacyPolicy: 'privacy',
      Docs: 'docs/:type',
    },
  },
};
