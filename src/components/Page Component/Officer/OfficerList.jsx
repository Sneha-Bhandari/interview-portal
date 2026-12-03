import { useState, useEffect, useMemo } from "react";
import Pagination from "../../Ui/Pagination";

// Extended mock data
const initialData = [
  { id: 1, refNo: "AMP-000101", student: "Student A", passport: "N•••567", agent: "Sunrise Education", countryUniversity: "Australia · Univ. 1", subject: "Master of IT", time: "Tue 2 Dec\n10:30 AM", status: "Upcoming" },
  { id: 2, refNo: "AMP-000102", student: "Student B", passport: "N0000890", agent: "Everest Visa", countryUniversity: "UK · Univ. 3", subject: "MBA", time: "Tue 2 Dec\n12:00 PM", status: "Not joined" },
  { id: 3, refNo: "AMP-000103", student: "Student C", passport: "N•••123", agent: "Global Link", countryUniversity: "USA · Univ. 4", subject: "BSc Computer Science", time: "Wed 3 Dec\n09:00 AM", status: "Upcoming" },
  { id: 4, refNo: "AMP-000104", student: "Student D", passport: "N•••456", agent: "Sunrise Education", countryUniversity: "Canada · Univ. 2", subject: "Diploma in Business", time: "Wed 3 Dec\n02:00 PM", status: "Not joined" },
];

const ITEMS_PER_PAGE = 10;

const OfficerList = () => {
  const [bookings, setBookings] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Form State
  const [decision, setDecision] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Search filter
  const filteredData = useMemo(() => {
    if (!searchTerm) return bookings;
    const lower = searchTerm.toLowerCase();
    return bookings.filter(
      (item) =>
        item.refNo.toLowerCase().includes(lower) ||
        item.student.toLowerCase().includes(lower) ||
        item.agent.toLowerCase().includes(lower) ||
        item.passport.toLowerCase().includes(lower)
    );
  }, [bookings, searchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  // Status update logic
  const updateStatus = (newStatus) => {
    if (!selectedBooking) return;
    
    setBookings((prev) =>
      prev.map((b) => (b.id === selectedBooking.id ? { ...b, status: newStatus } : b))
    );
    setSelectedBooking((prev) => ({ ...prev, status: newStatus }));

    if (newStatus === "Joined") {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Joined" || status === "Upcoming") return "bg-emerald-100 text-emerald-800 font-medium";
    if (status === "Not joined") return "bg-rose-100 text-rose-800 font-medium";
    return "bg-slate-100 text-slate-700";
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Table List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col w-full">
          <h2 className="text-2xl font-bold mb-1">Booked interviews</h2>
          <p className="text-sm text-slate-500 mb-4 font-medium">
            Search reference no., passport, name or agent
          </p>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#004d40]/20 focus:border-[#004d40] mb-6"
          />

          <div className="overflow-x-auto w-full mb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary text-white text-xs uppercase tracking-wider">
                  <th className="py-3 px-3 font-bold rounded-l-lg">Ref no.</th>
                  <th className="py-3 px-3 font-bold">Student</th>
                  <th className="py-3 px-3 font-bold">Passport</th>
                  <th className="py-3 px-3 font-bold">Agent</th>
                  <th className="py-3 px-3 font-bold">Country • University</th>
                  <th className="py-3 px-3 font-bold">Subject</th>
                  <th className="py-3 px-3 font-bold">Time</th>
                  <th className="py-3 px-3 font-bold rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedData.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => {
                      setSelectedBooking(row);
                      setDecision(""); 
                      setFeedback(""); 
                    }}
                    className="cursor-pointer transition-colors hover:bg-slate-50  border-b border-primary/20"
                  >
                    <td className="py-4 px-3 text-sm font-bold text-slate-900 whitespace-pre-wrap">{row.refNo}</td>
                    <td className="py-4 px-3 text-sm text-slate-700">{row.student}</td>
                    <td className="py-4 px-3 text-sm text-slate-700">{row.passport}</td>
                    <td className="py-4 px-3 text-sm text-slate-700">{row.agent}</td>
                    <td className="py-4 px-3 text-sm text-slate-700">{row.countryUniversity}</td>
                    <td className="py-4 px-3 text-sm text-slate-700">{row.subject}</td>
                    <td className="py-4 px-3 text-sm text-slate-700 whitespace-pre-wrap">{row.time}</td>
                    <td className="py-4 px-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(row.status)}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>

      </div>

      {/* POPUP MODAL - Made Smaller, No Highlight Backgrounds */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/10 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
            
            {/* Modal Content Container */}
            <div className="p-5 sm:p-6">
              
              {/* Header Info */}
              <div className="mb-4 space-y-1">
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedBooking.refNo} · {selectedBooking.student}
                </h2>
                <p className="text-sm text-slate-700">
                  Passport {selectedBooking.passport} · {selectedBooking.countryUniversity} · {selectedBooking.subject}
                </p>
                <p className="text-sm text-slate-700">
                  Agent: {selectedBooking.agent} · {selectedBooking.time.replace('\n', ' at ')}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mb-5 flex-wrap">
                <button className="px-3 py-2 bg-white border border-slate-400 text-slate-900 text-sm font-bold rounded-lg hover:bg-slate-50 transition shadow-sm">
                  Start Zoom
                </button>
                <button 
                  onClick={() => updateStatus("Joined")}
                  className="px-3 py-2 bg-white border border-slate-400 text-slate-900 text-sm font-bold rounded-lg hover:bg-slate-50 transition shadow-sm"
                >
                  Simulate: student joined
                </button>
                <button 
                  onClick={() => updateStatus("Not joined")}
                  className="px-3 py-2 bg-white border border-slate-400 text-slate-900 text-sm font-bold rounded-lg hover:bg-slate-50 transition shadow-sm"
                >
                  Simulate: not joined
                </button>
              </div>

              {/* Decision Section */}
              <div className="mb-4">
                <label className="block text-sm font-bold text-slate-900 mb-1.5">Decision</label>
                <div className="relative">
                  <select
                    value={decision}
                    onChange={(e) => setDecision(e.target.value)}
                    className="w-full appearance-none border border-slate-400 rounded-lg px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-slate-400 cursor-pointer bg-white"
                  >
                    <option value="" disabled hidden>Select a decision...</option>
                    <option value="Recommended">Recommended</option>
                    <option value="Another interview">Another interview</option>
                    <option value="Not recommended">Not recommended</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Feedback Section */}
              <div className="mb-5">
                <label className="block text-sm font-bold text-slate-900 mb-1.5">Feedback</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="w-full border border-slate-400 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400 resize-y min-h-[10vh]"
                ></textarea>
                <div className="mt-2">
                  <p className="text-xs text-slate-600">
                    To: agent only (agent email on file). The student never receives this.
                  </p>
                </div>
              </div>

              {/* Submit & Close Buttons */}
              <button className="w-full bg-[#fbbf24] hover:bg-[#f59e0b] text-slate-900 font-bold text-base py-3 rounded-xl shadow-sm transition">
                Email feedback to agent
              </button>
              
              {/* Close Modal Button */}
              <div className="text-center mt-3">
                <button 
                  onClick={() => setSelectedBooking(null)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Close without sending
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {showToast && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
          <div className="bg-[#004d40] text-white px-6 py-3 rounded-xl shadow-xl font-medium text-sm flex items-center gap-2">
            Agent notified: {selectedBooking?.student} joined (simulated).
          </div>
        </div>
      )}
    </div>
  );
};

export default OfficerList;