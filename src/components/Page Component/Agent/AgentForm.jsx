
import { useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as yup from 'yup';
import { MdArrowBack } from 'react-icons/md';
import toast from 'react-hot-toast';

import usePatchData from '../../../../lib/PatchData';
import usePostData from '../../../../lib/PostData';

const schema = yup.object().shape({
  referenceNumber: yup.string().required('Reference number is required'),
  passportNumber: yup.string().required('Passport number is required'),
  name: yup.string().required('Student name is required'),
  country: yup.string().required('Country is required'),
  university: yup.string().required('University is required'),
  subject: yup.string().required('Subject is required'),
  pickatime: yup.object().shape({
    date: yup.string().required('Date is required'),
    time: yup.string().required('Time is required'),
  }),
});

const AgentForm = ({ onClose, editingStudent, refetch }) => {
  const { patch, load: patchLoading } = usePatchData();
  const { post, load: postLoading } = usePostData();

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values, { resetForm }) => {
    try {
      setSubmitting(true);

      const submitData = {
        referenceNumber: values.referenceNumber,
        passportNumber: values.passportNumber,
        name: values.name,
        country: values.country,
        university: values.university,
        subject: values.subject,
        pickatime: {
          date: values.pickatime.date,
          time: values.pickatime.time,
        },
      };

      if (editingStudent) {
        await patch('agents', editingStudent.id, submitData);
        toast.success('Student updated successfully!');
      } else {
        await post('agents', submitData);
        toast.success('Student added successfully!');
      }

      resetForm();
      refetch();
      onClose();

    } catch (error) {
      console.error('Student submission error:', error);
      toast.error(
        editingStudent
          ? 'Failed to update student'
          : 'Failed to add student'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full pt-8">

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-linear-to-r from-gray-50 to-white flex items-center gap-4">

          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            title="Go back"
          >
            <MdArrowBack className="w-5 h-5 text-gray-600" />
          </button>

          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {editingStudent ? 'Edit Student' : 'Add Student'}
            </h3>

            <p className="text-sm text-gray-500 mt-0.5">
              {editingStudent
                ? 'Update student information'
                : 'Enter the student details below'}
            </p>
          </div>

        </div>

        {/* Form */}
        <div className="p-6">

          <Formik
            initialValues={{
              referenceNumber: editingStudent?.referenceNumber || '',
              passportNumber: editingStudent?.passportNumber || '',
              name: editingStudent?.name || '',
              country: editingStudent?.country || '',
              university: editingStudent?.university || '',
              subject: editingStudent?.subject || '',
              pickatime: {
                date: editingStudent?.pickatime?.date || '',
                time: editingStudent?.pickatime?.time || '',
              },
            }}
            validationSchema={schema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">

                {/* Student Information */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-4">
                    Student Information
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Reference Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Reference Number *
                      </label>
                      <Field
                        name="referenceNumber"
                        type="text"
                        placeholder="Enter reference number"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="referenceNumber"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                    {/* Passport Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Passport Number *
                      </label>
                      <Field
                        name="passportNumber"
                        type="text"
                        placeholder="Enter passport number"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="passportNumber"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Student Name *
                      </label>
                      <Field
                        name="name"
                        type="text"
                        placeholder="Enter student name"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                    {/* Country */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Country *
                      </label>
                      <Field
                        name="country"
                        type="text"
                        placeholder="Enter country"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="country"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                    {/* University */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        University *
                      </label>
                      <Field
                        name="university"
                        type="text"
                        placeholder="Enter university name"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="university"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Subject *
                      </label>
                      <Field
                        name="subject"
                        type="text"
                        placeholder="Enter subject"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="subject"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                  </div>
                </div>

                {/* Appointment Information */}
                <div className="border-t border-gray-200 pt-5">

                  <h4 className="text-sm font-semibold text-gray-800 mb-4">
                    Pick a Time
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Date */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Date *
                      </label>
                      <Field
                        name="pickatime.date"
                        type="date"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="pickatime.date"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                    {/* Time */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Time *
                      </label>
                      <Field
                        name="pickatime.time"
                        type="time"
                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-[#0C5333] focus:ring-2 focus:ring-green-100"
                      />
                      <ErrorMessage
                        name="pickatime.time"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>

                  </div>
                </div>

                {/* Buttons */}
                <div className="pt-4 border-t border-gray-200 flex gap-3">

                  <button
                    type="submit"
                    disabled={isSubmitting || submitting || patchLoading || postLoading}
                    className="flex-1 bg-[#0C5333] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium py-2.5 px-8 rounded-lg transition hover:bg-[#094329] shadow-sm"
                  >
                    {isSubmitting || submitting || patchLoading || postLoading
                      ? editingStudent
                        ? 'Updating...'
                        : 'Adding Student...'
                      : editingStudent
                        ? 'Update Student'
                        : 'Add Student'}
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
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

export default AgentForm;
