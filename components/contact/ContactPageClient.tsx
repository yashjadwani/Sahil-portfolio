"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

const inquiryTopics = [
  "New Product Design",
  "Freelance Design Sprint",
  "Full-time Role",
  "Design System Audit",
  "Just Saying Hi",
];

type FormState = {
  name: string;
  email: string;
  scope: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const scopes = ["UI/UX Design", "Product Design", "Design System", "Web Experience", "Advisory"];

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Please enter a valid email address.";
  if (!form.subject.trim()) errors.subject = "Please choose a topic.";
  if (!form.message.trim()) errors.message = "Message is required.";
  else if (form.message.trim().length < 20)
    errors.message = "Please add at least 20 characters so I have context.";
  return errors;
}

export default function ContactPageClient() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    scope: "UI/UX Design",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [needsActivation, setNeedsActivation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [istClock, setIstClock] = useState("");

  useEffect(() => {
    const tick = () => {
      setIstClock(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard?.writeText(profile.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      `[Portfolio · ${form.scope}] ${form.subject || "Project Inquiry"} — ${form.name}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nScope: ${form.scope}\n\n${form.message}`
    );
    return `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitError(null);
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setNeedsActivation(Boolean(data.needsActivation));
        setSubmitted(true);
      } else {
        setSubmitError(
          data.error ||
            "Could not reach email relay automatically—click below to send directly via your mail client."
        );
      }
    } catch {
      setSubmitError(
        "Network issue sending form—click below to open your email app pre-filled."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-canvas">
      {/* Hero */}
      {/* Header */}
      <section className="pt-8 pb-16 border-b border-line">
        <div className="container-editorial">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-accent font-mono text-xs tracking-widest uppercase mb-4"
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
            className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ink leading-[0.95] tracking-tight mb-6"
          >
            Let&apos;s Create{" "}
            <span className="text-gradient-lime">
              Together.
            </span>
          </motion.h1>

          <div className="inline-flex items-center gap-3 bg-surface border border-line rounded-full px-5 py-2.5">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono text-secondary">
              {profile.availabilityLabel}
            </span>
          </div>
        </div>
      </section>

      {/* Main 12-Col Grid */}
      <section className="py-16 md:py-24">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-surface border border-line rounded-2xl p-6 space-y-5">
              <div className="space-y-3">
                <p className="text-[11px] font-mono text-muted uppercase tracking-widest">
                  Direct Email
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-display font-bold text-base sm:text-lg text-ink hover:text-accent transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                  <Magnetic strength={0.18}>
                    <button
                      type="button"
                      onClick={copyEmail}
                      data-cursor-label="COPY"
                      className="text-xs font-mono px-3.5 py-1.5 rounded-full border border-line text-secondary hover:border-accent hover:text-accent transition-colors"
                    >
                      {copied ? "Copied ✓" : "Copy Email"}
                    </button>
                  </Magnetic>
                </div>
              </div>

              <div className="pt-5 border-t border-line space-y-3">
                <p className="text-[11px] font-mono text-muted uppercase tracking-widest">
                  Phone / WhatsApp
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={profile.phoneHref}
                    className="font-display font-bold text-base sm:text-lg text-ink hover:text-accent transition-colors"
                  >
                    {profile.phone}
                  </a>
                  <Magnetic strength={0.18}>
                    <button
                      type="button"
                      onClick={copyPhone}
                      data-cursor-label="COPY"
                      className="text-xs font-mono px-3.5 py-1.5 rounded-full border border-line text-secondary hover:border-accent hover:text-accent transition-colors"
                    >
                      {copiedPhone ? "Copied ✓" : "Copy Number"}
                    </button>
                  </Magnetic>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-line rounded-2xl p-6">
              <p className="text-[11px] font-mono text-muted uppercase tracking-widest mb-4">
                Social Channels
              </p>
              <div className="divide-y divide-line">
                {profile.socials.map((s) => {
                  const isExternal = s.href.startsWith("http");
                  const cls =
                    "group flex items-center justify-between py-3.5 first:pt-0 last:pb-0";
                  const inner = (
                    <>
                      <span className="font-display font-semibold text-ink group-hover:text-accent transition-colors">
                        {s.label}
                      </span>
                      <span className="text-xs font-mono text-muted group-hover:text-accent transition-colors">
                        {s.hint} ↗
                      </span>
                    </>
                  );
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={cls}
                    >
                      {inner}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="bg-surface border border-line rounded-2xl p-6 space-y-3.5">
              {[
                { label: "Location", value: profile.location },
                { label: "Local Time", value: istClock ? `${istClock} IST` : "IST (UTC+5:30)" },
                { label: "Response Window", value: "Within 24 hours" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-xs font-mono text-muted">{item.label}</span>
                  <span className="font-body text-ink">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-surface border border-line rounded-2xl p-10 md:p-14 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-6 mx-auto">
                  <span className="text-accent-ink text-2xl font-bold">✓</span>
                </div>
                <h2 className="font-display font-bold text-3xl text-ink mb-3">
                  Inquiry Sent!
                </h2>
                <p className="text-secondary font-body max-w-md mx-auto mb-6">
                  Thanks for reaching out, {form.name}. Your inquiry regarding{" "}
                  <span className="text-accent">{form.scope}</span> has been forwarded to{" "}
                  <span className="text-ink">{profile.email}</span>.
                </p>
                {needsActivation && (
                  <p className="text-xs font-mono text-secondary bg-surface border border-line rounded-xl p-3 max-w-md mx-auto mb-6">
                    First-time relay notice: Check {profile.email} once to confirm FormSubmit activation.
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNeedsActivation(false);
                    setForm({
                      name: "",
                      email: "",
                      scope: "UI/UX Design",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="text-xs font-mono text-accent hover:underline"
                >
                  Send another note →
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-surface border border-line rounded-2xl p-6 md:p-10 space-y-6"
              >
                {/* Interactive Scope Pills */}
                <div>
                  <p className="text-xs font-mono text-muted uppercase tracking-widest mb-3">
                    Area of Collaboration
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {scopes.map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, scope: sc }))}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                          form.scope === sc
                            ? "bg-accent text-accent-ink border-accent font-medium"
                            : "bg-surface text-secondary border-line hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField
                    label="Your Name"
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Alex Rivera"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <FormField
                    label="Email Address"
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </div>

                <TopicDropdown
                  value={form.subject}
                  error={errors.subject}
                  onChange={(topic) => {
                    setForm((prev) => ({ ...prev, subject: topic }));
                    setSubmitError(null);
                    if (errors.subject) {
                      setErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                />

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-muted uppercase tracking-widest mb-2"
                  >
                    Project Brief or Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Share your goals, timeline, or idea…"
                    className={`w-full bg-surface border rounded-xl px-4 py-3.5 text-sm font-body text-ink placeholder-muted outline-none transition-colors focus:border-accent resize-none ${
                      errors.message ? "border-red-500/60" : "border-line"
                    }`}
                  />
                  <div className="flex items-center justify-between mt-1.5">
                    {errors.message ? (
                      <p className="text-xs text-red-400 font-mono">{errors.message}</p>
                    ) : (
                      <span />
                    )}
                    <p className="text-xs text-muted font-mono">{form.message.length} chars</p>
                  </div>
                </div>

                {submitError && (
                  <div className="rounded-xl border border-line-strong bg-surface p-4 space-y-2 text-xs font-mono">
                    <p className="text-red-400">{submitError}</p>
                    <a
                      href={buildMailtoHref()}
                      className="inline-block text-accent hover:underline"
                    >
                      Open pre-filled email to {profile.email} →
                    </a>
                  </div>
                )}

                <Magnetic strength={0.14} className="w-full">
                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-3 bg-accent text-accent-ink font-display font-bold py-4 rounded-xl text-sm tracking-wide hover:bg-accent-hover transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Send Message →"}
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </div>
      </section>
    </section>
  );
}

function TopicDropdown({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (topic: string) => void;
  error?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative z-20">
      <label
        id="contact-subject-label"
        className="block text-xs font-mono text-muted uppercase tracking-widest mb-2"
      >
        Inquiry Type
      </label>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby="contact-subject-label"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-3 bg-surface border rounded-xl px-4 py-3.5 text-sm font-body text-left outline-none transition-colors ${
          open
            ? "border-accent"
            : error
            ? "border-red-500/60"
            : "border-line hover:border-line-strong"
        }`}
      >
        <span className={value ? "text-ink" : "text-muted"}>
          {value || "Select a topic…"}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-secondary flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-accent" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="mt-2 w-full rounded-xl bg-surface border border-line p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-0.5"
          >
            {inquiryTopics.map((topic) => {
              const selected = value === topic;
              return (
                <li key={topic} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(topic);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-body text-left transition-colors ${
                      selected
                        ? "bg-accent/15 text-accent font-medium"
                        : "text-secondary hover:bg-line hover:text-ink"
                    }`}
                  >
                    <span>{topic}</span>
                    {selected && <Check className="w-4 h-4 text-accent" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && <p className="mt-1.5 text-xs text-red-400 font-mono">{error}</p>}
    </div>
  );
}

function FormField({
  label,
  id,
  name,
  type,
  placeholder,
  value,
  onChange,
  error,
}: {
  label: string;
  id: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-mono text-muted uppercase tracking-widest mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete="off"
        className={`w-full bg-surface border rounded-xl px-4 py-3.5 text-sm font-body text-ink placeholder-muted outline-none transition-colors focus:border-accent ${
          error ? "border-red-500/60" : "border-line"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400 font-mono">{error}</p>}
    </div>
  );
}
