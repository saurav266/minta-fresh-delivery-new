import { useMemo } from 'react';
import { useBankAccounts } from '../../api/hooks/useBank';
import { WarningItem } from './types';

export const useWarningData = (): WarningItem[] => {
  const { data: bankResponse } = useBankAccounts();

  return useMemo(() => {
    const list: WarningItem[] = [];

    // --- 1. BANK ACCOUNT WARNING ---
    const hasBank = (bankResponse?.data || []).length > 0;
    if (!hasBank) {
      list.push({
        id: 'bank-warning',
        title: 'Submit bank details',
        sub: 'Bank required for payouts',
        icon: 'bank-transfer',
        btn: 'Submit',
        color: '#F4D03F', // Yellow
        action: {
          type: 'navigate',
          screen: 'BankDetails',
        },
      });
    }

    // --- FUTURE WARNINGS ---
    // Example: If partner.status === 'DOCUMENTS_PENDING'
    // list.push({
    //   id: 'doc-warning',
    //   title: 'Verify Documents',
    //   sub: 'Verification is pending',
    //   ...
    //   action: { type: 'navigate', screen: 'Documents' }
    // });

    return list;
  }, [bankResponse]);
};
