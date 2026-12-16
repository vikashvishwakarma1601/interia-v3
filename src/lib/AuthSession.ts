import { AxiosResponse } from "axios";

import { axiosInstance } from "@/api/client";

export interface ConsumePasswordlessResult {
  accessToken: string;
  refreshToken?: string;
}

const LOGIN_PATH = "/auth/login";
const SIGNINUP_PATH = "/auth/signup";
const VERIFY_OTP = "/auth/verify";

export async function SignIn(body: {
  email: string;
  password: string;
}): Promise<AxiosResponse<ConsumePasswordlessResult>> {
  return await axiosInstance.post(LOGIN_PATH, body);
}

export async function SignUp(body: {
  email: string;
  password: string;
  name: string;
}): Promise<AxiosResponse<ConsumePasswordlessResult>> {
  return await axiosInstance.post(SIGNINUP_PATH, body);
}

export async function verifyOTPCode(body: {
  email: string;
  otp: string;
}): Promise<AxiosResponse<ConsumePasswordlessResult>> {
  return await axiosInstance.post(VERIFY_OTP, body);
}
