import {create} from 'zustand';
import api from '../api/api';
import {AxiosError} from 'axios';
import { ErrorMessage } from '../utils/utils';

export type VendorDocument = {
  aadhaarNumber?: string | null;
  panNumber?: string | null;
  driverLicenseNumber?: string | null;
  isAadhaarVerified?: boolean;
  isPanVerified?: boolean;
  isDriverLicenseVerified?: boolean;
  reason?: string | null;
};

type VendorDocumentStore = {
  document: VendorDocument | null;
  loading: boolean;
  error: string | null;

  fetchDocument: (id: string) => Promise<void>;
  verifyDocument: (data: Partial<VendorDocument>) => Promise<void>;
};

export const useVendorDocumentStore = create<VendorDocumentStore>(set => ({
  document: null,
  loading: false,
  error: null,

  fetchDocument: async (id) => {
    try {
      set({loading: true, error: null});
      const res = await api.get(`/delivery/document/${id}`);
      set({document: res.data.data, loading: false});
      console.log(res.data);
    } catch (err: unknown) {
      ErrorMessage(err as AxiosError | Error);
      throw err;
    }
  },

  verifyDocument: async (data: Partial<VendorDocument>) => {
    try {
      set({loading: true, error: null});
      const res = await api.post('/delivery/document/verify', data);
      set({document: res.data.data, loading: false});
    } catch (err: unknown) {
      ErrorMessage(err as AxiosError | Error);
      throw err; // rethrow if you want component to handle Toast/alert
    }
  },
}));