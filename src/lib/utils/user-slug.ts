export function getUserSlug(
  employeeCode: string,
  firstName: string,
  lastName: string,
) {
  const name = `${firstName}-${lastName}`
    .toLowerCase()
    .replace(/\s+/g, "-");

  return `${employeeCode}-${name}`;
}