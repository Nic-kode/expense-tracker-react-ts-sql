import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import type { Transaction } from "../../types/types";
import { useMemo } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  transactions: Transaction[] | null;
  selectedMonths: number;
}

export const ExpensesLineChart = ({ transactions, selectedMonths }: Props) => {
  const chartData = useMemo(() => {
    const currentDate = new Date();

    const months = Array.from({ length: selectedMonths }, (_, i) => {
      const date = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - (selectedMonths - 1 - i),
        1
      );

      return {
        year: date.getFullYear(),
        month: date.getMonth(),
        label: date.toLocaleString("en-US", { month: "short" }),
        total: 0,
      };
    });

    transactions
      ?.filter((trans) => trans.type === "expense")
      .forEach((trans) => {
        const transactionDate = new Date(trans.date);

        const month = months.find(
          (m) =>
            m.year === transactionDate.getFullYear() &&
            m.month === transactionDate.getMonth()
        );

        if (month) {
          month.total += trans.amount;
        }
      });

    return {
      labels: months.map((m) => m.label),
      datasets: [
        {
          label: "Expense",
          data: months.map((m) => m.total / 100),
          borderColor: "#ff7063",
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 4,
          cubicInterpolationMode: "monotone" as const,
        },
      ],
    };
  }, [transactions, selectedMonths]);

  const options = {
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return <Line options={options} data={chartData} />;
};
