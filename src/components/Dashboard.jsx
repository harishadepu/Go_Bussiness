import React from "react";
import Metric from "./Metric";
import Footer from "./Footer";
import ReferralTables from "./ReferralTables";

export default function Dashboard({
  metrics,
  referrals,
  serviceSummary,
  referralInfo,
  loading,
  error,
}) {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <h1 className="font-bold text-2xl">Referral Dashboard</h1>
      <p className="text-gray-600">
        Track your referrals, earnings, and partner activity in one place.
      </p>

      {/* Loading & Error */}
      {loading && (
        <p role="alert" className="text-blue-500">
          Loading referrals...
        </p>
      )}
      {error && (
        <p role="alert" className="text-red-500">
          Error: {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {/* Overview Section */}
          <section
            role="region"
            aria-label="Overview metrics"
            className="bg-white rounded-lg shadow p-4"
          >
            <h3 className="text-lg font-semibold mb-4">Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {metrics.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col items-center bg-white shadow-md rounded-lg p-4 border border-gray-200"
                >
                  {/* You can replace item.icon with react-icons or images */}
                  <div className="text-purple-500 bg-purple-700 px-4 py-3 rounded-2xl text-white text-3xl mb-2">
                    {item.kind === "currency" ? "$" : item.kind === "percent" ? "%" : "#"}
                  </div>
                  <p className="text-xl font-bold text-gray-800">{item.value}</p>
                  <h3 className="text-sm font-medium text-gray-500">{item.label}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* Service Summary Section */}
          {serviceSummary && (
            <section
              role="region"
              aria-label="Service summary"
              className="bg-white rounded-lg shadow p-4"
            >
              <h3 className="text-lg font-semibold mb-4">Service summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="border border-gray-100 rounded-lg bg-gray-100 py-4 px-2">
                  <p className="font-medium text-gray-500">Service</p>
                  <p className="text-blue-500 text-sm font-semibold">{serviceSummary.service}</p>
                </div>
                <div className="border border-gray-100 rounded-lg bg-gray-100 py-4 px-2">
                  <p className="font-medium text-gray-500">Your Referrals</p>
                  <p>{serviceSummary.yourReferrals}</p>
                </div>
                <div className="border border-gray-100 rounded-lg bg-gray-100 py-4 px-2">
                  <p className="font-medium text-gray-500">Active Referrals</p>
                  <p>{serviceSummary.activeReferrals}</p>
                </div>
                <div className="border border-gray-100 rounded-lg bg-gray-100 py-4 px-2">
                  <p className="font-medium text-gray-500">Total Ref. Earnings</p>
                  <p>{serviceSummary.totalEarnings}</p>
                </div>
              </div>
            </section>
          )}

          {/* Share Referral Section */}
          {referralInfo && (
            <section
              role="region"
              aria-label="Share referral"
              className="bg-white rounded-lg shadow p-4"
            >
              <h3 className="text-lg font-semibold mb-4">
                Refer friends and earn more
              </h3>
              <div className="flex items-center w-full">
                <div className="flex gap-2 flex-col w-full">
                  <label className="text-gray-500 text-sm md:text-md">Your Referral Link</label>
                  <div className="flex items-center gap-2">
                    <input
                    type="text"
                    readOnly
                    value={referralInfo.link}
                    className="w-full text-sm border border-gray-200 px-2 py-1 rounded"
                  />
                  <button
                    onClick={() => navigator.clipboard.writeText(referralInfo.link)}
                    className="bg-blue-500 text-white p-1 md:px-3 md:py-1 rounded"
                  >
                    Copy
                  </button>
                  </div>
                  
                </div>
                <div className="flex gap-2 flex-col w-full">
                  <label className="text-gray-500 text-sm md:text-md">Your Referral Code</label>
                  <div className="flex items-center gap-2">
                    <input
                    type="text"
                    readOnly
                    value={referralInfo.code}
                    className="w-full text-sm border border-gray-200 px-2 py-1 rounded"
                  />
                  <button
                    onClick={() => navigator.clipboard.writeText(referralInfo.code)}
                    className="bg-blue-500 text-white p-1 md:px-3 md:py-1 rounded"
                  >
                    Copy
                  </button>
                    </div>
                </div>
              </div>
            </section>
          )}

          {/* All Referrals Table */}
          <ReferralTables referrals={referrals}/>
        </>
      )}

      <Footer />
    </div>
  );
};

