/**
 * Sign-in — Stage 4, Phase 4.1 (specs/roadmap.md Phase 4.1).
 *
 * Mock sign-in: email/password with RHF + Zod validation, visibility
 * toggle, and a submit that signs in the mock session (Phase 4.2) and
 * enters the tabs. Sign-in only — sign-up / forgot-password / social
 * sign-in were cut by the roadmap scope reduction (2026-12-03).
 */
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Lock, Mail } from "lucide-react-native";
import { colors, radii, space, typography } from "@/theme";
import { Screen } from "@/components/layout";
import { Button } from "@/components/ui";
import { TextField } from "@/components/ui/text-input";
import { PasswordInput } from "@/components/ui/password-input";
import { useMockSession } from "@/features/auth";

const signInSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export default function SignInScreen() {
  const router = useRouter();
  const { signIn } = useMockSession();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async () => {
    signIn();
    router.replace("/home");
  });

  return (
    <Screen keyboardAvoiding>
      <View style={styles.screen}>
        <View style={styles.hero}>
          <View style={styles.logoBubble}>
            <Text style={styles.logoText}>JT</Text>
          </View>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>
            Sign in to keep your job search organized and on track.
          </Text>
        </View>

        <View style={styles.form}>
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
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: "center",
  },
  hero: {
    alignItems: "center",
    gap: space.sm,
    marginBottom: space.xxl,
  },
  logoBubble: {
    width: 72,
    height: 72,
    borderRadius: radii.xl,
    backgroundColor: colors.primary.light,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: space.sm,
  },
  logoText: {
    ...typography.displayHeading,
    color: colors.primary.default,
  },
  title: {
    ...typography.pageTitle,
    color: colors.text.primary,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: "center",
  },
  form: {
    gap: space.md,
  },
});
