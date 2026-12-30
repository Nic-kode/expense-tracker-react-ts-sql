import type { ChartData } from "chart.js";

const labels = ["Option_1", "Option_2", "Option_3", "Option_4", "Option_5"];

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
