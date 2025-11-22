import React, { useEffect, useRef, useState } from 'react';
import { Chart, registerables } from 'chart.js';
import { 
  ArrowUp, 
  ArrowDown, 
  Activity, 
  BarChart3, 
  Clock, 
  Search, 
  RefreshCw,
  TrendingUp
} from 'lucide-react';

// Register Chart.js components
Chart.register(...registerables);

// --- Market Configuration ---
const marketConfigs = {
  NIFTY50: { label: 'NIFTY 50', base: 22000, volatility: 15 },
  BANKNIFTY: { label: 'BANKNIFTY', base: 48500, volatility: 40 },
  SENSEX: { label: 'SENSEX', base: 72500, volatility: 60 },
  FINNIFTY: { label: 'FINNIFTY', base: 23000, volatility: 20 },
};

// --- Data Generator ---
const generateInitialData = (basePrice, points = 60) => {
  const data = [];
  let price = basePrice;
  const now = new Date();
  
  for (let i = points; i > 0; i--) {
    const time = new Date(now.getTime() - i * 60000); // 1 min intervals
    const change = (Math.random() - 0.5) * (basePrice * 0.002);
    price += change;
    
    data.push({
      x: time.getHours() + ':' + String(time.getMinutes()).padStart(2, '0'),
      y: price
    });
  }
  return data;
};

const Market = () => {
  const [selectedMarket, setSelectedMarket] = useState('NIFTY50');
  const [currentPrice, setCurrentPrice] = useState(marketConfigs['NIFTY50'].base);
  const [priceChange, setPriceChange] = useState(0);
  const [percentChange, setPercentChange] = useState(0);
  const [timeframe, setTimeframe] = useState('1m');
  
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const chartData = useRef([]);

  // --- Initialize Data on Market Change ---
  useEffect(() => {
    const config = marketConfigs[selectedMarket];
    const initialData = generateInitialData(config.base);
    chartData.current = initialData;
    
    const lastPrice = initialData[initialData.length - 1].y;
    setCurrentPrice(lastPrice);
    
    // Simulate day change
    const change = lastPrice - config.base;
    setPriceChange(change);
    setPercentChange((change / config.base) * 100);

  }, [selectedMarket]);

  // --- Chart Rendering ---
  useEffect(() => {
    if (!chartRef.current) return;
    if (chartInstance.current) chartInstance.current.destroy();

    const ctx = chartRef.current.getContext('2d');
    
    // Gradient Fill
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(34, 211, 238, 0.4)'); // Cyan
    gradient.addColorStop(1, 'rgba(34, 211, 238, 0.0)');

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartData.current.map(d => d.x),
        datasets: [{
          label: 'Price',
          data: chartData.current.map(d => d.y),
          borderColor: '#22d3ee',
          backgroundColor: gradient,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1f2937',
            titleColor: '#f3f4f6',
            bodyColor: '#22d3ee',
            borderColor: '#374151',
            borderWidth: 1,
            displayColors: false,
            callbacks: {
              label: (ctx) => `₹${ctx.parsed.y.toFixed(2)}`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#6b7280', maxTicksLimit: 8 }
          },
          y: {
            position: 'right',
            grid: { color: '#374151', borderDash: [5, 5] },
            ticks: { color: '#9ca3af', callback: (v) => v.toFixed(0) }
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, [selectedMarket]); // Re-init chart on market switch

  // --- Real-time Ticker Simulation ---
  useEffect(() => {
    const interval = setInterval(() => {
      if (!chartInstance.current) return;

      const config = marketConfigs[selectedMarket];
      const volatility = config.volatility;
      const change = (Math.random() - 0.5) * volatility;
      
      setCurrentPrice(prev => {
        const newPrice = prev + change;
        
        // Update Chart Data
        const now = new Date();
        const timeLabel = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0');
        
        // Add new point
        const newData = [...chartInstance.current.data.datasets[0].data, newPrice];
        const newLabels = [...chartInstance.current.data.labels, timeLabel];

        // Remove old point to maintain window
        if (newData.length > 60) {
          newData.shift();
          newLabels.shift();
        }

        chartInstance.current.data.datasets[0].data = newData;
        chartInstance.current.data.labels = newLabels;
        chartInstance.current.update('none'); // 'none' for performance

        return newPrice;
      });

      // Update change stats
      setPriceChange(prev => prev + change);
      setPercentChange(prev => ((currentPrice + change - config.base) / config.base) * 100);

    }, 1000); // Update every second

    return () => clearInterval(interval);
  }, [selectedMarket, currentPrice]);

  const isPositive = priceChange >= 0;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans flex flex-col">
      
      {/* Header & Ticker */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gray-800 rounded-lg border border-gray-700">
              <Activity className="w-6 h-6 text-cyan-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">Live Market</h1>
          </div>
          
          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-mono font-bold text-white tracking-tight">
              {currentPrice.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
            </span>
            <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-md ${isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
              {isPositive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
              <span>{Math.abs(priceChange).toFixed(2)}</span>
              <span>({Math.abs(percentChange).toFixed(2)}%)</span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Market Open • Real-time Data
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
          <div className="flex bg-gray-800 rounded-lg p-1 border border-gray-700 w-full md:w-auto">
            {Object.keys(marketConfigs).map(m => (
              <button
                key={m}
                onClick={() => setSelectedMarket(m)}
                className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  selectedMarket === m 
                  ? 'bg-cyan-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {marketConfigs[m].label}
              </button>
            ))}
          </div>
          
          <div className="flex gap-2">
             {['1m', '5m', '15m', '1h'].map(tf => (
               <button 
                 key={tf}
                 onClick={() => setTimeframe(tf)}
                 className={`text-xs px-3 py-1 rounded-md border transition-colors ${
                   timeframe === tf 
                   ? 'border-cyan-500 text-cyan-400 bg-cyan-500/10' 
                   : 'border-gray-700 text-gray-500 hover:border-gray-500'
                 }`}
               >
                 {tf}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        
        {/* Chart Area (3/4 width) */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          {/* Chart Container */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 shadow-xl flex-1 min-h-[500px] relative">
             {/* Chart Overlay Info */}
             <div className="absolute top-6 left-6 z-10 flex gap-6 text-sm pointer-events-none">
                <div>
                  <span className="text-gray-500 block text-xs uppercase">24h High</span>
                  <span className="text-white font-mono">{(currentPrice * 1.01).toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-xs uppercase">24h Low</span>
                  <span className="text-white font-mono">{(currentPrice * 0.98).toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-xs uppercase">Volume</span>
                  <span className="text-white font-mono">2.4M</span>
                </div>
             </div>
             <canvas ref={chartRef}></canvas>
          </div>
        </div>

        {/* Side Panel (Order Book / Trades) */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-0 shadow-xl flex flex-col overflow-hidden h-[600px] lg:h-auto">
           <div className="p-4 border-b border-gray-700 bg-gray-800/50">
             <h3 className="text-sm font-bold text-white flex items-center gap-2">
               <RefreshCw size={14} className="text-gray-400" />
               Live Trades
             </h3>
           </div>
           
           <div className="flex-1 overflow-y-auto p-0">
             <table className="w-full text-xs">
               <thead className="bg-gray-900/50 text-gray-500 sticky top-0">
                 <tr>
                   <th className="px-4 py-2 text-left">Price</th>
                   <th className="px-4 py-2 text-right">Qty</th>
                   <th className="px-4 py-2 text-right">Time</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-700/50">
                 {[...Array(15)].map((_, i) => {
                   const isBuy = Math.random() > 0.5;
                   const price = currentPrice + (Math.random() - 0.5) * 50;
                   return (
                     <tr key={i} className="hover:bg-gray-700/30">
                       <td className={`px-4 py-2 font-mono ${isBuy ? 'text-green-400' : 'text-red-400'}`}>
                         {price.toFixed(2)}
                       </td>
                       <td className="px-4 py-2 text-right text-white">
                         {Math.floor(Math.random() * 500) + 1}
                       </td>
                       <td className="px-4 py-2 text-right text-gray-500">
                         {new Date().toLocaleTimeString([], { hour12: false, hour:'2-digit', minute:'2-digit', second:'2-digit' })}
                       </td>
                     </tr>
                   );
                 })}
               </tbody>
             </table>
           </div>
           
           {/* Market Depth Visual */}
           <div className="p-4 border-t border-gray-700 bg-gray-900/30">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Bid (65%)</span>
                <span>Ask (35%)</span>
              </div>
              <div className="flex h-1.5 rounded-full overflow-hidden">
                <div className="w-[65%] bg-green-500"></div>
                <div className="w-[35%] bg-red-500"></div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}

export default Market;