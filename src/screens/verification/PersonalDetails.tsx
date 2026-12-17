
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
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
  Asset,
} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import commonIdentityApi from '../../api/commonIdentityApi';
import { useAuth } from '../../context/AuthContext';

const PersonalDetails = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { identityId } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // True only when the user selects a new local image.
  const [isNewPhotoSelected, setIsNewPhotoSelected] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  const validateEmail = (value: string) =>
    /\S+@\S+\.\S+/.test(value.trim());

  // Load existing profile details.
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await commonIdentityApi.get('/onboarding/me');

        // Backend returns profile directly inside data.
        const profile =
          response.data?.data?.identity ?? response.data?.data;

        setName(profile?.name || '');
        setEmail(profile?.email || '');
        setImageUri(profile?.profileImageUrl || null);
        setIsNewPhotoSelected(false);
        setSelectedAsset(null);
      } catch (error: any) {
        console.error(
          'Failed to load identity profile:',
          error?.response?.data || error,
        );

        Alert.alert(
          'Error',
          error?.response?.data?.message ||
            'Unable to load your profile details.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    if (identityId) {
      fetchProfile();
    } else {
      setIsLoading(false);
    }
  }, [identityId]);

  // Request camera permission on Android.
  const requestCameraPermission = async () => {
    if (Platform.OS !== 'android') {
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message:
            'Minta Fresh needs access to your camera to take your profile picture.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.error('Camera permission error:', error);
      return false;
    }
  };

  // Handle selected image from camera/gallery.
  const handleImageResult = (result: ImagePickerResponse) => {
    if (result.didCancel) {
      return;
    }

    if (result.errorCode) {
      Alert.alert(
        'Image Error',
        result.errorMessage || 'Unable to select image.',
      );
      return;
    }

    const asset = result.assets?.[0];

    if (!asset?.uri) {
      Alert.alert('Error', 'Unable to get image. Please try again.');
      return;
    }

    if (asset.type && !['image/jpeg', 'image/png', 'image/webp'].includes(asset.type)) {
      Alert.alert(
        'Invalid Image',
        'Please select a JPEG, PNG or WebP image.',
      );
      return;
    }

    if (asset.fileSize && asset.fileSize > 5 * 1024 * 1024) {
      Alert.alert(
        'Image Too Large',
        'Please select an image smaller than 5 MB.',
      );
      return;
    }

    setSelectedAsset(asset);
    setImageUri(asset.uri);
    setIsNewPhotoSelected(true);
  };

  // Open camera.
  const openCamera = async () => {
    const hasPermission = await requestCameraPermission();

    if (!hasPermission) {
      Alert.alert(
        'Permission Denied',
        'Camera permission is required to take a photo.',
      );
      return;
    }

    try {
      const result = await launchCamera({
        mediaType: 'photo',
        quality: 0.7,
        maxWidth: 1280,
        maxHeight: 1280,
        saveToPhotos: false,
      });

      handleImageResult(result);
    } catch (error) {
      console.error('Camera error:', error);
      Alert.alert('Error', 'Unable to open camera.');
    }
  };

  // Open gallery.
  const openGallery = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 1,
        quality: 0.7,
        maxWidth: 1280,
        maxHeight: 1280,
      });

      handleImageResult(result);
    } catch (error) {
      console.error('Gallery error:', error);
      Alert.alert('Error', 'Unable to open gallery.');
    }
  };

  // Show camera/gallery options.
  const handleImageUpload = () => {
    Alert.alert(
      'Profile Photo',
      'Choose how you want to add your profile photo.',
      [
        {
          text: 'Camera',
          onPress: openCamera,
        },
        {
          text: 'Gallery',
          onPress: openGallery,
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
    );
  };

  // Upload new photo to Common Identity backend.
  const uploadProfilePhoto = async (): Promise<string> => {
    if (!imageUri || !isNewPhotoSelected || !selectedAsset) {
      throw new Error('Please select a profile photo.');
    }

    const uri = selectedAsset.uri || imageUri;

    const extensionFromName =
      selectedAsset.fileName?.split('.').pop()?.toLowerCase();

    const extensionFromUri = uri
      .split('.')
      .pop()
      ?.split('?')[0]
      ?.toLowerCase();

    const extension =
      extensionFromName ||
      extensionFromUri ||
      'jpg';

    const mimeType =
      selectedAsset.type ||
      (extension === 'png'
        ? 'image/png'
        : extension === 'webp'
          ? 'image/webp'
          : 'image/jpeg');

    const fileName =
      selectedAsset.fileName || `profile.${extension}`;

    const formData = new FormData();

    formData.append('photo', {
      uri,
      name: fileName,
      type: mimeType,
    } as any);

    const response = await commonIdentityApi.post(
      '/onboarding/profile-photo',
      formData,
    );

    const uploadedPhotoUrl =
      response.data?.data?.profileImageUrl;

    if (!response.data?.success || !uploadedPhotoUrl) {
      throw new Error(
        response.data?.message || 'Profile photo upload failed.',
      );
    }

    return uploadedPhotoUrl;
  };

  // Save profile and continue.
  const handleNext = async () => {
    if (!name.trim()) {
      Alert.alert('Required', 'Please enter your full name.');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!imageUri) {
      Alert.alert(
        'Profile Photo Required',
        'Please add your profile photo using camera or gallery.',
      );
      return;
    }

    if (!identityId) {
      Alert.alert(
        'Session Expired',
        'Identity session not found. Please login again.',
      );
      return;
    }

    setLoading(true);

    try {
      // Upload only when a new local photo has been selected.
      if (isNewPhotoSelected) {
        await uploadProfilePhoto();
      }

      // Save name and email after photo upload succeeds.
      const profileResponse = await commonIdentityApi.patch(
        '/onboarding/profile',
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
        },
      );

      if (!profileResponse.data?.success) {
        throw new Error(
          profileResponse.data?.message ||
            'Unable to save personal details.',
        );
      }

      // Refresh profile so the latest server-generated photo URL is used.
      const refreshedProfile = await commonIdentityApi.get(
        '/onboarding/me',
      );

      const profile =
        refreshedProfile.data?.data?.identity ??
        refreshedProfile.data?.data;

      setImageUri(profile?.profileImageUrl || imageUri);
      setIsNewPhotoSelected(false);
      setSelectedAsset(null);

      Alert.alert(
        'Success',
        'Your profile photo and personal details have been saved.',
        [
          {
            text: 'Continue',
            onPress: () => navigation.navigate('Documents'),
          },
        ],
      );
    } catch (error: any) {
      console.error(
        'Personal details error:',
        error?.response?.data || error,
      );

      Alert.alert(
        'Error',
        error?.response?.data?.message ||
          error?.message ||
          'Failed to save your details. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.primary}
      />

      <View style={styles.mainContainer}>
        {/* HEADER */}
        <View style={styles.headerBackground}>
          <View style={styles.headerContent}>
            <View style={styles.navBar}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => {
                  if (navigation.canGoBack()) {
                    navigation.goBack();
                  } else {
                    navigation.navigate('ProfileStatus');
                  }
                }}
              >
                <Icon
                  name="arrow-left"
                  size={24}
                  color={COLORS.white}
                />
              </TouchableOpacity>

              <Text style={styles.navTitle}>Create Profile</Text>

              <View style={{ width: 40 }} />
            </View>

            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Who are you?</Text>
              <Text style={styles.headerSubtitle}>
                Let's get to know you better.
              </Text>
            </View>
          </View>

          <Icon
            name="card-account-details-outline"
            size={140}
            color={COLORS.white}
            style={styles.bgIcon}
          />
        </View>

        {/* SCROLLABLE CONTENT */}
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
            <View style={styles.avatarContainer}>
              <TouchableOpacity
                style={styles.avatarWrapper}
                onPress={handleImageUpload}
                activeOpacity={0.8}
                disabled={loading}
              >
                {imageUri ? (
                  <Image
                    source={{ uri: imageUri }}
                    style={styles.avatarImage}
                  />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Icon
                      name="account"
                      size={60}
                      color={COLORS.muted}
                    />
                    <Text style={styles.addPhotoText}>Add Photo</Text>
                  </View>
                )}

                <View style={styles.cameraBadge}>
                  <Icon
                    name="camera"
                    size={18}
                    color={COLORS.white}
                  />
                </View>
              </TouchableOpacity>

              <Text style={styles.photoHint}>
                {imageUri
                  ? 'Tap photo to change'
                  : 'Add your profile photo'}
              </Text>

              {isNewPhotoSelected && (
                <Text style={styles.photoSelectedText}>
                  New photo selected
                </Text>
              )}
            </View>

            {/* FORM INPUTS */}
            <View style={styles.formSection}>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>FULL NAME</Text>

                <View style={styles.inputBox}>
                  <Icon
                    name="account-outline"
                    size={22}
                    color={COLORS.primary}
                    style={styles.iconStyle}
                  />

                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g. John Doe"
                    placeholderTextColor={COLORS.muted}
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                    editable={!loading}
                  />
                </View>
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>

                <View
                  style={[
                    styles.inputBox,
                    !validateEmail(email) &&
                      email !== '' && {
                        borderColor: COLORS.highlight,
                      },
                  ]}
                >
                  <Icon
                    name="email-outline"
                    size={22}
                    color={COLORS.primary}
                    style={styles.iconStyle}
                  />

                  <TextInput
                    style={styles.textInput}
                    placeholder="john@example.com"
                    placeholderTextColor={COLORS.muted}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!loading}
                  />
                </View>

                {!validateEmail(email) && email !== '' && (
                  <Text style={styles.errorText}>
                    Please enter a valid email address
                  </Text>
                )}
              </View>
            </View>

            <View style={{ height: 100 }} />
          </ScrollView>
        </KeyboardAvoidingView>

        {/* FLOATING FOOTER */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.continueBtn,
              (!name.trim() ||
                !validateEmail(email) ||
                !imageUri ||
                loading) &&
                styles.btnDisabled,
            ]}
            onPress={handleNext}
            disabled={
              !name.trim() ||
              !validateEmail(email) ||
              !imageUri ||
              loading
            }
            activeOpacity={0.9}
          >
            {loading ? (
              <View style={styles.loadingButtonContent}>
                <ActivityIndicator color={COLORS.white} />
                <Text style={styles.btnText}>
                  Saving Profile...
                </Text>
              </View>
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.btnText}>Save & Continue</Text>
                <Icon
                  name="chevron-right"
                  size={24}
                  color={COLORS.white}
                  style={{ marginLeft: 4 }}
                />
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
    zIndex: 999,
    elevation: 10,
  },
  avatarWrapper: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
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
  photoHint: {
    marginTop: 10,
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '500',
  },
  photoSelectedText: {
    marginTop: 5,
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '700',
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
    zIndex: 20,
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
  loadingButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
