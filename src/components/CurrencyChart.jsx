import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { color } from "chart.js/helpers";

ChartJS.register(CategoryScale, LinearScale, LogarithmicScale, PointElement, LineElement, Title, Tooltip, Legend);

const CurrencyChart = () => {
  const [chartData, setChartData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBinanceData = async () => {
      try {

        const response = await fetch("https://api.binance.com/api/v3/ticker/price");
        const data = await response.json();

        const desiredPairs = ["BTCUSDT", "ETHUSDT", "DOGEUSDT", "BNBUSDT", "XRPUSDT", "ADAUSDT","SOLUSDT","TONUSDT"];
        const filteredData = data.filter((item) => desiredPairs.includes(item.symbol));

        const labels = filteredData.map((item) => item.symbol.replace("USDT", ""));
        const prices = filteredData.map((item) => parseFloat(item.price));

        setChartData({
          labels,
          datasets: [
            {
              label: "Prix Crypto (USDT)",
              data: prices,
              backgroundColor: "rgba(222, 219, 46, 0.2)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              
            },
          ],
        });
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Binance data:", error);
      }
    };

    fetchBinanceData();
  }, []);

  return loading ? (
    <p>Loading chart...</p>
  ) : (
    <div className="chartdiv">
      <h2>Prix De Crypto  USD</h2>
      <Line
        data={chartData}
        options={{
          scales: {
            x: {
                ticks: {
                  color: "gold",
                },
              },
            y: {
              type: "logarithmic",
              title: {
                display: true,
                text: "Prix",
                
              },
              ticks: {

                color:"green",
                callback: function (value) {
                  return Number(value).toLocaleString();
                },
              },
            },
          },
        }}
      />
    </div>
  );
};

export default CurrencyChart;
