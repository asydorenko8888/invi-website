"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

type FormDataShape = {
  name: string;
  company: string;
  email: string;
  phone: string;
  pickupLocation: string;
  deliveryLocation: string;
  freightType: string;
  approximateWeight: string;
  preferredPickupDate: string;
  message: string;
};

const initial: FormDataShape = {
  name: "",
  company: "",
  email: "",
  phone: "",
  pickupLocation: "",
  deliveryLocation: "",
  freightType: "",
  approximateWeight: "",
  preferredPickupDate: "",
  message: "",
};

function validate(data: FormDataShape) {
  const errors: Partial<Record<keyof FormDataShape, string>> = {};
  if (!data.name.trim()) errors.name = "Name is required.";
  if (!data.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  if (!data.phone.trim()) errors.phone = "Phone is required.";
  return errors;
}

export function ContactForm() {
  const [data, setData] = useState<FormDataShape>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormDataShape, string>>>({});
  const [state, setState] = useState<FormState>("idle");
  const [serverMessage, setServerMessage] = useState("");

  function update<K extends keyof FormDataShape>(key: K, value: FormDataShape[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setState("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !json.ok) {
        setState("error");
        setServerMessage(
          json.message ||
            "We could not submit your request. Please call or email us directly."
        );
        return;
      }

      setState("success");
      setServerMessage(
        json.message ||
          "Thank you. Your quote request was received. We will follow up shortly."
      );
      setData(initial);
    } catch {
      setState("error");
      setServerMessage(
        "Network error. Please try again or contact us by phone or email."
      );
    }
  }

  const fieldClass = "contact-form__field";

  return (
    <form onSubmit={onSubmit} noValidate className="contact-form">
      <div className="contact-form__grid">
        <Field label="Name *" error={errors.name} htmlFor="name">
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={fieldClass}
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
        </Field>
        <Field label="Company" htmlFor="company">
          <input
            id="company"
            name="company"
            autoComplete="organization"
            className={fieldClass}
            value={data.company}
            onChange={(e) => update("company", e.target.value)}
          />
        </Field>
        <Field label="Email *" error={errors.email} htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            required
          />
        </Field>
        <Field label="Phone *" error={errors.phone} htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
          />
        </Field>
        <Field label="Pickup Location" htmlFor="pickupLocation">
          <input
            id="pickupLocation"
            name="pickupLocation"
            className={fieldClass}
            value={data.pickupLocation}
            onChange={(e) => update("pickupLocation", e.target.value)}
          />
        </Field>
        <Field label="Delivery Location" htmlFor="deliveryLocation">
          <input
            id="deliveryLocation"
            name="deliveryLocation"
            className={fieldClass}
            value={data.deliveryLocation}
            onChange={(e) => update("deliveryLocation", e.target.value)}
          />
        </Field>
        <Field label="Freight Type" htmlFor="freightType">
          <input
            id="freightType"
            name="freightType"
            className={fieldClass}
            placeholder="Steel, pipe, building materials, equipment…"
            value={data.freightType}
            onChange={(e) => update("freightType", e.target.value)}
          />
        </Field>
        <Field label="Approximate Weight" htmlFor="approximateWeight">
          <input
            id="approximateWeight"
            name="approximateWeight"
            className={fieldClass}
            value={data.approximateWeight}
            onChange={(e) => update("approximateWeight", e.target.value)}
          />
        </Field>
        <Field label="Preferred Pickup Date" htmlFor="preferredPickupDate">
          <input
            id="preferredPickupDate"
            name="preferredPickupDate"
            type="date"
            className={fieldClass}
            value={data.preferredPickupDate}
            onChange={(e) => update("preferredPickupDate", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Message / Load Details" htmlFor="message" className="contact-form__full">
        <textarea
          id="message"
          name="message"
          className={`${fieldClass} contact-form__textarea`}
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </Field>

      {state === "success" ? (
        <p
          className="contact-form__notice contact-form__notice--success"
          role="status"
        >
          {serverMessage}
        </p>
      ) : null}

      {state === "error" ? (
        <p
          className="contact-form__notice contact-form__notice--error"
          role="alert"
        >
          {serverMessage}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn btn-primary contact-form__submit"
        disabled={state === "submitting"}
      >
        {state === "submitting" ? "Sending…" : "Request a Quote"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="contact-form__label">
        {label}
      </label>
      {children}
      {error ? (
        <p className="contact-form__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
