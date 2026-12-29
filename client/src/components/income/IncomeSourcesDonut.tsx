import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions,
  Chart,
  type ChartData,
} from "chart.js";
import { colorList } from "../../constants/dummydata";
import type { Transaction } from "../../types/types";
import { centsToEuros } from "../../utils/formatMoney";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  transactions: Transaction[] | null;
}

export const IncomeSourcesDonut = ({ transactions }: Props) => {
  const filteredTransactions = transactions?.filter(
    (transaction) => transaction.type === "income" && transaction.is_recurring
  );

  const totalAmount = filteredTransactions?.reduce((acc, trans) => {
    return acc + trans.amount;
  }, 0);

  console.log("total", totalAmount);

  const incomeSourcesDonutData: ChartData<"doughnut", number[], string> = {
    labels: filteredTransactions?.map((trans) => trans.name),
    datasets: [
      {
        label: "Money",
        data: filteredTransactions?.map((trans) => trans.amount) ?? [],
        backgroundColor: filteredTransactions?.map(
          (_, index) => colorList[index % colorList.length]
        ),
        hoverOffset: 8,
      },
    ],
  };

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
        formatter: (value: number) => {
          return `${centsToEuros(value)} €`;
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw as number;
            return ` ${centsToEuros(value)} €`;
          },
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
        key={totalAmount}
        options={options}
        data={incomeSourcesDonutData}
        plugins={[centerTextPlugin(totalAmount ?? 0)]}
      />
    </div>
  );
};

const centerTextPlugin = (totalAmount: number) => ({
  id: "centerText",
  afterDraw(chart: Chart<"doughnut">) {
    const { ctx, chartArea } = chart;

    if (!chartArea) return;

    const x = (chartArea.left + chartArea.right) / 2;
    const y = (chartArea.top + chartArea.bottom) / 2;

    ctx.save();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = "bold 20px Inter";
    ctx.fillStyle = "#4ede7e";
    ctx.fillText(`${centsToEuros(totalAmount)}€`, x, y);

    ctx.restore();
  },
});
