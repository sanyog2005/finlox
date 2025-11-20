import React, { useEffect, useRef, useState } from 'react';
import { Chart, TimeScale, LinearScale, Tooltip, Legend } from 'chart.js';
import 'chartjs-adapter-date-fns';
import { CandlestickController, CandlestickElement } from 'chartjs-chart-financial';
import { enUS } from 'date-fns/locale';

// ✅ Register Chart.js components
Chart.register(
  CandlestickController,
  CandlestickElement,
  TimeScale,
  LinearScale,
  Tooltip,
  Legend
);

// ✅ Generate initial mock data for each market
const generateInitialData = (basePrice) => {
  const now = Date.now();
  const data = [];
  for (let i = 10; i > 0; i--) {
    const time = now - i * 60000;
    const open = basePrice + Math.random() * 10 - 5;
    const high = open + Math.random() * 10;
    const low = open - Math.random() * 10;
    const close = low + Math.random() * (high - low);
    data.push({ x: time, o: open, h: high, l: low, c: close });
  }
  return data;
};

// ✅ Market configurations
const marketConfigs = {
  NIFTY50: { label: 'NIFTY 50', base: 22000 },
  BANKNIFTY: { label: 'BANKNIFTY', base: 48500 },
  SENSEX: { label: 'SENSEX', base: 72500 },
  FINNIFTY: { label: 'FINNIFTY', base: 23000 },
};

function Market() {
  const [selectedMarket, setSelectedMarket] = useState('NIFTY50');
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const chartData = useRef(generateInitialData(marketConfigs[selectedMarket].base));

  // ✅ Function to generate a new random candle
  const generateNewCandle = (lastCandle) => {
    const newTime = lastCandle.x + 60000;
    const open = lastCandle.c;
    const high = Math.max(open + Math.random() * 10, open);
    const low = Math.min(open - Math.random() * 10, open);
    const close = low + Math.random() * (high - low);
    return { x: newTime, o: open, h: high, l: low, c: close };
  };

  // ✅ Initialize the Chart
  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) chartInstance.current.destroy();

      const ctx = chartRef.current.getContext('2d');

      chartInstance.current = new Chart(ctx, {
        type: 'candlestick',
        data: {
          datasets: [
            {
              label: `${marketConfigs[selectedMarket].label} (1-min)`,
              data: chartData.current,
              borderColor: 'rgb(75, 192, 192)',
              backgroundColor: 'rgba(75, 192, 192, 0.5)',
              color: {
                up: 'rgba(80, 200, 120, 0.8)',
                down: 'rgba(255, 100, 100, 0.8)',
                unchanged: 'rgba(180, 180, 180, 0.8)',
              },
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              type: 'time',
              time: { unit: 'minute', displayFormats: { minute: 'HH:mm' } },
              adapters: { date: { locale: enUS } },
              ticks: { color: '#9CA3AF' },
              grid: { color: '#374151' },
            },
            y: {
              ticks: { color: '#9CA3AF' },
              grid: { color: '#374151' },
            },
          },
          plugins: {
            legend: { labels: { color: '#E5E7EB' } },
            tooltip: {
              callbacks: {
                label: function (context) {
                  const d = context.raw;
                  return `O: ${d.o.toFixed(2)}  H: ${d.h.toFixed(2)}  L: ${d.l.toFixed(2)}  C: ${d.c.toFixed(2)}`;
                },
              },
            },
          },
        },
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, [selectedMarket]);

  // ✅ Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (chartInstance.current) {
        const chart = chartInstance.current;
        const lastCandle =
          chart.data.datasets[0].data[chart.data.datasets[0].data.length - 1];
        const newCandle = generateNewCandle(lastCandle);
        chartData.current.push(newCandle);
        if (chartData.current.length > 100) chartData.current.shift();
        chart.data.datasets[0].data = chartData.current;
        chart.update('none');
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // ✅ Handle market change
  const handleMarketChange = (e) => {
    const marketKey = e.target.value;
    setSelectedMarket(marketKey);
    chartData.current = generateInitialData(marketConfigs[marketKey].base);
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-black">Live Market</h1>

        {/* ✅ Market Selector */}
        <select
          value={selectedMarket}
          onChange={handleMarketChange}
          className="bg-gray-800 border border-gray-600 text-white px-4 py-2 rounded-lg"
        >
          {Object.entries(marketConfigs).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-lg">
        <div className="relative h-full min-h-[500px]">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    </div>
  );
}

export default Market;
