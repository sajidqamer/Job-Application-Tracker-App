/**
 * Sign-up — Stage 4, Phase 4.1b (restored 2026-12-03, user decision).
 *
 * Mock sign-up mirroring the sign-in pattern: name, email, password with
 * visibility toggle, and confirmation. Submit signs in the mock session
 * with the entered name/email and enters the tabs.
 */
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Lock, Mail, User } from "lucide-react-native";
import { colors, space, typography } from "@/theme";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui";
import { TextField } from "@/components/ui/text-input";
import { PasswordInput } from "@/components/ui/password-input";
import { useMockSession } from "@/features/auth";

const signUpSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required").email("Enter a valid email address"),
    password: z.string().min(1, "Password is required"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export default function SignUpScreen() {
  const router = useRouter();
  const { signIn } = useMockSession();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    signIn({ name: values.name, email: values.email });
    router.replace("/home");
  });

  return (
    <AuthShell title="Create account" subtitle="Start tracking every opportunity in one place.">
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <TextField
            label="Full Name"
            leadingIcon={User}
            placeholder="Your name"
            autoComplete="name"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <TextField
            label="Email"
            leadingIcon={Mail}
            placeholder="you@example.com"
            autoComplete="email"
            keyboardType="email-address"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Password"
            leadingIcon={Lock}
            placeholder="Choose a password"
            autoComplete="new-password"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Confirm Password"
            leadingIcon={Lock}
            placeholder="Repeat the password"
            autoComplete="new-password"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      <Button
        variant="primary"
        fullWidth
        label="Sign Up"
        onPress={onSubmit}
        loading={isSubmitting}
      />
      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <Button variant="ghost" label="Sign In" onPress={() => router.back()} />
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space.xs,
    marginTop: space.xs,
  },
  footerText: {
    ...typography.body,
    color: colors.text.secondary,
  },
});
