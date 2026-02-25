import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddressScreen from '../screens/address/AddAddress';
import Login from '../screens/auth/Login';
import Otp from '../screens/auth/Otp';
import PrivacyPolicy from '../screens/legal/PrivacyPolicy';
import TermsAndConditions from '../screens/legal/TermsAndCondition';
import OrderDetails from '../screens/orders/OrderDetails';
import Splash from '../screens/others/Splash';
import ProfileStatus from '../screens/profile/ProfileStatus';
import CityeSelection from '../screens/verification/CityeSelection';
import Documents from '../screens/verification/Documents';
import PersonalDetails from '../screens/verification/PersonalDetails';
import VehicleSelection from '../screens/verification/VehicleSelection';
import DeliveryBagPurchase from '../screens/verification/DeliveryBagPurchase';
import { RootStackParamList } from '../types/type';
import BottomTab from './Bottom';
import { navigationRef } from '../helpers/navigationService';


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigation() {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        // initialRouteName='BottomTab'

        screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Otp" component={Otp} />

        <Stack.Screen name="ProfileStatus" component={ProfileStatus} />

        <Stack.Screen name='CitySelection' component={CityeSelection} />
        <Stack.Screen name='PersonalDetails' component={PersonalDetails} />
        <Stack.Screen name='Documents' component={Documents} />
        <Stack.Screen name='VehicleSelection' component={VehicleSelection} />
        <Stack.Screen name='AddAddress' component={AddressScreen} />
        <Stack.Screen name='DeliveryBagPurchase' component={DeliveryBagPurchase} />

        <Stack.Screen name="BottomTab" component={BottomTab} />


        {/* <Stack.Screen name='select_your_location' component={SelectYourLocation} options={{headerShown: true}} />


        <Stack.Screen name='Cart' component={Cart} />

        <Stack.Screen name='Address' component={AddressScreen} />
        <Stack.Screen name='AddAddress' component={AddAddress} />  */}

        {/* Legal Screen  */}
        <Stack.Screen name='TermsAndConditions' component={TermsAndConditions} />
        <Stack.Screen name='PrivacyPolicy' component={PrivacyPolicy} />

        <Stack.Screen name='OrderDetails' component={OrderDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
