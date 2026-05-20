"use client";

import Link from "next/link";
import { useActionState } from "react";

import { signUpAction, type AuthFormState } from "@/lib/auth-actions";
import { SubmitButton } from "@/components/auth/SubmitButton";

const initialState: AuthFormState = {};

export function SignUpForm() {
  const [state, formAction] = useActionState(signUpAction, initialState);

  return (
    <form action={formAction} className="auth-card">
      <div>
        <p className="eyebrow">Create your private space</p>
        <h1>Sign up</h1>
        <p className="muted">
          Start with a simple account. Partner pairing and shared drawing come
          next.
        </p>
      </div>

      {state.error ? <p className="form-error">{state.error}</p> : null}

      <label className="field">
        <span>Name</span>
        <input
          autoComplete="name"
          name="name"
          placeholder="Alex"
          required
          type="text"
        />
        {state.fieldErrors?.name?.map((message) => (
          <small key={message}>{message}</small>
        ))}
      </label>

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
          autoComplete="new-password"
          minLength={8}
          name="password"
          placeholder="At least 8 characters"
          required
          type="password"
        />
        {state.fieldErrors?.password?.map((message) => (
          <small key={message}>{message}</small>
        ))}
      </label>

      <SubmitButton pendingLabel="Creating account...">Create account</SubmitButton>

      <p className="auth-switch">
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </form>
  );
}
