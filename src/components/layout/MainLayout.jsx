import React from "react";
import Sidebar from "./Sidebar";

function MainLayout({ children, onLogout, isAdmin }) {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <Sidebar onLogout={onLogout} isAdmin={isAdmin} />

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}

export default MainLayout;
