
import React, { useState } from 'react';
import { FaTrash, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import axios from 'axios';

const DeleteConfirmation = ({
  isOpen,
  onClose,
  deleteUrl,
  itemName = 'item',
  onSuccess,
  onError,
  title = 'Confirm Delete',
  message = 'Are you sure you want to delete this item?',
  confirmButtonText = 'Yes, Delete',
  cancelButtonText = 'Cancel',
}) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      // Use the same environment variable as your other API hooks
      const baseURL = import.meta.env.VITE_API_BASE_URL;

      if (!baseURL) {
        throw new Error('VITE_API_BASE_URL is not defined. Check your .env file.');
      }

      const endpoint = `${baseURL.replace(/\/+$/, '')}/${deleteUrl.replace(/^\/+/, '')}`;

      console.log('DELETE API URL:', endpoint);

      await axios.delete(endpoint, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      toast.success(`${itemName} deleted successfully!`);

      onSuccess?.();
      onClose();

    } catch (error) {
      console.error('Delete error:', error);

      toast.error(
        error.response?.data?.message || error.message || 'Failed to delete item'
      );

      onError?.(error);

    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">

        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">
            {title}
          </h3>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <FaTimes />
          </button>
        </div>

        <div className="p-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-4">
            <FaTrash className="text-2xl text-red-500" />
          </div>

          <h4 className="text-base font-semibold text-gray-800 mb-2">
            Are you sure?
          </h4>

          <p className="text-sm text-gray-500 leading-relaxed">
            {message}
          </p>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition disabled:opacity-50"
          >
            {cancelButtonText}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 px-4 py-2.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                Deleting...
              </>
            ) : (
              <>
                <FaTrash className="w-3.5 h-3.5" />
                {confirmButtonText}
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default DeleteConfirmation;
