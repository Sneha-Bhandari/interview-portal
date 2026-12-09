// import  { useEffect, useState } from 'react';
// import { Formik, Form, Field } from 'formik';
// import * as Yup from 'yup';
// import { FaArrowLeft, FaSave } from 'react-icons/fa';
// import { useNavigate, useParams } from 'react-router-dom';
// import useGetData from '../../../lib/GetData';
// import usePostData from '../../../lib/PostData';
// import usePatchData from '../../../lib/PatchData';

// const AgentForm = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const [initialValues, setInitialValues] = useState({
//     referenceNumber: '',
//     passportNumber: '',
//     name: '',
//     country: '',
//     university: '',
//     subject: '',
//     pickatime: {
//       date: '',
//       time: '',
//     },
//   });

//   const [formReady, setFormReady] = useState(!id);

 
//   const { data, loading, error } = useGetData('agent');

//   const { post, load: postLoading } = usePostData();
//   const { patch } = usePatchData();

//   const students = Array.isArray(data)
//     ? data
//     : Array.isArray(data?.data)
//       ? data.data
//       : [];

//   // Load student data when editing
//   useEffect(() => {
//     if (!id) {
//       setFormReady(true);
//       return;
//     }

//     if (loading) return;

//     if (error) {
//       setFormReady(false);
//       return;
//     }

//     const student = students.find(
//       (item) => String(item.id) === String(id)
//     );

//     if (student) {
//       setInitialValues({
//         referenceNumber: student.referenceNumber || '',
//         passportNumber: student.passportNumber || '',
//         name: student.name || '',
//         country: student.country || '',
//         university: student.university || '',
//         subject: student.subject || '',
//         pickatime: {
//           date: student.pickatime?.date || '',
//           time: student.pickatime?.time || '',
//         },
//       });

//       setFormReady(true);
//     } else {
//       setFormReady(false);
//     }
//   }, [id, loading, error, data]);

//   // Validation
//   const validationSchema = Yup.object({
//     referenceNumber: Yup.string()
//       .required('Reference number is required'),

//     passportNumber: Yup.string()
//       .required('Passport number is required'),

//     name: Yup.string()
//       .required('Student name is required'),

//     country: Yup.string()
//       .required('Country is required'),

//     university: Yup.string()
//       .required('University is required'),

//     subject: Yup.string()
//       .required('Subject is required'),

//     pickatime: Yup.object({
//       date: Yup.string()
//         .required('Appointment date is required'),

//       time: Yup.string()
//         .required('Appointment time is required'),
//     }),
//   });

//   // Submit form
//   const handleSubmit = async (values, { setSubmitting }) => {
//     try {
//       if (id) {
//         await patch('agent', id, values);
//       } else {
//         await post('agent', values);
//       }

//       navigate('/agent-view');
//     } catch (error) {
//       console.error('Agent submission error:', error);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Loading
//   if (id && loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <p className="text-gray-500">Loading student details...</p>
//       </div>
//     );
//   }

//   // API error
//   if (id && error) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
//         <p className="text-red-500 mb-4">
//           Failed to load student details.
//         </p>

//         <button
//           onClick={() => navigate('/agent-view')}
//           className="bg-blue-600 text-white px-5 py-2.5 rounded-lg"
//         >
//           Back to Students
//         </button>
//       </div>
//     );
//   }

//   // Student not found
//   if (id && !formReady) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
//         <h2 className="text-xl font-semibold text-gray-800 mb-2">
//           Student Not Found
//         </h2>

//         <p className="text-gray-500 mb-5">
//           The student you are trying to edit does not exist.
//         </p>

//         <button
//           onClick={() => navigate('/agent-view')}
//           className="bg-blue-600 text-white px-5 py-2.5 rounded-lg"
//         >
//           Back to Students
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen  p-4 md:p-6 w-full">
//       <div className="w-11/12 mx-auto">

//         {/* Header */}
//         <div className="flex items-center gap-4  mb-6">
//           <button
//             type="button"
//             onClick={() => navigate('/agent-view')}
//             className="p-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 transition"
//           >
//             <FaArrowLeft />
//           </button>

//           <div>
//             <h2 className="text-2xl font-bold text-gray-800">
//               {id ? 'Edit Student' : 'Add Student'}
//             </h2>

//             <p className="text-sm text-gray-500 mt-1">
//               {id
//                 ? 'Update student information'
//                 : 'Enter student information below'}
//             </p>
//           </div>
//         </div>

//         {/* Form Card */}
//         <div className="bg-white rounded-xl w-full shadow-sm border border-gray-200">
//           <Formik
//             initialValues={initialValues}
//             validationSchema={validationSchema}
//             onSubmit={handleSubmit}
//             enableReinitialize
//           >
//             {({ errors, touched, isSubmitting }) => (
//               <Form className="p-6 md:p-8">

//                 {/* Student Information */}
//                 <div className="mb-6">
//                   <h3 className="text-lg font-semibold text-gray-800">
//                     Student Information
//                   </h3>

//                   <p className="text-sm text-gray-500 mt-1">
//                     Fill in all the required student details.
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//                   {/* Reference Number */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Reference Number
//                     </label>

//                     <Field
//                       name="referenceNumber"
//                       placeholder="Enter reference number"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.referenceNumber && touched.referenceNumber && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.referenceNumber}
//                       </p>
//                     )}
//                   </div>

//                   {/* Passport Number */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Passport Number
//                     </label>

//                     <Field
//                       name="passportNumber"
//                       placeholder="Enter passport number"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.passportNumber && touched.passportNumber && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.passportNumber}
//                       </p>
//                     )}
//                   </div>

//                   {/* Student Name */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Student Name
//                     </label>

//                     <Field
//                       name="name"
//                       placeholder="Enter student name"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.name && touched.name && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.name}
//                       </p>
//                     )}
//                   </div>

//                   {/* Country */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Country
//                     </label>

//                     <Field
//                       name="country"
//                       placeholder="Enter country"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.country && touched.country && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.country}
//                       </p>
//                     )}
//                   </div>

//                   {/* University */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       University
//                     </label>

//                     <Field
//                       name="university"
//                       placeholder="Enter university"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.university && touched.university && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.university}
//                       </p>
//                     )}
//                   </div>

//                   {/* Subject */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Subject
//                     </label>

//                     <Field
//                       name="subject"
//                       placeholder="Enter subject"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.subject && touched.subject && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.subject}
//                       </p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Appointment Information */}
//                 <div className="mt-8 mb-5">
//                   <h3 className="text-lg font-semibold text-gray-800">
//                     Appointment Information
//                   </h3>

//                   <p className="text-sm text-gray-500 mt-1">
//                     Select the appointment date and time.
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//                   {/* Date */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Appointment Date
//                     </label>

//                     <Field
//                       type="date"
//                       name="pickatime.date"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.pickatime?.date && touched.pickatime?.date && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.pickatime.date}
//                       </p>
//                     )}
//                   </div>

//                   {/* Time */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Appointment Time
//                     </label>

//                     <Field
//                       type="time"
//                       name="pickatime.time"
//                       className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     />

//                     {errors.pickatime?.time && touched.pickatime?.time && (
//                       <p className="text-red-500 text-xs mt-1">
//                         {errors.pickatime.time}
//                       </p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-10 pt-6 border-t border-gray-200">

//                   <button
//                     type="button"
//                     onClick={() => navigate('/agent-view')}
//                     className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
//                   >
//                     Cancel
//                   </button>

//                   <button
//                     type="submit"
//                     disabled={isSubmitting || postLoading}
//                     className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
//                   >
//                     <FaSave />

//                     {isSubmitting || postLoading
//                       ? 'Saving...'
//                       : id
//                         ? 'Update Student'
//                         : 'Save Student'}
//                   </button>
//                 </div>
//               </Form>
//             )}
//           </Formik>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AgentForm;




import { useEffect, useState } from 'react';
import { Formik, Form, Field, useField } from 'formik';
import * as Yup from 'yup';
import { FaArrowLeft, FaSave } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import useGetData from '../../../lib/GetData';
import usePostData from '../../../lib/PostData';
import usePatchData from '../../../lib/PatchData';

const STATUS_OPTIONS = [
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'joined', label: 'Joined' },
  { value: 'notjoined', label: 'Not Joined' },
];

const AgentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [initialValues, setInitialValues] = useState({
    referenceNumber: '',
    passportNumber: '',
    name: '',
    country: '',
    university: '',
    subject: '',
    pickatime: {
      date: '',
      time: '',
    },
    status: 'upcoming',
    feedback: '',
  });

  const [formReady, setFormReady] = useState(!id);

  const { data, loading, error } = useGetData('agent');

  const { post, load: postLoading } = usePostData();
  const { patch } = usePatchData();

  const students = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : [];

  // Load student data when editing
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

    const student = students.find((item) => String(item.id) === String(id));

    if (student) {
      setInitialValues({
        referenceNumber: student.referenceNumber || '',
        passportNumber: student.passportNumber || '',
        name: student.name || '',
        country: student.country || '',
        university: student.university || '',
        subject: student.subject || '',
        pickatime: {
          date: student.pickatime?.date || '',
          time: student.pickatime?.time || '',
        },
        status: student.status || 'upcoming',
        feedback: student.feedback || '',
      });

      setFormReady(true);
    } else {
      setFormReady(false);
    }
  }, [id, loading, error, data]);

  // Validation — feedback only required when status is 'joined'
  const validationSchema = Yup.object({
    referenceNumber: Yup.string().required('Reference number is required'),
    passportNumber: Yup.string().required('Passport number is required'),
    name: Yup.string().required('Student name is required'),
    country: Yup.string().required('Country is required'),
    university: Yup.string().required('University is required'),
    subject: Yup.string().required('Subject is required'),
    status: Yup.string()
      .oneOf(['upcoming', 'joined', 'notjoined'])
      .required('Status is required'),
    pickatime: Yup.object({
      date: Yup.string().required('Appointment date is required'),
      time: Yup.string().required('Appointment time is required'),
    }),
    feedback: Yup.string().when('status', {
      is: 'joined',
      then: (schema) => schema.required('Feedback is required when status is Joined'),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  // Submit form
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // If not joined, drop feedback
      const payload = {
        ...values,
        feedback: values.status === 'joined' ? values.feedback.trim() : '',
      };

      if (id) {
        await patch('agent', id, payload);
      } else {
        await post('agent', payload);
      }

      navigate('/agent-view');
    } catch (error) {
      console.error('Agent submission error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  // Loading
  if (id && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading student details...</p>
      </div>
    );
  }

  // API error
  if (id && error) {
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

  // Student not found
  if (id && !formReady) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Student Not Found</h2>
        <p className="text-gray-500 mb-5">
          The student you are trying to edit does not exist.
        </p>
        <button
          onClick={() => navigate('/agent-view')}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg"
        >
          Back to Students
        </button>
      </div>
    );
  }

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
            <h2 className="text-2xl font-bold text-gray-800">
              {id ? 'Edit Student' : 'Add Student'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {id ? 'Update student information' : 'Enter student information below'}
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl w-full shadow-sm border border-gray-200">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ errors, touched, isSubmitting, values, setFieldValue }) => (
              <Form className="p-6 md:p-8">
                {/* Student Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800">Student Information</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Fill in all the required student details.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reference Number
                    </label>
                    <Field
                      name="referenceNumber"
                      placeholder="Enter reference number"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.referenceNumber && touched.referenceNumber && (
                      <p className="text-red-500 text-xs mt-1">{errors.referenceNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Passport Number
                    </label>
                    <Field
                      name="passportNumber"
                      placeholder="Enter passport number"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.passportNumber && touched.passportNumber && (
                      <p className="text-red-500 text-xs mt-1">{errors.passportNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Student Name
                    </label>
                    <Field
                      name="name"
                      placeholder="Enter student name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.name && touched.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country
                    </label>
                    <Field
                      name="country"
                      placeholder="Enter country"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.country && touched.country && (
                      <p className="text-red-500 text-xs mt-1">{errors.country}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      University
                    </label>
                    <Field
                      name="university"
                      placeholder="Enter university"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.university && touched.university && (
                      <p className="text-red-500 text-xs mt-1">{errors.university}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <Field
                      name="subject"
                      placeholder="Enter subject"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.subject && touched.subject && (
                      <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                    )}
                  </div>
                </div>

                {/* Appointment Information */}
                <div className="mt-8 mb-5">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Appointment Information
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Select the appointment date and time.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Appointment Date
                    </label>
                    <Field
                      type="date"
                      name="pickatime.date"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.pickatime?.date && touched.pickatime?.date && (
                      <p className="text-red-500 text-xs mt-1">{errors.pickatime.date}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Appointment Time
                    </label>
                    <Field
                      type="time"
                      name="pickatime.time"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.pickatime?.time && touched.pickatime?.time && (
                      <p className="text-red-500 text-xs mt-1">{errors.pickatime.time}</p>
                    )}
                  </div>
                </div>
                <div className='mt-3'>
                  <label className="block text-lg font-medium text-black mb-2">
                    Status
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {STATUS_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setFieldValue('status', opt.value);
                          // clear feedback when leaving 'joined' so stale value isn't saved
                          if (opt.value !== 'joined') {
                            setFieldValue('feedback', '');
                          }
                        }}
                        className={`px-4 py-2 rounded-lg border text-sm font-medium transition cursor-pointer ${
                          values.status === opt.value
                            ? 'bg-blue-900 text-white border-blue-500'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {errors.status && touched.status && (
                    <p className="text-red-500 text-xs mt-1">{errors.status}</p>
                  )}
                </div>

                {/* Feedback — only when Joined */}
                {values.status === 'joined' && (
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Feedback <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as="textarea"
                      name="feedback"
                      rows={4}
                      placeholder="Enter feedback for this joined student..."
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.feedback && touched.feedback && (
                      <p className="text-red-500 text-xs mt-1">{errors.feedback}</p>
                    )}
                  </div>
                )}

                {/* Buttons */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-10 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => navigate('/agent-view')}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting || postLoading}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-900 cursor-pointer hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
                  >
                    <FaSave />
                    {isSubmitting || postLoading
                      ? 'Saving...'
                      : id
                        ? 'Update Student'
                        : 'Save Student'}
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