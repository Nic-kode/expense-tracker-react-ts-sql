import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { useMemo } from "react";
import type { Category, Transaction } from "../../types/types";
import { colorList } from "../../constants/dummydata";
import { centsToEuros } from "../../utils/formatMoney";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

interface Props {
  transactions: Transaction[] | null;
  categories: Category[] | null;
}

export const SpendingPieChart = ({ transactions, categories }: Props) => {
  const expCategories = useMemo(() => {
    return (
      categories
        ?.filter((cat) => cat.type === "expense")
        .map((cat) => {
          const totalAmount =
            transactions
              ?.filter((trans) => trans.category_id === cat.id)
              .reduce((acc, trans) => acc + trans.amount, 0) ?? 0;

          return {
            ...cat,
            totalAmount,
          };
        })
        .filter((cat) => cat.totalAmount > 0)
        .map((cat) => ({
          ...cat,
          totalAmount: centsToEuros(cat.totalAmount),
        })) ?? []
    );
  }, [transactions, categories]);

  const chartData = useMemo(() => {
    return {
      labels: expCategories.map((cat) => cat.name),
      datasets: [
        {
          label: "Money Spent",
          data: expCategories.map((cat) => cat.totalAmount),
          backgroundColor: expCategories.map(
            (_, index) => colorList[index % colorList.length]
          ),
          hoverOffset: 8,
        },
      ],
    };
  }, [expCategories]);

  return (
    <div className="w-full h-80">
      {expCategories.length > 0 ? (
        <Pie
          data={chartData}
          options={{
            maintainAspectRatio: false,
            layout: {
              padding: 70,
            },
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                callbacks: {
                  label: (context) =>
                    `Money Spent: $${Number(context.raw).toLocaleString(
                      "es-ES"
                    )}`,
                },
              },
              datalabels: {
                color: (context) => {
                  const colors = context.dataset.backgroundColor;

                  if (Array.isArray(colors)) {
                    return colors[context.dataIndex] ?? "#ffffff";
                  }

                  return typeof colors === "string" ? colors : "#ffffff";
                },

                formatter: (_, context) =>
                  context.chart.data.labels?.[context.dataIndex] ?? "",

                anchor: "end",
                align: "end",
                offset: 2,
                clamp: true,
                clip: false,

                font: {
                  size: 14,
                  weight: "bold",
                },
              },
            },
          }}
        />
      ) : (
        <div className="h-full flex justify-center items-center text-gray-400">
          No expenses by category yet.
        </div>
      )}
    </div>
  );
};
