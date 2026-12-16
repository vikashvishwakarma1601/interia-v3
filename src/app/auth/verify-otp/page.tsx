import { Suspense } from "react";

import { PhoneOtpVerificationPage } from "@/modules/auth/otpVerification/otpVerification";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading ...</div>}>
      <PhoneOtpVerificationPage />
    </Suspense>
  );
}
