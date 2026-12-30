import type { Filter } from "mongodb";
import type { RegistrationDocument } from "@/lib/types";
import { EXPERIENCE_LEVELS, STUDY_YEARS } from "@/lib/constants";
import { escapeRegex } from "@/lib/validation";

export function buildRegistrationFilter(
  params: URLSearchParams
): Filter<RegistrationDocument> {
  const filter: Filter<RegistrationDocument> = {};

  const year = params.get("year")?.trim();
  if (year && (STUDY_YEARS as readonly string[]).includes(year)) {
    filter.year = year as RegistrationDocument["year"];
  }

  const experience = params.get("experience")?.trim();
  if (
    experience &&
    (EXPERIENCE_LEVELS as readonly string[]).includes(experience)
  ) {
    filter.experience = experience as RegistrationDocument["experience"];
  }

  const laptop = params.get("laptop")?.trim();
  if (laptop === "yes") filter.bringLaptop = true;
  if (laptop === "no") filter.bringLaptop = false;

  const q = params.get("q")?.trim();
  if (q && q.length > 0) {
    const safe = escapeRegex(q.slice(0, 64));
    const rx = { $regex: safe, $options: "i" };
    filter.$or = [
      { fullName: rx },
      { phone: rx },
      { department: rx },
      { rollNumber: rx },
      { regCode: rx },
    ];
  }

  return filter;
}
