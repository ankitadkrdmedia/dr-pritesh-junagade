"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, RotateCcw } from "lucide-react";
import { site } from "@/lib/site";

export const concernOptions = [
  "General haematology consultation",
  "Second opinion on a diagnosis",
  "Bone marrow transplant opinion",
  "Blood test / report review",
  "Thrombosis or anticoagulation",
  "Inherited blood disorder",
  "Other",
];

function waLink(message: string) {
  return `${site.whatsappHref}?text=${encodeURIComponent(message)}`;
}

function buildMessage(title: string, rows: Array<[string, string]>) {
  const body = rows
    .filter(([, v]) => v.trim().length > 0)
    .map(([k, v]) => `${k}: ${v.trim()}`)
    .join("\n");
  return `${title}\n\n${body}`;
}

function openWhatsApp(link: string) {
  window.open(link, "_blank", "noopener,noreferrer");
}

function SuccessCard({
  heading,
  link,
  onReset,
  note,
  linkLabel = "Open WhatsApp again",
}: {
  heading: string;
  link: string;
  onReset: () => void;
  note?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#bfe6d2] bg-[#f2fbf6] px-6 py-10 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f9d63] text-white">
        <CheckCircle2 className="h-7 w-7" />
      </span>
      <h3 className="mt-4 font-display text-xl font-extrabold text-ink">{heading}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
        {note ??
          "WhatsApp should have opened in a new tab with your details filled in. Press send there to deliver your request to the clinic."}
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <a href={link} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-3 text-[13.5px]">
          <MessageCircle className="h-4 w-4" />
          {linkLabel}
        </a>
        <button type="button" onClick={onReset} className="btn-secondary !px-5 !py-3 text-[13.5px]">
          <RotateCcw className="h-4 w-4" />
          Start again
        </button>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  children,
  className = "",
  optional,
}: {
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
  optional?: boolean;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="ml-1 font-medium text-muted">(optional)</span>}
      </label>
      {children}
    </div>
  );
}

function Consent({ id, checked, onChange, label }: { id: string; checked: boolean; onChange: (v: boolean) => void; label: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 accent-[#C22D2D]"
      />
      <label htmlFor={id} className="text-[13px] leading-relaxed text-muted">
        {label}
      </label>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Quick appointment form (Home CTA + BMT aside)                              */
/* -------------------------------------------------------------------------- */
export function QuickForm({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const [sent, setSent] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const message = buildMessage("Appointment request — website", [
      ["Name", String(fd.get("name") ?? "")],
      ["Mobile", String(fd.get("mobile") ?? "")],
      ["Concern", String(fd.get("concern") ?? "")],
    ]);
    const link = waLink(message);
    openWhatsApp(link);
    setSent(link);
  }

  if (sent) {
    return <SuccessCard heading="Your request is ready" link={sent} onReset={() => setSent(null)} />;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field id={`${uid}-name`} label="Full name">
          <input id={`${uid}-name`} name="name" required autoComplete="name" placeholder="Your name" className="field-input" />
        </Field>
        <Field id={`${uid}-mobile`} label="Mobile number">
          <input
            id={`${uid}-mobile`}
            name="mobile"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+\s-]{8,15}"
            placeholder="+91"
            className="field-input"
          />
        </Field>
      </div>
      <Field id={`${uid}-concern`} label="What would you like help with?">
        <select id={`${uid}-concern`} name="concern" required defaultValue="" className="field-input">
          <option value="" disabled>
            Select a concern
          </option>
          {concernOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>
      <button type="submit" className="btn-primary w-full">
        Request an appointment
        <ArrowUpRight className="h-4 w-4" />
      </button>
      <p className="text-center text-[12px] leading-relaxed text-muted">
        Your details are shared only with the clinic. Do not send urgent medical information through this form.
      </p>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Full appointment form (/appointment)                                       */
/* -------------------------------------------------------------------------- */
export function FullAppointmentForm() {
  const uid = useId();
  const [sent, setSent] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const message = buildMessage("Appointment request — website", [
      ["Name", String(fd.get("name") ?? "")],
      ["Mobile", String(fd.get("mobile") ?? "")],
      ["Email", String(fd.get("email") ?? "")],
      ["Concern", String(fd.get("concern") ?? "")],
      ["Preferred date", String(fd.get("date") ?? "")],
      ["Preferred time", String(fd.get("time") ?? "")],
      ["Message", String(fd.get("message") ?? "")],
    ]);
    const link = waLink(message);
    openWhatsApp(link);
    setSent(link);
  }

  if (sent) {
    return <SuccessCard heading="Your appointment request is ready" link={sent} onReset={() => setSent(null)} />;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Full name">
          <input id={`${uid}-name`} name="name" required autoComplete="name" placeholder="Patient or attendant name" className="field-input" />
        </Field>
        <Field id={`${uid}-mobile`} label="Mobile number">
          <input id={`${uid}-mobile`} name="mobile" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" className="field-input" />
        </Field>
        <Field id={`${uid}-email`} label="Email" optional>
          <input id={`${uid}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.com" className="field-input" />
        </Field>
        <Field id={`${uid}-concern`} label="Concern">
          <select id={`${uid}-concern`} name="concern" required defaultValue="" className="field-input">
            <option value="" disabled>
              Select a concern
            </option>
            {concernOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${uid}-date`} label="Preferred date" optional>
          <input id={`${uid}-date`} name="date" type="date" className="field-input" />
        </Field>
        <Field id={`${uid}-time`} label="Preferred time" optional>
          <select id={`${uid}-time`} name="time" defaultValue="" className="field-input">
            <option value="">Any available slot</option>
            <option>Morning (10 am – 1 pm)</option>
            <option>Afternoon (1 pm – 4 pm)</option>
            <option>Evening (4 pm – 6 pm)</option>
          </select>
        </Field>
      </div>
      <Field id={`${uid}-message`} label="Anything the clinic should know?" optional>
        <textarea id={`${uid}-message`} name="message" rows={4} placeholder="Briefly describe the concern, diagnosis or reports you have" className="field-input resize-y" />
      </Field>
      <Consent
        id={`${uid}-consent`}
        checked={consent}
        onChange={setConsent}
        label={
          <>
            I consent to the clinic contacting me about this request using the details above. I understand that this form is not for medical emergencies.
          </>
        }
      />
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send appointment request
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Transplant opinion form (BMT page)                                         */
/* -------------------------------------------------------------------------- */
export function TransplantForm() {
  const uid = useId();
  const [sent, setSent] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const message = buildMessage("Bone marrow transplant opinion request — website", [
      ["Name", String(fd.get("name") ?? "")],
      ["Mobile", String(fd.get("mobile") ?? "")],
      ["Patient age", String(fd.get("age") ?? "")],
      ["Diagnosis", String(fd.get("diagnosis") ?? "")],
      ["Reports to share", fileName || "Will share on WhatsApp"],
    ]);
    const link = waLink(message);
    openWhatsApp(link);
    setSent(link);
  }

  if (sent) {
    return (
      <SuccessCard
        heading="Your opinion request is ready"
        link={sent}
        onReset={() => {
          setSent(null);
          setFileName("");
        }}
        note="WhatsApp should have opened with your details. Please press send, then share clear photos or PDFs of the reports in the same chat."
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Patient / attendant name">
          <input id={`${uid}-name`} name="name" required placeholder="Full name" className="field-input" />
        </Field>
        <Field id={`${uid}-mobile`} label="Mobile number">
          <input id={`${uid}-mobile`} name="mobile" type="tel" required inputMode="tel" placeholder="+91" className="field-input" />
        </Field>
        <Field id={`${uid}-age`} label="Patient age">
          <input id={`${uid}-age`} name="age" required inputMode="numeric" placeholder="e.g. 42" className="field-input" />
        </Field>
        <Field id={`${uid}-diagnosis`} label="Diagnosis / reason for referral">
          <input id={`${uid}-diagnosis`} name="diagnosis" required placeholder="e.g. Aplastic anaemia" className="field-input" />
        </Field>
      </div>
      <Field id={`${uid}-reports`} label="Upload reports" optional>
        <label
          htmlFor={`${uid}-reports`}
          className="flex cursor-pointer items-center justify-between gap-4 rounded-[0.9rem] border border-dashed border-brand/40 bg-brand-soft/60 px-4 py-3.5 text-sm text-brand transition hover:border-brand"
        >
          <span className="font-medium">{fileName || "Choose PDF or photo of reports"}</span>
          <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-bold shadow-sm">Browse</span>
        </label>
        <input
          id={`${uid}-reports`}
          name="reports"
          type="file"
          accept=".pdf,image/*"
          className="sr-only"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
        />
        <p className="mt-2 text-[12px] text-muted">
          File names are included in your request. Please attach the reports in WhatsApp after sending.
        </p>
      </Field>
      <Consent
        id={`${uid}-consent`}
        checked={consent}
        onChange={setConsent}
        label="I consent to sharing these clinical details with Dr. Junagade's team for the purpose of a transplant opinion."
      />
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Request a transplant opinion
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Referral form (/referrals)                                                 */
/* -------------------------------------------------------------------------- */
export function ReferralForm() {
  const uid = useId();
  const [sent, setSent] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const message = buildMessage("Doctor referral — website", [
      ["Referrer", String(fd.get("referrer") ?? "")],
      ["Hospital / clinic", String(fd.get("hospital") ?? "")],
      ["Phone", String(fd.get("phone") ?? "")],
      ["Patient initials", String(fd.get("patient") ?? "")],
      ["Diagnosis / reason", String(fd.get("diagnosis") ?? "")],
      ["Notes", String(fd.get("notes") ?? "")],
    ]);
    const link = waLink(message);
    openWhatsApp(link);
    setSent(link);
  }

  if (sent) return <SuccessCard heading="Referral summary is ready" link={sent} onReset={() => setSent(null)} />;

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-referrer`} label="Referring doctor's name">
          <input id={`${uid}-referrer`} name="referrer" required placeholder="Dr. Full name" className="field-input" />
        </Field>
        <Field id={`${uid}-hospital`} label="Hospital / clinic">
          <input id={`${uid}-hospital`} name="hospital" required placeholder="Name of hospital or clinic" className="field-input" />
        </Field>
        <Field id={`${uid}-phone`} label="Contact number">
          <input id={`${uid}-phone`} name="phone" type="tel" required inputMode="tel" placeholder="+91" className="field-input" />
        </Field>
        <Field id={`${uid}-patient`} label="Patient initials">
          <input id={`${uid}-patient`} name="patient" required placeholder="e.g. R.M." className="field-input" />
        </Field>
      </div>
      <Field id={`${uid}-diagnosis`} label="Working diagnosis / reason for referral">
        <input id={`${uid}-diagnosis`} name="diagnosis" required placeholder="e.g. Suspected lymphoma, cervical nodes" className="field-input" />
      </Field>
      <Field id={`${uid}-notes`} label="Clinical notes" optional>
        <textarea id={`${uid}-notes`} name="notes" rows={3} placeholder="Reports available, current treatment, urgency" className="field-input resize-y" />
      </Field>
      <Consent
        id={`${uid}-consent`}
        checked={consent}
        onChange={setConsent}
        label="I confirm the patient has been informed of this referral and consent to sharing these details with Dr. Junagade's team."
      />
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send referral
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Share your experience (/testimonials)                                      */
/* -------------------------------------------------------------------------- */
export function ShareExperienceForm() {
  const uid = useId();
  const [sent, setSent] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const message = buildMessage("Patient experience submission — website", [
      ["Name", String(fd.get("name") ?? "")],
      ["Contact", String(fd.get("contact") ?? "")],
      ["Experience", String(fd.get("message") ?? "")],
    ]);
    const link = `mailto:${site.email}?subject=${encodeURIComponent("Patient experience submission")}&body=${encodeURIComponent(message)}`;
    setSent(link);
  }

  if (sent) {
    return (
      <SuccessCard
        heading="Thank you for sharing"
        link={sent}
        onReset={() => setSent(null)}
        linkLabel="Open email app"
        note="Your email app should have opened with your experience ready to send. The team will review it and contact you before anything is published."
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Your name">
          <input id={`${uid}-name`} name="name" required placeholder="Name (not published without consent)" className="field-input" />
        </Field>
        <Field id={`${uid}-contact`} label="Phone or email">
          <input id={`${uid}-contact`} name="contact" required placeholder="How we can reach you" className="field-input" />
        </Field>
      </div>
      <Field id={`${uid}-message`} label="Your experience">
        <textarea id={`${uid}-message`} name="message" rows={4} required placeholder="Tell us about your visit or treatment experience" className="field-input resize-y" />
      </Field>
      <Consent
        id={`${uid}-consent`}
        checked={consent}
        onChange={setConsent}
        label="I give written consent for my feedback to be reviewed by the clinic and, if approved, published with my initials and condition category."
      />
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send your experience
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Newsletter (/blog)                                                         */
/* -------------------------------------------------------------------------- */
export function NewsletterForm() {
  const uid = useId();
  const [sent, setSent] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    const link = `mailto:${site.email}?subject=${encodeURIComponent("Newsletter subscription")}&body=${encodeURIComponent(`Please subscribe this email address to the Dr. Pritesh Junagade health newsletter:\n\n${email}`)}`;
    setSent(link);
  }

  if (sent) {
    return (
      <SuccessCard
        heading="One last step"
        link={sent}
        onReset={() => setSent(null)}
        linkLabel="Open email app"
        note="Your email app should have opened with a subscription request. Send it and the clinic will add you to the mailing list."
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${uid}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="field-input flex-1"
        />
        <button type="submit" className="btn-primary shrink-0">
          Subscribe
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
      <Consent
        id={`${uid}-consent`}
        checked={consent}
        onChange={setConsent}
        label="I agree to receive occasional educational emails about blood disorders. I can unsubscribe at any time."
      />
    </form>
  );
}
