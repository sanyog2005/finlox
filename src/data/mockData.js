export const MOCK_STRATEGIES = [
    {
        id: 1,
        name: 'NIFTY RSI Crossover',
        assets: 'NIFTY 50',
        rules: [
            { id: 'r1', indicator: 'RSI', operator: '<', value: 30, type: 'entry' },
            { id: 'r2', indicator: 'RSI', operator: '>', value: 70, type: 'exit' },
        ],
    },
    {
        id: 2,
        name: 'RELIANCE SMA Bounce',
        assets: 'RELIANCE',
        rules: [
            { id: 'r1', indicator: 'SMA(20)', operator: 'crosses_above', value: 'SMA(50)', type: 'entry' },
            { id: 'r2', indicator: 'SMA(20)', operator: 'crosses_below', value: 'SMA(50)', type: 'exit' },
        ],
    },
];

export const MOCK_BACKTEST_RESULTS = {
    strategyName: 'NIFTY RSI Crossover',
    period: 'Jan 1, 2023 - Jan 1, 2024',
    metrics: {
        totalPnl: 12500.50,
        winRate: 62.5,
        maxDrawdown: -8.2,
        totalTrades: 48,
    },
    pnlChartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Cumulative P&L',
            data: [0, 1200, 800, 1500, 3000, 2800, 4000, 5000, 6200, 5500, 7000, 8300],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.1,
        }]
    }
};

export const MOCK_BROKERS = [
    { id: 1, name: 'Zerodha', apiKey: 'ZI...', status: 'Disconnected' },
    { id: 2, name: 'AngelOne', apiKey: 'AN...', status: 'Disconnected' },
];

export const MOCK_USERS = [
    { id: 101, username: 'demo@finlox.com', role: 'User', strategies: 2, createdAt: '2024-10-01' },
    { id: 102, username: 'admin@finlox.com', role: 'Admin', strategies: 0, createdAt: '2024-09-15' },
    { id: 103, username: 'sanyog.sharma', role: 'User', strategies: 5, createdAt: '2024-10-05' },
];

export const MOCK_SYSTEM_STATUS = {
    userApi: 'Online',
    brokerApi: 'Online',
    database: 'Online',
    liveDataFeed: 'Connected',
};