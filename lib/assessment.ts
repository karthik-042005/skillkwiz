export type Role = "employee" | "employer";

export interface Account {
  role: Role;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  department?: string;
}

export const departments = ["Human Resources", "Engineering", "Marketing", "Sales", "Finance"] as const;
export const employers = ["Microsoft", "Google", "Amazon", "Facebook"] as const;
export const locations = {
  India: ["110001", "110002"],
  "United States": ["10001", "94105"],
  "United Kingdom": ["SW1A 1AA", "EC1A 1BB"],
};
export const centres = ["Centre 1", "Centre 2"] as const;

export const requestOptions = {
  identity: ["PAN Card", "Aadhar Card", "Voter ID", "Passport"],
  job: ["IT", "Accounting", "Finance", "Law", "Pharmacy", "Architecture"],
  family: ["Programming Languages", "Frameworks", "Databases"],
  division: ["HR", "Finance", "Operations"],
  team: ["Talent Acquisition", "Recruitment", "Staffing"],
  unit: ["TA-BU1", "TA-BU2", "TA-BU3"],
  card: ["ICIC Card", "HDFC Card", "SBI Card", "Axis Card"],
} as const;

export const skills = ["C++", "Python", "C#", "Java", "SQL", "React"] as const;
export const maxResumeSize = 2 * 1024 * 1024;
