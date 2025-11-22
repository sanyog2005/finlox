import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Chart, registerables } from 'chart.js';
import { 
  DollarSign, 
  Percent, 
  BarChart2, 
  Hash, 
  Download, 
  Filter, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  ChevronDown,
  ChevronUp,
  XCircle,
  Check
} from 'lucide-react';

// Register Chart.js components
Chart.register(...registerables);

// --- Data Generation Helper ---
const generateData = (range) => {
  const multiplier = range === '1W' ? 0.2 : range === '1M' ? 1 : range === '3M' ? 3 : 12;
  
  return {
    kpis: {
      totalPnl: Math.floor(42500 * multiplier),
      sharpeRatio: (1.85 + (Math.random() * 0.5 - 0.25)).toFixed(2),
      winRate: Math.floor(62 + (Math.random() * 10 - 5)),
      totalTrades: Math.floor(350 * multiplier),
    },
    pnlData: {
      labels: Array.from({ length: 7 }, (_, i) => `Period ${i + 1}`),
      data: Array.from({ length: 7 }, () => Math.floor(Math.random() * 50000 * multiplier)),
    },
    strategyPerformance: {
      labels: ['Momentum Pro', 'Mean Reversion', 'Iron Condor', 'Scalper V2'],
      data: [
        28000 * multiplier, 
        12000 * multiplier, 
        -3000 * multiplier, 
        5500 * multiplier
      ],
    },
    tradeJournal: [
      { id: 1, timestamp: '2025-11-10 14:30', strategy: 'Momentum Pro', symbol: 'NIFTY 19500C', type: 'Buy', price: 150.25, pnl: 0, status: 'Open' },
      { id: 2, timestamp: '2025-11-10 14:45', strategy: 'Momentum Pro', symbol: 'NIFTY 19500C', type: 'Sell', price: 180.5, pnl: 3025, status: 'Closed' },
      { id: 3, timestamp: '2025-11-10 13:15', strategy: 'Mean Reversion', symbol: 'RELIANCE', type: 'Sell', price: 2350, pnl: 0, status: 'Open' },
      { id: 4, timestamp: '2025-11-10 15:10', strategy: 'Mean Reversion', symbol: 'RELIANCE', type: 'Buy', price: 2335, pnl: 1500, status: 'Closed' },
      { id: 5, timestamp: '2025-11-09 10:05', strategy: 'Iron Condor', symbol: 'BANKNIFTY 44000P', type: 'Sell', price: 80, pnl: -1200, status: 'Closed' },
      { id: 6, timestamp: '2025-11-08 09:30', strategy: 'Scalper V2', symbol: 'TCS', type: 'Buy', price: 3400, pnl: 450, status: 'Closed' },
      { id: 7, timestamp: '2025-11-08 11:15', strategy: 'Momentum Pro', symbol: 'INFY', type: 'Sell', price: 1450, pnl: -320, status: 'Closed' },
    ]
  };
};

// --- StatCard Component ---
const StatCard = ({ title, value, icon, trend, trendValue, colorClass }) => {
  const isPositive = trend === 'up';
  
  return (
    <div className="relative group bg-gray-800 border border-gray-700 rounded-2xl p-5 shadow-lg hover:shadow-cyan-900/10 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1 cursor-default">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold text-white mt-2 transition-all duration-500">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl bg-gray-700/50 group-hover:scale-110 transition-transform duration-300 ${colorClass}`}>
          {icon}
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-2">
        <span className={`flex items-center text-xs font-bold px-2 py-0.5 rounded-full ${
          isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
        }`}>
          {isPositive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
          {trendValue}
        </span>
        <span className="text-xs text-gray-500">vs last period</span>
      </div>
    </div>
  );
};

// --- Main Analytics Page ---
const Analytics = () => {
  const pnlChartRef = useRef(null);
  const strategyChartRef = useRef(null);
  const chartInstances = useRef({});
  
  // State
  const [timeRange, setTimeRange] = useState('1M');
  const [currentData, setCurrentData] = useState(generateData('1M'));
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });
  
  // Filter State
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    strategy: 'All',
    status: 'All',
    type: 'All'
  });

  // 1. Handle Time Range Changes
  useEffect(() => {
    const newData = generateData(timeRange);
    setCurrentData(newData);
    // Reset filters on time change for cleaner data view
    setActiveFilters({ strategy: 'All', status: 'All', type: 'All' });
  }, [timeRange]);

  // 2. Memoized & Sorted/Filtered Journal Data
  const processedJournal = useMemo(() => {
    let data = [...currentData.tradeJournal];

    // Filter: Strategy
    if (activeFilters.strategy !== 'All') {
      data = data.filter(trade => trade.strategy === activeFilters.strategy);
    }
    
    // Filter: Status
    if (activeFilters.status !== 'All') {
      data = data.filter(trade => trade.status === activeFilters.status);
    }

    // Filter: Type
    if (activeFilters.type !== 'All') {
      data = data.filter(trade => trade.type === activeFilters.type);
    }

    // Sort
    data.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return data;
  }, [currentData.tradeJournal, activeFilters, sortConfig]);

  // 3. Helper Functions
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const clearFilters = () => {
    setActiveFilters({ strategy: 'All', status: 'All', type: 'All' });
    setIsFilterMenuOpen(false);
  };

  const hasActiveFilters = activeFilters.strategy !== 'All' || activeFilters.status !== 'All' || activeFilters.type !== 'All';

  // 4. Chart Effects
  useEffect(() => {
    const { pnlData, strategyPerformance } = currentData;

    // --- P&L Chart ---
    if (pnlChartRef.current) {
      if (chartInstances.current.pnl) chartInstances.current.pnl.destroy();
      const ctx = pnlChartRef.current.getContext('2d');
      const gradient = ctx.createLinearGradient(0, 0, 0, 400);
      gradient.addColorStop(0, 'rgba(34, 211, 238, 0.5)');
      gradient.addColorStop(1, 'rgba(34, 211, 238, 0.0)');

      chartInstances.current.pnl = new Chart(ctx, {
        type: 'line',
        data: {
          labels: pnlData.labels,
          datasets: [{
            label: 'Portfolio P&L',
            data: pnlData.data,
            borderColor: '#22d3ee',
            backgroundColor: gradient,
            borderWidth: 2,
            pointBackgroundColor: '#22d3ee',
            fill: true,
            tension: 0.4,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 750 },
          plugins: {
            legend: { display: false },
            tooltip: {
              mode: 'index',
              intersect: false,
              backgroundColor: '#1f2937',
              titleColor: '#fff',
              bodyColor: '#9ca3af',
              borderColor: '#374151',
              borderWidth: 1,
              padding: 10,
            }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#6b7280' } },
            y: { grid: { color: '#374151', borderDash: [5, 5] }, ticks: { color: '#6b7280', callback: (v) => '₹' + v/1000 + 'k' } }
          }
        },
      });
    }

    // --- Strategy Chart (Interactive) ---
    if (strategyChartRef.current) {
      if (chartInstances.current.strategy) chartInstances.current.strategy.destroy();
      const ctx = strategyChartRef.current.getContext('2d');
      
      chartInstances.current.strategy = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: strategyPerformance.labels,
          datasets: [{
            label: 'P&L',
            data: strategyPerformance.data,
            backgroundColor: (context) => {
                // Highlight selected bar if filtering
                const label = context.chart.data.labels[context.dataIndex];
                // Note: We check activeFilters.strategy here
                if (activeFilters.strategy !== 'All' && label !== activeFilters.strategy) return '#374151'; // Gray out others
                return ['#22d3ee', '#a855f7', '#ef4444', '#3b82f6'][context.dataIndex % 4];
            },
            borderRadius: 4,
            borderSkipped: false,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          onClick: (evt, elements) => {
            if (elements.length > 0) {
              const index = elements[0].index;
              const strategyName = strategyPerformance.labels[index];
              // Toggle strategy filter logic
              setActiveFilters(prev => ({
                  ...prev,
                  strategy: prev.strategy === strategyName ? 'All' : strategyName
              }));
            } else {
              // Clicked background, clear strategy filter only
              setActiveFilters(prev => ({ ...prev, strategy: 'All' }));
            }
          },
          onHover: (event, chartElement) => {
            event.native.target.style.cursor = chartElement[0] ? 'pointer' : 'default';
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#1f2937',
              titleColor: '#fff',
              bodyColor: '#9ca3af',
              borderColor: '#374151',
              borderWidth: 1,
            }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#9ca3af' } },
            y: { grid: { color: '#374151', borderDash: [5, 5] }, ticks: { color: '#9ca3af' } }
          }
        },
      });
    }

    return () => Object.values(chartInstances.current).forEach(chart => chart.destroy());
  }, [currentData, activeFilters]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans" onClick={() => isFilterMenuOpen && setIsFilterMenuOpen(false)}>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Analytics & Reports</h1>
            <p className="text-gray-400 mt-1">Deep dive into your trading performance.</p>
          </div>
          <div className="flex items-center bg-gray-800 rounded-lg p-1 border border-gray-700">
             {['1W', '1M', '3M', 'YTD', 'ALL'].map(range => (
               <button 
                 key={range}
                 onClick={() => setTimeRange(range)}
                 className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                   timeRange === range 
                   ? 'bg-gray-700 text-white shadow-sm' 
                   : 'text-gray-400 hover:text-white'
                 }`}
               >
                 {range}
               </button>
             ))}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <StatCard
            title="Total P&L"
            value={`₹${currentData.kpis.totalPnl.toLocaleString()}`}
            icon={<DollarSign size={20} className="text-green-400" />}
            trend="up"
            trendValue="12.5%"
            colorClass="group-hover:bg-green-500/20"
          />
          <StatCard
            title="Sharpe Ratio"
            value={currentData.kpis.sharpeRatio}
            icon={<BarChart2 size={20} className="text-blue-400" />}
            trend="up"
            trendValue="0.4"
            colorClass="group-hover:bg-blue-500/20"
          />
          <StatCard
            title="Win Rate"
            value={`${currentData.kpis.winRate}%`}
            icon={<Percent size={20} className="text-yellow-400" />}
            trend="up"
            trendValue="2.1%"
            colorClass="group-hover:bg-yellow-500/20"
          />
          <StatCard
            title="Total Trades"
            value={currentData.kpis.totalTrades}
            icon={<Hash size={20} className="text-purple-400" />}
            trend="up"
            trendValue="35"
            colorClass="group-hover:bg-purple-500/20"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-cyan-400" />
                Portfolio Growth
              </h2>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Download size={18} />
              </button>
            </div>
            <div className="h-80 relative">
              <canvas ref={pnlChartRef}></canvas>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-lg relative">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-purple-400" />
                Strategy Attribution
              </h2>
              {activeFilters.strategy !== 'All' && (
                <button 
                  onClick={() => setActiveFilters({...activeFilters, strategy: 'All'})}
                  className="text-xs flex items-center text-red-400 hover:text-red-300 bg-red-400/10 px-2 py-1 rounded-lg"
                >
                  <XCircle size={12} className="mr-1"/> Clear Select
                </button>
              )}
            </div>
            <div className="h-80 relative">
              <canvas ref={strategyChartRef}></canvas>
            </div>
            <div className="absolute bottom-4 right-6 text-xs text-gray-500 italic">
              * Click a bar to filter journal
            </div>
          </div>
        </div>

        {/* Trade Journal Table */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg overflow-visible">
          
          {/* Table Toolbar */}
          <div className="p-6 border-b border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
            
            {/* Title & Active Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-white mr-2">Trade Journal</h2>
                {activeFilters.strategy !== 'All' && (
                    <span className="text-xs font-medium bg-cyan-900/50 text-cyan-300 px-3 py-1 rounded-full border border-cyan-700/50 flex items-center">
                        Strategy: {activeFilters.strategy}
                    </span>
                )}
                {activeFilters.status !== 'All' && (
                    <span className="text-xs font-medium bg-yellow-900/50 text-yellow-300 px-3 py-1 rounded-full border border-yellow-700/50 flex items-center">
                        Status: {activeFilters.status}
                    </span>
                )}
                {activeFilters.type !== 'All' && (
                    <span className="text-xs font-medium bg-blue-900/50 text-blue-300 px-3 py-1 rounded-full border border-blue-700/50 flex items-center">
                        Type: {activeFilters.type}
                    </span>
                )}
                {hasActiveFilters && (
                    <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-white underline ml-2">
                        Clear All
                    </button>
                )}
            </div>

            <div className="flex gap-3 relative">
              {/* Filter Button & Dropdown */}
              <div className="relative">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsFilterMenuOpen(!isFilterMenuOpen); }}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all border ${
                        isFilterMenuOpen || hasActiveFilters 
                        ? 'bg-gray-700 text-white border-gray-500' 
                        : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
                    }`}
                  >
                    <Filter size={16} /> Filter {hasActiveFilters && <div className="w-2 h-2 bg-cyan-400 rounded-full ml-1"></div>}
                  </button>

                  {/* Dropdown Menu */}
                  {isFilterMenuOpen && (
                    <div 
                        className="absolute right-0 mt-2 w-64 bg-gray-800 border border-gray-600 rounded-xl shadow-2xl z-50 p-4 space-y-4 animate-in fade-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()} 
                    >
                        <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                            <h3 className="text-sm font-bold text-white">Filter Trades</h3>
                            <button onClick={clearFilters} className="text-xs text-cyan-400 hover:text-cyan-300">Reset</button>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">Status</label>
                            <select 
                                value={activeFilters.status}
                                onChange={(e) => setActiveFilters({...activeFilters, status: e.target.value})}
                                className="w-full bg-gray-900 text-white text-sm border border-gray-700 rounded-lg p-2.5 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            >
                                <option value="All">All Statuses</option>
                                <option value="Open">Open</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">Type</label>
                            <div className="flex bg-gray-900 p-1 rounded-lg border border-gray-700">
                                {['All', 'Buy', 'Sell'].map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setActiveFilters({...activeFilters, type})}
                                        className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
                                            activeFilters.type === type 
                                            ? 'bg-gray-700 text-white shadow-sm' 
                                            : 'text-gray-400 hover:text-gray-200'
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">Strategy</label>
                            <select 
                                value={activeFilters.strategy}
                                onChange={(e) => setActiveFilters({...activeFilters, strategy: e.target.value})}
                                className="w-full bg-gray-900 text-white text-sm border border-gray-700 rounded-lg p-2.5 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                            >
                                <option value="All">All Strategies</option>
                                {currentData.strategyPerformance.labels.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                  )}
              </div>

              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-cyan-600 rounded-lg hover:bg-cyan-500 transition-colors shadow-lg shadow-cyan-900/20">
                <Download size={16} /> Export
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-900/50">
                <tr>
                  {[
                    { label: 'Timestamp', key: 'timestamp' },
                    { label: 'Strategy', key: 'strategy' },
                    { label: 'Symbol', key: 'symbol' },
                    { label: 'Type', key: 'type' },
                    { label: 'Price', key: 'price' },
                    { label: 'Status', key: 'status' },
                    { label: 'P&L', key: 'pnl' }
                  ].map((header) => (
                    <th 
                        key={header.key} 
                        onClick={() => handleSort(header.key)}
                        scope="col" 
                        className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white hover:bg-gray-800/50 transition-colors select-none"
                    >
                      <div className="flex items-center gap-1">
                        {header.label}
                        {sortConfig.key === header.key && (
                            sortConfig.direction === 'asc' ? <ChevronUp size={14} className="text-cyan-400"/> : <ChevronDown size={14} className="text-cyan-400"/>
                        )}
                      </div>
                    </th>
                  ))}
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700 bg-gray-800">
                {processedJournal.length > 0 ? (
                    processedJournal.map((trade) => (
                    <tr key={trade.id} className="hover:bg-gray-700/50 transition-colors group">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 flex items-center gap-2">
                        <Calendar size={14} className="text-gray-500" />
                        {trade.timestamp}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                        {trade.strategy}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cyan-400 font-mono">
                        {trade.symbol}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2.5 py-1 inline-flex text-xs leading-4 font-bold rounded-full ${
                            trade.type === 'Buy' ? 'bg-blue-500/10 text-blue-400' : 'bg-orange-500/10 text-orange-400'
                        }`}>
                            {trade.type}
                        </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        ₹{trade.price.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${
                            trade.status === 'Open' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' : 'border-gray-600 text-gray-400 bg-gray-700/30'
                        }`}>
                            {trade.status}
                        </span>
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${
                        trade.pnl > 0 ? 'text-green-400' : trade.pnl < 0 ? 'text-red-400' : 'text-gray-500'
                        }`}>
                        {trade.pnl > 0 ? '+' : ''}{trade.pnl.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-gray-500 hover:text-white transition-colors">
                            <MoreHorizontal size={18} />
                        </button>
                        </td>
                    </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="8" className="px-6 py-12 text-center text-gray-500 flex flex-col items-center justify-center">
                            <Filter size={24} className="mb-2 opacity-50" />
                            <p>No trades match your current filters.</p>
                            <button onClick={clearFilters} className="mt-2 text-cyan-400 hover:underline text-sm">Clear Filters</button>
                        </td>
                    </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Placeholder */}
          <div className="px-6 py-4 border-t border-gray-700 flex items-center justify-between">
             <span className="text-sm text-gray-500">Showing {processedJournal.length} trades</span>
             <div className="flex gap-2">
                <button className="px-3 py-1 text-sm text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed" disabled>Previous</button>
                <button className="px-3 py-1 text-sm text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed" disabled>Next</button>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Analytics;