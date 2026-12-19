"use client";

import * as React from "react";

import { Eye, EyeSlash, LockKey, Check, X } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { SecureAuthLayout } from "@/components/shared/secure-auth-layout/SecureAuthLayout";
import { Button, Input, Typography } from "@/components/ui";

interface PasswordRequirement {
  label: string;
  met: boolean;
}

function getPasswordRequirements(password: string): PasswordRequirement[] {
  return [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "One uppercase letter", met: /[A-Z]/.test(password) },
    { label: "One lowercase letter", met: /[a-z]/.test(password) },
    { label: "One number", met: /\d/.test(password) },
    { label: "One special character", met: /[^A-Za-z0-9]/.test(password) },
  ];
}

function PasswordRequirementItem({ label, met }: PasswordRequirement) {
  return (
    <div className="flex items-center gap-2">
      <Icon
        icon={met ? Check : X}
        size="xs"
        color="inherit"
        className={cn(met ? "text-success" : "text-muted-foreground/60")}
      />
      <Typography variant="caption" color={met ? "success" : "muted"}>
        {label}
      </Typography>
    </div>
  );
}

function SetNewPasswordPage() {
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const requirements = getPasswordRequirements(password);

  return (
    <SecureAuthLayout onBack={() => window.history.back()}>
      <div className="flex w-full max-w-sm flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">
            <Icon
              icon={LockKey}
              size="xl"
              color="inherit"
              className="text-primary"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Typography variant="headline3" color="default">
              Set new password
            </Typography>
            <Typography variant="body" color="muted">
              Your new password must be different from previously used
              passwords.
            </Typography>
          </div>
        </div>

        <form className="flex w-full flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Typography variant="bodySmallBold" as="label" color="default">
                New Password
              </Typography>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                rightElement={
                  <Button
                    variant="plain"
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="cursor-pointer text-muted-foreground hover:text-muted-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <Icon
                      icon={showPassword ? EyeSlash : Eye}
                      size="md"
                      color="inherit"
                    />
                  </Button>
                }
                hint="Must be at least 8 characters."
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Typography variant="bodySmallBold" as="label" color="default">
                Confirm Password
              </Typography>
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                rightElement={
                  <Button
                    variant="plain"
                    type="button"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    className="cursor-pointer text-muted-foreground hover:text-muted-foreground"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    <Icon
                      icon={showConfirmPassword ? EyeSlash : Eye}
                      size="md"
                      color="inherit"
                    />
                  </Button>
                }
              />
            </div>
          </div>

          {password.length > 0 && (
            <div className="flex flex-col gap-2 rounded-lg bg-muted p-3">
              <Typography
                variant="caption"
                color="muted"
                className="font-semibold"
              >
                Password requirements
              </Typography>
              {requirements.map((req) => (
                <PasswordRequirementItem
                  key={req.label}
                  label={req.label}
                  met={req.met}
                />
              ))}
            </div>
          )}

          <Button type="submit" variant="primary" fullWidth>
            Reset password
          </Button>
        </form>
      </div>
    </SecureAuthLayout>
  );
}

SetNewPasswordPage.displayName = "SetNewPasswordPage";

export { SetNewPasswordPage };
