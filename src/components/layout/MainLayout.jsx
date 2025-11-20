import React from 'react';
import Sidebar from './Sidebar';

function MainLayout({ children, onNavigate, onLogout, isAdmin }) {
    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar onNavigate={onNavigate} onLogout={onLogout} isAdmin={isAdmin} />
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}

export default MainLayout;