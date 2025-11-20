import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { DollarSign, Percent, BarChart2, Hash } from 'lucide-react';

// Register Chart.js components
Chart.register(...registerables);

// --- Data moved directly into the file ---
const mockAnalyticsData = {
  kpis: {
    totalPnl: 42500,
    sharpeRatio: 1.85,
    winRate: 62,
    totalTrades: 350,
  },
  pnlData: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    data: [0, 5000, 8000, 15000, 12000, 25000, 42500],
  },
  strategyPerformance: {
    labels: ['Momentum Pro', 'Mean Reversion', 'Iron Condor', 'Scalper V2'],
    data: [28000, 12000, -3000, 5500],
  },
  tradeJournal: [
    {
      id: 1,
      timestamp: '2025-11-10 14:30:15',
      strategy: 'Momentum Pro',
      symbol: 'NIFTY 23NOV 19500C',
      type: 'Buy',
      price: 150.25,
      pnl: 0,
    },
    {
      id: 2,
      timestamp: '2025-11-10 14:45:02',
      strategy: 'Momentum Pro',
      symbol: 'NIFTY 23NOV 19500C',
      type: 'Sell',
      price: 180.5,
      pnl: 3025,
    },
    {
      id: 3,
      timestamp: '2025-11-10 13:15:00',
      strategy: 'Mean Reversion',
      symbol: 'RELIANCE',
      type: 'Sell',
      price: 2350,
      pnl: 0,
    },
    {
      id: 4,
      timestamp: '2025-11-10 15:10:20',
      strategy: 'Mean Reversion',
      symbol: 'RELIANCE',
      type: 'Buy',
      price: 2335,
      pnl: 1500,
    },
    {
      id: 5,
      timestamp: '2025-11-09 10:05:00',
      strategy: 'Iron Condor',
      symbol: 'BANKNIFTY 22NOV 44000P',
      type: 'Sell',
      price: 80,
      pnl: -1200,
    },
  ],
};

// --- StatCard component moved directly into the file ---
const StatCard = ({ title, value, icon, trend, trendValue, bgColor }) => {
  const trendColor = trend === 'up' ? 'text-green-400' : 'text-red-400';

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-gray-200 bg-gray-800 p-5 shadow-lg`}
    >
      <div
        className={`absolute -right-4 -top-4 h-16 w-16 rounded-full ${bgColor} opacity-20`}
      ></div>
      <div className="relative">
        <div
          className={`absolute right-0 top-0 rounded-full p-2 ${bgColor} text-white`}
        >
          {icon}
        </div>
        <div className="text-sm font-medium uppercase text-gray-400">
          {title}
        </div>
        <div className="mt-1 text-3xl font-semibold text-white">{value}</div>
        <div className="mt-2 flex items-center text-sm text-gray-400">
          <span className={`${trendColor} mr-1 font-semibold`}>
            {trend === 'up' ? '▲' : '▼'}
          </span>
          {trendValue}
        </div>
      </div>
    </div>
  );
};

// --- Main Analytics Page Component ---
const Analytics = () => {
  const pnlChartRef = useRef(null);
  const strategyChartRef = useRef(null);
  // Data is now sourced from the local constant
  const { kpis, pnlData, strategyPerformance, tradeJournal } = mockAnalyticsData;

  useEffect(() => {
    let pnlChart;
    if (pnlChartRef.current && pnlData) {
      const ctx = pnlChartRef.current.getContext('2d');
      pnlChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: pnlData.labels,
          datasets: [
            {
              label: 'Portfolio P&L',
              data: pnlData.data,
              borderColor: 'rgb(75, 192, 192)',
              backgroundColor: 'rgba(75, 192, 192, 0.1)',
              fill: true,
              tension: 0.1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              ticks: { color: '#9CA3AF' },
              grid: { color: '#374151' },
            },
            y: {
              ticks: { color: '#9CA3AF' },
              grid: { color: '#374151' },
            },
          },
          plugins: {
            legend: {
              labels: { color: '#E5E7EB' },
            },
          },
        },
      });
    }

    let strategyChart;
    if (strategyChartRef.current && strategyPerformance) {
      const ctx = strategyChartRef.current.getContext('2d');
      strategyChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: strategyPerformance.labels,
          datasets: [
            {
              label: 'Strategy P&L (₹)',
              data: strategyPerformance.data,
              backgroundColor: [
                'rgba(255, 99, 132, 0.5)',
                'rgba(54, 162, 235, 0.5)',
                'rgba(255, 206, 86, 0.5)',
                'rgba(75, 192, 192, 0.5)',
              ],
              borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              ticks: { color: '#9CA3AF' },
              grid: { color: '#374151' },
            },
            y: {
              ticks: { color: '#9CA3AF' },
              grid: { color: '#374151' },
            },
          },
          plugins: {
            legend: {
              display: false,
            },
          },
        },
      });
    }

    // Cleanup charts on component unmount
    return () => {
      if (pnlChart) pnlChart.destroy();
      if (strategyChart) strategyChart.destroy();
    };
  }, [pnlData, strategyPerformance]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-black ">Analytics</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total P&L"
          value={`₹${kpis.totalPnl.toLocaleString()}`}
          icon={<DollarSign size={20} className="text-white" />}
          trend={kpis.totalPnl > 0 ? 'up' : 'down'}
          trendValue="vs. last month"
          bgColor="bg-green-500"
        />
        <StatCard
          title="Sharpe Ratio"
          value={kpis.sharpeRatio}
          icon={<BarChart2 size={20} className="text-white" />}
          trend="up"
          trendValue="All time"
          bgColor="bg-blue-500"
        />
        <StatCard
          title="Win Rate"
          value={`${kpis.winRate}%`}
          icon={<Percent size={20} className="text-white" />}
          trend={kpis.winRate > 50 ? 'up' : 'down'}
          trendValue="Avg. 45%"
          bgColor="bg-yellow-500"
        />
        <StatCard
          title="Total Trades"
          value={kpis.totalTrades}
          icon={<Hash size={20} className="text-white" />}
          trend="up"
          trendValue="+12 this week"
          bgColor="bg-purple-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">
            Portfolio P&L Over Time
          </h2>
          <div className="h-80 relative">
            <canvas ref={pnlChartRef}></canvas>
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">
            Strategy Performance
          </h2>
          <div className="h-80 relative">
            <canvas ref={strategyChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Trade Journal */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold text-white p-4">Trade Journal</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Timestamp
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Strategy
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Symbol
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Type
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Price (₹)
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  P&L (₹)
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {tradeJournal.map((trade) => (
                <tr key={trade.id} className="hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {trade.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {trade.strategy}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {trade.symbol}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        trade.type === 'Buy'
                          ? 'bg-green-900 text-green-300'
                          : 'bg-red-900 text-red-300'
                      }`}
                    >
                      {trade.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {trade.price.toLocaleString()}
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      trade.pnl > 0
                        ? 'text-green-500'
                        : trade.pnl < 0
                        ? 'text-red-500'
                        : 'text-gray-300'
                    }`}
                  >
                    {trade.pnl.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;