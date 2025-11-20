import React from 'react';

function StatCard({ title, value, isPositive }) {
    let valueColor = 'text-gray-900';
    if (isPositive === true) valueColor = 'text-green-600';
    if (isPositive === false) valueColor = 'text-red-600';

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h4>
            <p className={`text-3xl font-bold mt-1 ${valueColor}`}>{value}</p>
        </div>
    );
}

export default StatCard;