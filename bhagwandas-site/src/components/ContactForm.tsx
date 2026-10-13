"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactEmail, contactMailto, contactSchema, projectTypes, type ContactValues } from "@/lib/contactSchema";
import styles from "./ContactForm.module.css";

const subscribe = () => () => {};
const initialValues: ContactValues = { name: "", email: "", projectType: "General construction", location: "", message: "", website: "" };
const visibleFields = ["name", "email", "projectType", "location", "message"] as const;
type Notice = { kind: "success" } | { kind: "error"; message: string; mailto: string } | null;

export default function ContactForm() {
  const formId = useId();
  const helpId = `${formId}-help`;
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [notice, setNotice] = useState<Notice>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const submissionRef = useRef<{ values: string; id: string } | null>(null);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema), defaultValues: initialValues, mode: "onSubmit", reValidateMode: "onChange",
  });

  useEffect(() => () => controllerRef.current?.abort(), []);

  const errorId = (field: keyof ContactValues) => `${formId}-${field}-error`;
  const fieldAttributes = (field: keyof ContactValues) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorId(field) : undefined,
  });
  const errorMessage = (field: keyof ContactValues) => errors[field]?.message
    ? <p id={errorId(field)} className={styles.error} role="alert">{errors[field]?.message}</p>
    : null;
  const inputClass = (field: keyof ContactValues) => `form-input${errors[field] ? ` ${styles.invalid}` : ""}`;

  const submitEnquiry = async (values: ContactValues) => {
    if (controllerRef.current) return;
    setNotice(null);
    const controller = new AbortController();
    controllerRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 12000);
    const fallback = (message: string) => setNotice({ kind: "error", message, mailto: contactMailto(values) });

    try {
      const fingerprint = JSON.stringify(values);
      // Reuse the reference after a timeout so retrying does not send a duplicate.
      if (submissionRef.current?.values !== fingerprint) submissionRef.current = { values: fingerprint, id: crypto.randomUUID() };
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, submissionId: submissionRef.current.id }), signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true) {
        reset(initialValues);
        submissionRef.current = null;
        setNotice({ kind: "success" });
      } else if (response.status === 400 && result?.code === "VALIDATION_ERROR") {
        let first = true;
        for (const field of visibleFields) {
          const message = result.fieldErrors?.[field]?.[0];
          if (typeof message === "string") {
            setError(field, { type: "server", message }, { shouldFocus: first });
            first = false;
          }
        }
        if (first) fallback("Your enquiry could not be submitted. Please try again or send it by email.");
      } else {
        fallback(response.status === 429
          ? "Please wait a few minutes before trying again. Your enquiry has not been sent."
          : "Online sending is unavailable right now. Your enquiry has not been sent.");
      }
    } catch {
      if (controllerRef.current === controller) fallback("We could not confirm your submission. You can retry, or send the enquiry from your email app.");
    } finally {
      clearTimeout(timeout);
      if (controllerRef.current === controller) controllerRef.current = null;
    }
  };

  return (
    <form className="contact-form" action={`mailto:${contactEmail}`} method="post" encType="text/plain" noValidate onSubmit={(event) => { void handleSubmit(submitEnquiry)(event); }} aria-describedby={helpId} aria-busy={isSubmitting}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`${formId}-name`}>Your name (required)</label>
          <input className={inputClass("name")} id={`${formId}-name`} type="text" autoComplete="name" maxLength={100} required {...register("name")} {...fieldAttributes("name")} />
          {errorMessage("name")}
        </div>
        <div className="form-field">
          <label htmlFor={`${formId}-email`}>Email address (required)</label>
          <input className={inputClass("email")} id={`${formId}-email`} type="email" autoComplete="email" maxLength={254} required {...register("email")} {...fieldAttributes("email")} />
          {errorMessage("email")}
        </div>
        <div className="form-field">
          <label htmlFor={`${formId}-type`}>Project type</label>
          <select className={inputClass("projectType")} id={`${formId}-type`} {...register("projectType")} {...fieldAttributes("projectType")}>
            {projectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
          {errorMessage("projectType")}
        </div>
        <div className="form-field">
          <label htmlFor={`${formId}-location`}>Project location (optional)</label>
          <input className={inputClass("location")} id={`${formId}-location`} type="text" autoComplete="off" placeholder="City or area" maxLength={150} {...register("location")} {...fieldAttributes("location")} />
          {errorMessage("location")}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor={`${formId}-message`}>Tell us about your project (required)</label>
        <textarea className={inputClass("message")} id={`${formId}-message`} rows={5} maxLength={1200} placeholder="Share the work you need, your timeline and any other useful details." required {...register("message")} {...fieldAttributes("message")} />
        {errorMessage("message")}
      </div>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field empty</label>
        <input id={`${formId}-website`} tabIndex={-1} autoComplete="off" maxLength={200} {...register("website")} />
      </div>
      <button className={`button button-primary ${styles.submit}`} type="submit" disabled={!hydrated || isSubmitting}>
        {isSubmitting ? <>Submitting enquiry <span className={styles.spinner} aria-hidden="true" /></> : <>Send enquiry <span aria-hidden="true">↗</span></>}
      </button>
      <p className="form-help" id={helpId}>
        If online sending is unavailable, you can open an email draft instead.
        {" "}You can also email us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
      <div role="status" aria-live="polite" aria-atomic="true">
        {notice?.kind === "success" && <div className={`${styles.notice} ${styles.toast}`}><span aria-hidden="true">✓</span><p>Thank you. Your enquiry has been submitted.</p><button className={styles.dismiss} type="button" aria-label="Dismiss confirmation" onClick={() => setNotice(null)}>×</button></div>}
      </div>
      {notice?.kind === "error" && <div className={styles.notice} role="alert"><p>{notice.message}</p><a href={notice.mailto}>Open enquiry email <span aria-hidden="true">↗</span></a><p className="form-help">This opens a draft in your email app. Review it and press Send to contact us.</p></div>}
    </form>
  );
}
