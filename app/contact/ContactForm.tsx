"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitContact, type ContactState } from "./actions";
import { CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";

const initialState: ContactState = { ok: false };

export function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState);

  if (state.ok) {
    return (
      <div className="rounded-2xl border border-success/20 bg-success/5 p-8 shadow-card" role="status" aria-live="polite">
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-success/10 text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-primary">Request received.</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {state.message ?? "Thanks — we got your request. We'll call you back shortly."}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Need it now? Call us directly at the number above.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-border bg-white p-7 shadow-card sm:p-8"
      noValidate
    >
      {/* Honeypot — hidden from real users, visible to bots */}
      <div className="hidden" aria-hidden>
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.message && !state.ok && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden />
          <p>{state.message}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" required error={state.errors?.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="input"
            placeholder="Jane Doe"
          />
        </Field>

        <Field id="phone" label="Phone" required error={state.errors?.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className="input tabular"
            placeholder="(909) 555-0100"
          />
        </Field>

        <Field id="email" label="Email" helper="Optional" error={state.errors?.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className="input"
            placeholder="you@example.com"
          />
        </Field>

        <Field id="city" label="City" required error={state.errors?.city}>
          <input
            id="city"
            name="city"
            type="text"
            autoComplete="address-level2"
            required
            className="input"
            placeholder="San Bernardino"
          />
        </Field>

        <div className="sm:col-span-2">
          <Field id="service" label="What do you need?" required error={state.errors?.service}>
            <select id="service" name="service" required className="input" defaultValue="ac-repair">
              <option value="ac-repair">AC repair</option>
              <option value="ac-install">AC installation / replacement</option>
              <option value="heating-repair">Heating / furnace repair</option>
              <option value="heating-install">Heating / furnace installation</option>
              <option value="maintenance">Tune-up / maintenance</option>
              <option value="mobile-home">Mobile home HVAC</option>
              <option value="other">Other</option>
            </select>
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field
            id="issue"
            label="Tell us about the issue"
            required
            helper="The more detail, the faster we can help"
            error={state.errors?.issue}
          >
            <textarea
              id="issue"
              name="issue"
              rows={4}
              required
              className="input"
              placeholder="AC stopped cooling Tuesday night. Outdoor unit is humming but the fan isn't spinning..."
            />
          </Field>
        </div>
      </div>

      <SubmitButton />

      <p className="mt-4 text-xs text-muted-foreground">
        By submitting, you agree to be contacted about your service request. We don&apos;t sell or share your information.
      </p>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--color-border);
          background: white;
          padding: 0.75rem 0.875rem;
          font-size: 0.95rem;
          color: var(--color-foreground);
          transition: border-color 150ms, box-shadow 150ms;
        }
        .input::placeholder { color: #94A3B8; }
        .input:focus { outline: none; border-color: var(--color-accent); box-shadow: 0 0 0 3px rgb(3 105 161 / 0.18); }
      `}</style>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  helper,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  helper?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between">
        <span className="text-sm font-semibold text-primary">
          {label}
          {required && <span className="ml-1 text-destructive">*</span>}
        </span>
        {helper && !error && <span className="text-xs text-muted-foreground">{helper}</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive" role="alert">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary mt-6 w-full sm:w-auto sm:px-7 text-base">
      {pending ? "Sending..." : "Send request"}
      {!pending && <ArrowRight className="h-4 w-4" aria-hidden />}
    </button>
  );
}
