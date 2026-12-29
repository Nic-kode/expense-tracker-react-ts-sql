// utils/formatMoney.ts

// 2005 -> 20.05
export const centsToEuros = (cents: number): string => {
  const euros = cents / 100;

  return euros.toLocaleString("es-ES", {
    minimumFractionDigits: euros % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
};

export const removeDotsEuros = (euros: string): number => {
  const splitted = euros.split(".");
  return Number(splitted[0] + splitted[2]);
};

// "20,05" -> 2005
// "20" -> 2000
export const eurosToCents = (euros: string | number): number => {
  const normalized = String(euros).replace(",", ".");
  return Math.round(Number(normalized) * 100);
};
