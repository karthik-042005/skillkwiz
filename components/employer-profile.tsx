import { Edit } from "lucide-react";
import type { Account } from "@/lib/assessment";

export default function EmployerProfile({ account }: { account: Account }) {
  return (
    <div className="rounded-lg bg-white/10 p-6 text-white">
      <div className="flex size-24 items-center justify-center rounded-full bg-[#76e2e7] text-3xl font-bold text-[#00418d]">
        {`${account.firstName[0]} ${account.lastName[0]}`}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">{account.firstName} {account.lastName}</h2>
          <h3 className="mt-2 text-xl">{account.company}</h3>
          <p className="mt-2">{account.department}</p>
          <p className="mt-1 break-all">{account.email}</p>
          <p>{account.phone}</p>
        </div>
        <Edit aria-hidden="true" className="size-6 opacity-60" />
      </div>
    </div>
  );
}
