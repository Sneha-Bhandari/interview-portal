import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Users,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Interviews",
    value: "156",
    description: "Total interview bookings",
    icon: ClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Upcoming Interviews",
    value: "28",
    description: "Scheduled interviews",
    icon: CalendarDays,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Completed Interviews",
    value: "98",
    description: "Successfully completed",
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Pending Feedback",
    value: "12",
    description: "Awaiting feedback",
    icon: AlertCircle,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

const upcomingInterviews = [
  {
    id: "AMP-000101",
    student: "Student A",
    country: "Australia",
    university: "University 1",
    subject: "Master of IT",
    date: "02 Dec 2026",
    time: "10:30 AM",
    agent: "Sunrise Education",
    status: "Upcoming",
  },
  {
    id: "AMP-000102",
    student: "Student B",
    country: "United Kingdom",
    university: "University 3",
    subject: "MBA",
    date: "02 Dec 2026",
    time: "12:00 PM",
    agent: "Everest Visa",
    status: "Upcoming",
  },
  {
    id: "AMP-000103",
    student: "Student C",
    country: "Australia",
    university: "University 2",
    subject: "Master of Business",
    date: "03 Dec 2026",
    time: "09:00 AM",
    agent: "Global Education",
    status: "Upcoming",
  },
  {
    id: "AMP-000104",
    student: "Student D",
    country: "Canada",
    university: "University 4",
    subject: "Computer Science",
    date: "03 Dec 2026",
    time: "02:30 PM",
    agent: "Sunrise Education",
    status: "Upcoming",
  },
];

const recentInterviews = [
  {
    id: "AMP-000105",
    student: "Student E",
    agent: "Sunrise Education",
    university: "University 1",
    date: "01 Dec 2026",
    status: "Completed",
  },
  {
    id: "AMP-000106",
    student: "Student F",
    agent: "Everest Visa",
    university: "University 2",
    date: "01 Dec 2026",
    status: "Not Joined",
  },
  {
    id: "AMP-000107",
    student: "Student G",
    agent: "Global Education",
    university: "University 3",
    date: "30 Nov 2026",
    status: "Completed",
  },
];

const statusStyles = {
  Upcoming: "bg-blue-50 text-blue-700 ring-1 ring-blue-100",
  Completed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",
  "Not Joined": "bg-red-50 text-red-700 ring-1 ring-red-100",
  Cancelled: "bg-gray-100 text-gray-600 ring-1 ring-gray-200",
};

const Dashboard = ({ role = "agent" }) => {
  const isOfficer = role.toLowerCase() === "officer";

  const interviews = isOfficer
    ? upcomingInterviews
    : upcomingInterviews.filter(
        (item) => item.agent === "Sunrise Education"
      );

  const recent = isOfficer
    ? recentInterviews
    : recentInterviews.filter(
        (item) => item.agent === "Sunrise Education"
      );

  const statusData = [
    { label: "Completed", value: 98, color: "bg-emerald-500", percent: 63 },
    { label: "Upcoming", value: 28, color: "bg-blue-500", percent: 18 },
    { label: "Not Joined", value: 18, color: "bg-red-500", percent: 12 },
    { label: "Cancelled", value: 12, color: "bg-gray-400", percent: 7 },
  ];

  return (
    <div className="min-h-screen bg-[#f7f9fc] p-4 md:p-6 lg:p-7">

      {/* HEADER */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-800 md:text-2xl">
              Dashboard Overview
            </h1>

          <p className=" text-sm text-gray-500">
            Welcome back! Here's an overview of interview activities.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
          <TrendingUp size={17} className="text-[#05665A]" />
          <span className="text-xs font-semibold text-gray-600">
            Interview Management
          </span>
        </div>
      </div>

      {/* STATISTICS CARDS */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="group rounded-xl border border-gray-200/80 bg-white px-4 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.bg}`}
                >
                  <Icon size={19} className={item.color} />
                </div>

                <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Overview
                </span>
              </div>

              <div className="mt-3">
                <p className="text-xs font-medium text-gray-500">
                  {item.title}
                </p>

                <div className="mt-0.5 flex items-end justify-between">
                  <h3 className="text-2xl font-bold tracking-tight text-gray-800">
                    {item.value}
                  </h3>
                </div>

                <p className="mt-0.5 text-[11px] text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-gray-800">
              Upcoming Interview Schedule
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Overview of scheduled student interviews.
            </p>
          </div>

          <Link
            to={isOfficer ? "/officer-view" : "/agent-view"}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#05665A] transition hover:bg-emerald-50"
          >
            View All
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-212 text-left">
            <thead>
              <tr className="bg-gray-50/80">
                {[
                  "Reference No.",
                  "Student",
                  "University",
                  "Subject",
                  ...(isOfficer ? ["Agent"] : []),
                  "Date & Time",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-gray-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {interviews.map((item) => (
                <tr
                  key={item.id}
                  className="transition hover:bg-gray-50/70"
                >
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-bold text-[#05665A]">
                    {item.id}
                  </td>

                  <td className="px-5 py-3.5">
                    <p className="text-sm font-semibold text-gray-800">
                      {item.student}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-400">
                      {item.country}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-gray-600">
                    {item.university}
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-gray-600">
                    {item.subject}
                  </td>

                  {isOfficer && (
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs text-gray-600">
                      {item.agent}
                    </td>
                  )}

                  <td className="whitespace-nowrap px-5 py-3.5">
                    <p className="text-xs font-medium text-gray-700">
                      {item.date}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-gray-400">
                      <Clock3 size={11} />
                      {item.time}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {interviews.length === 0 && (
                <tr>
                  <td
                    colSpan={isOfficer ? 7 : 6}
                    className="px-5 py-10 text-center text-sm text-gray-400"
                  >
                    No upcoming interviews found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        {/* STATUS OVERVIEW */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-gray-800">
                Interview Status Overview
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Summary of interview booking statuses.
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
              <TrendingUp size={18} className="text-[#05665A]" />
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {statusData.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-600">
                    {item.label}
                  </span>
                  <span className="text-xs font-bold text-gray-800">
                    {item.value}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT INTERVIEWS */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-gray-800">
                Recent Interviews
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Recently updated interview records.
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
              <ClipboardList size={18} className="text-blue-600" />
            </div>
          </div>

          <div className="mt-5 space-y-1">
            {recent.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-lg px-2 py-3 transition hover:bg-gray-50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#05665A]">
                    <Users size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {item.student}
                    </p>

                    <p className="mt-1 truncate text-[11px] text-gray-400">
                      {item.id} · {item.date}
                    </p>

                    {isOfficer && (
                      <p className="mt-0.5 truncate text-[11px] text-gray-500">
                        {item.agent}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[item.status]}`}
                >
                  {item.status}
                </span>
              </div>
            ))}

            {recent.length === 0 && (
              <p className="py-8 text-center text-sm text-gray-400">
                No recent interviews found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

