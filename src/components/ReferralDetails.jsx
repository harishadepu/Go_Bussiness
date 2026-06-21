import React from "react";
import { useParams, Link } from "react-router-dom";

const ReferralDetails = ({ referrals, loading }) => {
  const { id } = useParams();
  const referral = referrals.find((r) => String(r.id) === id);

  if (loading) {
    return (
      <div className="max-w-lg rounded-lg p-6">
        <Link to="/" className="text-blue-500 mb-4 font-bold">
          ← Back to dashboard
        </Link>
        <h1 className="text-2xl font-bold mb-2">Referral Details</h1>
        <p className="text-gray-500">Loading referral...</p>
      </div>
    );
  }

  if (!referral) {
    return (
      <div className="max-w-lg rounded-lg p-6">
        <Link to="/" className="text-blue-500 font-bold mb-4 block">
          ← Back to dashboard
        </Link>
        <h1 className="text-2xl font-bold mb-2">Referral Details</h1>
        <p className="text-gray-500">Referral not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg rounded-lg p-6">
      <Link to="/" className="text-blue-500 font-bold mb-4 block">
        ← Back to dashboard
      </Link>
      <h1 className="text-2xl font-bold mb-2">Referral Details</h1>
      <p className="text-gray-600 mb-4">
        Full information for this referral partner.
      </p>

      <div className="space-y-3 bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">{referral.name}</h2>
          <p className="bg-gray-300 rounded-2xl px-4 py-2 font-bold text-blue-500">{referral.serviceName}</p>
        </div>
        
        <div className="flex items-center">
          <div className="flex flex-col gap-5 w-40">
          <span className="font-medium text-gray-500 text-md">REFERRAL ID</span>
          <span className="font-medium text-gray-500 text-md">NAME</span>
          <span className="font-medium text-gray-500 text-md">SERVICE NAME</span>
          <span className="font-medium text-gray-500 text-md">DATE</span>
          <span className="font-medium text-gray-500 text-md">PROFILE</span>
        </div>
        <div className="flex flex-col gap-5">
          <span className="font-medium text-md font-semibold">{referral.id}</span>
          <span className="font-medium text-md font-semibold">{referral.name}</span>
          <span className="font-medium text-md font-semibold">{referral.serviceName}</span>
          <span className="font-medium text-md font-semibold">{referral.date}</span>
          <span className="font-medium text-md font-semibold">{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(referral.profit)}</span>
        </div>
        </div>
        
      </div>
    </div>
  );
};

export default ReferralDetails;
