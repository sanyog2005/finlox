import React from 'react';

function SidebarLink({ icon, text, onClick }) {
    return (
        <button
            onClick={onClick}
            className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white group"
        >
            {React.cloneElement(icon, { className: "mr-3 text-gray-400 group-hover:text-white" })}
            {text}
        </button>
    );
}

export default SidebarLink;