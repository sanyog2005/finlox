import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { ArrowLeft } from 'lucide-react';
import StatCard from '../components/common/StatCard';

function BacktestResults({ results, onBack }) {
    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);

    useEffect(() => {
        if (!results || !chartRef.current) return;

        if (chartInstanceRef.current) {
            chartInstanceRef.current.destroy();
        }

        const ctx = chartRef.current.getContext('2d');
        chartInstanceRef.current = new Chart(ctx, {
            type: 'line',
            data: results.pnlChartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Cumulative P&L Over Time',
                        font: { size: 16 }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'P&L ($)'
                        }
                    }
                }
            }
        });

        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, [results]);

    if (!results) {
        return (
            <div>
                <button onClick={onBack} className="flex items-center mb-4 text-sm text-gray-600 hover:text-gray-900">
                    <ArrowLeft size={16} className="mr-1" />
                    Back to Dashboard
                </button>
                <h1 className="text-3xl font-bold text-gray-900">No results to display.</h1>
            </div>
        );
    }

    const { strategyName, period, metrics } = results;

    return (
        <div>
            <button onClick={onBack} className="flex items-center mb-4 text-sm text-gray-600 hover:text-gray-900">
                <ArrowLeft size={16} className="mr-1" />
                Back to Dashboard
            </button>
            
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Backtest Results</h1>
                    <p className="text-lg text-gray-600">{strategyName} ({period})</p>
                </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total P&L" value={`$${metrics.totalPnl.toFixed(2)}`} isPositive={metrics.totalPnl > 0} />
                <StatCard title="Win Rate" value={`${metrics.winRate}%`} />
                <StatCard title="Max Drawdown" value={`${metrics.maxDrawdown}%`} isPositive={false} />
                <StatCard title="Total Trades" value={metrics.totalTrades} />
            </div>

            {/* Chart */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="chart-container" style={{ height: '400px', maxHeight: '400px', width: '100%', maxWidth: '1000px', margin: 'auto' }}>
                    <canvas ref={chartRef}></canvas>
                </div>
            </div>
        </div>
    );
}

export default BacktestResults;