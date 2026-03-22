import { NavigationProp } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVendorDocumentStore } from '../../store/document';
import { RootStackParamList } from '../../types/type';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';

type DocumentType = 'aadhaar' | 'pan' | 'driverLicense';

const DocumentVerification = ({
  navigation,
}: {
  navigation: NavigationProp<RootStackParamList>;
}) => {
  const { document, loading, error, fetchDocument, verifyDocument } =
    useVendorDocumentStore();

  const [activeStep, setActiveStep] = useState<DocumentType>('aadhaar');
  const [aadhaarInput, setAadhaarInput] = useState('');
  const [panInput, setPanInput] = useState('');
  const [driverLicenseInput, setDriverLicenseInput] = useState('');
  const { deliveryId } = useAuth();
  const { data: currentDelivery } = useDeliveryPartner(deliveryId!);

  useEffect(() => {
    fetchDocument(deliveryId ?? '2');
  }, [fetchDocument]);

  useEffect(() => {
    if (document?.aadhaarNumber) { setAadhaarInput(document.aadhaarNumber); }
    if (document?.panNumber) { setPanInput(document.panNumber); }
    if (document?.driverLicenseNumber) { setDriverLicenseInput(document.driverLicenseNumber); }
  }, [document]);

  const documentConfig = {
    aadhaar: {
      title: 'Aadhaar Card',
      subtitle: 'Enter your 12-digit Aadhaar number',
      placeholder: '1234 5678 9012',
      maxLength: 12,
      keyboardType: 'numeric' as const,
      icon: '📇',
      image:
        'https://tse3.mm.bing.net/th/id/OIP._setQBl__4Bpyi8cf4UtSQHaFI?pid=Api&P=0&h=180',
      validate: (val: string) => /^\d{12}$/.test(val),
      errorMsg: 'Please enter a valid 12-digit Aadhaar number',
    },
    pan: {
      title: 'PAN Card',
      subtitle: 'Enter your 10-character PAN number',
      placeholder: 'ABCDE1234F',
      maxLength: 10,
      keyboardType: 'default' as const,
      icon: '🪪',
      image:
        'https://img.freepik.com/free-vector/id-document-personal_24877-81921.jpg',
      validate: (val: string) =>
        /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(val.toUpperCase()),
      errorMsg: 'Please enter a valid PAN (e.g., ABCDE1234F)',
    },
    driverLicense: {
      title: "Driver's License",
      subtitle: "Enter your driver's license number",
      placeholder: 'DL1234567890123456',
      maxLength: 16,
      keyboardType: 'default' as const,
      icon: '🚗',
      image:
        'https://img.freepik.com/free-vector/driver-license-template_23-2147533393.jpg',
      validate: (val: string) => val.length >= 10,
      errorMsg: 'Please enter a valid driver\'s license number',
    },
  };

  const config = documentConfig[activeStep];

  const getCurrentInput = () => {
    switch (activeStep) {
      case 'aadhaar':
        return aadhaarInput;
      case 'pan':
        return panInput;
      case 'driverLicense':
        return driverLicenseInput;
    }
  };

  const setCurrentInput = (val: string) => {
    switch (activeStep) {
      case 'aadhaar':
        setAadhaarInput(val);
        break;
      case 'pan':
        setPanInput(val);
        break;
      case 'driverLicense':
        setDriverLicenseInput(val);
        break;
    }
  };

  const isVerified = () => {
    switch (activeStep) {
      case 'aadhaar':
        return document?.isAadhaarVerified ?? false;
      case 'pan':
        return document?.isPanVerified ?? false;
      case 'driverLicense':
        return document?.isDriverLicenseVerified ?? false;
    }
  };

  const hasDocument = () => {
    switch (activeStep) {
      case 'aadhaar':
        return !!document?.aadhaarNumber;
      case 'pan':
        return !!document?.panNumber;
      case 'driverLicense':
        return !!document?.driverLicenseNumber;
    }
  };

  const handleVerify = async () => {
    let input = getCurrentInput();

    if (activeStep === 'pan') {
      input = input.toUpperCase();
    }

    if (!config.validate(input)) {
      ToastAndroid.show(config.errorMsg, ToastAndroid.SHORT);
      return;
    }

    try {
      const data = {
        ...(activeStep === 'aadhaar' && { aadhaarNumber: input }),
        ...(activeStep === 'pan' && { panNumber: input }),
        ...(activeStep === 'driverLicense' && { driverLicenseNumber: input }),
      };

      await verifyDocument(data);
      ToastAndroid.show(
        `${config.title} verified successfully!`,
        ToastAndroid.SHORT,
      );

      if (activeStep === 'aadhaar') {
        setActiveStep('pan');
      } else if (activeStep === 'pan') {
        setActiveStep('driverLicense');
      } else {
        if (currentDelivery?.data?.status === 'APPROVED') {
          navigation.goBack();
        } else {
          navigation.navigate('VehicleSelection');
        }
      }
    } catch {
      ToastAndroid.show(
        error || `Failed to verify ${config.title}`,
        ToastAndroid.LONG,
      );
    }
  };

  const verifiedCount =
    (document?.isAadhaarVerified ? 1 : 0) +
    (document?.isPanVerified ? 1 : 0) +
    (document?.isDriverLicenseVerified ? 1 : 0);

  const allVerified = verifiedCount === 3;

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar backgroundColor="#8719C6" barStyle="light-content" />

      {/* Header with Gradient */}
      <View style={styles.gradientHeader}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>✨ Document Verification</Text>
          <Text style={styles.headerSubtitle}>
            Complete your KYC in 3 simple steps
          </Text>

          {/* Progress Steps */}
          <View style={styles.progressContainer}>
            {['aadhaar', 'pan', 'driverLicense'].map((step, index) => {
              const stepVerified =
                (step === 'aadhaar' && document?.isAadhaarVerified) ||
                (step === 'pan' && document?.isPanVerified) ||
                (step === 'driverLicense' && document?.isDriverLicenseVerified);

              return (
                <View key={step} style={styles.progressStep}>
                  <View
                    style={[
                      styles.progressDot,
                      stepVerified && styles.progressDotCompleted,
                      activeStep === step && styles.progressDotActive,
                    ]}>
                    <Text style={styles.progressDotText}>
                      {stepVerified ? '✓' : index + 1}
                    </Text>
                  </View>
                  {index < 2 && (
                    <View
                      style={[
                        styles.progressLine,
                        stepVerified && styles.progressLineCompleted,
                      ]}
                    />
                  )}
                </View>
              );
            })}
          </View>

          <Text style={styles.progressText}>
            {verifiedCount} of 3 documents verified
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Document Type Selector */}
        <View style={styles.selectorContainer}>
          {(['aadhaar', 'pan', 'driverLicense'] as DocumentType[]).map(step => {
            const isActive = activeStep === step;
            const stepVerified =
              (step === 'aadhaar' && document?.isAadhaarVerified) ||
              (step === 'pan' && document?.isPanVerified) ||
              (step === 'driverLicense' && document?.isDriverLicenseVerified);

            return (
              <View
                key={step}
                style={[
                  styles.selectorItem,
                  isActive && styles.selectorItemActive,
                  stepVerified && styles.selectorItemVerified,
                ]}
                onTouchEnd={() => setActiveStep(step)}>
                <Text style={styles.selectorIcon}>
                  {documentConfig[step].icon}
                </Text>
                <Text
                  style={[
                    styles.selectorText,
                    isActive && styles.selectorTextActive,
                  ]}>
                  {documentConfig[step].title}
                </Text>
                {stepVerified && (
                  <View style={styles.verifiedBadge}>
                    <Text style={styles.verifiedBadgeText}>✓</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {/* Main Card */}
        <View>
          <View style={styles.card}>
            <View style={styles.cardInner}>
              {/* Document Image with Decorative Background */}
              <View style={styles.imageSection}>
                <View style={styles.imageDecorationLeft} />
                <View style={styles.imageDecorationRight} />
                <View style={styles.imageContainer}>
                  <Image
                    style={styles.image}
                    source={
                      typeof config.image === 'string'
                        ? { uri: config.image }
                        : config.image
                    }
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* Title */}
              <View style={styles.titleContainer}>
                <Text style={styles.cardTitle}>{config.title}</Text>
                <Text style={styles.cardSubtitle}>{config.subtitle}</Text>
              </View>

              {/* Input Field */}
              <View style={styles.inputSection}>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textInput}
                    keyboardType={config.keyboardType}
                    value={getCurrentInput()}
                    onChangeText={setCurrentInput}
                    maxLength={config.maxLength}
                    placeholder={config.placeholder}
                    placeholderTextColor="#a0aec0"
                    editable={!isVerified()}
                    underlineColorAndroid="transparent"
                    selectionColor="#8719C6"
                    textAlign="center"
                  />
                  {isVerified() && (
                    <View style={styles.inputIconVerified}>
                      <Text style={styles.inputIconText}>✓</Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Verify Button */}
              <View style={styles.buttonContainer}>
                <View
                  style={[
                    styles.button,
                    (loading || (hasDocument() && isVerified())) &&
                    styles.buttonDisabled,
                  ]}
                  onTouchEnd={
                    !loading && !(hasDocument() && isVerified())
                      ? handleVerify
                      : undefined
                  }>
                  <Text style={styles.buttonText}>
                    {loading
                      ? 'Verifying...'
                      : isVerified()
                        ? '✓ Verified Successfully'
                        : '🔐 Verify Document'}
                  </Text>
                </View>
              </View>

              {/* Status Message */}
              {isVerified() && (
                <View style={styles.successContainer}>
                  <View style={styles.successBadge}>
                    <Text style={styles.successIcon}>✓</Text>
                    <Text style={styles.successText}>
                      Document verified and secured
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Navigation Buttons */}
        {!allVerified && (
          <View style={styles.navButtonsContainer}>
            {activeStep !== 'aadhaar' && (
              <View
                style={styles.navButton}
                onTouchEnd={() => {
                  if (activeStep === 'pan') { setActiveStep('aadhaar'); }
                  else if (activeStep === 'driverLicense') { setActiveStep('pan'); }
                }}>
                <Text style={styles.navButtonText}>← Previous</Text>
              </View>
            )}
            <View style={{ flex: 1 }} />
            {activeStep !== 'driverLicense' && (
              <View
                style={styles.navButton}
                onTouchEnd={() => {
                  if (activeStep === 'aadhaar') { setActiveStep('pan'); }
                  else if (activeStep === 'pan') { setActiveStep('driverLicense'); }
                }}>
                <Text style={styles.navButtonText}>Next →</Text>
              </View>
            )}
          </View>
        )}

        {/* Complete Button */}
        {allVerified && (
          <View
            style={styles.completeButton}
            onTouchEnd={() => {
              if (currentDelivery?.data?.status === 'APPROVED') {
                navigation.goBack();
              } else {
                navigation.navigate('VehicleSelection');
              }
            }
            }>
            <Text style={styles.completeButtonText}>
              🎉 Complete Verification & Continue
            </Text>
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f9eae9',
  },
  gradientHeader: {
    backgroundColor: '#8719C6',
    paddingTop: 20,
    paddingBottom: 10,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 8,
    shadowColor: '#8719C6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  headerContent: {
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#f9eae9',
    textAlign: 'center',
    marginBottom: 12,
    opacity: 0.95,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  progressStep: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  progressDotActive: {
    backgroundColor: '#ffffff',
    borderColor: '#ffffff',
    transform: [{ scale: 1.1 }],
  },
  progressDotCompleted: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  progressDotText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  progressLine: {
    width: 32,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 4,
  },
  progressLineCompleted: {
    backgroundColor: '#10b981',
  },
  progressText: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  selectorContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 6,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#8719C6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  selectorItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    position: 'relative',
  },
  selectorItemActive: {
    backgroundColor: '#8719C6',
  },
  selectorItemVerified: {
    backgroundColor: '#f0fdf4',
  },
  selectorIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  selectorText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4a5568',
  },
  selectorTextActive: {
    color: '#ffffff',
  },
  verifiedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#10b981',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  card: {
    borderRadius: 28,
    backgroundColor: '#ffffff',
    elevation: 6,
    shadowColor: '#8719C6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  cardInner: {
    padding: 24,
  },
  imageSection: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 20,
  },
  imageDecorationLeft: {
    position: 'absolute',
    left: -20,
    top: 20,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f9eae9',
    opacity: 0.5,
  },
  imageDecorationRight: {
    position: 'absolute',
    right: -20,
    bottom: 20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e9d5f5',
    opacity: 0.5,
  },
  imageContainer: {
    backgroundColor: '#f9eae9',
    borderRadius: 24,
    padding: 20,
    borderWidth: 3,
    borderColor: '#8719C6',
    borderStyle: 'dashed',
  },
  image: {
    height: 160,
    width: 220,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 28,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 15,
    color: '#718096',
  },
  inputSection: {
    marginBottom: 24,
  },
  inputWrapper: {
    position: 'relative',
    backgroundColor: '#f7fafc',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
  },
  textInput: {
    fontSize: 22,
    fontWeight: '600',
    backgroundColor: '#f7fafc',
    textAlign: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: '#2d3748',
  },
  inputIconVerified: {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: [{ translateY: -15 }],
    backgroundColor: '#10b981',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputIconText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#8719C6',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#8719C6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonDisabled: {
    backgroundColor: '#cbd5e0',
    elevation: 0,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  successContainer: {
    alignItems: 'center',
  },
  successBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d1fae5',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#10b981',
  },
  successIcon: {
    fontSize: 20,
    marginRight: 8,
    color: '#10b981',
  },
  successText: {
    color: '#065f46',
    fontSize: 15,
    fontWeight: '600',
  },
  navButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  navButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#8719C6',
    elevation: 2,
  },
  navButtonText: {
    color: '#8719C6',
    fontSize: 16,
    fontWeight: '600',
  },
  completeButton: {
    backgroundColor: '#10b981',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 16,
  },
  completeButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomSpacer: {
    height: 40,
  },
});

export default DocumentVerification;