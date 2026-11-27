export function formatNairaInput(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function parseNairaInput(value: string) {
  return Number(value.replace(/\D/g, ""));
}
