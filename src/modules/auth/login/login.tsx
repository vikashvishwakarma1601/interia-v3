"use client";

import { useState } from "react";

import { Eye, EyeSlash, Phone, User } from "@phosphor-icons/react";
import { AxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, FormProvider } from "react-hook-form";
import { toast } from "sonner";

import { SignIn } from "@/lib/AuthSession";
import { persistSessionTokens } from "@/lib/SessionTokens";
import { SIGN_DEFAULT_VALUES } from "@/modules/auth/constants";
import { LoginLeftPanel } from "@/modules/auth/login/LeftPanel";
import { SIGN_SCHEMA } from "@/modules/auth/schemas";
import { GoogleIcon } from "@/modules/auth/shared/GoogleIcon";

import { AuthLayout } from "@/components/shared/auth-layout/AuthLayout";
import { DividerWithText } from "@/components/shared/divider-with-text/DividerWithText";
import { Icon } from "@/components/shared/icon/icon";
import { SocialButton } from "@/components/shared/social-button/SocialButton";
import { Button, Input, Checkbox, Typography } from "@/components/ui";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { useAuth } from "@/hooks/useAuth";
import { useZodForm } from "@/hooks/useZodForm";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const { setUser } = useAuth();

  const form = useZodForm(SIGN_SCHEMA, {
    defaultValues: SIGN_DEFAULT_VALUES,
  });

  const { control, handleSubmit } = form;

  const onSubmit = async (body: { email: string; password: string }) => {
    try {
      const result = await SignIn(body);
      if (result.status == 200) {
        router.replace(`/`);
        setUser(
          {
            id: "1234",
            email: body.email,
            name: "John Doe",
          },
          "homeowner",
        );
        persistSessionTokens(result.data.accessToken, result.data.refreshToken);
      }
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(
          err.response?.data?.message ||
            "Sign in failed. Please try again in few minute.",
        );
      }
    }
  };

  return (
    <AuthLayout leftPanel={<LoginLeftPanel />}>
      <div className="flex w-full max-w-md flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Typography variant="headline2" color="default">
            Welcome back
          </Typography>
          <Typography variant="body" color="muted">
            Please enter your details to sign in to your account.
          </Typography>
        </div>

        <div className="flex flex-col gap-3">
          <SocialButton icon={<GoogleIcon />}>
            Continue with Google
          </SocialButton>
          <SocialButton
            icon={
              <Icon
                icon={Phone}
                size="md"
                color="inherit"
                className="text-foreground"
              />
            }
          >
            Sign in with Phone
          </SocialButton>
        </div>

        <DividerWithText text="Or continue with email" />

        <FormProvider {...form}>
          <div className="flex flex-col gap-5">
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    <Typography variant="bodySmall" as="label" color="default">
                      Email address
                      <span aria-hidden className="pl-1 text-destructive">
                        *
                      </span>
                    </Typography>
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="alex@example.com"
                    leftElement={<Icon icon={User} size="md" color="inherit" />}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="flex flex-col gap-2">
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      <div className="w-full flex items-center justify-between px-1">
                        <Typography
                          variant="bodySmall"
                          as="label"
                          color="default"
                        >
                          Password
                          <span aria-hidden className="pl-1 text-destructive">
                            *
                          </span>
                        </Typography>
                        <Link
                          href="/auth/forgot-password"
                          className="text-sm font-semibold text-primary hover:underline"
                        >
                          Forgot password?
                        </Link>
                      </div>
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      rightElement={
                        <button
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

            <Controller
              name="rememberMe"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Checkbox
                    id={field.name}
                    label="Remember me for 30 days"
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
              Sign in to Interia
            </Button>
          </div>
        </FormProvider>

        <div className="flex items-center justify-center gap-1">
          <Typography variant="bodySmall" color="muted">
            Don&apos;t have an account?
          </Typography>
          <Link
            href="/auth/create-account"
            className="text-sm font-bold text-primary hover:underline"
          >
            Start your free trial
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6">
          <Link
            href="/privacy-policy"
            className="text-xs text-muted-foreground hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="text-xs text-muted-foreground hover:underline"
          >
            Terms of Service
          </Link>
          <Link
            href="/contact-support"
            className="text-xs text-muted-foreground hover:underline"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}

Login.displayName = "Login";
