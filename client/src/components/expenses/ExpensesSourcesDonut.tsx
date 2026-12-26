import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions,
  Chart,
} from "chart.js";
import { expensesSourcesDonutData } from "../../constants/dummydata";

ChartJS.register(ArcElement, Tooltip, Legend);

export const ExpensesSourcesDonut = () => {
  const options: ChartOptions<"doughnut"> = {
    cutout: "70%",
    plugins: {
      datalabels: {
        color: "#ffffff",
        font: {
          family: "Inter",
          weight: "bold",
          size: 12,
        },
      },
      legend: {
        position: "bottom",
        labels: {
          color: "#ffffff",
          font: {
            family: "Inter",
            size: 12,
            weight: "bold",
          },
          padding: 20,
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
    },
  };

  return (
    <div className="min-w-0 w-full relative h-[300px] max-h-[300px] flex-1 justify-center flex">
      <Doughnut
        options={options}
        data={expensesSourcesDonutData}
        plugins={[centerTextPlugin]}
      />
    </div>
  );
};

const centerTextPlugin = {
  id: "centerText",
  afterDraw(chart: Chart<"doughnut">) {
    const { ctx, chartArea } = chart;

    if (!chartArea) return;

    const total = expensesSourcesDonutData.datasets[0].data.reduce(
      (acc, value) => acc + value,
      0
    );

    const x = (chartArea.left + chartArea.right) / 2;
    const y = (chartArea.top + chartArea.bottom) / 2;

    ctx.save();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = "bold 20px inter";
    ctx.fillStyle = "#f25138";
    ctx.fillText(`- ${total}€`, x, y);

    ctx.restore();
  },
};
