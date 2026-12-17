"use client";

import * as React from "react";
import { useState } from "react";

import { ArrowsClockwise } from "@phosphor-icons/react";
import { AxiosError } from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { verifyOTPCode } from "@/lib/AuthSession";

import { Icon } from "@/components/shared/icon/icon";
import { NeedHelpCard } from "@/components/shared/need-help-card/NeedHelpCard";
import { OtpInput } from "@/components/shared/otp-input/OtpInput";
import { SecureAuthLayout } from "@/components/shared/secure-auth-layout/SecureAuthLayout";
import { Button, Typography } from "@/components/ui";

import { useAuth } from "@/hooks/useAuth";
import { useCountdown } from "@/hooks/useCountDown";

function PhoneOtpVerificationPage() {
  const [otp, setOtp] = useState("");

  const router = useRouter();
  const countdown = useCountdown(10);
  const searchParams = useSearchParams();

  const { setUser } = useAuth();

  const email = decodeURIComponent(searchParams.get("email") ?? "");

  const handleVerification = async () => {
    try {
      const result = await verifyOTPCode({ email, otp });
      if (result.status === 200) {
        router.replace(`/`);
        setUser(
          {
            id: "1234",
            email: email,
            name: "Vikash Vishwakarma",
          },
          "homeowner",
        );
        toast.success("Email verified successfully! Please login to continue.");
        router.replace(`/auth/login`);
      }
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(
          err.response?.data?.message ??
            "Someting went wrong! Please try again in few minute.",
        );
      }
    }
  };

  return (
    <SecureAuthLayout onBack={() => window.history.back()}>
      <div className="flex w-full max-w-lg flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <Typography variant="headline3" color="default">
            Verify Email
          </Typography>
          <Typography variant="body" color="muted">
            We sent a 6-digit verification code to
            <br />
            <span className="font-medium text-foreground">{email}</span>
          </Typography>
        </div>

        <OtpInput value={otp} onChange={setOtp} length={6} />
        <div className="flex w-full flex-col items-center gap-4">
          <Button
            type="button"
            variant="primary"
            className="w-64"
            disabled={otp.length < 6}
            onClick={handleVerification}
          >
            Verify and Proceed
          </Button>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="flex flex-col items-center rounded-lg bg-muted px-2.5 py-1.5">
                <span className="text-lg font-bold text-primary">
                  {String(countdown.minutes).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground">Min</span>
              </div>
              <span className="text-lg font-bold text-muted-foreground/60">:</span>
              <div className="flex flex-col items-center rounded-lg bg-muted px-2.5 py-1.5">
                <span className="text-lg font-bold text-primary">
                  {String(countdown.seconds).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground">Sec</span>
              </div>
            </div>
          </div>

          <Typography variant="caption" color="muted">
            Didn&apos;t receive the code?
          </Typography>

          <Button
            size="md"
            type="button"
            variant="secondary"
            disabled={countdown.isRunning}
            onClick={countdown.restart}
          >
            <Icon
              icon={ArrowsClockwise}
              size="sm"
              color="inherit"
              className="text-primary"
            />
            Resend Email
          </Button>
        </div>
        <NeedHelpCard />
      </div>
    </SecureAuthLayout>
  );
}

PhoneOtpVerificationPage.displayName = "PhoneOtpVerificationPage";

export { PhoneOtpVerificationPage };
