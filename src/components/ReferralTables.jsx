import React, { useState } from "react";

const ReferralTables = ({ referrals }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const rowsPerPage = 10;

  // Filter by search (name or serviceName)
  const filtered = referrals.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.serviceName.toLowerCase().includes(search.toLowerCase())
  );

  // Sort by date
  const sorted = [...filtered].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  // Pagination
  const totalPages = Math.ceil(sorted.length / rowsPerPage);
  const paginatedRows = sorted.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <div className="bg-white rounded-lg shadow p-4 overflow-auto md:overflow-none">
      <h3 className="text-lg font-semibold mb-4">All referrals</h3>

      {/* Search & Sort Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
  {/* Search */}
  <div className="flex flex-col md:flex-row md:items-center gap-2 flex-1">
    <label htmlFor="search" className="font-medium">Search</label>
    <input
      id="search"
      type="search"
      placeholder="Name or service…"
      aria-label="Search referrals"
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setPage(1);
      }}
      className="outline-none border border-gray-300 px-2 py-1 rounded flex-1"
    />
  </div>

  {/* Sort */}
  <div className="flex items-center gap-2">
    <label htmlFor="sort" className="font-medium">Sort by date</label>
    <select
      id="sort"
      value={sortOrder}
      onChange={(e) => {
        setSortOrder(e.target.value);
        setPage(1);
      }}
      className="border border-gray-300 px-2 py-1 rounded"
    >
      <option value="newest">Newest first</option>
      <option value="oldest">Oldest first</option>
    </select>
  </div>
</div>


      {/* Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Service</th>
            <th className="p-2">Date</th>
            <th className="p-2">Profit</th>
          </tr>
        </thead>
        <tbody>
          {paginatedRows.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No matching entries
              </td>
            </tr>
          ) : (
            paginatedRows.map((r) => (
              <tr
                key={r.id}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => (window.location.href = `/referral/${r.id}`)}
              >
                <td className="p-2">{r.name}</td>
                <td className="p-2">{r.serviceName}</td>
                <td className="p-2">
                  {new Date(r.date).toISOString().split("T")[0]}
                </td>
                <td className="p-2">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(r.profit)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div>
          Showing {(page - 1) * rowsPerPage + 1}–
          {Math.min(page * rowsPerPage, sorted.length)} of {sorted.length} entries
        </div>
        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className={`px-3 py-1 rounded border ${
              page === 1 ? "text-gray-400" : "text-blue-500"
            }`}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 rounded border ${
                page === i + 1 ? "bg-blue-500 text-white" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className={`px-3 py-1 rounded border ${
              page === totalPages ? "text-gray-400" : "text-blue-500"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReferralTables;
