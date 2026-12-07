import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaTimes, FaUsers, FaUserCheck, FaCalendarAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import useGetData from '../../../lib/GetData';
import DeleteConfirmation from '../../Ui/DeleteConfirmation';

const StaffList = () => {
  const navigate = useNavigate();
  const { data, loading, refetch } = useGetData('agent-management');

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [agentToDelete, setAgentToDelete] = useState(null);

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [agentToView, setAgentToView] = useState(null);

  const agents = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : [];

  const getPhotoUrl = (agent) => {
    if (!agent) return '';
    if (typeof agent.photo === 'string') return agent.photo;
    return agent.photo?.imageUrl || '';
  };

  // Helper to generate a fallback avatar URL
  const getFallbackAvatar = (name, size = 40) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'A')}&background=eff6ff&color=2563eb&bold=true&size=${size}`;
  };

  const totalAgents = agents.length;
  const withAppointment = agents.filter(
    (a) => a.pickatime?.date && a.pickatime?.time
  ).length;
  const uniqueCountries = new Set(
    agents.map((a) => a.country).filter(Boolean)
  ).size;

  const handleAdd = () => navigate('/staff/agent/add');
  const handleEdit = (agent) => navigate(`/staff/agent/edit/${agent.id}`);

  const handleDeleteClick = (agent) => {
    setAgentToDelete(agent);
    setDeleteModalOpen(true);
  };

  const handleCloseDelete = () => {
    setDeleteModalOpen(false);
    setAgentToDelete(null);
  };

  const handleViewClick = (agent) => {
    setAgentToView(agent);
    setViewModalOpen(true);
  };

  const handleCloseView = () => {
    setViewModalOpen(false);
    setAgentToView(null);
  };

  return (
    <div className="p-4 md:p-6 w-full">
      <div className="max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary">Agent Management Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage agents and their appointment schedules
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-sm transition"
          >
            <FaPlus />
            Add Agent
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Agents</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{totalAgents}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <FaUsers size={20} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">With Appointment</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{withAppointment}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <FaCalendarAlt size={20} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Countries</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{uniqueCountries}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <FaUserCheck size={20} />
            </div>
          </div>
        </div>

        {/* Agent Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-5 py-4 text-sm font-semibold">S.N.</th>
                  <th className="px-5 py-4 text-sm font-semibold">Name</th>
                  <th className="px-5 py-4 text-sm font-semibold">Email</th>
                  <th className="px-5 py-4 text-sm font-semibold">Contact</th>
                  <th className="px-5 py-4 text-sm font-semibold">Address</th>
                  <th className="px-5 py-4 text-sm font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {agents.length > 0 ? (
                  agents.map((agent, index) => {
                    const photoUrl = getPhotoUrl(agent);
                    return (
                      <tr key={agent.id} className="hover:bg-gray-50 transition">
                        <td className="px-5 py-4 text-sm text-gray-600">{index + 1}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            {photoUrl ? (
                              <img
                                src={photoUrl}
                                alt={agent.name}
                                className="w-9 h-9 rounded-full object-cover border border-gray-200"
                                // 👇 Fallback if the URL fails to load (e.g., 192.168.x.x block)
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = getFallbackAvatar(agent.name, 40);
                                }}
                              />
                            ) : (
                              <img
                                src={getFallbackAvatar(agent.name, 40)}
                                alt={agent.name}
                                className="w-9 h-9 rounded-full object-cover border border-gray-200"
                              />
                            )}
                            <span className="text-sm font-medium text-gray-800">
                              {agent.name || '-'}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700">{agent.email || '-'}</td>
                        <td className="px-5 py-4 text-sm text-gray-700">{agent.contact || '-'}</td>
                        <td className="px-5 py-4 text-sm text-gray-700 max-w-xs truncate">
                          {agent.address || '-'}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center gap-3">
                            <button
                              onClick={() => handleViewClick(agent)}
                              title="View Agent"
                              className="text-green-600 hover:text-green-800 transition"
                            >
                              <FaEye size={16} />
                            </button>
                            <button
                              onClick={() => handleEdit(agent)}
                              title="Edit Agent"
                              className="text-blue-600 hover:text-blue-800 transition"
                            >
                              <FaEdit size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(agent)}
                              title="Delete Agent"
                              className="text-red-500 hover:text-red-700 transition"
                            >
                              <FaTrash size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-gray-500">
                      {loading ? 'Loading agents...' : 'No agents found.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation */}
        <DeleteConfirmation
          isOpen={deleteModalOpen}
          onClose={handleCloseDelete}
          deleteUrl={`agent-management/${agentToDelete?.id}`}
          itemName={agentToDelete?.name || 'agent'}
          onSuccess={() => {
            refetch();
            handleCloseDelete();
          }}
          title="Delete Agent"
          message={`Are you sure you want to delete ${agentToDelete?.name || 'this agent'}? This action cannot be undone.`}
        />

        {/* Simple View Modal */}
        {viewModalOpen && agentToView && (
          <div
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={handleCloseView}
          >
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800">Agent Details</h3>
                <button
                  onClick={handleCloseView}
                  className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Body */}
              <div className="p-5">
                {/* Full-size photo */}
                <div className="flex justify-center mb-5">
                  {getPhotoUrl(agentToView) ? (
                    <img
                      src={getPhotoUrl(agentToView)}
                      alt={agentToView.name}
                      className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg ring-1 ring-gray-200"
                      // 👇 Fallback if the URL fails to load
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = getFallbackAvatar(agentToView.name, 160);
                      }}
                    />
                  ) : (
                    <img
                      src={getFallbackAvatar(agentToView.name, 160)}
                      alt={agentToView.name}
                      className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg ring-1 ring-gray-200"
                    />
                  )}
                </div>

                {/* Data */}
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Name</p>
                    <p className="text-base font-semibold text-gray-800 mt-0.5">
                      {agentToView.name || '-'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Email</p>
                    <p className="text-sm text-gray-700 mt-0.5 break-all">
                      {agentToView.email || '-'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Contact</p>
                    <p className="text-sm text-gray-700 mt-0.5">
                      {agentToView.contact || '-'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Address</p>
                    <p className="text-sm text-gray-700 mt-0.5 break-box">
                      {agentToView.address || '-'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
                <button
                  onClick={handleCloseView}
                  className="px-4 py-2 bg-gray-800 cursor-pointer hover:bg-gray-900 text-white rounded-lg text-sm font-medium transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default StaffList;