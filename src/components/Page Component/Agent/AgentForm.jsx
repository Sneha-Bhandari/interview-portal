
import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  CalendarDays,
  Clock,
  User,
  Globe,
  GraduationCap,
  BookOpen,
  FileText,
  CheckCircle2,
} from "lucide-react";

const validationSchema = Yup.object({
  referenceNo: Yup.string()
    .trim()
    .required("Student reference number is required"),

  passportNo: Yup.string()
    .trim()
    .required("Passport number is required"),

  country: Yup.string()
    .required("Please select a country"),

  university: Yup.string()
    .required("Please select a university"),

  subject: Yup.string()
    .required("Please select a subject/course"),

  interviewDate: Yup.string()
    .required("Please select an interview date"),

  interviewTime: Yup.string()
    .required("Please select an interview time"),
});

const countries = [
  "Australia",
  "United Kingdom",
  "Canada",
  "United States",
  "New Zealand",
  "Ireland",
];

const universities = [
  "University 1",
  "University 2",
  "University 3",
  "University 4",
];

const subjects = [
  "Master of IT",
  "Master of Business Administration",
  "Bachelor of Information Technology",
  "Bachelor of Business",
  "Master of Computer Science",
];

const timeSlots = [
  {
    date: "2026-12-02",
    label: "Wed, 2 December",
    slots: [
      { time: "9:00 AM", available: true },
      { time: "10:30 AM", available: false },
      { time: "12:00 PM", available: false },
      { time: "2:30 PM", available: true },
    ],
  },
  {
    date: "2026-12-03",
    label: "Thu, 3 December",
    slots: [
      { time: "9:00 AM", available: true },
      { time: "10:30 AM", available: true },
      { time: "12:00 PM", available: true },
      { time: "2:30 PM", available: true },
    ],
  },
];

const AgentForm = () => {
  const [studentName, setStudentName] = useState("");

  const handleSubmit = (values, { resetForm }) => {
    console.log("Interview Booking:", {
      ...values,
      studentName,
    });

    alert("Interview booking form submitted successfully!");

    resetForm();
    setStudentName("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-4">

      {/* PAGE HEADER */}

      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#064C43]">
              Book University Interview
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Schedule and manage student university interviews.
            </p>
          </div>

          <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-[#05665A]">
            Agent View
          </span>
        </div>
      </div>

      <Formik
        initialValues={{
          referenceNo: "",
          passportNo: "",
          country: "",
          university: "",
          subject: "",
          interviewDate: "",
          interviewTime: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, setFieldValue }) => (
          <Form className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">

            {/* LEFT: BOOKING FORM */}

            <div className="space-y-6 xl:col-span-2">

              {/* STUDENT DETAILS */}

              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">

                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-800">
                    Student Information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Enter the student details to verify their eligibility
                    for an interview.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  {/* REFERENCE NUMBER */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Amphlo Student Reference No.
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <Field
                      name="referenceNo"
                      placeholder="Enter student reference number"
                      className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition focus:border-[#05665A] focus:ring-2 focus:ring-emerald-100 ${
                        errors.referenceNo && touched.referenceNo
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />

                    {errors.referenceNo && touched.referenceNo && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.referenceNo}
                      </p>
                    )}
                  </div>

                  {/* PASSPORT NUMBER */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Passport Number
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <Field
                      name="passportNo"
                      placeholder="Enter passport number"
                      className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition focus:border-[#05665A] focus:ring-2 focus:ring-emerald-100 ${
                        errors.passportNo && touched.passportNo
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />

                    {errors.passportNo && touched.passportNo && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.passportNo}
                      </p>
                    )}
                  </div>

                  {/* STUDENT NAME */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Student Name (Auto-filled)
                    </label>

                    <div className="relative">
                      <User
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        value={studentName}
                        readOnly
                        placeholder="Student name will appear here"
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-600 outline-none"
                      />
                    </div>
                  </div>

                  {/* COUNTRY */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Country
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <Globe
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <Field
                        as="select"
                        name="country"
                        className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#05665A] focus:ring-2 focus:ring-emerald-100"
                      >
                        <option value="">Select country</option>

                        {countries.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </Field>
                    </div>

                    {errors.country && touched.country && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.country}
                      </p>
                    )}
                  </div>

                  {/* UNIVERSITY */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      University
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <GraduationCap
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <Field
                        as="select"
                        name="university"
                        className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#05665A] focus:ring-2 focus:ring-emerald-100"
                      >
                        <option value="">Select university</option>

                        {universities.map((university) => (
                          <option key={university} value={university}>
                            {university}
                          </option>
                        ))}
                      </Field>
                    </div>

                    {errors.university && touched.university && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.university}
                      </p>
                    )}
                  </div>

                  {/* SUBJECT */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Subject / Course
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <BookOpen
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <Field
                        as="select"
                        name="subject"
                        className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#05665A] focus:ring-2 focus:ring-emerald-100"
                      >
                        <option value="">Select subject</option>

                        {subjects.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </Field>
                    </div>

                    {errors.subject && touched.subject && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                </div>
              </div>

              {/* DATE AND TIME SELECTION */}

              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="flex items-center gap-2 text-xl font-bold text-gray-800">
                      <CalendarDays size={21} className="text-[#05665A]" />
                      Pick a Time
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Choose your preferred interview date and time.
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#05665A]">
                    Nepal Time (NPT)
                  </span>
                </div>

                <div className="space-y-6">

                  {timeSlots.map((day) => (
                    <div key={day.date}>

                      <h3 className="mb-3 text-sm font-semibold text-gray-700">
                        {day.label}
                      </h3>

                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                        {day.slots.map((slot) => {
                          const selected =
                            values.interviewDate === day.date &&
                            values.interviewTime === slot.time;

                          return (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => {
                                setFieldValue("interviewDate", day.date);
                                setFieldValue("interviewTime", slot.time);
                              }}
                              className={`flex min-h-12 items-center justify-center gap-2 rounded-lg border px-2 py-3 text-sm font-medium transition ${
                                selected
                                  ? "border-[#05665A] bg-[#05665A] text-white"
                                  : slot.available
                                  ? "border-gray-300 bg-white text-gray-700 hover:border-[#05665A] hover:bg-emerald-50"
                                  : "cursor-not-allowed border-gray-200 bg-gray-50 text-gray-400 line-through"
                              }`}
                            >
                              <Clock size={15} />
                              {slot.time}
                            </button>
                          );
                        })}

                      </div>
                    </div>
                  ))}

                </div>

                {(touched.interviewDate && errors.interviewDate) ||
                (touched.interviewTime && errors.interviewTime) ? (
                  <p className="mt-3 text-xs text-red-500">
                    Please select an available interview date and time.
                  </p>
                ) : null}

                {values.interviewDate && values.interviewTime && (
                  <div className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-50 p-4 text-sm text-[#05665A]">
                    <CheckCircle2 size={19} />

                    <span className="font-semibold">
                      Selected: {values.interviewDate} at {values.interviewTime}
                    </span>
                  </div>
                )}
              </div>

              {/* INFORMATION */}

              <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <FileText
                  size={20}
                  className="mt-0.5 shrink-0 text-amber-700"
                />

                <p className="text-sm leading-6 text-amber-800">
                  <strong>Important:</strong> The Zoom link will be emailed
                  to the registered agent email address only. Share it
                  with your student and ask them to join using their
                  full name.
                </p>
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064C43] px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#05665A] active:scale-[0.99]"
              >
                <CalendarDays size={19} />
                Confirm Interview Booking
              </button>

            </div>

            {/* RIGHT: MY INTERVIEWS */}

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">

              <div className="mb-5 border-b border-gray-100 pb-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">
                    My Interviews
                  </h2>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#05665A]">
                    1
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Status updates automatically. Feedback arrives here
                  from the officer.
                </p>
              </div>

              <div className="space-y-4">

                <div className="rounded-xl border border-gray-200 p-4 transition hover:border-emerald-200 hover:shadow-sm">

                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-gray-800">
                      AMP-000101 · Student A
                    </h3>

                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Upcoming
                    </span>
                  </div>

                  <p className="text-sm text-gray-500">
                    Australia · Univ. 1 · Master of IT
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Tue 2 Dec at 10:30 AM
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(
                          "https://zoom.us/j/123456789"
                        );
                        alert("Zoom link copied!");
                      }}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                      Copy Zoom Link
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        alert("Cancellation will be connected to the backend.")
                      }
                      className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                    >
                      Cancel
                    </button>

                  </div>
                </div>

              </div>

            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AgentForm;
