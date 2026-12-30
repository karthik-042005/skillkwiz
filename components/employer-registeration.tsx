"use client";

import { departments } from "@/lib/assessment";
import { ContactFields, inputStyle, ServiceForm } from "@/components/service-form";

export default function EmployerRegistration({ onSubmit }: { onSubmit: () => void }) {
  return (
    <section className="text-white">
      <h1 className="mb-6 text-center text-3xl font-semibold">Employer Registration</h1>
      <ServiceForm action="signup" onSuccess={() => onSubmit()} submitLabel="Create employer account">
        <input type="hidden" name="role" value="employer" />
        <ContactFields />
        <label className="block">Company
          <input type="text" name="company" required maxLength={120} className={inputStyle} />
        </label>
        <label className="block">Department
          <select name="department" required defaultValue="" className={inputStyle}>
            <option value="" disabled>Select a department</option>
            {departments.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label className="block">Authorized to pay
          <select name="authorized" required defaultValue="" className={inputStyle}>
            <option value="" disabled>Select yes or no</option><option value="yes">Yes</option><option value="no">No</option>
          </select>
        </label>
        <label className="block">Authorization details if authorized
          <input type="text" name="authorizationDetails" maxLength={200} className={inputStyle} />
        </label>
        <label className="block">Password
          <input type="password" name="password" minLength={8} maxLength={128} autoComplete="new-password" required className={inputStyle} />
        </label>
        <label className="block">Confirm password
          <input type="password" name="confirmPassword" minLength={8} maxLength={128} autoComplete="new-password" required className={inputStyle} />
        </label>
      </ServiceForm>
    </section>
  );
}
