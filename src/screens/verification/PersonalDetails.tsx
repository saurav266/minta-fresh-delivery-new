import React, { useState } from 'react';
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';

const PersonalDetails = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false); // ✅ Loading state
  const { deliveryId } = useAuth();

  /** ✅ Select image from gallery */
  const handleImageUpload = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
      });

      if (result.didCancel) return;

      if (result.assets && result.assets[0].uri) {
        setImageUri(result.assets[0].uri);
      } else {
        Alert.alert('Error', 'Unable to pick image. Please try again.');
      }
    } catch (error) {
      console.error('Image picker error:', error);
      Alert.alert('Error', 'Something went wrong while picking the image.');
    }
  };

  /** ✅ Handle next button */
  const handleNext = async () => {
    if (!name || !email || !imageUri) {
      Alert.alert('Incomplete Form', 'Please fill all details and upload your image.');
      return;
    }

    setLoading(true); // Show loader

    try {
      const image = {
        uri: imageUri,
        name: 'profile.jpg',
        type: 'image/jpeg',
      };

      const { data } = await updateDeliveryPartner(deliveryId || '2', { name, email, status: "DOCUMENTS_NOT_VERIFIED" }, image);
      console.log({ data });

      // Navigate after successful API call
      navigation.reset({ index: 0, routes: [{ name: 'Documents' }]});
    } catch (error) {
      console.error('❌ Error in handleNext:', error);
      Alert.alert('Error', 'Failed to save your details. Please try again.');
    } finally {
      setLoading(false); // Hide loader
    }
  };

  const validateEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>👤 Personal Details</Text>
        <Text style={styles.subtitle}>Let's complete your profile setup</Text>

        {/* 📸 New Image Upload Section */}
        <TouchableOpacity style={styles.uploadBox} onPress={handleImageUpload}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.uploadedImage} />
          ) : (
            <View style={styles.placeholder}>
              <Icon name="cloud-upload-outline" size={48} color={COLORS.primary} />
              <Text style={styles.uploadText}>Tap to upload profile photo</Text>
              <Text style={styles.uploadHint}>JPEG or PNG up to 5MB</Text>
            </View>
          )}
          <View style={styles.overlayIcon}>
            <Icon name="camera-plus" size={20} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* 🧍 Name Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputContainer}>
            <Icon name="account" size={20} color={COLORS.muted} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor={COLORS.muted}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>
        </View>

        {/* ✉️ Email Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputContainer}>
            <Icon name="email" size={20} color={COLORS.muted} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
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

        {/* Next Button */}
        <TouchableOpacity
          style={[styles.nextButton, (!name || !email || !imageUri) && styles.buttonDisabled]}
          disabled={!name || !email || !imageUri || loading} // disable during loading
          onPress={handleNext}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" /> // ✅ Loading indicator
          ) : (
            <Text style={styles.nextText}>Continue →</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PersonalDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  /** 🖼️ New Upload Box Design */
  uploadBox: {
    height: 180,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  uploadedImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
  placeholder: {
    alignItems: 'center',
  },
  uploadText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 8,
  },
  uploadHint: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  overlayIcon: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.muted,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  errorText: {
    color: COLORS.highlight,
    fontSize: 12,
    marginTop: 4,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 8,
  },
  nextText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
  },
  buttonDisabled: {
    backgroundColor: COLORS.muted,
  },
});
