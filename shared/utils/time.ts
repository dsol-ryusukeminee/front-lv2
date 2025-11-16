export function getTargetDate(basis: number) {
  const date = new Date();
  date.setDate(date.getDate() - basis);
  return date.toISOString().split('T')[0]
}

