"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LogOut } from "lucide-react";
import LoginForm from "@/components/login-form";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";
import { services } from "@/components/service-form";
import type { Account } from "@/lib/assessment";

type Notice = {
  title: string;
  message: string;
  button: string;
  next: "dashboard" | "assessment" | "stay";
};

export default function ServicesPage() {
  const [account, setAccount] = useState<Account | null>(null);
  const [screen, setScreen] = useState<"profile" | "assessment" | "candidates">("assessment");
  const [notice, setNotice] = useState<Notice | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    services().then(result => {
      if (active && result.account) {
        setAccount(result.account);
        setScreen(result.account.role === "employer" ? "profile" : "assessment");
      }
    }).catch(() => {}).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const signIn = (user: Account, registered: boolean) => {
    setAccount(user);
    setScreen(user.role === "employer" ? "profile" : "assessment");
    if (registered) setNotice({
      title: "Thank you for registering",
      message: `Your ${user.role} account was saved. Continue to the SkillKwiz demo dashboard.`,
      button: "Continue",
      next: "dashboard",
    });
  };

  const continueFromNotice = () => {
    const next = notice?.next;
    setNotice(null);
    if (next === "assessment") setScreen("assessment");
  };

  const signOut = async () => {
    const data = new FormData();
    data.set("action", "logout");
    try {
      await services(data);
    } catch {
      setNotice({
        title: "Could not sign out",
        message: "The sign-out request failed. Check your connection and retry.",
        button: "Close",
        next: "stay",
      });
      return;
    }
    setAccount(null);
  };

  if (loading) return (
    <div className="relative min-h-[60vh] bg-[#050e2d] px-4 py-16 text-white">
      <p role="status" className="mx-auto max-w-md text-center">Checking your session…</p>
    </div>
  );

  return (
    <div className="relative min-h-[60vh] overflow-x-hidden bg-[#050e2d] px-4 pb-12 pt-8">
      <div className="absolute inset-0 overflow-hidden">
        <Image src="/images/servicespage/services-bg.png" alt="" fill priority className="object-cover" />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl">
        {!account ? (
          <div className="mx-auto max-w-xl rounded-lg bg-gradient-to-r from-[#3a4a7b]/95 to-[#637394]/95 p-5 shadow-xl backdrop-blur-sm sm:p-8">
            <LoginForm onLogin={signIn} />
          </div>
        ) : (
          <section className="rounded-lg bg-gradient-to-r from-[#3a4a7b]/95 to-[#637394]/95 p-4 text-white shadow-xl backdrop-blur-sm sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm">Signed in as <span className="font-semibold">{account.email}</span></p>
              <button type="button" onClick={signOut} className="flex items-center gap-2 rounded border border-white/40 px-4 py-2 hover:bg-white/10">
                <LogOut size={18} /> Sign out
              </button>
            </div>
            {account.role === "employee" ? (
              <ScheduleAssessment onScheduled={() => setNotice({
                title: "Thank you",
                message: "Your sample slot request was saved on this server.",
                button: "Continue",
                next: "assessment",
              })} />
            ) : (
              <>
                <div role="tablist" aria-label="Employer dashboard" className="mb-5 grid grid-cols-3 gap-1 rounded-lg bg-[#b8bdc7]">
                  {([
                    ["profile", "Profile"], ["assessment", "Assessment Request"], ["candidates", "Candidate List"],
                  ] as const).map(([value, label]) => (
                    <button key={value} type="button" role="tab" aria-selected={screen === value}
                      onClick={() => setScreen(value)}
                      className={`rounded px-2 py-3 text-sm font-medium sm:px-4 ${screen === value ? "bg-[#2d5184] text-white" : "text-slate-900"}`}>
                      {label}
                    </button>
                  ))}
                </div>
                {screen === "profile" && <EmployerProfile account={account} />}
                {screen === "assessment" && <EmployerAssessmentRequest onSubmitted={() => setNotice({
                  title: "Thank you",
                  message: "Your sample assessment request was saved on this server.",
                  button: "Continue",
                  next: "stay",
                })} />}
                {screen === "candidates" && <EmployerCandidateList />}
              </>
            )}
          </section>
        )}
      </div>
      <SuccessMessage open={!!notice} title={notice?.title ?? ""} message={notice?.message ?? ""}
        buttonText={notice?.button ?? "Continue"} onContinue={continueFromNotice} />
    </div>
  );
}
