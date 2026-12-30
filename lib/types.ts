import type { ExperienceLevel, StudyYear } from "@/lib/constants";

export interface RegistrationDocument {
  regCode: string;
  phone: string;
  passwordHash: string;
  fullName: string;
  department: string;
  year: StudyYear;
  rollNumber: string;
  experience: ExperienceLevel;
  bringLaptop: boolean;
  consentContact: true;
  createdAt: Date;
  updatedAt: Date;
}

export interface RegistrationDTO {
  id: string;
  regCode: string;
  phone: string;
  fullName: string;
  department: string;
  year: StudyYear;
  rollNumber: string;
  experience: ExperienceLevel;
  bringLaptop: boolean;
  consentContact: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminStatsDTO {
  total: number;
  withLaptop: number;
  beginners: number;
  intermediate: number;
  advanced: number;
  topDepartment: string;
}
