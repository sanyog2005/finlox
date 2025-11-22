import React from "react";

function SidebarLink({ icon, text, onClick, collapsed }) {
    return (
        <button
            onClick={onClick}
            className={`
                group flex items-center w-full
                px-4 py-3 rounded-xl
                transition-all duration-300
                hover:bg-white/10 hover:shadow-md
                text-gray-300 hover:text-white
                relative overflow-hidden
            `}
        >
            {/* ICON */}
            <div
                className="
                    flex items-center justify-center 
                    text-gray-400 group-hover:text-white
                    transition-all duration-300
                "
            >
                {React.cloneElement(icon, {
                    size: 20,
                    className: "group-hover:scale-110 transition-transform duration-300"
                })}
            </div>

            {/* TEXT (Hidden when collapsed) */}
            {!collapsed && (
                <span
                    className="
                        ml-3 text-sm font-medium 
                        group-hover:text-white
                        transition-all duration-300
                    "
                >
                    {text}
                </span>
            )}

            {/* Hover Glow Effect */}
            <span
                className="
                    absolute inset-0 rounded-xl opacity-0 
                    group-hover:opacity-20 
                    bg-gradient-to-r from-blue-400 to-purple-400 
                    transition-opacity duration-500
                "
            ></span>
        </button>
    );
}

export default SidebarLink;
