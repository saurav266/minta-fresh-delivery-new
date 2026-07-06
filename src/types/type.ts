import { NavigationProp } from "@react-navigation/native";

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Otp: { mobile: string };
  select_your_location: undefined;
  BottomTab: undefined;
  ProfileStatus: undefined;

  Notification: undefined;

  // verfication steps
  CitySelection: undefined;
  PersonalDetails: undefined;
  Documents: undefined;
  VehicleSelection: undefined;
  DeliveryBagPurchase: undefined;

  AddAddress: undefined;
  Address: undefined;

  // Order
  OrderDetails: { orderId: string };
  BrodcastedOrder: undefined;

  // Gigs
  GigSlots: { gigId: string; date: string };

  // Legal screen
  TermsAndConditions: undefined;
  PrivacyPolicy: undefined;


  // Support
  HelpSupport: undefined;
  HowToTrackOrder: undefined;
  SupportHistory: undefined;
  ChatWithSupport: undefined;
  ReportIssue: undefined;
  AiAssistant: undefined;

  Docs: { type: string };
  
  Wallet: undefined;
  Earnings: undefined;
  PocketBalance: undefined;
  JoiningFees: undefined;
  CustomerTips: undefined;
  BankDetails: undefined;
  Payout: undefined;
};

export interface GigSlot {
  id: string;
  startTime: string | Date;
  endTime: string | Date;
  hourlyRate: string;
  totalCapacity: number;
  bookedCount: number;
  availableSlots: number;
  isBookedByMe: boolean;
  isFull: boolean;
}

export interface Gig {
  id: string;
  date: string | Date;
  slots: GigSlot[];
}

export interface MyBooking {
  bookingId: string;
  status: string;
  slot: {
    id: string;
    startTime: string;
    endTime: string;
    hourlyRate: string;
  };
  gig: {
    id: string;
    date: string;
  };
}

export type RootTabParamList = {
  Home: undefined;
  Pockets: undefined;
  Gigs: undefined;
  Deliveryies: undefined;
  Notification: undefined;
  Profile: undefined;
};


export type AppNavigation<RouteName extends keyof RootStackParamList = any> = {
    navigation: NavigationProp<RootStackParamList>;
    route: { params?: RootStackParamList[RouteName] };
}