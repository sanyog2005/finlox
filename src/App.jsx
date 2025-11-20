import React, { useState, useEffect, useRef } from 'react';

// Data
import {
    MOCK_STRATEGIES,
    MOCK_BACKTEST_RESULTS,
    MOCK_BROKERS,
    MOCK_USERS,
    MOCK_SYSTEM_STATUS
} from './data/mockData';

// Layout
import MainLayout from './components/layout/MainLayout';

// Pages
// ... other imports
// ... other imports
// ... other imports
// import Analytics from './pages/Analytics'; // You add this line
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';
import Plans from './pages/Plans'; // You add this line
import LoginScreen from './pages/LoginScreen';
import SignupScreen from './pages/SignupScreen';
import Dashboard from './pages/Dashboard';
import StrategyBuilder from './pages/StrategyBuilder';
import BacktestResults from './pages/BacktestResults';
import BrokerSettings from './pages/BrokerSettings';
import AdminPanel from './pages/AdminPanel';
import StaffRoles from './pages/StaffRoles';
import Market from './pages/Market';
import PlatformAdmin from './pages/PlatformAdmin';
import SupportChat from './pages/SupportChat';
import AdminChat from './pages/AdminChat';


// --- Main Application ---
function App() {
    const [page, setPage] = useState('login'); // 'login', 'signup', 'dashboard', 'builder', 'results', 'brokers', 'admin'
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [strategies, setStrategies] = useState(MOCK_STRATEGIES);
    const [currentStrategy, setCurrentStrategy] = useState(null);
    const [currentResults, setCurrentResults] = useState(null);
    
    // --- Phase 2 State ---
    const [brokers, setBrokers] = useState(MOCK_BROKERS);
    const [paperStrategies, setPaperStrategies] = useState([]);
    const [liveData, setLiveData] = useState({ pnl: 0, status: 'Disconnected' });
    const liveFeedInterval = useRef(null);

    // --- Admin State ---
    const [isAdmin, setIsAdmin] = useState(false);
    const [users, setUsers] = useState(MOCK_USERS);
    const [systemStatus, setSystemStatus] = useState(MOCK_SYSTEM_STATUS);


    // --- Phase 2: Simulate Live Data Feed ---
    useEffect(() => {
        if (liveData.status === 'Connected') {
            liveFeedInterval.current = setInterval(() => {
                // Simulate P&L ticks for active paper strategies
                if (paperStrategies.length > 0) {
                    setLiveData(prevData => ({
                        ...prevData,
                        pnl: prevData.pnl + (Math.random() - 0.5) * 50
                    }));
                }
            }, 2000);
        } else {
            clearInterval(liveFeedInterval.current);
        }
        return () => clearInterval(liveFeedInterval.current);
    }, [liveData.status, paperStrategies.length]);


    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate checking if user is admin
        const email = e.target.email.value;
        if (email === 'admin@finlox.com') {
            setIsAdmin(true);
        } else {
            setIsAdmin(false);
        }
        setIsAuthenticated(true);
        setPage('dashboard');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setPage('login');
        // Reset Phase 2 state
        setPaperStrategies([]);
        setLiveData({ pnl: 0, status: 'Disconnected' });
        setBrokers(MOCK_BROKERS);
        setIsAdmin(false); // Reset admin state
    };

    const navigateTo = (pageName) => {
        setPage(pageName);
    };

    const handleCreateNew = () => {
        setCurrentStrategy(null);
        setPage('builder');
    };

    const handleEditStrategy = (strategy) => {
        setCurrentStrategy(strategy);
        setPage('builder');
    };
    
    const handleDeleteStrategy = (strategyId) => {
        setStrategies(strategies.filter(s => s.id !== strategyId));
    };

    const handleSaveStrategy = (strategy) => {
        if (strategy.id) {
            // Update existing
            setStrategies(strategies.map(s => s.id === strategy.id ? strategy : s));
        } else {
            // Create new
            setStrategies([...strategies, { ...strategy, id: Date.now() }]);
        }
        setPage('dashboard');
    };

    const handleRunBacktest = (strategy) => {
        // Simulate running a backtest
        setCurrentResults({ ...MOCK_BACKTEST_RESULTS, strategyName: strategy.name });
        setPage('results');
    };

    // --- Phase 2 Handlers ---
    const handleSaveBroker = (broker) => {
        if (broker.id) {
            setBrokers(brokers.map(b => b.id === broker.id ? {...b, apiKey: broker.apiKey, apiSecret: broker.apiSecret} : b));
        } else {
            setBrokers([...brokers, { ...broker, id: Date.now(), status: 'Disconnected' }]);
        }
        setPage('brokers');
    };
    
    const handleConnectBroker = (brokerId) => {
        // Simulate connecting to a broker
        setBrokers(brokers.map(b => b.id === brokerId ? {...b, status: 'Connected'} : {...b, status: 'Disconnected'}));
        setLiveData({ pnl: 0, status: 'Connected' });
    };

    const handleDisconnectBroker = (brokerId) => {
        setBrokers(brokers.map(b => b.id === brokerId ? {...b, status: 'Disconnected'} : b));
        setLiveData({ pnl: 0, status: 'Disconnected' });
    };

    const handleRunPaperTrade = (strategy) => {
        if (liveData.status !== 'Connected') {
            alert('Please connect to a broker first on the Broker Settings page.');
            return;
        }
        if (paperStrategies.find(s => s.id === strategy.id)) return;
        setPaperStrategies([...paperStrategies, strategy]);
    };
    
    const handleStopPaperTrade = (strategyId) => {
        setPaperStrategies(paperStrategies.filter(s => s.id !== strategyId));
    };
    
    // --- Admin Handlers ---
    const handleDeleteUser = (userId) => {
        if (userId === 102) { // Don't let admin delete themselves
            alert('Cannot delete the primary admin account.');
            return;
        }
        setUsers(users.filter(u => u.id !== userId));
    };

    // --- Page Rendering Logic ---
    const renderPageContent = () => {
        switch (page) {
            case 'plans': // You add this line
                return <Plans userRole={isAdmin ? 'Admin' : 'User'} />; 
            case 'analytics':
                return <Analytics />;
            case 'staffRoles':
                return <StaffRoles />;
            case 'market':
                return <Market />; 
            case 'platform':
                return <PlatformAdmin />;   
            case 'notifications':
                return <Notifications/>;
            case 'contactSupport':
                return <SupportChat/>;
            case 'adminChat':
                return <AdminChat/>;                 
            case 'dashboard':
                return <Dashboard 
                    strategies={strategies} 
                    onCreateNew={handleCreateNew} 
                    onEdit={handleEditStrategy}
                    onDelete={handleDeleteStrategy}
                    onRunBacktest={handleRunBacktest}
                    paperStrategies={paperStrategies}
                    liveData={liveData}
                    onRunPaperTrade={handleRunPaperTrade}
                    onStopPaperTrade={handleStopPaperTrade}
                />;
            case 'builder':
                return <StrategyBuilder 
                    strategy={currentStrategy} 
                    onSave={handleSaveStrategy}
                    onBack={() => setPage('dashboard')}
                />;
            case 'results':
                return <BacktestResults 
                    results={currentResults} 
                    onBack={() => setPage('dashboard')}
                />;
            case 'brokers':
                return <BrokerSettings
                    brokers={brokers}
                    onSave={handleSaveBroker}
                    onConnect={handleConnectBroker}
                    onDisconnect={handleDisconnectBroker}
                />;
            case 'admin':
                return <AdminPanel
                    users={users}
                    systemStatus={systemStatus}
                    onDeleteUser={handleDeleteUser}
                />;
               
            default:
                return <Dashboard 
                    strategies={strategies} 
                    onCreateNew={handleCreateNew} 
                    onEdit={handleEditStrategy}
                    onDelete={handleDeleteStrategy}
                    onRunBacktest={handleRunBacktest}
                    paperStrategies={paperStrategies}
                    liveData={liveData}
                    onRunPaperTrade={handleRunPaperTrade}
                    onStopPaperTrade={handleStopPaperTrade}
                />;
        }
    };

    // --- Main Return ---
    if (!isAuthenticated) {
        switch (page) {
            case 'login':
                return <LoginScreen onLogin={handleLogin} onNavigate={navigateTo} />;
            case 'signup':
                return <SignupScreen onSignup={handleLogin} onNavigate={navigateTo} />;
            default:
                return <LoginScreen onLogin={handleLogin} onNavigate={navigateTo} />;
        }
    }

    return (
        <div className="min-h-screen font-sans">
            <MainLayout onNavigate={navigateTo} onLogout={handleLogout} isAdmin={isAdmin}>
                {renderPageContent()}
            </MainLayout>
        </div>
    );
}

export default App;