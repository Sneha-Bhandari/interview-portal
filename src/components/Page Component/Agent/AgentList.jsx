
import React, { useState } from 'react';
import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaUserGraduate,
} from 'react-icons/fa';

import useGetData from '../../../../lib/GetDatas';
import DeleteConfirmation from '../../../Ui/DeleteConfirmation';
import AgentForm from './AgentForm';

const AgentList = () => {
  const { data, loading, error, refetch } = useGetData('agents');

  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  // Edit student
  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  // Delete student
  const handleDeleteClick = (student) => {
    setStudentToDelete(student);
    setDeleteModalOpen(true);
  };

  // Close form
  const handleFormClose = () => {
    setShowForm(false);
    setEditingStudent(null);
    refetch();
  };

  // Loading
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="flex items-center gap-3 text-slate-500 font-medium">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-600 border-t-transparent"></div>
          <span>Loading students...</span>
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-medium">
        Error loading students: {error.message}
      </div>
    );
  }

  // Show form
  if (showForm) {
    return (
      <AgentForm
        onClose={handleFormClose}
        editingStudent={editingStudent}
        refetch={refetch}
      />
    );
  }

  return (
    <div className="w-full">

      {/* Header */}
      <div className="px-6 py-4 pt-8">
        <h3 className="text-lg font-semibold text-gray-800">
          Students
        </h3>
        <p className="text-sm text-gray-500 mt-0.5">
          Manage all your registered students
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

        <div className="p-6">

          {/* Add Student Button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => {
                setEditingStudent(null);
                setShowForm(true);
              }}
              className="bg-[#0C5333] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-[#094329] transition shadow-sm"
            >
              <FaPlus className="w-4 h-4" />
              Add Student
            </button>
          </div>

          {/* Student Table */}
          {Array.isArray(data) && data.length > 0 ? (

            <div className="overflow-x-auto">

              <table className="w-full text-sm">

                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      S.No
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Reference No.
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Passport No.
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Student Name
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Country
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      University
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Subject
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Date
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Time
                    </th>

                    <th className="text-left py-3 px-4 font-semibold text-gray-600">
                      Actions
                    </th>

                  </tr>
                </thead>

                <tbody>
                  {data.map((student, index) => (

                    <tr
                      key={student.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >

                      <td className="py-3 px-4 text-gray-700">
                        {index + 1}
                      </td>

                      <td className="py-3 px-4 text-gray-700 whitespace-nowrap">
                        {student.referenceNumber || '-'}
                      </td>

                      <td className="py-3 px-4 text-gray-700 whitespace-nowrap">
                        {student.passportNumber || '-'}
                      </td>

                      <td className="py-3 px-4 font-medium text-gray-800 whitespace-nowrap">
                        {student.name || '-'}
                      </td>

                      <td className="py-3 px-4 text-gray-600">
                        {student.country || '-'}
                      </td>

                      <td className="py-3 px-4 text-gray-600">
                        {student.university || '-'}
                      </td>

                      <td className="py-3 px-4 text-gray-600">
                        {student.subject || '-'}
                      </td>

                      <td className="py-3 px-4 text-gray-600 whitespace-nowrap">
                        {student.pickatime?.date || '-'}
                      </td>

                      <td className="py-3 px-4 text-gray-600 whitespace-nowrap">
                        {student.pickatime?.time || '-'}
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">

                          <button
                            onClick={() => handleEdit(student)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="Edit"
                          >
                            <FaEdit className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => handleDeleteClick(student)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Delete"
                          >
                            <FaTrash className="w-4 h-4" />
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>

          ) : (

            /* Empty State */
            <div className="text-center py-16">

              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-100 flex items-center justify-center">
                <FaUserGraduate className="text-3xl text-gray-400" />
              </div>

              <h3 className="text-base font-semibold text-gray-700">
                No Students Found
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                You haven't added any students yet.
              </p>

              <button
                onClick={() => {
                  setEditingStudent(null);
                  setShowForm(true);
                }}
                className="mt-4 text-[#0C5333] font-medium hover:underline"
              >
                Add your first student
              </button>

            </div>

          )}

        </div>
      </div>

      {/* Delete Confirmation */}
      <DeleteConfirmation
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setStudentToDelete(null);
        }}
        deleteUrl={`agents/${studentToDelete?.id}`}
        itemName={studentToDelete?.name || 'student'}
        onSuccess={() => {
          refetch();
          setDeleteModalOpen(false);
          setStudentToDelete(null);
        }}
        onError={(err) => {
          console.error('Delete error:', err);
        }}
        title="Delete Student"
        message="Are you sure you want to delete this student?"
        confirmButtonText="Yes, Delete"
        cancelButtonText="Cancel"
      />

    </div>
  );
};

export default AgentList;
