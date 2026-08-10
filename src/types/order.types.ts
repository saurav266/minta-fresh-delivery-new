export enum BroadcastStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
  MISSED = "MISSED",
}

export enum OrderStatus {
  PLACED = "PLACED",
  VENDOR_PENDING = "VENDOR_PENDING",
  VENDOR_ACCEPTED = "VENDOR_ACCEPTED",
  PREPARING = "PREPARING",
  READY_FOR_PICKUP = "READY_FOR_PICKUP",
  DELIVERY_PENDING = "DELIVERY_PENDING",
  OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
  REFUNDED = "REFUNDED",
  DISPUTED = "DISPUTED",
}

export enum AssignmentStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  PICKED_UP = "PICKED_UP",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
  FAILED = "FAILED",
}

export interface ProductSnapshot {
  id: string;
  name: string;
  description?: string;
  sellingPrice: string | number;
  weight?: string;
  pieces?: string;
  images: { id: string; image: any }[];
}

export interface OrderItemSnapshot {
  id: string;
  quantity: number;
  unitPrice: string | number;
  totalPrice: string | number;
  notes?: string;
  product: ProductSnapshot;
}

export interface OrderTimestampsSnapshot {
  id: string;
  orderId: string;
  placedAt: string;
  vendorNotifiedAt?: string;
  vendorAssignedAt?: string;
  confirmedAt?: string;
  readyAt?: string;
  deliveryNotifiedAt?: string;
  deliveryAssignedAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AddressSnapshot {
  id: string;
  userId: string;
  type: string;
  mainAddress: string;
  completeAddress: string;
  receiverName: string;
  receiverContact: string;
  landMark?: string;
  floor?: string;
  city?: string;
  instructions?: string;
  latitude?: number;
  longitude?: number;
  isDefault: boolean;
}

export interface VendorSnapshot {
  id: string;
  shopName: string;
  mobile: string;
  email?: string;
  completeAddress: string;
  latitude?: number;
  longitude?: number;
  image: {
    url: string;
    public_id: string;
  };
  mainAddress: string;
}

export interface OrderVendorAssignmentSnapshot {
  id: string;
  orderId: string;
  amount: string | number;
  vendorId?: string;
  assignedAt?: string;
  acceptedAt?: string;
  status: string;
  vendor?: VendorSnapshot;
}

export interface OrderSnapshot {
  id: string;
  orderNumber: string;
  userId: string;
  addressId: string;
  itemTotal: string | number;
  deliveryFee: string | number;
  platformFee: string | number;
  gstOnPlatform: string | number;
  packingFee: string | number;
  surcharge: string | number;
  tipAmount?: string | number;
  discountAmount: string | number;
  paidAmount?: string | number;
  subtotal: number;
  currency: string;
  status: OrderStatus;
  paymentStatus: string;
  deliveryStatus: string;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItemSnapshot[];
  timestamps: OrderTimestampsSnapshot;
  address: AddressSnapshot;
  orderVendorAssignments?: OrderVendorAssignmentSnapshot;
  orderDeliveryAssignment?: any;
  tracking?: OrderTrackingSnapshot[];
  payments?: any[];
}

export interface OrderTrackingSnapshot {
  id: string;
  orderId: string;
  eventType: string;
  latitude?: number | null;
  longitude?: number | null;
  location?: string | null;
  eta?: number | null;
  notes?: string | null;
  executedBy: string;
  timestamp: string;
}

export interface FullOrderDetails extends OrderSnapshot {
    deliveryPayout: any;
    deliveryPay: any
}

export interface DeliveryBroadcastItem {
  id: string;
  orderId: string;
  deliveryPartnerId: string;
  notifiedAt: string;
  acceptedAt?: string;
  rejectedAt?: string;
  status: BroadcastStatus;
  order: OrderSnapshot;
}

export interface DeliveryAssignmentItem {
  id: string;
  orderId: string;
  deliveryPartnerId: string;
  assignedAt?: string;
  status: AssignmentStatus;
  order: OrderSnapshot;
}

export interface DeliveryBroadcastFilter {
  startDate?: string;
  endDate?: string;
  orderStatus?: OrderStatus;
  broadcastStatus?: BroadcastStatus;
  page?: number;
  limit?: number;
}

export interface DeliveryBroadcastApiResponse {
  success: boolean;
  message: string;
  data: {
    broadcasts: DeliveryBroadcastItem[];
    totalBroadcasts: number;
    totalPage: number;
    currentPage: number;
    count: number;
  };
}

export interface DeliveryAssignmentApiResponse {
  success: boolean;
  message: string;
  data: {
    assignments: DeliveryAssignmentItem[];
    totalCount: number;
    totalPage: number;
    currentPage: number;
    count: number;
  };
}

export interface AcceptOrderResponse {
  success: boolean;
  message: string;
  data: {
    orderId: string;
    status: OrderStatus;
  };
}

export interface RejectOrderPayload {
  reason?: string;
}

export interface RejectOrderResponse {
  success: boolean;
  message: string;
  data: null;
}

export interface PickupOrderPayload {
  pickupOtp: string;
}

export interface PickupOrderResponse {
  success: boolean;
  message: string;
  data: {
    orderId: string;
    status: OrderStatus;
    deliveryStatus: string;
  };
}

export interface DeliverOrderPayload {
  dropOtp: string;
}

export interface DeliverOrderResponse {
  success: boolean;
  message: string;
  data: {
    orderId: string;
    status: OrderStatus;
    deliveryStatus: string;
  };
}
