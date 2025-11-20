import React from 'react';
import { LayoutDashboard, Plus, BarChart, Settings, LogOut, Shield, BriefcaseBusiness, PersonStanding, BadgeDollarSignIcon, Settings2Icon, BellIcon, ChartAreaIcon, Contact, ContactRoundIcon, ContactIcon } from 'lucide-react';
import SidebarLink from './SidebarLink';

function Sidebar({ onNavigate, onLogout, isAdmin }) {
    return (
        <div className="flex flex-col w-64 h-full bg-gray-800 text-white">
            <div className="flex items-center justify-center h-20 border-b border-gray-700">
                <span className="text-2xl font-bold text-blue-400">FinLox-</span><br/>
                {isAdmin && (
                         <span className="text-2xl font-bold text-blue-400 font-sans">Admin</span>
                )}
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
              {!isAdmin && (  <SidebarLink icon={<LayoutDashboard size={20} />} text="Dashboard" onClick={() => onNavigate('dashboard')} />)}
               {!isAdmin && ( <SidebarLink icon={<Plus size={20} />} text="New Strategy" onClick={() => onNavigate('builder')} />)}
              {!isAdmin && (  <SidebarLink icon={<BarChart size={20} />} text="Analytics" onClick={() => onNavigate('analytics')} />)}
                {!isAdmin && (     <SidebarLink icon={<Settings size={20} />} text="Broker Settings" onClick={() => onNavigate('brokers')} />)}
                 {!isAdmin && (          <SidebarLink icon={<BadgeDollarSignIcon size={20} />} text="Market" onClick={() => onNavigate('market')} />)}
                 {!isAdmin && (<SidebarLink icon={<BriefcaseBusiness size={20} />} text="Buisness Plans" onClick={() => onNavigate('plans')} />)}
                 {!isAdmin && (<SidebarLink icon={<BellIcon size={20} />} text="Notifications" onClick={() => onNavigate('notifications')} />)}
                {!isAdmin && (    <SidebarLink icon={<Contact size={20} />} text="Contact Support" onClick={() => onNavigate('contactSupport')} />)}
                 {isAdmin && (
                    <h2 className='text-xl m-4 font-bold'>Admin</h2>
                )}
                {isAdmin && (
                    <SidebarLink icon={<Shield size={20} />} text="Admin Panel" onClick={() => onNavigate('admin')} />
                )}
                {isAdmin && (
                    <SidebarLink icon={<PersonStanding size={20} />} text="Staff Roles" onClick={() => onNavigate('staffRoles')} />
                )}
                 {isAdmin && (
                    <SidebarLink icon={<Settings2Icon size={20} />} text="Platform Settings" onClick={() => onNavigate('platform')} />
                )}
                   {isAdmin && (
                    <SidebarLink icon={<ContactIcon size={20} />} text="Resolve Problem" onClick={() => onNavigate('adminChat')} />
                )}
               
               
                    
              
            </nav>
            <div className="px-4 py-4 border-t border-gray-700">
                <button 
                    onClick={onLogout}
                    className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white group"
                >
                    <LogOut size={20} className="mr-3 text-gray-400 group-hover:text-white" />
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Sidebar;