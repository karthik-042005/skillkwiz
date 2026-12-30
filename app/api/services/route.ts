import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  centres, departments, employers, locations, maxResumeSize, requestOptions, skills,
} from "@/lib/assessment";
import { clearLoginFailures, createAccount, createSession, findAccount, getSession, hashPassword, loginAttempts, recordLoginFailure, removeSession, saveRequest, saveSchedule, verifyPassword } from "@/lib/service-store";

export const runtime = "nodejs";
const cookie = "skillkwiz_session";
const email = z.string().trim().email("Enter a valid email address.").max(254).toLowerCase();
const role = z.enum(["employee", "employer"]);
const name = z.string().trim().max(80).regex(/\p{L}/u, "Enter a name containing letters.");
const contact = {
  firstName: name,
  lastName: name,
  email,
  phone: z.string().trim().regex(/^\+?[\d ().-]+$/, "Enter a valid phone number.")
    .transform(value => value.replace(/[ ().-]/g, ""))
    .pipe(z.string().regex(/^\+?[0-9]{7,15}$/, "Enter a phone number with 7 to 15 digits.")),
};
const credentials = z.object({ role, email, password: z.string().min(1).max(128) });
const registration = z.object({
  ...contact, role,
  password: z.string().min(8, "Use at least 8 characters.").max(128)
    .refine(value => value.trim().length >= 8, "Use at least 8 characters excluding outer spaces."),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, "Passwords do not match.");
const employer = z.object({
  company: z.string().trim().min(1, "Enter your company.").max(120),
  department: z.enum(departments),
  authorized: z.enum(["yes", "no"]),
  authorizationDetails: z.string().trim().max(200).optional(),
}).refine(data => data.authorized === "no" || !!data.authorizationDetails,
  "Enter your authorization details.");
const schedule = z.object({
  employer: z.enum(employers),
  country: z.enum(["India", "United States", "United Kingdom"]),
  zip: z.string(),
  centre: z.enum(centres),
  slot: z.string().datetime().refine(value => Date.parse(value) > Date.now(),
    "Choose a future date and time."),
}).refine(data => locations[data.country].includes(data.zip), "Choose a valid postal code.");
const assessment = z.object({
  ...contact,
  identity: z.enum(requestOptions.identity),
  job: z.enum(requestOptions.job),
  family: z.enum(requestOptions.family),
  division: z.enum(requestOptions.division),
  team: z.enum(requestOptions.team),
  unit: z.enum(requestOptions.unit),
  card: z.enum(requestOptions.card),
  skills: z.array(z.enum(skills)).min(1, "Choose at least one skill.").max(skills.length),
});

const failure = (error: string, status = 400) => NextResponse.json({ error }, { status });
const unavailable = () => failure("Storage is unavailable. Please try again later.", 503);

async function readResume(file: FormDataEntryValue | null, required: boolean) {
  if (!file || typeof file === "string" || !file.size) {
    return required ? "Choose a resume file." : null;
  }
  if (file.size > maxResumeSize) return "The resume must be 2 MB or smaller.";
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = file.name.split(".").pop()?.toLowerCase();
  const header = bytes.subarray(0, 4).toString("hex");
  if ((ext === "pdf" && header === "25504446") ||
      (ext === "doc" && header === "d0cf11e0") ||
      (ext === "docx" && header === "504b0304" && bytes.includes("word/document.xml"))) {
    return bytes;
  }
  return "Choose a valid PDF, DOC or DOCX resume.";
}

export async function GET(request: NextRequest) {
  try {
    const current = await getSession(request.cookies.get(cookie)?.value);
    return NextResponse.json({ account: current?.account ?? null }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return unavailable();
  }
}

export async function POST(request: NextRequest) {
  // The custom header requires a same-origin fetch. No cross-origin requests are allowed.
  if (request.headers.get("x-skillkwiz") !== "1" ||
      request.headers.get("sec-fetch-site") === "cross-site") {
    return failure("Please submit from SkillKwiz.", 403);
  }
  if (Number(request.headers.get("content-length")) > maxResumeSize + 32768) {
    return failure("File too large. Use a resume up to 2 MB.", 413);
  }
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return failure("The form could not be read. Please try again.");
  }
  const fields = Object.fromEntries(form);
  const token = request.cookies.get(cookie)?.value;
  try {
    if (fields.action === "logout") {
      await removeSession(token);
      const response = NextResponse.json({ account: null });
      response.cookies.delete(cookie);
      return response;
    }

    if (fields.action === "signup" || fields.action === "login") {
      let id: number;
      if (fields.action === "signup") {
        const { password, confirmPassword: _, ...user } = registration.parse(fields);
        const profile = user.role === "employer" ? { ...user, ...employer.parse(fields) } : user;
        const resume = user.role === "employee" ? await readResume(form.get("resume"), false) : null;
        if (typeof resume === "string") return failure(resume);
        const hash = await hashPassword(password);
        const result = await createAccount(profile, hash, resume);
        if (!result) return failure("This email is already registered. Please sign in.", 409);
        id = Number(result.id);
      } else {
        const input = credentials.parse(fields);
        if (await loginAttempts(input.email) >= 8) return failure("Too many attempts. Try again in 10 minutes.", 429);
        const row = await findAccount(input.email, input.role);
        const valid = await verifyPassword(input.password, row?.password_hash as string | undefined);
        if (!valid || !row) {
          await recordLoginFailure(input.email);
          return failure("Check your role, email and password.", 401);
        }
        await clearLoginFailures(input.email);
        id = Number(row.id);
      }

      const remember = fields.remember === "on";
      const lifetime = remember ? 7 * 86400 : 12 * 3600;
      const newToken = await createSession(id, token, lifetime);
      const response = NextResponse.json({ account: (await getSession(newToken))?.account });
      response.cookies.set(cookie, newToken, {
        httpOnly: true, sameSite: "lax", path: "/",
        secure: request.nextUrl.protocol === "https:" || request.headers.get("x-forwarded-proto") === "https",
        maxAge: remember ? lifetime : undefined,
      });
      return response;
    }

    const current = await getSession(token);
    if (!current) return failure("Your session has expired. Sign in again.", 401);
    if (fields.action === "schedule" && current.account.role === "employee") {
      const data = schedule.parse(fields);
      if (!await saveSchedule(current.id, data, data.slot)) return failure("You already requested this time. Choose another slot.", 409);
    } else if (fields.action === "request" && current.account.role === "employer") {
      const data = assessment.parse({ ...fields, skills: form.getAll("skills") });
      const resume = await readResume(form.get("resume"), true);
      if (typeof resume === "string") return failure(resume);
      await saveRequest(current.id, data, resume as Buffer);
    } else {
      return failure("This action is not available for your account.", 403);
    }
    return NextResponse.json({ saved: true });
  } catch (error) {
    if (error instanceof z.ZodError) return failure(error.issues[0].message);
    return unavailable();
  }
}
