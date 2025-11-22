import React, { useState } from "react";
import {
    LayoutDashboard,
    Plus,
    BarChart,
    Settings,
    LogOut,
    Shield,
    BriefcaseBusiness,
    PersonStanding,
    BadgeDollarSignIcon,
    Settings2Icon,
    BellIcon,
    Contact,
    ContactIcon,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

function Sidebar({ onLogout, isAdmin }) {
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);

    const isActive = (path) =>
        location.pathname === path
            ? "bg-white/20 text-white shadow-inner border-l-4 border-blue-400"
            : "text-gray-300";

    return (
        <div
            className={`
                h-full bg-gradient-to-b from-gray-900 to-gray-800 
                text-white shadow-xl border-r border-gray-700
                backdrop-blur-xl transition-all duration-300
                ${collapsed ? "w-20" : "w-64"}
            `}
        >

            {/* Header */}
            <div className="relative flex items-center justify-between h-20 px-4 border-b border-gray-700">
                {!collapsed && (
                    <span className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                        FinLox
                    </span>
                )}

                {/* Collapse Button */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-2 rounded-lg hover:bg-white/10 transition"
                >
                    {collapsed ? (
                        <ChevronRight size={22} className="text-gray-300" />
                    ) : (
                        <ChevronLeft size={22} className="text-gray-300" />
                    )}
                </button>
            </div>

            {/* Navigation */}
            <nav className="px-3 py-6 space-y-2">
                {/* USER SECTION */}
                {!isAdmin && (
                    <>
                        <SidebarLink
                            to="/dashboard"
                            icon={<LayoutDashboard size={20} />}
                            text="Dashboard"
                            collapsed={collapsed}
                            active={isActive("/dashboard")}
                        />

                        <SidebarLink
                            to="/builder"
                            icon={<Plus size={20} />}
                            text="New Strategy"
                            collapsed={collapsed}
                            active={isActive("/builder")}
                        />

                        <SidebarLink
                            to="/analytics"
                            icon={<BarChart size={20} />}
                            text="Analytics"
                            collapsed={collapsed}
                            active={isActive("/analytics")}
                        />

                        <SidebarLink
                            to="/brokers"
                            icon={<Settings size={20} />}
                            text="Broker Settings"
                            collapsed={collapsed}
                            active={isActive("/brokers")}
                        />

                        <SidebarLink
                            to="/market"
                            icon={<BadgeDollarSignIcon size={20} />}
                            text="Market"
                            collapsed={collapsed}
                            active={isActive("/market")}
                        />

                        <SidebarLink
                            to="/plans"
                            icon={<BriefcaseBusiness size={20} />}
                            text="Business Plans"
                            collapsed={collapsed}
                            active={isActive("/plans")}
                        />

                        <SidebarLink
                            to="/notifications"
                            icon={<BellIcon size={20} />}
                            text="Notifications"
                            collapsed={collapsed}
                            active={isActive("/notifications")}
                        />

                        <SidebarLink
                            to="/contactSupport"
                            icon={<Contact size={20} />}
                            text="Contact Support"
                            collapsed={collapsed}
                            active={isActive("/contactSupport")}
                        />
                    </>
                )}

                {/* ADMIN SECTION */}
                {isAdmin && (
                    <>
                        {!collapsed && (
                            <h2 className="text-lg font-semibold text-gray-400 px-3 mt-4">
                                ADMIN MENU
                            </h2>
                        )}

                        <SidebarLink
                            to="/admin"
                            icon={<Shield size={20} />}
                            text="Admin Panel"
                            collapsed={collapsed}
                            active={isActive("/admin")}
                        />

                        <SidebarLink
                            to="/staffRoles"
                            icon={<PersonStanding size={20} />}
                            text="Staff Roles"
                            collapsed={collapsed}
                            active={isActive("/staffRoles")}
                        />

                        <SidebarLink
                            to="/platform"
                            icon={<Settings2Icon size={20} />}
                            text="Platform Settings"
                            collapsed={collapsed}
                            active={isActive("/platform")}
                        />

                        <SidebarLink
                            to="/adminChat"
                            icon={<ContactIcon size={20} />}
                            text="Resolve Problems"
                            collapsed={collapsed}
                            active={isActive("/adminChat")}
                        />
                    </>
                )}
            </nav>

            {/* Logout */}
            <div className="px-4 py-4 border-t border-gray-700">
                <button
                    onClick={onLogout}
                    className="
                        w-full flex items-center justify-center gap-2 
                        px-4 py-2 rounded-xl 
                        bg-red-600/20 text-red-300 
                        hover:bg-red-600 hover:text-white 
                        transition-all duration-300
                    "
                >
                    <LogOut size={20} />
                    {!collapsed && "Logout"}
                </button>
            </div>
        </div>
    );
}

/* Subcomponent for links */
function SidebarLink({ to, icon, text, collapsed, active }) {
    return (
        <Link
            to={to}
            className={`
                flex items-center gap-4 px-4 py-3 rounded-xl
                hover:bg-white/10 transition-all duration-300
                ${active}
            `}
        >
            {icon}
            {!collapsed && <span className="text-sm font-medium">{text}</span>}
        </Link>
    );
}

export default Sidebar;
