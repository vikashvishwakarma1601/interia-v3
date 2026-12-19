"use client";

import * as React from "react";

import { Eye, EyeSlash, User, Envelope, Lock } from "@/icons/phosphor";
import Link from "next/link";

import { GoogleIcon } from "@/icons/GoogleIcon";
import { CreateAccountLeftPanel } from "@/modules/designer/onboarding/steps/CreateAccountLeftPanel";
import { DESIGNER_ONBOARDING_TOTAL_STEPS } from "@/modules/designer/onboarding/constants";
import type { StepProps } from "@/modules/designer/onboarding/types";

import { AuthLayout } from "@/components/shared/auth-layout/AuthLayout";
import { DividerWithText } from "@/components/shared/divider-with-text/DividerWithText";
import { Icon } from "@/icons/Icon";
import { ProfilePhotoUpload } from "@/components/shared/profile-photo-upload/ProfilePhotoUpload";
import { SocialButton } from "@/components/shared/social-button/SocialButton";
import { StepProgress } from "@/components/shared/step-progress/StepProgress";
import { Button, Input, Checkbox, Typography } from "@/components/ui";

export function CreateAccountStep({ onNext }: StepProps) {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <AuthLayout leftPanel={<CreateAccountLeftPanel />}>
      <div className="flex w-full max-w-md flex-col gap-6">
        <StepProgress
          currentStep={1}
          totalSteps={DESIGNER_ONBOARDING_TOTAL_STEPS}
          label="Step 1 of 6"
          className="pb-2"
        />

        <div className="flex flex-col gap-2">
          <Typography variant="headline2" color="default">
            Create your account
          </Typography>
          <Typography variant="body" color="muted">
            Start your journey as an Interia Designer today.
          </Typography>
        </div>

        <ProfilePhotoUpload />

        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input
            label="Full Name"
            placeholder="Alex Rivera"
            leftElement={<Icon icon={User} size="md" color="inherit" />}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="alex@example.com"
            leftElement={<Icon icon={Envelope} size="md" color="inherit" />}
          />
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            leftElement={<Icon icon={Lock} size="md" color="inherit" />}
            rightElement={
              <Button
                variant="plain"
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="cursor-pointer text-muted-foreground hover:text-muted-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <Icon
                  icon={showPassword ? EyeSlash : Eye}
                  size="md"
                  color="inherit"
                />
              </Button>
            }
          />

          <Checkbox>
            I agree to the{" "}
            <Link href="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            .
          </Checkbox>

          <Button type="button" variant="primary" fullWidth onClick={onNext}>
            Continue to Step 2
          </Button>

          <DividerWithText text="OR SIGN UP WITH" />

          <SocialButton icon={<GoogleIcon />}>Sign up with Google</SocialButton>
        </form>

        <div className="flex items-center justify-center gap-1 pt-2">
          <Typography variant="bodySmall" color="muted">
            Already have an account?
          </Typography>
          <Link
            href="/auth/login"
            className="text-sm font-bold text-primary hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
