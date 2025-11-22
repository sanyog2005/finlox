import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Layout
import MainLayout from "./components/layout/MainLayout";

// Pages
import LoginScreen from "./pages/LoginScreen";
import SignupScreen from "./pages/SignupScreen";
import Dashboard from "./pages/Dashboard";
import StrategyBuilder from "./pages/StrategyBuilder";
import BacktestResults from "./pages/BacktestResults";
import BrokerSettings from "./pages/BrokerSettings";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import Plans from "./pages/Plans";
import AdminPanel from "./pages/AdminPanel";
import StaffRoles from "./pages/StaffRoles";
import Market from "./pages/Market";
import PlatformAdmin from "./pages/PlatformAdmin";
import SupportChat from "./pages/SupportChat";
import AdminChat from "./pages/AdminChat";
import SupportStaff from "./pages/SupportStaff";

// Mock data
import {
    MOCK_STRATEGIES,
    MOCK_BACKTEST_RESULTS,
    MOCK_BROKERS,
    MOCK_USERS,
    MOCK_SYSTEM_STATUS
} from "./data/mockData";

function App() {
    // Authentication state
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);

    // App state
    const [strategies, setStrategies] = useState(MOCK_STRATEGIES);
    const [currentStrategy, setCurrentStrategy] = useState(null);
    const [currentResults, setCurrentResults] = useState(null);

    const [brokers, setBrokers] = useState(MOCK_BROKERS);
    const [paperStrategies, setPaperStrategies] = useState([]);
    const [liveData, setLiveData] = useState({ pnl: 0, status: "Disconnected" });
    const liveFeedInterval = useRef(null);

    const [users, setUsers] = useState(MOCK_USERS);
    const [systemStatus, setSystemStatus] = useState(MOCK_SYSTEM_STATUS);

    // Login handler
    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;

        setIsAuthenticated(true);
        setIsAdmin(email === "admin@finlox.com");
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setIsAdmin(false);
    };

    return (
        <>
            {/* PUBLIC ROUTES */}
            {!isAuthenticated && (
                <Routes>
                    <Route path="/login" element={<LoginScreen onLogin={handleLogin} />} />
                    <Route path="/signup" element={<SignupScreen onSignup={handleLogin} />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            )}

            {/* PRIVATE ROUTES */}
            {isAuthenticated && (
                <MainLayout onLogout={handleLogout} isAdmin={isAdmin}>
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />

                        {/* Dashboard */}
                        <Route
                            path="/dashboard"
                            element={
                                <Dashboard
                                    strategies={strategies}
                                    onCreateNew={() => setCurrentStrategy(null)}
                                    onEdit={setCurrentStrategy}
                                    onDelete={(id) =>
                                        setStrategies(strategies.filter((s) => s.id !== id))
                                    }
                                    onRunBacktest={(s) =>
                                        setCurrentResults({
                                            ...MOCK_BACKTEST_RESULTS,
                                            strategyName: s.name,
                                        })
                                    }
                                    paperStrategies={paperStrategies}
                                    liveData={liveData}
                                />
                            }
                        />

                        {/* Strategy Builder */}
                        <Route
                            path="/builder"
                            element={
                                <StrategyBuilder
                                    strategy={currentStrategy}
                                    onSave={(strategy) => {
                                        if (strategy.id) {
                                            setStrategies((prev) =>
                                                prev.map((s) =>
                                                    s.id === strategy.id ? strategy : s
                                                )
                                            );
                                        } else {
                                            setStrategies((prev) => [
                                                ...prev,
                                                { ...strategy, id: Date.now() },
                                            ]);
                                        }
                                    }}
                                />
                            }
                        />

                        {/* Backtest */}
                        <Route
                            path="/results"
                            element={<BacktestResults results={currentResults} />}
                        />

                        {/* Other routes */}
                        <Route path="/brokers" element={<BrokerSettings brokers={brokers} />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/notifications" element={<Notifications />} />
                        <Route
                            path="/plans"
                            element={<Plans userRole={isAdmin ? "Admin" : "User"} />}
                        />
                        <Route path="/market" element={<Market />} />
                        <Route path="/platform" element={<PlatformAdmin />} />

                        {/* Admin Section */}
                        <Route path="/admin" element={<AdminPanel
      users={users}
     
    />} />
                        <Route path="/staffRoles" element={<StaffRoles />} />
                        <Route path="/contactAgent" element={<SupportChat />} />
                        <Route path="/contactSupport" element={<SupportStaff />} />
                        <Route path="/adminChat" element={<AdminChat />} />

                        {/* Fallback */}
                        <Route path="*" element={<Dashboard
                                    strategies={strategies}
                                    onCreateNew={() => setCurrentStrategy(null)}
                                    onEdit={setCurrentStrategy}
                                    onDelete={(id) =>
                                        setStrategies(strategies.filter((s) => s.id !== id))
                                    }
                                    onRunBacktest={(s) =>
                                        setCurrentResults({
                                            ...MOCK_BACKTEST_RESULTS,
                                            strategyName: s.name,
                                        })
                                    }
                                    paperStrategies={paperStrategies}
                                    liveData={liveData}
                                />} />
                    </Routes>
                </MainLayout>
            )}
        </>
    );
}

export default App;
