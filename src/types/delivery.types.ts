// ---- ENUM-LIKE TYPES ----

// Vehicle types
export type VehicleType = "BIKE" | "CAR" | "EV" | "CYCLE";

// Delivery partner status (mirrors backend Prisma enum)
export type DeliveryPartnerStatus =
  | "NEW"
  | "CITY_SELECTION_NOT_SELECTED"
  | "PERSONAL_DETAILS_NOT_FILLED"
  | "DOCUMENTS_NOT_VERIFIED"
  | "VEHICLE_CHOOSE_NOT_DONE"
  | "DELIVERY_BAG_NOT_PURCHASED"
  | "ADDRESS_NOT_FILLED"
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "BLOCKED";

// Transaction types
export type TransactionType = "CREDIT" | "DEBIT";

// Transaction status
export type TransactionStatus =
  | "PENDING"
  | "SUCCESS"
  | "FAILED"
  | "CANCELLED"
  | "REFUNDED";

// Generic status
export type Status = "PENDING" | "APPROVED" | "REJECTED" | "BLOCKED";

// Payout status
export type PayoutStatus =
  | "PENDING"
  | "SUCCESS"
  | "REJECTED"
  | "FAILED"
  | "REFUNDED";

// ---- CORE ENTITIES ----

export interface DeliveryPartnerImage {
  public_id: string;
  url: string;
}

export interface DeliveryPartnerDocument {
  id: string;
  deliveryPartnerId: string;
  aadhaarNumber?: string;
  isAadhaarVerified: boolean;
  panNumber?: string;
  isPanVerified: boolean;
  driverLicenseNumber?: string;
  isDriverLicenseVerified: boolean;
  reason?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface DeliveryPartnerBankAccount {
  id: string;
  deliveryPartnerId: string;
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  branch?: string;
  isVerified: boolean;
  verifiedAt?: string | null;
  status: Status;
  rejectReason?: string;
  addedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface DeliveryPartnerPayout {
  id: string;
  deliveryPartnerId: string;
  bankAccountId?: string;
  amount: string;
  currency: string;
  status: PayoutStatus;
  rejectReason?: string;
  failureReason?: string;
  refundReason?: string;
  initiatedAt: string;
  completedAt?: string;
  reference?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DeliveryPartnerWalletTransaction {
  id: string;
  walletId: string;
  amount: string;
  type: TransactionType;
  status: TransactionStatus;
  description?: string;
  referenceId?: string;
  orderId?: string;
  bankAccountId?: string;
  initiatedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DeliveryPartnerWallet {
  id: string;
  partnerId: string;
  balance: string;
  currency: string;
  isLocked: boolean;
  createdAt: string;
  updatedAt: string;
}

// ---- MAIN DELIVERY PARTNER ----

export interface DeliveryPartner {
  id: string;
  name?: string;
  email?: string;
  mobile: string;
  isActive: boolean;
  isApproved: boolean;
  status: DeliveryPartnerStatus;
  isOnline: boolean;
  image?: DeliveryPartnerImage | null;
  vehicleType?: VehicleType;
  rejectReason?: string;
  blockReason?: string;
  mainAddress?: string;
  completeAddress?: string;
  city?: string;
  state?: string;
  country?: string;
  longitude?: number;
  latitude?: number;
  fcmToken?: string;
  bankAccounts?: DeliveryPartnerBankAccount[];
  documents?: DeliveryPartnerDocument | null;
  DeliveryPartnerWallet?: DeliveryPartnerWallet | null;
  workLocation?: {
    id: string;
    cityId: string;
    areaId: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export type UpdateDeliveryPartnerData = Omit<DeliveryPartner, "image"> & {
  image: string | null;
};



// ---- API RESPONSE TYPES ----

export interface GetDeliveryByIdResponse {
  success: boolean;
  message: string;
  data: DeliveryPartner;
}

export interface UpdateDeliveryPartnerResponse {
  success: boolean;
  message: string;
  data: DeliveryPartner;
}
