"use client";

import Link from "next/link";
import { useActionState } from "react";

import { SubmitButton } from "@/components/auth/SubmitButton";
import { loginAction, type AuthFormState } from "@/lib/auth-actions";

const initialState: AuthFormState = {};

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="auth-card">
      <div>
        <p className="eyebrow">Welcome back</p>
        <h1>Log in</h1>
        <p className="muted">
          Use your email and password to open your private couples workspace.
        </p>
      </div>

      {state.error ? <p className="form-error">{state.error}</p> : null}

      <label className="field">
        <span>Email</span>
        <input
          autoComplete="email"
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
        {state.fieldErrors?.email?.map((message) => (
          <small key={message}>{message}</small>
        ))}
      </label>

      <label className="field">
        <span>Password</span>
        <input
          autoComplete="current-password"
          name="password"
          placeholder="Your password"
          required
          type="password"
        />
        {state.fieldErrors?.password?.map((message) => (
          <small key={message}>{message}</small>
        ))}
      </label>

      <SubmitButton pendingLabel="Logging in...">Log in</SubmitButton>

      <p className="auth-switch">
        Need an account? <Link href="/signup">Sign up</Link>
      </p>
    </form>
  );
}
