import { AxiosError } from "axios";
import api from "../api/api";
import {
  GetDeliveryByIdResponse,
  UpdateDeliveryPartnerData,
  UpdateDeliveryPartnerResponse
} from "../types/delivery.types";
import { ErrorMessage } from "../utils/utils";

/**
 * ✅ Fetch delivery partner by ID
 */
export const getDeliveryById = async (
  id: string
): Promise<GetDeliveryByIdResponse> => {
  try {
    const response = await api.get<GetDeliveryByIdResponse>(`/delivery/delivery-partner?deliveryPartnerId=${id}`);
    return response.data;
  } catch (error) {
      ErrorMessage(error as AxiosError | Error);
    console.error("❌ Error fetching delivery partner:", error);
    throw error;
  }
};

/**
 * ✅ Update delivery partner (with optional image)
 */
export const updateDeliveryPartner = async (
  id: string,
  data: Partial<UpdateDeliveryPartnerData>,
  image?: { uri: string; name: string; type: string }
): Promise<UpdateDeliveryPartnerResponse> => {
  try {
    const formData = new FormData();

    // append text fields
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value as any);
      }
    });

    // append image if provided
    if (image) {
  formData.append("image", {
    uri: image.uri,
    name: image.name,
    type: image.type,
  } as any);
}


    const response = await api.put<UpdateDeliveryPartnerResponse>(
      `/delivery/delivery-partner?deliveryPartnerId=/${id}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    return response.data;
  } catch (error) {
      ErrorMessage(error as AxiosError | Error);
    console.error("❌ Error updating delivery partner:", error);
    throw error;
  }
};
