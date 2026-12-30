"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { departments } from "@/lib/assessment";
import { ContactFields, inputStyle, ServiceForm } from "@/components/service-form";
import type { Account, Role } from "@/lib/assessment";

export default function LoginForm({
  onLogin,
}: {
  onLogin: (account: Account, registered: boolean) => void;
}) {
  const [role, setRole] = useState<Role>("employee");
  const [signup, setSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="text-white">
      <h1 className="mb-2 text-center text-3xl font-semibold">
        {signup ? "Create your account" : "Login"}
      </h1>
      <p className="mb-8 text-center text-gray-300">
        {signup ? "Register with your email and password." : "Sign in to access your account"}
      </p>
      <ServiceForm action={signup ? "signup" : "login"} onSuccess={account => {
        if (account) onLogin(account, signup);
      }} submitLabel={signup ? "Create account" : "Login"}>
        <input type="hidden" name="role" value={role} />
        <div className="grid grid-cols-2 gap-3">
          {(["employee", "employer"] as const).map(value => (
            <button key={value} type="button" aria-pressed={role === value}
              onClick={() => setRole(value)}
              className={`rounded-md px-3 py-3 capitalize text-white focus-visible:outline focus-visible:outline-cyan-300 ${
                role === value ? "bg-blue-600" : "bg-slate-700"
              }`}>
              {value === "employee" ? "👤 Employee" : "🏢 Employer"}
            </button>
          ))}
        </div>
        {signup && <ContactFields />}
        {signup && role === "employer" && (
          <div className="space-y-4">
            <label className="block">Company
              <input name="company" required maxLength={120} className={inputStyle} autoComplete="organization" />
            </label>
            <label className="block">Department
              <select name="department" required defaultValue="" className={inputStyle}>
                <option value="" disabled>Select a department</option>
                {departments.map(value => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="block">Authorization to pay
              <select name="authorized" required defaultValue="" className={inputStyle}>
                <option value="" disabled>Select one</option>
                <option value="yes">Yes</option><option value="no">No</option>
              </select>
            </label>
            <label className="block">Authorization details (required if authorized)
              <input name="authorizationDetails" maxLength={200} className={inputStyle} />
            </label>
          </div>
        )}
        {!signup && <label htmlFor="login-email" className="block">Email</label>}
        {!signup && <div className="relative">
          <Mail aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 size-5 text-gray-400" />
          <input id="login-email" name="email" type="email" autoComplete="email" required maxLength={254}
            className={inputStyle + " pl-10"} />
        </div>}
        <label htmlFor="login-password" className="block">Password</label>
        <div className="relative">
          <Lock aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 size-5 text-gray-400" />
          <input id="login-password" name="password" type={showPassword ? "text" : "password"}
            autoComplete={signup ? "new-password" : "current-password"} required minLength={signup ? 8 : 1}
            maxLength={128} className={inputStyle + " px-10"} />
          <button type="button" aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(value => !value)}
            className="absolute right-2 top-2.5 grid size-9 place-items-center rounded hover:bg-slate-700">
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {signup && <label className="block">Confirm password
          <input name="confirmPassword" type={showPassword ? "text" : "password"} required minLength={8} maxLength={128}
            autoComplete="new-password" className={inputStyle} />
        </label>}
        {!signup && <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="remember" /> Keep me signed in for seven days
        </label>}
        <button type="button" className="mx-auto block text-sm text-cyan-300 hover:underline"
          onClick={() => setSignup(value => !value)}>
          {signup ? "Already registered? Sign in" : "Don’t have an account? Sign Up"}
        </button>
      </ServiceForm>
    </div>
  );
}
