export function useMoneyMask() {
  const formatWithSpaces = (value?: string | number | null) => {
    if (value === undefined || value === null) return "0";
    const numeric = value.toString().replace(/\D/g, "");
    return numeric.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return { formatWithSpaces };
}
