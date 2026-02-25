import { NavigationProp } from "@react-navigation/native";

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Otp: { mobile: string };
  select_your_location: undefined;
  BottomTab: undefined;
  ProfileStatus: undefined;

  // verfication steps
  CitySelection: undefined;
  PersonalDetails: undefined;
  Documents: undefined;
  VehicleSelection: undefined;
  DeliveryBagPurchase: undefined;

  AddAddress: undefined;
  Address: undefined;

  // Order
  OrderDetails: undefined;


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
};


export type AppNavigation = {
    navigation: NavigationProp<RootStackParamList>;
}