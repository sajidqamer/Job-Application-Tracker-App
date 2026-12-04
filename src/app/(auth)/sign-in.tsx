/**
 * Sign-in — Stage 4, Phase 4.1 (specs/roadmap.md Phase 4.1).
 *
 * Email/password sign-in with RHF + Zod validation and a visibility
 * toggle. Phase 8.3: the submit now authenticates against the auth Neon
 * Function through the real session hook; markup and visuals are
 * unchanged from the Stage 4 mock apart from an error line that only
 * renders on an auth failure. Cross-linked with sign-up (Phase 4.1b).
 */
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Lock, Mail } from "lucide-react-native";
import { colors, space, typography } from "@/theme";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui";
import { TextField } from "@/components/ui/text-input";
import { PasswordInput } from "@/components/ui/password-input";
import { useSession } from "@/features/auth";

const signInSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export default function SignInScreen() {
  const router = useRouter();
  const { signIn } = useSession();
  const [authError, setAuthError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setAuthError(null);
    const result = await signIn({ email: values.email, password: values.password });
    if (!result.ok) {
      setAuthError(result.message);
      return;
    }
    router.replace("/home");
  });

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to keep your job search organized and on track."
    >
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
            placeholder="Your password"
            autoComplete="password"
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
        label="Sign In"
        onPress={onSubmit}
        loading={isSubmitting}
      />
      {authError ? <Text style={styles.authError}>{authError}</Text> : null}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Don&apos;t have an account?</Text>
        <Button variant="ghost" label="Sign Up" onPress={() => router.push("/sign-up")} />
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  authError: {
    ...typography.caption,
    color: colors.destructive.text,
    textAlign: "center",
  },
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
