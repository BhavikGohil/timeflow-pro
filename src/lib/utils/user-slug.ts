export function getUserSlug(
  employeeCode: string,
  firstName: string,
  lastName: string,
) {
  return `${employeeCode}-${firstName}-${lastName}`
    .toLowerCase()
    .replace(/\s+/g, "-");
}

