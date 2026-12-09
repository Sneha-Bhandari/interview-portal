import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import useGetData from '../../../lib/GetData';

const AgentView = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, loading, error } = useGetData('agent');

  const [student, setStudent] = useState(null);

  const students = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : [];

  useEffect(() => {
    if (!id || loading || error) return;
    const found = students.find((s) => String(s.id) === String(id));
    if (found) setStudent(found);
  }, [id, loading, error, data]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading student details...</p>
      </div>
    );
  }

  if (error || (!loading && !student)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <p className="text-red-500 mb-4">Failed to load student details.</p>
        <button
          onClick={() => navigate('/agent-view')}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg"
        >
          Back to Students
        </button>
      </div>
    );
  }

  // Status badge helper
  const statusBadge = (status) => {
    const base = 'px-3 py-1 rounded-full text-xs font-semibold capitalize inline-block';
    switch (status) {
      case 'joined':
        return <span className={`${base} bg-green-100 text-green-700`}>Joined</span>;
      case 'notjoined':
        return <span className={`${base} bg-red-100 text-red-700`}>Not Joined</span>;
      case 'upcoming':
      default:
        return <span className={`${base} bg-yellow-100 text-yellow-700`}>Upcoming</span>;
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 w-full">
      <div className="w-11/12 mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            type="button"
            onClick={() => navigate('/agent-view')}
            className="p-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 transition"
          >
            <FaArrowLeft />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Student Details</h2>
            <p className="text-sm text-gray-500 mt-1">{student.name}</p>
          </div>
        </div>

        {/* Details Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Student Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Detail label="Reference Number" value={student.referenceNumber} />
            <Detail label="Passport Number" value={student.passportNumber} />
            <Detail label="Name" value={student.name} />
            <Detail label="Country" value={student.country} />
            <Detail label="University" value={student.university} />
            <Detail label="Subject" value={student.subject} />
            <Detail label="Appointment Date" value={student.pickatime?.date} />
            <Detail label="Appointment Time" value={student.pickatime?.time} />

            {/* Status — always shown as badge */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Status</p>
              {statusBadge(student.status)}
            </div>

            {/* Feedback — only shown if it exists */}
            {student.feedback ? (
              <div className="md:col-span-2">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Feedback</p>
                <p className="text-sm font-medium text-gray-800 whitespace-pre-wrap">
                  {student.feedback}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

const Detail = ({ label, value }) => (
  <div>
    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{label}</p>
    <p className="text-sm font-medium text-gray-800">{value || '-'}</p>
  </div>
);

export default AgentView;