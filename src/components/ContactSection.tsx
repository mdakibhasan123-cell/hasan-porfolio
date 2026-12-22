import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { SectionEyebrow } from "@/src/components/ui/SectionEyebrow";
import { gsap, MOTION, useBroadsheetMotion } from "@/src/lib/motion";
import type { ContactConfig, IdentityConfig } from "@/src/types/portfolio";

interface ContactSectionProps {
  contact: ContactConfig;
  identity: IdentityConfig;
}

type SubmitState = "idle" | "ready" | "error";

/**
 * Obsidian Closing Contact Room & Architectural Colophon Footer.
 * Preserves all five verified fields (Name, Email, optional WhatsApp,
 * Inquiry Type, Message) and opens a pre-filled WhatsApp message via wa.me
 * so the visitor can review and manually send the inquiry.
 */
export function ContactSection({ contact, identity }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState<string>("");
  const [preparedMessage, setPreparedMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useBroadsheetMotion(sectionRef, () => {
    gsap.from(".contact-reveal", {
      y: 22,
      opacity: 0.01,
      duration: MOTION.durationEditorial,
      ease: MOTION.easeEditorial,
      stagger: 0.08,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    });
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      whatsapp: String(data.get("whatsapp") ?? "").trim(),
      inquiryType: String(data.get("inquiry") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const errors: Record<string, string> = {};
    if (payload.name.length < 2) {
      errors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (payload.whatsapp && !/^[+\d\s\-()]{6,32}$/.test(payload.whatsapp)) {
      errors.whatsapp = "Please enter a valid WhatsApp number or leave it blank.";
    }
    if (!payload.inquiryType || !contact.inquiryTypes.includes(payload.inquiryType)) {
      errors.inquiryType = "Please select an inquiry type.";
    }
    if (payload.message.length < 5) {
      errors.message = "Please write a brief message (at least 5 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setPreparedUrl("");
      setPreparedMessage("");
      setCopied(false);
      setSubmitState("error");
      setFeedback("Please review the highlighted fields before continuing to WhatsApp.");
      return;
    }

    const destinationDigits = contact.whatsappNumber.replace(/\D/g, "");
    if (destinationDigits.length < 8) {
      setFieldErrors({});
      setPreparedUrl("");
      setPreparedMessage("");
      setSubmitState("error");
      setFeedback(
        `WhatsApp destination number is unavailable right now. Please email ${contact.primaryEmail} directly.`,
      );
      return;
    }

    const formattedMessage = [
      `Hello Akib, I'd like to start a conversation via your portfolio website.`,
      "",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `WhatsApp: ${payload.whatsapp || "Not provided"}`,
      `Inquiry Type: ${payload.inquiryType}`,
      "",
      "Message:",
      payload.message,
    ].join("\n");

    const waUrl = `https://wa.me/${destinationDigits}?text=${encodeURIComponent(formattedMessage)}`;

    setFieldErrors({});
    setCopied(false);
    setPreparedMessage(formattedMessage);
    setPreparedUrl(waUrl);
    setSubmitState("ready");
    setFeedback(contact.formSuccessMessage);

    // Open WhatsApp via synthetic anchor click (mobile/desktop compatible, avoids window.open)
    const link = document.createElement("a");
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "sr-only";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleClearForm = () => {
    formRef.current?.reset();
    setFieldErrors({});
    setPreparedUrl("");
    setPreparedMessage("");
    setCopied(false);
    setFeedback("");
    setSubmitState("idle");
  };

  return (
    <>
      <section
        id="contact"
        ref={sectionRef}
        data-surface="obsidian"
        aria-labelledby="contact-heading"
        className="bg-[#141416] text-[#E8E1D6] py-[var(--space-section)] border-t border-[var(--rule)]"
      >
        <div className="editorial-container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-16">
            {/* Left Direct Contact Ledger */}
            <div className="contact-reveal lg:col-span-6 space-y-8">
              <div className="space-y-5">
                <SectionEyebrow number={contact.sectionNumber}>
                  {contact.eyebrow}
                </SectionEyebrow>
                <h2
                  id="contact-heading"
                  className="font-display-editorial text-[var(--type-display)] leading-[0.96] text-[#E8E1D6]"
                >
                  {contact.headingLine1}
                  <br />
                  <em className="italic font-normal text-[#E8E1D6]/85">
                    {contact.headingEmphasis}
                  </em>
                </h2>
                <p className="text-[var(--type-lead)] leading-[1.6] text-[var(--ink-muted)] max-w-[44ch]">
                  {contact.intro}
                </p>
              </div>

              <div className="flex flex-col border-t border-[var(--rule-strong)]">
                <a
                  href={`mailto:${contact.primaryEmail}`}
                  className="group flex min-h-[54px] items-center justify-between gap-4 border-b border-[var(--rule)] px-1 py-3.5 text-[0.95rem] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] hover:px-3"
                >
                  <span className="inline-flex items-center gap-3 min-w-0">
                    <Mail size={16} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">{contact.primaryEmail}</span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
                </a>

                <a
                  href={`mailto:${contact.studioEmail}`}
                  className="group flex min-h-[54px] items-center justify-between gap-4 border-b border-[var(--rule)] px-1 py-3.5 text-[0.95rem] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] hover:px-3"
                >
                  <span className="inline-flex items-center gap-3 min-w-0">
                    <Mail size={16} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">{contact.studioEmail}</span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
                </a>

                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-4 border-b border-[var(--rule)] px-1 py-3.5 text-[0.95rem] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] hover:px-3"
                >
                  <span>{contact.whatsappLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
                </a>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-4 border-b border-[var(--rule)] px-1 py-3.5 text-[0.95rem] text-[#E8E1D6] transition-colors duration-150 hover:bg-[#70263D] hover:px-3"
                >
                  <span className="inline-flex items-center gap-3">
                    <Linkedin size={16} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Architectural Direct WhatsApp Inquiry Form */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="contact-reveal lg:col-span-6 border border-[var(--rule-strong)] p-6 sm:p-8 lg:p-10 space-y-6 bg-[#141416]"
            >
              <label className="block space-y-2">
                <span className="block font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                  Name *
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="w-full min-h-[46px] border-b border-[var(--rule-strong)] bg-transparent py-2.5 text-[0.95rem] text-[#E8E1D6] placeholder:text-[#E8E1D6]/35 focus:border-[#E8E1D6] focus:outline-none"
                />
                {fieldErrors.name && (
                  <span className="block text-[0.8125rem] text-[#E8E1D6] border-b border-[#70263D] pb-1">
                    {fieldErrors.name}
                  </span>
                )}
              </label>

              <label className="block space-y-2">
                <span className="block font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                  Email *
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full min-h-[46px] border-b border-[var(--rule-strong)] bg-transparent py-2.5 text-[0.95rem] text-[#E8E1D6] placeholder:text-[#E8E1D6]/35 focus:border-[#E8E1D6] focus:outline-none"
                />
                {fieldErrors.email && (
                  <span className="block text-[0.8125rem] text-[#E8E1D6] border-b border-[#70263D] pb-1">
                    {fieldErrors.email}
                  </span>
                )}
              </label>

              <label className="block space-y-2">
                <span className="flex items-center justify-between font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                  <span>WhatsApp</span>
                  <span className="text-[#E8E1D6]/50">Optional</span>
                </span>
                <input
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+880 1XXX-XXXXXX"
                  aria-invalid={Boolean(fieldErrors.whatsapp)}
                  className="w-full min-h-[46px] border-b border-[var(--rule-strong)] bg-transparent py-2.5 text-[0.95rem] text-[#E8E1D6] placeholder:text-[#E8E1D6]/35 focus:border-[#E8E1D6] focus:outline-none"
                />
                {fieldErrors.whatsapp && (
                  <span className="block text-[0.8125rem] text-[#E8E1D6] border-b border-[#70263D] pb-1">
                    {fieldErrors.whatsapp}
                  </span>
                )}
              </label>

              <label className="block space-y-2">
                <span className="block font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                  Inquiry type *
                </span>
                <select
                  name="inquiry"
                  required
                  defaultValue=""
                  aria-invalid={Boolean(fieldErrors.inquiryType)}
                  className="w-full min-h-[46px] border-b border-[var(--rule-strong)] bg-[#141416] py-2.5 text-[0.95rem] text-[#E8E1D6] focus:border-[#E8E1D6] focus:outline-none"
                >
                  <option value="" disabled>
                    Select an inquiry
                  </option>
                  {contact.inquiryTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#141416] text-[#E8E1D6]">
                      {type}
                    </option>
                  ))}
                </select>
                {fieldErrors.inquiryType && (
                  <span className="block text-[0.8125rem] text-[#E8E1D6] border-b border-[#70263D] pb-1">
                    {fieldErrors.inquiryType}
                  </span>
                )}
              </label>

              <label className="block space-y-2">
                <span className="block font-index text-[0.75rem] uppercase tracking-[0.12em] text-[#E8E1D6]/75">
                  Message *
                </span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me a little about your idea..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full border-b border-[var(--rule-strong)] bg-transparent py-2.5 text-[0.95rem] text-[#E8E1D6] placeholder:text-[#E8E1D6]/35 focus:border-[#E8E1D6] focus:outline-none resize-y"
                />
                {fieldErrors.message && (
                  <span className="block text-[0.8125rem] text-[#E8E1D6] border-b border-[#70263D] pb-1">
                    {fieldErrors.message}
                  </span>
                )}
              </label>

              {submitState === "ready" && preparedUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-[#E8E1D6]/40 bg-[#70263D] px-4 py-4 space-y-3.5 text-[#E8E1D6]"
                >
                  <p className="text-[0.875rem] leading-relaxed">{feedback}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-0.5">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-2 border border-[#E8E1D6] bg-[#E8E1D6] px-3.5 py-2 font-index text-[0.72rem] uppercase tracking-[0.1em] text-[#141416] transition-colors duration-150 hover:bg-transparent hover:text-[#E8E1D6]"
                    >
                      <span>Open WhatsApp</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[38px] items-center gap-2 border border-[#E8E1D6]/60 px-3.5 py-2 font-index text-[0.72rem] uppercase tracking-[0.1em] text-[#E8E1D6] transition-colors duration-150 hover:border-[#E8E1D6] cursor-pointer"
                    >
                      {copied ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                      <span>{copied ? "Copied" : "Copy message"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearForm}
                      className="inline-flex min-h-[38px] items-center px-2 py-2 font-index text-[0.72rem] uppercase tracking-[0.1em] text-[#E8E1D6]/80 underline underline-offset-4 transition-opacity duration-150 hover:opacity-100 cursor-pointer"
                    >
                      Clear form
                    </button>
                  </div>
                </div>
              )}

              {submitState === "error" && feedback && (
                <p
                  role="alert"
                  aria-live="assertive"
                  className="border border-[#70263D] bg-[#70263D]/25 px-4 py-3.5 text-[0.875rem] leading-relaxed text-[#E8E1D6]"
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full min-h-[54px] items-center justify-between gap-4 border border-[#E8E1D6] bg-[#E8E1D6] px-6 py-3.5 text-[0.9rem] font-semibold tracking-[0.02em] text-[#141416] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D] hover:text-[#E8E1D6] cursor-pointer"
              >
                <span className="inline-flex items-center gap-3">
                  <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" />
                  <span>{contact.formSubmitLabel}</span>
                </span>
                <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Architectural Colophon Footer */}
      <footer
        data-surface="obsidian"
        className="bg-[#141416] text-[#E8E1D6] border-t border-[var(--rule-strong)]"
      >
        <div className="editorial-container-wide py-12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <a href="#home" className="group space-y-2">
              <span className="block font-display-editorial text-[clamp(2rem,4.5vw,3.5rem)] leading-none tracking-[0.02em] text-[#E8E1D6]">
                {identity.wordmark}
              </span>
              <span className="block text-[0.9375rem] text-[#E8E1D6]/72">
                {identity.tagline}
              </span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href={contact.linkedinUrl}
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[var(--rule-strong)] text-[#E8E1D6] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D]"
              >
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a
                href={contact.facebookUrl}
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[var(--rule-strong)] text-[#E8E1D6] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D]"
              >
                <Facebook size={16} aria-hidden="true" />
              </a>
              <a
                href={contact.instagramUrl}
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[var(--rule-strong)] text-[#E8E1D6] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D]"
              >
                <Instagram size={16} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${contact.primaryEmail}`}
                aria-label="Email"
                className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[var(--rule-strong)] text-[#E8E1D6] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D]"
              >
                <Mail size={16} aria-hidden="true" />
              </a>
              <a
                href={contact.whatsappUrl}
                aria-label="WhatsApp"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center border border-[var(--rule-strong)] px-3.5 font-index text-[0.75rem] uppercase tracking-[0.1em] text-[#E8E1D6] transition-colors duration-150 hover:border-[#70263D] hover:bg-[#70263D]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-6 font-index text-[0.75rem] uppercase tracking-[0.08em] text-[#E8E1D6]/70">
            <span>© {new Date().getFullYear()} {identity.copyrightHolder}</span>
            <span>{identity.location}</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[#E8E1D6] transition-opacity duration-150 hover:opacity-75"
            >
              <span>Back to top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
