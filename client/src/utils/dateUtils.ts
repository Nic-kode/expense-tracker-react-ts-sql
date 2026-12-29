export const calculateNextPaymentDate = (
  date: string,
  recurrenceType: string
): string => {
  const nextDate = new Date(`${date}T12:00:00`);

  switch (recurrenceType) {
    case "daily":
      nextDate.setDate(nextDate.getDate() + 1);
      break;

    case "weekly":
      nextDate.setDate(nextDate.getDate() + 7);
      break;

    case "monthly":
      nextDate.setMonth(nextDate.getMonth() + 1);
      break;

    case "quarterly":
      nextDate.setMonth(nextDate.getMonth() + 3);
      break;

    case "yearly":
      nextDate.setFullYear(nextDate.getFullYear() + 1);
      break;
  }

  return nextDate.toISOString().split("T")[0];
};
