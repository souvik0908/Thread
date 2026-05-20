import { redirect } from "next/navigation";

import { SignUpForm } from "@/components/auth/SignUpForm";
import { getCurrentUser } from "@/lib/session";

export default async function SignUpPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="auth-shell">
      <SignUpForm />
    </main>
  );
}
