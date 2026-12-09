
// import { useState } from 'react';
// import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
// import { useNavigate } from 'react-router-dom';
// import useGetData from '../../../lib/GetData';
// import DeleteConfirmation from '../../Ui/DeleteConfirmation';

// const AgentList = () => {
//   const navigate = useNavigate();

//   const { data, loading, error, refetch } = useGetData('agent');

//   const [deleteModalOpen, setDeleteModalOpen] = useState(false);
//   const [studentToDelete, setStudentToDelete] = useState(null);

//   const students = Array.isArray(data)
//     ? data
//     : Array.isArray(data?.data)
//       ? data.data
//       : [];

//   const handleAdd = () => {
//     navigate('/agent-view/add');
//   };

//   const handleEdit = (student) => {
//     navigate(`/agent-view/edit/${student.id}`);
//   };

//   const handleDeleteClick = (student) => {
//     setStudentToDelete(student);
//     setDeleteModalOpen(true);
//   };

//   // Close delete confirmation
//   const handleCloseDelete = () => {
//     setDeleteModalOpen(false);
//     setStudentToDelete(null);
//   };

//   return (
//     <div className="p-4 md:p-6">

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

//         <div>
//           <h2 className="text-xl font-bold text-primary">
//             Agent Students
//           </h2>

//           <p className="text-sm text-gray-500 mt-1">
//             Manage your student information
//           </p>
//         </div>

//         <button
//           onClick={handleAdd}
//           className="flex items-center justify-center gap-2 bg-secondary cursor-pointer text-white px-5 py-2.5 rounded-lg transition"
//         >
//           <FaPlus />
//           Add Student
//         </button>
//       </div>

//       {/* Loading */}
//       {loading && (
//         <div className="text-center py-10 text-gray-500">
//           Loading students...
//         </div>
//       )}

//       {/* Error */}
//       {!loading && error && (
//         <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
//           Failed to load students. Please check your API endpoint and try again.

//           <button
//             onClick={refetch}
//             className="ml-2 underline font-medium"
//           >
//             Retry
//           </button>
//         </div>
//       )}

//       {/* Table */}
//       {!loading && !error && (
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

//           {students.length === 0 ? (
//             <div className="py-16 px-4 text-center">

//               <div className="text-gray-400 text-5xl mb-4">
//                 <FaPlus className="mx-auto" />
//               </div>

//               <h3 className="text-lg font-semibold text-gray-700">
//                 No students found
//               </h3>

//               <p className="text-sm text-gray-500 mt-2">
//                 You have not added any students yet.
//               </p>

//               <button
//                 onClick={handleAdd}
//                 className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition"
//               >
//                 Add Your First Student
//               </button>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">

//               <table className="w-full text-left">

//                 <thead className="bg-primary text-white border-b border-gray-200">
//                   <tr>
//                     <th className="px-5 py-4 text-sm font-semibold ">
//                       S.N.
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold ">
//                       Reference Number
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold">
//                       Passport Number
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold">
//                       Name
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold">
//                       Country
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold">
//                       University
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold">
//                       Subject
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold">
//                       Date
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold">
//                       Time
//                     </th>

//                     <th className="px-5 py-4 text-sm font-semibold  text-center">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-gray-100">

//                   {students.map((student, index) => (
//                     <tr
//                       key={student.id}
//                       className="hover:bg-gray-50 transition"
//                     >
//                       <td className="px-5 py-4 text-sm text-gray-600">
//                         {index + 1}
//                       </td>

//                       <td className="px-5 py-4 text-sm text-gray-700">
//                         {student.referenceNumber || '-'}
//                       </td>

//                       <td className="px-5 py-4 text-sm text-gray-700">
//                         {student.passportNumber || '-'}
//                       </td>

//                       <td className="px-5 py-4 text-sm font-medium text-gray-800">
//                         {student.name || '-'}
//                       </td>

//                       <td className="px-5 py-4 text-sm text-gray-700">
//                         {student.country || '-'}
//                       </td>

//                       <td className="px-5 py-4 text-sm text-gray-700">
//                         {student.university || '-'}
//                       </td>

//                       <td className="px-5 py-4 text-sm text-gray-700">
//                         {student.subject || '-'}
//                       </td>

//                       <td className="px-5 py-4 text-sm text-gray-700">
//                         {student.pickatime?.date || '-'}
//                       </td>

//                       <td className="px-5 py-4 text-sm text-gray-700">
//                         {student.pickatime?.time || '-'}
//                       </td>

//                       {/* Actions */}
//                       <td className="px-5 py-4">
//                         <div className="flex items-center justify-center gap-3">

//                           <button
//                             onClick={() => handleEdit(student)}
//                             title="Edit Student"
//                             className="text-blue-600 hover:text-blue-800 transition"
//                           >
//                             <FaEdit size={17} />
//                           </button>

//                           <button
//                             onClick={() => handleDeleteClick(student)}
//                             title="Delete Student"
//                             className="text-red-500 hover:text-red-700 transition"
//                           >
//                             <FaTrash size={16} />
//                           </button>

//                         </div>
//                       </td>
//                     </tr>
//                   ))}

//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Delete Confirmation */}
//       <DeleteConfirmation
//         isOpen={deleteModalOpen}
//         onClose={handleCloseDelete}
//         deleteUrl={`agent/${studentToDelete?.id}`}
//         itemName={studentToDelete?.name || 'student'}
//         onSuccess={() => {
//           refetch();
//           handleCloseDelete();
//         }}
//         title="Delete Student"
//         message={`Are you sure you want to delete ${studentToDelete?.name || 'this student'}? This action cannot be undone.`}
//       />

//     </div>
//   );
// };

// export default AgentList;




import { useState } from 'react';
import { FaEdit, FaTrash, FaPlus, FaEye } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import useGetData from '../../../lib/GetData';
import DeleteConfirmation from '../../Ui/DeleteConfirmation';

const AgentList = () => {
  const navigate = useNavigate();

  const { data, loading, error, refetch } = useGetData('agent');

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const students = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : [];

  const handleAdd = () => navigate('/agent-view/add');
  const handleEdit = (student) => navigate(`/agent-view/edit/${student.id}`);
  const handleView = (student) => navigate(`/agent-view/view/${student.id}`);

  const handleDeleteClick = (student) => {
    setStudentToDelete(student);
    setDeleteModalOpen(true);
  };

  const handleCloseDelete = () => {
    setDeleteModalOpen(false);
    setStudentToDelete(null);
  };

  // Small status badge helper
  const statusBadge = (status) => {
    const base = 'px-2.5 py-1 rounded-full text-xs font-semibold capitalize';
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
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-primary">Agent Students</h2>
          <p className="text-sm text-gray-500 mt-1">Manage your student information</p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 bg-secondary cursor-pointer text-white px-5 py-2.5 rounded-lg transition"
        >
          <FaPlus />
          Add Student
        </button>
      </div>

      {loading && (
        <div className="text-center py-10 text-gray-500">Loading students...</div>
      )}

      {!loading && error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
          Failed to load students. Please check your API endpoint and try again.
          <button onClick={refetch} className="ml-2 underline font-medium">Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {students.length === 0 ? (
            <div className="py-16 px-4 text-center">
              <div className="text-gray-400 text-5xl mb-4">
                <FaPlus className="mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700">No students found</h3>
              <p className="text-sm text-gray-500 mt-2">You have not added any students yet.</p>
              <button
                onClick={handleAdd}
                className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition"
              >
                Add Your First Student
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-primary text-white border-b border-gray-200">
                  <tr>
                    <th className="px-5 py-4 text-sm font-semibold">S.N.</th>
                    <th className="px-5 py-4 text-sm font-semibold">Reference Number</th>
                    <th className="px-5 py-4 text-sm font-semibold">Passport Number</th>
                    <th className="px-5 py-4 text-sm font-semibold">Name</th>
                    <th className="px-5 py-4 text-sm font-semibold">Country</th>
                    <th className="px-5 py-4 text-sm font-semibold">University</th>
                    <th className="px-5 py-4 text-sm font-semibold">Subject</th>
                    <th className="px-5 py-4 text-sm font-semibold">Date</th>
                    <th className="px-5 py-4 text-sm font-semibold">Time</th>
                    <th className="px-5 py-4 text-sm font-semibold">Status</th>
                    <th className="px-5 py-4 text-sm font-semibold text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {students.map((student, index) => (
                    <tr key={student.id} className="hover:bg-gray-50 transition">
                      <td className="px-5 py-4 text-sm text-gray-600">{index + 1}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{student.referenceNumber || '-'}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{student.passportNumber || '-'}</td>
                      <td className="px-5 py-4 text-sm font-medium text-gray-800">{student.name || '-'}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{student.country || '-'}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{student.university || '-'}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{student.subject || '-'}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{student.pickatime?.date || '-'}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{student.pickatime?.time || '-'}</td>
                      <td className="px-5 py-4">{statusBadge(student.status)}</td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => handleView(student)}
                            title="View Student"
                            className="text-gray-600 hover:text-gray-900 transition"
                          >
                            <FaEye size={17} />
                          </button>
                          <button
                            onClick={() => handleEdit(student)}
                            title="Edit Student"
                            className="text-blue-600 hover:text-blue-800 transition"
                          >
                            <FaEdit size={17} />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(student)}
                            title="Delete Student"
                            className="text-red-500 hover:text-red-700 transition"
                          >
                            <FaTrash size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <DeleteConfirmation
        isOpen={deleteModalOpen}
        onClose={handleCloseDelete}
        deleteUrl={`agent/${studentToDelete?.id}`}
        itemName={studentToDelete?.name || 'student'}
        onSuccess={() => {
          refetch();
          handleCloseDelete();
        }}
        title="Delete Student"
        message={`Are you sure you want to delete ${studentToDelete?.name || 'this student'}? This action cannot be undone.`}
      />
    </div>
  );
};

export default AgentList;