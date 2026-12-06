import { useState, useEffect, useMemo } from "react";
import toast from "react-hot-toast"; // 🔁 swap for your toaster lib
import Pagination from "../../Ui/Pagination";
import useGetData from "../../../lib/GetData";

const ITEMS_PER_PAGE = 10;

const STATUS_OPTIONS = ["Upcoming", "Joined", "Not joined"];

const OfficerList = () => {
  const { data, loading, error, refetch } = useGetData("agent");

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);

  // Normalise data — no agent field
  const bookings = useMemo(() => {
    const raw = Array.isArray(data)
      ? data
      : Array.isArray(data?.data)
        ? data.data
        : [];

    return raw.map((item) => ({
      id: item.id,
      refNo: item.referenceNumber || "—",
      student: item.name || "—",
      passport: item.passportNumber || "—",
      countryUniversity:
        `${item.country || ""} · ${item.university || ""}`.trim() || "—",
      subject: item.subject || "—",
      time:
        item.pickatime?.date && item.pickatime?.time
          ? `${item.pickatime.date}\n${item.pickatime.time}`
          : item.pickatime?.date || item.pickatime?.time || "—",
      status: item.status || "Upcoming",
    }));
  }, [data]);

  // Search filter — agent removed
  const filteredData = useMemo(() => {
    if (!searchTerm) return bookings;
    const lower = searchTerm.toLowerCase();
    return bookings.filter(
      (item) =>
        item.refNo.toLowerCase().includes(lower) ||
        item.student.toLowerCase().includes(lower) ||
        item.passport.toLowerCase().includes(lower)
    );
  }, [bookings, searchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  // PATCH status with toast feedback
  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    const toastId = toast.loading("Updating status...");

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || ""}/agent/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (!res.ok) throw new Error("Failed to update status");

      toast.success(`Status updated to "${newStatus}"`, { id: toastId });
      refetch();
    } catch (err) {
      console.error("Status update failed:", err);
      toast.error("Could not update status. Please try again.", { id: toastId });
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Joined") return "bg-emerald-100 text-emerald-800 font-medium";
    if (status === "Upcoming") return "bg-blue-100 text-blue-800 font-medium";
    if (status === "Not joined") return "bg-rose-100 text-rose-800 font-medium";
    return "bg-slate-100 text-slate-700";
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col w-full">
          <h2 className="text-2xl font-bold mb-1">Booked interviews</h2>
          <p className="text-sm text-slate-500 mb-4 font-medium">
            Search reference no., passport or name
          </p>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search..."
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#004d40]/20 focus:border-[#004d40] mb-6"
          />

          {loading && (
            <div className="text-center py-10 text-gray-500">
              Loading bookings...
            </div>
          )}

          {!loading && error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
              Failed to load bookings. Please check your API endpoint and try again.
              <button onClick={refetch} className="ml-2 underline font-medium">
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="overflow-x-auto w-full mb-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-primary text-white text-xs uppercase tracking-wider">
                      <th className="py-3 px-3 font-bold rounded-l-lg">Ref no.</th>
                      <th className="py-3 px-3 font-bold">Student</th>
                      <th className="py-3 px-3 font-bold">Passport</th>
                      <th className="py-3 px-3 font-bold">Country • University</th>
                      <th className="py-3 px-3 font-bold">Subject</th>
                      <th className="py-3 px-3 font-bold">Time</th>
                      <th className="py-3 px-3 font-bold rounded-r-lg">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginatedData.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-500">
                          No bookings found.
                        </td>
                      </tr>
                    )}

                    {paginatedData.map((row) => (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-slate-50 border-b border-primary/20"
                      >
                        <td className="py-4 px-3 text-sm font-bold text-slate-900 whitespace-pre-wrap">
                          {row.refNo}
                        </td>
                        <td className="py-4 px-3 text-sm text-slate-700">{row.student}</td>
                        <td className="py-4 px-3 text-sm text-slate-700">{row.passport}</td>
                        <td className="py-4 px-3 text-sm text-slate-700">
                          {row.countryUniversity}
                        </td>
                        <td className="py-4 px-3 text-sm text-slate-700">{row.subject}</td>
                        <td className="py-4 px-3 text-sm text-slate-700 whitespace-pre-wrap">
                          {row.time}
                        </td>
                        <td className="py-4 px-3">
                          <div className="relative inline-block">
                            <select
                              value={row.status}
                              disabled={updatingId === row.id}
                              onChange={(e) => handleStatusChange(row.id, e.target.value)}
                              className={`appearance-none inline-block px-3 py-1 pr-8 rounded-full text-xs font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-slate-300 disabled:opacity-50 ${getStatusStyle(
                                row.status
                              )}`}
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                              <svg
                                className="w-3 h-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OfficerList;