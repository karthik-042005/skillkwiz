"use client";

import { ContactFields, ResumeField, ServiceForm } from "@/components/service-form";

export default function EmployeeRegistration({ onNext }: { onNext: () => void }) {
  return (
    <section className="text-white">
      <h1 className="mb-6 text-center text-3xl font-semibold">Employee Registration</h1>
      <ServiceForm action="signup" onSuccess={() => onNext()} submitLabel="Create employee account">
        <input type="hidden" name="role" value="employee" />
        <ContactFields />
        <label className="block">Password
          <input type="password" name="password" minLength={8} maxLength={128} autoComplete="new-password" required
            className="block mt-1.5 w-full rounded-md bg-slate-900/80 px-3 py-3 text-white" />
        </label>
        <label className="block">Confirm password
          <input type="password" name="confirmPassword" minLength={8} maxLength={128} autoComplete="new-password" required
            className="block mt-1.5 w-full rounded-md bg-slate-900/80 px-3 py-3 text-white" />
        </label>
        <ResumeField />
      </ServiceForm>
    </section>
  );
}
