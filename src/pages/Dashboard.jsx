import React, { useEffect, useRef, useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity, 
  Calendar,
  MoreHorizontal,
  X,
  Download,
  CheckCircle2
} from 'lucide-react';
import Chart from 'chart.js/auto';

export default function Dashboard() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  
  // --- State for Interactivity ---
  const [timeframe, setTimeframe] = useState('1M');
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [tradeType, setTradeType] = useState('buy'); // 'buy' or 'sell'

  // --- Dynamic Data Generator ---
  const generateChartData = (period) => {
    let count = 30;
    let labelPrefix = 'Day';
    
    switch(period) {
      case '1D': count = 24; labelPrefix = 'Hr'; break;
      case '1W': count = 7; labelPrefix = 'Day'; break;
      case '1M': count = 30; labelPrefix = 'Day'; break;
      case '1Y': count = 12; labelPrefix = 'Month'; break;
      default: count = 30;
    }

    const labels = Array.from({ length: count }, (_, i) => `${labelPrefix} ${i + 1}`);
    // Generate slightly random walk data
    let startPrice = 150;
    const dataPoints = labels.map(() => {
      const change = (Math.random() - 0.45) * 5; // Slight upward trend bias
      startPrice += change;
      return startPrice;
    });

    return { labels, dataPoints };
  };

  // --- Chart Effect ---
  useEffect(() => {
    if (!chartRef.current) return;

    // Cleanup previous chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    const { labels, dataPoints } = generateChartData(timeframe);

    // Determine color based on trend (first vs last)
    const isPositive = dataPoints[dataPoints.length - 1] >= dataPoints[0];
    const lineColor = isPositive ? '#22d3ee' : '#f87171'; // Cyan or Red
    const gradientStart = isPositive ? 'rgba(34, 211, 238, 0.5)' : 'rgba(248, 113, 113, 0.5)';

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'TECH Stock',
          data: dataPoints,
          borderColor: lineColor,
          backgroundColor: (context) => {
            const ctx = context.chart.ctx;
            const gradient = ctx.createLinearGradient(0, 0, 0, 400);
            gradient.addColorStop(0, gradientStart);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
            return gradient;
          },
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: '#1f2937',
            titleColor: '#f3f4f6',
            bodyColor: '#f3f4f6',
            borderColor: '#374151',
            borderWidth: 1,
            padding: 10,
            displayColors: false,
            callbacks: {
                label: (context) => `$${context.parsed.y.toFixed(2)}`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false, drawBorder: false },
            ticks: { color: '#6b7280', maxTicksLimit: 8 }
          },
          y: {
            grid: { color: '#374151', borderDash: [5, 5] },
            ticks: { color: '#6b7280', callback: (val) => '$' + val }
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        },
        animation: {
            duration: 800 // Smooth animation on data switch
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [timeframe]); // Re-run when timeframe changes

  // --- Handlers ---
  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };

  const getGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return "Good morning";
      if (hour < 18) return "Good afternoon";
      return "Good evening";
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans relative">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Market Overview</h1>
          <p className="text-gray-400 mt-1">{getGreeting()}, Administrator</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExport}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-all border border-gray-700 flex items-center gap-2 active:scale-95"
          >
            {isExporting ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Download className="w-4 h-4" />}
            {isExporting ? 'Exported!' : 'Export Report'}
          </button>
          <button 
            onClick={() => setIsTradeModalOpen(true)}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-cyan-900/20 flex items-center gap-2 active:scale-95"
          >
            <DollarSign className="w-4 h-4" /> New Trade
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Stats Cards (Interactive Hover) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg hover:border-green-500/30 transition-colors group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider">Portfolio Value</p>
                  <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-green-400 transition-colors">$124,592.00</h3>
                </div>
                <div className="p-2 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-colors">
                  <DollarSign className="w-5 h-5 text-green-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-400">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>+2.4%</span>
                <span className="text-gray-500 ml-2">vs last month</span>
              </div>
            </div>

            <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg hover:border-cyan-500/30 transition-colors group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider">Total Profit</p>
                  <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-cyan-400 transition-colors">$8,430.50</h3>
                </div>
                <div className="p-2 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                  <Activity className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-400">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>+12.5%</span>
                <span className="text-gray-500 ml-2">All time</span>
              </div>
            </div>

            <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg hover:border-purple-500/30 transition-colors group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wider">Active Trades</p>
                  <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-purple-400 transition-colors">24</h3>
                </div>
                <div className="p-2 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-colors">
                  <Calendar className="w-5 h-5 text-purple-400" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-gray-400">
                <span>Updated just now</span>
              </div>
            </div>
          </div>

          {/* Chart Card with Tabs */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  Performance Analytics
                  <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full font-normal">Live</span>
              </h2>
              <div className="flex bg-gray-900 rounded-lg p-1 gap-1">
                 {['1D', '1W', '1M', '1Y'].map(tf => (
                   <button 
                     key={tf} 
                     onClick={() => setTimeframe(tf)}
                     className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                       timeframe === tf 
                       ? 'bg-gray-700 text-white shadow-sm' 
                       : 'text-gray-400 hover:text-white hover:bg-gray-800'
                     }`}
                   >
                     {tf}
                   </button>
                 ))}
              </div>
            </div>
            <div className="relative h-80 w-full">
              <canvas ref={chartRef}></canvas>
            </div>
          </div>
        </div>

        {/* Sidebar Section */}
        <div className="space-y-8">
          
          {/* Recent Activity */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
            <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { symbol: 'AAPL', action: 'Buy', price: '173.50', time: '10:24 AM', type: 'up' },
                { symbol: 'TSLA', action: 'Sell', price: '240.20', time: '09:45 AM', type: 'down' },
                { symbol: 'NVDA', action: 'Buy', price: '450.00', time: 'Yesterday', type: 'up' },
                { symbol: 'MSFT', action: 'Buy', price: '320.10', time: 'Yesterday', type: 'up' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.type === 'up' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                      {item.type === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-medium text-white">{item.symbol}</p>
                      <p className="text-xs text-gray-400">{item.action} @ ${item.price}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{item.time}</p>
                    <MoreHorizontal className="w-4 h-4 text-gray-600 group-hover:text-white ml-auto mt-1" />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-sm text-cyan-400 border border-cyan-900/50 rounded-lg hover:bg-cyan-900/20 transition-colors font-medium hover:shadow-cyan-500/10 hover:shadow-lg">
              View All Transactions
            </button>
          </div>

          {/* Pro Upgrade Card */}
          <div className="bg-gradient-to-br from-cyan-600 to-blue-700 p-6 rounded-xl text-white shadow-lg relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
             <div className="relative z-10">
               <h3 className="font-semibold text-lg mb-2">Pro Upgrade</h3>
               <p className="text-cyan-100 text-sm mb-4">Get advanced charting and 0% commission on your next 10 trades.</p>
               <button className="w-full bg-white text-cyan-700 font-bold py-2 rounded-lg shadow hover:bg-cyan-50 transition-colors">
                 Upgrade Now
               </button>
             </div>
             <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
          </div>

        </div>
      </div>

      {/* Trade Modal */}
      {isTradeModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 w-full max-w-md shadow-2xl relative">
            <button 
              onClick={() => setIsTradeModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-cyan-400" /> Place Order
            </h3>

            <div className="space-y-4">
               {/* Trade Type Toggle */}
               <div className="grid grid-cols-2 bg-gray-900 p-1 rounded-lg">
                  <button 
                    onClick={() => setTradeType('buy')}
                    className={`py-2 text-sm font-medium rounded-md transition-colors ${tradeType === 'buy' ? 'bg-green-600 text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    Buy
                  </button>
                  <button 
                    onClick={() => setTradeType('sell')}
                    className={`py-2 text-sm font-medium rounded-md transition-colors ${tradeType === 'sell' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    Sell
                  </button>
               </div>

               <div>
                 <label className="text-xs text-gray-400 uppercase font-bold mb-1 block">Symbol</label>
                 <input type="text" defaultValue="TSLA" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors" />
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="text-xs text-gray-400 uppercase font-bold mb-1 block">Quantity</label>
                   <input type="number" defaultValue="10" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors" />
                 </div>
                 <div>
                   <label className="text-xs text-gray-400 uppercase font-bold mb-1 block">Price type</label>
                   <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors">
                     <option>Market</option>
                     <option>Limit</option>
                     <option>Stop Loss</option>
                   </select>
                 </div>
               </div>
               
               <div className="pt-4 border-t border-gray-700">
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-gray-400">Estimated Total</span>
                    <span className="text-white font-bold">$2,450.00</span>
                  </div>
                  <button 
                    onClick={() => setIsTradeModalOpen(false)}
                    className={`w-full py-3 rounded-lg font-bold text-white shadow-lg transition-transform active:scale-95 ${tradeType === 'buy' ? 'bg-green-600 hover:bg-green-500' : 'bg-red-600 hover:bg-red-500'}`}
                  >
                    Confirm {tradeType === 'buy' ? 'Purchase' : 'Sale'}
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}