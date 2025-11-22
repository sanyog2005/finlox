import React from 'react';
import { useLocation, Link } from "react-router-dom";
import {
    LayoutDashboard,
    Plus,
    BarChart,
    Settings,
    LogOut,
    Shield,
    Briefcase,
    Users,
    DollarSign,
    Sliders,
    Bell,
    MessageSquare,
    Headphones,
    ShieldCheck,
    Activity
} from 'lucide-react';

// Helper component for consistent link styling
const SidebarLink = ({ to, icon: Icon, label, isActive }) => (
    <Link
        to={to}
        className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive 
            ? 'bg-cyan-500/10 text-cyan-400 shadow-lg shadow-cyan-900/20' 
            : 'text-gray-400 hover:bg-gray-800 hover:text-white'
        }`}
    >
        <Icon 
            size={20} 
            className={`transition-colors ${isActive ? 'text-cyan-400' : 'text-gray-500 group-hover:text-white'}`} 
        />
        <span className="font-medium text-sm tracking-wide">{label}</span>
        
        {isActive && (
            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
        )}
    </Link>
);

function Sidebar({ onLogout, isAdmin }) {
    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <div className="flex flex-col w-72 h-full bg-gray-900 border-r border-gray-800 text-gray-100">
            
            {/* --- HEADER --- */}
            <div className="flex items-center gap-3 px-6 h-20 border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-900/20">
                    <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-bold text-white tracking-tight">FinLox</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        {isAdmin ? 'Admin Console' : 'Trading Desk'}
                    </span>
                </div>
            </div>

            {/* --- NAVIGATION --- */}
            <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-800">
                
                {/* USER MENU */}
                {!isAdmin && (
                    <div className="space-y-1">
                        <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Main Menu</p>
                        
                        <SidebarLink 
                            to="/dashboard" 
                            icon={LayoutDashboard} 
                            label="Dashboard" 
                            isActive={currentPath === '/dashboard'} 
                        />
                        <SidebarLink 
                            to="/market" 
                            icon={Activity} 
                            label="Live Market" 
                            isActive={currentPath === '/market'} 
                        />
                        <SidebarLink 
                            to="/analytics" 
                            icon={BarChart} 
                            label="Analytics" 
                            isActive={currentPath === '/analytics'} 
                        />
                        <SidebarLink 
                            to="/builder" 
                            icon={Plus} 
                            label="Strategy Builder" 
                            isActive={currentPath === '/builder'} 
                        />

                        <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mt-8 mb-3">Configuration</p>
                        
                        <SidebarLink 
                            to="/brokers" 
                            icon={Settings} 
                            label="Broker Connections" 
                            isActive={currentPath === '/brokers'} 
                        />
                        <SidebarLink 
                            to="/plans" 
                            icon={DollarSign} 
                            label="Subscription Plans" 
                            isActive={currentPath === '/plans'} 
                        />
                        <SidebarLink 
                            to="/notifications" 
                            icon={Bell} 
                            label="Notifications" 
                            isActive={currentPath === '/notifications'} 
                        />

                        <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mt-8 mb-3">Support</p>

                        <SidebarLink 
                            to="/contactAgent" 
                            icon={MessageSquare} 
                            label="AI Agent" 
                            isActive={currentPath === '/contactAgent'} 
                        />
                        <SidebarLink 
                            to="/contactSupport" 
                            icon={Headphones} 
                            label="Customer Support" 
                            isActive={currentPath === '/contactSupport'} 
                        />
                    </div>
                )}

                {/* ADMIN MENU */}
                {isAdmin && (
                    <div className="space-y-1">
                        <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Administration</p>
                        
                        <SidebarLink 
                            to="/admin" 
                            icon={Shield} 
                            label="Admin Panel" 
                            isActive={currentPath === '/admin'} 
                        />
                        <SidebarLink 
                            to="/staffRoles" 
                            icon={Users} 
                            label="Staff Management" 
                            isActive={currentPath === '/staffRoles'} 
                        />
                        <SidebarLink 
                            to="/platform" 
                            icon={Sliders} 
                            label="Platform Settings" 
                            isActive={currentPath === '/platform'} 
                        />
                        <SidebarLink 
                            to="/adminChat" 
                            icon={MessageSquare} 
                            label="Support Inbox" 
                            isActive={currentPath === '/adminChat'} 
                        />
                        <SidebarLink 
                            to="/plans" 
                            icon={Briefcase} 
                            label="Plan Editor" 
                            isActive={currentPath === '/plans'} 
                        />
                    </div>
                )}
            </nav>

            {/* --- FOOTER / LOGOUT --- */}
            <div className="p-4 border-t border-gray-800 bg-gray-900">
                <button
                    onClick={onLogout}
                    className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-400 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all group"
                >
                    <LogOut size={20} className="mr-3 group-hover:text-red-400 transition-colors" />
                    Sign Out
                </button>
            </div>
        </div>
    );
}

export default Sidebar;