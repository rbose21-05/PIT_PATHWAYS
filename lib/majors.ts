export const MAJORS = [{ id: "cs", label: "CS" }] as const;

export type MajorId = (typeof MAJORS)[number]["id"];

/**
 * Catalog courses a Computer Science major cannot enroll in.
 * Enrollment notes are in data/courses.json. Courses not listed here stay visible,
 * including courses someone added in the app.
 */
const CS_CLOSED = new Set([
  "architecture-404",
  "art-394ei",
  "ce-engin-487",
  "comm-377",
  "comm-427",
  "comm-494li",
  "ec-eng-150",
  "edu-393b",
  "finance-408",
  "geograph-585",
  "japanese-383",
  "legal-342",
  "legal-390c",
  "legal-391c",
  "mgmt-462",
  "mi-eng-550",
]);

export function isMajorId(value: string): value is MajorId {
  return MAJORS.some((major) => major.id === value);
}

export function courseMatchesMajor(courseId: string, majorId: string) {
  if (!isMajorId(majorId)) return true;
  if (majorId === "cs") return !CS_CLOSED.has(courseId);
  return true;
}
