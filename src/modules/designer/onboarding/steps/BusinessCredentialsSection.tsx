"use client";

import { DESIGNER_ONBOARDING_CREDENTIAL_OPTIONS } from "@/modules/designer/onboarding/constants";

import { Input, Select, Typography } from "@/components/ui";

export function BusinessCredentialsSection() {
  return (
    <div className="flex flex-col gap-4">
      <Typography variant="headline4" color="default">
        Business Credentials
      </Typography>
      <Typography variant="bodySmall" color="muted">
        Upload your business license, certifications, or any design credentials
        to verify your professional status. Make sure you use AES or RSA digital
        signatures.
      </Typography>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Credential Type"
          options={[...DESIGNER_ONBOARDING_CREDENTIAL_OPTIONS]}
          placeholder="CID Membership"
          fullWidth
        />
        <Input label="License Number" placeholder="123455" />
      </div>
    </div>
  );
}
