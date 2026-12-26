import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { pieChartData } from "../constants/dummydata";
import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

export const PieChart = () => {
  return (
    <div className="w-full h-80">
      <Pie
        data={pieChartData}
        options={{
          maintainAspectRatio: false,
          layout: {
            padding: 70,
          },
          plugins: {
            legend: {
              display: false,
            },
            datalabels: {
              color: (context) =>
                context.dataset.backgroundColor[context.dataIndex],

              formatter: (value, context) =>
                context.chart.data.labels[context.dataIndex],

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
    </div>
  );
};
