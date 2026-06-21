import React from "react";
import {
  FaDollarSign,
  FaPercentage,
  FaHashtag,
  FaUniversity,
} from "react-icons/fa";

const metrics = [
  { id: "balance", label: "Total Balance", value: "$9,568.00", kind: "currency", icon: <FaDollarSign /> },
  { id: "discountPct", label: "Discount Percentage", value: "60%", kind: "percent", icon: <FaPercentage /> },
  { id: "totalRef", label: "Total Referral", value: "50", kind: "number", icon: <FaHashtag /> },
  { id: "discountAmt", label: "Discount Amount", value: "$300", kind: "currency", icon: <FaDollarSign /> },
  { id: "commissionAmt", label: "Commission Amount", value: "$465.00", kind: "currency", icon: <FaDollarSign /> },
  { id: "totalEarn", label: "Total Earning", value: "$158.00", kind: "currency", icon: <FaDollarSign /> },
  { id: "commissionDisc", label: "Commission Discount", value: "40%", kind: "percent", icon: <FaPercentage /> },
  { id: "bankTransfer", label: "Total Bank Transfer", value: "$534.00", kind: "currency", icon: <FaUniversity /> },
];

function Metric() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Logo + Heading */}
      <div className="flex items-center mb-8">
        <img
          src="/images/logo.png" // place your logo in public/images
          alt="Company Logo"
          className="h-12 w-12 mr-3"
        />
        <h1 className="text-3xl font-bold text-gray-800">Overview</h1>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className="flex flex-col items-center bg-white shadow-md rounded-lg p-6 border border-gray-200"
          >
            {/* Icon inside a circle */}
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-purple-600 text-2xl mb-3">
              {metric.icon}
            </div>
            <p className="text-xl font-bold text-gray-800">{metric.value}</p>
            <h3 className="text-sm font-medium text-gray-500">{metric.label}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Metric;
