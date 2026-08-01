import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { launchCamera } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner, useUpdateDelivery } from '../../hooks/useDeliveryPartner';

const PersonalDetails = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { deliveryId } = useAuth();
  const { data: currentDelivery, isLoading, refetch } = useDeliveryPartner(deliveryId as string);

  const handleImageUpload = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'Minta Fresh needs access to your camera to take your profile picture.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Permission Denied', 'Camera permission is required to take a photo.');
          return;
        }
      }

      const result = await launchCamera({
        mediaType: 'photo',
        quality: 0.7,
        maxWidth: 1280,
        maxHeight: 1280,
        saveToPhotos: false,
      });

      if (result.didCancel) return;

      if (result.errorCode) {
        Alert.alert('Camera Error', result.errorMessage || `Error code: ${result.errorCode}`);
        return;
      }

      if (result.assets && result.assets[0] && result.assets[0].uri) {
        setImageUri(result.assets[0].uri);
      } else {
        Alert.alert('Error', 'Unable to capture image. Please try again.');
      }
    } catch (error) {
      console.error('Camera error:', error);
      Alert.alert('Error', 'Something went wrong while opening the camera.');
    }
  };

  const handleNext = async () => {
    if (!name || !email || !imageUri) {
      Alert.alert('Incomplete Form', 'Please fill all details and upload your image.');
      return;
    }

    setLoading(true);

    try {
      const payload: any = { name, email };
      if (currentDelivery?.data?.status === 'PERSONAL_DETAILS_NOT_FILLED') {
        payload.status = 'DOCUMENTS_NOT_VERIFIED';
      }

      const image = {
        uri: imageUri,
        name: 'profile.jpg',
        type: 'image/jpeg',
      };

      await updateDeliveryPartner(deliveryId!, payload, image);
      refetch();

      if (currentDelivery?.data.status === 'APPROVED') {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.navigate('ProfileStatus');
        }
      } else {
        navigation.navigate('Documents');
      }
    } catch (error: any) {
      console.error('❌ Error in handleNext:', error);
      Alert.alert('Error', error?.response?.data?.message || 'Failed to save your details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const validateEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

  useEffect(() => {
    if (currentDelivery) {
      setName(currentDelivery.data.name || '');
      setEmail(currentDelivery.data.email || '');
      if (currentDelivery.data.image?.url) {
        setImageUri(currentDelivery.data.image.url);
      }
    }
  }, [currentDelivery]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.mainContainer}>

        {/* 1. TOP HEADER */}
        {/* Removed zIndex here so it doesn't cover the scroll content */}
        <View style={styles.headerBackground}>
          <View style={styles.headerContent}>
            <View style={styles.navBar}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => {
                  if (navigation.canGoBack()) {
                    navigation.goBack();
                  } else {
                    navigation.navigate('CitySelection');
                  }
                }}
              >
                <Icon name="arrow-left" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <Text style={styles.navTitle}>Create Profile</Text>
              <View style={{ width: 40 }} />
            </View>

            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Who are you?</Text>
              <Text style={styles.headerSubtitle}>Let's get to know you better.</Text>
            </View>
          </View>
          <Icon name="card-account-details-outline" size={140} color={COLORS.white} style={styles.bgIcon} />
        </View>

        {/* 2. SCROLLABLE CONTENT */}
        {/* ✅ Fix: Added zIndex: 10 here to force content ON TOP of header */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1, zIndex: 10 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >

            {/* AVATAR UPLOAD */}
            {/* ✅ Fix: Margin Top -60 pulls it up, but zIndex 10 keeps it visible */}
            <View style={styles.avatarContainer}>
              <TouchableOpacity
                style={styles.avatarWrapper}
                onPress={handleImageUpload}
                activeOpacity={0.8}
              >
                {imageUri ? (
                  <Image source={{ uri: imageUri }} style={styles.avatarImage} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Icon name="account" size={60} color={COLORS.muted} />
                    <Text style={styles.addPhotoText}>Add Photo</Text>
                  </View>
                )}
                <View style={styles.cameraBadge}>
                  <Icon name="camera" size={18} color={COLORS.white} />
                </View>
              </TouchableOpacity>
            </View>

            {/* FORM INPUTS */}
            <View style={styles.formSection}>
              {/* Name Input */}
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>FULL NAME</Text>
                <View style={styles.inputBox}>
                  <Icon name="account-outline" size={22} color={COLORS.primary} style={styles.iconStyle} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g. John Doe"
                    placeholderTextColor={COLORS.muted}
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>
              </View>

              {/* Email Input */}
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
                <View style={[
                  styles.inputBox,
                  !validateEmail(email) && email !== '' && { borderColor: COLORS.highlight }
                ]}>
                  <Icon name="email-outline" size={22} color={COLORS.primary} style={styles.iconStyle} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="john@example.com"
                    placeholderTextColor={COLORS.muted}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
                {!validateEmail(email) && email !== '' && (
                  <Text style={styles.errorText}>Please enter a valid email address</Text>
                )}
              </View>
            </View>

            <View style={{ height: 100 }} />
          </ScrollView>
        </KeyboardAvoidingView>

        {/* FLOATING FOOTER */}
        {/* ✅ Fix: Added zIndex 20 to ensure it's above everything */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.continueBtn, (!name || !email || !imageUri) && styles.btnDisabled]}
            onPress={handleNext}
            disabled={!name || !email || !imageUri || loading}
            activeOpacity={0.9}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.btnText}>Save & Continue</Text>
                <Icon name="chevron-right" size={24} color={COLORS.white} style={{ marginLeft: 4 }} />
              </View>
            )}
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

export default PersonalDetails;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },

  /* HEADER */
  headerBackground: {
    backgroundColor: COLORS.primary,
    height: 180,
    borderBottomRightRadius: 50,
    position: 'relative',
    overflow: 'hidden',
    // Removed zIndex here so it doesn't fight the scrollview
  },
  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  bgIcon: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    opacity: 0.1,
    transform: [{ rotate: '-15deg' }],
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  backButton: {
    padding: 8,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  navTitle: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 16,
    opacity: 0.9,
  },
  headerTextContainer: {
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 28,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 15,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: 5,
  },

  /* AVATAR */
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
    zIndex: 999, // High Z-Index for the avatar specifically
    elevation: 10,
  },
  avatarWrapper: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 4,
    borderColor: COLORS.white,
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhotoText: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: 'bold',
    marginTop: 4,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 65,
    resizeMode: 'cover',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: COLORS.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
  },

  /* FORM */
  formSection: {
    paddingHorizontal: 24,
  },
  inputWrapper: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 1,
    marginLeft: 4,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  iconStyle: {
    marginRight: 12,
    opacity: 0.8,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
    height: '100%',
  },
  errorText: {
    color: COLORS.highlight,
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
    fontWeight: '500',
  },

  /* FOOTER */
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: 30,
    backgroundColor: 'transparent',
    zIndex: 20, // ✅ Ensure footer is always on top
  },
  continueBtn: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  btnDisabled: {
    backgroundColor: '#CCCCCC',
    shadowOpacity: 0,
    elevation: 0,
  },
  btnText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});