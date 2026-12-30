export const calculateNextPaymentDate = (
  date: string,
  recurrenceType: string,
  fromDate: Date = new Date()
): string => {
  const originalDate = new Date(`${date}T12:00:00`);

  if (Number.isNaN(originalDate.getTime())) {
    throw new Error("Invalid transaction date");
  }

  const originalDay = originalDate.getDate();

  const addInterval = (currentDate: Date): Date => {
    const nextDate = new Date(currentDate);

    switch (recurrenceType) {
      case "daily":
        nextDate.setDate(nextDate.getDate() + 1);
        break;

      case "weekly":
        nextDate.setDate(nextDate.getDate() + 7);
        break;

      case "monthly":
        nextDate.setDate(1);
        nextDate.setMonth(nextDate.getMonth() + 1);
        nextDate.setDate(
          Math.min(
            originalDay,
            new Date(
              nextDate.getFullYear(),
              nextDate.getMonth() + 1,
              0
            ).getDate()
          )
        );
        break;

      case "quarterly":
        nextDate.setDate(1);
        nextDate.setMonth(nextDate.getMonth() + 3);
        nextDate.setDate(
          Math.min(
            originalDay,
            new Date(
              nextDate.getFullYear(),
              nextDate.getMonth() + 1,
              0
            ).getDate()
          )
        );
        break;

      case "yearly":
        nextDate.setDate(1);
        nextDate.setFullYear(nextDate.getFullYear() + 1);
        nextDate.setDate(
          Math.min(
            originalDay,
            new Date(
              nextDate.getFullYear(),
              nextDate.getMonth() + 1,
              0
            ).getDate()
          )
        );
        break;

      default:
        throw new Error("Invalid recurrence type");
    }

    return nextDate;
  };

  let nextDate = new Date(originalDate);

  while (nextDate <= fromDate) {
    nextDate = addInterval(nextDate);
  }

  return [
    nextDate.getFullYear(),
    String(nextDate.getMonth() + 1).padStart(2, "0"),
    String(nextDate.getDate()).padStart(2, "0"),
  ].join("-");
};
