"use client";

import { useMemo, useState } from "react";
import { Calendar, Clock, Info } from "lucide-react";
import { centres, employers, locations } from "@/lib/assessment";
import { ServiceForm, inputStyle } from "@/components/service-form";

export default function ScheduleAssessment({
  onScheduled,
}: {
  onScheduled: () => void;
}) {
  const [company, setCompany] = useState(employers[0]);
  const [country, setCountry] = useState<keyof typeof locations>("India");
  const [date, setDate] = useState("");
  const minimumDate = useMemo(() => new Date(Date.now() + 60_000).toISOString().slice(0, 10), []);
  return (
    <section className="text-white">
      <h1 className="mb-2 text-center text-3xl font-semibold">Schedule Assessment</h1>
      <p className="mb-6 text-center text-slate-200">Choose a participating employer and an available practice slot.</p>
      <ServiceForm action="schedule" onSuccess={() => {
        setDate("");
        onScheduled();
      }} submitLabel="Request slot">
        <p className="flex items-start gap-2 rounded bg-slate-900/50 p-3 text-sm">
          <Info size={19} className="mt-0.5 shrink-0" />
          This demonstration saves a local slot request. It does not contact employers or reserve a real test centre.
        </p>
        <label className="block">Employer
          <select name="employer" value={company} onChange={event => setCompany(event.target.value as typeof company)} required className={inputStyle}>
            {employers.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <p className="rounded bg-blue-950/60 p-3">Sample invitation from {company} for a SkillKwiz assessment practice.</p>
        <label className="block">Country
          <select name="country" value={country} onChange={event => setCountry(event.target.value as keyof typeof locations)} required className={inputStyle}>
            {(Object.keys(locations) as (keyof typeof locations)[]).map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label className="block">Postal code
          <select key={country} name="zip" required defaultValue="" className={inputStyle}>
            <option value="" disabled>Select postal code</option>
            {locations[country].map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label className="block">Testing centre
          <select name="centre" required defaultValue="" className={inputStyle}>
            <option value="" disabled>Select a centre</option>
            {centres.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="flex gap-2"><Calendar size={17} />Date</span>
            <input type="date" name="date" min={minimumDate} value={date}
              onChange={event => setDate(event.target.value)} required className={inputStyle} />
          </label>
          <label className="block"><span className="flex gap-2"><Clock size={17} />Time</span>
            <input type="time" name="time" required className={inputStyle} />
          </label>
        </div>
      </ServiceForm>
    </section>
  );
}
