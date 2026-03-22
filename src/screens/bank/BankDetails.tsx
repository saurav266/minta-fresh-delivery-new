import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import { useBankAccounts, useCreateBankAccount, useUpdateBankAccount, BankAccount } from '../../api/hooks/useBank';
import { CreateDeliveryPartnerBankAccountValidator } from '../../validators/bank.validator';

type BankFormData = {
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  branch?: string;
};

const BankDetails = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { data: bankResponse, isLoading, refetch } = useBankAccounts();
  const createBankMutation = useCreateBankAccount();
  const updateBankMutation = useUpdateBankAccount();

  const [isAdding, setIsAdding] = useState(false);
  const [editingBank, setEditingBank] = useState<BankAccount | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<BankFormData>({
    resolver: zodResolver(CreateDeliveryPartnerBankAccountValidator),
    defaultValues: {
      accountHolder: '',
      bankName: '',
      accountNumber: '',
      ifsc: '',
      branch: '',
    },
  });

  const banks = bankResponse?.data || [];

  const resetForm = () => {
    reset({
      accountHolder: '',
      bankName: '',
      accountNumber: '',
      ifsc: '',
      branch: '',
    });
    setIsAdding(false);
    setEditingBank(null);
  };

  const handleEdit = (bank: BankAccount) => {
    setEditingBank(bank);
    reset({
      accountHolder: bank.accountHolder,
      bankName: bank.bankName,
      accountNumber: bank.accountNumber,
      ifsc: bank.ifsc,
      branch: bank.branch || '',
    });
    setIsAdding(true);
  };

  const onSubmit = async (data: BankFormData) => {
    try {
      if (editingBank) {
        await updateBankMutation.mutateAsync({
          bankId: editingBank.id,
          data,
        });
        Alert.alert('Success', 'Bank account updated successfully.');
      } else {
        await createBankMutation.mutateAsync(data);
        Alert.alert('Success', 'Bank account added successfully.');
      }
      resetForm();
    } catch (error: any) {
      // Error is handled by ErrorMessage in the hook, but we can add fallback here
      console.log('Form submission error:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED': return '#4CAF50';
      case 'PENDING': return '#FF9800';
      case 'REJECTED': return '#F44336';
      case 'BLOCKED': return '#000000';
      default: return COLORS.muted;
    }
  };

  const renderBankCard = (bank: BankAccount) => (
    <TouchableOpacity 
        key={bank.id} 
        style={styles.bankCard}
        onPress={() => handleEdit(bank)}
        activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={styles.bankIconBg}>
          <Icon name="bank" size={24} color={COLORS.primary} />
        </View>
        <View style={{
            backgroundColor: getStatusColor(bank.status) + '20',
            paddingHorizontal: 12,
            paddingVertical: 4,
            borderRadius: 50,
            borderWidth: 1,
            borderColor: getStatusColor(bank.status),
        }}>
            <Text style={styles.statusText}>{bank.status}</Text>
        </View>
      </View>
      
      <Text style={styles.cardBankName}>{bank.bankName}</Text>
      <Text style={styles.cardAccNumber}>•••• •••• {bank.accountNumber.slice(-4)}</Text>
      
      <View style={styles.cardFooter}>
        <View>
            <Text style={styles.cardLabel}>HOLDER NAME</Text>
            <Text style={styles.cardValue}>{bank.accountHolder}</Text>
        </View>
        <Icon name="pencil-outline" size={20} color={COLORS.primary} />
      </View>

      {bank.rejectReason && (
        <View style={styles.rejectReasonBox}>
            <Icon name="alert-circle-outline" size={16} color="#F44336" />
            <Text style={styles.rejectText}>{bank.rejectReason}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (isLoading && !isAdding) {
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
        {/* HEADER */}
        <View style={styles.header}>
            <TouchableOpacity 
                style={styles.backButton} 
                onPress={() => isAdding ? resetForm() : navigation.goBack()}
            >
                <Icon name={isAdding ? "close" : "arrow-left"} size={24} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{isAdding ? (editingBank ? 'Edit Bank' : 'Add Bank') : 'Bank Details'}</Text>
            <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {isAdding ? (
              <View style={styles.formSection}>
                <Text style={styles.formTitle}>Enter Bank Information</Text>
                
                {/* Account Holder Name */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>ACCOUNT HOLDER NAME</Text>
                  <Controller
                    control={control}
                    name="accountHolder"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <View style={[styles.inputBox, errors.accountHolder && styles.inputError]}>
                        <Icon name="account-outline" size={22} color={COLORS.primary} style={styles.iconStyle} />
                        <TextInput
                          style={styles.textInput}
                          placeholder="Name as per bank records"
                          onBlur={onBlur}
                          onChangeText={onChange}
                          value={value}
                        />
                      </View>
                    )}
                  />
                  {errors.accountHolder && <Text style={styles.errorText}>{errors.accountHolder.message}</Text>}
                </View>

                {/* Bank Name */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>BANK NAME</Text>
                  <Controller
                    control={control}
                    name="bankName"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <View style={[styles.inputBox, errors.bankName && styles.inputError]}>
                        <Icon name="bank-outline" size={22} color={COLORS.primary} style={styles.iconStyle} />
                        <TextInput
                          style={styles.textInput}
                          placeholder="e.g. HDFC Bank"
                          onBlur={onBlur}
                          onChangeText={onChange}
                          value={value}
                        />
                      </View>
                    )}
                  />
                  {errors.bankName && <Text style={styles.errorText}>{errors.bankName.message}</Text>}
                </View>

                {/* Account Number */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>ACCOUNT NUMBER</Text>
                  <Controller
                    control={control}
                    name="accountNumber"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <View style={[styles.inputBox, errors.accountNumber && styles.inputError]}>
                        <Icon name="numeric" size={22} color={COLORS.primary} style={styles.iconStyle} />
                        <TextInput
                          style={styles.textInput}
                          placeholder="Full account number"
                          onBlur={onBlur}
                          onChangeText={onChange}
                          value={value}
                          keyboardType="numeric"
                        />
                      </View>
                    )}
                  />
                  {errors.accountNumber && <Text style={styles.errorText}>{errors.accountNumber.message}</Text>}
                </View>

                {/* IFSC Code */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>IFSC CODE</Text>
                  <Controller
                    control={control}
                    name="ifsc"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <View style={[styles.inputBox, errors.ifsc && styles.inputError]}>
                        <Icon name="barcode-scan" size={22} color={COLORS.primary} style={styles.iconStyle} />
                        <TextInput
                          style={styles.textInput}
                          placeholder="11 digit IFSC code"
                          onBlur={onBlur}
                          onChangeText={(text) => onChange(text.toUpperCase())}
                          value={value}
                          autoCapitalize="characters"
                        />
                      </View>
                    )}
                  />
                  {errors.ifsc && <Text style={styles.errorText}>{errors.ifsc.message}</Text>}
                </View>

                {/* Branch */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>BRANCH (OPTIONAL)</Text>
                  <Controller
                    control={control}
                    name="branch"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <View style={[styles.inputBox, errors.branch && styles.inputError]}>
                        <Icon name="map-marker-outline" size={22} color={COLORS.primary} style={styles.iconStyle} />
                        <TextInput
                          style={styles.textInput}
                          placeholder="Branch name"
                          onBlur={onBlur}
                          onChangeText={onChange}
                          value={value}
                        />
                      </View>
                    )}
                  />
                  {errors.branch && <Text style={styles.errorText}>{errors.branch.message}</Text>}
                </View>

                <TouchableOpacity 
                    style={styles.submitBtn} 
                    onPress={handleSubmit(onSubmit)}
                    disabled={createBankMutation.isPending || updateBankMutation.isPending}
                >
                  {createBankMutation.isPending || updateBankMutation.isPending ? (
                    <ActivityIndicator color={COLORS.white} />
                  ) : (
                    <Text style={styles.submitBtnText}>{editingBank ? 'Update Account' : 'Add Bank Account'}</Text>
                  )}
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.listSection}>
                {banks.length === 0 ? (
                  <View style={styles.emptyState}>
                    <Icon name="bank-plus" size={80} color={COLORS.muted} />
                    <Text style={styles.emptyTitle}>No Bank Accounts</Text>
                    <Text style={styles.emptySubtitle}>Add your bank details to receive payments.</Text>
                  </View>
                ) : (
                  banks.map(renderBankCard)
                )}

                {banks.length < 10 && (
                  <TouchableOpacity style={styles.addBtn} onPress={() => setIsAdding(true)}>
                    <Icon name="plus" size={24} color={COLORS.primary} />
                    <Text style={styles.addBtnText}>Add New Bank Account</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

export default BankDetails;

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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomRightRadius: 30,
  },
  backButton: {
    padding: 8,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  /* List Styles */
  listSection: {
    gap: 16,
  },
  bankCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bankIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  cardBankName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  cardAccNumber: {
    fontSize: 15,
    color: COLORS.muted,
    marginBottom: 16,
    letterSpacing: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  cardLabel: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: '700',
    marginBottom: 2,
  },
  cardValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  rejectReasonBox: {
    backgroundColor: '#FFF5F5',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rejectText: {
    fontSize: 12,
    color: '#F44336',
    flex: 1,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    gap: 8,
    marginTop: 10,
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 40,
  },
  /* Form Styles */
  formSection: {
    gap: 16,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  inputWrapper: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  inputError: {
    borderColor: '#F44336',
  },
  errorText: {
    color: '#F44336',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  iconStyle: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    height: '100%',
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
