import { useEffect, useRef, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { FaArrowLeft, FaSave, FaCamera, FaTrash, FaSpinner, FaUser } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import useGetData from '../../../lib/GetData';
import usePostData from '../../../lib/PostData';
import usePatchData from '../../../lib/PatchData';

const UPLOAD_ENDPOINT = 'fileupload';

const StaffAgentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const fileInputRef = useRef(null);

  const [initialValues, setInitialValues] = useState({
    name: '',
    email: '',
    contact: '',
    photo: '',
    address: '',
  });

  const [formReady, setFormReady] = useState(!id);
  const [photoPreview, setPhotoPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [imgError, setImgError] = useState(false);

  const { data, loading, error } = useGetData('agent-management');
  const { post, load: postLoading } = usePostData();
  const { patch } = usePatchData();
  const { post: uploadFile } = usePostData();

  const agents = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : [];

  // Extract photo ID + URL handling the new "image" field too
  const extractPhoto = (agent) => {
    if (!agent?.photo) return { id: '', url: '' };
    if (typeof agent.photo === 'string') {
      return { 
        id: agent.photo, 
        url: agent.image?.imageUrl || '' 
      };
    }
    return {
      id: agent.photo.id || '',
      url: agent.photo.imageUrl || '',
    };
  };

  useEffect(() => {
    if (!id) {
      setFormReady(true);
      return;
    }
    if (loading) return;
    if (error) {
      setFormReady(false);
      return;
    }

    const agent = agents.find((item) => String(item.id) === String(id));
    if (agent) {
      const { id: pId, url: pUrl } = extractPhoto(agent);

      setInitialValues({
        name: agent.name || '',
        email: agent.email || '',
        contact: agent.contact || '',
        photo: pId,
        address: agent.address || '',
      });

      if (pUrl) {
        // ENCODE the URL to fix spaces (e.g., amphlo blogs -> amphlo%20blogs)
        setPhotoPreview(encodeURI(pUrl));
      }
      setFormReady(true);
    } else {
      setFormReady(false);
    }
  }, [id, loading, error, data]);

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    contact: Yup.string()
      .required('Contact is required')
      .matches(/^[0-9+\-\s()]+$/, 'Invalid contact number'),
    address: Yup.string().required('Address is required'),
    photo: Yup.string().required('Photo is required'),
  });

  const fileUpload = async (imageData, setFieldValue) => {
    if (!imageData) return;

    setUploadError('');
    setUploading(true);
    setImgError(false);

    // Local instant preview
    const localUrl = URL.createObjectURL(imageData);
    setPhotoPreview(localUrl);

    try {
      const formdata = new FormData();
      formdata.append('images', imageData);
      const res = await uploadFile(UPLOAD_ENDPOINT, formdata, null);
      
      const uploadedId = res?.fileupload?.id || res?.data?.fileupload?.id || res?.id || res?.data?.id;
      const uploadedUrl = res?.fileupload?.imageUrl || res?.data?.fileupload?.imageUrl || res?.imageUrl || res?.data?.imageUrl;

      if (!uploadedId) {
        throw new Error('Upload did not return an id');
      }

      setFieldValue('photo', uploadedId);
      
      // Encode the URL to fix spaces
      if (uploadedUrl) setPhotoPreview(encodeURI(uploadedUrl));

    } catch (err) {
      console.error('Photo upload error:', err);
      setPhotoPreview('');
      setUploadError(
        err?.response?.data?.message || err.message || 'Failed to upload image'
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemovePhoto = (setFieldValue) => {
    setFieldValue('photo', '');
    setPhotoPreview('');
    setImgError(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const payload = {
        name: values.name,
        email: values.email,
        contact: values.contact,
        address: values.address,
        photo: values.photo,
      };

      if (id) {
        await patch('agent-management', id, payload);
      } else {
        await post('agent-management', payload);
      }
      navigate('/staff');
    } catch (err) {
      console.error('Agent submission error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (id && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading agent details...</p>
      </div>
    );
  }

  if (id && error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <p className="text-red-500 mb-4">Failed to load agent details.</p>
        <button
          onClick={() => navigate('/staff')}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg"
        >
          Back to Staff
        </button>
      </div>
    );
  }

  if (id && !formReady) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Agent Not Found</h2>
        <p className="text-gray-500 mb-5">
          The agent you are trying to edit does not exist.
        </p>
        <button
          onClick={() => navigate('/staff')}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg"
        >
          Back to Staff
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6 w-full">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            type="button"
            onClick={() => navigate('/staff')}
            className="p-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 transition"
          >
            <FaArrowLeft />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {id ? 'Edit Agent' : 'Add New Agent'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {id ? 'Update agent information' : 'Enter agent details below'}
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ isSubmitting, setFieldValue }) => (
              <Form className="p-6 md:p-8">

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800">Agent Information</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Fill in all the required agent details.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <Field
                      name="name"
                      placeholder="Enter agent name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <ErrorMessage name="name" component="p" className="text-red-500 text-xs mt-1" />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <Field
                      name="email"
                      type="email"
                      placeholder="agent@example.com"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <ErrorMessage name="email" component="p" className="text-red-500 text-xs mt-1" />
                  </div>

                  {/* Contact */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact <span className="text-red-500">*</span>
                    </label>
                    <Field
                      name="contact"
                      placeholder="+1 234 567 890"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <ErrorMessage name="contact" component="p" className="text-red-500 text-xs mt-1" />
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as="textarea"
                      name="address"
                      rows="3"
                      placeholder="Enter full address"
                      className="w-full border border-gray-300 resize-none rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <ErrorMessage name="address" component="p" className="text-red-500 text-xs mt-1" />
                  </div>

                  {/* Photo Upload */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Photo <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center gap-5">

                      {/* Avatar preview */}
                      <div className="relative">
                        {photoPreview && !imgError ? (
                          <img
                            src={photoPreview}
                            alt="Preview"
                            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md ring-1 ring-gray-200"
                            onError={() => setImgError(true)}
                          />
                        ) : (
                          <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400">
                            <FaUser size={24} />
                            {imgError && <span className="text-[9px] mt-1 text-red-400">Img Blocked</span>}
                          </div>
                        )}

                        {uploading && (
                          <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center">
                            <FaSpinner className="text-white animate-spin" size={20} />
                          </div>
                        )}
                      </div>

                      {/* Controls */}
                      <div className="flex-1">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files[0]) fileUpload(e.target.files[0], setFieldValue);
                          }}
                          className="hidden"
                          disabled={uploading}
                        />

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition disabled:opacity-50 text-sm font-medium"
                          >
                            <FaCamera size={14} />
                            {photoPreview ? 'Change Photo' : 'Upload Photo'}
                          </button>

                          {photoPreview && (
                            <button
                              type="button"
                              onClick={() => handleRemovePhoto(setFieldValue)}
                              disabled={uploading}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition disabled:opacity-50 text-sm font-medium"
                            >
                              <FaTrash size={13} />
                              Remove
                            </button>
                          )}
                        </div>

                        <p className="text-xs text-gray-500 mt-2">
                          JPG, PNG or GIF. Max 5MB.
                        </p>

                        {uploadError && (
                          <p className="text-xs text-red-500 mt-1">{uploadError}</p>
                        )}
                      </div>
                    </div>

                    <ErrorMessage name="photo" component="p" className="text-red-500 text-xs mt-1" />
                  </div>

                </div>

                {/* Buttons */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-10 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => navigate('/staff')}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || postLoading || uploading}
                    className="flex items-center justify-center gap-2 px-6 py-2 cursor-pointer bg-blue-900 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
                  >
                    <FaSave />
                    {uploading
                      ? 'Uploading...'
                      : isSubmitting || postLoading
                        ? 'Saving...'
                        : id
                          ? 'Update Agent'
                          : 'Save Agent'}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default StaffAgentForm;