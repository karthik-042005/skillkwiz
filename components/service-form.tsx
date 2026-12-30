"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { maxResumeSize, type Account } from "@/lib/assessment";

export const inputStyle = "block mt-1.5 w-full min-w-0 rounded-md border border-white/30 bg-slate-900/80 px-3 py-3 text-white placeholder:text-slate-400 focus-visible:outline-cyan-300";
export const primaryStyle = "rounded-md bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800 disabled:opacity-60";

export async function services(data?: FormData) {
  let response: Response;
  try {
    response = await fetch("/api/services", data ? {
      method: "POST", headers: { "X-SkillKwiz": "1" }, body: data,
    } : { cache: "no-store" });
  } catch {
    throw new Error("Unable to reach SkillKwiz. Check your connection and try again.");
  }
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw new Error(result?.error || "Unable to complete the request. Please try again.");
  }
  return result as { account?: Account | null; saved?: boolean };
}

type Props = {
  action: "signup" | "login" | "schedule" | "request";
  onSuccess: (account?: Account | null) => void;
  children: ReactNode;
  submitLabel: string;
};

export function ServiceForm({ action, onSuccess, children, submitLabel }: Props) {
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("action", action);
    if (action === "signup" && data.get("password") !== data.get("confirmPassword")) {
      return setError("Passwords do not match.");
    }
    const resume = data.get("resume");
    if (resume instanceof File && resume.size > maxResumeSize) {
      return setError("The resume must be 2 MB or smaller.");
    }
    if (action === "schedule") {
      const slot = new Date(data.get("date") + "T" + data.get("time"));
      if (!(slot.getTime() > Date.now())) return setError("Choose a future date and time.");
      data.set("slot", slot.toISOString());
    }
    if (action === "request" && !data.has("skills")) return setError("Choose at least one skill.");

    busy.current = true;
    setPending(true);
    setError("");
    try {
      const result = await services(data);
      if (!result.saved && !result.account) throw new Error("The server did not confirm your submission.");
      if (action !== "login") form.reset();
      onSuccess(result.account);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setPending(false);
      busy.current = false;
    }
  }

  return (
    <form onSubmit={submit} onReset={() => setError("")} onChange={() => setError("")}
      aria-busy={pending} method="post">
      <fieldset disabled={pending} className="min-w-0 space-y-5">
        {children}
        {error && <p role="alert" className="rounded bg-rose-50 p-3 text-sm font-medium text-rose-900">{error}</p>}
        <div className="flex flex-wrap justify-center gap-3">
          <button type="submit" className={primaryStyle + (action === "login" ? " w-full" : "")}>
            {pending ? "Please wait…" : submitLabel}
          </button>
          {action !== "login" && <button type="reset" className="rounded-md bg-slate-700 px-6 py-3">Reset</button>}
        </div>
      </fieldset>
    </form>
  );
}

export function ContactFields() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label>First Name<input className={inputStyle} name="firstName" autoComplete="given-name" maxLength={80} required /></label>
      <label>Last Name<input className={inputStyle} name="lastName" autoComplete="family-name" maxLength={80} required /></label>
      <label>Email<input className={inputStyle} type="email" name="email" autoComplete="email" maxLength={254} required /></label>
      <label>Phone<input className={inputStyle} type="tel" name="phone" autoComplete="tel" minLength={7} maxLength={25}
        placeholder="7 to 15 digits" required /></label>
    </div>
  );
}

export function ResumeField({ required = false }: { required?: boolean }) {
  return (
    <label className="block">
      Upload Resume {required ? "" : "(optional)"}
      <input type="file" name="resume" required={required} accept=".pdf,.doc,.docx"
        className={inputStyle + " text-sm file:mr-2 file:rounded file:border-0 file:px-2 file:py-1 file:text-slate-800"} />
      <span className="text-sm text-slate-200">PDF, DOC or DOCX up to 2 MB. Use sample data only.</span>
    </label>
  );
}

export function SelectField({ label, name, options }: { label: string; name: string; options: readonly string[] }) {
  return (
    <label className="block">{label}
      <select name={name} required defaultValue="" className={inputStyle}>
        <option value="" disabled>Select {label}</option>
        {options.map(value => <option key={value}>{value}</option>)}
      </select>
    </label>
  );
}
