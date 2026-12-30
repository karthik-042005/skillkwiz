"use client";

import { useState } from "react";
import { requestOptions, skills } from "@/lib/assessment";
import { ContactFields, ResumeField, SelectField, ServiceForm } from "@/components/service-form";

export default function EmployerAssessmentRequest({ onSubmitted }: { onSubmitted: () => void }) {
  const [selected, setSelected] = useState<string[]>(["C++", "Python"]);
  return (
    <section className="text-white">
      <h1 className="mb-6 text-center text-3xl font-semibold">Employer Skill Assessment Request</h1>
      <ServiceForm action="request" onSuccess={onSubmitted} submitLabel="Submit request">
        <p className="rounded bg-slate-900/60 p-3 text-sm">
          Sample request for review. No payment will be charged and no assessment will be booked.
        </p>
        <ContactFields />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField label="Identity document" name="identity" options={requestOptions.identity} />
          <SelectField label="Job family" name="job" options={requestOptions.job} />
          <SelectField label="Skills family" name="family" options={requestOptions.family} />
          <SelectField label="Department" name="division" options={requestOptions.division} />
          <SelectField label="Recruiting team" name="team" options={requestOptions.team} />
          <SelectField label="Business unit" name="unit" options={requestOptions.unit} />
          <SelectField label="Demo payment method" name="card" options={requestOptions.card} />
        </div>
        <fieldset className="rounded border border-white/25 p-4">
          <legend className="px-2">Skills to assess</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skills.map(skill => <label key={skill} className="flex items-center gap-2">
              <input type="checkbox" name="skills" value={skill} checked={selected.includes(skill)}
                onChange={() => setSelected(current => current.includes(skill)
                  ? current.filter(item => item !== skill) : [...current, skill])} />
              {skill}
            </label>)}
          </div>
        </fieldset>
        <ResumeField required />
      </ServiceForm>
    </section>
  );
}
