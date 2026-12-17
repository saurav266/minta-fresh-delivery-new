
import commonIdentityApi from "../api/commonIdentityApi";

export interface CommonIdentity {
  id: string;
  mobile: string;
  name?: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED" | "BLOCKED";
  onboardingStage: string;
}

interface RequestOtpResponse {
  success: boolean;
  message: string;
  data?: {
    devOtp?: string;
  };
}

interface VerifyOtpResponse {
  success: boolean;
  message: string;
  data: {
    identity: CommonIdentity;
    token: string;
  };
}

// Request OTP
export const requestCommonIdentityOtp = async (mobile: string) => {
  const response = await commonIdentityApi.post<RequestOtpResponse>(
    "/auth/request-otp",
    { mobile }
  );

  return response.data;
};

// Verify OTP
export const verifyCommonIdentityOtp = async (
  mobile: string,
  otp: string
) => {
  const response = await commonIdentityApi.post<VerifyOtpResponse>(
    "/auth/verify-otp",
    { mobile, otp }
  );

  return response.data;
};
