
import { NavigationProp } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  type Asset,
} from 'react-native-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';

import commonIdentityApi from '../../api/commonIdentityApi';
import { RootStackParamList } from '../../types/type';

type DocumentType = 'aadhaar' | 'pan' | 'driverLicense';

type UploadedDocument = {
  documentType: string;
  status: string;
};

const documentConfig: Record<
  DocumentType,
  {
    title: string;
    icon: string;
    image: string;
    backendType: string;
  }
> = {
  aadhaar: {
    title: 'Aadhaar Card',
    icon: '📇',
    image:
      'https://tse3.mm.bing.net/th/id/OIP._setQBl__4Bpyi8cf4UtSQHaFI?pid=Api&P=0&h=180',
    backendType: 'AADHAAR',
  },
  pan: {
    title: 'PAN Card',
    icon: '🪪',
    image:
      'https://img.freepik.com/free-vector/id-document-personal_24877-81921.jpg',
    backendType: 'PAN',
  },
  driverLicense: {
    title: "Driver's License",
    icon: '🚗',
    image:
      'https://img.freepik.com/free-vector/driver-license-template_23-2147533393.jpg',
    backendType: 'DRIVING_LICENSE',
  },
};

const documentSteps: DocumentType[] = [
  'aadhaar',
  'pan',
  'driverLicense',
];

const DocumentVerification = ({
  navigation,
}: {
  navigation: NavigationProp<RootStackParamList>;
}) => {
  const [uploading, setUploading] = useState(false);

  const [activeStep, setActiveStep] =
    useState<DocumentType>('aadhaar');

  const [selectedFiles, setSelectedFiles] = useState<
    Record<DocumentType, Asset | null>
  >({
    aadhaar: null,
    pan: null,
    driverLicense: null,
  });

  const [uploadedDocuments, setUploadedDocuments] = useState<
    Record<DocumentType, boolean>
  >({
    aadhaar: false,
    pan: false,
    driverLicense: false,
  });

  const config = documentConfig[activeStep];

  // Load documents already uploaded by this delivery partner.
  useEffect(() => {
    const loadUploadedDocuments = async () => {
      try {
        const response = await commonIdentityApi.get('/documents/me');

        const documents: UploadedDocument[] =
          response.data?.data ?? [];

        setUploadedDocuments({
          aadhaar: documents.some(
            doc =>
              doc.documentType === 'AADHAAR' &&
              doc.status !== 'REJECTED',
          ),
          pan: documents.some(
            doc =>
              doc.documentType === 'PAN' &&
              doc.status !== 'REJECTED',
          ),
          driverLicense: documents.some(
            doc =>
              doc.documentType === 'DRIVING_LICENSE' &&
              doc.status !== 'REJECTED',
          ),
        });
      } catch (error: any) {
        console.log(
          'Failed to load uploaded documents:',
          error?.response?.data || error.message,
        );

        ToastAndroid.show(
          'Unable to load document status',
          ToastAndroid.SHORT,
        );
      }
    };

    loadUploadedDocuments();
  }, []);

  // Select document from gallery.
  const pickDocumentFromGallery = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 1,
      });

      if (result.didCancel) return;

      if (result.errorCode || !result.assets?.[0]?.uri) {
        ToastAndroid.show(
          'Unable to select image',
          ToastAndroid.SHORT,
        );
        return;
      }

      setSelectedFiles(prev => ({
        ...prev,
        [activeStep]: result.assets![0],
      }));
    } catch (error) {
      console.log('Gallery error:', error);

      ToastAndroid.show(
        'Unable to open gallery',
        ToastAndroid.SHORT,
      );
    }
  };

  // Capture document using camera.
  const captureDocumentWithCamera = async () => {
    try {
      const result = await launchCamera({
        mediaType: 'photo',
        saveToPhotos: true,
      });

      if (result.didCancel) return;

      if (result.errorCode || !result.assets?.[0]?.uri) {
        ToastAndroid.show(
          'Unable to capture image',
          ToastAndroid.SHORT,
        );
        return;
      }

      setSelectedFiles(prev => ({
        ...prev,
        [activeStep]: result.assets![0],
      }));
    } catch (error) {
      console.log('Camera error:', error);

      ToastAndroid.show(
        'Unable to open camera',
        ToastAndroid.SHORT,
      );
    }
  };

  // Upload selected document to Common Identity API.
  const uploadSelectedDocument = async (
    documentType: DocumentType,
  ): Promise<boolean> => {
    const selectedFile = selectedFiles[documentType];

    if (!selectedFile?.uri) {
      ToastAndroid.show(
        'Please select or capture your document first',
        ToastAndroid.SHORT,
      );
      return false;
    }

    const formData = new FormData();

    formData.append(
      'document',
      {
        uri: selectedFile.uri,
        name:
          selectedFile.fileName ||
          `${documentType}.jpg`,
        type: selectedFile.type || 'image/jpeg',
      } as any,
    );

    try {
      const backendDocumentType =
        documentConfig[documentType].backendType;

      await commonIdentityApi.post(
        `/documents/${backendDocumentType}`,
        formData,
      );

      setUploadedDocuments(prev => ({
        ...prev,
        [documentType]: true,
      }));

      setSelectedFiles(prev => ({
        ...prev,
        [documentType]: null,
      }));

      ToastAndroid.show(
        `${documentConfig[documentType].title} uploaded successfully`,
        ToastAndroid.SHORT,
      );

      return true;
    } catch (error: any) {
      console.log(
        'Document upload error:',
        error?.response?.data || error.message,
      );

      ToastAndroid.show(
        error?.response?.data?.message ||
          'Document upload failed',
        ToastAndroid.LONG,
      );

      return false;
    }
  };

  // Upload current document.
  const handleUpload = async () => {
    if (uploading || uploadedDocuments[activeStep]) return;

    if (!selectedFiles[activeStep]?.uri) {
      ToastAndroid.show(
        'Please select or capture your document first',
        ToastAndroid.SHORT,
      );
      return;
    }

    setUploading(true);

    try {
      await uploadSelectedDocument(activeStep);
    } finally {
      setUploading(false);
    }
  };

  // Navigate between document steps.
  const handlePrevious = () => {
    const currentIndex = documentSteps.indexOf(activeStep);

    if (currentIndex > 0) {
      setActiveStep(documentSteps[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    const currentIndex = documentSteps.indexOf(activeStep);

    if (currentIndex < documentSteps.length - 1) {
      setActiveStep(documentSteps[currentIndex + 1]);
    }
  };

  const uploadedCount = Object.values(uploadedDocuments).filter(
    Boolean,
  ).length;

  const allUploaded = uploadedCount === 3;

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar
        backgroundColor="#8719C6"
        barStyle="light-content"
      />

      {/* Header */}
      <View style={styles.gradientHeader}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>
            ✨ Document Verification
          </Text>

          <Text style={styles.headerSubtitle}>
            Complete your KYC in 3 simple steps
          </Text>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            {documentSteps.map((step, index) => {
              const stepUploaded = uploadedDocuments[step];

              return (
                <View key={step} style={styles.progressStep}>
                  <View
                    style={[
                      styles.progressDot,
                      stepUploaded && styles.progressDotCompleted,
                      activeStep === step && styles.progressDotActive,
                    ]}>
                    <Text
                      style={[
                        styles.progressDotText,
                        activeStep === step && !stepUploaded
                          ? styles.progressDotTextActive
                          : null,
                      ]}>
                      {stepUploaded ? '✓' : index + 1}
                    </Text>
                  </View>

                  {index < 2 && (
                    <View
                      style={[
                        styles.progressLine,
                        stepUploaded &&
                          styles.progressLineCompleted,
                      ]}
                    />
                  )}
                </View>
              );
            })}
          </View>

          <Text style={styles.progressText}>
            {uploadedCount} of 3 documents uploaded
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Document Selector */}
        <View style={styles.selectorContainer}>
          {documentSteps.map(step => {
            const isActive = activeStep === step;
            const stepUploaded = uploadedDocuments[step];

            return (
              <TouchableOpacity
                key={step}
                activeOpacity={0.8}
                style={[
                  styles.selectorItem,
                  isActive && styles.selectorItemActive,
                  stepUploaded && !isActive &&
                    styles.selectorItemUploaded,
                ]}
                onPress={() => setActiveStep(step)}>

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

                {stepUploaded && (
                  <View style={styles.verifiedBadge}>
                    <Text style={styles.verifiedBadgeText}>
                      ✓
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Main Document Card */}
        <View style={styles.card}>
          <View style={styles.cardInner}>
            {/* Document Image */}
            <View style={styles.imageSection}>
              <View style={styles.imageDecorationLeft} />
              <View style={styles.imageDecorationRight} />

              <View style={styles.imageContainer}>
                <Image
                  style={styles.image}
                  source={{ uri: config.image }}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* Document Title */}
            <View style={styles.titleContainer}>
              <Text style={styles.cardTitle}>
                {config.title}
              </Text>

              <Text style={styles.cardSubtitle}>
                Select or capture a clear photo of your document
              </Text>
            </View>

            {/* Upload Options */}
            {!uploadedDocuments[activeStep] ? (
              <View style={styles.uploadOptions}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.navButton}
                  onPress={captureDocumentWithCamera}>
                  <Text style={styles.navButtonText}>
                    📷 Camera
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.navButton}
                  onPress={pickDocumentFromGallery}>
                  <Text style={styles.navButtonText}>
                    🖼️ Gallery
                  </Text>
                </TouchableOpacity>
              </View>
            ) : null}

            {/* Selected File */}
            {selectedFiles[activeStep] && (
              <View style={styles.selectedFileContainer}>
                <Text style={styles.selectedFileText}>
                  ✓{' '}
                  {selectedFiles[activeStep]?.fileName ||
                    'Document selected'}
                </Text>
              </View>
            )}

            {/* Upload Button */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                activeOpacity={0.8}
                disabled={
                  uploading || uploadedDocuments[activeStep]
                }
                style={[
                  styles.button,
                  (uploading || uploadedDocuments[activeStep]) &&
                    styles.buttonDisabled,
                ]}
                onPress={handleUpload}>
                <Text style={styles.buttonText}>
                  {uploading
                    ? 'Uploading...'
                    : uploadedDocuments[activeStep]
                      ? '✓ Uploaded — Pending Review'
                      : '🔐 Upload Document'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Upload Status */}
            {uploadedDocuments[activeStep] && (
              <View style={styles.successContainer}>
                <View style={styles.successBadge}>
                  <Text style={styles.successIcon}>✓</Text>

                  <Text style={styles.successText}>
                    Document uploaded — Awaiting verification
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Previous / Next */}
        {!allUploaded && (
          <View style={styles.navButtonsContainer}>
            {activeStep !== 'aadhaar' ? (
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.navButton}
                onPress={handlePrevious}>
                <Text style={styles.navButtonText}>
                  ← Previous
                </Text>
              </TouchableOpacity>
            ) : (
              <View />
            )}

            <View style={{ flex: 1 }} />

            {activeStep !== 'driverLicense' && (
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.navButton}
                onPress={handleNext}>
                <Text style={styles.navButtonText}>
                  Next →
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Continue Button */}
        {allUploaded && (
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.completeButton}
            onPress={() => navigation.navigate('VehicleSelection')}>
            <Text style={styles.completeButtonText}>
              Continue to Vehicle Selection →
            </Text>
          </TouchableOpacity>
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

  progressDotTextActive: {
    color: '#8719C6',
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

  selectorItemUploaded: {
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
    textAlign: 'center',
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
    marginBottom: 24,
  },

  cardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 6,
    textAlign: 'center',
  },

  cardSubtitle: {
    fontSize: 15,
    color: '#718096',
    textAlign: 'center',
  },

  uploadOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20,
  },

  selectedFileContainer: {
    marginBottom: 16,
    alignItems: 'center',
  },

  selectedFileText: {
    color: '#10b981',
    textAlign: 'center',
    fontWeight: '600',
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
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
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
    flexShrink: 1,
  },

  navButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },

  navButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#8719C6',
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navButtonText: {
    color: '#8719C6',
    fontSize: 15,
    fontWeight: '600',
  },

  completeButton: {
    backgroundColor: '#10b981',
    paddingVertical: 18,
    paddingHorizontal: 16,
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
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  bottomSpacer: {
    height: 40,
  },
});

export default DocumentVerification;
