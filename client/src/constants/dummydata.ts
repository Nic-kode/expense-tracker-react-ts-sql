import type { ChartData } from "chart.js";

const labels = ["Option_1", "Option_2", "Option_3", "Option_4", "Option_5"];
const monthLabels = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const colorList = [
  "#9113a4",
  "#2f6690",
  "#4daa57",
  "#ffba08",
  "#f95738",
  "#e63946",
  "#212529",
  "#adb5bd",
  "#f8f9fa",
];

//Dashboard
export const pieChartData: ChartData<"pie", number[], string> = {
  labels,
  datasets: [
    {
      label: "Money Spent",
      data: [200, 30, 50, 90, 120],
      backgroundColor: labels.map(
        (_, index) => colorList[index % colorList.length]
      ),
      hoverOffset: 8,
    },
  ],
};

//Income
export const incomeSource = new Map([
  ["Salary", 2000],
  ["Freelance", 500],
  ["Investments", 300],
]);

export const incomeLineChartData: ChartData<"line", number[], string> = {
  labels: monthLabels.slice(0, 6),
  datasets: [
    {
      label: "",
      data: [2000, 2500, 2300, 1900, 2000, 2500],
      borderColor: "green",
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 4,
      cubicInterpolationMode: "monotone",
    },
  ],
};

export const incomeSourcesDonutData: ChartData<"doughnut", number[], string> = {
  labels: Array.from(incomeSource.keys()),
  datasets: [
    {
      label: "Money Spent",
      data: Array.from(incomeSource.values()),
      backgroundColor: Array.from(incomeSource.keys()).map(
        (_, index) => colorList[index % colorList.length]
      ),
      hoverOffset: 8,
    },
  ],
};

// Expenses
export const expensesSource = new Map([
  ["Rent", 560],
  ["Food", 500],
  ["School", 300],
]);

export const expensesLineChartData: ChartData<"line", number[], string> = {
  labels: monthLabels.slice(0, 6),
  datasets: [
    {
      label: "",
      data: [1000, 1200, 900, 1100, 1400, 1250],
      borderColor: "red",
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 4,
      cubicInterpolationMode: "monotone",
    },
  ],
};

export const expensesSourcesDonutData: ChartData<"doughnut", number[], string> =
  {
    labels: Array.from(expensesSource.keys()),
    datasets: [
      {
        label: "Money Spent",
        data: Array.from(expensesSource.values()),
        backgroundColor: Array.from(expensesSource.keys()).map(
          (_, index) => colorList[index % colorList.length]
        ),
        hoverOffset: 8,
      },
    ],
  };
