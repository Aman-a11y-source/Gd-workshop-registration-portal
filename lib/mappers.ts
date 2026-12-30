import type { WithId } from "mongodb";
import type { RegistrationDocument, RegistrationDTO } from "@/lib/types";

export function toRegistrationDTO(
  doc: WithId<RegistrationDocument>
): RegistrationDTO {
  return {
    id: doc._id.toHexString(),
    regCode: doc.regCode,
    phone: doc.phone,
    fullName: doc.fullName,
    department: doc.department,
    year: doc.year,
    rollNumber: doc.rollNumber ?? "",
    experience: doc.experience,
    bringLaptop: Boolean(doc.bringLaptop),
    consentContact: Boolean(doc.consentContact),
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}
