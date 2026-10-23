"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { siteConfig } from "@/config/site.config";
import { buildWhatsappUrl, contactEmail, contactMailto, createContactSchema, projectTypeLabel, projectTypes, type ContactValues, type ProjectType } from "@/lib/contactSchema";
import { contactFailureReason, matchesSubmittedContactDraft } from "@/lib/contactSubmission";
import { useSiteSettings } from "./SiteSettings";
import styles from "./ContactForm.module.css";

const subscribe = () => () => {};
const emptyValues: ContactValues = { name: "", phone: "", email: "", projectType: "General construction", estimatedArea: "", budget: "", location: "", message: "", website: "" };
const visibleFields = ["name", "phone", "email", "projectType", "estimatedArea", "budget", "location", "message"] as const;
type Notice = { kind: "success" } | { kind: "error"; reason: "unavailable" | "limited" | "unconfirmed" | "invalid" } | null;

const copy = {
  en: {
    name: "Your name", phone: "Phone number", email: "Email address", required: "required", optional: "optional",
    projectType: "What are you planning?", estimatedArea: "Estimated area", areaHint: "e.g. 2,000 sq. ft.", budget: "Estimated budget", budgetHint: "A range is fine",
    location: "Project location", locationHint: "City or area", message: "Tell us about your project", messageHint: "What would you like to build? Include your timeline and any useful details.",
    leaveEmpty: "Leave this field empty", submit: "Send enquiry", submitting: "Submitting enquiry", whatsapp: "Continue on WhatsApp",
    whatsappUnset: "WhatsApp enquiries will be available once a business number is added.", whatsappHint: "Opens WhatsApp with your draft. Review it and press Send there.",
    help: "If online sending is unavailable, you can open an email draft instead.", emailHelp: "You can also email us at", success: "Thank you. Your enquiry has been submitted.", dismiss: "Dismiss confirmation",
    openEmail: "Open enquiry email", emailDraft: "This opens a draft in your email app. Review it and press Send to contact us.",
    unavailable: "Online sending is unavailable right now. Please try again later or use your email app.", limited: "Please wait a few minutes before trying again.",
    unconfirmed: "We could not confirm your submission. You can retry, or send the enquiry from your email app.", invalid: "Your enquiry could not be submitted. Please check the fields or send it by email.",
    invalidField: "Please check this field and try again.",
  },
  hi: {
    name: "आपका नाम", phone: "फ़ोन नंबर", email: "ईमेल पता", required: "आवश्यक", optional: "वैकल्पिक",
    projectType: "आप क्या बनाना चाहते हैं?", estimatedArea: "अनुमानित क्षेत्रफल", areaHint: "जैसे 2,000 वर्ग फुट", budget: "अनुमानित बजट", budgetHint: "अनुमानित सीमा भी बता सकते हैं",
    location: "परियोजना का स्थान", locationHint: "शहर या क्षेत्र", message: "अपनी परियोजना के बारे में बताएँ", messageHint: "आप क्या बनाना चाहते हैं? समयसीमा और उपयोगी जानकारी साझा करें।",
    leaveEmpty: "इस फ़ील्ड को खाली छोड़ें", submit: "पूछताछ भेजें", submitting: "पूछताछ भेजी जा रही है", whatsapp: "WhatsApp पर आगे बढ़ें",
    whatsappUnset: "व्यावसायिक नंबर जोड़ने के बाद WhatsApp पर पूछताछ उपलब्ध होगी।", whatsappHint: "आपके ड्राफ़्ट के साथ WhatsApp खुलेगा। वहाँ उसे जाँचें और भेजें दबाएँ।",
    help: "ऑनलाइन भेजना उपलब्ध न हो तो ईमेल ड्राफ़्ट खोल सकते हैं।", emailHelp: "आप हमें इस पते पर भी ईमेल कर सकते हैं", success: "धन्यवाद। आपकी पूछताछ भेज दी गई है।", dismiss: "पुष्टि संदेश बंद करें",
    openEmail: "पूछताछ का ईमेल खोलें", emailDraft: "इससे आपके ईमेल ऐप में ड्राफ़्ट खुलेगा। उसे जाँचें और संपर्क करने के लिए भेजें दबाएँ।",
    unavailable: "अभी ऑनलाइन भेजना उपलब्ध नहीं है। कुछ देर बाद दोबारा कोशिश करें या अपने ईमेल ऐप का उपयोग करें।", limited: "दोबारा कोशिश करने से पहले कुछ मिनट रुकें।",
    unconfirmed: "पूछताछ भेजे जाने की पुष्टि नहीं हो सकी। दोबारा कोशिश करें या अपने ईमेल ऐप से भेजें।", invalid: "पूछताछ भेजी नहीं जा सकी। फ़ील्ड जाँचें या ईमेल से भेजें।",
    invalidField: "कृपया इस फ़ील्ड को जाँचें और दोबारा कोशिश करें।",
  },
} as const;

export default function ContactForm({ initialService = "General construction", serviceRequestId, onSuccess }: { initialService?: ProjectType; serviceRequestId?: string | number; onSuccess?: () => void }) {
  const formId = useId();
  const helpId = `${formId}-help`;
  const { language } = useSiteSettings();
  const text = copy[language];
  const schema = useMemo(() => createContactSchema(language), [language]);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [notice, setNotice] = useState<Notice>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const submissionRef = useRef<{ values: string; id: string } | null>(null);
  const initialValues = { ...emptyValues, projectType: initialService };
  const { register, handleSubmit, reset, getValues, setError, setValue, trigger, control, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(schema), defaultValues: initialValues, mode: "onSubmit", reValidateMode: "onChange",
  });
  const values = useWatch({ control });
  const draftValues: ContactValues = { ...emptyValues, ...values };
  const whatsappUrl = buildWhatsappUrl(siteConfig.contact.whatsappNumber, values, language);
  const previousLanguage = useRef(language);

  useEffect(() => () => { controllerRef.current?.abort(); controllerRef.current = null; }, []);
  useEffect(() => { setValue("projectType", initialService, { shouldValidate: false }); }, [initialService, serviceRequestId, setValue]);
  useEffect(() => {
    if (previousLanguage.current === language) return;
    previousLanguage.current = language;
    if (Object.keys(errors).length) void trigger();
  }, [language, errors, trigger]);

  const errorId = (field: keyof ContactValues) => `${formId}-${field}-error`;
  const fieldAttributes = (field: keyof ContactValues) => ({ "aria-invalid": errors[field] ? true : undefined, "aria-describedby": errors[field] ? errorId(field) : undefined });
  const errorMessage = (field: keyof ContactValues) => errors[field]?.message ? <p id={errorId(field)} className={styles.error} role="alert">{errors[field]?.message}</p> : null;
  const inputClass = (field: keyof ContactValues) => `form-input${errors[field] ? ` ${styles.invalid}` : ""}`;
  const optional = (label: string) => <>{label} <span className={styles.qualifier}>({text.optional})</span></>;

  const submitEnquiry = async (submitted: ContactValues) => {
    if (controllerRef.current) return;
    setNotice(null);
    const controller = new AbortController();
    controllerRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 12000);
    const fallback = (reason: Extract<Notice, { kind: "error" }>["reason"]) => setNotice({ kind: "error", reason });
    try {
      const fingerprint = JSON.stringify(submitted);
      // Reuse the reference after a timeout so retrying does not send a duplicate.
      if (submissionRef.current?.values !== fingerprint) submissionRef.current = { values: fingerprint, id: crypto.randomUUID() };
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...submitted, submissionId: submissionRef.current.id }), signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true) {
        if (matchesSubmittedContactDraft(getValues(), submitted)) reset({ ...emptyValues, projectType: submitted.projectType });
        submissionRef.current = null;
        setNotice({ kind: "success" });
        onSuccess?.();
      } else if (response.status === 400 && result?.code === "VALIDATION_ERROR") {
        let first = true;
        for (const field of visibleFields) {
          if (Array.isArray(result.fieldErrors?.[field]) && result.fieldErrors[field].length) {
            setError(field, { type: "server", message: text.invalidField }, { shouldFocus: first });
            first = false;
          }
        }
        if (first) fallback("invalid");
      } else fallback(contactFailureReason(response.status, result?.code));
    } catch {
      if (controllerRef.current === controller) fallback("unconfirmed");
    } finally {
      clearTimeout(timeout);
      if (controllerRef.current === controller) controllerRef.current = null;
    }
  };

  return (
    <form className={`contact-form ${styles.form}`} action={`mailto:${contactEmail}`} method="post" encType="text/plain" noValidate onSubmit={(event) => { void handleSubmit(submitEnquiry)(event); }} aria-describedby={helpId} aria-busy={isSubmitting}>
      <fieldset className={styles.services}>
        <legend>{text.projectType}</legend>
        <div className={styles.pills}>
          {projectTypes.map((type) => <label key={type} className={styles.pill}><input type="radio" value={type} {...register("projectType")} {...fieldAttributes("projectType")} /><span>{projectTypeLabel(type, language)}</span></label>)}
        </div>
        {errorMessage("projectType")}
      </fieldset>
      <div className="form-grid">
        <div className="form-field"><label htmlFor={`${formId}-name`}>{text.name} <span className={styles.qualifier}>({text.required})</span></label><input className={inputClass("name")} id={`${formId}-name`} type="text" autoComplete="name" maxLength={100} required {...register("name")} {...fieldAttributes("name")} />{errorMessage("name")}</div>
        <div className="form-field"><label htmlFor={`${formId}-phone`}>{text.phone} <span className={styles.qualifier}>({text.required})</span></label><input className={inputClass("phone")} id={`${formId}-phone`} type="tel" inputMode="tel" autoComplete="tel" maxLength={32} required {...register("phone")} {...fieldAttributes("phone")} />{errorMessage("phone")}</div>
        <div className="form-field"><label htmlFor={`${formId}-area`}>{optional(text.estimatedArea)}</label><input className={inputClass("estimatedArea")} id={`${formId}-area`} type="text" autoComplete="off" placeholder={text.areaHint} maxLength={120} {...register("estimatedArea")} {...fieldAttributes("estimatedArea")} />{errorMessage("estimatedArea")}</div>
        <div className="form-field"><label htmlFor={`${formId}-budget`}>{optional(text.budget)}</label><input className={inputClass("budget")} id={`${formId}-budget`} type="text" autoComplete="off" placeholder={text.budgetHint} maxLength={120} {...register("budget")} {...fieldAttributes("budget")} />{errorMessage("budget")}</div>
        <div className="form-field"><label htmlFor={`${formId}-location`}>{optional(text.location)}</label><input className={inputClass("location")} id={`${formId}-location`} type="text" autoComplete="off" placeholder={text.locationHint} maxLength={150} {...register("location")} {...fieldAttributes("location")} />{errorMessage("location")}</div>
        <div className="form-field"><label htmlFor={`${formId}-email`}>{optional(text.email)}</label><input className={inputClass("email")} id={`${formId}-email`} type="email" autoComplete="email" maxLength={254} {...register("email")} {...fieldAttributes("email")} />{errorMessage("email")}</div>
      </div>
      <div className="form-field"><label htmlFor={`${formId}-message`}>{text.message} <span className={styles.qualifier}>({text.required})</span></label><textarea className={inputClass("message")} id={`${formId}-message`} rows={4} maxLength={1200} placeholder={text.messageHint} required {...register("message")} {...fieldAttributes("message")} />{errorMessage("message")}</div>
      <div className={styles.honeypot} aria-hidden="true"><label htmlFor={`${formId}-website`}>{text.leaveEmpty}</label><input id={`${formId}-website`} tabIndex={-1} autoComplete="off" maxLength={200} {...register("website")} /></div>
      <div className={styles.actions}>
        <button className={`button button-primary ${styles.submit}`} type="submit" disabled={!hydrated || isSubmitting}>{isSubmitting ? <>{text.submitting}<span className={styles.spinner} aria-hidden="true" /></> : <>{text.submit}<span aria-hidden="true">↗</span></>}</button>
        {whatsappUrl ? <a className={styles.whatsapp} href={whatsappUrl} target="_blank" rel="noopener noreferrer">{text.whatsapp}<span aria-hidden="true">↗</span></a> : <button className={styles.whatsapp} type="button" disabled aria-describedby={`${formId}-whatsapp-help`}>{text.whatsapp}<span aria-hidden="true">↗</span></button>}
      </div>
      <p className={`form-help ${styles.whatsappHelp}`} id={`${formId}-whatsapp-help`}>{whatsappUrl ? text.whatsappHint : text.whatsappUnset}</p>
      <p className="form-help" id={helpId}>{text.help} {text.emailHelp} <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
      <div role="status" aria-live="polite" aria-atomic="true">{notice?.kind === "success" && <div className={`${styles.notice} ${styles.toast}`}><span aria-hidden="true">✓</span><p>{text.success}</p><button className={styles.dismiss} type="button" aria-label={text.dismiss} onClick={() => setNotice(null)}>×</button></div>}</div>
      {notice?.kind === "error" && <div className={styles.notice} role="alert"><p>{text[notice.reason]}</p><a href={contactMailto(draftValues, language)}>{text.openEmail}<span aria-hidden="true">↗</span></a><p className="form-help">{text.emailDraft}</p></div>}
    </form>
  );
}
