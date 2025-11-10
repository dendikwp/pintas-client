export function addSeparator(value) {
  try {
    const formattedValue = value.toString().replace(/\D/g, "");
    const numberWithSeparator = formattedValue.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      "."
    );
    return numberWithSeparator;
  } catch {
    return "0"
  }
}

export function removeSeparator(input) {
  const stringWithoutSeparator = input.toString().replace(/\D/g, "");
  const number = parseInt(stringWithoutSeparator, 10);
  return number;
}
