"use client";

import { useState } from "react";

import { AxiosError } from "axios";
import { Eye, EyeOff, Mail, User, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, FormProvider } from "react-hook-form";
import { toast } from "sonner";

import { SignUp } from "@/lib/AuthSession";
import { CREATE_ACC_DEFAULT_VALUES } from "@/modules/auth/constants";
import { CreateAccountLeftPanel } from "@/modules/auth/createAccount/LeftPanel";
import { CREATE_ACCOUNT_SCHEMA } from "@/modules/auth/schemas";
import { GoogleIcon } from "@/modules/auth/shared/GoogleIcon";

import { AuthLayout } from "@/components/shared/auth-layout/AuthLayout";
import { DividerWithText } from "@/components/shared/divider-with-text/DividerWithText";
import { Icon } from "@/components/shared/icon/icon";
import { SocialButton } from "@/components/shared/social-button/SocialButton";
import { Button, Input, Checkbox, Typography } from "@/components/ui";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { useZodForm } from "@/hooks/useZodForm";

export default function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const form = useZodForm(CREATE_ACCOUNT_SCHEMA, {
    defaultValues: CREATE_ACC_DEFAULT_VALUES,
  });

  const { control, handleSubmit } = form;

  const onSubmit = async (body: {
    email: string;
    password: string;
    name: string;
    acceptTerms: boolean;
  }) => {
    try {
      const result = await SignUp(body);
      if (result.status == 201) {
        router.replace(
          `/auth/verify-otp?email=${encodeURIComponent(body.email)}`,
        );
      }
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(
          err.response?.data?.message ??
            "Sign up failed. Please try again in few minute.",
        );
      }
    }
  };

  return (
    <AuthLayout leftPanel={<CreateAccountLeftPanel />}>
      <div className="flex w-full max-w-md flex-col gap-6">
        <div className="flex flex-col gap-2 pb-4">
          <Typography variant="headline2" color="default">
            Create an account
          </Typography>
          <Typography variant="body" color="muted">
            Join our community and start your design journey today.
          </Typography>
        </div>

        <FormProvider {...form}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        <Typography
                          variant="bodySmallBold"
                          as="label"
                          color="default"
                        >
                          Full Name
                          <span aria-hidden className="pl-1 text-destructive">
                            *
                          </span>
                        </Typography>
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        placeholder="John Doe"
                        leftElement={
                          <Icon icon={User} size="md" color="inherit" />
                        }
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              <div className="flex flex-col gap-1">
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        <Typography
                          variant="bodySmallBold"
                          as="label"
                          color="default"
                        >
                          Email Address
                          <span aria-hidden className="pl-1 text-destructive">
                            *
                          </span>
                        </Typography>
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type="email"
                        placeholder="john@example.com"
                        leftElement={
                          <Icon icon={Mail} size="md" color="inherit" />
                        }
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              <div className="flex flex-col gap-1">
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        <Typography
                          variant="bodySmallBold"
                          as="label"
                          color="default"
                        >
                          Password
                          <span aria-hidden className="pl-1 text-destructive">
                            *
                          </span>
                        </Typography>
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        leftElement={
                          <Icon icon={Lock} size="md" color="inherit" />
                        }
                        rightElement={
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="flex items-center cursor-pointer text-muted-foreground hover:text-muted-foreground"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            <Icon
                              icon={showPassword ? EyeOff : Eye}
                              size="md"
                              color="inherit"
                            />
                          </button>
                        }
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>
            </div>

            <Controller
              name="acceptTerms"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Checkbox
                    id={field.name}
                    label="By creating an account, you agree to the Terms of Service and Privacy Policy."
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              onClick={handleSubmit(onSubmit)}
            >
              Create Account
            </Button>

            <Link href="/designer/onboarding">
              <Button
                type="button"
                variant="outline"
                fullWidth
                className="h-14 shrink-0 rounded-xl border-primary/20"
              >
                Join as a Designer
              </Button>
            </Link>

            <DividerWithText text="or sign up with" />

            <SocialButton icon={<GoogleIcon />}>
              Sign up with Google
            </SocialButton>
          </div>
        </FormProvider>

        <div className="flex items-center justify-center gap-1 pt-2">
          <Typography variant="bodySmall" color="muted">
            Already have an account?
          </Typography>
          <a
            href="/auth/login"
            className="text-sm font-bold text-primary hover:underline"
          >
            Sign in
          </a>
        </div>
      </div>
    </AuthLayout>
  );
}

CreateAccount.displayName = "CreateAccountPage";
